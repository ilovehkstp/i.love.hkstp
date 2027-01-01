import Link from "next/link";
import { alternates, issuesUrl, localPath, type Language } from "./locale";
import { accepting } from "./_community/settings";
import { Instructions } from "./submission";

export function faqMetadata(lang: Language) {
  return {
    title: lang === "en" ? "FAQ and submission guide" : "常見問題與投稿指南",
    alternates: alternates(lang, "/faq"),
  };
}

export function FAQ({ lang }: { lang: Language }) {
  const en = lang === "en";
  const home = localPath(lang);
  const direct = en ? [
    ["Where will my story appear?", "Editors review stories before they appear in Community posts. Leave the nickname blank for an anonymous byline. Do not include sensitive information. Technical checks still apply to anonymous submissions."],
    ["How do I withdraw a submission?", "Keep the private receipt shown after submission. Paste it into Manage a submission on the Submit page to check its status or withdraw it. To correct a story, withdraw it and submit a new version."],
    ["How do I report a problem?", "Sign in and choose Report on a story or comment. For older GitHub submissions, report the original issue on GitHub."],
    ["Where are my bookmarks?", "Signed-in bookmarks sync across devices. Guest bookmarks stay in the original browser and are separate from your account."],
  ] : [
    ["投稿後在哪裏看到文章？", "投稿經審核後會在「讀者投稿」刊登。暱稱留空即匿名刊登，請勿提供敏感資料。匿名投稿仍須通過防濫用檢查。"],
    ["如何撤回投稿？", "請保管投稿後顯示的私人收據。在投稿頁的「管理投稿」貼上收據，即可查詢狀態或撤回。如需修改，請先撤回再重新投稿。"],
    ["如何舉報不當內容？", "登入後按文章或留言下方的「舉報」。如屬舊有 GitHub 投稿，請在 GitHub 舉報原帖。"],
    ["收藏儲存在哪裏？", "登入後的收藏會跨裝置同步。訪客的收藏只保留在原來的瀏覽器，與帳戶分開。"],
  ];
  const questions = en ? [
    ["Where will my story appear?", "The homepage shows up to 12 recent submissions. Your browser loads them directly from GitHub. Allow a few minutes and refresh. If yours is missing, check that your issue is open and includes [投稿] at the start of the title, a headline and a description. Older posts stay on GitHub."],
    ["Can I write in Chinese or English?", "Yes. We show posts as submitted in either language. Readers can switch the site language in the header."],
    ["Can I edit or withdraw my post?", "Open your issue on GitHub to edit it. Closing it or removing [投稿] takes it out of the feed after the next refresh. The GitHub issue and its history remain public."],
    ["How do I report a problem?", "Open the original post on GitHub and use the menu beside the post to report abuse to GitHub. Avoid re-posting anyone’s private information."],
    ["Does HKSTP run this site?", "No. I Love HKSTP is independent. Reader submissions reflect their authors’ views."],
    ["How do language suggestions work?", "We use Cloudflare’s country estimate for your connection. Your browser remembers your choice. You can switch languages at any time or dismiss a suggestion when you return."],
  ] : [
    ["投稿後在哪裏看到文章？", "首頁會顯示最多 12 篇近期投稿，由你的瀏覽器直接從 GitHub 載入。請等候數分鐘後重新整理。若未見投稿，請檢查議題是否仍然開放、標題是否以 [投稿] 開頭，並已填寫題目和內文。較早的投稿可在 GitHub 閱讀。"],
    ["可以用中文或英文投稿嗎？", "可以。讀者投稿保留原文，不會自動翻譯。網站介面可隨時在頁首切換語言。"],
    ["如何修改或撤回投稿？", "前往 GitHub 開啟你的議題即可修改。關閉議題或移除標題開頭的 [投稿]，下次更新後網站便會移除該帖。原議題及編輯紀錄仍會在 GitHub 公開。"],
    ["如何舉報不當內容？", "在 GitHub 開啟原帖，按帖文旁邊的選單向 GitHub 舉報。請勿轉載他人的私隱資料。"],
    ["這是科技園的官方網站嗎？", "I Love HKSTP 是獨立社區平台。投稿內容只代表作者個人觀點。"],
    ["網站如何建議語言？", "網站根據 Cloudflare 估算的連線地區建議語言，選擇會保存在瀏覽器內。你可隨時在頁首切換語言，亦可在再次到訪時關閉建議。"],
  ];
  return (
    <main className="wrap faq">
      <h1>{en ? "Frequently asked questions" : "常見問題"}</h1>
      <section id="submit">
        <h2>{en ? "How do I submit a story?" : "如何投稿？"}</h2>
        {accepting ? <>
          <p className="notice">{en ? "Write in English or Chinese. No account is required. Keep your receipt to manage the story after review." :
            "可用中文或英文投稿，毋須帳戶。請保管收據以便審核後管理投稿。"}</p>
          <Link className="contribute" href={localPath(lang, "/submit")}>{en ? "Submit or manage a story" : "投稿或管理文章"}</Link>
        </> : <Instructions lang={lang} />}
        <div className="guide-links">
          <Link href={home + "#community"}>{en ? "Community posts" : "讀者投稿"}</Link>
          <a href={issuesUrl} target="_blank" rel="noopener noreferrer">{en ? "Manage posts on GitHub ↗" : "在 GitHub 管理投稿 ↗"}</a>
        </div>
      </section>
      {(accepting ? [...direct, ...questions.slice(-2)] : questions).map(([question, answer]) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </main>
  );
}
