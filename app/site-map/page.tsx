import { StructuredData } from "@/components/structured-data";
import { pageStructuredData } from "@/content/structured-data";
import Link from "@/components/interaction-feedback";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { applicationMenu, sectionMenus } from "@/content/routes";
import { metadataFor } from "@/content/metadata";

export const metadata = metadataFor("/site-map","사이트맵","생각글방 글쓰기연구소의 전체 메뉴와 상세 페이지 구성입니다.");

// Use the current navigation rather than the older list of legacy routes.
const siteMapSections = [
  ...sectionMenus,
  { path: "/contact", title: "신청·문의", children: applicationMenu },
];

export default function SiteMap() {
  return <>
    <StructuredData data={pageStructuredData("/site-map")!} />
    <Header />
    <main id="main" className="wrap inner">
      <h1>사이트맵</h1>
      <Link href="/">홈페이지</Link>
      <div className="route-grid site-map-grid">
        {siteMapSections.map(section => <section key={section.path}>
          <h2><Link href={section.children[0]?.path ?? section.path}>{section.title}</Link></h2>
          <ul>{section.children.map(child => <li key={child.path}><Link href={child.path}>{child.title}</Link></li>)}</ul>
        </section>)}
      </div>
    </main>
    <Footer />
  </>;
}
