"use client";

import Link from "next/link";
import { Attachment } from "./photo";
import { Editor } from "./editor";
import styles from "./editor.module.css";
import Script from "next/script";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { localPath, type Language } from "../locale";
import { accepting, categories, failure, local, useCommunity } from "./client";

declare global {
  interface Window {
    turnstile?: {
      render: (node: HTMLElement, options: Record<string, unknown>) => string;
      remove: (id: string) => void;
    };
  }
}

function Challenge({ en }: { en: boolean }) {
  const container = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!loaded || !container.current || !window.turnstile) return;
    const api = window.turnstile;
    const id = api.render(container.current, {
      sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY, action: "submit",
      language: en ? "en" : "zh-tw", size: "flexible",
    });
    return () => api.remove(id);
  }, [loaded, en]);
  return <>
    <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
      onReady={() => setLoaded(true)} onError={() => setFailed(true)} />
    <div ref={container} />
    {failed && <p role="alert">{en ? "Reload to start verification." : "請重新載入以進行驗證。"}</p>}
  </>;
}

const statuses = {
  pending: ["等候審核", "Pending review"], scheduled: ["已排程", "Scheduled"], published: ["已刊登", "Published"],
  rejected: ["不獲刊登", "Declined"], withdrawn: ["已撤回", "Withdrawn"],
};
type Receipt = { title: string; status: keyof typeof statuses; id: number };

export function Submit({ lang }: { lang: Language }) {
  const en = lang === "en";
  const { call } = useCommunity();
  const [receipt, setReceipt] = useState("");
  const [post, setPost] = useState<Receipt>();
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [options, setOptions] = useState("");
  const [processing, setProcessing] = useState(false);
  const [attempt, setAttempt] = useState(0);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!title.trim() || !body.trim()) {
      setError(en ? "Enter a headline and story before submitting." : "請填寫題目和內文。");
      return;
    }
    if (!local && !data.get("cf-turnstile-response")) {
      setError(en ? "Complete the verification above before sending your story." : "請先完成上方的驗證，再送交審核。");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const result = await call<{receipt: string}>({
        action: "submit", title, body, category: data.get("category"), tags: data.get("tags"), byline: data.get("byline"),
        options: options.split("\n").map(option => option.trim()).filter(Boolean),
        photo: data.get("photo"), alt: data.get("alt"),
        challenge: data.get("cf-turnstile-response"),
      });
      setReceipt(result.receipt);
      setPost(undefined);
      setSent(true);
      window.scrollTo(0, 0);
    } catch (err) {
      setAttempt(n => n + 1);
      setError(failure(err, en));
    } finally { setBusy(false); }
  }
  async function manage(action: "status" | "withdraw") {
    if (action === "withdraw" && !confirm(en ? "Permanently withdraw this story?" : "確定永久撤回這篇投稿？")) return;
    setBusy(true);
    setError("");
    try { setPost(await call<Receipt>({ action, receipt })); }
    catch (err) { setError(failure(err, en)); }
    finally { setBusy(false); }
  }

  return <main className={"wrap forum " + styles.page}>
    <Link className="more" href={localPath(lang) + "#community"}>← {en ? "Community posts" : "讀者投稿"}</Link>
    <h1>{en ? "Share your story" : "分享你的園區故事"}</h1>
    {sent ? <p className="notice" role="status">{en ? "Submitted for review. Copy your private receipt below. Anyone with it can check or withdraw this story." :
      "投稿已送交審核。請複製並保管以下私人收據，持有人可查詢或撤回文章。"}</p>
      : accepting ? <form className={"composer " + styles.form} onSubmit={submit}>
        <div className={styles.writing}>
          <label>{en ? "Headline" : "題目"}
            <input required maxLength={120} value={title} placeholder={en ? "Give your story a title" : "為文章加上標題"}
              onChange={e => setTitle(e.target.value)} />
          </label>
          <Editor en={en} title={title} body={body} change={setBody} poll={options} />
        </div>
        <aside className={styles.details}>
          <h2>{en ? "Story details" : "投稿資料"}</h2>
          <label>{en ? "Category" : "分類"}<select name="category">{Object.entries(categories).map(([value, labels]) =>
            <option value={value} key={value}>{labels[en ? 1 : 0]}</option>)}</select></label>
          <label>{en ? "Tags" : "標籤"}
            <input name="tags" aria-describedby="tags-help" maxLength={150} placeholder={en ? "#lunch #coffee" : "#午餐 #咖啡"} />
          </label>
          <small id="tags-help">{en ? "Up to five tags, separated by spaces." : "最多五個標籤，以空格分隔。"}</small>
          <label>{en ? "Public nickname" : "公開暱稱"}<input name="byline" maxLength={40} autoComplete="off"
            placeholder={en ? "Leave blank for anonymous" : "留空即可匿名"} /></label>
          <Attachment en={en} processing={setProcessing} />
          <details><summary>{en ? "Add a poll" : "加入投票"}</summary>
            <label>{en ? "Enter 2–6 distinct choices, one per line (80 characters each)." : "輸入 2 至 6 個不同選項，每行一個（每項最多 80 字）。"}
              <textarea rows={4} maxLength={500} value={options} onChange={e => setOptions(e.target.value)} /></label>
          </details>
        </aside>
        <div className={styles.send}>
          <p>{en ? "No account needed. An editor will review your story before publication. Leave out personal and confidential details." :
            "毋須帳戶，投稿經審核後才會刊登。請勿披露個人私隱或機密資料。"}</p>
          {!local && <Challenge en={en} key={attempt} />}
          <button className="contribute" disabled={busy || processing}>{busy ? (en ? "Sending…" : "傳送中…") :
            (en ? "Send for review" : "送交審核")}</button>
        </div>
      </form> : <p className="notice">{en ? "Submissions are temporarily unavailable. Please try again later." : "暫停接受投稿，請稍後再試。"}</p>}
    {error && <p role="alert">{error}</p>}
    <section className="manage">
      <h2>{en ? "Manage a submission" : "管理投稿"}</h2>
      <form className="composer" onSubmit={e => { e.preventDefault(); void manage("status"); }}>
        <label>{en ? "Private receipt" : "私人收據"}<input required autoComplete="off" spellCheck={false}
          readOnly={sent || busy} value={receipt} onFocus={e => e.target.select()} onChange={e => { setReceipt(e.target.value); setPost(undefined); }} /></label>
        <button className="text-action" disabled={busy}>{en ? "Check status" : "查詢狀態"}</button>
      </form>
      {post && <div className="tools" role="status">
        <strong>{post.title} · {statuses[post.status][en ? 1 : 0]}</strong>
        {post.status === "published" && <Link href={localPath(lang, "/community/" + post.id)}>{en ? "Read" : "閱讀"}</Link>}
        {post.status !== "withdrawn" && <button disabled={busy} onClick={() => manage("withdraw")}>{en ? "Withdraw" : "撤回"}</button>}
      </div>}
    </section>
  </main>;
}
