import Image from "next/image";
import { Icon } from "@/components/Icon";
import { ApproachTabs, CollaborationRail, Rail } from "@/components/home/HomeInteractive";
import assets from "@/data/sample-assets.json";
import { credentials, profile, roles } from "@/data/profile";
import { HeroIntro } from "@/components/home/HeroIntro";
import { GlassField } from "@/components/home/GlassField";
import { moreWork, projects } from "@/data/projects";
import { TransitionLink } from "@/components/RouteTransition";

const mailto = `mailto:${profile.email}`;

/* The three layers the portrait opens into during the scroll intro: use artefacts from your own case studies. */
const introLayers = [
  { step: "01", name: "Untangle", line: "Map the work before drawing the screen.", image: assets.journey },
  { step: "02", name: "Structure", line: "Information architecture that keeps data-rich applications easy to navigate.", image: assets.graph },
  { step: "03", name: "Ship", line: "Design every state, not just the happy path.", image: assets.dashboard },
];
const caseStudyCount = new Set([...projects.map((project) => project.caseStudyHref), moreWork.href].filter(Boolean)).size;

export function HomeHero() {
  return (
    <section className="hp-hero hp-on-dark" aria-labelledby="hero-title">
      <div className="hp-container hp-hero__inner">
        <div className="hp-hero__scene">
          <div className="hp-hero__head">
            <p className="hp-eyebrow" data-animate>{profile.role} <span aria-hidden="true">·</span> Enterprise &amp; AI products</p>
            <h1 className="hp-hero__title" id="hero-title">
              <span className="hp-hero__greeting" data-animate>Hello, I am</span>{" "}
              <span className="hp-hero__name" data-animate><span>{profile.nameLines[0]}</span> <span>{profile.nameLines[1]}</span></span>
            </h1>
          </div>
          <div className="hp-hero__portrait" data-animate>
            {/* Use a cut-out portrait on a transparent background at the same 1219 × 941 proportions. */}
            <Image
              {...assets.portrait}
              alt={`Portrait of ${profile.name}.`}
              sizes="(max-width: 767px) 100vw, (max-width: 1199px) 70vw, 1100px"
              quality={85}
              preload
            />
          </div>
          <div className="hp-hero__summary" data-animate>
            <p className="hp-hero__positioning">I make complex enterprise work feel <em>simple.</em></p>
            <p className="hp-hero__support">6+ years across product, web and visual design. The last four designing enterprise tools at Northwind Labs.</p>
            <div className="hp-actions">
              <a className="hp-btn hp-btn--primary" href="#work">See my work <Icon name="arrow" /></a>
              <TransitionLink direction="forward" className="hp-btn hp-btn--glass" href="/resume">Résumé</TransitionLink>
            </div>
          </div>
        </div>
        <IntroStage />
        <div className="hp-trust" data-animate>
          <p className="hp-trust__label">Experience across</p>
          <ul className="hp-trust__list">
            {profile.employers.map((employer) => <li key={employer.name}>{employer.name}{employer.note && <> <span>{employer.note}</span></>}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

/**
 * Scroll intro (desktop and mobile, motion allowed, JavaScript on): the hero portrait settles into a framed card,
 * an orange scan line peels it back to the work underneath, the card opens into three layers of process, and
 * they close again into a shipped screen with the numbers around it. HeroIntro drives it; without it, this stays
 * hidden. Every line here is also said elsewhere on the page, so it is hidden from assistive technology.
 */
function IntroStage() {
  return (
    <div className="hp-stage" aria-hidden="true">
      <div className="hp-stage__bio">
        <p className="hp-eyebrow"><span className="hp-eyebrow__num">00</span> In short</p>
        <p className="hp-stage__lead">Behind every screen I ship is a workflow someone had to <em>untangle</em> first.</p>
      </div>
      <div className="hp-stage__rig">
        <div className="hp-stage__card">
          {introLayers.map((layer, index) => (
            <figure className={`hp-stage__layer hp-stage__layer--${index + 1}`} key={layer.step}>
              <Image src={layer.image.src} width={layer.image.width} height={layer.image.height} alt="" sizes="(max-width: 767px) 84vw, 620px" />
              <figcaption className="hp-stage__tag"><span>{layer.step}</span> / {layer.name}</figcaption>
            </figure>
          ))}
          <div className="hp-stage__face">
            <Image {...assets.portrait} alt="" sizes="(max-width: 767px) 100vw, (max-width: 1199px) 70vw, 1100px" quality={85} />
          </div>
          <span className="hp-stage__scan" />
          <span className="hp-stage__readout">Looking closer <b>0</b>%</span>
          <i className="hp-stage__tick hp-stage__tick--tl" /><i className="hp-stage__tick hp-stage__tick--tr" />
          <i className="hp-stage__tick hp-stage__tick--bl" /><i className="hp-stage__tick hp-stage__tick--br" />
        </div>
      </div>
      <ol className="hp-stage__steps">
        {introLayers.map((layer) => (
          <li className="hp-stage__step" key={layer.step}>
            <span className="hp-stage__step-num">{layer.step}</span>
            <span className="hp-stage__step-name">{layer.name}</span>
            <span className="hp-stage__step-line">{layer.line}</span>
          </li>
        ))}
      </ol>
      <dl className="hp-stage__stats">
        {profile.stats.map((stat) => <div className="hp-stage__stat" key={stat.value}><dt>{stat.value}</dt><dd>{stat.caption}</dd></div>)}
        <div className="hp-stage__stat"><dt>{caseStudyCount}</dt><dd>{caseStudyCount === 1 ? "case study" : "case studies"}, start to finish, on this site</dd></div>
        <div className="hp-stage__stat hp-stage__stat--cue"><dt>↓</dt><dd>Selected work</dd></div>
      </dl>
      <HeroIntro />
    </div>
  );
}

export function HomeWork() {
  return (
    <section className="hp-section" id="work" aria-labelledby="work-title">
      <div className="hp-container">
        <div className="hp-heading-pair" data-reveal>
          <p className="hp-eyebrow"><span className="hp-eyebrow__num">01</span> Selected work</p>
          <h2 className="hp-display" id="work-title">Enterprise tools and <span className="hp-hl">AI products</span></h2>
          <p className="hp-lead">Enterprise projects first, then independent work. Open a card to read its case study.</p>
        </div>

        <Rail label="Selected work" controlsLabel="projects" className="hp-work-rail">
          {projects.map((project) => (
            <li className="hp-work-card hp-on-dark" key={project.slug}>
              {project.visual.kind === "image" && (
                <div className="hp-work-card__art">
                  <div className="hp-win hp-work-card__win">
                    <div className="hp-win__bar"><i /><i /><i /></div>
                    <div className="hp-win__body">
                      <Image src={project.visual.src} width={project.visual.width} height={project.visual.height} alt={project.visual.alt} sizes="(max-width: 767px) 80vw, 360px" />
                    </div>
                  </div>
                </div>
              )}
              <div className="hp-work-card__body">
                <div className="hp-work-card__head">
                  <p className="hp-work-card__meta">{project.category}</p>
                  <span className="hp-work-card__num" aria-hidden="true">{project.number}</span>
                </div>
                <h3 className="hp-work-card__title">
                  {project.caseStudyHref ? <TransitionLink direction="forward" href={project.caseStudyHref}>{project.title}</TransitionLink> : project.title}
                </h3>
                <p className="hp-work-card__text">{project.description}</p>
                <p className="hp-work-card__status">{project.status}</p>
                {project.caseStudyHref && <span className="hp-work-card__cta" aria-hidden="true">Read the case study <Icon name="arrow" /></span>}
              </div>
            </li>
          ))}
          <li className="hp-work-card hp-work-card--more">
            <div className="hp-work-card__art">
              <Image {...moreWork.image} alt="" sizes="(max-width: 767px) 80vw, 360px" />
            </div>
            <div className="hp-work-card__body">
              <div className="hp-work-card__head">
                <p className="hp-work-card__meta">More work</p>
                <span className="hp-work-card__num" aria-hidden="true">+</span>
              </div>
              <h3 className="hp-work-card__title"><TransitionLink direction="forward" href={moreWork.href}>{moreWork.title}</TransitionLink></h3>
              <p className="hp-work-card__text">{moreWork.description}</p>
              <span className="hp-work-card__cta" aria-hidden="true">Open the template <Icon name="arrow" /></span>
            </div>
          </li>
        </Rail>
      </div>
    </section>
  );
}

export function HomeAbout() {
  return (
    <section className="hp-chapter hp-chapter--grain hp-on-dark" id="about" aria-labelledby="about-title">
      <div className="hp-container">
        <div className="hp-heading-pair" data-reveal>
          <p className="hp-eyebrow"><span className="hp-eyebrow__num">02</span> About</p>
          <h2 className="hp-display" id="about-title">From complex workflows to <em className="hp-em">shipped&nbsp;UI</em></h2>
          <p className="hp-lead">I simplify business workflows and data-rich applications, from user research through cross-functional delivery.</p>
        </div>

        <article className="hp-showcase">
          <div className="hp-showcase__art" aria-hidden="true">
            <div className="hp-scene-wrap" data-loop>
              <div className="hp-scene">
                <div className="hp-frame hp-frame--left">
                  <span className="hp-frame__label">Third Project · Detail</span>
                  <div className="hp-shot"><Image {...assets.detail} alt="" sizes="360px" /></div>
                </div>
                <div className="hp-frame hp-frame--main">
                  <span className="hp-frame__label">Sample Project · Dashboard</span>
                  <div className="hp-win">
                    <div className="hp-win__bar"><i /><i /><i /><span>Sample Project</span></div>
                    <div className="hp-win__body"><Image {...assets.dashboard} alt="" sizes="(max-width: 991px) 80vw, 600px" /></div>
                  </div>
                </div>
                <div className="hp-frame hp-frame--phone">
                  <span className="hp-frame__label">Mobile app · Home</span>
                  <div className="hp-phone"><Image {...assets["phone-1"]} alt="" sizes="200px" /></div>
                </div>
                <div className="hp-frame hp-frame--right">
                  <span className="hp-frame__label">Second Project · Records</span>
                  <div className="hp-shot"><Image {...assets.table} alt="" sizes="440px" /></div>
                </div>
                <div className="hp-cursor hp-cursor--you"><Icon name="cursor" className="hp-cursor__icon" /><span>{profile.nameLines[0]}</span></div>
                <div className="hp-cursor hp-cursor--pm"><Icon name="cursor" className="hp-cursor__icon" /><span>Product</span></div>
                <div className="hp-cursor hp-cursor--eng"><Icon name="cursor" className="hp-cursor__icon" /><span>Engineering</span></div>
              </div>
            </div>
          </div>
          <div className="hp-showcase__body">
            <h3 className="hp-heading">End-to-end UX for enterprise and AI/ML products</h3>
            <p>At Northwind Labs, I turn business requirements and operational workflows into user flows, information architecture and shipped interfaces, across several projects at once.</p>
            <div className="hp-actions">
              <a className="hp-btn hp-btn--primary" href="#approach">How I work</a>
              <a className="hp-btn hp-btn--glass" href="#experience">Experience</a>
            </div>
          </div>
        </article>

        <div className="hp-about-foot">
          <div>
            <p className="hp-serif-label">Product UX</p>
            <ul className="hp-pill-cloud" aria-label="Core skills">
              {profile.skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
          <div>
            <p className="hp-serif-label">In numbers</p>
            <div className="hp-stats">
              {profile.stats.map((stat) => (
                <p className="hp-stat" key={stat.value}><span className="hp-stat__value">{stat.value}</span><span className="hp-stat__caption">{stat.caption}</span></p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeApproach() {
  return (
    <section className="hp-chapter hp-chapter--dark hp-on-dark" id="approach" aria-labelledby="approach-title">
      <div className="hp-container">
        <div className="hp-heading-pair" data-reveal>
          <p className="hp-eyebrow"><span className="hp-eyebrow__num">03</span> How I work</p>
          <h2 className="hp-display" id="approach-title">Less guesswork, <em className="hp-em">more clarity</em></h2>
          <p className="hp-lead">How I take enterprise products from tangled requirements to consistent, shipped UI. Each example comes from a case study on this site.</p>
        </div>
        <ApproachTabs />
        <aside className="hp-editorial" aria-labelledby="pov-title">
          <div className="hp-editorial__text">
            <p className="hp-serif-label">Point of view</p>
            <h3 className="hp-editorial__title" id="pov-title">Complexity is the job. Confusion shouldn’t be.</h3>
            <p>Enterprise tools carry real rules, real data and real consequences. I argue for the people who use them every day, and I help junior designers do the same through critiques and shared standards.</p>
          </div>
          <GlassField />
        </aside>
      </div>
    </section>
  );
}

export function HomeExperience() {
  const years = Array.from({ length: 10 }, (_, index) => 2017 + index);
  const [lead, ...others] = roles;
  return (
    <section className="hp-section hp-section--paper" id="experience" aria-labelledby="experience-title">
      <div className="hp-container">
        <div className="hp-heading-pair" data-reveal>
          <p className="hp-eyebrow"><span className="hp-eyebrow__num">04</span> Experience</p>
          <h2 className="hp-display" id="experience-title">From freelance to <span className="hp-hl">enterprise</span></h2>
          <p className="hp-lead">Freelance work ran alongside my first in-house roles, up to joining Northwind Labs in 2022.</p>
        </div>

        <figure className="hp-timeline" data-reveal="draw" data-loop>
          <figcaption className="hp-sr-only">Career timeline from 2017 to today. Details for each role follow.</figcaption>
          <div className="hp-timeline__axis" aria-hidden="true">{years.map((year) => <span key={year}>{year}</span>)}</div>
          <ol className="hp-timeline__rows">
            {roles.map((role) => (
              <li className={`hp-timeline__row is-${role.kind}`} key={role.title} style={{ "--start": role.start, "--end": role.end } as React.CSSProperties}>
                <span className="hp-timeline__label"><strong>{role.title}</strong><span>{role.org}{"orgNote" in role && ` ${role.orgNote}`}</span></span>
                <span className="hp-timeline__track"><span className="hp-timeline__bar"><span className="hp-timeline__dates">{role.dates}</span></span></span>
              </li>
            ))}
          </ol>
        </figure>

        <div className="hp-roles">
          <article className="hp-role hp-role--lead">
            <header className="hp-role__head">
              <div>
                <h3 className="hp-role__title">{lead.title}</h3>
                <p className="hp-role__org">{lead.org} <span>{lead.orgNote}</span></p>
              </div>
              <p className="hp-role__meta"><span>{lead.dates}</span><span className="hp-role__loc">{lead.location}</span></p>
            </header>
            <ul className="hp-role__list">{lead.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </article>
          {others.map((role) => (
            <article className="hp-role" key={role.title}>
              <header className="hp-role__head">
                <div>
                  <h3 className="hp-role__title">{role.title}</h3>
                  <p className="hp-role__org">{role.org}{"orgNote" in role && <> <span>{role.orgNote}</span></>}</p>
                </div>
                <p className="hp-role__meta"><span>{role.dates}</span>{"location" in role && <span className="hp-role__loc">{role.location}</span>}</p>
              </header>
              <p className="hp-role__text">{role.points[0]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeCollaboration() {
  return (
    <section className="hp-section" id="collaboration" aria-labelledby="collab-title">
      <div className="hp-container">
        <p className="hp-eyebrow hp-capsules-label"><span className="hp-eyebrow__num">05</span> Collaboration</p>
        <h2 className="hp-capsules" id="collab-title" data-reveal>
          <span className="hp-sr-only">Balancing </span>
          <span className="hp-capsules__line">
            <span className="hp-capsules__sym" aria-hidden="true"><Icon name="briefcase" /></span>
            <span className="hp-capsules__pill">Business needs</span><span className="hp-sr-only">, </span>
          </span>
          <span className="hp-capsules__line">
            <span className="hp-capsules__pill hp-capsules__pill--neon">User needs</span><span className="hp-sr-only"> and </span>
            <span className="hp-capsules__sym hp-capsules__sym--ink" aria-hidden="true"><Icon name="speech" /></span>
          </span>
          <span className="hp-capsules__line">
            <span className="hp-capsules__pill">Real constraints</span>
            <span className="hp-capsules__sym" aria-hidden="true"><Icon name="code" /></span>
          </span>
        </h2>
        <p className="hp-lead hp-lead--center">Good enterprise UX happens where all three meet. Here’s how I work with the people around the table.</p>
        <CollaborationRail />
      </div>
    </section>
  );
}

export function HomeCredentials() {
  return (
    <section className="hp-section hp-section--tight-top" id="credentials" aria-labelledby="credentials-title">
      <div className="hp-container">
        <div className="hp-panel">
          <div className="hp-panel__head">
            <p className="hp-eyebrow"><span className="hp-eyebrow__num">06</span> Credentials</p>
            <h2 className="hp-heading-lg hp-panel__title" id="credentials-title">Toolkit &amp; credentials</h2>
          </div>
          <dl className="hp-spec">
            <div className="hp-spec__row">
              <dt>Design tools</dt>
              <dd><ul className="hp-chips">{credentials.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></dd>
            </div>
            <div className="hp-spec__row">
              <dt>Currently learning</dt>
              <dd><ul className="hp-chips hp-chips--quiet">{credentials.developing.map((tool) => <li key={tool}>{tool}</li>)}</ul></dd>
            </div>
            <div className="hp-spec__row">
              <dt>Education</dt>
              <dd><ul className="hp-spec__list">{credentials.education.map((item) => <li key={item.title}><strong>{item.title}</strong><span>{item.detail}</span></li>)}</ul></dd>
            </div>
            <div className="hp-spec__row">
              <dt>Certifications</dt>
              <dd><ul className="hp-spec__list hp-spec__list--grid">{credentials.certifications.map((item) => <li key={item.title}><strong>{item.title}</strong><span>{item.issuer}</span></li>)}</ul></dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export function HomeContact() {
  return (
    <section className="hp-closing" id="contact" aria-labelledby="contact-title">
      <div className="hp-container hp-closing__inner" data-reveal>
        <p className="hp-eyebrow"><span className="hp-eyebrow__num">07</span> Contact</p>
        <h2 className="hp-display hp-closing__title" id="contact-title">Have a workflow that needs untangling? <span className="hp-hl">Let’s talk</span></h2>
        <div className="hp-actions">
          <a className="hp-btn hp-btn--primary" href={mailto}><Icon name="mail" /> Email me</a>
          <a className="hp-btn hp-btn--outline" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" /> Connect on LinkedIn<span className="hp-sr-only"> (opens in a new tab)</span></a>
        </div>
        <p className="hp-closing__meta"><a href={mailto}>{profile.email}</a><span aria-hidden="true">·</span><span>{profile.location}</span></p>
      </div>
    </section>
  );
}
