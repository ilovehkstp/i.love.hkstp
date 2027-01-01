import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { D1Database, R2Bucket } from "@cloudflare/workers-types";
import { verifyToken } from "@clerk/backend";
import { storiesFor } from "@/app/stories";
import { siteOrigin } from "@/app/site";
import { community, CommunityError, limit, type Viewer } from "./service";

type Bindings = {
  LOCAL_EMULATOR?: string;
  COMMUNITY_DB?: D1Database;
  COMMUNITY_MEDIA?: R2Bucket;
  CLERK_JWT_KEY?: string;
  COMMUNITY_ADMINS?: string;
  TURNSTILE_SECRET?: string;
};
const articles = storiesFor("en").map(({slug}) => slug);
const respond = (value: unknown, status = 200) =>
  Response.json(value, { status, headers: { "Cache-Control": "private, no-store" } });

async function identify(request: Request, env: Bindings, origin: string): Promise<Viewer> {
  const authorization = request.headers.get("authorization");
  if (!authorization) return { member: null, admin: false };
  if (!env.CLERK_JWT_KEY || !authorization.startsWith("Bearer ")) throw new CommunityError(401);
  try {
    const claims = await verifyToken(authorization.slice(7), {
      jwtKey: env.CLERK_JWT_KEY.replaceAll("\\n", "\n"),
      authorizedParties: [origin],
    });
    if (!claims.sub || !claims.sid || claims.azp !== origin || claims.sts === "pending") throw new CommunityError(401);
    const admin = env.COMMUNITY_ADMINS?.split(",").map(s => s.trim()).includes(claims.sub) ?? false;
    return { member: claims.sub, admin };
  } catch {
    throw new CommunityError(401);
  }
}

async function checkChallenge(token: unknown, secret: string) {
  if (typeof token !== "string" || !token || token.length > 2048) throw new CommunityError(403);
  const result = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST", body: new URLSearchParams({ secret, response: token }),
    signal: AbortSignal.timeout(8000),
  });
  const data = await result.json();
  if (!result.ok || data.success !== true || data.hostname !== new URL(siteOrigin).hostname ||
    data.action !== "submit") throw new CommunityError(403);
}

async function readInput(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) throw new CommunityError();
  const decoder = new TextDecoder();
  let size = 0;
  let raw = "";
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 564400) {
      await reader.cancel();
      throw new CommunityError(413);
    }
    raw += decoder.decode(value, { stream: true });
  }
  const input = JSON.parse(raw + decoder.decode());
  if (!input || typeof input.action !== "string") throw new CommunityError();
  return input;
}

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin") ?? "";
    const local = process.env.NODE_ENV === "development" && process.env.COMMUNITY_LOCAL === "1"
      && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin);
    if ((!local && origin !== siteOrigin) || !request.headers.get("content-type")?.startsWith("application/json")) {
      throw new CommunityError(403);
    }
    const input = await readInput(request);
    const env = getCloudflareContext().env as Bindings;
    const db = env.COMMUNITY_DB;
    if (!db || (local && env.LOCAL_EMULATOR !== "1")) throw new CommunityError(503);
    const previewRole = local && !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
      ? request.headers.get("x-local-role") : null;
    const viewer = previewRole === "admin" || previewRole === "member"
      ? { member: "preview-" + previewRole, admin: previewRole === "admin" }
      : await identify(request, env, origin);
    if (input.action === "submit") {
      if (!local) {
        if (!env.TURNSTILE_SECRET || !env.CLERK_JWT_KEY || !env.COMMUNITY_ADMINS?.trim()
          || !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) {
          throw new CommunityError(503);
        }
        await checkChallenge(input.challenge, env.TURNSTILE_SECRET);
      }
      const ip = request.headers.get("cf-connecting-ip") || "local";
      await limit(db, env.TURNSTILE_SECRET + ":submit:" + ip, local ? 100 : 5);
    } else if (viewer.member && ["comment","report","vote","bookmark","ballot","follow","readAlerts","editComment","deleteComment"].includes(input.action)) {
      await limit(db, input.action + ":" + viewer.member, input.action === "report" ? 10 : 120);
    }
    const media = local || process.env.NEXT_PUBLIC_COMMUNITY_MEDIA === "1" ? env.COMMUNITY_MEDIA : undefined;
    return respond(await community(db, viewer, input, articles, media));
  } catch (error) {
    const status = error instanceof CommunityError ? error.status : error instanceof SyntaxError ? 400 : 503;
    return respond({ error: status }, status);
  }
}
