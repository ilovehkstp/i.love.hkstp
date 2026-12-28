import { FAQ, faqMetadata } from "@/app/faq-content";

export const metadata = faqMetadata("zh");

export default function Page() {
  return <FAQ lang="zh" />;
}
