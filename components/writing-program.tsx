import { DetailHeroImage } from "@/components/detail-hero-image";
import type { StaticImageData } from "next/image";
import { BookOpen, Check, PenLine, Users, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { WritingClassFaq } from "@/components/writing-class-faq";
import "./writing-program.css";
import "./program-highlights.css";

type Card = {title: string; text: string; icon?: LucideIcon};
type Review = {title: string; quote: string; source: string};
const processIcons = [BookOpen, PenLine, Users];

export function ProgramHero({eyebrow, title, subtitle, image, alt, action, children}: {
  eyebrow: string; title: ReactNode; subtitle: ReactNode; image: StaticImageData;
  alt: string; action: ReactNode; children: ReactNode;
}) {
  return <section className="wrap writing-class-hero">
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="writing-class-subtitle">{subtitle}</p>
      {children}
      <div className="writing-class-actions">{action}</div>
    </div>
    <DetailHeroImage src={image} alt={alt} />
  </section>;
}

export function ProgramHighlights({label, items, heading}: {
  label: string;
  items: readonly (readonly [description: string, value: string])[];
  heading?: string;
}) {
  return <div className="writing-class-highlights">
    {heading && <h2 className="wrap highlights-heading">{heading}</h2>}
    <dl className="wrap" aria-label={label} data-count={items.length}>
      {items.map(([description, value]) => <div key={value + description}><dt>{value}</dt><dd>{description}</dd></div>)}
    </dl>
  </div>;
}

export function ProgramCards({items, prefix, process = false}: {items: readonly Card[]; prefix: string; process?: boolean}) {
  return <ol className={`program-cards${process ? "" : " program-points"}`} data-count={items.length}>
    {items.map(({title, text, icon}, index) => {
      const Icon = icon ?? processIcons[index % processIcons.length];
      return <li key={title}>
        <Icon size={32} aria-hidden="true" />
        <p className="eyebrow">{prefix} {String(index + 1).padStart(2, "0")}</p>
        <h3>{title}</h3>
        <p>{text}</p>
      </li>;
    })}
  </ol>;
}

export function ProgramAudience({title, items}: {title: string; items: readonly string[]}) {
  return <section className="program-section-band program-audience"><div className="wrap">
    <h2>{title}</h2>
    <ul className="writing-class-checklist">
      {items.map(item => <li key={item}><Check size={17} aria-hidden="true" /><span>{item}</span></li>)}
    </ul>
  </div></section>;
}

export function ProgramProcess({eyebrow, title, items, prefix, children}: {
  eyebrow?: string; title: string; items: readonly Card[]; prefix: string; children?: ReactNode;
}) {
  return <section className="program-section-band program-steps"><div className="wrap">
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h2>{title}</h2>
    <ProgramCards items={items} prefix={prefix} process />
    {children}
  </div></section>;
}

export function ProgramReviews({eyebrow, title, items}: {eyebrow?: string; title: string; items: readonly Review[]}) {
  if (!items.length) return null;
  return <section className="wrap program-section-band">
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h2>{title}</h2>
    <div className="program-reviews">
      {items.map(({title, quote, source}) => <figure key={title}>
        <h3>{title}</h3>
        <blockquote>“{quote}”</blockquote>
        <figcaption>{source}</figcaption>
      </figure>)}
    </div>
  </section>;
}

export function ProgramEnrollment({id, eyebrow, title, information, faq, className = "", children}: {
  id: string; eyebrow?: string; title: string; information: readonly (readonly string[])[];
  faq: Parameters<typeof WritingClassFaq>[0]["items"]; className?: string; children?: ReactNode;
}) {
  return <div className="wrap writing-class-section writing-class-closing">
    <section className="writing-class-enrollment" id={id}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      <dl className={`free-writing-information ${className}`}>
        {information.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      {children}
    </section>
    <WritingClassFaq items={faq} />
  </div>;
}

export function ProgramCta({title, description, children}: {title: string; description: string; children: ReactNode}) {
  return <div className="wrap free-writing-cta"><section className="closing-banner">
    <div><h2>{title}</h2><p>{description}</p></div>
    {children}
  </section></div>;
}
