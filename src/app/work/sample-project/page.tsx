import type { Metadata } from "next";
import { CaseStudyChapter } from "@/components/CaseStudyChapter";
import { CaseStudyContents } from "@/components/CaseStudyContents";
import { CaseStudyFigure } from "@/components/CaseStudyFigure";
import { CaseStudyHero } from "@/components/CaseStudyHero";
import { CaseStudyEnd } from "@/components/CaseStudyNavigation";
import { CaseStudyViewer } from "@/components/CaseStudyViewer";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import assets from "@/data/sample-assets.json";
import { sampleProjectContents, sampleProjectCopy as copy } from "@/data/sample-project";
import { siteConfig } from "@/data/site";
import "../case-study.css";

export const metadata: Metadata = {
  title: `${copy.title} | ${siteConfig.name}`,
  description: copy.subtitle,
  alternates: { canonical: "/work/sample-project" },
  openGraph: {
    title: copy.title,
    description: copy.subtitle,
    type: "article",
    images: [{ url: assets.cover.src, width: assets.cover.width, height: assets.cover.height, alt: `${copy.title} cover` }],
  },
  twitter: { card: "summary_large_image", title: copy.title, description: copy.subtitle, images: [assets.cover.src] },
};

/** Earlier and proposed screens for each design decision, in the same order as copy.decisions.items. */
const comparisons = [
  { before: assets["phone-1"], after: assets["phone-2"] },
  { before: assets["phone-3"], after: assets["phone-4"] },
  { before: assets["phone-2"], after: assets["phone-3"] },
] as const;

export default function SampleProjectCaseStudy() {
  return (
    <div id="top" className="case-page">
      <SiteHeader onHomePage={false} />
      <main id="main-content" tabIndex={-1}>
        <article>
          <CaseStudyHero
            title={copy.title}
            category={copy.category}
            subtitle={copy.subtitle}
            introduction={copy.introduction}
            status={copy.status}
            metadata={copy.metadata}
            visual={<CaseStudyFigure asset="cover" alt="Placeholder cover: a dashboard and a phone screen." format="cover" eager />}
          />

          <CaseStudyContents chapters={sampleProjectContents} />

          <div className="page-shell case-content">
            <CaseStudyChapter id="challenge" number="01" title={copy.challenge.title}>
              <div className="case-prose case-reading-width">{copy.challenge.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              <CaseStudyFigure asset="journey" alt="Placeholder journey map." format="map" />
              <details className="case-source-details">
                <summary>Research notes and artefacts <span className="disclosure-icon" aria-hidden="true" /></summary>
                <div className="case-source-stack">
                  <div className="case-artifact-pair">
                    <CaseStudyFigure asset="document" alt="Placeholder research document." format="document" />
                    <CaseStudyFigure asset="graph" alt="Placeholder information map." format="document" />
                  </div>
                </div>
              </details>
            </CaseStudyChapter>

            <CaseStudyChapter id="decisions" number="02" title={copy.decisions.title}>
              {copy.decisions.items.map((decision, index) => {
                const id = `decision-${index + 1}`;
                const { before, after } = comparisons[index];
                return (
                  <section className="case-decision" id={id} aria-labelledby={`${id}-heading`} key={id}>
                    <div className="case-decision-copy">
                      <h3 className="case-decision-title" id={`${id}-heading`}>{decision.title}</h3>
                      <p className="case-prose">{decision.copy}</p>
                    </div>
                    <CaseStudyViewer label={decision.title} format="phone" initial={1} views={[
                      { label: "Earlier", image: before, alt: "Placeholder: the earlier screen." },
                      { label: "Proposed", image: after, alt: "Placeholder: the proposed screen." },
                    ]} />
                  </section>
                );
              })}
            </CaseStudyChapter>

            <CaseStudyChapter id="solution" number="03" title={copy.solution.title}>
              <p className="case-prose case-reading-width">{copy.solution.paragraph}</p>
              <CaseStudyViewer label="Final flow" views={[
                { label: "Overview", image: assets.dashboard, alt: "Placeholder dashboard." },
                { label: "Records", image: assets.table, alt: "Placeholder table of records." },
                { label: "Detail", image: assets.detail, alt: "Placeholder detail view." },
              ]} />
            </CaseStudyChapter>

            <CaseStudyChapter id="results" number="04" title={copy.results.title}>
              <div className="case-prose case-reading-width">{copy.results.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            </CaseStudyChapter>

            <CaseStudyChapter id="reflection" number="05" title={copy.reflection.title} layout="split">
              <p className="case-prose case-reading-width">{copy.reflection.paragraph}</p>
            </CaseStudyChapter>
          </div>

          <CaseStudyEnd project="sample-project" />
        </article>
      </main>
      <SiteFooter onHomePage={false} />
    </div>
  );
}
