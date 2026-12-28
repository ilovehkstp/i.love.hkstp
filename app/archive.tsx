import Link from "next/link";
import { Search, StoryGrid } from "./library";
import { storiesFor } from "./stories";
import { SavedStories } from "./saved";
import { alternates, localPath, type Language } from "./locale";

export function archiveMetadata(lang: Language) {
  return {
    title: lang === "en" ? "News and stories" : "園區新聞與故事",
    alternates: alternates(lang, "/news"),
  };
}

type Params = Record<string, string | string[] | undefined>;

export function Archive({ lang, params }: { lang: Language; params: Params }) {
  const en = lang === "en";
  const news = localPath(lang, "/news");
  const stories = storiesFor(lang);
  const other = storiesFor(en ? "zh" : "en");
  const saved = params.saved === "1";
  const query = typeof params.q === "string" ? params.q.trim() : "";
  const categories = new Map(stories.map((item) => [item.categoryKey, item.category]));
  const category = [...categories.keys()].find((key) => key === params.category);
  const words = query.toLowerCase().split(/\s+/);
  const results = stories.filter((story, index) => {
    if (category && category !== story.categoryKey) return false;
    const text = [story, other[index]].flatMap((article) =>
      [article.title, article.summary, article.category, ...article.sources.map((s) => s.label), ...article.sections.flat()]
    ).join(" ").toLowerCase() + " 香港科學園 hong kong science park hkstp";
    return words.every((word) => text.includes(word));
  });
  const title = saved ? (en ? "Bookmarks" : "我的收藏")
    : query ? (en ? "Search results" : "搜尋結果") : archiveMetadata(lang).title;

  return (
    <main className="wrap archive">
      <div className="archive-top">
        <h1>{title}</h1>
        {!saved && <Search lang={lang} query={query} />}
      </div>
      {saved ? <SavedStories lang={lang} items={stories.map(({slug, title, image, alt, category, summary}) =>
        ({slug, title, image, alt, category, summary}))} /> : (
        <>
          <nav className="filters" aria-label={en ? "Categories" : "文章分類"}>
            <Link href={{ pathname: news, query: query ? { q: query } : {} }}
              aria-current={!category ? "page" : undefined}>{en ? "All" : "全部"}</Link>
            {[...categories].map(([key, label]) => (
              <Link key={key} aria-current={category === key ? "page" : undefined}
                href={{ pathname: news, query: { ...(query && { q: query }), category: key } }}>
                {label}
              </Link>
            ))}
          </nav>
          {query && <p className="result-count">
            {en ? `“${query}” · ${results.length} ${results.length === 1 ? "article" : "articles"} ` : `「${query}」找到 ${results.length} 篇文章 `}
            <Link href={news}>{en ? "Clear search" : "清除搜尋"}</Link></p>}
          {results.length ? <StoryGrid lang={lang} items={results} /> : (
            <p className="empty">{en ? "No matches. Try " : "找不到相關文章，試試「"}
              <Link href={news + "?q=Mil+Mill"}>{en ? "Mil Mill" : "喵坊"}</Link>{en ? " or " : "」或「"}
              <Link href={news + "?q=transport"}>{en ? "transport" : "交通"}</Link>{en ? "." : "」。"}</p>
          )}
        </>
      )}
    </main>
  );
}
