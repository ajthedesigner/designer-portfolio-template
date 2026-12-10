"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import type { ComponentPropsWithRef, MouseEvent } from "react";

/**
 * Page transitions between routes, using the browser's View Transitions API directly.
 *
 * A TransitionLink starts a view transition tagged "nav-forward" or "nav-back", pushes the route
 * inside it, and the transition finishes once RouteTransitionSettler sees the new path rendered.
 * site.css turns the tags into a short directional slide; the header is anchored and never moves.
 * Browsers without typed view transitions, modified clicks (new tab, etc.) and same-page hash links
 * fall through to a normal Next.js navigation.
 */

type Direction = "forward" | "back";

let settle: (() => void) | null = null;

/** Mount once, in the root layout. */
export function RouteTransitionSettler() {
  const pathname = usePathname();
  useEffect(() => {
    if (!settle) return;
    const done = settle;
    settle = null;
    // Wait two frames so Next.js has applied its scroll position before the new snapshot is taken.
    requestAnimationFrame(() => requestAnimationFrame(done));
  }, [pathname]);
  return null;
}

function canTransition() {
  return "startViewTransition" in document && typeof ViewTransition !== "undefined" && "types" in ViewTransition.prototype;
}

type TransitionLinkProps = Omit<ComponentPropsWithRef<typeof Link>, "href"> & { href: string; direction: Direction };

export function TransitionLink({ direction, href, onClick, ...props }: TransitionLinkProps) {
  const router = useRouter();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!canTransition() || new URL(href, window.location.href).pathname === window.location.pathname) return;
    event.preventDefault();
    document.startViewTransition({
      update: () => new Promise<void>((resolve) => {
        const fallback = window.setTimeout(resolve, 2500);
        settle = () => { window.clearTimeout(fallback); resolve(); };
        router.push(href);
      }),
      types: [`nav-${direction}`],
    });
  }

  return <Link href={href} onClick={handleClick} {...props} />;
}
