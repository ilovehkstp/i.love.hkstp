import { Submit } from "@/app/_community/submit";

export const metadata = { title: "Submit a story", robots: { index: false } };

export default async function Page() {
  return <Submit lang="en" />;
}
