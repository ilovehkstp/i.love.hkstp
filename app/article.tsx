import { Thread } from "./_community/thread";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bookmark } from "./bookmarks";
import { Icon } from "./icons";
import { alternates, localPath, type Language } from "./locale";
import { storiesFor } from "./stories";

export function articleSlugs() {
  return storiesFor("zh").map(({ slug }) => ({ slug }));
}

function findStory(lang: Language, slug: string) {
  return storiesFor(lang).find((item) => item.slug === slug) ?? notFound();
}

export function articleMetadata(lang: Language, slug: string) {
  const story = findStory(lang, slug);
  return {
    title: story.title,
    description: story.summary,
    alternates: alternates(lang, "/news/" + slug),
  };
}

export function Article({ slug, lang }: { slug: string; lang: Language }) {
  const story = findStory(lang, slug);
  const en = lang === "en";
  return (
    <main className="wrap article">
      <div className="article-nav">
        <Link className="more" href={localPath(lang, "/news")}>← {en ? "All articles" : "所有文章"}</Link>
        <Bookmark slug={slug} title={story.title} lang={lang} />
      </div>
      <article>
        <span className="tag">{story.category}</span>
        <h1>{story.title}</h1>
        <p className="deck">{story.summary}</p>
        <Image src={`/art/${story.image}.webp`} width={764} height={508} alt={story.alt} preload unoptimized />
        {story.sections.map(([heading, text]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
        <section className="sources">
          <h2>{en ? "Sources" : "資料來源"}</h2>
          {story.sources.map(({ label, url }) => (
            <a key={url} className="source" href={url} target="_blank" rel="noopener noreferrer">
              {label} <Icon name="external" size={17} />
            </a>
          ))}
        </section>
      </article>
      <Thread key={slug} thread={slug} lang={lang} />
    </main>
  );
}
