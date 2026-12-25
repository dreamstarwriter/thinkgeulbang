export const blogFeeds = {
  writing: {
    path: "/blog/writing-studio",
    title: "생각글방 글쓰기연구소 블로그",
    account: "elbehk",
    rss: "https://rss.blog.naver.com/elbehk.xml",
    home: "https://blog.naver.com/elbehk",
    description: "책쓰기, 글쓰기, 독서와 배움에 관한 이야기를 만나보세요.",
    threads: "https://www.threads.com/@dreamstar_writer",
    instagram: "https://www.instagram.com/dreamstar_writer",
  },
  reading: {
    path: "/blog/reading-center",
    title: "생각글방 독서논술 블로그",
    account: "suojae_writing",
    rss: "https://rss.blog.naver.com/suojae_writing.xml",
    home: "https://blog.naver.com/suojae_writing",
    description: "독서교육과 문해력, 생각글방 독서논술 소식을 만나보세요.",
    threads: "https://www.threads.com/@thinkgeulbang_class",
    instagram: "https://www.instagram.com/thinkgeulbang_class",
  },
} as const;

export type BlogFeedKey = keyof typeof blogFeeds;
export const blogRoutes = Object.entries(blogFeeds).map(([key, {path, title}]) => ({key: key as BlogFeedKey, path, title}));
