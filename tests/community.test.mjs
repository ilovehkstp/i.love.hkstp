import { test } from "node:test";
import assert from "node:assert/strict";
import { selectPosts } from "../app/community-posts.ts";

const issue = {
  number: 7, title: "[投稿] 園區", body: " My story ", state: "open", user: { login: "reader" },
};

test("show complete submissions and omit withdrawn posts, unrelated issues and pull requests", () => {
  const excluded = [
    { state: "closed" }, { pull_request: {} }, { title: "園區" }, { title: "[投稿] " },
    { body: null }, { body: " " }, { user: null },
  ];
  assert.deepEqual(selectPosts([issue, ...excluded.map((change) => ({ ...issue, ...change }))]), [
    { id: 7, title: "園區", body: "My story", truncated: false, author: "reader" },
  ]);
});

test("preserve newest-first order and limit the feed and preview length", () => {
  const issues = Array.from({ length: 15 }, (_, i) => ({ ...issue, number: 15 - i, body: "x".repeat(4001) }));
  const posts = selectPosts(issues);
  assert.equal(posts.length, 12);
  assert.equal(posts[0].id, 15);
  assert.equal(posts[11].id, 4);
  assert.equal(posts[0].body.length, 4000);
  assert.ok(posts[0].truncated);
});
