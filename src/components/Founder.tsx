import Image from "next/image";
import FadeIn from "./FadeIn";
import SectionLabel from "./SectionLabel";

const STATS = [
  { value: "15+", label: "Years married, 2 kids, 1 dog" },
  { value: "5.5", label: "Handicap" },
  { value: "37", label: "Countries visited" },
  { value: "Hairline", label: "In recession" },
];

export default function Founder() {
  return (
    <section id="founder" className="border-t border-border px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <SectionLabel>The Man Behind It</SectionLabel>
        </FadeIn>

        <div className="mt-8 grid grid-cols-1 gap-12 md:grid-cols-[400px_1fr] md:gap-16">
          <FadeIn>
            <figure className="mx-auto w-full max-w-[400px]">
              <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl border border-border bg-panel">
                <Image
                  src="/Brandon.jpg"
                  alt="Brandon Blahnik on the golf course"
                  fill
                  sizes="(min-width: 768px) 400px, 100vw"
                  className="object-cover"
                  style={{ objectPosition: "25% 22%" }}
                  priority
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 65% 60% at 25% 22%, rgba(17,17,17,0) 0%, rgba(17,17,17,0.2) 55%, rgba(17,17,17,0.45) 100%)",
                  }}
                />
              </div>
              <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted">
                Brandon Blahnik / The Round
              </figcaption>
            </figure>
          </FadeIn>

          <FadeIn delay={100}>
            <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl md:text-5xl">
              I built this because I needed it.
            </h2>

            <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink-muted">
              <p>
                I moved to Austin in 2021. Career was growing, marriage was
                great — fifteen-plus years in now, two kids, and a dog — but
                somewhere in the move my people ended up scattered across the
                country. Group texts instead of Sunday rounds. Nobody warns
                you what that actually looks like: a Saturday morning, first
                tee, playing with strangers because your guys live somewhere
                else now.
              </p>
              <p>
                I&apos;ve spent my career running client success and
                post-sales teams at high-growth companies — pro sports, tech,
                financial services — the kind of work where you learn fast
                whether something you built actually holds up once the
                pressure&apos;s on. Turns out that&apos;s decent training for
                building a community, too.
              </p>
              <p>
                Golf&apos;s the one place I&apos;ve never needed an agenda. I
                play to a 5.5 — on a good week. On a bad one, ask me nothing.
                A full membership never made sense at this stage. This does.
                What I actually wanted was simpler and harder to find: my
                people, more often, doing the thing we all still love.
              </p>
              <p className="text-ink">
                The Round is what I wish existed. Not a course. Not another
                online group of strangers. A membership — and the people in
                it are what make it worth being part of.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-border bg-border sm:grid-cols-4">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col gap-1.5 bg-background px-4 py-6 text-center sm:text-left"
                >
                  <span className="font-serif text-2xl text-gold sm:text-3xl">
                    {stat.value}
                  </span>
                  <span className="text-xs leading-snug text-ink-muted">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
