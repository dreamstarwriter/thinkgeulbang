// Advertising tracking is independent of Google Analytics and application forms.
// Only fixed public routes can be sent to Meta; never send query strings, hashes,
// search text, article slugs, referrers, field values or data from the database.

export const META_PIXEL_ID = "2060226957979335";
export const META_PIXEL_ORIGIN = "https://www.thinkgeulbang.com";
export const META_ADS_CONSENT_KEY = "thinkgeulbang.meta-ads-consent.v4";
export const META_ADS_CONSENT_DAYS = 180;

// Explicitly reviewed, public general/adult content only. Exclude youth-oriented,
// mixed intake, admin, private, unknown and dynamic user-data paths.
const publicPaths = new Set<string>([
  "/", "/about", "/about/author", "/about/books", "/about/lecture",
  "/book-writing", "/book-writing/regular",
  "/book-writing/free-class",
  "/book-writing/coauthor",
  "/book-writing/published",
  "/writing", "/writing/21-day", "/writing/ebook", "/writing/brunch",
  "/writing/one-sentence", "/writing/challenge",
  "/growth", "/growth/self-development", "/growth/ai",
  "/bookclub/adult", "/bookclub/classics",
  "/reviews/book-writing", "/reviews/writing", "/reviews/published", "/reviews/growth",
  "/blog/writing-studio",
]);

export function metaPublicPath(pathname: string): string | null {
  return publicPaths.has(pathname) ? pathname : null;
}

function metaEventUrl(pathname: string, timestamp: number): string | null {
  const path = metaPublicPath(pathname);
  if (!path || !Number.isFinite(timestamp)) return null;
  // Meta documents the IMG tag as an alternative installation to its JS SDK.
  // This minimal event request cannot inspect the page or observe form inputs.
  const url = new URL("https://www.facebook.com/tr");
  url.searchParams.set("id", META_PIXEL_ID);
  url.searchParams.set("ev", "PageView");
  url.searchParams.set("dl", META_PIXEL_ORIGIN + path);
  url.searchParams.set("noscript", "1");
  url.searchParams.set("ts", String(timestamp));
  return url.href;
}

export function metaPageViewUrl(pathname: string, timestamp: number): string | null {
  return metaEventUrl(pathname, timestamp);
}

// No form values, application IDs or deduplication tokens in the Meta payload.
// The mixed-audience consultation page is excluded from this adult pilot.
// Preserve the integration for future review, but no Lead is currently emitted.
export function metaConsultationLeadUrl(_timestamp: number): null {
  return null; // No verified free-class completion source; never emit Lead.
}
