import { Alerts } from "@/app/_community/alerts";
import { storiesFor } from "@/app/stories";

export const metadata = { title: "我的通知", robots: { index: false } };

export default function Page() {
  return <Alerts lang="zh" titles={Object.fromEntries(storiesFor("zh").map(s => [s.slug, s.title]))} />;
}
