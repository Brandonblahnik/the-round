import FadeIn from "./FadeIn";
import RequestInvitationButton from "./RequestInvitationButton";
import SectionLabel from "./SectionLabel";

export default function FoundingMember() {
  return (
    <section
      id="founding-member"
      className="border-t border-border bg-panel px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-3xl text-center">
        <FadeIn>
          <div className="flex justify-center">
            <SectionLabel>Founding Membership</SectionLabel>
          </div>
          <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl md:text-5xl">
            The founding members write the first chapter.
          </h2>
          <div className="mx-auto mt-8 max-w-2xl space-y-6 text-lg leading-relaxed text-ink-muted">
            <p>
              The Round is in its earliest days. We&apos;re looking for a
              small group of founding members in Austin who want to help
              shape what this becomes — not just consume it. Founding members
              set the culture, influence the experiences, and lock in a rate
              that will never be available again.
            </p>
            <p>
              Spots are limited. Membership is by invitation only. If this
              sounds like you, start here.
            </p>
          </div>

          <RequestInvitationButton className="mt-10 inline-block bg-gold px-10 py-4 font-mono text-xs uppercase tracking-[0.15em] text-background transition-[filter] hover:brightness-90">
            Request an Invitation
          </RequestInvitationButton>
        </FadeIn>
      </div>
    </section>
  );
}
