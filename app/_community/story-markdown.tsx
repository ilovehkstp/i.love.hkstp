import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import styles from "./story-markdown.module.css";

// Keep the page title above user headings. Never fetch remote images on
// behalf of readers or reviewers. The moderated photo is rendered separately.
const components: Components = {
  h1: "h2",
  a({ href, children, title }) {
    if (!href || !/^(https?:\/\/|\/(?![\\/])|#)/i.test(href)) return <>{children}</>;
    return <a href={href} title={title} target="_blank" rel="ugc nofollow noopener noreferrer">{children}</a>;
  },
  img: ({ alt }) => <>{alt}</>,
  table: ({ children }) => <div className={styles.table}><table>{children}</table></div>,
};

export default function StoryMarkdown({ body }: { body: string }) {
  return <div className={styles.body} dir="auto">
    <Markdown remarkPlugins={[remarkGfm]} components={components}>{body}</Markdown>
  </div>;
}
