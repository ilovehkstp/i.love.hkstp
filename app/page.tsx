import Image from "next/image";
import Link from "next/link";
import { Contribute } from "./header";
import { Icon } from "./icons";
import { StoryGrid, Search } from "./library";
import { stories } from "./stories";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <div className="location"><Icon name="pin" size={17} /> HONG KONG SCIENCE PARK</div>
            <h1><Image src="/title.svg" alt="I Love HKSTP" width={665} height={153} preload /></h1>
            <p>香港科學園的故事、觀點與真心話。</p>
            <Search />
            <div className="topics">
              <strong>熱門搜尋</strong>
              {["喵坊", "交通", "機械人", "白石角"].map((topic) => (
                <Link key={topic} href={{ pathname: "/news", query: { q: topic } }}>#{topic}</Link>
              ))}
            </div>
          </div>
          <div className="art">
            <Image src="/art/park.webp" alt="香港科學園高錕會議中心與白石角山景拼貼" width={1536} height={1024} preload unoptimized />
            <Image className="sticker" src="/heart.svg" alt="" width={124} height={110} />
          </div>
        </div>
      </section>
      <section id="stories" className="wrap featured">
        <div className="section-heading">
          <h2><span className="spark" aria-hidden="true" />精選故事 <small>FEATURED</small></h2>
          <Link className="more" href="/news">所有文章 <Icon name="arrow" size={19} /></Link>
        </div>
        <StoryGrid items={stories.slice(0, 3)} />
      </section>
      <section id="about" className="wrap about">
        <h2><span className="spark" aria-hidden="true"/>關於我們</h2>
        <div id="join">
          <p>I Love HKSTP 是一個獨立社區平台，由每天在香港科學園工作、生活和到訪的人分享故事。從上班搭哪班車，到實驗室裏的新發明，我們想記錄園區裏的大小事。</p>
          <Contribute />
        </div>
      </section>
    </main>
  );
}
