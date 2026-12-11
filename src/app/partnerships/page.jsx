import { PageHead, Section, Note, SpecTable } from "@/components/Sheet";
import RequestForm from "@/components/RequestForm";
import partners from "@/data/partners.json";

export const metadata = {
  title: "Partnerships",
  description:
    "Universities, aerospace organizations, industry, and community groups RAEA has worked with — and how to work with RAEA.",
};

const fields = [
  { name: "organization", label: "Organization", required: true },
  { name: "contact_name", label: "Contact name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  {
    name: "organization_type",
    label: "Organization type",
    type: "select",
    options: ["University", "Aerospace organization", "Company", "Nonprofit", "School", "Other"],
    required: true,
  },
  {
    name: "partnership_idea",
    label: "Partnership idea",
    type: "select",
    options: [
      "Guest speaker",
      "Workshop",
      "Facility tour",
      "Mentorship",
      "Competition judging",
      "Outreach",
      "Technical collaboration",
      "Educational programme",
    ],
    required: true,
    wide: true,
  },
  { name: "message", label: "Message", type: "textarea", rows: 5, required: true, wide: true },
];

export default function PartnershipsPage() {
  const count = partners.reduce((n, g) => n + g.items.length, 0);

  return (
    <>
      <PageHead
        sheet="A-10 / Partnerships"
        title="Partner with the next generation"
        lede="RAEA works with universities, aerospace organizations, companies, and community groups — and describes each relationship exactly as it stands."
        cells={[
          { k: "Groups", v: String(partners.length) },
          { k: "Listed", v: String(count) },
          { k: "Industry", v: "VAST Space" },
          { k: "Rev", v: "2026-A" },
        ]}
      />

      <Section label="Register" title="Who RAEA has worked with." tone="sheet">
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
        <div className="mt-8 max-w-measure">
          <Note label="How these are labelled">
            RAEA uses the label matching the actual relationship — collaborated with, connected with,
            hosted by, educational collaboration, outreach partner. No organization is described as
            an official partner unless that has been formally confirmed in writing.
          </Note>
        </div>
      </Section>

      <Section
        id="partner"
        label="Enquiry"
        title="Work with RAEA."
        lede="Guest speakers, workshops, facility tours, mentorship, competition judging, outreach, technical collaboration, and educational programs."
        tone="ink"
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-start">
          <div className="bg-paper-100 p-1">
            <RequestForm
              id="partner-form"
              subject="RAEA — Partnership enquiry"
              fields={fields}
              submitLabel="Send enquiry"
              success="Thank you. RAEA leadership will follow up with you."
            />
          </div>
          <SpecTable
            tone="dark"
            dense
            rows={[
              { k: "Speakers", v: "Engineers talking to students about real work" },
              { k: "Workshops", v: "Technical sessions run with or for RAEA members" },
              { k: "Tours", v: "Facility visits like VAST Space and JPL" },
              { k: "Mentorship", v: "Ongoing guidance on projects and builds" },
              { k: "Judging", v: "Competition judging and design review" },
              { k: "Outreach", v: "Joint STEAM programming in the community" },
            ]}
          />
        </div>
      </Section>
    </>
  );
}
