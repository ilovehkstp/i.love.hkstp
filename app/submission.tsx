import { Icon } from "./icons";
import { submitUrl, type Language } from "./locale";

export function Instructions({ lang }: { lang: Language }) {
  const en = lang === "en";
  return (
    <>
      <ol className="steps">
        <li>{en ? "Open the link below and sign in to GitHub. You need a free account." : "按下方連結，登入 GitHub。未有帳戶可免費註冊。"}</li>
        <li>{en ? "Keep [投稿] at the start of the title. Add your headline, then write your story in the description." : "保留標題開頭的 [投稿]，在後面加上題目，再於描述欄寫下故事。"}</li>
        <li>{en ? "Add sources where relevant. Choose Create issue to publish." : "如有參考資料，請附上連結。按 Create issue（建立議題）發佈。"}</li>
      </ol>
      <p className="notice">{en ? "Your username and story will be public on GitHub and appear automatically in Community posts without prior review. Leave out personal or confidential information." : "你的 GitHub 用戶名稱和內容會公開，並自動刊登於「讀者投稿」，毋須事前審批。請勿披露私隱或機密資料。"}</p>
      <a className="contribute" href={submitUrl} target="_blank" rel="noopener noreferrer">
        {en ? "Submit on GitHub" : "前往 GitHub 投稿"} <Icon name="external" size={18} />
      </a>
    </>
  );
}
