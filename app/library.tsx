import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";
import { Bookmark } from "./bookmarks";
import type { Story } from "./stories";

export function Search({ query = "" }: { query?: string }) {
  return (
    <form action="/news" role="search" className="search">
      <Icon name="search" size={24} />
      <input key={query} type="search" name="q" aria-label="搜尋文章" placeholder="搜尋故事、公司或關鍵字…" defaultValue={query} />
      <button aria-label="搜尋" type="submit"><Icon name="arrow" size={27} /></button>
    </form>
  );
}

export function StoryGrid({ items }: { items: Story[] }) {
  return (
    <div className="grid">
      {items.map((story) => (
        <article className="card" key={story.slug}>
          <Link href={`/news/${story.slug}`}>
            <div className="cover">
              <Image src={`/art/${story.image}.webp`} alt={story.alt} width={764} height={508} unoptimized />
              <span className="tag">{story.category}</span>
            </div>
            <h3>{story.title}</h3>
            <p>{story.summary}</p>
          </Link>
          <Bookmark slug={story.slug} title={story.title} />
        </article>
      ))}
    </div>
  );
}
