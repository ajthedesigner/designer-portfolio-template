"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ComponentPropsWithRef } from "react";
import { Icon } from "@/components/Icon";
import { profile } from "@/data/profile";
import { TransitionLink } from "@/components/RouteTransition";
import { LogoMark } from "@/components/LogoMark";

const links = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "approach", label: "Approach" },
  { id: "experience", label: "Experience" },
  { id: "credentials", label: "Credentials" },
] as const;

/** Scroll distance (px) after which the header tightens into its compact capsule. */
const COMPACT_AFTER = 80;

/**
 * Sticky capsule navigation:
 * - always on screen; past the first few lines of scroll it tightens into a compact centred capsule;
 * - a single marker slides to the section in view (home page only).
 * Off the home page, section links navigate back to the home page with a "nav-back" page transition.
 */
export function SiteHeader({ onHomePage = true }: { onHomePage?: boolean }) {
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const linkRefs = useRef<Partial<Record<string, HTMLAnchorElement | null>>>({});
  const markerRef = useRef<HTMLLIElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > COMPACT_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Section spy (home page only).
  useEffect(() => {
    if (!onHomePage) return;
    const spy = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach((section) => spy.observe(section));
    const onTop = () => { if (window.scrollY < 200) setActive(null); };
    window.addEventListener("scroll", onTop, { passive: true });
    return () => { spy.disconnect(); window.removeEventListener("scroll", onTop); };
  }, [onHomePage]);

  // Slide the marker under the active link; it fades out when no listed section is in view.
  useLayoutEffect(() => {
    const marker = markerRef.current;
    if (!marker) return;
    const place = () => {
      const link = active ? linkRefs.current[active] : null;
      if (!link) { marker.style.opacity = "0"; return; }
      const x = link.offsetLeft + link.offsetWidth / 2;
      const wasHidden = marker.style.opacity !== "1";
      // Appearing from nothing: jump into place first, then fade in, so it never slides in from the left edge.
      if (wasHidden) marker.style.transition = "none";
      marker.style.transform = `translateX(${x}px)`;
      if (wasHidden) { void marker.offsetWidth; marker.style.transition = ""; }
      marker.style.opacity = "1";
    };
    place();
    // The capsule's link spacing animates when it compacts; settle the marker once that is done.
    const settle = window.setTimeout(place, 460);
    window.addEventListener("resize", place);
    return () => { window.clearTimeout(settle); window.removeEventListener("resize", place); };
  }, [active, scrolled]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 992px)");
    const onDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", onDesktop);
    return () => desktop.removeEventListener("change", onDesktop);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggleRef.current?.focus(); }
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="hp-header" data-scrolled={scrolled || open}>
      <div className="hp-header__inner">
        <nav className="hp-nav" aria-label="Main navigation">
          {onHomePage
            ? <a className="hp-brand" href="#top" aria-label={`${profile.name}, back to top`}><Brand /></a>
            : <TransitionLink direction="back" className="hp-brand" href="/" aria-label={`${profile.name}, home`}><Brand /></TransitionLink>}
          <ul className="hp-nav__links">
            {links.map((link) => (
              <li key={link.id}>
                <SectionLink
                  id={link.id}
                  onHomePage={onHomePage}
                  ref={(node) => { linkRefs.current[link.id] = node; }}
                  aria-current={active === link.id ? "true" : undefined}
                >
                  {link.label}
                </SectionLink>
              </li>
            ))}
            {onHomePage && <li className="hp-nav__marker" ref={markerRef} aria-hidden="true" />}
          </ul>
          <div className="hp-nav__actions">
            <TransitionLink direction="forward" className="hp-nav__resume" href="/resume">Résumé</TransitionLink>
            <a className="hp-btn hp-btn--primary hp-btn--header" href={`mailto:${profile.email}`}>Email me</a>
            <button
              ref={toggleRef}
              className="hp-nav__toggle"
              type="button"
              aria-expanded={open}
              aria-controls="hp-mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>
        </nav>
        <div className="hp-mobile-menu" id="hp-mobile-menu" hidden={!open}>
          <ul>
            {links.map((link) => (
              <li key={link.id}><SectionLink id={link.id} onHomePage={onHomePage} onClick={() => setOpen(false)}>{link.label}</SectionLink></li>
            ))}
            <li><SectionLink id="contact" onHomePage={onHomePage} onClick={() => setOpen(false)}>Contact</SectionLink></li>
          </ul>
          <div className="hp-mobile-menu__actions">
            <a className="hp-btn hp-btn--primary" href={`mailto:${profile.email}`}>Email me</a>
            <TransitionLink direction="forward" className="hp-btn hp-btn--glass" href="/resume">Résumé</TransitionLink>
          </div>
        </div>
      </div>
    </header>
  );
}

function Brand() {
  return (
    <>
      <LogoMark className="hp-brand__mark" />
      <span className="hp-brand__name">{profile.name}</span>
    </>
  );
}

type SectionLinkProps = Omit<ComponentPropsWithRef<"a">, "href"> & { id: string; onHomePage: boolean };

/** An in-page anchor on the home page; elsewhere, a client navigation back to that section of the home page. */
export function SectionLink({ id, onHomePage, ...props }: SectionLinkProps) {
  return onHomePage
    ? <a href={`#${id}`} {...props} />
    : <TransitionLink direction="back" href={`/#${id}`} {...props} />;
}
