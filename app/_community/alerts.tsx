"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { localPath, type Language } from "../locale";
import { failure, Login, useCommunity } from "./client";

type Alert = {
  id: number; thread: string; title: string | null;
  preview: string; unread: number; created: number;
};

export function Alerts({lang,titles}: {lang: Language; titles: Record<string,string>}) {
  const { member, call, account, preferences, busy, refresh, syncFailed } = useCommunity();
  const en = lang === "en";
  const [items, setItems] = useState<Alert[]>();
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");
  useEffect(() => {
    if (!member) return;
    let active = true;
    const sync = () => call<Alert[]>({action:"alerts"}).then(data => {
      if (active) { setItems(data); setError(""); }
    }).catch(err => { if (active) setError(failure(err,en)); });
    sync();
    window.addEventListener("focus",sync);
    return () => { active = false; window.removeEventListener("focus",sync); };
  }, [member,call,en,account?.repliesOnly]);

  async function mark(through: number) {
    try {
      setItems(await call<Alert[]>({action:"readAlerts",through}));
      refresh?.();
      setError("");
    } catch (err) { setError(failure(err,en)); }
  }

  return <main className="wrap forum">
    <Link className="more" href={localPath(lang,"/community")}>← {en ? "Discussions" : "園區討論"}</Link>
    <h1>{en ? "My alerts" : "我的通知"}</h1>
    {!member ? <div className="tools"><Login lang={lang} />{en ? "Sign in to view replies." : "登入查看回覆。"}</div> : <>
      {account && preferences && <details id="preferences">
        <summary>{en ? "Profile and notification settings" : "個人檔案及通知設定"}</summary>
        <form className="composer" key={JSON.stringify([account.nickname,account.repliesOnly])}
          onChange={() => { setSaved(false); setSaveError(""); }}
          onSubmit={async event => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            try {
              await preferences(String(data.get("nickname") ?? ""), data.get("alerts") === "replies");
              setSaved(true);
              setSaveError("");
            } catch (err) { setSaveError(failure(err,en)); }
          }}>
          <label>{en ? "Default comment nickname" : "預設留言暱稱"}
            <input name="nickname" maxLength={40} defaultValue={account.nickname} autoComplete="off" />
          </label>
          <p>{en ? "You can change or clear this public name on each comment. Story submissions always start with a blank nickname." :
            "每次留言前均可更改或清除公開暱稱。投稿時暱稱預設留空。"}</p>
          <label>{en ? "Show in my inbox" : "通知內容"}
            <select name="alerts" defaultValue={account.repliesOnly ? "replies" : "all"}>
              <option value="all">{en ? "Replies and discussions I follow" : "回覆及已追蹤討論"}</option>
              <option value="replies">{en ? "Direct replies only" : "只顯示直接回覆"}</option>
            </select>
          </label>
          <button className="contribute" disabled={busy}>{en ? "Save preferences" : "儲存設定"}</button>
          {saved && <p role="status">{en ? "Preferences saved." : "已儲存設定。"}</p>}
          {saveError && <p role="alert">{saveError}</p>}
        </form>
      </details>}
      {syncFailed && <p role="alert">{en ? "Couldn’t sync your profile." : "未能同步個人檔案。"}</p>}
      <p>{account?.repliesOnly ? (en ? "Your latest 50 direct replies." : "最近 50 則直接回覆。") :
        (en ? "Your latest 50 replies and comments on discussions you follow." : "最近 50 則回覆和追蹤討論的留言。")}</p>
      {error && <p role="alert">{error}</p>}
      {!items && !error && <p>{en ? "Loading…" : "載入中…"}</p>}
      {items?.length === 0 && <p className="empty">{en ? "No alerts yet." : "暫無通知。"}</p>}
      {items?.some(item => item.unread) && <button className="text-action" onClick={() => mark(items[0].id)}>
        {en ? "Mark all as read" : "全部標示為已讀"}</button>}
      {items?.map(item => <article key={item.id} className="feed-row">
        <small>{item.unread ? (en ? "● New · " : "● 未讀 · ") : ""}{new Date(item.created*1000).toLocaleString(en?"en-GB":"zh-HK")}</small>
        <Link href={localPath(lang,(item.title ? "/community/" : "/news/") + item.thread + "#comment-" + item.id)}>
          {item.title || titles[item.thread]}
        </Link>
        <p>{item.preview}</p>
      </article>)}
    </>}
  </main>;
}
