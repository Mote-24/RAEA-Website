import { Bleed, Action } from "@/components/Sheet";

export default function NotFound() {
  return (
    <section className="border-b border-ink-200 bg-paper">
      <Bleed className="py-24 sm:py-32">
        <div className="flex items-baseline justify-end border-b border-ink-300 pb-2.5">
          <span className="notation text-ink-500">Sheet not found</span>
        </div>
        <h1 className="mt-4 max-w-[18ch] font-display text-[2.5rem] font-extrabold leading-[0.95] tracking-tightest text-ink-950 balance sm:text-5xl">
          This sheet is not in the index.
        </h1>
        <p className="mt-3 max-w-measure leading-relaxed text-ink-700 pretty">
          The page you asked for does not exist. The sheet index in the header lists everything that
          does.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Action href="/">Back to home</Action>
          <Action href="/contact" variant="outline">
            Report a broken link
          </Action>
        </div>
      </Bleed>
    </section>
  );
}
