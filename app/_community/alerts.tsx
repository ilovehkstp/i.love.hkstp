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
  const { member, call } = useCommunity();
  const en = lang === "en";
  const [items, setItems] = useState<Alert[]>();
  const [error, setError] = useState("");
  useEffect(() => {
    if (!member) return;
    let active = true;
    const sync = () => call<Alert[]>({action:"alerts"}).then(data => {
      if (active) { setItems(data); setError(""); }
    }).catch(err => { if (active) setError(failure(err,en)); });
    sync();
    window.addEventListener("focus",sync);
    return () => { active = false; window.removeEventListener("focus",sync); };
  }, [member,call,en]);

  async function mark(through: number) {
    try {
      setItems(await call<Alert[]>({action:"readAlerts",through}));
      setError("");
    } catch (err) { setError(failure(err,en)); }
  }

  return <main className="wrap forum">
    <Link className="more" href={localPath(lang,"/community")}>← {en ? "Discussions" : "園區討論"}</Link>
    <h1>{en ? "My alerts" : "我的通知"}</h1>
    {!member ? <div className="tools"><Login lang={lang} />{en ? "Sign in to view replies." : "登入查看回覆。"}</div> : <>
      <p>{en ? "Your latest 50 replies and comments on discussions you follow." : "最近 50 則回覆和追蹤討論的留言。"}</p>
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
