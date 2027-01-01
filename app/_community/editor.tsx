"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { editMarkdown, type Format } from "./markdown-edit";
import StoryMarkdown from "./story-markdown";
import styles from "./editor.module.css";

const tools: [Format, string, string, string][] = [
  ["heading", "Heading", "小標題", "M4 5v14M15 5v14M4 12h11m3 3 2-1v5m-2 0h4"],
  ["bold", "Bold", "粗體", "M6 4h7a4 4 0 0 1 0 8H6zm0 8h8a4 4 0 0 1 0 8H6z"],
  ["italic", "Italic", "斜體", "M10 4h10M4 20h10M15 4 9 20"],
  ["strike", "Strikethrough", "刪除線", "M18 7C18 2 6 2 6 7c0 2 2 3 5 4m3 2c3 1 4 2 4 4 0 5-12 5-12 0M3 12h18"],
  ["link", "Link", "連結", "M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m3 6a5 5 0 0 0-7 0l-3 3a5 5 0 1 0 7 7l2-2"],
  ["quote", "Quote", "引用", "M4 5h6v7c0 4-2 6-5 7l2-7H4zM15 5h6v7c0 4-2 6-5 7l2-7h-3z"],
  ["bullets", "Bulleted list", "項目清單", "M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5"],
  ["numbers", "Numbered list", "編號清單", "M10 7h11M10 17h11M3 5l2-1v6M3 10h4M3 15c0-3 5-2 3 1l-3 4h4"],
  ["code", "Code", "程式碼", "m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"],
  ["table", "Table", "表格", "M3 4h18v16H3zM3 9h18M3 15h18M10 9v11"],
];

const shortcuts: Record<string, Format> = { b:"bold", i:"italic", k:"link" };
const limit = 8000;

export function Editor({ en, title, body, change, poll }: {
  en: boolean; title: string; body: string; poll: string; change: (value: string) => void;
}) {
  const input = useRef<HTMLTextAreaElement>(null);
  const [preview, setPreview] = useState(false);
  const [tooLong, setTooLong] = useState(false);
  const [help, setHelp] = useState(false);

  function format(action: Format) {
    const el = input.current;
    if (!el) return;
    const result = editMarkdown(body, el.selectionStart, el.selectionEnd, action, en);
    setTooLong(result.value.length > limit);
    if (result.value.length > limit) return;
    change(result.value);
    el.focus({ preventScroll: true });
    requestAnimationFrame(() => el.setSelectionRange(result.start, result.end));
  }

  function shortcut(event: KeyboardEvent<HTMLTextAreaElement>) {
    const action = shortcuts[event.key.toLowerCase()];
    if (!action || event.nativeEvent.isComposing || event.altKey || !(event.ctrlKey || event.metaKey)) return;
    event.preventDefault();
    format(action);
  }

  return <section className={styles.editor}>
    <div className={styles.tabs}>
      <button type="button" aria-pressed={!preview} onClick={() => setPreview(false)}>{en ? "Write" : "撰寫"}</button>
      <button type="button" aria-pressed={preview} disabled={!body.trim()} onClick={() => setPreview(true)}>
        {en ? "Preview" : "預覽"}
      </button>
      <button type="button" className={styles.help} aria-expanded={help} onClick={() => setHelp(!help)}>
        {en ? "Markdown guide" : "Markdown 指南"} <span aria-hidden="true">{help ? "−" : "+"}</span>
      </button>
    </div>
    {help && <div className={styles.guide}>
      <p>{en ? "Select text and use the toolbar, or type Markdown directly." : "選取文字後使用工具列，或直接輸入 Markdown 語法。"}</p>
      <div>{(en
        ? ["## Heading", "**Bold**", "*Italic*", "> Quote", "- List", "1. Step", "`Code`", "[Link](https://…)"]
        : ["## 小標題", "**粗體**", "*斜體*", "> 引用", "- 清單", "1. 步驟", "`程式碼`", "[連結](https://…)"]
      ).map(example => <code key={example}>{example}</code>)}</div>
      <p>{en ? "Use Ctrl or ⌘ with B, I or K for bold, italic or links. Upload photos separately. Embedded images show their description only." :
        "按 Ctrl 或 ⌘ 加 B、I 或 K 可套用粗體、斜體或插入連結。請另行上載相片，內嵌圖片只會顯示描述。"}</p>
    </div>}
    {!preview && <div className={styles.toolbar} role="group" aria-label={en ? "Text formatting" : "文字格式"}>
      {tools.map(([id,english,chinese,path]) => <button key={id} type="button"
        aria-label={en ? english : chinese} title={en ? english : chinese}
        onMouseDown={event => event.preventDefault()} onClick={() => format(id)}>
        <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor"
          strokeWidth={id === "bold" ? 3 : 2} strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
      </button>)}
    </div>}
    <textarea ref={input} hidden={preview} readOnly={preview} aria-label={en ? "Your story" : "內文"}
      placeholder={en ? "Write your story here…" : "在此撰寫你的故事…"}
      required={!preview} rows={12} maxLength={limit} value={body} onKeyDown={shortcut}
      onChange={e => { setTooLong(false); change(e.target.value); }} />
    {preview && <article className={styles.preview}>
      {title.trim() && <h2>{title.trim()}</h2>}
      <StoryMarkdown body={body} />
      {poll.trim() && <fieldset className="poll">
        <legend>{en ? "Community poll" : "社區投票"}</legend>
        {poll.split("\n").map(choice => choice.trim()).filter(Boolean).map((choice,i) =>
          <button key={i} type="button" disabled>{choice}</button>)}
      </fieldset>}
    </article>}
    <div className={styles.status}>
      <span>{preview ? (en ? "Article preview" : "文章預覽") : "Markdown"}</span>
      <span>{body.length.toLocaleString("en-US")} / 8,000 {en ? "characters" : "字元"}</span>
    </div>
    {tooLong && <p role="alert">{en ? "Shorten the article before adding more formatting." : "請先縮短文章再加上格式。"}</p>}
  </section>;
}
