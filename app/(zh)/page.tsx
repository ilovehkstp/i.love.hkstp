import { Home } from "@/app/home";
import { alternates } from "@/app/locale";

export const metadata = { alternates: alternates("zh") };

export default function Page() {
  return <Home lang="zh" />;
}
