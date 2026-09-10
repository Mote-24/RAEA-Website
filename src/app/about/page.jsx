import { PageHead, Section, SpecTable, IndexRows, Action, ProcessChain } from "@/components/Sheet";

export const metadata = {
  title: "About",
  description:
    "RAEA began at Irvine High School to give students a place to explore aviation, rocketry, and aerospace engineering through practical experience.",
};

const steps = [
  { ref: "01", title: "Explore", body: "Discover aerospace, aviation, and engineering." },
  { ref: "02", title: "Learn", body: "Develop technical knowledge through workshops and mentorship." },
  { ref: "03", title: "Build", body: "Apply concepts through hands-on projects." },
  { ref: "04", title: "Test", body: "Experiment, compete, troubleshoot, and improve." },
  { ref: "05", title: "Lead", body: "Teach others, lead projects, conduct outreach, and build chapters." },
];

const different = [
  { k: "Technical learning", v: "Students explore real engineering concepts." },
  { k: "Hands-on work", v: "Members physically build and test their designs." },
  { k: "Industry exposure", v: "Students see engineering environments firsthand." },
  { k: "University connections", v: "Students interact with university organizations and engineering communities." },
  { k: "Leadership", v: "Students lead projects, workshops, chapters, and outreach." },
  { k: "Community impact", v: "Students use what they learn to teach younger students." },
  { k: "Network", v: "Students can build chapters at other schools and collaborate across campuses." },
];

export default function AboutPage() {
  return (
    <>
      <PageHead
        sheet="A-01 / About"
        title="About RAEA"
        lede="Building the next generation of aerospace engineers through experience, exploration, and leadership."
        cells={[
          { k: "Type", v: "Student-led" },
          { k: "Founded", v: "2025" },
          { k: "Chapter", v: "Irvine HS" },
          { k: "Rev", v: "2026-A" },
        ]}
      />

      <Section label="Our story" title="It started with wanting to build something." tone="sheet">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <div className="space-y-4">
            <p className="max-w-measure leading-relaxed text-ink-700 pretty">
              RAEA began at Irvine High School with a goal of creating a space where students could
              explore aviation, rocketry, and aerospace engineering through practical experience.
              Rather than limiting engineering to lectures or textbooks, RAEA was built around the
              idea that students learn best when they can actually build and test something
              themselves.
            </p>
            <p className="max-w-measure leading-relaxed text-ink-700 pretty">
              The organization has grown to include hands-on projects, workshops, university and
              industry connections, competitions, and community outreach. RAEA is now working toward
              expanding this model to other high schools through a chapter network.
            </p>
          </div>

          <dl className="border-t border-ink-300">
            <div className="border-b border-ink-200 py-4">
              <dt className="notation text-ink-500">Mission</dt>
              <dd className="mt-2 max-w-measure leading-relaxed text-ink-900">
                To empower students to explore aerospace and engineering through hands-on learning,
                leadership, collaboration, and real-world experiences.
              </dd>
            </div>
            <div className="border-b border-ink-200 py-4">
              <dt className="notation text-ink-500">Vision</dt>
              <dd className="mt-2 max-w-measure leading-relaxed text-ink-900">
                To build a connected network of student aerospace organizations that makes
                meaningful engineering opportunities accessible across schools and communities.
              </dd>
            </div>
          </dl>
        </div>
      </Section>

      <Section
        label="How RAEA works"
        title="Five stages, in order."
        lede="Members move through the sequence as they take on more responsibility. Most are working at several stages at once."
        tone="paper"
      >
        <IndexRows items={steps} />

        <div className="mt-10 border border-ink-300 bg-paper p-5 sm:p-6">
          <p className="notation text-ink-500">The loop every project runs</p>
          <div className="mt-3">
            <ProcessChain steps={["Learn", "Build", "Test", "Improve", "Share"]} />
          </div>
          <p className="mt-4 max-w-measure leading-relaxed text-ink-700 pretty">
            Nothing is finished the first time. A glider that stalls, a transition tube that will not
            seat, a simulation that disagrees with the flight — each one sends the work back a stage,
            and that is the point.
          </p>
        </div>
      </Section>

      <Section label="What makes RAEA different" title="More than a STEM club." tone="sheet">
        <SpecTable rows={different} />
        <div className="mt-8 flex flex-wrap gap-3">
          <Action href="/programs">What we do</Action>
          <Action href="/get-involved" variant="outline">
            Get involved
          </Action>
        </div>
      </Section>
    </>
  );
}
