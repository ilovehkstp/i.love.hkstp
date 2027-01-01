import { Submit } from "@/app/_community/submit";

export const metadata = { title: "我要投稿", robots: { index: false } };

export default async function Page() {
  return <Submit lang="zh" />;
}
