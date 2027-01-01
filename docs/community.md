# I Love HKSTP community roadmap

Keep the bilingual site, existing article URLs, search and local bookmarks working throughout the rollout. Keep earlier public GitHub submissions readable and clearly separate from moderated submissions. New guests should never need a GitHub account.

## Release sequence

| Stage | Work | Estimated developer days |
| --- | --- | --- |
| 1. Publishing | Direct submissions, guest anonymity, optional byline, preview, private management, categories, reports, admin approval, removal, spam controls and audit history. Follow up with tags, images, pinning and editorial tools. | 4–7 |
| 2. Accounts | Google sign-in with Clerk and synchronized bookmarks. Follow up with GitHub and email sign-in, profiles, account controls and language sync. | 3–5 |
| 3. Interaction | Member comments, replies and one changeable vote per member per story. Follow up with sharing, sorting, views, trending stories, reply alerts and member editing. | 4–6 |
| 4. Forum | Paginated discussions, polls, pinned topics and subscriptions. Start with general, workplace, food, transport, technology, jobs, housing, complaints, marketplace and events. | 4–7 |
| 5. Automation | Notification centre, mentions, review updates, opt-in digests with unsubscribe, scheduled publication, usage dashboard and duplicate checks for permitted RSS headlines and source links. Require editorial review. | 3–5 |
| Verification and release | Both languages, mobile and keyboard use, permissions, abuse controls, load tests, backups and deployment checks. | 3–5 |

The first release takes the eight launch priorities from stages 1–3. Readers can submit directly or anonymously. An authenticated administrator reviews submissions in a dashboard. Members can sign in with Google, comment, reply, upvote, downvote and sync bookmarks. Later work depends on community demand. Estimates are planning ranges.

## Backend and budget

Use the existing Next.js app on Cloudflare Workers, D1 for relational data, Clerk for identity and Turnstile for submission checks. Add R2 when enabling media and Brevo for newsletters. Keep public posts separate from account identifiers and private management credentials. Enforce permissions in the API. Avoid collecting unnecessary personal information.

Target HK$0 per month at low usage. Allow roughly HK$39 per month for Workers Paid if necessary, using HK$7.8 per US dollar. This excludes labour, domain renewal and overages. Check current prices and account-wide usage before launch.

- [Workers](https://developers.cloudflare.com/workers/platform/pricing/) Free allows 100,000 dynamic requests per day and 10 ms CPU per invocation. Measure real CPU and peak traffic before assuming the free plan will work.
- [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/) and [limits](https://developers.cloudflare.com/d1/platform/limits/) allow 5 million rows read and 100,000 rows written daily, 500 MB per free database and 5 GB total. Index queries, monitor scans and test recovery. Exhausted free quotas can interrupt service.
- [Clerk](https://clerk.com/pricing) includes 50,000 monthly retained users on Hobby. [Turnstile](https://developers.cloudflare.com/turnstile/plans/) offers free challenges.
- [R2](https://developers.cloudflare.com/r2/pricing/) includes 10 GB-month of Standard storage with operation limits. [Brevo](https://help.brevo.com/hc/en-us/articles/208589409-About-Brevo-s-pricing-plans) includes 300 emails a day. Neither service is needed for the text launch.

## Release checks

Verify that only approved stories are public, anonymous bylines never reveal identity, reports can be resolved, and private management links work after refresh. Test failed authentication, repeat votes, cross-device saves, unavailable providers and the existing GitHub feed. Check both locales and keep the current site available if community services are disabled.

## First release implementation

The launch code lives in the Next.js app. The shared API is `POST /api/community`. Its server-side permission checks cover the dashboard, moderation, member activity and bookmarks. The initial D1 migration is `migrations/0001_community.sql`. Clerk supplies user IDs. Story votes and comments work on both the existing editorial articles and approved reader stories. Synced bookmarks cover the editorial archive. Guest bookmarks remain in browser storage and are separate from signed-in saves.

| Page | Traditional Chinese | English |
| --- | --- | --- |
| Submit, check status or withdraw | `/submit` | `/en/submit` |
| Approved stories | `/#community` | `/en#community` |
| Reader story and replies | `/community/<id>` | `/en/community/<id>` |
| Review queue and reports | `/admin` | `/en/admin` |
| Bookmarks | `/news?saved=1` | `/en/news?saved=1` |

- Anonymous submissions use a blank byline. Story rows carry no member ID. A private receipt code lets the holder check status or withdraw the story. Keep the receipt out of URLs and analytics. The database stores only its digest. A lost receipt cannot be retrieved. To change a submission, withdraw and resubmit.
- All direct submissions start pending. Approval publishes a story. Declining or withdrawing removes it from public view. Withdrawal is final. These actions retain the underlying text in D1. Comments are posted immediately and may be reported by members or removed by their author. An administrator can dismiss a report or hide the content.
- Rate limits use hourly windows. The defaults are five submissions per IP address, ten reports per account and 120 actions per account for each of votes, comments and bookmarks. Shared office addresses may need adjustment. Only the derived bucket is stored in the limits table. An anonymous byline does not guarantee network anonymity.
- With no public keys the existing GitHub flow remains active. Once direct submissions are enabled, the homepage links to earlier GitHub submissions instead of automatically displaying unreviewed issues.
- This first release is text-only. Later stages still cover media, richer profiles, member editing, editorial management, forum features, notifications, newsletters and RSS. No paid services are required to try the local version.

### Local preview

Use the Node version in `.nvmrc` and install the locked dependencies. Run `npm run dev:community`. The script applies the migration to local D1 under `.wrangler`, then starts Next.js on the loopback interface. Use the address printed by Next.js. The regular `npm run dev` workflow remains available.

With no Clerk publishable key set, the local preview bar lets you switch between Guest, Member and Admin. It reloads the page, so copy the receipt before switching roles. This mode requires a development build, the local opt-in, loopback origin and the local emulator binding. It skips Turnstile and uses simulated member IDs. Never deploy the local Wrangler file.

1. As Guest, submit a story and keep the receipt. Confirm the story is absent from the feed.
2. Switch to Admin, open the review queue and approve it. Verify the published story on the homepage.
3. Switch to Member, vote, comment, and bookmark an editorial article. Check the other language and a second Member session.
4. Reply as Admin, report a comment, then resolve the report. Return to Guest and withdraw the story with the receipt.
5. Run `npm test`, `npm run lint`, `npx tsc --noEmit` and `npx opennextjs-cloudflare build`. SQL tests use an in-memory SQLite database. The browser walkthrough uses the actual D1 emulator.

### Production activation

The checked-in production configuration has no database ID or credentials. Keep the same canonical origin as `app/site.ts` for the API, Clerk and Turnstile. Recheck the origin if using a staging domain.

1. Create or select a Cloudflare D1 database in the intended account. Add the following top-level binding to `wrangler.jsonc`, replacing the example ID and name. Apply the migration with `npx wrangler d1 migrations apply COMMUNITY_DB --remote` after checking the target database and backups.

   ```json
   "d1_databases": [
     { "binding": "COMMUNITY_DB", "database_name": "hkstp-community", "database_id": "<actual D1 ID>" }
   ]
   ```

2. Configure a Clerk application for the production domain. Enable Google sign-in, configure the provider credentials and redirect URLs in Clerk, and identify the initial administrator's Clerk user ID. The site uses Clerk's sign-in modal. Other login methods depend on the Clerk dashboard settings.
3. Create a Cloudflare Turnstile widget for the canonical hostname. Configure the two build variables and three Worker bindings below. Rebuild after changing a public value. Use Worker secrets for server values and keep them out of the repository. The API uses the [Clerk session verifier](https://clerk.com/docs/reference/backend/verify-token) and checks the [Turnstile response](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) for the submission action and expected hostname.

   | Name | Where | Value |
   | --- | --- | --- |
   | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Next.js build | Clerk publishable key |
   | `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Next.js build | Turnstile site key |
   | `CLERK_JWT_KEY` | Worker | Clerk JWT verification public key in PEM format |
   | `COMMUNITY_ADMINS` | Worker | Comma-separated Clerk user IDs allowed to moderate |
   | `TURNSTILE_SECRET` | Worker | Turnstile verification secret |

4. Before public launch, review retention, privacy wording, moderation coverage and analytics settings. Verify the real Google flow and administrator account, failed and successful challenges, and authenticated bookmarking with a second device. Test on the target origin using a controlled release. Review Worker CPU, D1 reads, writes and storage against the budget above.
5. For rollback, redeploy the previous Worker version and keep D1 intact. Removing both build keys and rebuilding restores GitHub-only navigation. Disable the new API as well by removing the D1 binding when suspending access.
