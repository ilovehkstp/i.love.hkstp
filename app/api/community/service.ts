import type { D1Database, D1PreparedStatement, R2Bucket } from "@cloudflare/workers-types";

import { topics } from "../../_community/topics.mjs";

export type Viewer = { member: string | null; admin: boolean };
type Input = Record<string, unknown>;

export class CommunityError extends Error {
  status: number;
  constructor(status = 400) {
    super("Community request failed");
    this.status = status;
  }
}

function field(value: unknown, max: number, optional = false) {
  if (typeof value !== "string" || value.length > max || (!optional && !value.trim())) {
    throw new CommunityError();
  }
  return value.trim();
}

function id(value: unknown) {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 1) throw new CommunityError();
  return value;
}

export async function digest(value: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), (n) => n.toString(16).padStart(2, "0")).join("");
}

// A fixed hourly window, shared across instances. Never persist a guest's raw address.
export async function limit(db: D1Database, key: string, max: number) {
  const hour = Math.floor(Date.now() / 3600000);
  const bucket = await digest(hour + ":" + key);
  const row = await db.prepare(`INSERT INTO rate_limits VALUES (?, ?, 1)
    ON CONFLICT(bucket) DO UPDATE SET hits=hits+1 WHERE hits < ? RETURNING hits`)
    .bind(bucket, hour + 1, max).first();
  if (!row) throw new CommunityError(429);
  if (row.hits === 1) await db.prepare("DELETE FROM rate_limits WHERE expires <= ?").bind(hour).run();
}

const columns = "id, title, body, byline, category, created, pinned, tags, poll, alt";
const validTopic = (value: string) => Object.hasOwn(topics, value);

function parseTags(raw: unknown) {
  const tags = field(raw ?? "", 150, true).split(/[\s,#，]+/).filter(Boolean);
  if (tags.length > 5 || tags.some(tag => !/^[\p{L}\p{N}_-]{1,24}$/u.test(tag))) throw new CommunityError();
  return [...new Set(tags.map(tag => tag.toLowerCase()))].join(" ");
}
export async function community(db: D1Database, viewer: Viewer, input: Input, articles: string[], media?: R2Bucket) {
  const { action } = input;
  const { member, admin } = viewer;
  const sql = (query: string, ...args: unknown[]) => db.prepare(query).bind(...args);
  const rows = async (stmt: D1PreparedStatement) => (await stmt.all()).results;

  if (action === "photo") {
    const row = await sql(`SELECT media FROM posts WHERE id=? AND media IS NOT NULL
      AND (id IN (SELECT id FROM visible_posts WHERE id=?) OR (?=1 AND status!='withdrawn'))`,
      id(input.id), id(input.id), admin && member ? 1 : 0).first<{media:string}>();
    if (!row) throw new CommunityError(404);
    if (row.media.startsWith("d1:")) {
      const image = await sql("SELECT src FROM story_photos WHERE media=?", row.media).first();
      if (!image) throw new CommunityError(404);
      return image;
    }
    if (!media) throw new CommunityError(404);
    const file = await media.get(row.media);
    if (!file) throw new CommunityError(404);
    return {src: "data:image/jpeg;base64," + Buffer.from(await file.arrayBuffer()).toString("base64")};
  }
  if (action === "forum") {
    const category = field(input.category ?? "", 20, true);
    if (category && !validTopic(category)) throw new CommunityError();
    const search = field(input.search ?? "", 100, true);
    const order = input.sort === "score" ? "score DESC" : input.sort === "replies" ? "replies DESC" : "p.publish_at DESC";
    const page = id(input.page ?? 1);
    if (page > 10000) throw new CommunityError();
    const values = [];
    let filter = "";
    if (category) {
      filter += " AND p.category=?";
      values.push(category);
    }
    if (search.startsWith("#")) {
      filter += " AND instr(' ' || p.tags || ' ', ?) > 0";
      values.push(" " + search.slice(1).toLowerCase() + " ");
    } else if (search) {
      filter += " AND instr(lower(p.title || ' ' || p.tags || ' ' || p.body), lower(?)) > 0";
      values.push(search);
    }
    return rows(sql(`SELECT p.id,p.title,p.byline,p.category,p.created,p.pinned,p.tags,
        (SELECT COUNT(*) FROM comments WHERE thread=CAST(p.id AS TEXT) AND removed=0) replies,
        (SELECT COALESCE(SUM(value),0) FROM votes WHERE thread=CAST(p.id AS TEXT)) score
      FROM visible_posts p WHERE 1 ${filter}
      ORDER BY p.pinned DESC, ${order}, p.id DESC LIMIT 13 OFFSET ?`, ...values, (page-1)*12));
  }
  if (action === "feed") {
    return rows(sql(`SELECT id,title,byline,category,created,pinned,tags FROM visible_posts
      ORDER BY pinned DESC,publish_at DESC,id DESC LIMIT 6`));
  }
  if (action === "submit") {
    const title = field(input.title, 120);
    // Leading indentation and trailing spaces carry meaning in Markdown.
    const body = input.body;
    if (typeof body !== "string" || !body.trim() || body.length > 8000) throw new CommunityError();
    const byline = field(input.byline, 40, true);
    const category = field(input.category, 20);
    if (!validTopic(category)) throw new CommunityError();
    const tags = parseTags(input.tags);
    const options = input.options ?? [];
    if (!Array.isArray(options) || options.length > 6 || options.length === 1) throw new CommunityError();
    const choices = options.map(option => field(option, 80));
    if (new Set(choices.map(c => c.toLowerCase())).size !== choices.length) throw new CommunityError();
    const receipt = crypto.randomUUID();
    const values = [title, body, byline, category, await digest(receipt), tags,
      choices.length ? JSON.stringify(choices) : null];
    const insert = "INSERT INTO posts(title,body,byline,category,receipt,tags,poll,media,alt)";
    let key = null;
    let alt = "";
    if (input.photo != null) {
      alt = field(input.alt, 200);
      const photo = field(input.photo, 524311);
      if (!photo.startsWith("data:image/jpeg;base64,")) throw new CommunityError();
      const bytes = Buffer.from(photo.slice(23), "base64");
      if (bytes.length < 64 || bytes.toString("base64") !== photo.slice(23) || bytes.readUInt16BE(0) !== 0xffd8 ||
          bytes.readUInt16BE(bytes.length - 2) !== 0xffd9 || bytes.includes("Exif\0\0")) {
        throw new CommunityError();
      }
      if (!media) {
        // One D1 transaction reserves a slot and creates the matching post.
        // At capacity text-only submissions remain available.
        const slot = "d1:" + crypto.randomUUID();
        const [image] = await db.batch([
          sql(`INSERT INTO story_photos(media,src) SELECT ?,?
            WHERE (SELECT count(*) FROM story_photos) < 256`, slot, photo),
          sql(`${insert} SELECT ?,?,?,?,?,?,?,media,? FROM story_photos WHERE media=?`, ...values, alt, slot),
        ]);
        if (!image.meta.changes) throw new CommunityError(507);
        return { receipt };
      }
      key = "stories/" + crypto.randomUUID() + ".jpg";
      await media.put(key, bytes, {httpMetadata:{contentType:"image/jpeg"}});
    }
    try {
      await sql(`${insert} VALUES(?,?,?,?,?,?,?,?,?)`, ...values, key, alt).run();
    } catch (err) {
      if (key) await media?.delete(key);
      throw err;
    }
    return { receipt };
  }
  if (action === "status" || action === "withdraw") {
    const receipt = await digest(field(input.receipt, 64));
    if (action === "withdraw") {
      await sql("UPDATE posts SET status='withdrawn' WHERE receipt=?", receipt).run();
    }
    const post = await sql("SELECT id,title,CASE WHEN status='published' AND publish_at>unixepoch() THEN 'scheduled' ELSE status END AS status FROM posts WHERE receipt=?", receipt).first();
    if (!post) throw new CommunityError(404);
    return post;
  }
  if (action === "queue" || action === "moderate") {
    if (!admin || !member) throw new CommunityError(403);
    if (action === "queue") {
      const before = id(input.before ?? Number.MAX_SAFE_INTEGER);
      if (input.status === "reports") {
        return rows(sql(`SELECT r.id,r.thread,r.comment,r.reason,r.created,p.title,p.alt,
            COALESCE(c.body,p.body) AS body FROM reports r
          LEFT JOIN posts p ON CAST(r.thread AS INTEGER)=p.id
          LEFT JOIN comments c ON r.comment=c.id
          WHERE r.resolved=0 AND r.id < ? ORDER BY r.id DESC LIMIT 21`, before));
      }
      const status = field(input.status, 20);
      if (status === "scheduled" || status === "published") {
        const comparison = status === "scheduled" ? ">" : "<=";
        return rows(sql(`SELECT ${columns},publish_at FROM posts WHERE status='published'
          AND publish_at ${comparison} unixepoch() AND id < ? ORDER BY id DESC LIMIT 21`, before));
      }
      if (!["pending","rejected"].includes(status)) throw new CommunityError();
      return rows(sql(`SELECT ${columns} FROM posts WHERE status=? AND id < ? ORDER BY id DESC LIMIT 21`, status, before));
    }
    const target = id(input.id);
    const decision = field(input.decision, 20);
    const statements = [];
    if (decision === "schedule") {
      const when = id(input.when);
      if (when * 1000 <= Date.now() || when > 253402300799) throw new CommunityError();
      statements.push(sql("UPDATE posts SET status='published',publish_at=? WHERE id=? AND status='pending'",when,target));
    } else if (decision === "published" || decision === "rejected") {
      statements.push(sql("UPDATE posts SET status=?,publish_at=unixepoch() WHERE id=? AND status != 'withdrawn'", decision, target));
    } else if (decision === "pin" || decision === "unpin") {
      statements.push(sql("UPDATE posts SET pinned=? WHERE id=? AND status='published'", decision === "pin" ? 1 : 0, target));
    } else if (decision === "dismiss" || decision === "remove") {
      if (decision === "remove") {
        statements.push(
          sql("UPDATE comments SET removed=1 WHERE id=(SELECT comment FROM reports WHERE id=? AND resolved=0)", target),
          sql(`UPDATE posts SET status='rejected' WHERE status='published' AND id=(
            SELECT thread FROM reports WHERE id=? AND resolved=0 AND comment IS NULL)`, target)
        );
      }
      statements.push(sql("UPDATE reports SET resolved=1 WHERE id=? AND resolved=0", target));
    } else {
      throw new CommunityError();
    }
    statements.push(sql(`INSERT INTO moderation_log(moderator,action,target)
      SELECT ?,?,? WHERE changes() > 0`, member, decision, target));
    const result = await db.batch(statements);
    if (!result.at(-2)?.meta.changes) throw new CommunityError(409);
    return { ok: true };
  }
  // Share the same visibility rules between the inbox and the header indicator.
  const activity = (unreadOnly: boolean) => sql(`WITH prefs AS (
      SELECT COALESCE(i.last_read,0) last_read, COALESCE(i.replies_only,0) replies_only
      FROM (SELECT 1) LEFT JOIN inbox i ON i.member=?
    ), activity AS (
      SELECT child.id FROM comments parent JOIN comments child ON child.parent=parent.id
        WHERE parent.member=? AND parent.removed=0
      UNION
      SELECT c.id FROM follows f JOIN comments c ON c.thread=f.thread AND c.id>f.since
        WHERE f.member=? AND (SELECT replies_only FROM prefs)=0
    )
    SELECT ${unreadOnly ? "1" : "c.id,c.created,c.thread,p.title,substr(c.body,1,160) preview,c.id>prefs.last_read unread"}
    FROM activity a JOIN comments c ON c.id=a.id CROSS JOIN prefs
    LEFT JOIN visible_posts p ON p.id=c.thread
    WHERE c.removed=0 AND c.member!=? AND (p.id IS NOT NULL OR c.thread IN (SELECT value FROM json_each(?)))
    ${unreadOnly ? "AND c.id>prefs.last_read LIMIT 1" : "ORDER BY c.id DESC LIMIT 50"}`,
    member,member,member,member,JSON.stringify(articles));

  if (action === "account" || action === "bookmark" || action === "preferences") {
    if (!member) throw new CommunityError(401);
    if (action === "preferences") {
      const nickname = field(input.nickname, 40, true);
      if (typeof input.repliesOnly !== "boolean") throw new CommunityError();
      await sql(`INSERT INTO inbox(member,nickname,replies_only) VALUES(?,?,?)
        ON CONFLICT(member) DO UPDATE SET nickname=excluded.nickname,replies_only=excluded.replies_only`,
        member, nickname, input.repliesOnly ? 1 : 0).run();
    }
    if (action === "bookmark") {
      const slug = field(input.slug, 100);
      if (!articles.includes(slug) || typeof input.saved !== "boolean") throw new CommunityError();
      await sql(input.saved ? "INSERT OR IGNORE INTO bookmarks VALUES (?,?)" :
        "DELETE FROM bookmarks WHERE member=? AND slug=?", member, slug).run();
    }
    const [saved, profile, unread] = await db.batch<Record<string, unknown>>([
      sql("SELECT slug FROM bookmarks WHERE member=?", member),
      sql("SELECT nickname,replies_only FROM inbox WHERE member=?", member),
      activity(true),
    ]);
    return { admin, saved: saved.results.map(row => row.slug), nickname: profile.results[0]?.nickname ?? "",
      repliesOnly: Boolean(profile.results[0]?.replies_only), unread: unread.results.length > 0 };
  }

  if (action === "alerts" || action === "readAlerts") {
    if (!member) throw new CommunityError(401);
    if (action === "readAlerts") {
      await sql(`INSERT INTO inbox(member,last_read) SELECT ?, MIN(?, COALESCE(MAX(id),0)) FROM comments WHERE 1
        ON CONFLICT(member) DO UPDATE SET last_read=MAX(last_read,excluded.last_read)`, member, id(input.through)).run();
    }
    return rows(activity(false));
  }

  const thread = field(input.thread, 100);
  const post = articles.includes(thread) ? null : await sql(
    `SELECT ${columns} FROM visible_posts WHERE CAST(id AS TEXT)=? AND id=?`, thread, thread
  ).first();
  if (!post && !articles.includes(thread)) throw new CommunityError(404);
  if (action === "thread") {
    const [votes, comments] = await db.batch<Record<string, unknown>>([
      sql("SELECT COALESCE(SUM(value),0) score, COALESCE(MAX(CASE WHEN member=? THEN value END),0) mine FROM votes WHERE thread=?", member, thread),
      sql(`SELECT id,parent,CASE WHEN removed=0 THEN byline ELSE '' END AS byline,created,edited,removed,CASE WHEN removed=0 THEN body ELSE '' END AS body,
        member=? AS mine FROM comments WHERE thread=? AND id>? ORDER BY id LIMIT 51`,
        member, thread, input.after ? id(input.after) : 0),
    ]);
    const counts = post?.poll ? await rows(sql(
      "SELECT choice,COUNT(*) total,MAX(member=?) mine FROM ballots WHERE post=? GROUP BY choice", member, post.id
    )) : [];
    const following = member && await sql("SELECT 1 FROM follows WHERE member=? AND thread=?", member, thread).first();
    return { post, ...votes.results[0], comments: comments.results, counts, following: Boolean(following) };
  }
  if (!member) throw new CommunityError(401);
  switch (action) {
    case "follow": {
      if (typeof input.following !== "boolean") throw new CommunityError();
      await sql(input.following
        ? "INSERT OR IGNORE INTO follows SELECT ?,?,COALESCE(MAX(id),0) FROM comments"
        : "DELETE FROM follows WHERE member=? AND thread=?", member, thread).run();
      break;
    }
    case "ballot": {
      const choice = id(input.choice);
      if (!post?.poll || choice > JSON.parse(String(post.poll)).length) throw new CommunityError();
      await sql(`INSERT INTO ballots VALUES(?,?,?) ON CONFLICT(post,member)
        DO UPDATE SET choice=excluded.choice`, post.id, member, choice).run();
      break;
    }
    case "vote": {
      const value = input.value;
      if (value === 0) await sql("DELETE FROM votes WHERE thread=? AND member=?", thread, member).run();
      else if (value === 1 || value === -1) {
        await sql(`INSERT INTO votes VALUES(?,?,?) ON CONFLICT(thread,member)
          DO UPDATE SET value=excluded.value`, thread, member, value).run();
      } else throw new CommunityError();
      break;
    }
    case "comment": {
      const body = field(input.body, 2000);
      const byline = field(input.byline, 40, true);
      const parent = input.parent == null ? null : id(input.parent);
      if (parent && !await sql("SELECT id FROM comments WHERE id=? AND thread=? AND removed=0", parent, thread).first()) {
        throw new CommunityError();
      }
      await sql("INSERT INTO comments(thread,parent,member,byline,body) VALUES(?,?,?,?,?)",
        thread, parent, member, byline, body).run();
      break;
    }
    case "editComment": {
      const result = await sql(`UPDATE comments SET body=?,edited=unixepoch()
        WHERE member=? AND thread=? AND id=? AND removed=0`,
        field(input.body,2000),member,thread,id(input.id)).run();
      if (!result.meta.changes) throw new CommunityError(404);
      break;
    }
    case "deleteComment":
      await sql("UPDATE comments SET removed=1 WHERE member=? AND thread=? AND id=?", member, thread, id(input.id)).run();
      break;
    case "report": {
      const comment = input.comment == null ? null : id(input.comment);
      if (comment ? !await sql("SELECT id FROM comments WHERE id=? AND thread=? AND removed=0", comment, thread).first() : !post) {
        throw new CommunityError();
      }
      await sql("INSERT INTO reports(thread,comment,reason,reporter) VALUES (?,?,?,?)",
        thread, comment, field(input.reason, 500), member).run();
      break;
    }
    default: throw new CommunityError();
  }
  return { ok: true };
}
