import { Icon } from "@/components/Icon";
import { projects, type ProjectSlug } from "@/data/projects";
import { TransitionLink } from "@/components/RouteTransition";

export function CaseStudyTopline({ status }: { status: string }) {
  return (
    <div className="case-topline">
      <TransitionLink direction="back" className="hp-btn hp-btn--glass case-back-link" href="/#work"><Icon name="arrow-left" /> Back to work</TransitionLink>
      <span className="case-working-label">{status}</span>
    </div>
  );
}

export function CaseStudyEnd({ project }: { project: ProjectSlug }) {
  const index = projects.findIndex(({ slug }) => slug === project);
  const next = projects[index + 1];
  const adjacent = next ?? projects[index - 1];

  return (
    <nav className="case-end-navigation page-shell" aria-label="More portfolio work">
      <TransitionLink direction="back" className="hp-btn hp-btn--outline case-back-link" href="/#work"><Icon name="arrow-left" /> Back to work</TransitionLink>
      {adjacent?.caseStudyHref && (
        <TransitionLink direction="forward" className="hp-btn hp-btn--primary case-next-link" href={adjacent.caseStudyHref}>
          {index < 0 ? "Selected work" : next ? "Next" : "Previous"}: {adjacent.title} <Icon name="arrow" />
        </TransitionLink>
      )}
    </nav>
  );
}
