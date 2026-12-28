import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bookmark } from "../../bookmarks";
import { Icon } from "../../icons";
import { stories } from "../../stories";

export function generateStaticParams() {
  return stories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);
  if (!story) notFound();
  return {
    title: story.title,
    description: story.summary,
    alternates: { canonical: `/news/${story.slug}` },
  };
}

export default async function ArticlePage({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);
  if (!story) notFound();

  return (
    <main className="wrap article">
      <div className="article-nav">
        <Link className="more" href="/news">← 所有文章</Link>
        <Bookmark slug={slug} title={story.title} />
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
        <a className="source" href={story.url} target="_blank" rel="noopener noreferrer">
          {story.source} <Icon name="external" size={17} />
        </a>
      </article>
    </main>
  );
}
