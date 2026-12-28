import { Archive, archiveMetadata } from "@/app/archive";

export const metadata = archiveMetadata("en");

export default async function Page({ searchParams }: PageProps<"/en/news">) {
  return <Archive lang="en" params={await searchParams} />;
}
