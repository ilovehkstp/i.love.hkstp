"use client";

import { Photo } from "./photo";
import { useEffect, useState, type FormEvent } from "react";
import { Byline, enabled, failure, Login, type Story, useCommunity } from "./client";
import { localPath, type Language } from "../locale";
import Link from "next/link";
import dynamic from "next/dynamic";
import { key } from "./settings";

const StoryMarkdown = dynamic(() => import("./story-markdown"));

type Comment = {
  id: number; parent: number | null; byline: string; body: string;
  edited: number | null; removed: number; mine: number; created: number;
};
type Discussion = { following: boolean; counts: {choice:number; total:number; mine:number}[]; post: Story | null; score: number; mine: number; comments: Comment[] };

export function Thread({ lang, thread, reader = false }: { lang: Language; thread: string; reader?: boolean }) {
  const en = lang === "en";
  const { member, call, account } = useCommunity();
  const [discussion, setDiscussion] = useState<Discussion>();
  const [more, setMore] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState<number>();
  const [reply, setReply] = useState<number>();
  const [revision, setRevision] = useState(0);
  const [after, setAfter] = useState(0);
  const [fromStart, setFromStart] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    const target = Number(location.hash.match(/^#comment-(\d+)$/)?.[1]);
    const start = !fromStart && Number.isSafeInteger(target) && target > 1 ? target - 1 : 0;
    call<Discussion>({ action: "thread", thread, after: after || start }).then(data => {
      if (!active) return;
      setMore(data.comments.length > 50);
      setDiscussion(old => ({
        ...data,
        comments: [...(old?.comments.filter(c => c.id <= after) ?? []), ...data.comments.slice(0,50)],
      }));
      setError("");
    }).catch(err => {
      if (active) { setDiscussion(undefined); setError(failure(err, en)); }
    });
    return () => { active = false; };
  }, [call, thread, en, after, revision, fromStart]);

  useEffect(() => {
    if (!discussion || after || fromStart) return;
    const target = location.hash.match(/^#comment-(\d+)$/);
    if (target) document.getElementById("comment-" + target[1])?.scrollIntoView();
  }, [discussion, after, fromStart]);

  async function mutate(input: Record<string, unknown>) {
    setBusy(true);
    setNotice("");
    setError("");
    try {
      await call({ thread, ...input });
      if (input.action === "report") setNotice(en ? "Report sent for review." : "舉報已送交審核。");
      else {
        if (input.action === "comment") setNotice(en ? "Comment posted." : "留言已刊登。");
        setAfter(0);
        setRevision(r => r + 1);
      }
      return true;
    } catch (err) {
      setError(failure(err, en));
      return false;
    } finally { setBusy(false); }
  }

  function report(comment?: number) {
    const reason = prompt(en ? "Why are you reporting this? (500 characters max)" : "請說明舉報原因（最多 500 字）");
    if (reason?.trim()) void mutate({ action: "report", reason, comment });
  }
  async function comment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (await mutate({ action: "comment", body: data.get("body"), byline: data.get("byline"), parent: reply })) {
      form.reset();
      setReply(undefined);
    }
  }
  if (!enabled) return reader ? <p>{en ? "Community unavailable." : "暫時無法使用社區。"}</p> : null;
  if (!discussion) return <p role="status">{error || (en ? "Loading discussion…" : "載入討論中…")}</p>;
  const { post, comments, score, mine } = discussion;
  return <section className="discussion">
    {post && <article className="reader-post">
      <h1>{post.title}</h1><Byline post={post} en={en} />{post.alt && <Photo id={post.id} alt={post.alt} en={en} />}
      <StoryMarkdown body={post.body} />
    </article>}
    {post?.poll && <fieldset className="poll">
      <legend>{en ? "Community poll" : "社區投票"}</legend>
      {JSON.parse(post.poll).map((choice: string, index: number) => {
        const row = discussion.counts.find(r => r.choice === index + 1);
        return <button key={choice} disabled={!member || busy} aria-pressed={!!row?.mine}
          onClick={() => mutate({ action: "ballot", choice: index + 1 })}>
          <span>{choice}</span><strong>{row?.total ?? 0}</strong>
        </button>;
      })}
      <small>{en ? "One choice per member. Select again to change your vote." : "每位會員可投一票，可重新選擇。"}</small>
    </fieldset>}
    <div className="tools vote-tools">
      {[1,-1].map(value => <button key={value} disabled={!member || busy} aria-pressed={mine === value}
        onClick={() => mutate({ action: "vote", value: mine === value ? 0 : value })}>
        {value > 0 ? (en ? "↑ Upvote" : "↑ 支持") : (en ? "↓ Downvote" : "↓ 反對")}
      </button>)}
      <strong aria-live="polite">{en ? "Score" : "分數"} {score}</strong>
      {member && <button disabled={busy} aria-pressed={discussion.following}
        onClick={() => mutate({action:"follow", following: !discussion.following})}>
        {discussion.following ? (en ? "Unfollow" : "取消追蹤") : (en ? "Follow" : "追蹤")}
      </button>}
      {member && <Link href={localPath(lang, "/alerts")}>{en ? "Alerts" : "通知"}</Link>}
      {post && member && <button onClick={() => report()} disabled={busy}>{en ? "Report" : "舉報"}</button>}
    </div>
    <h2>{en ? "Discussion" : "討論"}</h2>
    {!member && <div className="tools"><Login lang={lang} />{key ? (en ? "Sign in to vote, comment or report." : "登入即可投票、留言或舉報。") : (en ? "Choose Member in the local preview to participate." : "選擇本機測試的會員身份即可參與。")}</div>}
    {error && <p role="alert">{error}</p>}
    {notice && <p role="status">{notice}</p>}
    {!fromStart && location.hash.startsWith("#comment-") &&
      <button className="text-action" onClick={() => { setFromStart(true); setAfter(0); }}>
        {en ? "Read from the beginning" : "由首則留言開始閱讀"}
      </button>}
    {!comments.length && <p>{en ? "No comments yet." : "暫無留言。"}</p>}
    {comments.map(c => <div key={c.id} id={"comment-" + c.id} className={"comment" + (c.parent ? " reply" : "")}>
      <small>#{c.id} · {c.removed ? "—" : c.byline || (en ? "Member" : "會員")} · {new Date(c.created*1000).toLocaleString(en ? "en-GB" : "zh-HK")}</small>
      {c.parent && <a className="parent" href={"#comment-" + c.parent}> ↩ #{c.parent}</a>}
      {!!c.edited && !c.removed && <small>{en ? " · Edited" : " · 已編輯"}</small>}
      {editing === c.id && member && !!c.mine && !c.removed ?
        <form className="composer" onSubmit={async event => {
          event.preventDefault();
          const body = new FormData(event.currentTarget).get("body");
          if (await mutate({action:"editComment",id:c.id,body})) setEditing(undefined);
        }}>
          <label>{en ? "Edit comment" : "編輯留言"}<textarea name="body" rows={4} defaultValue={c.body} required maxLength={2000} /></label>
          <div className="tools">
            <button disabled={busy}>{en ? "Save changes" : "儲存更改"}</button>
            <button type="button" onClick={() => setEditing(undefined)}>{en ? "Cancel" : "取消"}</button>
          </div>
        </form> : <p>{c.removed ? (en ? "Comment removed" : "留言已移除") : c.body}</p>}
      {member && !c.removed ? <div className="tools">
        <button onClick={() => { setReply(c.id); document.getElementById("comment-body")?.focus(); }}>{en ? "Reply" : "回覆"}</button>
        {!!c.mine && editing !== c.id && <button onClick={() => setEditing(c.id)}>{en ? "Edit" : "編輯"}</button>}
        {c.mine ? <button disabled={busy} onClick={() => {
          if (confirm(en ? "Remove your comment?" : "移除此留言？")) void mutate({ action: "deleteComment", id: c.id });
        }}>{en ? "Delete" : "刪除"}</button> :
          <button onClick={() => report(c.id)} disabled={busy}>{en ? "Report" : "舉報"}</button>}
      </div> : null}
    </div>)}
    {more && <button className="text-action" onClick={() => setAfter(comments[comments.length - 1].id)}>{en ? "More comments" : "更多留言"}</button>}
    {member && <form className="composer" onSubmit={comment}>
      {reply && <div className="tools">{en ? "Replying to" : "回覆"} #{reply}
        <button type="button" onClick={() => setReply(undefined)}>{en ? "Cancel" : "取消"}</button></div>}
      <label>{en ? "Nickname (optional)" : "暱稱（選填）"}
        <input name="byline" maxLength={40} autoComplete="off" defaultValue={account?.nickname ?? ""} />
      </label>
      <label>{en ? "Comment" : "留言"}<textarea id="comment-body" rows={4} name="body" maxLength={2000} required /></label>
      <button className="contribute" disabled={busy}>{en ? "Post comment" : "發表留言"}</button>
    </form>}
  </section>;
}

export function ReaderPage({ lang, id }: { lang: Language; id: string }) {
  return <main className="wrap forum">
    <Link className="more" href={localPath(lang, "/community")}>← {lang === "en" ? "Community posts" : "讀者投稿"}</Link>
    {/^\d+$/.test(id) && <Thread key={id} lang={lang} thread={id} reader />}
  </main>;
}
