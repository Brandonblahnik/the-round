import FadeIn from "./FadeIn";
import SectionLabel from "./SectionLabel";

const NOT_FOR_YOU = [
  "You're looking for a networking group with golf attached",
  "You want access to courses, not the people on them",
  "You're too busy to actually show up",
  "You think a group chat is the same as a friendship",
  "You're not willing to be a little vulnerable with guys you just met",
];

const FOR_YOU = [
  "Golf has always been where your best friendships happened",
  "You've relocated, gotten married, had kids — and felt your social life quietly shrink",
  "You want a standing group of guys, not a random foursome",
  "You'd rather play one great round with great people than grind 36 holes alone",
  "You believe the 19th hole is where the real round begins",
];

export default function ForYou() {
  return (
    <section id="who-its-for" className="border-t border-border px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <SectionLabel>Not For Everyone</SectionLabel>
          <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl md:text-5xl">
            This might not be for you.
          </h2>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          <FadeIn>
            <div className="h-full rounded-xl border border-border p-8">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
                This isn&apos;t for you if...
              </h3>
              <ul className="mt-6 space-y-4">
                {NOT_FOR_YOU.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink-muted">
                    <span className="mt-1 text-sm text-ink-muted/70">✕</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <div className="h-full rounded-xl border border-gold/40 p-8">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
                You&apos;ll fit right in if...
              </h3>
              <ul className="mt-6 space-y-4">
                {FOR_YOU.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink">
                    <span className="mt-1 text-sm text-gold">✓</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
