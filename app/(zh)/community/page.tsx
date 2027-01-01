import { Forum } from "@/app/_community/feed";

export const metadata = { title: "園區討論" };

export default async function Page({ searchParams }: PageProps<"/community">) {
  return <Forum lang="zh" params={await searchParams} />;
}
