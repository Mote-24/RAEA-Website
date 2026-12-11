import { PageHead, Section, Note } from "@/components/Sheet";
import Plate from "@/components/Plate";
import gallery from "@/data/gallery.json";

export const metadata = {
  title: "Gallery",
  description: "Photographs from RAEA projects, workshops, tours, outreach, and club life.",
};

export default function GalleryPage() {
  const filed = gallery.reduce((n, c) => n + c.plates.filter((p) => p.src).length, 0);
  const pending = gallery.reduce((n, c) => n + c.plates.filter((p) => !p.src).length, 0);

  return (
    <>
      <PageHead
        sheet="A-09 / Gallery"
        title="Plates"
        lede="Photographs from the work, filed by category. Every plate carries its caption, event, date, and location."
        cells={[
          { k: "Categories", v: String(gallery.length) },
          { k: "Filed", v: String(filed) },
          { k: "Pending", v: String(pending) },
          { k: "Rev", v: "2026-A" },
        ]}
      />

      <Section label="Photography" title="Filed by category." tone="sheet">
        <div className="mb-10 max-w-measure">
          <Note label="Still to file">
            {pending} plates are still open — the VAST Space tour, TARC 2027 airframe components, and
            a chapter meeting. Drop the files into{" "}
            <code className="font-mono text-sm text-ink-800">/public/photos</code> and set{" "}
            <code className="font-mono text-sm text-ink-800">src</code> in{" "}
            <code className="font-mono text-sm text-ink-800">src/data/gallery.json</code>. Every
            photograph here is RAEA&rsquo;s own — no stock imagery.
          </Note>
        </div>

        <div className="space-y-10">
          {gallery.map((cat, i) => (
            <section key={cat.category}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-ink-300 pb-2">
                <h2 className="font-display text-lg font-extrabold tracking-tightest text-ink-950">
                  {cat.category}
                </h2>
                <p className="notation-lc text-ink-500">
                  {cat.blurb}
                  <span className="notation ml-4 text-ink-500">
                    PL-{String(i + 1).padStart(2, "0")}
                  </span>
                </p>
              </div>

              <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {cat.plates.map((plate) => (
                  <li key={plate.caption}>
                    <Plate
                      src={plate.src}
                      alt={plate.caption}
                      caption={
                        <>
                          <span className="block font-sans text-sm leading-snug text-ink-900 pretty">
                            {plate.caption}
                          </span>
                          <span className="mt-2 block">
                            {plate.event} · {plate.date} · {plate.location}
                          </span>
                        </>
                      }
                    />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
