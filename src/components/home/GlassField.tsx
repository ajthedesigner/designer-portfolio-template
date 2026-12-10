"use client";

import { useRef } from "react";
import type { PointerEvent } from "react";

const TILES = Array.from({ length: 25 }, (_, index) => index);

/**
 * Art for the "Point of view" panel: a grid of frosted glass tiles over a loose green light.
 * The light is the mess; the grid is the structure laid over it. The light drifts on its own,
 * and with a mouse it leans toward the pointer (a small offset, eased in CSS).
 */
export function GlassField() {
  const ref = useRef<HTMLDivElement>(null);

  const lean = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    event.currentTarget.style.setProperty("--lean-x", `${(x * 24).toFixed(1)}%`);
    event.currentTarget.style.setProperty("--lean-y", `${(y * 24).toFixed(1)}%`);
  };
  const settle = () => {
    ref.current?.style.removeProperty("--lean-x");
    ref.current?.style.removeProperty("--lean-y");
  };

  return (
    <div ref={ref} className="hp-editorial__art hp-glass" aria-hidden="true" onPointerMove={lean} onPointerLeave={settle}>
      <div className="hp-glass__light"><span /></div>
      <div className="hp-glass__grid">
        {TILES.map((tile) => <i key={tile} />)}
      </div>
    </div>
  );
}
