export const key = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
export const local = process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_COMMUNITY_LOCAL === "1";
export const enabled = local || Boolean(key);
export const accepting = local || Boolean(key && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);
export const allowPhotos = local || process.env.NEXT_PUBLIC_COMMUNITY_MEDIA === "1";
