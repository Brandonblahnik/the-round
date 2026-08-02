"use client";

import { useEffect, useState } from "react";
import RequestInvitationButton from "./RequestInvitationButton";

const LINKS = [
  { href: "#mission", label: "The Mission" },
  { href: "#experience", label: "The Experience" },
  { href: "#who-its-for", label: "Who It's For" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-background/90 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <a
          href="#top"
          className="font-serif text-lg tracking-wide text-ink"
          onClick={() => setOpen(false)}
        >
          The Round
        </a>

        <div className="hidden md:flex items-center gap-10">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-[0.15em] text-ink-muted transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </div>

        <RequestInvitationButton className="hidden md:inline-block border border-gold px-5 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-gold transition-colors hover:bg-gold hover:text-background">
          Request an Invitation
        </RequestInvitationButton>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden relative z-50 flex h-8 w-8 flex-col items-center justify-center gap-1.5"
        >
          <span
            className={`block h-px w-6 bg-ink transition-transform duration-300 ${
              open ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-ink transition-transform duration-300 ${
              open ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-6 px-6 pb-10 pt-2">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-mono text-sm uppercase tracking-[0.15em] text-ink-muted transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
          <RequestInvitationButton
            onClick={() => setOpen(false)}
            className="mt-2 inline-block border border-gold px-5 py-3 text-center font-mono text-xs uppercase tracking-[0.15em] text-gold transition-colors hover:bg-gold hover:text-background"
          >
            Request an Invitation
          </RequestInvitationButton>
        </div>
      </div>
    </header>
  );
}
