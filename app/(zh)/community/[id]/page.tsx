import { ReaderPage } from "@/app/_community/thread";

export const metadata = { title: "讀者投稿", robots: { index: false } };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <ReaderPage lang="zh" id={(await params).id} />;
}
