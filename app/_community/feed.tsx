"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { localPath, type Language } from "../locale";
import { Byline, enabled, failure, type Story, useCommunity } from "./client";

export function Feed({ lang }: { lang: Language }) {
  const en = lang === "en";
  const { call } = useCommunity();
  const [posts, setPosts] = useState<Story[]>();
  const [error, setError] = useState("");
  const [before, setBefore] = useState<number>();
  useEffect(() => {
    if (!enabled) return;
    let active = true;
    call<Story[]>({ action: "feed", before }).then(items => {
      if (active) { setPosts(items); setError(""); }
    }).catch(err => { if (active) setError(failure(err, en)); });
    return () => { active = false; };
  }, [before, call, en]);
  if (!enabled) return null;
  return <>
    <p>{en ? "Stories reviewed by the community team." : "經社區團隊審核的投稿。"}</p>
    <div className="posts" aria-live="polite">
      {error || (!posts ? (en ? "Loading…" : "載入中…") : !posts.length ?
        (en ? "No published stories yet." : "暫未有已刊登的故事。") :
        posts.slice(0,12).map(post => <div key={post.id} className="feed-row">
          <Link href={localPath(lang,"/community/" + post.id)}>{post.title}</Link>
          <Byline post={post} en={en} />
        </div>))}
      <div className="tools">
        {before && <button onClick={() => setBefore(undefined)}>{en ? "Latest stories" : "最新投稿"}</button>}
        {posts && posts.length > 12 && <button onClick={() => setBefore(posts[11].id)}>{en ? "Older stories" : "較早投稿"}</button>}
      </div>
    </div>
    <h3>{en ? "GitHub submissions" : "GitHub 投稿"}</h3>
  </>;
}
