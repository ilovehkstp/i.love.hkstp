import { Shell, siteMetadata } from "@/app/shell";

export const metadata = siteMetadata("zh");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="zh">{children}</Shell>;
}
