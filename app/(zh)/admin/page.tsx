import { Admin } from "@/app/_community/admin";

export const metadata = { title: "社區審核", robots: { index: false } };

export default async function Page() {
  return <Admin lang="zh" />;
}
