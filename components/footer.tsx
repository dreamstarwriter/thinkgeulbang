import Link from "next/link";
import { Brand } from "./header";
import { site } from "@/content/site";

export function Footer({reading = false}: {reading?: boolean}) {
  return <footer className="site-footer">
    <div className="wrap flex flex-wrap items-start justify-between gap-5">
      <Brand reading={reading} />
      {Object.keys(site.business).length > 0 && <dl>{Object.entries(site.business).map(([label,value]) => value && <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
      <nav className="flex flex-wrap gap-x-4 gap-y-2" aria-label="하단 메뉴">
        {site.socials.map(({label,url}) => <a href={url} key={label}>{label}</a>)}
        <Link href="/privacy">개인정보처리방침</Link><Link href="/terms">이용약관</Link><Link href="/refund">교육비 반환 기준</Link><Link href="/site-map">사이트맵</Link>
      </nav>
    </div>
  </footer>;
}
