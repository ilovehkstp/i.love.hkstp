import Image from "next/image";
import Link from "next/link";
import { Contribute } from "./header";
import { Icon } from "./icons";
import { StoryGrid, Search } from "./library";
import { storiesFor } from "./stories";
import { localPath, type Language } from "./locale";
import { Community } from "./community";

export function Home({ lang }: { lang: Language }) {
  const en = lang === "en";
  const news = localPath(lang, "/news");
  const featured = storiesFor(lang).filter(({ slug }) => ["mil-mill-lease", "transport", "robot"].includes(slug));
  const topics = en ? ["Mil Mill", "Transport", "Robot", "Pak Shek Kok"] : ["喵坊", "交通", "機械人", "白石角"];
  return (
    <main>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <div className="location"><Icon name="pin" size={17} /> HONG KONG SCIENCE PARK</div>
            <h1><Image src="/title.svg" alt="I Love HKSTP" width={665} height={153} preload /></h1>
            <p>{en ? "Life at Science Park, in our own words." : "香港科學園的故事、觀點與真心話。"}</p>
            <Search lang={lang} />
            <div className="topics">
              <strong>{en ? "Popular" : "熱門搜尋"}</strong>
              {topics.map((topic) => (
                <Link key={topic} href={{ pathname: news, query: { q: topic } }}>#{topic}</Link>
              ))}
            </div>
          </div>
          <div className="art">
            <Image src="/art/park.webp" alt={en ? "The Golden Egg and the hills of Pak Shek Kok" : "香港科學園高錕會議中心與白石角山景拼貼"} width={1536} height={1024} preload unoptimized />
            <Image className="sticker" src="/heart.svg" alt="" width={124} height={110} />
          </div>
        </div>
      </section>
      <section id="stories" className="wrap featured">
        <div className="section-heading">
          <h2><span className="spark" aria-hidden="true" />{en ? "Featured" : <>精選故事 <small>FEATURED</small></>}</h2>
          <Link className="more" href={news}>{en ? "All articles" : "所有文章"} <Icon name="arrow" size={19} /></Link>
        </div>
        <StoryGrid lang={lang} items={featured} />
      </section>
      <Community lang={lang} />
      <section id="about" className="wrap about">
        <h2><span className="spark" aria-hidden="true"/>{en ? "About us" : "關於我們"}</h2>
        <div id="join">
          <p>{en ? "I Love HKSTP is an independent publication for everyone who works at, lives near or visits Hong Kong Science Park. We cover everything from the morning commute to the ideas taking shape in the labs." : "I Love HKSTP 是一個獨立社區平台，由每天在香港科學園工作、生活和到訪的人分享故事。從上班搭哪班車，到實驗室裏的新發明，我們想記錄園區裏的大小事。"}</p>
          <Contribute lang={lang} />
        </div>
      </section>
    </main>
  );
}
