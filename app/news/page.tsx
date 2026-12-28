import Link from "next/link";
import { Search, StoryGrid } from "../library";
import { stories } from "../stories";
import { SavedStories } from "./saved";

export const metadata = {
  title: "園區新聞與故事",
  alternates: { canonical: "/news" },
};

export default async function NewsPage({ searchParams }: PageProps<"/news">) {
  const params = await searchParams;
  const saved = params.saved === "1";
  const query = typeof params.q === "string" ? params.q.trim() : "";
  const categories = Array.from(new Set(stories.map((item) => item.category)));
  const category = categories.find((name) => name === params.category);
  const results = stories.filter((story) => {
    if (category && category !== story.category) return false;
    const content = [story.title, story.summary, story.category, story.source, ...story.sections.flat(), "香港科學園 HKSTP"].join(" ").toLowerCase();
    return query.toLowerCase().split(/\s+/).every((word) => content.includes(word));
  });
  return (
    <main className="wrap archive">
      <div className="archive-top">
        <h1>{saved ? "我的收藏" : query ? "搜尋結果" : "園區新聞與故事"}</h1>
        {!saved && <Search query={query} />}
      </div>
      {saved ? <SavedStories /> : (
        <>
          <nav className="filters" aria-label="文章分類">
            {["全部", ...categories].map((label, index) => (
              <Link key={label} aria-current={(category ?? "全部") === label ? "page" : undefined}
                href={{ pathname: "/news", query: { ...(query && { q: query }), ...(index && { category: label }) } }}>
                {label}
              </Link>
            ))}
          </nav>
          {query && <p className="result-count">「{query}」找到 {results.length} 篇文章 <Link href="/news">清除搜尋</Link></p>}
          {results.length ? <StoryGrid items={results} /> : (
            <p className="empty">找不到相關文章，試試「<Link href="/news?q=喵坊">喵坊</Link>」或「<Link href="/news?q=交通">交通</Link>」。</p>
          )}
        </>
      )}
    </main>
  );
}
