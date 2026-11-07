import Image from "next/image";
/* Static imports: if either file is missing from public/, `next build` fails
   instead of the header silently serving a 404. */
import logoMark from "../../public/logo-mark.webp";
import logoMarkLight from "../../public/logo-mark-light.webp";

export default function Wordmark({ className = "h-7", tone = "ink" }) {
  const src = tone === "paper" ? logoMarkLight : logoMark;
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* The visible "RAEA" text beside the mark carries the name, so the mark
          itself is decorative; alt="RAEA" would make screen readers say it twice. */}
      <Image src={src} alt="" aria-hidden="true" priority className="h-full w-auto" />
      <span className="font-display text-[1.35em] font-extrabold leading-none tracking-[-0.045em]">
        RAEA
      </span>
    </span>
  );
}
