import { Icon } from "@/components/Icon";
import { SectionLink } from "@/components/SiteHeader";
import { credentials, profile } from "@/data/profile";
import { TransitionLink } from "@/components/RouteTransition";
import { LogoMark } from "@/components/LogoMark";

export function SiteFooter({ onHomePage = true }: { onHomePage?: boolean }) {
  const mailto = `mailto:${profile.email}`;
  return (
    <footer className="hp-footer hp-on-dark">
      <div className="hp-container">
        <div className="hp-footer__top">
          <SectionLink className="hp-brand hp-brand--footer" id="top" onHomePage={onHomePage}>
            <LogoMark className="hp-brand__mark" />
            <span className="hp-brand__name">{profile.name}</span>
          </SectionLink>
          <div className="hp-footer__strip">
            <span className="hp-footer__strip-icon" aria-hidden="true"><Icon name="sparkle" /></span>
            <p>Every state designed, not just the happy path.</p>
            <TransitionLink direction="forward" className="hp-btn hp-btn--glass" href="/resume"><Icon name="download" /> Résumé</TransitionLink>
          </div>
        </div>

        <div className="hp-footer__grid">
          <nav className="hp-footer__col" aria-label="Footer">
            <p className="hp-footer__label">Explore</p>
            <ul>
              <li><SectionLink id="work" onHomePage={onHomePage}>Selected work</SectionLink></li>
              <li><SectionLink id="about" onHomePage={onHomePage}>About</SectionLink></li>
              <li><SectionLink id="approach" onHomePage={onHomePage}>How I work</SectionLink></li>
              <li><SectionLink id="experience" onHomePage={onHomePage}>Experience</SectionLink></li>
              <li><SectionLink id="credentials" onHomePage={onHomePage}>Toolkit &amp; credentials</SectionLink></li>
            </ul>
          </nav>
          <div className="hp-footer__col">
            <p className="hp-footer__label">Contact</p>
            <ul>
              <li><a href={mailto}>{profile.email}</a></li>
              <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">{profile.linkedinLabel}<span className="hp-sr-only"> (opens in a new tab)</span></a></li>
              <li><TransitionLink direction="forward" href="/resume">Résumé</TransitionLink></li>
            </ul>
          </div>
          <div className="hp-footer__col">
            <p className="hp-footer__label">Focus</p>
            <ul className="hp-footer__plain">{profile.focus.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="hp-footer__col">
            <p className="hp-footer__label">Education</p>
            <ul className="hp-footer__plain">{credentials.education.map((item) => <li key={item.title}>{item.title} <span>{item.detail}</span></li>)}</ul>
          </div>
        </div>

        <div className="hp-footer__proof">
          <p className="hp-footer__proof-label">Certified in</p>
          <ul className="hp-badges">{credentials.certifications.map((item) => <li key={item.title}><span>{item.short}</span>{item.title}</li>)}</ul>
        </div>

        <div className="hp-footer__legal">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p className="hp-footer__loc"><Icon name="pin" /> {profile.location}</p>
          <a className="hp-footer__top-link" href="#top">Back to top <Icon name="up" /></a>
        </div>
      </div>
    </footer>
  );
}
