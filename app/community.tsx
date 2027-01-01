"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { issuesUrl, localPath, repository, type Language } from "./locale";
import { selectPosts } from "./community-posts";
import { Icon } from "./icons";
import { accepting } from "./_community/settings";
import { Feed } from "./_community/feed";

const feed = `https://api.github.com/repos/${repository}/issues?state=open&per_page=100&sort=created&direction=desc`;

export function Community({ lang }: { lang: Language }) {
  const en = lang === "en";
  const [posts, setPosts] = useState<ReturnType<typeof selectPosts> | "error" | null>(null);
  useEffect(() => {
    if (accepting) return;
    const controller = new AbortController();
    fetch(feed, {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]),
    })
      .then((response) => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then(selectPosts)
      .then(setPosts)
      .catch(() => { if (!controller.signal.aborted) setPosts("error"); });
    return () => controller.abort();
  }, []);

  return (
    <section id="community" className="wrap community">
      <div className="section-heading">
        <h2><span className="spark" aria-hidden="true" />{en ? "Community posts" : "讀者投稿"}</h2>
        <Link className="more" href={localPath(lang, "/faq#submit")}>{en ? "How to post" : "如何投稿"} <Icon name="arrow" size={18} /></Link>
      </div>
      <Feed lang={lang} />
      {!accepting && <>
      <p>{en ? "GitHub posts appear automatically in the original language, without editorial review." : "GitHub 投稿原文自動刊登，未經編輯審閱。"}</p>
      <div className="posts" aria-live="polite">
        {posts === null ? (en ? "Loading posts…" : "正在載入投稿…") :
          posts === "error" ? (en ? "The feed is unavailable. Open GitHub to read the posts." : "暫時無法載入，請到 GitHub 閱讀投稿。") :
          posts.length === 0 ? (en ? "No posts yet. Share the first story." : "暫時未有投稿，歡迎分享第一個故事。") :
          posts.map((post) => (
            <details key={post.id}>
              <summary><span dir="auto">{post.title}</span> <small>@{post.author}</small></summary>
              <p dir="auto">{post.body}{post.truncated && "…"}</p>
              <a rel="ugc nofollow noopener noreferrer" target="_blank" href={issuesUrl + "/" + post.id}>
                {en ? "Full post and replies on GitHub ↗" : "在 GitHub 查看全文及回覆 ↗"}
              </a>
            </details>
          ))}
      </div>
      </>}
      <a className="more" href={issuesUrl + "?q=is%3Aissue+is%3Aopen+in%3Atitle+%E6%8A%95%E7%A8%BF"} target="_blank" rel="noopener noreferrer">
        {en ? "All submissions on GitHub" : "在 GitHub 查看所有投稿"} <Icon name="external" size={16} />
      </a>
    </section>
  );
}
