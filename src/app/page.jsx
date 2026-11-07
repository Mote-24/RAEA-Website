import Link from "next/link";
import Hero from "@/components/Hero";
import { Bleed, Section, SpecTable, IndexRows, Action, Note } from "@/components/Sheet";
import Plate from "@/components/Plate";
import stats from "@/data/stats.json";
import partners from "@/data/partners.json";
import events from "@/data/events.json";
import gallery from "@/data/gallery.json";

const pillars = [
  { word: "Build", body: "Hands-on projects, prototypes, CAD, and fabrication." },
  { word: "Learn", body: "Workshops in aerospace, physics, CAD, rocketry, and aviation." },
  { word: "Connect", body: "Universities, industry tours, engineers, aerospace organizations." },
  { word: "Lead", body: "Student-led projects, competitions, outreach, chapters." },
];

const whatWeDo = [
  { ref: "SW-01", title: "Aerospace projects", body: "Students design, build, test, and improve aerospace-related systems." },
  { ref: "SW-02", title: "Engineering workshops", body: "Hands-on workshops introducing students to tools and engineering concepts." },
  { ref: "SW-03", title: "Competitions", body: "Internal and external engineering competitions, including TARC." },
  { ref: "SW-04", title: "Industry & university exposure", body: "Tours, collaborations, workshops, and conversations with engineering organizations." },
  { ref: "SW-05", title: "Community outreach", body: "Students teach aerospace and STEAM concepts to younger students." },
  { ref: "SW-06", title: "Chapter development", body: "RAEA supports students bringing aerospace opportunities to their own schools." },
];

const featured = [
  {
    ref: "PRJ-01",
    kind: "Project",
    title: "Balsa wood gliders",
    body: "Students designed and built lightweight gliders while learning aerodynamics, stability, lift, drag, weight, and flight testing.",
    rows: [
      { k: "Sequence", v: "Design → Build → Test → Improve → Compete" },
      { k: "Categories", v: "Longest distance · Longest airtime · Creative design" },
      { k: "Recognition", v: "Cal State Fresno certified · UCLA Aerospace Club awarded" },
    ],
    photo: { src: "/photos/glider-launch.avif", caption: "A glider loaded on its launcher · 18 Mar 2026" },
    href: "/projects",
    cta: "All projects",
  },
  {
    ref: "T-02",
    kind: "Tour",
    title: "Inside VAST Space",
    body: "RAEA members toured VAST Space's Long Beach facility and saw how a commercial space station is engineered and built.",
    rows: [
      { k: "Programme", v: "Haven-1 commercial space station" },
      { k: "Covered", v: "Commercial spaceflight, aerospace manufacturing, spacecraft hardware" },
      { k: "Also", v: "Human spaceflight and engineering careers" },
    ],
    photo: { src: "/photos/vast-haven1.avif", caption: "Members with the Haven-1 module at VAST Space, Long Beach" },
    href: "/tours",
    cta: "Tours",
  },
];

export default function HomePage() {
  const preview = gallery
    .map((cat) => {
      const plate = cat.plates.find((p) => p.src);
      return plate && { ...plate, category: cat.category };
    })
    .filter(Boolean)
    .slice(0, 3);

  return (
    <>
      <Hero />

      <Section
        label="What is RAEA"
        title="Aerospace engineering starts with doing."
        lede="RAEA is a student-led organization dedicated to aviation, aerospace, rocketry, and engineering. Students go beyond classroom learning by designing, building, testing, and presenting engineering projects while connecting with universities, aerospace organizations, and their communities."
        tone="sheet"
      >
        <div className="grid border-t border-ink-200 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <div
              key={p.word}
              className={`py-6 lg:px-6 ${i === 0 ? "lg:pl-0" : ""} ${
                i > 0 ? "border-t border-ink-200 sm:border-t-0 lg:border-l" : ""
              } ${i === 2 ? "sm:border-t sm:border-l-0 lg:border-t-0 lg:border-l" : ""} ${
                i === 1 || i === 3 ? "sm:border-l sm:border-ink-200 sm:pl-6" : ""
              }`}
            >
              <h3 className="font-display text-xl font-extrabold uppercase tracking-tightest text-ink-950">
                {p.word}
              </h3>
              <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-ink-700 pretty">{p.body}</p>
            </div>
          ))}
        </div>

        <table className="mt-9 w-full max-w-4xl border-collapse text-left">
          <caption className="notation pb-2 text-left text-ink-500">RAEA at a glance</caption>
          <tbody>
            {stats.map((s) => (
              <tr key={s.label} className="border-t border-ink-200 align-baseline last:border-b">
                <td className="w-28 py-2.5 pr-6 font-display text-xl font-extrabold tracking-tightest text-ink-950 tnum">
                  {s.value}
                </td>
                <td className="py-2.5 pr-6 text-ink-800">{s.label}</td>
                <td className="hidden py-2.5 text-sm text-ink-500 sm:table-cell">{s.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section label="Scope of work" title="What we do." tone="paper">
        <IndexRows items={whatWeDo} />
      </Section>

      <Section label="Selected work" title="Two things worth opening." tone="sheet">
        <div className="grid gap-8 lg:grid-cols-2">
          {featured.map((f) => (
            <article key={f.ref} className="border border-ink-300 bg-paper p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-4 border-b border-ink-200 pb-2.5">
                <span className="notation text-ink-500">{f.ref}</span>
                <span className="notation text-ink-500">{f.kind}</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tightest text-ink-950">
                {f.title}
              </h3>
              <p className="mt-3 leading-relaxed text-ink-700 pretty">{f.body}</p>
              <div className="mt-5">
                <Plate src={f.photo.src} caption={f.photo.caption} alt={`${f.title}. ${f.photo.caption}`} />
              </div>
              <div className="mt-5">
                <SpecTable rows={f.rows} dense />
              </div>
              <div className="mt-5">
                <Action href={f.href} variant="outline">
                  {f.cta}
                </Action>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        label="Connections"
        title="University and industry."
        lede="Each relationship is described as it actually stands. Nothing is labelled an official partnership unless it has been formally confirmed."
        tone="paper"
      >
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((group) => (
            <div key={group.group}>
              <p className="notation border-b border-ink-300 pb-2 text-ink-500">{group.group}</p>
              <ul>
                {group.items.map((item) => (
                  <li key={item.name} className="border-b border-ink-200 py-2.5">
                    <span className="block font-medium text-ink-900">{item.name}</span>
                    <span className="notation-lc text-ink-500">{item.relationship}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Action href="/partnerships" variant="outline">
            Partner with RAEA
          </Action>
        </div>
      </Section>

      <Section label="Community & network" title="Teaching, and growing." tone="sheet">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-xl font-extrabold tracking-tightest text-ink-950">
              America On Track × RAEA
            </h3>
            <p className="mt-3 max-w-measure leading-relaxed text-ink-700 pretty">
              RAEA partnered with America On Track — Emerging Leaders for Civic Engagement — to
              deliver a Balloon Rocket STEAM workshop at the Culverdale and Wilson sites, covering
              thrust, motion, Newton&rsquo;s Laws, acceleration, and engineering design.
            </p>
            <div className="mt-5">
              <SpecTable
                dense
                rows={[
                  { k: "Sites", v: "Culverdale, Wilson" },
                  { k: "Audience", v: "Elementary and teen students" },
                ]}
              />
            </div>
            <div className="mt-5">
              <Action href="/outreach" variant="outline">
                Outreach programme
              </Action>
            </div>
          </div>

          <div>
            <h3 className="font-display text-xl font-extrabold tracking-tightest text-ink-950">
              Bring RAEA to your school
            </h3>
            <p className="mt-3 max-w-measure leading-relaxed text-ink-700 pretty">
              RAEA is expanding beyond its founding chapter at Irvine High School. Students at other
              high schools can establish chapters and build their own aerospace communities.
            </p>
            <div className="mt-5">
              <SpecTable
                dense
                rows={[
                  { k: "Provided", v: "Resources, mentorship, community, opportunities, branding" },
                  { k: "In development", v: "Yorba Linda High School — Fall 2026" },
                ]}
              />
            </div>
            <div className="mt-5">
              <Action href="/chapters#start">Start a chapter</Action>
            </div>
          </div>
        </div>
      </Section>

      <Section label="Record" title="Photos and schedule." tone="paper">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div>
            <p className="notation border-b border-ink-300 pb-2 text-ink-500">Gallery</p>
            <ul className="mt-4 grid grid-cols-3 gap-4">
              {preview.map((pl) => (
                <li key={pl.src}>
                  <Plate src={pl.src} caption={pl.category} alt={pl.caption} />
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <Action href="/gallery" variant="outline">
                Full gallery
              </Action>
            </div>
          </div>

          <div>
            <p className="notation border-b border-ink-300 pb-2 text-ink-500">Schedule</p>
            <div className="mt-4">
              {events.upcoming.length === 0 ? (
                <Note label="Nothing posted">
                  Upcoming dates appear here once confirmed. The{" "}
                  <Link href="/events" className="link-draft">
                    events archive
                  </Link>{" "}
                  records the {events.past.length} events RAEA has already run.
                </Note>
              ) : null}
            </div>
            <div className="mt-5">
              <Action href="/events" variant="outline">
                Events archive
              </Action>
            </div>
          </div>
        </div>
      </Section>

      <section className="border-b border-ink-800 bg-ink-900">
        <Bleed className="py-14 sm:py-20">
          <h2 className="max-w-[16ch] font-display text-3xl font-extrabold leading-[1] tracking-tightest text-paper balance sm:text-[2.75rem]">
            Ready to build what&rsquo;s next?
          </h2>
          <div className="dimension mt-6 max-w-lg border-ink-600" />
          <div className="mt-7 flex flex-wrap gap-3">
            <Action href="/contact" variant="invert">
              Join RAEA
            </Action>
            <Action href="/chapters#start" variant="ghost">
              Start a chapter
            </Action>
            <Action href="/partnerships#partner" variant="ghost">
              Partner with us
            </Action>
          </div>
        </Bleed>
      </section>
    </>
  );
}
