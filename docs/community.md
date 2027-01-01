# I Love HKSTP community roadmap

Keep the bilingual site, existing article URLs, search and local bookmarks working throughout the rollout. Guests can submit directly without an account.

## Release sequence

| Stage | Work | Estimated developer days |
| --- | --- | --- |
| 1. Publishing | Direct submissions, guest anonymity, optional byline, preview, private management, categories, reports, admin approval, removal, spam controls and audit history. Follow up with tags, images, pinning and editorial tools. | 4–7 |
| 2. Accounts | Email codes and Google sign-in through Clerk, synchronized bookmarks and member preferences. Follow up with account controls and language sync. | 3–5 |
| 3. Interaction | Member comments, replies and one changeable vote per member per story. Follow up with sharing, sorting, views, trending stories, reply alerts and member editing. | 4–6 |
| 4. Forum | Paginated discussions, polls, pinned topics and subscriptions. Start with general, workplace, food, transport, technology, jobs, housing, complaints, marketplace and events. | 4–7 |
| 5. Automation | Notification centre, mentions, review updates, opt-in digests with unsubscribe, scheduled publication, usage dashboard and duplicate checks for permitted RSS headlines and source links. Require editorial review. | 3–5 |
| Verification and release | Both languages, mobile and keyboard use, permissions, abuse controls, load tests, backups and deployment checks. | 3–5 |

The first release takes the eight launch priorities from stages 1–3. Readers can submit directly or anonymously. An authenticated administrator reviews submissions in a dashboard. Members can sign in with Google, comment, reply, upvote, downvote and sync bookmarks. Later work depends on community demand. Estimates are planning ranges.

## Backend and budget

Use the existing Next.js app on Cloudflare Workers, D1 for relational data, Clerk for identity and Turnstile for submission checks. Use D1 for the first 256 photos. Consider R2 if the collection grows. Email delivery is deferred. Keep public posts separate from account identifiers and private management credentials. Enforce permissions in the API. Avoid collecting unnecessary personal information.

Target HK$0 per month at low usage. Allow roughly HK$39 per month for Workers Paid if necessary, using HK$7.8 per US dollar. This excludes labour, domain renewal and overages. Check current prices and account-wide usage before launch.

- [Workers](https://developers.cloudflare.com/workers/platform/pricing/) Free allows 100,000 dynamic requests per day and 10 ms CPU per invocation. Measure real CPU and peak traffic before assuming the free plan will work.
- [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/) and [limits](https://developers.cloudflare.com/d1/platform/limits/) allow 5 million rows read and 100,000 rows written daily, 500 MB per free database and 5 GB total. Index queries, monitor scans and test recovery. Exhausted free quotas can interrupt service.
- [Clerk](https://clerk.com/pricing) includes 50,000 monthly retained users on Hobby. [Turnstile](https://developers.cloudflare.com/turnstile/plans/) offers free challenges.
- [R2](https://developers.cloudflare.com/r2/pricing/) includes 10 GB-month of Standard storage with operation limits. [Brevo](https://help.brevo.com/hc/en-us/articles/208589409-About-Brevo-s-pricing-plans) includes 300 emails a day. Neither service is needed for the text launch.

## Release checks

Verify that only approved stories are public, anonymous bylines never reveal identity, reports can be resolved, and private receipt codes work after refresh. Test failed authentication, repeat votes, cross-device saves and unavailable providers. Check both locales and keep the current site available if community services are disabled.

## Implementation status

The launch code lives in the Next.js app. The shared API is `POST /api/community`. Its server-side permission checks cover the dashboard, moderation, member activity and bookmarks. The initial D1 migration is `migrations/0001_community.sql`. Clerk supplies user IDs. Story votes and comments work on both the existing editorial articles and approved reader stories. Synced bookmarks cover the editorial archive. Guest bookmarks remain in browser storage and are separate from signed-in saves.

| Page | Traditional Chinese | English |
| --- | --- | --- |
| Submit, check status or withdraw | `/submit` | `/en/submit` |
| Approved stories | `/#community` | `/en#community` |
| Discussion archive | `/community` | `/en/community` |
| Member preferences and alerts | `/alerts` | `/en/alerts` |
| Newsletter RSS source | `/community.xml` | `/en/community.xml` |
| Reader story and replies | `/community/<id>` | `/en/community/<id>` |
| Review queue and reports | `/admin` | `/en/admin` |
| Bookmarks | `/news?saved=1` | `/en/news?saved=1` |

- Anonymous submissions use a blank byline. Story rows carry no member ID. A private receipt code lets the holder check status or withdraw the story. Keep the receipt out of URLs and analytics. The database stores only its digest. A lost receipt cannot be retrieved. To change a submission, withdraw and resubmit.
- All direct submissions start pending. Approval publishes a story. Declining or withdrawing removes it from public view. Withdrawal is final. These actions retain the underlying text in D1. Comments are posted immediately and may be reported by members or removed by their author. An administrator can dismiss a report or hide the content.
- Rate limits use hourly windows. The defaults are five submissions per IP address, ten reports per account and 120 actions per account for each of votes, comments and bookmarks. Shared office addresses may need adjustment. Only the derived bucket is stored in the limits table. An anonymous byline does not guarantee network anonymity.
- When the public keys are missing, the submission page displays an availability notice. The homepage only displays approved posts.
- Article bodies keep up to 8,000 characters of Markdown source, including indentation. The editor preview, review queue and published article share a renderer. Reviewers can expand the source. Raw HTML is displayed as text and remote image syntax shows the description. Upload one moderated photo separately. Headlines, comments, poll options and RSS titles stay plain text.
- The forum supports keyword and hashtag search, category filters, ranking by date, score or discussion volume, pinned posts and 12 topics per page. Authors can include up to five tags and a poll with two to six options. Each member can change their own choice.
- Members can edit or remove their own comments and follow discussions. Alerts show the latest 50 replies and new comments on followed threads. Unfollowing removes ordinary subscription alerts. Direct replies remain available. Hidden comments and withdrawn posts drop out of the inbox. The bell links to profile and notification settings and indicates unread messages on sign-in, focus and inbox updates. Members can filter for direct replies or include followed discussions. An optional nickname syncs across devices and fills new comment forms. Users can change it for each comment. The submission form always starts with a blank byline.
- Administrators can approve a story immediately or schedule it in Hong Kong time. A D1 view evaluates the publication time on each read. No scheduled Worker is required. Pinned stories take priority in the forum and homepage. RSS uses publication order.
- Guests can attach one JPEG, PNG or WebP up to 8 MiB. The browser re-encodes it as a JPEG up to 384 KiB and requires a description. The private D1 photo table holds up to 256 images (128 MiB of base64 data plus prefixes and database overhead). The slot reservation and post insertion commit together. At capacity, remove the attachment to submit text. Only reviewers can access pending and scheduled photos. Withdrawal or rejection deletes the D1 photo, including when moderation removes a reported story. Reapproval restores text only.
- Remaining roadmap work includes richer profiles, language sync, mentions, review alerts, inbound news aggregation and editorial analytics. Hosted email delivery requires provider setup. No paid services are required to try the local version.

### Local preview

Use the Node version in `.nvmrc` and install the locked dependencies. Run `npm run dev:community`. The script applies migrations to local D1 under `.wrangler`, then starts Next.js on the loopback interface. Use the address printed by Next.js. The regular `npm run dev` workflow remains available.

With no Clerk publishable key set, the local preview bar lets you switch between Guest, Member and Admin. It reloads the page, so copy the receipt before switching roles. This mode requires a development build, the local opt-in, loopback origin and the local emulator binding. It skips Turnstile, uses simulated member IDs and allows 100 local submissions per hour for testing. Never deploy the local Wrangler file.

1. As Guest, submit a story and keep the receipt. Confirm the story is absent from the feed.
2. Switch to Admin, open the review queue and approve it. Verify the published story on the homepage.
3. Switch to Member, vote, comment, and bookmark an editorial article. Check the other language and a second Member session.
4. Reply as Admin, report a comment, then resolve the report. Return to Guest and withdraw the story with the receipt.
5. Submit a photo and poll, schedule the post, verify it remains hidden from guests and RSS, then approve it immediately. Test pinning, hashtag search, ballot changes, comment editing, following and alerts. Withdraw the topic and confirm that its attachment stops loading.
6. Run `npm test`, `npm run lint`, `npx tsc --noEmit` and `npx opennextjs-cloudflare build`. SQL tests use an in-memory SQLite database. The browser walkthrough uses the actual D1 emulator.

### Production activation

The project has an APAC D1 database named `hkstp-community`. Its binding is in `wrangler.jsonc`. Migrations 0001 through 0009 have been applied and verified. Provisioning the database does not deploy or activate the new Worker. Keep the same canonical origin as `app/site.ts` for the API, Clerk and Turnstile. Recheck the origin if using a staging domain.

1. Check the target and backups before applying new migrations. Use `npx wrangler d1 migrations list COMMUNITY_DB --remote` to check pending migrations, then `npx wrangler d1 migrations apply COMMUNITY_DB --remote` to apply them. Never point the local role preview at the production database.

2. Configure a Clerk application for the production domain. Verify its web and mail DNS records and HTTPS certificates. Clerk supports email verification codes and Google sign-in. Google is the only social provider. Keep email codes enabled for the designated moderator. Guests still submit without an account. The Google web client must allow `https://i.love.hkstp.us` and redirect to `https://clerk.i.love.hkstp.us/v1/oauth_callback`. For moderation, confirm the designated administrator has signed in with their designated email address, then use that verified account’s user ID from the production website instance. Never grant access to an account based on sign-up order. The Clerk dashboard login is separate.
3. Create a Cloudflare Turnstile widget for the canonical hostname. Configure the two build variables and three Worker bindings below. Rebuild after changing a public value. Use Worker secrets for server values and keep them out of the repository. The API uses the [Clerk session verifier](https://clerk.com/docs/reference/backend/verify-token) and checks the [Turnstile response](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) for the submission action and expected hostname.

   | Name | Where | Value |
   | --- | --- | --- |
   | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Next.js build | Clerk publishable key |
   | `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Next.js build | Turnstile site key |
   | `CLERK_JWT_KEY` | Worker | Clerk JWT verification public key in PEM format |
   | `COMMUNITY_ADMINS` | Worker | Comma-separated Clerk user IDs allowed to moderate |
   | `TURNSTILE_SECRET` | Worker | Turnstile verification secret |

   Cloudflare Workers Builds on `main` use the two public browser keys in `next.config.ts` by default. Build variables override those defaults. For manual production deploys, set both values in the build environment or in the ignored `.env.production.local`. Keep the three Worker secrets on Cloudflare.

4. Before public launch, review retention, privacy wording, moderation coverage and analytics settings. Verify Google sign-in, email-code delivery and the administrator account, failed and successful challenges, and authenticated bookmarking with a second device. Test on the target origin using a controlled release. Review Worker CPU, D1 reads, writes and storage against the budget above.
5. For rollback, redeploy the previous Worker version and keep D1 intact. Setting both public build variables to empty strings and rebuilding suspends submissions. Remove the D1 binding to suspend the API as well.

### Optional production services

**Larger photo collection.** Monitor D1 storage and the number of rows in `story_photos`. R2 is disabled on this account. To move new uploads to R2 later, review pricing, configure retention for rejected and withdrawn objects, then bind a private bucket as `COMMUNITY_MEDIA`. Existing D1 images remain readable. Leave the binding absent to use the same D1 path as local tests.

**Weekly newsletter (deferred).** The website produces RSS feeds of up to 50 published community headlines and links. Each language links to its own reading pages. Submissions remain in their original language. Set `NEXT_PUBLIC_NEWSLETTER_SIGNUP_URL` to an HTTPS hosted subscription form to show the opt-in link. Configure confirmed opt-in and unsubscribe handling in the provider. Use the [Brevo RSS campaign integration](https://help.brevo.com/hc/en-us/articles/360013130059-RSS-Campaign-integration-Automatically-share-your-blog-posts-with-your-subscribers) with one feed per audience and a weekly schedule. Check the account allowance and review a test issue before activating any sends. The site does not store email addresses or send email itself. Removing a story from RSS cannot retract an email that was already delivered.
