"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { primaryNav, secondaryNav, allNav, CONTACT_EMAIL } from "@/data/nav";
import { ArrowRight, Menu, Close } from "@/components/Icon";
import Wordmark from "@/components/Wordmark";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40">
      <div className="hidden border-b border-ink-800 bg-ink-900 text-ink-200 lg:block">
        <div className="mx-auto flex max-w-[78rem] items-center justify-between px-5 sm:px-8 py-2.5">
          <p className="notation-lc">Rocketry and Aviation Engineering Association</p>
          <p className="notation-lc">
            Founding chapter: Irvine High School, CA
            <span className="mx-3 text-ink-400" aria-hidden="true">/</span>
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-paper">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>

      <div className="border-b border-ink-200 bg-paper/95 backdrop-blur-[2px]">
        <div className="mx-auto flex max-w-[78rem] items-stretch gap-4 px-5 sm:px-8">
          <Link
            href="/"
            aria-label="RAEA home"
            className="flex shrink-0 items-center py-3.5 pr-6 lg:border-r lg:border-ink-200"
          >
            <Wordmark className="h-7 w-auto text-ink-900" />
          </Link>

          <nav aria-label="Primary" className="hidden flex-1 items-stretch lg:flex">
            {primaryNav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex items-center px-3.5 text-[0.9375rem] font-medium transition-colors duration-200 ease-draft ${
                    active ? "text-signal" : "text-ink-700 hover:text-ink-950"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 bottom-0 h-px origin-left bg-signal transition-transform duration-300 ease-draft ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2 py-2.5">
            <Link
              href="/chapters#start"
              className="hidden items-center gap-2 bg-ink-900 px-4 py-2.5 text-paper transition-colors duration-200 ease-draft hover:bg-signal-deep sm:inline-flex"
            >
              <span className="notation">Start a chapter</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="sheet-index"
              className="inline-flex items-center gap-2 border border-ink-300 px-3 py-2.5 text-ink-900 transition-colors duration-200 ease-draft hover:border-ink-900"
            >
              {open ? <Close /> : <Menu />}
              <span className="notation">{open ? "Close" : "Index"}</span>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div
          id="sheet-index"
          className="max-h-[calc(100vh-3.5rem)] overflow-y-auto border-b border-ink-800 bg-ink-900 text-paper"
        >
          <div className="mx-auto max-w-[78rem] px-5 sm:px-8 py-8">
            <p className="notation text-ink-300">Sheet index</p>
            <ul className="mt-4 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {allNav.map((item) => (
                <li key={item.href} className="border-b border-ink-800">
                  <Link
                    href={item.href}
                    className="group flex items-baseline gap-4 py-3 transition-colors duration-200 ease-draft hover:text-signal"
                  >
                    <span className="notation w-12 shrink-0 text-ink-300 group-hover:text-signal-lift">
                      {item.sheet}
                    </span>
                    <span className="font-display text-lg font-semibold tracking-tightest">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="notation-lc mt-8 text-ink-300">
              {CONTACT_EMAIL}
              {secondaryNav.length > 0 && <span className="ml-4">Rev. 2026-A</span>}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
