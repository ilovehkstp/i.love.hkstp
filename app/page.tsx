import Link from "next/link";

const stories = [
	{
		tag: "社區故事",
		title: "喵坊：讓舊衣找到新的未來",
		summary:
			"從社區參與到循環再造，探索喵坊如何把香港的環保想像變成日常行動。",
		date: "Community Story",
	},
	{
		tag: "喵坊",
		title: "回收、再造、重新開始",
		summary:
			"一個關於創意、社區與可持續發展的觀點空間，持續整理並分享官方最新消息。",
		date: "Updates",
	},
	{
		tag: "創科與社會",
		title: "香港創科，也可以很生活",
		summary:
			"走近創新背後的人，了解科技如何回應衣物、環境與社區的真實需要。",
		date: "Ideas",
	},
];

export default function Home() {
	return (
		<main>
			<header className="site-header">
				<Link className="brand" href="/" aria-label="I LOVE HKSTP 首頁">
					<span className="brand-mark">I♥</span>
					<span>HKSTP</span>
				</Link>
				<nav className="main-nav" aria-label="主要導航">
					<Link href="#about">關於我們</Link>
					<Link href="#stories">社區故事</Link>
					<Link className="active-nav" href="/news">
						新聞
					</Link>
					<Link href="#join">參與我們</Link>
				</nav>
				<Link className="header-cta" href="#join">
					加入社群 <span>↗</span>
				</Link>
			</header>

			<section className="hero">
				<div className="hero-copy">
					<p className="eyebrow">
						<span />
						獨立社區媒體 · Independent Community
					</p>
					<h1>
						我們相信
						<br />
						<em>香港可以更有創意。</em>
					</h1>
					<p className="hero-description">
						用故事、活動與資訊，把 HKSTP 園區裡的創新帶進每個人的生活。
						態度可以熱情，觀點要清晰。
					</p>
					<div className="hero-actions">
						<Link
							className="primary-button"
							href="#stories"
						>
							探索社區故事 <span>→</span>
						</Link>
						<Link
							className="text-button"
							href="/news"
						>
							瀏覽新聞 <span>↗</span>
						</Link>
					</div>
				</div>

				<div
					className="hero-art"
					aria-label="香港創科社區插圖"
				>
					<div className="sun" />
					<div className="building building-a">
						<span>創</span>
					</div>
					<div className="building building-b">
						<span>科</span>
					</div>
					<div className="building building-c">
						<span>社</span>
					</div>
					<div className="building building-d">
						<span>區</span>
					</div>
					<div className="orbit orbit-one" />
					<div className="orbit orbit-two" />
					<div className="heart-sticker">
						LOVE
						<br />
						HKSTP
					</div>
					<div className="art-caption">
						ONE PARK · MANY POSSIBILITIES
					</div>
				</div>
			</section>

			<section
				className="ticker"
				aria-label="重點話題"
			>
				<div>
					<span>01</span> 社區故事
				</div>
				<div>
					<span>02</span> 創科新知
				</div>
				<div>
					<span>03</span> 活動情報
				</div>
				<Link href="/news">
					<span>04</span> 喵坊新聞 <b>→</b>
				</Link>
			</section>

			<section className="stories" id="stories">
				<div className="section-heading">
					<div>
						<p className="eyebrow">
							<span />LATEST STORIES
						</p>
						<h2>最新動向</h2>
					</div>
					<Link
						className="outline-button"
						href="/news"
					>
						查看全部新聞 <span>→</span>
					</Link>
				</div>

				<div className="story-grid">
					{stories.map((story, index) => (
						<Link
							className={`story-card story-card-${index + 1}`}
							href={index === 0 ? "/news/mif" : "/news"}
							key={story.title}
						>
							<div className="card-top">
								<span>{story.tag}</span>
								<span>{story.date}</span>
							</div>
							<div
								className="card-visual"
								aria-hidden="true"
							>
								{index === 0 ? (
									<span className="cat-mark">喵</span>
								) : index === 1 ? (
									<span className="loop-mark">∞</span>
								) : (
									<span className="spark-mark">✦</span>
								)}
							</div>
							<h3>{story.title}</h3>
							<p>{story.summary}</p>
							<span className="card-link">
								閱讀故事 <b>↗</b>
							</span>
						</Link>
					))}
				</div>
			</section>

			<footer id="join">
				<div>
					<p className="footer-label">I LOVE HKSTP</p>
					<h2>
						一起把創新
						<br />
						說得更好。
					</h2>
				</div>
				<p className="disclaimer">
					本網站為獨立社區項目，並未獲 HKSTP 贊助、附屬或正式代表。
				</p>
			</footer>
		</main>
	);
}
