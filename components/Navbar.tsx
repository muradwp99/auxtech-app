"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";

const links = [
  { label: "Services", href: "#services", caret: false },
  { label: "Solutions", href: "#about", caret: true },
  { label: "Work", href: "#work", caret: false },
  { label: "Resources", href: "#blog", caret: true },
  { label: "About", href: "#about", caret: false },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(true);

  useEffect(() => {
    if (localStorage.getItem("auxtech_banner_dismissed") === "1")
      setBannerOpen(false);
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeBanner = () => {
    setBannerOpen(false);
    try {
      localStorage.setItem("auxtech_banner_dismissed", "1");
    } catch {}
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* announcement banner */}
      {bannerOpen && (
        <div className="relative flex items-center justify-center bg-gradient-to-r from-accent to-accent-2 px-10 py-2 text-center text-[color:#001029]">
          <p className="text-xs font-semibold md:text-sm">
            <span aria-hidden className="mr-1">✦</span>
            New customers get a{" "}
            <span className="font-extrabold">free audit &amp; consultancy</span>{" "}
            —{" "}
            <a href="#contact" className="underline underline-offset-2">
              claim yours
            </a>
          </p>
          <button
            onClick={closeBanner}
            aria-label="Dismiss announcement"
            className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[#001029] transition-colors hover:bg-black/10"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 6l12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      )}

      {/* navbar bar */}
      <div
        className={`transition-colors duration-300 ${
          scrolled
            ? "border-b border-line bg-[#001029]/95 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between px-5 md:h-[88px] md:px-10">
          <Logo />

          {/* center links */}
          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 lg:flex">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-cream"
              >
                {l.label}
                {l.caret && (
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                    <path
                      d="m6 9 6 6 6-6"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </a>
            ))}
          </nav>

          {/* right cluster */}
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 text-xs text-muted md:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
              Open for projects
            </span>

            <a
              href="#contact"
              className="group flex items-center gap-2 rounded-full border border-accent/60 py-1.5 pl-4 pr-1.5 text-sm font-semibold text-cream transition-colors hover:bg-accent/10"
            >
              Book a Call
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-[color:var(--bg)] transition-transform group-hover:rotate-45">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M7 17 17 7M9 7h8v8"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>

            <button
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-cream transition-colors hover:border-accent/60 lg:hidden"
            >
              <div className="space-y-1">
                <span className="block h-0.5 w-4 bg-current" />
                <span className="block h-0.5 w-4 bg-current" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="border-t border-line bg-[#001029]/98 px-5 py-3 lg:hidden">
          <nav className="mx-auto flex max-w-[1400px] flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-muted hover:bg-white/5 hover:text-cream"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
