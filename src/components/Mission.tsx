import FadeIn from "./FadeIn";
import SectionLabel from "./SectionLabel";

export default function Mission() {
  return (
    <section id="mission" className="border-t border-border px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <FadeIn>
          <SectionLabel>The Mission</SectionLabel>
          <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl md:text-5xl">
            Use the game to build something that goes far beyond it.
          </h2>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink-muted md:text-xl">
            <p>
              Most men in their 30s and 40s have a full life and an empty
              social calendar. The college friends scattered. Work
              friendships stay at work. And somewhere along the way the kind
              of friendships that actually matter became harder to find and
              harder to keep.
            </p>
            <p>
              Golf has always been where men&apos;s best friendships happen —
              four hours, no phones, side by side. Something about the game
              creates the conditions for real conversation and real
              connection that almost nothing else does.
            </p>
            <p>
              The Round is a private membership community that uses golf as
              the vehicle to build those friendships intentionally. Curated
              members, exceptional experiences, and a community that exists
              between the rounds — not just during them.
            </p>
            <p className="text-ink">
              Think all the belonging of a private golf club without the
              $50,000 initiation fee. Starting in Austin, built to scale
              nationally.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
