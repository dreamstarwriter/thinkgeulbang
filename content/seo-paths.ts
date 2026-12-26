// Single source of truth for the existing public search-indexing policy.
// Additional complete pages require the owner's approval before index is enabled.
export const indexablePaths = [
  "/", "/site-map", "/growth/self-development", "/growth/ai",
  "/blog/writing-studio", "/blog/reading-center", "/bookclub/adult",
  "/reading/about", "/reading/elementary", "/reading/middle", "/reading/special",
  "/reading/reviews", "/reading/consultation", "/apply", "/contact",
] as const;

// Verified detailed routes; approval of search exposure and photo/review consent is still required.
export const searchExposureCandidates = [
  "/about", "/about/author", "/about/books", "/about/lecture",
  "/book-writing/regular", "/book-writing/free-class", "/book-writing/published",
  "/writing/21-day", "/writing/ebook", "/writing/brunch", "/writing/one-sentence",
  "/writing/challenge", "/bookclub/family", "/reading/online",
] as const;

export function isIndexablePath(path: string): boolean {
  return (indexablePaths as readonly string[]).includes(path);
}

// Actual significant structured-data update, 2026-12-26. Maintain per page
// on subsequent significant edits; never use the current build/request time.
export const lastModifiedByPath: Record<(typeof indexablePaths)[number], string> = {
  "/": "2026-12-26",
  "/site-map": "2026-12-26",
  "/growth/self-development": "2026-12-26",
  "/growth/ai": "2026-12-26",
  "/blog/writing-studio": "2026-12-26",
  "/blog/reading-center": "2026-12-26",
  "/bookclub/adult": "2026-12-26",
  "/reading/about": "2026-12-26",
  "/reading/elementary": "2026-12-26",
  "/reading/middle": "2026-12-26",
  "/reading/special": "2026-12-26",
  "/reading/reviews": "2026-12-26",
  "/reading/consultation": "2026-12-26",
  "/apply": "2026-12-26",
  "/contact": "2026-12-26",
};
