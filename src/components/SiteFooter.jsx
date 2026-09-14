import Link from "next/link";
import { allNav, CONTACT_EMAIL } from "@/data/nav";
import Wordmark from "@/components/Wordmark";

export default function SiteFooter() {
  return (
    <footer className="border-t border-ink-800 bg-ink-900 text-ink-200">
      <div className="mx-auto max-w-[78rem] px-5 sm:px-8 py-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
          <div>
            <Wordmark className="h-8 text-paper" />
            <p className="mt-4 max-w-[38ch] text-ink-200">
              Rocketry and Aviation Engineering Association
            </p>
            <p className="mt-2 max-w-[38ch] text-sm text-ink-300">
              Building the next generation of aerospace engineers.
            </p>
            <dl className="mt-6 space-y-2">
              <div className="flex gap-4">
                <dt className="notation w-24 shrink-0 pt-1 text-ink-300">Email</dt>
                <dd>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="link-draft text-paper decoration-ink-600">
                    {CONTACT_EMAIL}
                  </a>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="notation w-24 shrink-0 pt-1 text-ink-300">Social</dt>
                <dd className="text-ink-200">
                  
                    href="https://www.linkedin.com/company/133456220/"
                    target="_blank"
                    rel="noreferrer"
                    className="link-draft text-paper decoration-ink-600"
                  >
                    LinkedIn
                  </a>
                  <span className="mx-2 text-ink-400" aria-hidden="true">/</span>
                  
                    href="https://www.instagram.com/ihsraea/"
                    target="_blank"
                    rel="noreferrer"
                    className="link-draft text-paper decoration-ink-600"
                  >
                    Instagram
                  </a>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="notation w-24 shrink-0 pt-1 text-ink-300">Founding</dt>
                <dd className="text-ink-200">Irvine High School, Irvine, California</dd>
              </div>
            </dl>
          </div>

          <nav aria-label="Footer">
            <p className="notation text-ink-300">Sheet index</p>
            <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
              {allNav.map((item) => (
                <li key={item.href} className="border-b border-ink-800">
                  <Link
                    href={item.href}
                    className="flex items-baseline gap-4 py-2 transition-colors duration-200 ease-draft hover:text-signal-lift"
                  >
                    <span className="notation w-10 shrink-0 text-ink-300">{item.sheet}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-ink-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="notation-lc text-ink-300">
            © 2026 Rocketry and Aviation Engineering Association
          </p>
          <p className="notation-lc text-ink-300">Student-led · Irvine, California</p>
        </div>
      </div>
    </footer>
  );
}
