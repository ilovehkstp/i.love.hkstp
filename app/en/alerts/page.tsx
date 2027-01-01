import { Alerts } from "@/app/_community/alerts";
import { storiesFor } from "@/app/stories";

export const metadata = { title: "My alerts", robots: { index: false } };

export default function Page() {
  return <Alerts lang="en" titles={Object.fromEntries(storiesFor("en").map(s => [s.slug, s.title]))} />;
}
