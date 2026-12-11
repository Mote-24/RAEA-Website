import { PageHead, Section, SpecTable, IndexRows, Action, Note } from "@/components/Sheet";
import Plate from "@/components/Plate";
import TrajectoryPlate from "@/components/TrajectoryPlate";
import partners from "@/data/partners.json";

export const metadata = {
  title: "Programs",
  description:
    "Hands-on aerospace, engineering workshops, competitions, university connections, industry exposure, and community outreach.",
};

const areas = [
  { ref: "P-01", title: "Hands-on aerospace", body: "Flight, aerodynamics, rocketry, aircraft design, electronics, and prototyping — carried from first sketch to flight test." },
  { ref: "P-02", title: "Engineering workshops", body: "Six workshops in rotation, from rocket simulation to CAD and recovery electronics." },
  { ref: "P-03", title: "Competitions", body: "TARC 2027, internal RAEA challenges, and competitions run with other student organizations." },
  { ref: "P-04", title: "University connections", body: "Collaborations and workshops with UCI, UCLA, UC San Diego, Caltech, and AIAA branches." },
  { ref: "P-05", title: "Industry exposure", body: "Facility tours and conversations with working aerospace engineers." },
  { ref: "P-06", title: "Community outreach", body: "Members teach STEAM at local schools and community organizations." },
];

const workshops = [
  { k: "OpenRocket", v: "Rocket design and flight simulation" },
  { k: "OpenVSP", v: "NASA aircraft design software" },
  { k: "CAD", v: "Computer-aided design and modeling" },
  { k: "Aerospace fundamentals", v: "Flight, aerodynamics, propulsion, stability" },
  { k: "Engineering design", v: "Design-build-test-improve methodology" },
  { k: "Electronics", v: "Circuits, sensors, and recovery avionics" },
];

const competitions = [
  { k: "TARC 2027", v: "Team America Rocketry Challenge — rocket in active development" },
  { k: "Internal", v: "RAEA-run challenges, from one build session to a full term" },
  { k: "Interclub", v: "Competitions run with other student organizations" },
];

export default function ProgramsPage() {
  const universities = partners.find((g) => g.group === "Universities");
  const orgs = partners.find((g) => g.group === "Aerospace organizations");

  return (
    <>
      <PageHead
        sheet="A-02 / Programs"
        title="What we do"
        lede="Six programme areas, from a first workshop to leading a chapter."
        cells={[
          { k: "Areas", v: "06" },
          { k: "Workshops", v: "06" },
          { k: "Competition", v: "TARC 2027" },
          { k: "Rev", v: "2026-A" },
        ]}
      />

      <Section label="Programme areas" title="Six areas, one organization." tone="sheet">
        <IndexRows items={areas} />
      </Section>

      <Section label="Curriculum" title="Workshops and competitions." tone="paper">
        <ul className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li className="lg:col-span-1">
            <Plate
              src="/photos/workshop-rockets.avif"
              caption="Members with their model rockets, alongside the UCI AIAA Student Branch · 26 Feb 2026"
              alt="Six RAEA members holding model rockets in the engineering classroom with two UCI AIAA Student Branch representatives."
            />
          </li>
          <li className="lg:col-span-1">
            <Plate
              src="/photos/workshop-room.avif"
              caption="Design software session, airframe geometry on the projector"
              alt="RAEA members working on laptops during a design software workshop."
            />
          </li>
          <li className="sm:col-span-2 lg:col-span-2">
            <div className="h-full border border-ink-200 bg-paper p-4">
              <TrajectoryPlate />
            </div>
          </li>
        </ul>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="notation border-b border-ink-300 pb-2 text-ink-500">Workshops in rotation</p>
            <div className="mt-3">
              <SpecTable rows={workshops} dense />
            </div>
          </div>
          <div>
            <p className="notation border-b border-ink-300 pb-2 text-ink-500">Competitions</p>
            <div className="mt-3">
              <SpecTable rows={competitions} dense />
            </div>
            <div className="mt-6">
              <Action href="/projects" variant="outline">
                See the projects
              </Action>
            </div>
          </div>
        </div>
      </Section>

      <Section
        label="Exposure"
        title="Universities, organizations, industry."
        lede="RAEA describes each relationship exactly as it stands — collaborations, connections, and hosted visits, never an official partnership unless formally confirmed."
        tone="sheet"
      >
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {[universities, orgs].map((group) => (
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
          <div>
            <p className="notation border-b border-ink-300 pb-2 text-ink-500">Industry & outreach</p>
            <ul>
              <li className="border-b border-ink-200 py-2.5">
                <span className="block font-medium text-ink-900">VAST Space</span>
                <span className="notation-lc text-ink-500">Long Beach — Haven-1 facility tour</span>
              </li>
              <li className="border-b border-ink-200 py-2.5">
                <span className="block font-medium text-ink-900">NASA JPL</span>
                <span className="notation-lc text-ink-500">Annual member visit</span>
              </li>
              <li className="border-b border-ink-200 py-2.5">
                <span className="block font-medium text-ink-900">America On Track</span>
                <span className="notation-lc text-ink-500">STEAM workshops at Culverdale and Wilson</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <Note label="On wording">
            No organization on this page is described as an official partner. Where RAEA has been
            hosted, taught alongside, or collaborated with a group, the page says exactly that.
          </Note>
          <div className="flex flex-wrap gap-3">
            <Action href="/tours" variant="outline">
              Tours
            </Action>
            <Action href="/outreach" variant="outline">
              Outreach
            </Action>
          </div>
        </div>
      </Section>
    </>
  );
}
