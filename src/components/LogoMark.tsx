/**
 * Placeholder brand mark: a ring and a dot. Replace it with your own mark (keep the viewBox proportions, or adjust
 * .hp-brand__mark in site.css). Drawn in currentColor so it takes the accent from its parent; size it with CSS width.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="-1 -1 102 93.6" aria-hidden="true" focusable="false">
      <circle cx="40" cy="46" r="32" fill="none" stroke="currentColor" strokeWidth="15" />
      <circle cx="88" cy="80" r="10" fill="currentColor" />
    </svg>
  );
}
