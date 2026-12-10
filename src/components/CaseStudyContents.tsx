"use client";

import { useEffect, useRef, useState } from "react";

export type CaseStudyAnchor = { id: string; title: string };

export function CaseStudyContents({ chapters }: { chapters: readonly CaseStudyAnchor[] }) {
  const nav = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(chapters[0]?.id);

  useEffect(() => {
    const sections = chapters.map(({ id }) => document.getElementById(id));
    let frame: number | null = null;

    function update() {
      frame = null;
      const contents = nav.current;
      if (!contents) return;
      const stickyTop = Number.parseFloat(getComputedStyle(contents).top) || 0;
      const readingLine = Math.min(stickyTop + contents.offsetHeight + 112, window.innerHeight - 16);
      const index = sections.findLastIndex((section) => section && section.getBoundingClientRect().top <= readingLine);
      setCurrent(chapters[Math.max(index, 0)]?.id);
    }

    function scheduleUpdate() {
      if (frame === null) frame = requestAnimationFrame(update);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [chapters]);

  useEffect(() => {
    const row = nav.current?.firstElementChild;
    const link = row?.querySelector('[aria-current="location"]');
    if (!row || !link || row.contains(document.activeElement)) return;
    const bounds = row.getBoundingClientRect();
    const active = link.getBoundingClientRect();
    if (active.left < bounds.left || active.right > bounds.right) {
      row.scrollBy({ left: active.left - bounds.left - (bounds.width - active.width) / 2, behavior: "instant" });
    }
  }, [current]);

  return (
    <nav ref={nav} className="case-contents" aria-label="Case study chapters">
      <div className="page-shell case-contents-inner">
        {chapters.map((chapter) => (
          <a href={`#${chapter.id}`} key={chapter.id} aria-current={chapter.id === current ? "location" : undefined}>{chapter.title}</a>
        ))}
      </div>
    </nav>
  );
}
