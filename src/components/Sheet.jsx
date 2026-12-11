import Link from "next/link";
import { ArrowRight } from "@/components/Icon";

/* ---- Container ---------------------------------------------------------- */

export function Bleed({ children, className = "" }) {
  return <div className={`mx-auto max-w-[78rem] px-5 sm:px-8 ${className}`}>{children}</div>;
}

/* ---- Title block --------------------------------------------------------
   The bordered cell grid at the corner of a drawing sheet: what this is,
   which sheet, what revision. Used as the page's identifying header.        */

export function TitleBlock({ cells, className = "" }) {
  return (
    <dl
      className={`grid grid-cols-2 border border-ink-300 sm:grid-cols-4 ${className}`}
    >
      {cells.map((cell, i) => (
        <div
          key={cell.k}
          className={`px-3 py-2 ${i > 0 ? "border-l border-ink-200" : ""} ${
            i >= 2 ? "border-t border-ink-200 sm:border-t-0" : ""
          } ${i === 2 ? "border-l-0 sm:border-l" : ""}`}
        >
          <dt className="notation text-ink-500">{cell.k}</dt>
          <dd className="mt-1 text-sm font-medium text-ink-900 tnum">{cell.v}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ---- Page header --------------------------------------------------------- */

export function PageHead({ sheet, title, lede, cells }) {
  return (
    <header className="border-b border-ink-200 bg-paper">
      <Bleed className="py-10 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <div className="flex items-baseline justify-end border-b border-ink-300 pb-2.5">
              <span className="notation text-ink-500">{sheet}</span>
            </div>
            <h1 className="mt-4 max-w-[18ch] font-display text-[2.5rem] font-extrabold leading-[0.95] tracking-tightest text-ink-950 balance sm:text-5xl">
              {title}
            </h1>
            {lede && (
              <p className="mt-3 max-w-measure leading-relaxed text-ink-700 pretty">
                {lede}
              </p>
            )}
          </div>
          {cells && <TitleBlock cells={cells} className="bg-paper" />}
        </div>
      </Bleed>
    </header>
  );
}

/* ---- Section ------------------------------------------------------------- */

export function Section({ id, label, title, lede, children, tone = "paper", className = "" }) {
  const tones = {
    paper: "bg-paper-100 text-ink-900 border-ink-200",
    sheet: "bg-paper text-ink-900 border-ink-200",
    ink: "bg-ink-900 text-ink-100 border-ink-800",
  };
  return (
    <section id={id} className={`border-b ${tones[tone]} ${className}`}>
      <Bleed className="py-10 sm:py-14">
        {(label || title || lede) && (
          <div className="mb-7">
            {label && (
              <div
                className={`flex items-baseline justify-end border-b pb-2.5 ${
                  tone === "ink" ? "border-ink-700" : "border-ink-300"
                }`}
              >
                <span className={`notation ${tone === "ink" ? "text-ink-300" : "text-ink-500"}`}>
                  {label}
                </span>
              </div>
            )}
            {title && (
              <h2
                className={`mt-4 max-w-[24ch] font-display text-2xl font-extrabold leading-[1.05] tracking-tightest balance sm:text-[2rem] ${
                  tone === "ink" ? "text-paper" : "text-ink-950"
                }`}
              >
                {title}
              </h2>
            )}
            {lede && (
              <p
                className={`mt-3 max-w-measure leading-relaxed pretty ${
                  tone === "ink" ? "text-ink-200" : "text-ink-700"
                }`}
              >
                {lede}
              </p>
            )}
          </div>
        )}
        {children}
      </Bleed>
    </section>
  );
}

/* ---- Specification table ------------------------------------------------- */

export function SpecTable({ rows, dense = false, tone = "light" }) {
  const dark = tone === "dark";
  return (
    <dl className={`border-t ${dark ? "border-ink-700" : "border-ink-200"}`}>
      {rows.map((row) => (
        <div
          key={row.k}
          className={`grid gap-x-6 gap-y-1 border-b sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)] ${
            dark ? "border-ink-800" : "border-ink-200"
          } ${dense ? "py-2" : "py-3"}`}
        >
          <dt className={`notation pt-1 ${dark ? "text-ink-300" : "text-ink-500"}`}>{row.k}</dt>
          <dd className={`${dark ? "text-ink-100" : "text-ink-800"} tnum pretty`}>{row.v}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ---- Index rows ---------------------------------------------------------
   A sheet index: numbered rows with rules. Replaces the reflexive card grid. */

export function IndexRows({ items, tone = "light" }) {
  const dark = tone === "dark";
  return (
    <ol className={`border-t ${dark ? "border-ink-700" : "border-ink-200"}`}>
      {items.map((item, i) => (
        <li
          key={item.title}
          className={`grid gap-x-8 gap-y-1.5 border-b py-4 sm:grid-cols-[minmax(0,4.5rem)_minmax(0,14rem)_minmax(0,1fr)] ${
            dark ? "border-ink-800" : "border-ink-200"
          }`}
        >
          <span className={`notation pt-1.5 ${dark ? "text-ink-300" : "text-ink-500"}`}>
            {item.ref || String(i + 1).padStart(2, "0")}
          </span>
          <h3
            className={`font-display text-lg font-bold leading-snug tracking-tightest ${
              dark ? "text-paper" : "text-ink-950"
            }`}
          >
            {item.title}
          </h3>
          <p className={`max-w-measure leading-relaxed pretty ${dark ? "text-ink-200" : "text-ink-700"}`}>
            {item.body}
          </p>
        </li>
      ))}
    </ol>
  );
}

/* ---- Buttons ------------------------------------------------------------- */

export function Action({ href, children, variant = "solid", className = "" }) {
  const styles = {
    solid:
      "bg-ink-900 text-paper hover:bg-signal-deep border border-ink-900 hover:border-signal-deep",
    outline:
      "border border-ink-300 text-ink-900 hover:border-ink-900 hover:bg-paper",
    invert:
      "bg-paper text-ink-950 hover:bg-signal hover:text-paper border border-paper hover:border-signal",
    ghost:
      "border border-ink-400 text-paper hover:border-paper",
  };
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2.5 px-4 py-2.5 transition-colors duration-200 ease-draft ${styles[variant]} ${className}`}
    >
      <span className="notation">{children}</span>
      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-draft group-hover:translate-x-1" />
    </Link>
  );
}

/* ---- Note ---------------------------------------------------------------
   A drawing note: hairline box, notation label, no side stripe.             */

export function Note({ label = "Note", children, tone = "light" }) {
  const dark = tone === "dark";
  return (
    <div className={`border p-4 ${dark ? "border-ink-700 bg-ink-800" : "border-ink-200 bg-paper"}`}>
      <p className={`notation ${dark ? "text-ink-300" : "text-ink-500"}`}>{label}</p>
      <div className={`mt-2 max-w-measure leading-relaxed pretty ${dark ? "text-ink-200" : "text-ink-700"}`}>
        {children}
      </div>
    </div>
  );
}

/* ---- Process chain ------------------------------------------------------
   An ordered sequence where the order is the information.                   */

export function ProcessChain({ steps, tone = "light" }) {
  const dark = tone === "dark";
  return (
    <ol className="flex flex-wrap items-stretch">
      {steps.map((step, i) => (
        <li
          key={step}
          className={`flex items-center gap-2.5 border-b py-2.5 pr-5 ${
            dark ? "border-ink-700" : "border-ink-200"
          }`}
        >
          <span className={`notation ${dark ? "text-ink-300" : "text-ink-500"}`}>
            {String(i + 1).padStart(2, "0")}
          </span>
          <span
            className={`font-display text-lg font-bold tracking-tightest ${
              dark ? "text-paper" : "text-ink-950"
            }`}
          >
            {step}
          </span>
          {i < steps.length - 1 && (
            <span aria-hidden="true" className={`ml-3 h-px w-8 ${dark ? "bg-ink-600" : "bg-ink-300"}`} />
          )}
        </li>
      ))}
    </ol>
  );
}
