import { repository } from "../../locale";

type Issue = {
  number: number;
  title: string;
  body: string | null;
  state: string;
  user: { login: string } | null;
  pull_request?: unknown;
};

export async function GET() {
  try {
    const response = await fetch(
      `https://api.github.com/repos/${repository}/issues?state=open&per_page=100&sort=created&direction=desc`,
      {
        headers: { Accept: "application/vnd.github+json", "User-Agent": "ILoveHKSTP-Community" },
        next: { revalidate: 180 },
        signal: AbortSignal.timeout(7000),
      },
    );
    if (!response.ok) throw new Error("Issue list unavailable");
    const issues: Issue[] = await response.json();
    const posts = issues.flatMap((issue) => {
      if (issue.pull_request || issue.state !== "open" || !issue.title.startsWith("[投稿]")) return [];
      const title = issue.title.slice("[投稿]".length).trim();
      const body = issue.body?.trim();
      if (!title || !body || !issue.user) return [];
      return [{ id: issue.number, title, body: body.slice(0, 4000), truncated: body.length > 4000, author: issue.user.login }];
    });
    return Response.json(posts.slice(0, 12), {
      headers: { "Cache-Control": "public, max-age=30, s-maxage=120", "X-Robots-Tag": "noindex" },
    });
  } catch {
    return Response.json({ error: "unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
