"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { localPath, type Language } from "../locale";
import { Byline, categories, enabled, failure, type Story, useCommunity } from "./client";

type Topic = Story & { score: number; replies: number };
type Filter = { category: string; search: string; sort: string; page: number };

export function Feed({ lang, filter }: { lang: Language; filter?: Filter }) {
  const en = lang === "en";
  const { call } = useCommunity();
  const [posts, setPosts] = useState<Topic[]>();
  const [error, setError] = useState("");
  const forum = localPath(lang, "/community");
  useEffect(() => {
    if (!enabled) return;
    let active = true;
    call<Topic[]>({ action: filter ? "forum" : "feed", ...filter }).then(items => {
      if (active) { setPosts(items); setError(""); }
    }).catch(err => { if (active) setError(failure(err, en)); });
    return () => { active = false; };
  }, [filter, call, en]);
  if (!enabled) return null;
  return <>
    {!filter && <p>{en ? "Stories reviewed by the community team." : "經社區團隊審核的投稿。"}</p>}
    <div className="posts" aria-live="polite">
      {error || (!posts ? (en ? "Loading…" : "載入中…") : !posts.length ?
        (filter ? (en ? "No discussions match these filters." : "沒有符合條件的討論。") :
          (en ? "No published stories yet." : "暫未有已刊登的故事。")) :
        posts.slice(0,12).map(post => <div key={post.id} className="feed-row">
          <Link href={forum + "/" + post.id}>{post.title}</Link>
          <Byline post={post} en={en} />
          {filter && <div className="topic-totals">
            <span>{en ? "Score" : "分數"} {post.score}</span>
            <span>{en ? "Comments" : "留言"} {post.replies}</span>
          </div>}
        </div>))}
      <div className="tools">
        {!filter && <Link href={forum}>{en ? "Browse discussions" : "瀏覽討論區"} →</Link>}
        {filter && filter.page > 1 && <Link href={{pathname: forum,query:{...filter,page:filter.page-1}}}>← {en ? "Previous" : "上一頁"}</Link>}
        {filter && posts && posts.length > 12 && <Link href={{pathname:forum,query:{...filter,page:filter.page+1}}}>{en ? "Next" : "下一頁"} →</Link>}
      </div>
    </div>
    {!filter && <h3>{en ? "GitHub submissions" : "GitHub 投稿"}</h3>}
  </>;
}

export function Forum({ lang, params }: { lang: Language; params: Record<string,string | string[] | undefined> }) {
  const en = lang === "en";
  const { member } = useCommunity();
  const url = localPath(lang, "/community");
  const filter: Filter = {
    category: typeof params.category === "string" && Object.hasOwn(categories,params.category) ? params.category : "",
    search: typeof params.search === "string" ? params.search.trim().slice(0,100) : "",
    sort: params.sort === "score" || params.sort === "replies" ? params.sort : "latest",
    page: Math.min(10000,Math.max(1,parseInt(String(params.page),10) || 1)),
  };
  if (!enabled) return <main className="forum wrap"><Link className="more" href={localPath(lang)+"#community"}>{en ? "Community posts" : "讀者投稿"} →</Link></main>;
  const state = JSON.stringify(filter);
  const signup = process.env.NEXT_PUBLIC_NEWSLETTER_SIGNUP_URL;
  return <main className="forum wrap">
    <div className="section-heading">
      <h1>{en ? "Discussions" : "園區討論"}</h1>
      <Link className="contribute" href={localPath(lang,"/submit")}>{en ? "Start a topic" : "發起討論"}</Link>
    </div>
    {member && <Link className="more inbox-link" href={localPath(lang, "/alerts")}>{en ? "My alerts" : "我的通知"} →</Link>}
    <form key={state} action={url} className="forum-filters">
      <input name="search" defaultValue={filter.search} aria-label={en ? "Search discussions" : "搜尋討論"} maxLength={100}
        placeholder={en ? "Keywords or #tag" : "關鍵字或 #標籤"} />
      <select name="category" defaultValue={filter.category} aria-label={en ? "Category" : "分類"}>
        <option value="">{en ? "All topics" : "所有分類"}</option>
        {Object.entries(categories).map(([key,labels]) => <option value={key} key={key}>{labels[en ? 1 : 0]}</option>)}
      </select>
      <select name="sort" defaultValue={filter.sort} aria-label={en ? "Sort by" : "排序"}>
        <option value="latest">{en ? "Newest" : "最新"}</option>
        <option value="score">{en ? "Top rated" : "最高分"}</option>
        <option value="replies">{en ? "Most discussed" : "最多討論"}</option>
      </select>
      <button className="contribute">{en ? "Search" : "搜尋"}</button>
    </form>
    {(filter.category || filter.search) && <Link className="guide" href={url}>{en ? "Clear filters" : "清除篩選"}</Link>}
    <Feed key={state} lang={lang} filter={filter} />
    <section className="manage">
      <h2>{en ? "Follow the community" : "訂閱社區動態"}</h2>
      <p>{en ? "Get new stories in your feed reader." : "在閱讀器接收最新投稿。"}</p>
      <div className="tools">
        <a href={localPath(lang,"/community.xml")}>{en ? "RSS feed" : "RSS 訂閱"}</a>
        {signup?.startsWith("https://") && <a href={signup} rel="noopener noreferrer" target="_blank">
          {en ? "Subscribe to the weekly email" : "訂閱每週電郵"} ↗
        </a>}
      </div>
    </section>
  </main>;
}
