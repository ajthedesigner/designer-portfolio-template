"use client";

import { useEffect } from "react";

/** Surfaces made of liquid glass. Keep in sync with the "Liquid glass" block in app/site.css. */
const GLASS_SURFACES = [
  ".hp-nav",
  ".hp-mobile-menu",
  ".hp-btn--glass",
  ".hp-tabs",
  ".hp-work-card:not(.hp-work-card--more) .hp-work-card__body",
  ".hp-glass__grid i",
  ".resume-contents-inner",
  ".case-contents-inner",
  // Light palette only.
  '[data-palette="fern"] .hp-work-card:not(.hp-work-card--more)',
  '[data-palette="fern"] .hp-editorial',
  '[data-palette="fern"] .hp-capsules__pill:not(.hp-capsules__pill--neon)',
  '[data-palette="fern"] .hp-capsules__sym:not(.hp-capsules__sym--ink)',
  '[data-palette="fern"] .hp-note-card',
  '[data-palette="fern"] .hp-btn--outline',
  '[data-palette="fern"] .hp-panel',
  '[data-palette="fern"] .hp-timeline',
  '[data-palette="fern"] .hp-role',
].join(", ");

const SVG_NS = "http://www.w3.org/2000/svg";

/** Signed distance from (x, y) to a rounded rectangle centred at the origin; negative inside. Radii: tl, tr, br, bl. */
function roundedBoxDistance(x: number, y: number, halfW: number, halfH: number, [tl, tr, br, bl]: number[]) {
  const r = x > 0 ? (y > 0 ? br : tr) : (y > 0 ? bl : tl);
  const qx = Math.abs(x) - halfW + r;
  const qy = Math.abs(y) - halfH + r;
  return Math.min(Math.max(qx, qy), 0) + Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) - r;
}

/**
 * The lens: a displacement map drawn for one surface's size and corner radii. Inside a bezel along the rim, the glass
 * curves down like a convex lens; each pixel there bends outward along the rim's normal, more strongly the closer it
 * is to the edge, so the rim gathers and squeezes what lies just beyond it. The middle stays flat and undistorted.
 * Red holds the horizontal bend and green the vertical one, centred on mid-grey (no bend).
 */
function lensMap(w: number, h: number, radii: number[], bezel: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const context = canvas.getContext("2d");
  if (!context) return "";
  const image = context.createImageData(w, h);
  const halfW = w / 2;
  const halfH = h / 2;
  const corners = radii.map((r) => Math.min(r, halfW, halfH));
  const distance = (x: number, y: number) => roundedBoxDistance(x - halfW, y - halfH, halfW, halfH, corners);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      const inside = -distance(px, py);
      let bendX = 0;
      let bendY = 0;
      if (inside > 0 && inside < bezel) {
        // Outward normal from the distance field's gradient.
        const nx = distance(px + 0.5, py) - distance(px - 0.5, py);
        const ny = distance(px, py + 0.5) - distance(px, py - 0.5);
        const length = Math.hypot(nx, ny) || 1;
        // Slope of a squircle-shaped bezel: steep at the very edge, flat where it meets the middle.
        const t = 1 - inside / bezel;
        const slope = t * t * (1.6 - 0.6 * t);
        bendX = (nx / length) * slope;
        bendY = (ny / length) * slope;
      }
      const i = (y * w + x) * 4;
      image.data[i] = Math.round(128 + 127 * bendX);
      image.data[i + 1] = Math.round(128 + 127 * bendY);
      image.data[i + 2] = 128;
      image.data[i + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

/** Keeps one colour channel of an image. */
const channel = (r: number, g: number, b: number) =>
  `${r} 0 0 0 0  0 ${g} 0 0 0  0 0 ${b} 0 0  0 0 0 1 0`;

/**
 * The filter for one surface: the lens map, then the backdrop displaced through it once per colour channel at
 * slightly different strengths (red bends most, blue least), recombined. That split is the thin colour fringe real
 * glass shows at its rim. Small surfaces skip the fringe.
 */
function lensFilter(w: number, h: number, radii: number[]) {
  const bezel = Math.max(6, Math.min(Math.min(w, h) * 0.32, 26));
  const strength = bezel * 1.5;
  const map = `<feImage href="${lensMap(w, h, radii, bezel)}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="map"/>`;
  const bend = (scale: number, result: string) =>
    `<feDisplacementMap in="SourceGraphic" in2="map" scale="${scale.toFixed(1)}" xChannelSelector="R" yChannelSelector="G" result="${result}"/>`;
  if (Math.min(w, h) < 80) return map + bend(strength * 2, "out");
  const fringe = 0.12;
  return map
    + bend(strength * 2 * (1 + fringe), "dr") + `<feColorMatrix in="dr" type="matrix" values="${channel(1, 0, 0)}" result="r"/>`
    + bend(strength * 2, "dg") + `<feColorMatrix in="dg" type="matrix" values="${channel(0, 1, 0)}" result="g"/>`
    + bend(strength * 2 * (1 - fringe), "db") + `<feColorMatrix in="db" type="matrix" values="${channel(0, 0, 1)}" result="b"/>`
    + `<feComposite in="r" in2="g" operator="arithmetic" k2="1" k3="1" result="rg"/>`
    + `<feComposite in="rg" in2="b" operator="arithmetic" k2="1" k3="1"/>`;
}

/**
 * Edge refraction for the liquid glass surfaces. Each surface gets an SVG filter sized to it (surfaces of the same
 * size and shape share one), referenced from CSS through --lg-refract. Only Chromium renders SVG filters inside
 * backdrop-filter, and the effect costs a filter pass per surface, so it runs only in Chromium with a mouse and
 * never when the reader asked for reduced transparency. Everywhere else the CSS material stays frosted glass.
 */
export function LiquidGlass() {
  useEffect(() => {
    const chromium = "userAgentData" in navigator;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-transparency: reduce)").matches;
    if (!chromium || !fine || reduced) return;

    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("aria-hidden", "true");
    // 1×1, not 0×0: Chromium drops filters from an empty SVG when they are used in backdrop-filter.
    svg.setAttribute("width", "1");
    svg.setAttribute("height", "1");
    svg.style.cssText = "position:fixed;left:-10px;top:-10px;opacity:0;pointer-events:none";
    const defs = document.createElementNS(SVG_NS, "defs");
    svg.append(defs);
    document.body.append(svg);

    const filters = new Map<string, { id: string; uses: number; node: SVGFilterElement }>();
    const keyOf = new WeakMap<Element, string>();
    let next = 0;

    const release = (key: string | undefined) => {
      const entry = key ? filters.get(key) : undefined;
      if (!entry || --entry.uses > 0) return;
      entry.node.remove();
      filters.delete(key!);
    };

    const fit = (element: HTMLElement) => {
      const w = Math.round(element.offsetWidth);
      const h = Math.round(element.offsetHeight);
      const style = getComputedStyle(element);
      const radii = [style.borderTopLeftRadius, style.borderTopRightRadius, style.borderBottomRightRadius, style.borderBottomLeftRadius]
        .map((value) => (value.endsWith("%") ? (parseFloat(value) / 100) * Math.min(w, h) : parseFloat(value) || 0));
      const previous = keyOf.get(element);
      if (w < 8 || h < 8) {
        release(previous);
        keyOf.delete(element);
        element.style.removeProperty("--lg-refract");
        return;
      }
      const key = `${w}x${h}:${radii.map(Math.round).join(",")}`;
      if (key === previous) return;

      let entry = filters.get(key);
      if (!entry) {
        const node = document.createElementNS(SVG_NS, "filter");
        const id = `lg-${next++}`;
        node.id = id;
        node.setAttribute("color-interpolation-filters", "sRGB");
        node.innerHTML = lensFilter(w, h, radii);
        defs.append(node);
        entry = { id, uses: 0, node };
        filters.set(key, entry);
      }
      entry.uses++;
      release(previous);
      keyOf.set(element, key);
      element.style.setProperty("--lg-refract", `url(#${entry.id})`);
    };

    const sizes = new ResizeObserver((entries) => entries.forEach((entry) => fit(entry.target as HTMLElement)));
    const watched = new Set<HTMLElement>();
    const scan = () => {
      document.querySelectorAll<HTMLElement>(GLASS_SURFACES).forEach((element) => {
        if (watched.has(element)) return;
        watched.add(element);
        sizes.observe(element);
      });
      watched.forEach((element) => {
        if (element.isConnected) return;
        sizes.unobserve(element);
        release(keyOf.get(element));
        watched.delete(element);
      });
    };
    scan();

    // Client navigations and panels that mount later bring new surfaces.
    let pending = 0;
    const changes = new MutationObserver(() => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(scan);
    });
    changes.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(pending);
      changes.disconnect();
      sizes.disconnect();
      watched.forEach((element) => element.style.removeProperty("--lg-refract"));
      svg.remove();
    };
  }, []);
  return null;
}
