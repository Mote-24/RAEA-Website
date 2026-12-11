import { Bleed, Action } from "@/components/Sheet";
import Plate from "@/components/Plate";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-ink-200 bg-paper">
      <div aria-hidden="true" className="sheet-grid-coarse absolute inset-0" />
      <Bleed className="relative py-12 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <div>
            <h1 className="font-display text-[2.75rem] font-extrabold leading-[0.88] tracking-tightest text-ink-950 sm:text-[4rem] lg:text-[4.75rem]">
              <span className="lift block" style={{ animationDelay: "40ms" }}>
                Build.
              </span>
              <span className="lift block" style={{ animationDelay: "140ms" }}>
                Design.
              </span>
              <span className="lift block text-signal" style={{ animationDelay: "240ms" }}>
                Fly.
              </span>
            </h1>

            <div className="draw-x dimension mt-6 max-w-lg" style={{ animationDelay: "420ms" }} />
            <p className="notation-lc mt-3 text-ink-500">
              Student-led · Irvine, California · Founded 2025
            </p>

            <p className="lift mt-6 max-w-measure leading-relaxed text-ink-700 pretty sm:text-lg" style={{ animationDelay: "340ms" }}>
              The Rocketry and Aviation Engineering Association is a student-led organization
              empowering the next generation of aerospace engineers through hands-on projects,
              competitions, outreach, and real-world engineering experiences.
            </p>

            <div className="lift mt-7 flex flex-wrap gap-3" style={{ animationDelay: "440ms" }}>
              <Action href="/about">Explore RAEA</Action>
              <Action href="/chapters#start" variant="outline">
                Start a chapter
              </Action>
            </div>
          </div>

          <div className="lift" style={{ animationDelay: "300ms" }}>
            <Plate
              src="/photos/hero-jpl.avif"
              alt="RAEA members at the NASA Jet Propulsion Laboratory entrance sign in Pasadena, California."
              caption="RAEA members at NASA JPL, Pasadena · 11 Nov 2025"
              className="border-ink-300 p-3"
            />
          </div>

        </div>
      </Bleed>
    </section>
  );
}
