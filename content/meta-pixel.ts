// Advertising tracking is independent of Google Analytics and application forms.
// Only fixed public routes can be sent to Meta; never send query strings, hashes,
// search text, article slugs, referrers, field values or data from the database.
import { routes } from "./routes";

export const META_PIXEL_ID = "2060226957979335";
export const META_PIXEL_ORIGIN = "https://www.thinkgeulbang.com";
export const META_ADS_CONSENT_KEY = "thinkgeulbang.meta-ads-consent.v2";
export const META_ADS_CONSENT_DAYS = 180;

const publicPaths = new Set<string>(["/", "/site-map", ...routes.map(route => route.path)]);

export function metaPublicPath(pathname: string): string | null {
  if (pathname === "/admin" || pathname.startsWith("/admin/") ||
      pathname === "/api" || pathname.startsWith("/api/")) return null;
  if (publicPaths.has(pathname)) return pathname;
  // Published post pages are marked by the public Header, not admin pages or 404s.
  // Group article detail views under the board URL rather than expose arbitrary slugs.
  const board = /^\/news\/(notices|resources)\/[a-z0-9][a-z0-9-]{0,99}$/.exec(pathname);
  return board ? "/news/" + board[1] : null;
}

function metaEventUrl(event: "PageView" | "Lead", pathname: string, timestamp: number): string | null {
  const path = metaPublicPath(pathname);
  if (!path || !Number.isFinite(timestamp)) return null;
  // Meta documents the IMG tag as an alternative installation to its JS SDK.
  // This minimal event request cannot inspect the page or observe form inputs.
  const url = new URL("https://www.facebook.com/tr");
  url.searchParams.set("id", META_PIXEL_ID);
  url.searchParams.set("ev", event);
  url.searchParams.set("dl", META_PIXEL_ORIGIN + path);
  url.searchParams.set("noscript", "1");
  url.searchParams.set("ts", String(timestamp));
  return url.href;
}

export function metaPageViewUrl(pathname: string, timestamp: number): string | null {
  return metaEventUrl("PageView", pathname, timestamp);
}

// No form values, application IDs or deduplication tokens in the Meta payload.
// Only the native consultation form has a verified success response.
export function metaConsultationLeadUrl(timestamp: number): string | null {
  return metaEventUrl("Lead", "/consultation", timestamp);
}
