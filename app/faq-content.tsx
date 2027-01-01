import Link from "next/link";
import { alternates, localPath, type Language } from "./locale";
import { accepting } from "./_community/settings";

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
    ["How do I format my story?", "Select text and use the toolbar, or write Markdown directly. Preview shows headings, lists, links, quotes, tables and code as readers will see them. Upload photos separately. Headlines and comments are plain text."],
    ["When do I need to sign in?", "You can read and submit stories without signing in. Use an email code or Google to comment, vote, report content, follow discussions or sync bookmarks."],
    ["Where is my sign-in code?", "Check the address you entered, then search your inbox and junk mail for I Love HKSTP. In Outlook or Hotmail, check the Other tab too. If you requested another code, enter the newest one in the tab where you requested it."],
    ["Can I include a photo?", "Attach one JPEG, PNG or WebP up to 8 MB and add a description. Only reviewers can see it before publication. Withdrawing the story or declining it during review deletes the photo."],
    ["Where will my story appear?", "Editors review stories before they appear in Community posts. Leave the nickname blank for an anonymous byline. Do not include sensitive information. Technical checks still apply to anonymous submissions."],
    ["How do I withdraw a submission?", "Keep the private receipt shown after submission. Paste it into Manage a submission on the Submit page to check its status or withdraw it. To correct a story, withdraw it and submit a new version."],
    ["How do I report a problem?", "Sign in and choose Report on a story or comment."],
    ["Where are my bookmarks?", "Signed-in bookmarks sync across devices. Guest bookmarks stay in the original browser and are separate from your account."],
  ] : [
    ["如何設定文章格式？", "選取文字後使用工具列，或直接輸入 Markdown 語法。按「預覽」可查看小標題、清單、連結、引用、表格和程式碼的刊登效果。相片請另行上載，題目和留言只支援純文字。"],
    ["甚麼時候需要登入？", "閱讀和投稿毋須登入。留言、投票、舉報、追蹤討論或跨裝置同步收藏時，請使用電郵驗證碼或 Google 帳戶登入。"],
    ["收不到登入驗證碼怎麼辦？", "請核對電郵地址，並在收件匣和垃圾郵件搜尋 I Love HKSTP。Outlook 或 Hotmail 用戶亦可查看「其他」分頁。如曾要求重發驗證碼，請在原來的登入分頁輸入最新的驗證碼。"],
    ["投稿可以附上相片嗎？", "可上載一張不超過 8 MB 的 JPEG、PNG 或 WebP 相片，並須填寫相片描述。刊登前只有審核人員可以查看。撤回投稿或審核不通過時，系統會刪除相片。"],
    ["投稿後在哪裏看到文章？", "投稿經審核後會在「讀者投稿」刊登。暱稱留空即匿名刊登，請勿提供敏感資料。匿名投稿仍須通過防濫用檢查。"],
    ["如何撤回投稿？", "請保管投稿後顯示的私人收據。在投稿頁的「管理投稿」貼上收據，即可查詢狀態或撤回。如需修改，請先撤回再重新投稿。"],
    ["如何舉報不當內容？", "登入後按文章或留言下方的「舉報」。"],
    ["收藏儲存在哪裏？", "登入後的收藏會跨裝置同步。訪客的收藏只保留在原來的瀏覽器，與帳戶分開。"],
  ];
  const questions = en ? [
    ["Can I write in Chinese or English?", "Yes. We show posts as submitted in either language. Readers can switch the site language in the header."],
    ["Does HKSTP run this site?", "No. I Love HKSTP is independent. Reader submissions reflect their authors’ views."],
    ["How do language suggestions work?", "We use Cloudflare’s country estimate for your connection. Your browser remembers your choice. You can switch languages at any time or dismiss a suggestion when you return."],
  ] : [
    ["可以用中文或英文投稿嗎？", "可以。讀者投稿保留原文，不會自動翻譯。網站介面可隨時在頁首切換語言。"],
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
        </> : <p>{en ? "Submissions are temporarily unavailable." : "暫停接受投稿。"}</p>}
        <div className="guide-links">
          <Link href={home + "#community"}>{en ? "Community posts" : "讀者投稿"}</Link>
        </div>
      </section>
      {(accepting ? [...direct, ...questions] : questions).map(([question, answer]) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </main>
  );
}
