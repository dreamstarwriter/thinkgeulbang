// Single source of truth for the approved public search-indexing policy.
// The owner approved adding these 14 completed detail pages on 2026-12-26.
export const indexablePaths = [
  "/", "/site-map", "/growth/self-development", "/growth/ai",
  "/blog/writing-studio", "/blog/reading-center", "/bookclub/adult",
  "/reading/about", "/reading/elementary", "/reading/middle", "/reading/special",
  "/reading/reviews", "/reading/consultation", "/apply", "/contact",
  "/about", "/about/author", "/about/books", "/about/lecture",
  "/book-writing/regular", "/book-writing/free-class", "/book-writing/published",
  "/writing/21-day", "/writing/ebook", "/writing/brunch", "/writing/one-sentence",
  "/writing/challenge", "/bookclub/family", "/reading/online",
  "/news/notices", "/news/resources",
] as const;

export function isIndexablePath(path: string): boolean {
  return (indexablePaths as readonly string[]).includes(path);
}

// Actual significant structured-data update, 2026-12-26. Maintain per page
// on subsequent significant edits; never use the current build/request time.
export const lastModifiedByPath: Record<(typeof indexablePaths)[number], string> = {
  "/": "2026-12-26",
  "/site-map": "2026-12-27",
  "/growth/self-development": "2026-12-26",
  "/growth/ai": "2026-12-26",
  "/blog/writing-studio": "2026-12-26",
  "/blog/reading-center": "2026-12-26",
  "/bookclub/adult": "2026-12-26",
  "/reading/about": "2026-12-27",
  "/reading/elementary": "2026-12-26",
  "/reading/middle": "2026-12-26",
  "/reading/special": "2026-12-27",
  "/reading/reviews": "2026-12-26",
  "/reading/consultation": "2026-12-27",
  "/apply": "2026-12-26",
  "/contact": "2026-12-27",
  "/about": "2026-12-26",
  "/about/author": "2026-12-26",
  "/about/books": "2026-12-26",
  "/about/lecture": "2026-12-26",
  "/book-writing/regular": "2026-12-26",
  "/book-writing/free-class": "2026-12-26",
  "/book-writing/published": "2026-12-26",
  "/writing/21-day": "2026-12-26",
  "/writing/ebook": "2026-12-26",
  "/writing/brunch": "2026-12-26",
  "/writing/one-sentence": "2026-12-26",
  "/writing/challenge": "2026-12-26",
  "/bookclub/family": "2026-12-26",
  "/reading/online": "2026-12-26",
  "/news/notices": "2026-12-27",
  "/news/resources": "2026-12-27",
};
