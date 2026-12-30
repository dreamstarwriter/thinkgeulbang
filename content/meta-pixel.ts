// Advertising tracking is independent of Google Analytics and application forms.
// Only fixed public routes can be sent to Meta; never send query strings, hashes,
// search text, article slugs, referrers, field values or data from the database.

export const META_PIXEL_ID = "2060226957979335";
export const META_PIXEL_ORIGIN = "https://www.thinkgeulbang.com";
export const META_ADS_CONSENT_KEY = "thinkgeulbang.meta-ads-consent.v3";
export const META_ADS_CONSENT_DAYS = 180;

// Initial advertising pilot: only adult book-writing program detail pages.
const publicPaths = new Set<string>([
  "/book-writing/regular",
  "/book-writing/free-class",
  "/book-writing/coauthor",
  "/book-writing/published",
]);

export function metaPublicPath(pathname: string): string | null {
  return publicPaths.has(pathname) ? pathname : null;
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
// The mixed-audience consultation page is excluded from this adult pilot.
// Preserve the integration for future review, but no Lead is currently emitted.
export function metaConsultationLeadUrl(timestamp: number): string | null {
  return metaEventUrl("Lead", "/consultation", timestamp);
}
