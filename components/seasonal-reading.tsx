import Image from "next/image";
import { applySeasonalInfo, seasonalRegistration } from "@/content/application-catalog";
import { dial, phone } from "@/content/application-channels";
import { seasonalPath } from "@/content/seasonal-classes";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { getSeasonalClasses } from "@/content/seasonal-classes.server";
import { getApplication } from "@/content/application-catalog.server";
import { RegistrationButton } from "./program-action";
import { ProgramHero, ProgramHighlights } from "./writing-program";
import classroom from "../public/images/reading-middle/classroom.webp";
import type { SeasonalClass } from "@/content/seasonal-classes";
import "./writing-program.css";
import "./reading-center.css";
import "./seasonal-reading.css";

function SeasonalCard({ item, program }: { item: SeasonalClass; program: Awaited<ReturnType<typeof getApplication>> }) {
  const details = [
    ["대상", item.audience],
    ["일정", [item.period, item.sessions].filter(Boolean).join(" · ")],
    ["시간", item.times],
    ["교재", item.books],
  ];

  return <li className="reading-card seasonal-card">
    <h3>{item.name}</h3>
    <dl>{details.filter(([, value]) => value).map(([label, value]) =>
      <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    {item.image && <div className="seasonal-cover"><Image src={item.image} alt={item.books ? item.books + " 표지" : "특강 교재 표지"}
      fill unoptimized sizes="(max-width: 720px) 85vw, 400px" /></div>}
    {item.description && <p>{item.description}</p>}
    {item.notice && <p><strong>{item.notice}</strong></p>}
    <RegistrationButton program={seasonalRegistration(program, item)} label="방학 특강 신청하기" />
  </li>;
}

export async function SeasonalReading() {
  const { items, unavailable } = await getSeasonalClasses();
  const program = await getApplication("seasonal");
  const summary = applySeasonalInfo(program, items);
  const enrollment = summary.url === seasonalPath ? {...summary, url: `${seasonalPath}#seasonal-classes`} : summary;
  const seasons = new Map<string, SeasonalClass[]>();
  for (const item of items) {
    const season = seasons.get(item.season);
    if (season) season.push(item);
    else seasons.set(item.season, [item]);
  }

  return <>
    <Header reading />
    <main id="main" className="writing-class writing-program reading-center seasonal-reading">
      <ProgramHero eyebrow="SEASONAL CLASS" title="방학 특강"
        subtitle="방학, 읽기와 쓰기의 깊이를 더하는 시간"
        image={classroom} alt="생각글방 독서논술 교습소 수업 공간"
        action={<a className="pill filled" href="#seasonal-classes">방학 특강 모집 안내</a>}>
        <p>학기 중 미뤄 두었던 공부를 채우고, 다음 학년을 준비하는 생각글방 방학 특강입니다.</p>
      </ProgramHero>
      <ProgramHighlights label="방학 특강 학습 영역" items={[
        ["역사 흐름과 핵심 사건 이해", "한국사"],
        ["세계 역사와 문화 이해", "세계사"],
        ["고전 읽기와 생각 글쓰기", "고전인문논술"],
        ["국어 문법과 교과 개념어", "문법·개념어"],
      ]} />

      {[...seasons].map(([season, classes], index) => <section className="wrap program-section-band seasonal-list" key={season} id={index === 0 ? "seasonal-classes" : undefined}>
        <h2>{season} 모집 안내</h2>
        <ul className="seasonal-grid">{classes.map(item => <SeasonalCard key={item.id} item={item} program={program} />)}</ul>
      </section>)}

      {!items.length && <section className="wrap program-section-band seasonal-list" id="seasonal-classes">
        <h2>특강 모집 안내</h2>
        <p>{unavailable ? "현재 모집 정보를 불러올 수 없습니다. 자세한 내용은 전화로 문의해 주세요." : "현재 공개된 특강 일정이 없습니다."}</p>
      </section>}

      <section className="program-section-band program-audience seasonal-enrollment-band">
        <div className="wrap seasonal-enrollment">
          <h2>신청 안내</h2>
          <p className="seasonal-enrollment-notice">반별 3명 이상 개설 · 선착순 마감 · 수강료 선납 · 교재 별도 · 인원 미달로 미개설 시 수강료 전액 환불</p>
          <div className="seasonal-enrollment-actions">
            <a className="seasonal-enrollment-phone" href={`tel:${dial}`}>문의 {phone}</a>
            <RegistrationButton program={enrollment} directory />
          </div>
        </div>
      </section>
    </main>
    <Footer reading />
  </>;
}
