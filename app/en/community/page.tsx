import { Forum } from "@/app/_community/feed";

export const metadata = { title: "Discussions" };

export default async function Page({ searchParams }: PageProps<"/en/community">) {
  return <Forum lang="en" params={await searchParams} />;
}
