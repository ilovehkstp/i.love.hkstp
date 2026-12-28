import { Article, articleMetadata, articleSlugs } from "@/app/article";

export function generateStaticParams() {
  return articleSlugs();
}

export async function generateMetadata({ params }: PageProps<"/en/news/[slug]">) {
  return articleMetadata("en", (await params).slug);
}

export default async function Page({ params }: PageProps<"/en/news/[slug]">) {
  return <Article lang="en" slug={(await params).slug} />;
}
