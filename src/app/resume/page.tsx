import type { Metadata } from "next";
import Image from "next/image";
import assets from "@/data/sample-assets.json";
import { Icon } from "@/components/Icon";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionHeading } from "@/components/SectionHeading";
import { resume } from "@/data/resume";
import { siteConfig } from "@/data/site";
import { getResumeHref } from "@/lib/site-links";
import "./resume.css";
import { TransitionLink } from "@/components/RouteTransition";

export const metadata: Metadata = {
  title: `Résumé | ${resume.name}`,
  description: `${resume.name}’s experience, skills, education and certifications.`,
  alternates: { canonical: "/resume" },
  openGraph: {
    title: `${resume.name} — Résumé`,
    description: `${resume.title} · ${resume.focus}`,
    type: "profile",
  },
};

export default function ResumePage() {
  const downloadHref = getResumeHref();
  return (
    <div id="top" className="resume-page">
      <SiteHeader onHomePage={false} />
      <main id="main-content" tabIndex={-1}>
        <section className="resume-hero hp-on-dark" aria-labelledby="resume-title">
          <div className="page-shell resume-hero-inner">
            <TransitionLink direction="back" className="hp-btn hp-btn--glass resume-back" href="/"><Icon name="arrow-left" /> Back to portfolio</TransitionLink>
            <div className="resume-hero-layout">
              <div className="resume-introduction">
                <p className="eyebrow">Résumé · {resume.location}</p>
                <h1 id="resume-title">{resume.name}</h1>
                <p className="resume-role">{resume.title}</p>
                <p className="resume-focus">{resume.focus}</p>
                <p className="resume-summary">{resume.summary}</p>
                <div className="resume-actions">
                  {downloadHref && <a className="hp-btn hp-btn--primary" href={downloadHref} download={`${resume.name.replace(/\s+/g, "-")}-Resume.pdf`}><Icon name="download" /> Download PDF</a>}
                  <a className="hp-btn hp-btn--glass" href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" /> LinkedIn<span className="hp-sr-only"> (opens in a new tab)</span></a>
                </div>
                <a className="resume-email" href={`mailto:${resume.email}`}>{resume.email}</a>
              </div>
              <div className="resume-portrait">
                <Image {...assets.portrait} alt={`Portrait of ${resume.name}.`} sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1199px) 43vw, 520px" quality={85} preload />
              </div>
            </div>
          </div>
        </section>

        <nav className="resume-contents" aria-label="Résumé sections">
          <div className="resume-contents-inner">
            <a href="#experience">Experience</a><a href="#skills">Skills &amp; tools</a><a href="#education">Education</a><a href="#certifications">Certifications</a>
          </div>
        </nav>

        <section className="resume-section page-shell section-space" id="experience" aria-labelledby="experience-heading">
          <SectionHeading number="01" title="Experience" id="experience-heading" />
          <div className="resume-experience">{resume.experience.map((job, index) => <article className="resume-job" key={job.role} aria-labelledby={`role-${index}`}>
            <div className="resume-job-meta"><p>{job.period}</p><p>{job.location}</p></div>
            <div className="resume-job-body"><h3 id={`role-${index}`}>{job.role}</h3><p className="resume-company">{job.company}</p><ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul></div>
          </article>)}</div>
        </section>

        <section className="resume-section page-shell section-space" id="skills" aria-labelledby="skills-heading">
          <SectionHeading number="02" title="Skills & Tools" id="skills-heading" />
          <dl className="resume-skills">{resume.skills.map(group => <div key={group.title}><dt>{group.title}</dt><dd>{group.items.join(" · ")}</dd></div>)}</dl>
        </section>

        <section className="resume-section page-shell section-space" id="education" aria-labelledby="education-heading">
          <SectionHeading number="03" title="Education" id="education-heading" />
          <div className="resume-education">{resume.education.map(item => <article key={item.degree}>
            <div className="resume-education-top"><h3>{item.degree}</h3>{item.status && <p className="resume-status">{item.status}</p>}</div>
            <p className="resume-subject">{item.subject}</p><p className="resume-institution">{item.institution} · {item.location}</p>
          </article>)}</div>
        </section>

        <section className="resume-section page-shell section-space" id="certifications" aria-labelledby="certifications-heading">
          <SectionHeading number="04" title="Certifications" id="certifications-heading" />
          <ul className="resume-certifications">{resume.certifications.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.issuer}</p></li>)}</ul>
        </section>

        <div className="resume-closing">
          <div className="page-shell resume-closing-inner">
            <p className="resume-closing-title">The projects behind <span className="hp-hl">this résumé</span></p>
            <TransitionLink direction="back" className="hp-btn hp-btn--inverse" href="/#work">View selected work <Icon name="arrow" /></TransitionLink>
          </div>
        </div>
      </main>
      <SiteFooter onHomePage={false} />
    </div>
  );
}
