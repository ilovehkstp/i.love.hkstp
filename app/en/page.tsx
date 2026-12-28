import { Home } from "@/app/home";
import { alternates } from "@/app/locale";

export const metadata = { alternates: alternates("en") };

export default function Page() {
  return <Home lang="en" />;
}
