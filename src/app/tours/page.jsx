import { PageHead, Section, SpecTable, Action, Note } from "@/components/Sheet";
import Plate from "@/components/Plate";

export const metadata = {
  title: "Tours",
  description:
    "RAEA members tour NASA's Jet Propulsion Laboratory and VAST Space in Long Beach to see where aerospace engineering actually happens.",
};

const tours = [
  {
    ref: "T-01",
    name: "NASA Jet Propulsion Laboratory",
    place: "Pasadena, California",
    cadence: "Annual",
    status: "Recurring",
    lede: "RAEA has organized annual opportunities for members to visit JPL, the NASA centre behind robotic solar system exploration.",
    photos: [
      { src: "/photos/jpl-letters.avif", caption: "Members at the JPL letters · 11 Nov 2025" },
      { src: "/photos/jpl-cleanroom.avif", caption: "Spacecraft Assembly Facility" },
      { src: "/photos/jpl-control.avif", caption: "Charles Elachi Mission Control Center" },
    ],
    covered: [
      "Aerospace engineering",
      "Space exploration",
      "Robotics",
      "Planetary science",
      "Mission engineering",
      "Aerospace careers",
    ],
  },
  {
    ref: "T-02",
    name: "VAST Space",
    place: "Long Beach, California",
    cadence: "One-off visit",
    status: "Completed",
    lede: "RAEA members toured VAST Space's facility and saw how a commercial space station moves from design into manufacturing.",
    photos: [{ src: "/photos/vast-haven1.avif", caption: "Members with the Haven-1 module at VAST Space, Long Beach" }],
    covered: [
      "Haven-1 space station development",
      "Commercial spaceflight",
      "Spacecraft development",
      "Aerospace manufacturing",
      "Spacecraft hardware",
      "Human spaceflight",
      "Engineering careers in commercial space",
    ],
  },
];

export default function ToursPage() {
  return (
    <>
      <PageHead
        sheet="A-08 / Tours"
        title="Aerospace beyond the classroom"
        lede="See where engineering happens. Two sites so far — one NASA centre and one commercial spaceflight company."
        cells={[
          { k: "Sites", v: "02" },
          { k: "Annual", v: "JPL" },
          { k: "Industry", v: "VAST Space" },
          { k: "Rev", v: "2026-A" },
        ]}
      />

      <Section label="Site log" title="Where RAEA has been." tone="sheet">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Sites RAEA has toured</caption>
          <thead>
            <tr className="border-y border-ink-300">
              <th scope="col" className="notation py-2.5 pr-6 font-normal text-ink-500">Ref</th>
              <th scope="col" className="notation py-2.5 pr-6 font-normal text-ink-500">Site</th>
              <th scope="col" className="notation py-2.5 pr-6 font-normal text-ink-500">Location</th>
              <th scope="col" className="notation py-2.5 font-normal text-ink-500">Cadence</th>
            </tr>
          </thead>
          <tbody>
            {tours.map((t) => (
              <tr key={t.ref} className="border-b border-ink-200 align-baseline">
                <td className="notation py-3 pr-6 text-ink-500">{t.ref}</td>
                <td className="py-3 pr-6 font-display text-lg font-bold tracking-tightest text-ink-950">
                  <a href={`#${t.ref}`} className="link-draft decoration-ink-300">
                    {t.name}
                  </a>
                </td>
                <td className="py-3 pr-6 text-ink-700">{t.place}</td>
                <td className="notation py-3 text-ink-500">{t.cadence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section label="Records" title="Both visits, in full." tone="paper">
        <div className="grid gap-8 lg:grid-cols-2">
          {tours.map((t) => (
            <article key={t.ref} id={t.ref} className="border border-ink-300 bg-paper p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-4 border-b border-ink-200 pb-2.5">
                <span className="notation text-ink-500">{t.ref}</span>
                <span className="notation text-ink-500">{t.status}</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tightest text-ink-950">
                {t.name}
              </h3>
              <p className="notation-lc mt-1 text-ink-500">
                {t.place} · {t.cadence}
              </p>
              <p className="mt-4 leading-relaxed text-ink-700 pretty">{t.lede}</p>

              <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {t.photos.map((ph) => (
                  <li key={ph.caption}>
                    <Plate src={ph.src} caption={ph.caption} alt={`${t.name}. ${ph.caption}`} />
                  </li>
                ))}
              </ul>

              <p className="notation mt-6 text-ink-500">Covered</p>
              <ul className="mt-2 border-t border-ink-200">
                {t.covered.map((c) => (
                  <li key={c} className="border-b border-ink-200 py-2 text-ink-800">
                    {c}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section label="Access" title="How a visit gets arranged." tone="sheet">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <p className="max-w-measure leading-relaxed text-ink-700 pretty">
              Tours are organized by RAEA leadership and open to members. Universities, companies,
              and research facilities interested in hosting a group of high school engineering
              students can reach RAEA directly — facility tours are one of the collaborations RAEA
              actively seeks.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Action href="/partnerships#partner">Host a RAEA visit</Action>
              <Action href="/gallery" variant="outline">
                Photos
              </Action>
            </div>
          </div>
          <div>
            <SpecTable
              dense
              rows={[
                { k: "Who attends", v: "RAEA members, accompanied by leadership" },
                { k: "Site types", v: "NASA centres, aerospace companies, university labs" },
                { k: "Next site", v: "[INSERT]" },
              ]}
            />
            <div className="mt-6">
              <Note label="Adding a site">
                New tours are added to this log once the visit is confirmed. Nothing is listed here
                before it happens.
              </Note>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
