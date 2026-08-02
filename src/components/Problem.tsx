import FadeIn from "./FadeIn";
import SectionLabel from "./SectionLabel";

export default function Problem() {
  return (
    <section id="problem" className="border-t border-border px-6 pt-24 pb-8 md:pt-32 md:pb-10">
      <div className="mx-auto max-w-3xl">
        <FadeIn>
          <SectionLabel>The Problem</SectionLabel>
          <div className="space-y-6 text-lg leading-relaxed text-ink-muted md:text-xl">
            <p>
              The golf trip you talk about every year and never actually
              book. A group chat that&apos;s gone quiet. A calendar full of
              meetings and not one real conversation. Somewhere between your
              20s and now, the friendships that used to happen on their own
              just stopped — and so did the plans to keep them alive.
            </p>
            <p>
              You&apos;re not looking for a hobby. You&apos;re not looking
              for a networking event with a dress code. You&apos;re looking
              for your people. And you want to find them on a golf course.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
