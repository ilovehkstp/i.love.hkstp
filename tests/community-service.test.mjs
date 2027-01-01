import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { communityRss } from "../app/api/community/rss.ts";
import { community, limit } from "../app/api/community/service.ts";

// Exercise the migration and actual SQL without credentials or a remote database.
function fixture(t) {
  const sqlite = new DatabaseSync(":memory:");
  t.after(() => sqlite.close());
  const migrations = new URL("../migrations/", import.meta.url);
  for (const name of readdirSync(migrations).filter(n => n.endsWith(".sql")).sort()) {
    sqlite.exec(readFileSync(new URL(name, migrations), "utf8"));
  }
  const db = {
    prepare(text) {
      const stmt = sqlite.prepare(text);
      return { all: () => ({ results: stmt.all() }), bind: (...params) => ({
        first: () => stmt.get(...params),
        all: () => ({ results: stmt.all(...params).map(row => ({ ...row })) }),
        run: () => ({ meta: stmt.run(...params) }),
      }) };
    },
    batch(statements) {
      return statements.map(stmt => {
        const result = stmt.all();
        return { ...result, meta: sqlite.prepare("SELECT changes() AS changes").get() };
      });
    },
  };
  const as = (member = null) => (action, data = {}) =>
    community(db, { member, admin: member === "moderator" }, { action, ...data }, ["transport", "robot"]);
  return { db, sqlite, guest: as(), member: as("user1"), other: as("user2"), admin: as("moderator") };
}
const story = { title: "Park", body: "My story", byline: "", category: "life" };

test("Markdown source survives review and publication verbatim", async t => {
  const { guest, admin } = fixture(t);
  const body = "    indented code\n\n## 園區\n\n**Hello**  \n[Details](https://example.org)\n";
  await guest("submit", {...story,body});
  const [pending] = await admin("queue", {status:"pending"});
  assert.equal(pending.body,body);
  await assert.rejects(guest("thread",{thread:String(pending.id)}),{status:404});
  await admin("moderate",{id:pending.id,decision:"published"});
  assert.equal((await guest("thread",{thread:String(pending.id)})).post.body,body);
  await assert.rejects(guest("submit",{...story,body:" ".repeat(10)}),{status:400});
  await assert.rejects(guest("submit",{...story,body:"x".repeat(8001)}),{status:400});
});

test("only admins can publish, private receipts allow withdrawal and cannot be recovered publicly", async t => {
  const { guest, member, admin, sqlite } = fixture(t);
  await assert.rejects(guest("submit", { ...story, body: "   " }), {status:400});
  const {receipt} = await guest("submit", story);
  assert.notEqual(sqlite.prepare("SELECT receipt FROM posts").get().receipt, receipt);
  assert.equal((await guest("status", {receipt})).status, "pending");
  await assert.rejects(guest("withdraw", {receipt:"incorrect"}), {status:404});
  assert.deepEqual(await guest("feed"), []);
  await assert.rejects(member("thread", {thread:"1"}), {status:404});
  await assert.rejects(guest("queue", {status:"pending"}), {status:403});
  const approve = {id:1, decision:"published"};
  await assert.rejects(member("moderate", approve), {status:403});
  await admin("moderate", approve);
  assert.equal((await guest("feed"))[0].title, story.title);
  const post = (await guest("thread", {thread:"1"})).post;
  assert.equal(post.byline, "");
  assert.equal("receipt" in post, false);
  assert.equal((await guest("withdraw", {receipt})).status, "withdrawn");
  await assert.rejects(admin("moderate", approve), {status:409});
  assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM moderation_log").get().n, 1);
  assert.deepEqual(await guest("feed"), []);
});

test("one vote per member, separate accounts and validated bookmarks", async t => {
  const { guest, member, other } = fixture(t);
  const thread = "transport";
  for (const action of ["comment", "vote", "report", "account", "bookmark"]) {
    await assert.rejects(guest(action,{thread}), {status:401});
  }
  for (const value of [1,1,-1]) await member("vote", {thread,value});
  assert.equal((await member("thread",{thread})).mine, -1);
  await other("vote",{thread,value:1});
  assert.equal((await guest("thread",{thread})).score, 0);
  await member("vote",{thread,value:0});
  assert.equal((await guest("thread",{thread})).score, 1);
  await assert.rejects(member("vote",{thread,value:5}),{status:400});
  await assert.rejects(member("bookmark",{slug:"missing",saved:true}),{status:400});
  await member("bookmark",{slug:thread,saved:true});
  assert.deepEqual((await member("account")).saved,[thread]);
  assert.deepEqual((await other("account")).saved,[]);
  await member("bookmark",{slug:thread,saved:false});
  assert.deepEqual((await member("account")).saved,[]);
});

test("reply and report targets must belong to the visible thread", async t => {
  const { guest, member, other, admin } = fixture(t);
  const thread = "robot";
  const comment = {thread,body:"Hello",byline:"A"};
  await member("comment",comment);
  await assert.rejects(member("comment",{...comment,thread:"transport",parent:1}),{status:400});
  await other("comment",{...comment,body:"Hi!",parent:1});
  await other("deleteComment",{thread,id:1});
  const comments = (await guest("thread",{thread})).comments;
  assert.equal(comments[0].body, "Hello");
  assert.equal("member" in comments[0], false);
  assert.equal(comments[1].parent, 1);
  await assert.rejects(other("report",{thread:"transport",comment:1,reason:"spam"}),{status:400});
  await other("report",{thread,comment:1,reason:"spam"});
  const reports = await admin("queue",{status:"reports"});
  assert.equal(reports[0].reason,"spam");
  await admin("moderate",{decision:"remove",id:reports[0].id});
  assert.equal((await guest("thread",{thread})).comments[0].body,"");
  assert.deepEqual(await admin("queue",{status:"reports"}),[]);
});

test("rate limits are isolated by bucket", async t => {
  const {db} = fixture(t);
  await limit(db,"first",1);
  await assert.rejects(limit(db,"first",1),{status:429});
  await limit(db,"second",1);
});

test("forum filters, pagination and pinning never expose unpublished topics", async t => {
  const { guest, member, admin } = fixture(t);
  for (let i = 1; i <= 14; i++) {
    await guest("submit", { ...story, title: "Lunch " + i, tags: i === 1 ? "#Food #午餐" : "", category:"food" });
    if (i < 14) await admin("moderate", {decision:"published", id:i});
  }
  await assert.rejects(member("moderate", {decision:"pin", id:1}), {status:403});
  await assert.rejects(admin("moderate", {decision:"pin", id:14}), {status:409});
  await member("vote", {thread:"2",value:1});
  assert.equal((await guest("forum", {sort:"score"}))[0].id, 2);
  await admin("moderate", {decision:"pin", id:1});
  assert.equal((await guest("forum"))[0].id, 1);
  assert.deepEqual((await guest("forum",{page:2})).map(p=>p.id),[2]);
  assert.equal((await guest("forum",{category:"food",search:"#午餐"})).length,1);
  assert.deepEqual(await guest("forum",{search:"Lunch 14"}),[]);
  await assert.rejects(guest("submit",{...story, tags:"a b c d e f"}),{status:400});
});

test("a poll accepts one changeable choice per account only after approval", async t => {
  const {guest, member, other, admin} = fixture(t);
  const thread = "1";
  await assert.rejects(guest("submit", {...story, options:["A","a "]}),{status:400});
  await guest("submit", {...story, options:["A","B"]});
  await assert.rejects(member("ballot",{thread,choice:1}),{status:404});
  await admin("moderate",{decision:"published", id:1});
  await assert.rejects(guest("ballot",{thread,choice:1}),{status:401});
  await assert.rejects(member("ballot",{thread,choice:3}),{status:400});
  await member("ballot",{thread,choice:1});
  await member("ballot",{thread,choice:2});
  await other("ballot",{thread,choice:2});
  assert.deepEqual((await member("thread",{thread})).counts,[{choice:2,total:2,mine:1}]);
});

test("alerts respect subscriptions, account boundaries, removal and read state", async t => {
  const {guest,member,other,admin} = fixture(t);
  const {receipt} = await guest("submit",story);
  await admin("moderate",{decision:"published",id:1});
  const thread = "1";
  const comment = {thread,byline:"",body:"Lunch?"};
  await member("comment",comment);
  await other("comment",comment);
  await member("follow",{thread,following:true});
  await other("comment",{...comment,parent:1});
  await other("comment",comment);
  await assert.rejects(guest("alerts"),{status:401});
  assert.deepEqual((await member("alerts")).map(x=>x.id),[4,3]);
  assert.deepEqual(await other("alerts"),[]);
  assert.equal((await member("readAlerts",{through:4}))[0].unread,0);
  await member("follow",{thread,following:false});
  assert.deepEqual((await member("alerts")).map(x=>x.id),[3]);
  await other("deleteComment",{thread,id:3});
  assert.deepEqual(await member("alerts"),[]);
  await other("comment",{...comment,parent:1});
  assert.equal((await member("alerts"))[0].unread,1);
  await guest("withdraw",{receipt});
  assert.deepEqual(await member("alerts"),[]);
});

test("only the author can edit a visible comment", async t => {
  const {member,other,guest} = fixture(t);
  const thread = "robot";
  const edit = {thread,id:1,body:"Update"};
  await member("comment",{thread,byline:"A",body:"Original"});
  await assert.rejects(other("editComment",edit),{status:404});
  await member("editComment",edit);
  const {comments} = await guest("thread",{thread});
  assert.ok(comments[0].edited);
  assert.equal(comments[0].body,"Update");
  await member("deleteComment",{thread,id:1});
  await assert.rejects(member("editComment",edit),{status:404});
});

test("scheduled stories appear only when due, including their photos", async t => {
  const {guest,admin,db,sqlite} = fixture(t);
  const {receipt} = await guest("submit",story);
  sqlite.exec("UPDATE posts SET media='test.jpg' WHERE id=1");
  const media = {get: async () => ({arrayBuffer: async () => new Uint8Array([42]).buffer})};
  const photo = (admin=false) => community(db,{member:admin?"moderator":null,admin},{action:"photo",id:1},[],media);
  const when = Math.floor(Date.now()/1000)+3600;
  await admin("moderate",{decision:"schedule",id:1,when});
  assert.equal((await guest("status",{receipt})).status,"scheduled");
  assert.equal((await admin("queue",{status:"scheduled"})).length,1);
  assert.deepEqual(await guest("feed"),[]);
  assert.deepEqual(await guest("forum"),[]);
  await assert.rejects(guest("thread",{thread:"1"}),{status:404});
  await assert.rejects(photo(),{status:404});
  assert.ok((await photo(true)).src);
  sqlite.exec("UPDATE posts SET publish_at=unixepoch()-1 WHERE id=1");
  assert.equal((await guest("feed")).length,1);
  assert.ok((await photo()).src);
  await guest("withdraw",{receipt});
  await assert.rejects(photo(),{status:404});
});

test("RSS exports escaped titles and stable public links without receipts or unpublished content", async t => {
  const {admin,guest,db} = fixture(t);
  const {receipt} = await guest("submit",{...story,title:"<Hello> & 你好"});
  const feed = async () => (await communityRss(db,"https://example.org","en")).text();
  assert.doesNotMatch(await feed(),/<item>/);
  await admin("moderate",{id:1,decision:"published"});
  const xml = await feed();
  assert.match(xml,/&lt;Hello&gt; &amp; 你好/);
  assert.match(xml,/https:\/\/example.org\/en\/community\/1/);
  assert.ok(!xml.includes(receipt) && !xml.includes(story.body));
  await guest("withdraw",{receipt});
  assert.doesNotMatch(await feed(),/<item>/);
});

test("private D1 photos require approval and are deleted on withdrawal or rejection", async t => {
  const { guest, admin, sqlite } = fixture(t);
  const bytes = Buffer.alloc(384 * 1024);
  bytes.writeUInt16BE(0xffd8, 0);
  bytes.writeUInt16BE(0xffd9, bytes.length - 2);
  const photo = "data:image/jpeg;base64," + bytes.toString("base64");
  const data = { ...story, photo, alt: "Garden" };
  await assert.rejects(guest("submit", { ...data, alt: "" }), { status: 400 });
  await assert.rejects(guest("submit", { ...data, photo: "data:image/jpeg;base64,invalid" }), { status: 400 });
  const {receipt} = await guest("submit", data);
  await assert.rejects(guest("photo", {id:1}), {status:404});
  assert.equal((await admin("photo", {id:1})).src, photo);
  await admin("moderate", {id:1, decision:"published"});
  assert.equal((await guest("photo", {id:1})).src, photo);
  assert.equal("src" in (await guest("feed"))[0], false);
  await guest("withdraw", {receipt});
  await assert.rejects(admin("photo", {id:1}), {status:404});
  await guest("submit", data);
  await admin("moderate", {id:2, decision:"rejected"});
  assert.equal(sqlite.prepare("SELECT count(*) n FROM story_photos").get().n, 0);
  sqlite.exec("WITH RECURSIVE n(i) AS (VALUES(1) UNION ALL SELECT i+1 FROM n WHERE i<256) INSERT INTO story_photos SELECT i,'test' FROM n");
  await assert.rejects(guest("submit", data), {status:507});
  await guest("submit", story);
  assert.equal(sqlite.prepare("SELECT count(*) n FROM posts").get().n, 3);
});

test("comment preferences are private, keep direct replies and preserve read state", async t => {
  const { guest, member, other, admin } = fixture(t);
  const thread = "transport";
  const prefs = { nickname:" Park reader ", repliesOnly:true };
  await assert.rejects(guest("preferences",prefs),{status:401});
  await assert.rejects(member("preferences",{...prefs,nickname:"x".repeat(41)}),{status:400});
  await assert.rejects(member("preferences",{...prefs,repliesOnly:"yes"}),{status:400});
  await member("follow",{thread,following:true});
  await member("comment",{thread,body:"Hello",byline:""});
  await other("comment",{thread,body:"General",byline:""});
  assert.equal((await member("account")).unread,true);
  const account = await member("preferences",prefs);
  assert.equal(account.nickname,"Park reader");
  assert.equal(account.unread,false);
  assert.equal((await other("account")).nickname,"");
  assert.deepEqual(await member("alerts"),[]);
  await admin("comment",{thread,parent:1,body:"Reply",byline:""});
  assert.equal((await member("account")).unread,true);
  assert.deepEqual((await member("alerts")).map(r=>r.preview),["Reply"]);
  await member("readAlerts",{through:3});
  assert.equal((await member("preferences",{nickname:"",repliesOnly:false})).unread,false);
  assert.equal((await guest("thread",{thread})).comments[0].byline,"");
});
