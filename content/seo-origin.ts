export const officialOrigin = "https://thinkgeulbang.vercel.app";
const isNonProductionVercel = process.env.VERCEL_ENV === "preview" || process.env.VERCEL_ENV === "development";
const configured = process.env.SITE_URL ?? (process.env.VERCEL_ENV === "production" ? officialOrigin : undefined);
export const baseUrl = !isNonProductionVercel && configured ? new URL(configured) : null;
// Preview structured data describes the actual public site, never a preview hostname.
export const canonicalUrl = (path: string) => new URL(path, baseUrl ?? officialOrigin).href;
