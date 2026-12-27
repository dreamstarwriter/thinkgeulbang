import Link from "@/components/interaction-feedback";
import {Header} from "@/components/header";
import {Footer} from "@/components/footer";
import {ConsultationForm} from "@/components/consultation-form";
import {consultationSettings} from "@/lib/boards/consultation-settings";
import {metadataFor} from "@/content/metadata";
import {dial,phone} from "@/content/application-channels";
import {site} from "@/content/site";
import "@/components/boards.css";
export const dynamic="force-dynamic";
export const metadata=metadataFor("/consultation","상담 신청 | 생각글방","책쓰기·글쓰기·성장·독서 클래스에 대한 상담 신청 안내입니다.");
export default function Consultation(){
  const settings=consultationSettings();
  const talk=site.contactChannels.find(c=>c.label==="네이버 톡톡");
  return <><Header/><main id="main" className="boards"><section className="board-head"><div className="wrap"><h1>상담 신청</h1><p>어떤 프로그램이 나에게 맞을지 함께 알아보세요.</p></div></section>
    <div className="wrap board-body resource-library"><section className="consultation-guide"><h2>프로그램 상담</h2><p>책쓰기, 글쓰기, 자기계발, AI 활용, 독서 클래스에 관해 궁금한 점을 남겨 주세요. 상담 내용을 확인한 후 연락드리겠습니다.</p>
    <h3>바로 문의하기</h3><div className="board-actions"><a className="pill" href={"tel:"+dial}>전화 문의 {phone}</a>{talk&&<a className="pill filled" href={talk.url} target="_blank" rel="noopener noreferrer">네이버 톡톡 문의하기</a>}</div>
    <div className="consultation-links"><h3>다른 신청·문의</h3><Link href="/apply">프로그램 신청</Link><Link href="/reading/consultation">독서논술 상담 및 등록 안내</Link><Link href="/contact">강의 및 협업 문의</Link></div></section>
    <ConsultationForm enabled={settings.enabled} notice={settings.enabled?settings.notice:""} version={settings.version}/>
    </div></main><Footer/></>;
}
