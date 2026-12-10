import { BookOpen, Pencil, Star, Users } from "lucide-react";
import { metrics, previewMetrics, type MetricKey } from "@/content/site";

const definitions = [
  {key:"students",label:"수강생 누적",icon:Users},
  {key:"books",label:"출간된 도서",icon:BookOpen},
  {key:"graduates",label:"책쓰기 수료생",icon:Pencil},
  {key:"satisfaction",label:"수강 만족도",icon:Star},
] satisfies {key:MetricKey;label:string;icon:typeof Users}[];

export function Metrics() {
  const sample = process.env.SHOW_SAMPLE_METRICS === "1" && !process.env.SITE_URL;
  const values = sample ? previewMetrics : metrics;
  const entries = definitions.filter(({key}) => values[key]);
  if (!entries.length) return null;
  return <section className="metric-strip" aria-label="생각글방 성과">
    <dl className="metric-list">
      {entries.map(({key,label,icon:Icon}) => <div key={key}>
        <Icon size={26} aria-hidden />
        <div><dt>{label}</dt><dd>{values[key]}</dd></div>
      </div>)}
    </dl>
    {sample && <p className="metric-note">첨부 시안 수치 · 공개 전 확인 필요</p>}
  </section>;
}
