import { PageHead, Section, SpecTable, Action } from "@/components/Sheet";
import ContactForm from "@/components/ContactForm";
import { CONTACT_EMAIL } from "@/data/nav";

export const metadata = {
  title: "Contact",
  description: "Reach RAEA about joining, starting a chapter, partnerships, or community outreach.",
};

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
          <ContactForm />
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
