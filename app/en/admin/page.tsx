import { Admin } from "@/app/_community/admin";

export const metadata = { title: "Community review", robots: { index: false } };

export default async function Page() {
  return <Admin lang="en" />;
}
