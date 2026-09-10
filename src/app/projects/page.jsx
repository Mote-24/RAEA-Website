import { PageHead, Section, SpecTable, Action } from "@/components/Sheet";
import Plate from "@/components/Plate";
import projects from "@/data/projects.json";

export const metadata = {
  title: "Projects",
  description:
    "Balsa wood gliders, balloon rockets, the TARC 2027 build, OpenRocket and OpenVSP workshops, CAD and prototyping.",
};

const canDo = [
  "Design a rocket",
  "Build a glider",
  "Learn CAD and 3D printing",
  "Simulate a rocket in OpenRocket",
  "Design an aircraft in OpenVSP",
  "Participate in TARC",
  "Visit an aerospace company",
  "Tour JPL",
  "Attend university workshops",
  "Teach elementary students",
  "Lead a project",
  "Become a chapter leader",
  "Help organize competitions",
];

const PHOTOS = {
  "balsa-wood-glider": [
    { src: "/photos/glider-launch.avif", caption: "A glider loaded on its launcher · 18 Mar 2026" },
    { src: "/photos/glider-awards.avif", caption: "Certificates for the best-performing glider" },
  ],
  "balloon-rocket-steam": [
    { src: "/photos/outreach-build.avif", caption: "A balloon rocket built during outreach · 22 Jan 2026" },
  ],
  "tarc-2027-rocket": [
    { src: "/photos/rocket-field.avif", caption: "A member-built rocket on the pad · 6 Apr 2025" },
  ],
  "openrocket-workshops": [
    { src: "/photos/workshop-room.avif", caption: "Airframe geometry on the projector · 26 Feb 2026" },
  ],
  "openvsp-workshops": [],
  "cad-prototyping": [
    { src: "/photos/workshop-rockets.avif", caption: "Model rockets, built with the UCI AIAA Student Branch · 26 Feb 2026" },
  ],
};

export default function ProjectsPage() {
  return (
    <>
      <PageHead
        sheet="A-03 / Projects"
        title="From ideas to flight"
        lede="Real engineering starts with building, testing, and learning from failure. Six projects, one of them still open."
        cells={[
          { k: "Sheets", v: String(projects.length) },
          { k: "Active", v: "TARC 2027" },
          { k: "Scale", v: "1:1" },
          { k: "Rev", v: "2026-A" },
        ]}
      />

      <Section label="Index" title="Every project, at a glance." tone="sheet">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Index of RAEA projects</caption>
          <thead>
            <tr className="border-y border-ink-300">
              <th scope="col" className="notation py-2.5 pr-6 font-normal text-ink-500">Sheet</th>
              <th scope="col" className="notation py-2.5 pr-6 font-normal text-ink-500">Project</th>
              <th scope="col" className="notation py-2.5 pr-6 font-normal text-ink-500">Status</th>
              <th scope="col" className="notation hidden py-2.5 font-normal text-ink-500 md:table-cell">
                Sequence
              </th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.slug} className="border-b border-ink-200 align-baseline">
                <td className="notation py-3 pr-6 text-ink-500">{p.sheet}</td>
                <td className="py-3 pr-6 font-display text-lg font-bold tracking-tightest text-ink-950">
                  <a href={`#${p.slug}`} className="link-draft decoration-ink-300">
                    {p.title}
                  </a>
                </td>
                <td className="notation py-3 pr-6 text-ink-500">{p.status}</td>
                <td className="notation-lc hidden py-3 text-ink-500 md:table-cell">
                  {p.process.join(" → ")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section label="Records" title="The detail." tone="paper">
        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((p) => (
            <article key={p.slug} id={p.slug} className="border border-ink-300 bg-paper p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-4 border-b border-ink-200 pb-2.5">
                <span className="notation text-ink-500">{p.sheet}</span>
                <span className="notation text-ink-500">{p.status}</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-extrabold leading-tight tracking-tightest text-ink-950">
                {p.title}
              </h3>
              <p className="mt-3 leading-relaxed text-ink-700 pretty">{p.summary}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-600 pretty">{p.detail}</p>
              <p className="notation-lc mt-4 text-ink-500">{p.process.join(" → ")}</p>
              {PHOTOS[p.slug]?.length > 0 && (
                <ul className="mt-4 grid grid-cols-2 gap-3">
                  {PHOTOS[p.slug].map((ph) => (
                    <li key={ph.src}>
                      <Plate src={ph.src} caption={ph.caption} alt={`${p.title}. ${ph.caption}`} />
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-4">
                <SpecTable rows={p.specs} dense />
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        label="Membership"
        title="What can a member actually do?"
        lede="Not a wish list. Every line below is something RAEA members have done or are doing now."
        tone="ink"
      >
        <ul className="grid gap-x-10 border-t border-ink-700 sm:grid-cols-2 lg:grid-cols-3">
          {canDo.map((item) => (
            <li key={item} className="border-b border-ink-800 py-2.5 text-ink-100">
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Action href="/get-involved" variant="invert">
            Get involved
          </Action>
          <Action href="/programs" variant="ghost">
            Programs
          </Action>
        </div>
      </Section>
    </>
  );
}
