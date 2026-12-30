// The operator must verify the real Meta contract/processing details before
// setting these public disclosure fields and the independent approval flag.
// Unconfigured, invalid, preview and unapproved environments fail closed.
export type MetaPrivacyDisclosure = {
  recipient: string;
  contact: string;
  countries: string;
  purpose: string;
  retention: string;
  effectiveDate: string;
  source: string;
};

export function reviewedMetaDisclosure(env: Record<string, string | undefined> = process.env): MetaPrivacyDisclosure | null {
  if (env.VERCEL_ENV !== "production" || env.META_PIXEL_PRIVACY_REVIEWED !== "true") return null;
  const recipient = env.META_PIXEL_RECIPIENT?.trim();
  const contact = env.META_PIXEL_RECIPIENT_CONTACT?.trim();
  const countries = env.META_PIXEL_TRANSFER_COUNTRIES?.trim();
  const purpose = env.META_PIXEL_PROCESSING_PURPOSE?.trim();
  const retention = env.META_PIXEL_RETENTION?.trim();
  const effectiveDate = env.META_PIXEL_DISCLOSURE_DATE?.trim();
  const source = env.META_PIXEL_DISCLOSURE_SOURCE?.trim();
  if (!recipient || !contact || !countries || !purpose || !retention || !effectiveDate || !source) return null;
  if (![recipient, contact, countries, purpose, retention].every(value =>
    value.length <= 2000 && !/^(?:unknown|todo|tbd|미확정|확인 필요|예시|test|placeholder)$/i.test(value))) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(effectiveDate)) return null;
  const date = new Date(effectiveDate + "T00:00:00Z");
  if (!Number.isFinite(date.valueOf()) || date.toISOString().slice(0, 10) !== effectiveDate) return null;
  try {
    const url = new URL(source);
    if (url.protocol !== "https:" || url.username || url.password ||
        !["facebook.com", "www.facebook.com", "business.facebook.com", "developers.facebook.com", "meta.com", "www.meta.com"].includes(url.hostname)) return null;
  } catch { return null; }
  return {recipient, contact, countries, purpose, retention, effectiveDate, source};
}
