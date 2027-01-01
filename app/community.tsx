import Link from "next/link";
import { localPath, type Language } from "./locale";
import { Icon } from "./icons";
import { enabled } from "./_community/settings";
import { Feed } from "./_community/feed";

export function Community({ lang }: { lang: Language }) {
  const en = lang === "en";
  return (
    <section id="community" className="wrap community">
      <div className="section-heading">
        <h2><span className="spark" aria-hidden="true" />{en ? "Community posts" : "讀者投稿"}</h2>
        <Link className="more" href={localPath(lang, "/submit")}>{en ? "Submit a story" : "我要投稿"} <Icon name="arrow" size={18} /></Link>
      </div>
      {enabled ? <Feed lang={lang} /> : <p>{en ? "Community posts are temporarily unavailable." : "暫時無法載入投稿。"}</p>}
    </section>
  );
}
