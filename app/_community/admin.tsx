"use client";

import { Photo } from "./photo";
import { useEffect, useState } from "react";
import type { Language } from "../locale";
import { Byline, failure, Login, type Story, useCommunity } from "./client";

const queues = { pending: ["待審", "Pending"], published: ["已刊登", "Published"], rejected: ["不獲刊登", "Declined"], reports: ["舉報", "Reports"] };
type Item = Story & { reason?: string; comment?: number; thread?: string };

export function Admin({ lang }: { lang: Language }) {
  const en = lang === "en";
  const { member, account, call } = useCommunity();
  const [status, setStatus] = useState("pending");
  const [before, setBefore] = useState<number>();
  const [revision, setRevision] = useState(0);
  const [items, setItems] = useState<Item[]>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const admin = account?.admin;

  useEffect(() => {
    if (!admin) return;
    let active = true;
    call<Item[]>({ action: "queue", status, before }).then(data => {
      if (active) { setItems(data); setError(""); }
    }).catch(err => { if (active) setError(failure(err, en)); });
    return () => { active = false; };
  }, [admin, call, status, before, en, revision]);

  function refresh(next: string, cursor?: number) {
    setItems(undefined);
    setStatus(next);
    setBefore(cursor);
    setRevision(n => n + 1);
  }
  async function moderate(id: number, decision: string) {
    if ((decision === "remove" || decision === "rejected") && !confirm(en ? "Remove this from public view?" : "確定停止公開顯示？")) return;
    setBusy(true);
    try {
      await call({ action: "moderate", id, decision });
      refresh(status, before);
    } catch (err) { setError(failure(err, en)); }
    finally { setBusy(false); }
  }

  return <main className="wrap forum">
    <h1>{en ? "Community review" : "社區審核"}</h1>
    {!member || !admin ? <div className="tools">{!member && <Login lang={lang} />}{en ? "Administrator access required." : "只限管理員。"}</div> : <>
      <div className="tools vote-tools">{Object.entries(queues).map(([key, label]) =>
        <button key={key} disabled={busy} aria-pressed={status === key} onClick={() => refresh(key)}>{label[en ? 1 : 0]}</button>)}</div>
      {error && <p role="alert">{error}</p>}
      {!items && !error && <p>{en ? "Loading…" : "載入中…"}</p>}
      {items?.length === 0 && <p>{en ? "Nothing in this queue." : "暫無項目。"}</p>}
      {items?.slice(0,20).map(item => <article className="reader-post" key={item.id}>
        <h2>{item.title || item.thread} {item.comment && "#" + item.comment}</h2>
        {item.reason ? <p className="notice">{item.reason}</p> : <Byline post={item} en={en} />}
        {item.alt && <Photo id={Number(item.thread || item.id)} alt={item.alt} en={en} />}
        <p>{item.body}</p>
        {item.poll && <ol>{JSON.parse(item.poll).map((choice: string) => <li key={choice}>{choice}</li>)}</ol>}
        <div className="tools">
          {item.reason ? <>
            <button disabled={busy} onClick={() => moderate(item.id, "dismiss")}>{en ? "Dismiss report" : "駁回舉報"}</button>
            <button disabled={busy} onClick={() => moderate(item.id, "remove")}>{en ? "Remove content" : "移除內容"}</button>
          </> : <>
            {status === "published" && <button disabled={busy} onClick={() => moderate(item.id, item.pinned ? "unpin" : "pin")}>
              {item.pinned ? (en ? "Unpin" : "取消置頂") : (en ? "Pin" : "置頂")}</button>}
            {status !== "published" && <button disabled={busy} onClick={() => moderate(item.id, "published")}>{en ? "Approve" : "批准刊登"}</button>}
            {status !== "rejected" && <button disabled={busy} onClick={() => moderate(item.id, "rejected")}>{en ? "Decline" : "拒絕刊登"}</button>}
          </>}
        </div>
      </article>)}
      <div className="tools">
        {before && <button onClick={() => refresh(status)}>{en ? "First page" : "第一頁"}</button>}
        {items && items.length > 20 && <button onClick={() => refresh(status, items[19].id)}>{en ? "Next page" : "下一頁"}</button>}
      </div>
    </>}
  </main>;
}
