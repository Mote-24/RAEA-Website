import { PageHead, Section, SpecTable, Action } from "@/components/Sheet";
import RequestForm from "@/components/RequestForm";
import { CONTACT_EMAIL } from "@/data/nav";

export const metadata = {
  title: "Contact",
  description: "Reach RAEA about joining, starting a chapter, partnerships, or community outreach.",
};

const fields = [
  { name: "name", label: "Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  {
    name: "topic",
    label: "Topic",
    type: "select",
    options: [
      "General questions (students and parents)",
      "Start a chapter",
      "Partnerships (universities, companies, nonprofits)",
      "Outreach (STEAM workshops)",
    ],
    required: true,
    wide: true,
  },
  { name: "message", label: "Message", type: "textarea", rows: 6, required: true, wide: true },
];

export default function ContactPage() {
  return (
    <>
      <PageHead
        sheet="A-14 / Contact"
        title="Let's build something together."
        lede="One inbox, four kinds of conversation. Tell RAEA which one this is and it reaches the right person faster."
        cells={[
          { k: "Email", v: CONTACT_EMAIL },
          { k: "Based", v: "Irvine, CA" },
          { k: "Reply", v: "By email" },
          { k: "Rev", v: "2026-A" },
        ]}
      />

      <Section label="Routing" title="What are you writing about?" tone="sheet">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-start">
          <RequestForm
            id="contact"
            subject="RAEA — Website enquiry"
            fields={fields}
            submitLabel="Send message"
            success="Thank you. RAEA leadership will follow up with you."
          />
          <div>
            <SpecTable
              dense
              rows={[
                { k: "General", v: "Students and parents asking how RAEA works" },
                { k: "Chapters", v: "Starting RAEA at another high school" },
                { k: "Partnerships", v: "Universities, companies, nonprofits" },
                { k: "Outreach", v: "Schools and community orgs wanting a STEAM workshop" },
              ]}
            />
            <p className="mt-5 text-ink-700">
              Prefer plain email?{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="link-draft">
                {CONTACT_EMAIL}
              </a>
            </p>
            <div className="mt-6">
              <Action href="/chapters#start" variant="outline">
                Chapter enquiry form
              </Action>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
