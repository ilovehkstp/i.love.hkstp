"use client";

import { Photo } from "./photo";
import StoryMarkdown from "./story-markdown";
import { useEffect, useState } from "react";
import type { Language } from "../locale";
import { Byline, failure, Login, type Story, useCommunity } from "./client";
import { key } from "./settings";

const queues = { pending: ["待審", "Pending"], scheduled: ["已排程","Scheduled"], published: ["已刊登", "Published"], rejected: ["不獲刊登", "Declined"], reports: ["舉報", "Reports"] };
type Item = Story & { publish_at?: number; reason?: string; comment?: number; thread?: string };

export function Admin({ lang }: { lang: Language }) {
  const en = lang === "en";
  const { member, account, call, syncFailed, refresh: checkAccess } = useCommunity();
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
  async function moderate(id: number, decision: string, when?: number) {
    if ((decision === "remove" || decision === "rejected") && !confirm(en ? "Remove this content? Declining a story deletes its photo." : "確定移除內容？拒絕刊登文章會刪除附圖。")) return;
    setBusy(true);
    try {
      await call({ action: "moderate", id, decision, when });
      refresh(status, before);
    } catch (err) { setError(failure(err, en)); }
    finally { setBusy(false); }
  }

  return <main className="wrap forum">
    <h1>{en ? "Community review" : "社區審核"}</h1>
    {!member ? <div className="tools">
      <Login lang={lang} />
      {key ? (en ? "Sign in with the email address assigned to community review." : "請使用獲授權審核投稿的電郵地址登入。") :
        (en ? "Administrator access required." : "只限管理員。")}
    </div> : syncFailed ? <div className="tools">
      <span role="alert">{en ? "Couldn’t check your access." : "未能核實你的審核權限。"}</span>
      <button onClick={checkAccess}>{en ? "Try again" : "再試一次"}</button>
    </div> : !account ? <p role="status">{en ? "Checking access…" : "正在核實權限…"}</p> :
      !admin ? <div className="tools">
        {en ? "This account doesn’t have review access." : "此帳戶沒有審核權限。"}
        <button onClick={checkAccess}>{en ? "Check again" : "重新核實"}</button>
      </div> : <>
      <div className="tools vote-tools">{Object.entries(queues).map(([key, label]) =>
        <button key={key} disabled={busy} aria-pressed={status === key} onClick={() => refresh(key)}>{label[en ? 1 : 0]}</button>)}</div>
      {error && <p role="alert">{error}</p>}
      {!items && !error && <p>{en ? "Loading…" : "載入中…"}</p>}
      {items?.length === 0 && <p>{en ? "Nothing in this queue." : "暫無項目。"}</p>}
      {items?.slice(0,20).map(item => <article className="reader-post" key={item.id}>
        <h2>{item.title || item.thread} {item.comment && "#" + item.comment}</h2>
        {item.reason ? <p className="notice">{item.reason}</p> : <Byline post={item} en={en} />}
        {item.alt && <Photo id={Number(item.thread || item.id)} alt={item.alt} en={en} />}
        {item.comment ? <p>{item.body}</p> : <>
          <StoryMarkdown body={item.body} />
          <details><summary>{en ? "Markdown source" : "Markdown 原文"}</summary><p>{item.body}</p></details>
        </>}
        {item.poll && <ol>{JSON.parse(item.poll).map((choice: string) => <li key={choice}>{choice}</li>)}</ol>}
        {status === "scheduled" && item.publish_at && <strong>
          {new Date(item.publish_at*1000).toLocaleString(en ? "en-GB" : "zh-HK",{timeZone:"Asia/Hong_Kong"})} HKT
        </strong>}
        {status === "pending" && <form className="tools" onSubmit={e => {
          e.preventDefault();
          const date = new FormData(e.currentTarget).get("date");
          void moderate(item.id,"schedule",Date.parse(date + ":00+08:00")/1000);
        }}>
          <label>{en ? "Publish at (Hong Kong time)" : "刊登時間（香港時間）"} <input type="datetime-local" name="date" required /></label>
          <button disabled={busy}>{en ? "Approve and schedule" : "批准及排程"}</button>
        </form>}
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
