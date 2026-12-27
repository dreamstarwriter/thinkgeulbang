import Link from "@/components/interaction-feedback";
import { Brand } from "./header";
import { site } from "@/content/site";

export function Footer({reading = false}: {reading?: boolean}) {
  return <footer className="site-footer">
    <div className="wrap flex flex-wrap items-start justify-between gap-5">
      <Brand reading={reading} />
      {reading ? <dl>
        <div><dt>교습소명</dt><dd>생각글방독서논술교습소</dd></div>
        <div><dt>신고번호</dt><dd>제10354호</dd></div>
        <div><dt>교습과목</dt><dd>논술</dd></div>
        <div><dt>주소</dt><dd>서울특별시 구로구 경인로59길 8, 태영프라자 4층</dd></div>
        <div><dt>전화</dt><dd><a href="tel:01093255365">010-9325-5365</a></dd></div>
      </dl> : Object.keys(site.business).length > 0 && <dl>{Object.entries(site.business).map(([label,value]) => value && <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
      <nav className="flex flex-wrap gap-x-4 gap-y-2" aria-label="하단 메뉴">
        {!reading && site.socials.map(({label,url}) => <a href={url} key={label}>{label}</a>)}
        <Link href="/privacy">개인정보처리방침</Link><Link href="/terms">이용약관</Link><Link href="/refund">교육비 반환 기준</Link><Link href="/site-map">사이트맵</Link>
      </nav>
    </div>
  </footer>;
}
