// Authored line icons. One family, one stroke weight, no glyph or emoji stand-ins.
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function ArrowRight({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" {...base}>
      <path d="M2.5 8h11M9.5 4l4 4-4 4" />
    </svg>
  );
}

export function Menu({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" {...base}>
      <path d="M2 4.5h12M2 8h12M2 11.5h12" />
    </svg>
  );
}

export function Close({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" {...base}>
      <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
    </svg>
  );
}
