import { PageHead, Section, Action, Note } from "@/components/Sheet";
import Plate from "@/components/Plate";
import team from "@/data/team.json";

export const metadata = {
  title: "Leadership",
  description: "RAEA is student-led. Meet the board and the roles open across the organization.",
};

export default function LeadershipPage() {
  const confirmed = team.filter((m) => m.confirmed);
  const open = team.filter((m) => !m.confirmed);

  return (
    <>
      <PageHead
        sheet="A-07 / Leadership"
        title="Meet the team"
        lede="RAEA is student-led. Members lead projects, teach workshops, organize events, conduct outreach, and shape the organization's future."
        cells={[
          { k: "Board", v: String(confirmed.length) },
          { k: "Term", v: "2026–27" },
          { k: "Chapter", v: "Irvine HS" },
          { k: "Rev", v: "2026-A" },
        ]}
      />

      <Section label="Board" title="Current leadership." tone="sheet">
        <ul className="border-t border-ink-300">
          {confirmed.map((m) => (
            <li
              key={m.name}
              className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-6 gap-y-3 border-b border-ink-200 py-6 sm:grid-cols-[8rem_minmax(0,1fr)] lg:grid-cols-[9rem_minmax(0,16rem)_minmax(0,1fr)] lg:gap-x-10"
            >
              <Plate
                src={m.photo}
                alt={`${m.name}, ${m.role}`}
                ratio="aspect-[4/5]"
                className="row-span-2 self-start !p-1.5 lg:row-span-1"
              />
              <div className="self-center lg:self-start">
                <p className="notation text-ink-500">{m.role}</p>
                <h3 className="mt-1.5 font-display text-xl font-extrabold tracking-tightest text-ink-950">
                  {m.name}
                </h3>
              </div>
              <p className="col-start-2 max-w-measure leading-relaxed text-ink-700 pretty lg:col-start-3">{m.bio}</p>
            </li>
          ))}
        </ul>
      </Section>

      {open.length > 0 && (
      <Section
        label="Open positions"
        title="Roles being filled."
        lede="These positions exist in the organization's structure. Names are published once confirmed."
        tone="paper"
      >
        <ul className="grid gap-x-10 border-t border-ink-300 sm:grid-cols-2">
          {open.map((m) => (
            <li key={m.role} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-ink-200 py-3">
              <span className="font-medium text-ink-900">{m.role}</span>
              <span className="notation text-ink-500">{m.name}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <Note label="Interested">
            Members take on leadership by doing the work first — running a build, teaching a session,
            organizing an outreach visit. Tell RAEA which one you want to run.
          </Note>
          <Action href="/contact">Get involved</Action>
        </div>
      </Section>
      )}
    </>
  );
}
