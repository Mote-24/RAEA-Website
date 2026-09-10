import { PageHead, Section, SpecTable, IndexRows, Action } from "@/components/Sheet";
import Plate from "@/components/Plate";

export const metadata = {
  title: "Outreach",
  description:
    "RAEA's outreach programme makes aerospace and engineering accessible to younger students through hands-on STEAM workshops.",
};

const sequence = [
  { ref: "01", title: "Introduction", body: "Who RAEA is and what the session will build." },
  { ref: "02", title: "Physics lesson", body: "Thrust, motion, Newton's Laws, acceleration." },
  { ref: "03", title: "Demonstration", body: "A working balloon rocket, run in front of the group." },
  { ref: "04", title: "Construction", body: "Students build their own rockets." },
  { ref: "05", title: "Testing", body: "Each rocket is launched and measured." },
  { ref: "06", title: "Competition", body: "A friendly run-off between the designs." },
  { ref: "07", title: "Reflection", body: "What changed the result, and why." },
];

export default function OutreachPage() {
  return (
    <>
      <PageHead
        sheet="A-05 / Outreach"
        title="Engineering has no age limit"
        lede="The objective is not to lecture. It is to let students build, experiment, compete, and discover engineering themselves."
        cells={[
          { k: "Partner", v: "America On Track" },
          { k: "Sites", v: "Culverdale, Wilson" },
          { k: "Steps", v: "07" },
          { k: "Rev", v: "2026-A" },
        ]}
      />

      <Section label="Programme" title="America On Track × RAEA" tone="sheet">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <p className="max-w-measure leading-relaxed text-ink-700 pretty">
              RAEA partnered with America On Track — Emerging Leaders for Civic Engagement — to
              deliver a Balloon Rocket STEAM workshop to elementary and teen students at two sites.
            </p>
            <div className="mt-6">
              <SpecTable
                dense
                rows={[
                  { k: "Partner", v: "America On Track — Emerging Leaders for Civic Engagement" },
                  { k: "Locations", v: "Culverdale, Wilson" },
                  { k: "Audience", v: "Elementary students, teen students" },
                  { k: "Activity", v: "Balloon Rocket STEAM Workshop" },
                ]}
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Action href="/partnerships#partner">Request a workshop</Action>
              <Action href="/get-involved" variant="outline">
                Get involved
              </Action>
            </div>
          </div>

          <div>
            <ul className="grid grid-cols-2 gap-4">
              <li>
                <Plate
                  src="/photos/outreach-awards.avif"
                  caption="RAEA presenters after the workshop · 22 Jan 2026"
                  alt="Three RAEA presenters holding certificates in front of the Balloon Rockets title slide."
                />
              </li>
              <li>
                <Plate
                  src="/photos/outreach-build.avif"
                  caption="Decorating a balloon rocket before testing"
                  alt="A student decorating a balloon rocket at an America On Track table."
                />
              </li>
            </ul>
            <p className="notation mt-8 border-b border-ink-300 pb-2 text-ink-500">Why RAEA teaches</p>
            <blockquote className="mt-4 max-w-measure font-display text-xl font-bold leading-snug tracking-tightest text-ink-950 balance">
              Engineering education should not be limited to the classroom. By teaching younger
              students, RAEA members strengthen their own communication and leadership skills while
              helping inspire the next generation of engineers.
            </blockquote>
          </div>
        </div>
      </Section>

      <Section
        label="Session order"
        title="How a workshop runs."
        lede="The order matters: students meet the physics before they build, and build before anyone tells them what should have worked."
        tone="paper"
      >
        <IndexRows items={sequence} />
      </Section>
    </>
  );
}
