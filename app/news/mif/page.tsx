import Link from "next/link";

export default function MifNewsPage() {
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
        <Link className="header-cta" href="/#join">加入社群 <span>↗</span></Link>
      </header>

      <article className="article-page">
        <Link className="back-link" href="/news">← 所有新聞</Link>
        <header className="article-header">
          <div className="news-meta"><span>喵坊</span><span>社區故事</span></div>
          <h1>舊衣不只是舊衣，<em>它還可以有下一個故事。</em></h1>
          <p className="article-deck">
            從衣物回收與再造，到社區教育與創意實驗，喵坊展現香港環保議題的另一種可能。
          </p>
        </header>

        <div className="article-hero">
          <span className="article-cat">喵坊</span>
          <span className="article-loop">∞</span>
        </div>

        <div className="article-body">
          <aside>
            <p>分類</p><strong>社區 · 環保 · 再造</strong>
          </aside>
          <div>
            <h2>為棄置衣物建立新的想像</h2>
            <p>
              喵坊所在的故事提醒我們：循環經濟不一定只存在於報告或政策中，也可以出現在街坊、學校、工作室與日常選擇裡。
            </p>
            <blockquote>創新真正動人的地方，不只是技術突破，也包括它能否被社區理解、使用並延續。</blockquote>
            <h2>下一步：持續核實並更新</h2>
            <p>
              本頁會作為社區新聞入口，逐步加入經核實的公開資訊、官方活動、訪問與來自喵坊及合作者的更新。
            </p>
            <div className="update-note">
              <strong>資料更新提醒</strong>
              <span>本頁目前為內容架構示範；發佈前會補充可核實來源、日期及原文連結。</span>
            </div>
          </div>
        </div>
      </article>

      <footer>
        <div><p className="footer-label">I LOVE HKSTP</p><h2>一起把創新<br />說得更好。</h2></div>
        <p className="disclaimer">本網站為獨立社區項目，並未獲 HKSTP 贊助、附屬或正式代表。</p>
      </footer>
    </main>
  );
}
