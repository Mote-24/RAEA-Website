import { PageHead, Section, Action } from "@/components/Sheet";

export const metadata = {
  title: "Get Involved",
  description: "Join a chapter, take on leadership, start a chapter, or partner with RAEA.",
};

const paths = [
  {
    ref: "Join",
    title: "Join your school's RAEA chapter",
    body: "Come to a meeting, pick up a build, and start on the current project. No prior experience needed.",
    href: "/contact",
    cta: "Ask about joining",
  },
  {
    ref: "Lead",
    title: "Take on a leadership position",
    body: "Run a project, teach a workshop, organize an event, or lead outreach within RAEA.",
    href: "/leadership",
    cta: "Leadership roles",
  },
  {
    ref: "Start",
    title: "Start an RAEA chapter at your school",
    body: "Bring aerospace projects, workshops, competitions, and outreach to your own campus with RAEA's support.",
    href: "/chapters#start",
    cta: "Start a chapter",
  },
  {
    ref: "Partner",
    title: "Work with RAEA",
    body: "Universities, organizations, companies, and community partners: speakers, workshops, tours, mentorship, judging.",
    href: "/partnerships#partner",
    cta: "Partner with RAEA",
  },
];

export default function GetInvolvedPage() {
  return (
    <>
      <PageHead
        sheet="A-11 / Get Involved"
        title="Four ways in"
        lede="Whichever one fits, the next step is a short conversation."
        cells={[
          { k: "Paths", v: "04" },
          { k: "Open to", v: "Students" },
          { k: "Also", v: "Partners" },
          { k: "Rev", v: "2026-A" },
        ]}
      />

      <Section label="Routes" tone="sheet">
        <ul className="border-t border-ink-300">
          {paths.map((p) => (
            <li
              key={p.ref}
              className="grid gap-x-10 gap-y-3 border-b border-ink-200 py-6 lg:grid-cols-[minmax(0,8rem)_minmax(0,1fr)_auto] lg:items-center"
            >
              <p className="notation text-ink-500">{p.ref}</p>
              <div>
                <h2 className="font-display text-xl font-extrabold tracking-tightest text-ink-950 balance">
                  {p.title}
                </h2>
                <p className="mt-1.5 max-w-measure leading-relaxed text-ink-700 pretty">{p.body}</p>
              </div>
              <Action href={p.href} variant="outline" className="justify-self-start">
                {p.cta}
              </Action>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
