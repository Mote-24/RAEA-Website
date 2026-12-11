import { PageHead, Section, SpecTable, Action, Note } from "@/components/Sheet";

export const metadata = {
  title: "Alumni",
  description: "The RAEA alumni network — coming soon.",
};

export default function AlumniPage() {
  return (
    <>
      <PageHead
        sheet="A-13 / Alumni"
        title="Alumni network"
        lede="As RAEA members graduate and pursue aerospace careers or university programs, this page will track their paths."
        cells={[
          { k: "Status", v: "Coming soon" },
          { k: "First class", v: "[INSERT]" },
          { k: "Listings", v: "—" },
          { k: "Rev", v: "2026-A" },
        ]}
      />

      <Section label="Status" title="Being started." tone="sheet">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <Note label="Graduating soon">
              If you are leaving RAEA this year, send your university and programme and you will be
              in the first entry of this record.
            </Note>
            <div className="mt-6">
              <Action href="/contact">Send your details</Action>
            </div>
          </div>
          <div>
            <p className="notation border-b border-ink-300 pb-2 text-ink-500">What gets recorded</p>
            <div className="mt-3">
              <SpecTable
                dense
                rows={[
                  { k: "Name", v: "As the alum wants it listed" },
                  { k: "Class", v: "Graduation year" },
                  { k: "Role at RAEA", v: "Projects led, workshops taught, positions held" },
                  { k: "Next", v: "University, programme, or employer" },
                ]}
              />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
