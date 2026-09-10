// Cambered airfoil section with chord line. Drawn once, used everywhere.
export default function Wordmark({ className = "h-7" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 48 18"
        className="h-full w-auto"
        role="img"
        aria-label="RAEA"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      >
        {/* Upper and lower surface meeting at the trailing edge. */}
        <path d="M4 11.5C9 5.5 17 2.5 27 2.5c8 0 14 1.6 17 3.4" />
        <path d="M44 5.9c-3 2.6-9.5 5.3-19 6.2-8 .8-15 .3-21-.6" />
        {/* Chord line and leading-edge tick. */}
        <path d="M4.5 11.3 44 6" strokeDasharray="2 2.6" opacity="0.5" />
        <path d="M4 8.5v6" opacity="0.4" />
      </svg>
      <span className="font-display text-[1.35em] font-extrabold leading-none tracking-[-0.045em]">
        RAEA
      </span>
    </span>
  );
}
