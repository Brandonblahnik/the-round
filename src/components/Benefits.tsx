import FadeIn from "./FadeIn";
import SectionLabel from "./SectionLabel";
import { CourseFlagIcon, GolfBallIcon, NetworkIcon } from "./icons";

const CARDS = [
  {
    title: "The People",
    Icon: GolfBallIcon,
    copy: "Every member is vetted and vouched for. We curate the membership as carefully as the experiences — because who you play with is the whole point. You'll never wonder if the guy across the fairway is worth knowing.",
  },
  {
    title: "The Experiences",
    Icon: CourseFlagIcon,
    copy: "Curated golf experiences at courses worth traveling for — with people worth traveling with. Every detail handled. You just show up and play.",
  },
  {
    title: "The Community",
    Icon: NetworkIcon,
    copy: "The round ends. The connection doesn't. Between experiences, The Round keeps you plugged into a community of men who get it — through a private platform, local touchpoints, and the kind of group chat that actually has something worth reading.",
  },
];

export default function Benefits() {
  return (
    <section id="experience" className="border-t border-border px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <SectionLabel>What You Get</SectionLabel>
          <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl md:text-5xl">
            Everything you need. Nothing you don&apos;t.
          </h2>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CARDS.map(({ title, Icon, copy }, i) => (
            <FadeIn key={title} delay={i * 100}>
              <div className="flex h-full flex-col gap-6 rounded-xl border border-border bg-panel p-8">
                <div className="h-10 w-10 text-ink">
                  <Icon />
                </div>
                <h3 className="font-serif text-xl text-ink">{title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {copy}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
