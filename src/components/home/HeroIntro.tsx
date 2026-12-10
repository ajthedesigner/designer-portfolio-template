"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Scroll intro for the home hero, scrubbed by scroll position while the hero is pinned.
 *
 *   0  – 1.2  hero copy lifts away; the portrait flies into the framed card
 *   1.2 – 2   a one-line bio arrives beside the card
 *   2  – 3.2  an orange scan line peels the portrait back to the work underneath
 *   3.4 – 5   the card tilts and opens into three layers: Untangle, Structure, Ship
 *   5  – 8   each layer steps forward in turn with its caption
 *   8  – 9   the layers close back into the shipped screen
 *   9  – 10  the numbers settle around it, then the pin releases into Selected work
 *
 * Runs only when motion is allowed. Every value that depends on layout is a function, so a resize or a font swap
 * re-measures it (invalidateOnRefresh).
 */
/** An element's untransformed position inside one of its positioned ancestors. */
function offsetWithin(element: HTMLElement, ancestor: HTMLElement) {
  let left = 0;
  let top = 0;
  let node: HTMLElement | null = element;
  while (node && node !== ancestor) {
    left += node.offsetLeft;
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { left, top };
}

export function HeroIntro() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const hero = document.querySelector<HTMLElement>(".hp-hero");
    const stage = hero?.querySelector<HTMLElement>(".hp-stage");
    const portrait = hero?.querySelector<HTMLElement>(".hp-hero__portrait");
    const card = stage?.querySelector<HTMLElement>(".hp-stage__card");
    if (!hero || !stage || !portrait || !card) return;

    const flyer = portrait.querySelector<HTMLElement>("img");
    if (!flyer) return;

    const root = document.documentElement;
    root.classList.add("has-intro");

    // The hero's load-in keyframes hold their last frame (fill: both), which would override the scroll
    // timeline's inline styles. Retire each one as soon as it has played.
    const retire = (element: HTMLElement) => { element.style.animation = "none"; };
    hero.querySelectorAll<HTMLElement>("[data-animate]").forEach((element) => {
      if (element.getAnimations().some((animation) => animation.playState === "running")) {
        element.addEventListener("animationend", () => retire(element), { once: true });
      } else retire(element);
    });

    const mm = gsap.matchMedia();
    mm.add({ wide: "(min-width: 768px)", narrow: "(max-width: 767px)" }, (context) => {
      const { wide } = context.conditions as { wide: boolean };
      const q = gsap.utils.selector(stage);
      const layers = q<HTMLElement>(".hp-stage__layer");
      const steps = q<HTMLElement>(".hp-stage__step");
      const readout = stage.querySelector<HTMLElement>(".hp-stage__readout b");
      const heroCopy = hero.querySelectorAll<HTMLElement>(".hp-hero__head, .hp-hero__summary, .hp-trust");

      const rig = stage.querySelector<HTMLElement>(".hp-stage__rig")!;
      // On wide screens the card starts right of centre to leave room for the bio, and centres when it opens.
      const shift = () => (wide ? stage.offsetWidth * 0.1 : 0);
      // Where the portrait has to travel to sit exactly on the card. Measured from layout offsets (never from
      // transformed boxes), so a refresh in the middle of the scene still measures the resting positions.
      const flight = () => {
        const from = offsetWithin(portrait, hero);
        const to = offsetWithin(card, hero);
        return { x: to.left + shift() - from.left, y: to.top - from.top, scale: card.offsetWidth / portrait.offsetWidth };
      };
      // How far apart the layers sit when the card opens: sideways on wide screens, stacked on phones.
      const spread = () => (wide ? card.offsetWidth * 0.7 : card.offsetHeight * 0.66);
      // Phones: lift the stack so the third layer clears the caption underneath.
      const lift = () => (wide ? 0 : -card.offsetHeight * 0.2);
      const fan = (index: number) => (index - 1) * spread();

      // The pin's scroll length, and how many pixels of scroll one unit of the timeline takes.
      const distance = () => window.innerHeight * (wide ? 5.5 : 4.5);
      const perUnit = () => distance() / tl.duration();
      // A load-in still playing when scrolling starts would hold its frame over the timeline's styles and then
      // snap when it ends; finish it on the first scroll instead.
      let loadInSettled = false;
      const settleLoadIn = () => {
        if (loadInSettled) return;
        loadInSettled = true;
        hero.querySelectorAll<HTMLElement>("[data-animate]").forEach((element) => {
          element.getAnimations().forEach((animation) => animation.finish());
          retire(element);
        });
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: hero,
          start: "bottom bottom",
          end: () => `+=${distance()}`,
          pin: true,
          // Lenis already smooths the wheel; a short scrub only rounds off touch scrolling. A long one stacks a
          // second lag on top, so the scene trails the hand and then lurches.
          scrub: 0.3,
          invalidateOnRefresh: true,
          onUpdate: (self) => { if (self.progress > 0) settleLoadIn(); },
        },
      });

      // 1. Hero copy lifts away; the portrait flies into the card while the frame draws in.
      tl.fromTo(rig, { x: () => shift() }, { x: () => shift(), duration: 0.01 }, 0)
        // Explicit start values: reading them from the page would catch the load-in animation at its first
        // (invisible) frame, and the copy would vanish once that animation is retired.
        // The copy keeps travelling at exactly the scroll's speed, so the first scroll reads as the page moving
        // on rather than locking in place; it fades while it goes.
        .fromTo(heroCopy, { y: 0 }, { y: () => -0.7 * perUnit(), duration: 0.7, immediateRender: false }, 0)
        .fromTo(heroCopy, { autoAlpha: 1 }, { autoAlpha: 0, stagger: 0.06, duration: 0.55, ease: "power1.in" }, 0)
        // The portrait flies above the stage, so the card's white fill forms behind it instead of washing over it;
        // at rest the portrait sits under the summary, as the hero layout wants.
        .set(portrait, { zIndex: 6 }, 0.02)
        // The portrait sets off on the first pixel of scroll (no ease-in) and settles onto the card.
        .fromTo(flyer, { x: 0, y: 0, scale: 1 }, {
          x: () => flight().x, y: () => flight().y, scale: () => flight().scale,
          transformOrigin: "0 0", duration: 1.2, ease: "sine.out", immediateRender: false,
        }, 0)
        .fromTo(card, { "--frame": 0 }, { "--frame": 1, duration: 0.6 }, 0.6)
        .fromTo(q(".hp-stage__tick"), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, stagger: 0.05, duration: 0.4, ease: "power3.out" }, 0.9)
        // The card's own copy of the portrait takes over where the hero's landed.
        .set([q(".hp-stage__face"), ...layers], { autoAlpha: 1 }, 1.2)
        .set(flyer, { autoAlpha: 0 }, 1.2)
        // 2. One line of bio.
        .fromTo(q(".hp-stage__bio"), { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: "power3.out" }, 1.2)
        // 3. The scan: a line runs down the card and peels the portrait back to the first layer.
        .fromTo(q(".hp-stage__scan"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 }, 2)
        .fromTo(q(".hp-stage__scan"), { yPercent: 0 }, { y: () => card.offsetHeight, duration: 1.2 }, 2)
        .fromTo(q(".hp-stage__face"), { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.2 }, 2)
        .fromTo(q(".hp-stage__readout"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 2)
        .to({ value: 0 }, {
          value: 100, duration: 1.2,
          onUpdate() { if (readout) readout.textContent = String(Math.round(this.targets()[0].value)); },
        }, 2)
        .to([q(".hp-stage__scan"), q(".hp-stage__readout")], { autoAlpha: 0, duration: 0.25 }, 3.2)
        .to(q(".hp-stage__bio"), { y: -24, autoAlpha: 0, duration: 0.4 }, 3.3)
        // 4. The card tilts and opens into three layers.
        .to(q(".hp-stage__tick"), { autoAlpha: 0, duration: 0.3 }, 3.4)
        .to(card, { "--frame": 0, duration: 0.4 }, 3.4)
        .to(rig, { x: 0, y: () => lift(), duration: 1.4, ease: "power2.inOut" }, 3.4)
        .to(card, { rotationY: wide ? -16 : 0, rotationX: wide ? 8 : 14, duration: 0.8, ease: "power2.inOut" }, 3.4)
        .to(layers, {
          x: (index) => (wide ? fan(index) : 0),
          y: (index) => (wide ? 0 : fan(index)),
          z: (index) => (1 - index) * 40,
          scale: wide ? 0.62 : 0.5,
          duration: 1.4, ease: "power3.inOut",
        }, 3.6)
        .to(card, { rotationY: 0, rotationX: 0, duration: 1, ease: "power2.inOut" }, 4.4)
        .fromTo(q(".hp-stage__tag"), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.4, ease: "power3.out" }, 4.6)
        .fromTo(q(".hp-stage__steps"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 4.8);

      // 5. Each layer steps forward with its caption.
      steps.forEach((step, index) => {
        const at = 5 + index;
        const others = layers.filter((_, other) => other !== index);
        tl.to(layers[index], { autoAlpha: 1, yPercent: wide ? -6 : 0, duration: 0.35, ease: "power3.out" }, at)
          .to(others, { autoAlpha: 0.32, yPercent: 0, duration: 0.35, ease: "power3.out" }, at)
          .fromTo(step, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power3.out" }, at);
        if (index < steps.length - 1) tl.to(step, { autoAlpha: 0, y: -14, duration: 0.3, ease: "power2.in" }, at + 0.75);
      });

      // 6. The layers close into the shipped screen; 7. the numbers settle around it.
      tl.to(q(".hp-stage__steps, .hp-stage__tag"), { autoAlpha: 0, duration: 0.3 }, 7.9)
        .to(rig, { y: 0, duration: 1, ease: "power3.inOut" }, 8)
        .to(layers, { x: 0, y: 0, z: 0, yPercent: 0, scale: 1, autoAlpha: (index) => (index === 2 ? 1 : 0), duration: 1, ease: "power3.inOut" }, 8)
        .to(card, { "--frame": 1, duration: 0.4 }, 8.6)
        .to(q(".hp-stage__tick"), { autoAlpha: 1, duration: 0.3 }, 8.7)
        .fromTo(q(".hp-stage__stat"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.5, ease: "power3.out" }, 9)
        .to({}, { duration: 0.6 });

      return () => {
        gsap.set([flyer, ...heroCopy], { clearProps: "transform,opacity,visibility" });
        gsap.set(portrait, { clearProps: "zIndex" });
      };
    });

    // Arriving with a hash (/#approach from another page), the browser scrolled there before the pin spacer
    // pushed every section down; jump to it again now that the page has its final length.
    const reanchor = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = id && id !== "top" ? document.getElementById(id) : null;
      target?.scrollIntoView({ behavior: "instant", block: "start" });
    };
    const settleAnchor = requestAnimationFrame(reanchor);

    // Images and the display font change the measurements the timeline depends on.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      cancelAnimationFrame(settleAnchor);
      window.removeEventListener("load", refresh);
      mm.revert();
      root.classList.remove("has-intro");
    };
  }, []);
  return null;
}
