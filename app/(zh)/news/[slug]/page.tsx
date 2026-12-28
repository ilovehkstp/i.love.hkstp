import { Article, articleMetadata, articleSlugs } from "@/app/article";

export function generateStaticParams() {
  return articleSlugs();
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">) {
  return articleMetadata("zh", (await params).slug);
}

export default async function Page({ params }: PageProps<"/news/[slug]">) {
  return <Article lang="zh" slug={(await params).slug} />;
}
