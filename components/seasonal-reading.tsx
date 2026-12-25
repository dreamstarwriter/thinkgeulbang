import Image from "next/image";
import { seasonalRegistration } from "@/content/application-catalog";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SeasonalPoster } from "@/components/seasonal-poster";
import { getSeasonalClasses } from "@/content/seasonal-classes.server";
import { getApplication } from "@/content/application-catalog.server";
import { RegistrationButton } from "./program-action";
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
  const { items, showPoster, unavailable } = await getSeasonalClasses();
  const program = await getApplication("seasonal");
  const seasons = new Map<string, SeasonalClass[]>();
  for (const item of items) {
    const season = seasons.get(item.season);
    if (season) season.push(item);
    else seasons.set(item.season, [item]);
  }

  return <>
    <Header reading />
    <main id="main" className="writing-class writing-program reading-center seasonal-reading">
      <section className="wrap program-section-band seasonal-intro">
        <p className="eyebrow">SEASONAL CLASS</p>
        <h1>방학 특강</h1>
        <p className="writing-class-subtitle">방학, 읽기와 쓰기의 깊이를 더하는 시간</p>
        <p>학기 중 미뤄 두었던 공부를 채우고, 다음 학년을 준비하는 생각글방 방학 특강입니다.</p>
      </section>

      {[...seasons].map(([season, classes]) => <section className="wrap program-section-band seasonal-list" key={season}>
        <h2>{season} 모집 안내</h2>
        <ul className="seasonal-grid">{classes.map(item => <SeasonalCard key={item.id} item={item} program={program} />)}</ul>
      </section>)}

      {!items.length && <section className="wrap program-section-band seasonal-list">
        <h2>특강 모집 안내</h2>
        <p>{unavailable ? "현재 모집 정보를 불러올 수 없습니다. 자세한 내용은 전화로 문의해 주세요." : "현재 공개된 특강 일정이 없습니다."}</p>
      </section>}

      <section className="program-section-band program-audience">
        <div className="wrap seasonal-enrollment">
          <div>
            <h2>신청 안내</h2>
            <ul>
              <li>반별 3명 이상 개설 · 선착순 마감</li>
              <li>수강료 선납 · 교재 별도</li>
              <li>인원 미달로 개설되지 않으면 납부한 수강료를 환불합니다.</li>
            </ul>
            <a className="pill filled" href="tel:01093255365">신청·문의 010-9325-5365</a>
          </div>
          {showPoster && !program.managed && items.length > 0 && items.every(item => seasonalRegistration(program, item).status === "모집 중") && <SeasonalPoster />}
        </div>
      </section>
    </main>
    <Footer reading />
  </>;
}
