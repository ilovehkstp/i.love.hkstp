import { Archive, archiveMetadata } from "@/app/archive";

export const metadata = archiveMetadata("zh");

export default async function Page({ searchParams }: PageProps<"/news">) {
  return <Archive lang="zh" params={await searchParams} />;
}
