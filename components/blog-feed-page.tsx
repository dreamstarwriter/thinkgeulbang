import Link, { PendingButton } from "@/components/interaction-feedback";
import { StructuredData } from "./structured-data";
import { canonicalUrl } from "@/content/seo-origin";
import { connection } from "next/server";
import { AtSign, Instagram } from "lucide-react";
import { Header } from "./header";
import { Footer } from "./footer";
import { BlogThumbnail } from "./blog-thumbnail";
import { blogFeeds, type BlogFeedKey } from "@/content/blog-feeds";
import { getBlogPosts } from "@/content/blog-rss.server";
import "./blog-feed.css";

const dateFormat = new Intl.DateTimeFormat("ko-KR", {dateStyle: "medium", timeZone: "Asia/Seoul"});
const pageSize = 9;

type BlogQuery = { q?: string | string[]; page?: string | string[] };

export async function BlogFeedPage({feedKey, query}: {feedKey: BlogFeedKey; query: BlogQuery}) {
  await connection();
  const feed = blogFeeds[feedKey];
  const {state, posts} = await getBlogPosts(feedKey);
  const search = typeof query.q === "string" ? query.q.trim().slice(0, 100) : "";
  const needle = search.normalize("NFKC").toLocaleLowerCase("ko");
  const filtered = needle ? posts.filter(post =>
    [post.title, post.summary, ...post.categories].join(" ").normalize("NFKC").toLocaleLowerCase("ko").includes(needle)
  ) : posts;
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const requested = typeof query.page === "string" && /^\d+$/.test(query.page) ? Number(query.page) : 1;
  const current = Math.max(1, Math.min(pageCount, requested));
  const visible = filtered.slice((current - 1) * pageSize, current * pageSize);
  const pageHref = (page: number) => {
    const params = new URLSearchParams();
    if (search) params.set("q", search);
    if (page > 1) params.set("page", String(page));
    return params.size ? feed.path + "?" + params : feed.path;
  };
  const empty = state === "pending" ? "홈페이지에 소개할 글을 준비 중입니다."
    : state === "unavailable" ? "칼럼을 불러오지 못했습니다. 네이버 블로그에서 글을 확인하실 수 있습니다."
      : search ? "검색 조건에 맞는 글이 없습니다." : "현재 표시할 글이 없습니다.";

  return <>
    {visible.length > 0 && <StructuredData data={{"@context":"https://schema.org","@type":"ItemList",mainEntityOfPage:{"@id":canonicalUrl(feed.path)+"#webpage"},itemListElement:visible.map((post,i)=>({"@type":"ListItem",position:(current-1)*pageSize+i+1,name:post.title,url:post.url}))}} />}
    <Header />
    <main id="main" className="blog-feed">
      <section className="review-hero"><div className="wrap">
        <p className="eyebrow">NAVER BLOG</p>
        <h1>{feed.title}</h1>
        <p>{feed.description}</p>
      </div></section>
      <section className="wrap blog-feed-content">
        <div className="blog-feed-toolbar">
          <h2>{feedKey === "writing" ? "글쓰기 칼럼" : "독서논술 칼럼"}</h2>
          <div className="blog-feed-links">
            <a className="pill filled" href={feed.home} target="_blank" rel="noopener noreferrer">블로그 전체 보기</a>
            <a className="pill" href={feed.threads} target="_blank" rel="noopener noreferrer" aria-label="스레드 바로가기"><AtSign size={18} aria-hidden /></a>
            <a className="pill" href={feed.instagram} target="_blank" rel="noopener noreferrer" aria-label="인스타그램 바로가기"><Instagram size={18} aria-hidden /></a>
          </div>
        </div>
        {state === "ready" && <form data-native-feedback className="blog-feed-search" action={feed.path} role="search">
          <label><span className="sr-only">칼럼 검색</span><input name="q" type="search" maxLength={100} defaultValue={search} placeholder="제목이나 요약 검색" /></label>
          <PendingButton pendingLabel="검색 중…" className="pill" type="submit">검색</PendingButton>
          {search && <Link href={feed.path}>검색 초기화</Link>}
        </form>}
        {visible.length ? <ul className="blog-post-list">{visible.map(post =>
          <li key={post.id}>
            <a href={post.url} target="_blank" rel="noopener noreferrer">
              <BlogThumbnail key={post.image ?? post.id} src={post.image} />
              <div className="blog-post-copy">
                <p className="blog-post-meta">{post.categories.join(" · ")}</p>
                <h3>{post.title}</h3>
                {post.summary && <p className="blog-post-summary">{post.summary}</p>}
                <div className="blog-post-footer">
                  <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
                  <span>읽어보기 →</span>
                </div>
              </div>
            </a>
          </li>
        )}</ul> : <p className="blog-feed-empty">{empty}</p>}
        {pageCount > 1 && <nav aria-label="칼럼 페이지" className="blog-pagination">
          {Array.from({length: pageCount}, (_, index) => index + 1).map(page =>
            page === current ? <span key={page} aria-current="page">{page}</span>
              : <Link key={page} href={pageHref(page)} prefetch={false}>{page}</Link>
          )}
        </nav>}
      </section>
    </main>
    <Footer />
  </>;
}
