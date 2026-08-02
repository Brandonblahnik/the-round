const LINKS = [
  { href: "#mission", label: "The Mission" },
  { href: "#experience", label: "The Experience" },
  { href: "#who-its-for", label: "Who It's For" },
  { href: "#faq", label: "FAQ" },
];

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://instagram.com/theroundgolf",
    path: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    label: "X",
    href: "https://x.com/theroundgolf",
    path: (
      <>
        <path d="M4 4l16 16" />
        <path d="M20 4L4 20" />
      </>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/theroundgolf",
    path: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2.5" />
        <path d="M8 10.5v6" />
        <circle cx="8" cy="7.3" r="0.9" fill="currentColor" stroke="none" />
        <path d="M12.2 16.5v-3.6c0-1.4 1-2.4 2.3-2.4 1.3 0 2 .9 2 2.4v3.6" />
        <path d="M12.2 12.9v3.6" />
      </>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 md:flex-row md:items-center md:justify-between">
        <a href="#top" className="font-serif text-lg text-ink">
          The Round
        </a>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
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

        <div className="flex items-center gap-5">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={social.label}
              className="h-5 w-5 text-ink-muted transition-colors hover:text-gold"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-full w-full"
              >
                {social.path}
              </svg>
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-border pt-8 text-center">
        <p className="font-serif text-base italic text-ink-muted">
          The best rounds never really end.
        </p>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted/70">
          © 2026 The Round Golf LLC
        </p>
      </div>
    </footer>
  );
}
