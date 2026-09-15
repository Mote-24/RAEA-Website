import { PageHead, Section, Action, Note } from "@/components/Sheet";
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
          { k: "Confirmed", v: String(confirmed.length) },
          { k: "Open roles", v: String(open.length) },
          { k: "Chapter", v: "Irvine HS" },
          { k: "Rev", v: "2026-A" },
        ]}
      />

      <Section label="Board" title="Current leadership." tone="sheet">
        <ul className="border-t border-ink-300">
          {confirmed.map((m) => (
            <li
              key={m.role}
              className="grid gap-x-10 gap-y-2 border-b border-ink-200 py-6 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)]"
            >
              <div>
                <p className="notation text-ink-500">{m.role}</p>
                <h3 className="mt-1.5 font-display text-xl font-extrabold tracking-tightest text-ink-950">
                  {m.name}
                </h3>
              </div>
              <p className="max-w-measure leading-relaxed text-ink-700 pretty">{m.bio}</p>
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
          <Action href="/get-involved">Get involved</Action>
        </div>
      </Section>
      )}
    </>
  );
}
