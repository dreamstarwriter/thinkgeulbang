import Image, { type StaticImageData } from "next/image";
import Link from "@/components/interaction-feedback";
import type { LucideIcon } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProgramCta, ProgramHero, ProgramHighlights } from "@/components/writing-program";
import { ProgramReviewList } from "@/components/review-page";
import { readingConsultationPath } from "@/content/reading-center";
import "./reading-center.css";
import "./reading-program-layout.css";

type ReadingProgram = {
  path: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  introduction: string;
  classroom: StaticImageData;
  classroomAlt: string;
  consultationLabel: string;
  highlights: readonly (readonly [string, string])[];
  highlightsLabel: string;
  curriculumTitle: string;
  curriculumIntro?: string;
  curriculum: readonly { label: string; title: string; goals?: readonly string[] }[];
  curriculumNote?: string;
  methodsIntro: string;
  methods: readonly { title: string; text: string; icon: LucideIcon }[];
  materialsIntro?: string;
  materials: readonly { title: string; image: StaticImageData }[];
  materialsNote?: string;
  guidanceIntro?: string;
  guidance: readonly string[];
  guidanceNote?: string;
  examples?: readonly { image: StaticImageData; caption: string }[];
  closingTitle: string;
  closingDescription: string;
  closingConsultationLabel: string;
};

// Render both grade levels from the same section template; keep their actual
// curricula, textbooks and student work distinct.
export function ReadingProgramLayout({ program: p }: { program: ReadingProgram }) {
  return <>
    <Header reading />
    <main id="main" className="writing-class writing-program reading-center reading-program-detail">
      <ProgramHero eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle}
        image={p.classroom} alt={p.classroomAlt}
        action={<Link className="pill filled" href={readingConsultationPath}>{p.consultationLabel}</Link>}>
        <p>{p.introduction}</p>
      </ProgramHero>

      <ProgramHighlights label={p.highlightsLabel} items={p.highlights} />

      <section className="wrap program-section-band reading-program-curriculum">
        <h2>{p.curriculumTitle}</h2>
        {p.curriculumIntro && <p className="program-intro">{p.curriculumIntro}</p>}
        <ol className="reading-program-grid" data-count={p.curriculum.length}>
          {p.curriculum.map(({ label, title, goals }) => <li className="reading-card" key={label}>
            <p className="eyebrow">{label}</p><h3>{title}</h3>
            {goals && <ul className="reading-program-goals">{goals.map(goal => <li key={goal}>{goal}</li>)}</ul>}
          </li>)}
        </ol>
        {p.curriculumNote && <p className="reading-program-note">{p.curriculumNote}</p>}
      </section>

      <section className="program-section-band program-audience reading-program-methods">
        <div className="wrap">
          <h2>수업 방식</h2>
          <p className="program-intro">{p.methodsIntro}</p>
          <ul className="program-cards program-points" data-count={p.methods.length}>
            {p.methods.map(({ title, text, icon: Icon }) => <li key={title}>
              <Icon size={32} aria-hidden="true" /><h3>{title}</h3><p>{text}</p>
            </li>)}
          </ul>
        </div>
      </section>

      <section className="wrap program-section-band reading-program-textbooks">
        <h2>수업 교재</h2>
        {p.materialsIntro && <p className="program-intro">{p.materialsIntro}</p>}
        <ul className="reading-program-grid reading-program-books" data-count={p.materials.length}>
          {p.materials.map(({ title, image }) => <li className="reading-card" key={title}>
            <Image src={image} alt={title + " 표지"} sizes="(max-width: 600px) 44vw, (max-width: 900px) 40vw, 22vw" />
            <h3>{title}</h3>
          </li>)}
        </ul>
        {p.materialsNote && <p className="reading-program-note">{p.materialsNote}</p>}
      </section>

      <section className="program-section-band program-steps reading-program-guidance">
        <div className="wrap">
          <h2>글쓰기 및 학습 관리</h2>
          {p.guidanceIntro && <p className="program-intro">{p.guidanceIntro}</p>}
          <ul className="reading-philosophy reading-program-progress">
            {p.guidance.map(item => <li key={item}>{item}</li>)}
          </ul>
          {p.guidanceNote && <p className="reading-program-note">{p.guidanceNote}</p>}
          {p.examples?.length ? <div className="reading-two-columns reading-program-examples">
            {p.examples.map(({ image, caption }) => <figure key={caption}>
              <Image src={image} alt={caption} sizes="(max-width: 720px) 90vw, 45vw" />
              <figcaption>{caption}</figcaption>
            </figure>)}
          </div> : null}
        </div>
      </section>

      <ProgramReviewList path={p.path} />
      <ProgramCta title={p.closingTitle} description={p.closingDescription}>
        <div className="reading-program-links">
          <Link className="pill" href={readingConsultationPath}>{p.closingConsultationLabel}</Link>
          <Link href="/reading/reviews">수업 후기 및 성장 사례 보기</Link>
        </div>
      </ProgramCta>
    </main>
    <Footer reading />
  </>;
}
