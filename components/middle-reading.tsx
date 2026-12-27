import { BookOpen, Newspaper, BookText, PenLine } from "lucide-react";
import { ReadingProgramLayout } from "@/components/reading-program-layout";
import classroom from "../public/images/reading-middle/classroom.webp";
import workbook from "../public/images/reading-middle/workbook.webp";
import stories from "../public/images/reading-middle/short-stories.webp";
import korean from "../public/images/reading-middle/korean.webp";
import grammar from "../public/images/reading-middle/grammar.webp";
import writing from "../public/images/reading-middle/writing-example.webp";
import feedback from "../public/images/reading-middle/feedback-example.webp";

export const middleReadingPath = "/reading/middle";
export const middleReadingMetadata = {
  title: "신도림 중등 독서논술 | 생각글방 독서논술",
  description: "문학·비문학 독해, 국어 문법, 신문논술과 개별 첨삭으로 중등 국어 내신과 수행평가를 준비합니다.",
};

const lessons = [
  "문학 필독서 읽기와 글쓰기",
  "한국 단편소설 분석과 국어 문법",
  "교과 연계 독서와 비문학 독해",
  "신문논술과 토론",
];

const skills = [
  ["문학", "작품 해석과 문학 개념어"],
  ["비문학", "구조 독해와 자료 분석"],
  ["국어 문법", "문법의 이해와 적용"],
  ["글쓰기", "서술형·논술형·수행평가 대비"],
];

const books = [
  { title: "생각글방 자체 제작 교재", image: workbook },
  { title: "한국단편소설 40", image: stories },
  { title: "꿈틀 중학국어", image: korean },
  { title: "빠작 첫 문법", image: grammar },
];

const examples = [
  { image: writing, caption: "중등 학생 글쓰기 발췌" },
  { image: feedback, caption: "문장 표현 개별 첨삭 발췌" },
];

const methods = [
  { title: "문학 읽기", text: "문학 필독서와 한국 단편소설을 읽고 분석하며 작품 해석과 문학 개념어를 익힙니다.", icon: BookOpen },
  { title: "비문학 읽기", text: "교과 연계 독서와 비문학 독해를 통해 글의 구조를 파악하고 자료를 분석합니다.", icon: Newspaper },
  { title: "국어 문법", text: "국어 문법과 개념어를 이해하고 적용하는 힘을 기릅니다.", icon: BookText },
  { title: "글쓰기와 토론", text: "신문논술과 토론을 바탕으로 논리적으로 글을 쓰며 서술형·논술형·수행평가를 준비합니다.", icon: PenLine },
];

export function MiddleReading() {
  return <ReadingProgramLayout program={{
    path: middleReadingPath,
    eyebrow: "MIDDLE SCHOOL READING & WRITING", title: "중등 독서논술",
    subtitle: "읽는 힘을 넘어, 분석하고 논리적으로 쓰는 힘으로",
    introduction: "문학·비문학 독해, 국어 문법, 논리적 글쓰기를 통해 중등 국어 내신과 수행평가에 필요한 역량을 기릅니다.",
    classroom, classroomAlt: "중등 국어 설명회 자료가 준비된 생각글방 교습소",
    consultationLabel: "중등 독서논술 상담 신청",
    highlightsLabel: "국어 내신과 수행평가로 이어지는 독서논술",
    highlights: skills.map(([label, text]) => [text, label] as const),
    curriculumTitle: "생각글방 중등 교육과정",
    curriculum: lessons.map((title, index) => ({ label: `${index + 1}차시`, title })),
    curriculumNote: "공통 학습 · 어휘·개념어, 주간 생각글방, 글쓰기 및 개별 첨삭",
    methodsIntro: "문학·비문학 독해와 국어 문법, 신문논술을 함께 학습하며 논리적인 읽기와 쓰기 역량을 기릅니다.",
    methods,
    materialsIntro: "예비 중1 기준 교재이며 학년별로 달라질 수 있습니다.",
    materials: books,
    guidanceIntro: "주제에 맞는 글쓰기, 타당한 근거, 논리적인 문단 구성, 자연스러운 문장 표현까지 학생별로 지도합니다.",
    guidance: ["어휘·개념어", "주간 생각글방", "글쓰기", "개별 첨삭"],
    guidanceNote: "주간 생각글방 · 교과 개념어를 복습하고 읽기와 글쓰기 과제를 이어갑니다.",
    examples,
    closingTitle: "고등 국어까지 이어지는 읽기와 쓰기의 힘",
    closingDescription: "",
    closingConsultationLabel: "중등 독서논술 상담 신청",
  }} />;
}
