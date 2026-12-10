import type { ReactNode } from "react";
import { CaseStudyTopline } from "@/components/CaseStudyNavigation";

export function CaseStudyHero({ title, subtitle, category, status, introduction, visual, note, metadata, action }: {
  title: string;
  subtitle: string;
  category: string;
  status: string;
  introduction: string;
  visual: ReactNode;
  note?: string;
  metadata?: readonly { label: string; value: string }[];
  action?: ReactNode;
}) {
  return (
    <section id="overview" className="case-hero hp-on-dark" aria-labelledby="case-title">
      <div className="page-shell case-hero-inner">
      <CaseStudyTopline status={status} />
      <div className="case-hero-grid">
        <header className="case-hero-heading">
          <p className="eyebrow">{category}</p>
          <h1 id="case-title">{title}</h1>
          <p className="case-subtitle">{subtitle}</p>
        </header>
        <div className="case-hero-visual">
          {visual}
          {note && <p className="case-hero-note">{note}</p>}
        </div>
        <div className="case-hero-details">
          <p className="case-prose">{introduction}</p>
          {metadata && (
            <dl className="case-metadata">
              {metadata.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          )}
          {action}
        </div>
      </div>
      </div>
    </section>
  );
}
