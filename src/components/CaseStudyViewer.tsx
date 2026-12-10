"use client";

import Image from "next/image";
import { useId, useState } from "react";

type View = {
  label: string;
  image: { src: string; width: number; height: number };
  alt: string;
  detail?: string;
};

export function CaseStudyViewer({ label, views, initial = 0, format = "wide" }: {
  label: string;
  views: readonly View[];
  initial?: number;
  format?: "wide" | "phone";
}) {
  const [active, setActive] = useState(initial);
  const id = useId();
  const view = views[active];

  return (
    <div className={`case-viewer case-viewer--${format}`} role="group" aria-label={label}>
      <div className="case-viewer-controls" role="group" aria-label={`Choose a view for ${label}`}>
        {views.map(({ label: name }, index) => (
          <button key={name} className="case-choice" type="button" aria-pressed={index === active} aria-controls={id} onClick={() => setActive(index)}>{name}</button>
        ))}
      </div>
      <div id={id} className="case-viewer-frames">
        <div key={view.label} className="case-viewer-frame">
          {view.detail && <p className="case-viewer-detail">{view.detail}</p>}
          <Image {...view.image} alt={view.alt} unoptimized />
        </div>
      </div>
      <span className="sr-only" role="status">{view.label}{view.detail && `. ${view.detail}`}</span>
    </div>
  );
}
