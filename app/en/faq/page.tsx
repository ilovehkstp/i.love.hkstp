import { FAQ, faqMetadata } from "@/app/faq-content";

export const metadata = faqMetadata("en");

export default function Page() {
  return <FAQ lang="en" />;
}
