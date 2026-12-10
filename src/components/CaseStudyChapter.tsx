import type { ReactNode } from "react";

export function CaseStudyChapter({ id, number, title, layout = "wide", children }: {
  id: string;
  number: string;
  title: string;
  layout?: "wide" | "split";
  children: ReactNode;
}) {
  return (
    <section className={`case-chapter case-chapter--${layout}`} id={id} aria-labelledby={`${id}-heading`}>
      <header className="case-chapter-heading">
        <span className="section-number" aria-hidden="true">{number}</span>
        <h2 id={`${id}-heading`}>{title}</h2>
      </header>
      <div className="case-chapter-body">{children}</div>
    </section>
  );
}
