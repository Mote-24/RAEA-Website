import { PageHead, Section, SpecTable, Action, Note } from "@/components/Sheet";

export const metadata = {
  title: "Resources",
  description: "Guides, workshop materials, and the chapter starter kit — in development.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHead
        sheet="A-12 / Resources"
        title="Resources"
        lede="Guides and materials RAEA members and chapters can use directly."
        cells={[
          { k: "Status", v: "In development" },
          { k: "Planned", v: "06" },
          { k: "Access", v: "Open" },
          { k: "Rev", v: "2026-A" },
        ]}
      />

      <Section label="Status" title="Being developed." tone="sheet">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <Note label="Check back">
              Resources are currently being developed. Chapters that need materials before then can
              ask RAEA leadership directly and get what exists today.
            </Note>
            <div className="mt-6">
              <Action href="/contact">Request materials</Action>
            </div>
          </div>
          <div>
            <p className="notation border-b border-ink-300 pb-2 text-ink-500">Planned</p>
            <div className="mt-3">
              <SpecTable
                dense
                rows={[
                  { k: "OpenRocket", v: "Design and simulation guide" },
                  { k: "OpenVSP", v: "Aircraft geometry guide" },
                  { k: "CAD", v: "Modelling and 3D printing resources" },
                  { k: "Projects", v: "Step-by-step build instructions" },
                  { k: "Workshops", v: "Presentation decks and facilitator notes" },
                  { k: "Chapters", v: "Chapter starter kit" },
                ]}
              />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
