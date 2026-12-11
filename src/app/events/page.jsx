import { PageHead, Section, Action, Note } from "@/components/Sheet";
import events from "@/data/events.json";

export const metadata = {
  title: "Events",
  description:
    "Upcoming RAEA events and the archive of workshops, projects, competitions, tours, and outreach already run.",
};

export default function EventsPage() {
  return (
    <>
      <PageHead
        sheet="A-04 / Events"
        title="Log of events"
        lede="What is coming up, and everything RAEA has already run."
        cells={[
          { k: "Upcoming", v: events.upcoming.length ? String(events.upcoming.length) : "—" },
          { k: "Archived", v: String(events.past.length) },
          { k: "Chapter", v: "Irvine HS" },
          { k: "Rev", v: "2026-A" },
        ]}
      />

      <Section label="Upcoming" title="Nothing scheduled yet." tone="sheet">
        {events.upcoming.length === 0 ? (
          <Note label="Schedule status">
            Upcoming events are posted here as soon as dates, locations, and registration are
            confirmed. <span className="notation text-ink-500">[INSERT]</span> the next event in{" "}
            <code className="font-mono text-sm text-ink-800">src/data/events.json</code> and it will
            appear automatically.
          </Note>
        ) : (
          <ul className="border-t border-ink-200">
            {events.upcoming.map((e) => (
              <li key={e.name} className="grid gap-4 border-b border-ink-200 py-5 sm:grid-cols-[12rem_1fr]">
                <div>
                  <p className="notation text-ink-500 tnum">{e.date}</p>
                  <p className="notation mt-1 text-ink-500">{e.time}</p>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tightest text-ink-950">{e.name}</h3>
                  <p className="mt-2 max-w-measure text-ink-700 pretty">{e.description}</p>
                  <p className="notation-lc mt-2 text-ink-500">{e.location}</p>
                  {e.registration && (
                    <div className="mt-4">
                      <Action href={e.registration} variant="outline">
                        Register
                      </Action>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section label="Archive" title="What RAEA has run." tone="paper">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Archive of past RAEA events</caption>
          <thead>
            <tr className="border-y border-ink-300">
              <th scope="col" className="notation py-2.5 pr-6 font-normal text-ink-500">Type</th>
              <th scope="col" className="notation py-2.5 pr-6 font-normal text-ink-500">Event</th>
              <th scope="col" className="notation hidden py-2.5 font-normal text-ink-500 lg:table-cell">Detail</th>
            </tr>
          </thead>
          <tbody>
            {events.past.map((e) => (
              <tr key={e.name} className="border-b border-ink-200 align-baseline">
                <td className="notation py-4 pr-6 text-ink-500">{e.category}</td>
                <td className="py-4 pr-6">
                  <span className="font-display text-lg font-bold tracking-tightest text-ink-950">
                    {e.name}
                  </span>
                  <span className="notation ml-3 text-ink-500">{e.cadence}</span>
                  <span className="notation-lc mt-1 block text-ink-500">{e.location}</span>
                  <span className="mt-2 block max-w-measure text-ink-700 lg:hidden">{e.description}</span>
                </td>
                <td className="hidden max-w-measure py-4 text-ink-700 lg:table-cell pretty">
                  {e.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-8 flex flex-wrap gap-3">
          <Action href="/tours" variant="outline">
            Tours
          </Action>
          <Action href="/gallery" variant="outline">
            Gallery
          </Action>
        </div>
      </Section>
    </>
  );
}
