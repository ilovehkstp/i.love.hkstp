import Link from "next/link";

const tabs = [
  { label: "全部新聞", href: "/news", active: false },
  { label: "喵坊", href: "/news/mif", active: true },
  { label: "創科動向", href: "/news", active: false },
  { label: "社區活動", href: "/news", active: false },
];

export default function NewsPage() {
  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="I LOVE HKSTP 首頁">
          <span className="brand-mark">I♥</span>
          <span>HKSTP</span>
        </Link>
        <nav className="main-nav" aria-label="主要導航">
          <Link href="/#about">關於我們</Link>
          <Link href="/#stories">社區故事</Link>
          <Link className="active-nav" href="/news">新聞</Link>
          <Link href="/#join">參與我們</Link>
        </nav>
        <Link className="header-cta" href="/#join">
          加入社群 <span>↗</span>
        </Link>
      </header>

      <section className="news-hero">
        <p className="eyebrow"><span />NEWS ROOM</p>
        <h1>創新故事，<em>就在身邊。</em></h1>
        <p>由社區視角整理 HKSTP 園區、創業團隊與可持續生活的最新動向。</p>
      </section>

      <section className="news-shell">
        <div className="news-tabs" role="tablist" aria-label="新聞分類">
          {tabs.map((tab) => (
            <Link
              className={tab.active ? "news-tab active" : "news-tab"}
              href={tab.href}
              role="tab"
              aria-selected={tab.active}
              key={tab.label}
            >
              {tab.label}
            </Link>
          ))}
        </div>

        <div className="news-layout">
          <article className="featured-news">
            <div className="featured-art">
              <span className="featured-word">喵坊</span>
              <span className="featured-loop">∞</span>
            </div>
            <div className="featured-copy">
              <div className="news-meta"><span>喵坊</span><span>社區故事</span></div>
              <h2>舊衣不只是舊衣——喵坊的循環再造故事</h2>
              <p>
                從衣物回收與再造，到社區教育與創意實驗，喵坊展現香港環保議題的另一種可能。
              </p>
              <Link className="text-button" href="/news/mif">閱讀專題 <span>→</span></Link>
            </div>
          </article>

          <aside className="news-list">
            <div className="news-list-heading"><span>喵坊動向</span><span>03</span></div>
            <Link href="/news/mif" className="news-row">
              <span className="row-number">01</span>
              <div><small>專題整理</small><h3>認識喵坊與循環時尚</h3></div>
              <b>↗</b>
            </Link>
            <Link href="/news/mif" className="news-row">
              <span className="row-number">02</span>
              <div><small>社區觀點</small><h3>把環保從口號變成生活習慣</h3></div>
              <b>↗</b>
            </Link>
            <Link href="/news/mif" className="news-row">
              <span className="row-number">03</span>
              <div><small>活動資訊</small><h3>最新公開消息會在此持續更新</h3></div>
              <b>↗</b>
            </Link>
          </aside>
        </div>
      </section>

      <footer>
        <div><p className="footer-label">I LOVE HKSTP</p><h2>一起把創新<br />說得更好。</h2></div>
        <p className="disclaimer">本網站為獨立社區項目，並未獲 HKSTP 贊助、附屬或正式代表。</p>
      </footer>
    </main>
  );
}
