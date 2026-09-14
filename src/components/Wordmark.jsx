export default function Wordmark({ className = "h-7", tone = "ink" }) {
  const src = tone === "paper" ? "/logo-mark-light.webp" : "/logo-mark.webp";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img src={src} alt="" aria-hidden="true" className="h-full w-auto" />
      <span className="font-display text-[1.35em] font-extrabold leading-none tracking-[-0.045em]">
        RAEA
      </span>
    </span>
  );
}
