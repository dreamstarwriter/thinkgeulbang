export default {
  devIndicators: false,
  redirects() {
    return [
      { source: "/programs", destination: "/apply", permanent: true },
      { source: "/writing/coauthor", destination: "/book-writing/coauthor", permanent: true },
      { source: "/resources/ebook-guide", destination: "/news/resources/ebook-guide", permanent: true },
      { source: "/resources/book-topic", destination: "/news/resources/book-topic", permanent: true },
      { source: "/resources/community", destination: "/news/notices/community", permanent: true },
      { source: "/reading/schedule", destination: "/reading/consultation", permanent: true },
      { source: "/reading/curriculum", destination: "/reading/elementary", permanent: true },
      { source: "/reading/global", destination: "/reading/online", permanent: true },
      { source: "/reading/growth", destination: "/reading/reviews", permanent: true },
      { source: "/reading/location", destination: "/reading/consultation", permanent: true },
    ];
  },
};
