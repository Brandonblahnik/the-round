import RequestInvitationButton from "./RequestInvitationButton";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1709525617237-778500c895a8?auto=format&fit=crop&w=2400&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-background/30" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl md:text-6xl">
          You never lost the love for the game. Just the people to play it
          with.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
          Not a golf club. Not a travel company. A private community of men
          who use the game to build something that lasts.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <RequestInvitationButton className="inline-block w-full bg-gold px-8 py-3.5 text-center font-mono text-xs uppercase tracking-[0.15em] text-background transition-[filter] hover:brightness-90 sm:w-auto">
            Request an Invitation
          </RequestInvitationButton>
          <a
            href="#experience"
            className="inline-block w-full border border-ink-muted/40 px-8 py-3.5 text-center font-mono text-xs uppercase tracking-[0.15em] text-ink transition-colors hover:border-gold hover:text-gold sm:w-auto"
          >
            See What&apos;s Inside
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-ink-muted">
        <div className="h-10 w-px animate-pulse bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
}
