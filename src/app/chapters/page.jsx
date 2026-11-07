import { PageHead, Section, SpecTable, Action, Note } from "@/components/Sheet";
import RequestForm from "@/components/RequestForm";
import chapters from "@/data/chapters.json";

export const metadata = {
  title: "Chapters",
  description:
    "RAEA is building a chapter network. Learn what a chapter is, what RAEA provides, and how to start one at your school.",
};

const fields = [
  { name: "name", label: "Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "school", label: "School", required: true },
  { name: "grade", label: "Grade", required: true },
  { name: "interest", label: "Why are you interested?", type: "textarea", required: true, wide: true },
  {
    name: "other_students",
    label: "Other interested students?",
    type: "select",
    options: ["Yes", "Not yet", "Unsure"],
    required: true,
  },
  {
    name: "school_contact",
    label: "Spoken with your school?",
    type: "select",
    options: ["Yes", "Not yet", "Unsure"],
    required: true,
  },
  { name: "notes", label: "Anything else?", type: "textarea", rows: 3, wide: true },
];

export default function ChaptersPage() {
  return (
    <>
      <PageHead
        sheet="A-06 / Chapters"
        title="Bring RAEA to your school"
        lede="Build an aerospace community where you are. RAEA supplies the resources, mentorship, and network; you supply the students."
        cells={[
          { k: "Chapters", v: String(chapters.length) },
          { k: "Founding", v: "Irvine HS" },
          { k: "States", v: String(new Set(chapters.map((c) => c.city.split(", ")[1]).filter(Boolean)).size) },
          { k: "Rev", v: "2026-A" },
        ]}
      />

      <Section label="The model" title="What an RAEA chapter is." tone="sheet">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <p className="max-w-measure leading-relaxed text-ink-700 pretty">
              A chapter is a school-based student organization operating under the RAEA network.
              Chapters hold meetings, run aerospace projects, conduct workshops, organize
              competitions, participate in outreach, connect with universities, visit aerospace
              organizations, and collaborate with other RAEA chapters.
            </p>
            <div className="mt-6">
              <Note label="No prerequisite">
                There is no requirement to already be an aerospace expert. The first chapter started
                with students who wanted to build something and worked out the rest as they went.
              </Note>
            </div>
          </div>

          <div>
            <p className="notation border-b border-ink-300 pb-2 text-ink-500">What RAEA provides</p>
            <div className="mt-3">
              <SpecTable
                dense
                rows={[
                  { k: "Resources", v: "Project guides, presentations, workshop materials, planning resources" },
                  { k: "Mentorship", v: "Guidance from existing RAEA leadership" },
                  { k: "Community", v: "Connection to other RAEA chapters" },
                  { k: "Opportunities", v: "University, industry, outreach, and competition connections" },
                  { k: "Branding", v: "RAEA chapter identity and organizational structure" },
                ]}
              />
            </div>
          </div>
        </div>
      </Section>

      <Section label="Directory" title="Chapters on record." tone="paper">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">RAEA chapter directory</caption>
          <thead>
            <tr className="border-y border-ink-300">
              <th scope="col" className="notation py-2.5 pr-6 font-normal text-ink-500">School</th>
              <th scope="col" className="notation py-2.5 pr-6 font-normal text-ink-500">Location</th>
              <th scope="col" className="notation py-2.5 pr-6 font-normal text-ink-500">Status</th>
              <th scope="col" className="notation py-2.5 font-normal text-ink-500">Standing</th>
            </tr>
          </thead>
          <tbody>
            {chapters.map((c) => (
              <tr key={c.school} className="border-b border-ink-200 align-baseline">
                <td className="py-3 pr-6 font-display text-lg font-bold tracking-tightest text-ink-950">
                  {c.school}
                </td>
                <td className="py-3 pr-6 text-ink-700">{c.city}</td>
                <td className="py-3 pr-6 text-ink-700">
                  {c.status}
                  {(c.founder || c.lead) && (
                    <span className="notation-lc mt-0.5 block text-ink-500">
                      Lead: {c.founder || c.lead}
                    </span>
                  )}
                </td>
                <td className="py-3">
                  <span
                    className={`notation border px-2 py-1 ${
                      c.active ? "border-signal text-signal" : "border-ink-300 text-ink-500"
                    }`}
                  >
                    {c.established || (c.active ? "Active" : "Forming")}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="notation-lc mt-4 text-ink-500">
          Additional schools listed once officially established.
        </p>
      </Section>

      <Section
        id="start"
        label="Application"
        title="Start an RAEA chapter."
        lede="Students who want to explore engineering, gain leadership experience, build projects, or create opportunities at their school. Every submission gets a reply."
        tone="ink"
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-start">
          <div className="bg-paper-100 p-1">
            <RequestForm
              id="chapter"
              subject="RAEA — Start a chapter enquiry"
              fields={fields}
              submitLabel="Submit enquiry"
              success="Thank you. RAEA leadership will follow up with you."
            />
          </div>
          <div>
            <SpecTable
              tone="dark"
              dense
              rows={[
                { k: "Step 1", v: "Submit this form" },
                { k: "Step 2", v: "Conversation with RAEA leadership" },
                { k: "Step 3", v: "School approval and advisor" },
                { k: "Step 4", v: "Chapter resources and branding handed over" },
                { k: "Step 5", v: "First meeting and first project" },
              ]}
            />
            <div className="mt-6">
              <Action href="/contact" variant="ghost">
                Questions first
              </Action>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
