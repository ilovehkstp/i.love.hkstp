import { getCloudflareContext } from "@opennextjs/cloudflare";

export function GET(request: Request) {
  let country = request.headers.get("cf-ipcountry") ?? "";
  try {
    country = getCloudflareContext().cf?.country ?? country;
  } catch {
    // Standalone Next.js has no Worker context.
  }
  const known = country && /^[A-Z]{2}$/.test(country) && country !== "XX";
  const language = known ? (["HK", "MO", "TW", "CN"].includes(country) ? "zh" : "en") : null;
  return Response.json({ language }, {
    headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" },
  });
}
