import { ReaderPage } from "@/app/_community/thread";

export const metadata = { title: "Community post", robots: { index: false } };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <ReaderPage lang="en" id={(await params).id} />;
}
