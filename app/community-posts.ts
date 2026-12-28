type Issue = {
  number: number;
  title: string;
  body: string | null;
  state: string;
  user: { login: string } | null;
  pull_request?: unknown;
};

export function selectPosts(issues: Issue[]) {
  const posts = [];
  for (const issue of issues) {
    if (issue.pull_request || issue.state !== "open" || !issue.title.startsWith("[投稿]")) continue;
    const title = issue.title.slice("[投稿]".length).trim();
    const body = issue.body?.trim();
    if (!title || !body || !issue.user) continue;
    posts.push({
      id: issue.number, title, body: body.slice(0, 4000),
      truncated: body.length > 4000, author: issue.user.login,
    });
    if (posts.length === 12) break;
  }
  return posts;
}
