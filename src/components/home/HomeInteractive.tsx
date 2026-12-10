"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { approach, collaboration } from "@/data/profile";

/**
 * Fades section headings in as they enter the viewport, and pauses looping decorations ([data-loop])
 * while they are off screen. Without JS, everything stays visible.
 */
export function RevealOnScroll() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".hp");
    if (!root) return;
    const loops = new IntersectionObserver((entries) => {
      for (const entry of entries) (entry.target as HTMLElement).toggleAttribute("data-offscreen", !entry.isIntersecting);
    });
    root.querySelectorAll("[data-loop]").forEach((loop) => loops.observe(loop));
    return () => loops.disconnect();
  }, []);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".hp");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = [...root.querySelectorAll<HTMLElement>("[data-reveal]")];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    // Only hide what is still below the fold, so nothing on screen flickers.
    for (const item of items) {
      if (item.getBoundingClientRect().top < window.innerHeight * 0.92) item.classList.add("is-in");
      else observer.observe(item);
    }
    root.dataset.motion = "on";
    return () => observer.disconnect();
  }, []);
  return null;
}

export function ApproachTabs() {
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = approach.length - 1;
    const next = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="hp-capabilities">
      <div className="hp-tabs" role="tablist" aria-label="How I work">
        {approach.map((item, index) => (
          <button
            key={item.id}
            ref={(node) => { tabRefs.current[index] = node; }}
            className="hp-tab"
            role="tab"
            type="button"
            id={`tab-${item.id}`}
            aria-controls={`panel-${item.id}`}
            aria-selected={selected === index}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            {item.tab}
          </button>
        ))}
      </div>
      {approach.map((item, index) => (
        <div className="hp-shell" role="tabpanel" id={`panel-${item.id}`} aria-labelledby={`tab-${item.id}`} tabIndex={0} hidden={selected !== index} key={item.id}>
          <div className="hp-shell__head">
            <span className="hp-capsule-tag">{item.tab}</span>
            <h3 className="hp-heading">{item.title}</h3>
          </div>
          <div className="hp-shell__inset">
            <ul className="hp-tasks">
              {item.tasks.map((task) => (
                <li key={task.title}>
                  <span className="hp-tasks__dot" aria-hidden="true" />
                  <div><p className="hp-tasks__title">{task.title}</p><p>{task.text}</p></div>
                </li>
              ))}
            </ul>
            <figure className="hp-shell__art">
              <Image src={item.image.src} width={item.image.width} height={item.image.height} alt={item.image.alt} sizes="(max-width: 991px) calc(100vw - 72px), 620px" />
              <figcaption>{item.caption}</figcaption>
            </figure>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Horizontally scrolling row of cards with previous/next buttons. Children must be <li> elements. */
export function Rail({ label, className = "", controlsLabel = "cards", children }: { label: string; className?: string; controlsLabel?: string; children: ReactNode }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false, fits: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      setEdges({ start: track.scrollLeft <= 4, end: track.scrollLeft >= max - 4, fits: max <= 4 });
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function scrollByCard(direction: 1 | -1) {
    const track = trackRef.current;
    const card = track?.querySelector("li");
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 24;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: smooth ? "smooth" : "auto" });
  }

  return (
    <div className={`hp-rail ${className}`} data-fits={edges.fits}>
      <ul className="hp-rail__track" ref={trackRef} tabIndex={0} aria-label={label}>
        {children}
      </ul>
      <div className="hp-rail__controls">
        <button className="hp-rail__btn" type="button" aria-label={`Previous ${controlsLabel}`} disabled={edges.start} onClick={() => scrollByCard(-1)}><Icon name="arrow-left" /></button>
        <button className="hp-rail__btn" type="button" aria-label={`Next ${controlsLabel}`} disabled={edges.end} onClick={() => scrollByCard(1)}><Icon name="arrow" /></button>
      </div>
    </div>
  );
}

export function CollaborationRail() {
  return (
    <Rail label="How I work with collaborators">
      {collaboration.map((card) => (
        <li className="hp-note-card" key={card.who}>
          <p className="hp-note-card__quote">{card.quote}</p>
          <div className="hp-note-card__who">
            <span className="hp-note-card__avatar" aria-hidden="true"><Icon name={card.icon} /></span>
            <p><strong>{card.who}</strong><span>{card.tags}</span></p>
          </div>
        </li>
      ))}
    </Rail>
  );
}
