import Link from "next/link";
import { Header } from "./header";
import { Footer } from "./footer";
import { phone, dial } from "@/content/application-channels";

export function PrivacyPolicy() {
  return <><Header /><main id="main">
    <section className="inner-hero"><div className="wrap">
      <p className="eyebrow">PRIVACY POLICY</p>
      <h1>개인정보처리방침</h1>
      <p>생각글방 홈페이지 이용 시의 개인정보 처리 안내</p>
    </div></section>
    <div className="wrap inner privacy-policy">
      <p className="notice" role="note">운영자 검토용 초안입니다. 실제 수집 항목·보관 기간·국외 이전 등 확인 후 확정합니다. 방문 통계는 아직 활성화하지 않았습니다.</p>
      <section><h2>1. 개인정보 처리 목적 및 수집 경로</h2>
        <p>생각글방 글쓰기연구소 및 생각글방 독서논술은 프로그램 신청, 상담, 수업 안내와 운영, 기관 강의·협업 문의에 필요한 정보를 처리할 수 있습니다. 홈페이지는 신청서 및 전화·문자 문의 경로를 안내합니다. 외부 신청서는 실제 신청 화면에서 수집 항목 및 이용 목적을 확인해 주세요.</p>
        <p>신청·상담 정보의 정확한 필수·선택 항목, 수강 관리 및 납부 정보의 범위와 보유 기간은 각 운영 절차와 대조하여 확정할 예정입니다.</p>
      </section>
      <section><h2>2. 보유 기간과 파기</h2>
        <p>수집 목적이 달성된 개인정보는 불필요하게 보관하지 않으며, 법령상 보존이 필요한 정보는 해당 요건에 따라 구분하여 관리합니다. 등록 여부별 문의·신청 정보, 수강 정보, 후기 자료의 구체적 보유 기간 및 파기 방법은 운영자 확인 후 기재합니다.</p>
      </section>
      <section><h2>3. 후기와 학생 성장 사례</h2>
        <p>홈페이지에서 사용하는 공개용 후기 및 성장 사례는 별도 공개 동의 및 공개 설정을 확인하는 절차를 거칩니다. 공개용 자료에는 이름·연락처·얼굴 등 개인을 식별할 수 있는 정보가 불필요하게 포함되지 않도록 검토합니다. 공개를 원하지 않거나 철회를 요청하는 경우 아래 문의 경로를 이용해 주세요.</p>
        <p>만 14세 미만 아동의 개인정보를 동의에 근거하여 처리할 때에는 법정대리인 동의 및 확인 절차가 필요합니다. 신청서와 공개 자료별 실제 절차는 운영자 검토 대상입니다.</p>
      </section>
      <section><h2>4. 외부 서비스 이용 및 개인정보의 제공·위탁·국외 이전</h2>
        <p>홈페이지는 Vercel 호스팅, Google 설문지·스프레드시트 연동, 네이버 신청·블로그 링크를 이용합니다. 외부 신청 링크나 블로그에서의 개인정보 처리는 해당 서비스 안내도 확인해 주세요.</p>
        <p>실제 운영 중인 외부 서비스의 역할, 개인정보 제공 또는 처리위탁 여부, 국외 이전 대상과 국가·시기·방법·항목·목적·보유 기간·거부 절차 등은 확인 후 확정합니다. 확인되지 않은 내용은 실제 운영에 적용하지 않습니다.</p>
      </section>
      <section><h2>5. 방문 통계와 쿠키</h2>
        <p>Google Analytics 4(GA4)는 홈페이지 이용 현황을 파악하고 콘텐츠를 개선하기 위한 선택적 방문 통계 기능으로 준비 중입니다. 현재 통계 수집은 활성화하지 않았습니다.</p>
        <p>향후 활성화하는 경우 방문자가 명시적으로 동의한 경우에만 태그를 불러오고, 정해진 공개 페이지의 조회 정보를 수집하도록 설계하였습니다. 신청·문의 정보와 검색어, URL의 입력값은 측정 대상에서 제외하도록 설정합니다. 광고 목적의 개인 최적화는 사용하지 않도록 설정합니다. 실제 처리 항목, 쿠키, 보유 기간 및 국외 이전 안내를 확정한 뒤 동의 기능을 활성화합니다.</p>
        <p>브라우저에서 쿠키를 차단하거나 저장된 쿠키를 삭제할 수 있습니다. 통계 기능 활성화 이후에는 홈페이지의 방문 통계 설정에서 동의를 철회할 수 있도록 제공할 예정입니다.</p>
        <p><a href="https://policies.google.com/privacy?hl=ko" target="_blank" rel="noopener noreferrer">Google 개인정보처리방침</a> · <a href="https://policies.google.com/technologies/partner-sites?hl=ko" target="_blank" rel="noopener noreferrer">Google 서비스 이용 사이트의 데이터 처리 안내</a></p>
      </section>
      <section><h2>6. 정보주체의 권리 및 문의</h2>
        <p>정보주체 및 법정대리인은 개인정보 열람, 정정·삭제, 처리정지, 동의 철회를 요청할 수 있습니다. 공개된 상담 연락처로 문의해 주세요. 권리행사의 구체적인 처리 절차는 운영자 확인 후 확정합니다.</p>
        <p>개인정보 보호 담당자: 이현경 대표 · 문의 전화: <a href={"tel:"+dial}>{phone}</a> · <Link href="/contact">문의 안내</Link></p>
        <p>개인정보 침해 상담은 개인정보침해신고센터(<a href="https://privacy.kisa.or.kr" target="_blank" rel="noopener noreferrer">privacy.kisa.or.kr</a>, 국번 없이 118)를 이용할 수 있습니다.</p>
      </section>
      <section><h2>7. 안전성 확보 및 변경 안내</h2>
        <p>후기·성장 사례의 공개 여부를 분리해 관리하고, 운영 자료의 접근 권한과 비식별화 상태를 점검합니다. 실제 보안 관리 및 변경 고지 절차를 확인하여 정식 방침에 반영합니다.</p>
        <p>정식 시행일: 운영자 검토 및 승인 후 확정</p>
      </section>
    </div>
  </main><Footer /></>;
}
