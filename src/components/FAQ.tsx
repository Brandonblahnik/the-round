"use client";

import { useState } from "react";
import FadeIn from "./FadeIn";
import SectionLabel from "./SectionLabel";

const FAQS = [
  {
    q: "What exactly is The Round?",
    a: "A private membership community for accomplished men who use golf as the vehicle for real friendship and connection. Not a golf club. Not a travel company. A curated group of guys who show up for each other on and off the course.",
  },
  {
    q: "Who is this for?",
    a: "Men in their 30s and 40s who love golf, have built a good life, and somewhere along the way lost the standing group of friends to play it with. Professionals, husbands, dads — guys who are done with surface-level networking and ready for something real.",
  },
  {
    q: "How does membership work?",
    a: "Annual membership covers access to the community, curation, and ongoing programming. Experiences — green fees, travel, lodging — are priced separately at cost so everyone pays their fair share. No hidden fees, no subsidizing people who show up more than you do.",
  },
  {
    q: "Is everyone accepted?",
    a: "No. Every member is vetted. We're building a specific kind of community and that requires being deliberate about who's in it. The application process is a conversation, not a form.",
  },
  {
    q: "Where is The Round based?",
    a: "We're launching in Austin, Texas with national ambitions. If you're not in Austin but want to bring The Round to your city, mention it when you apply.",
  },
  {
    q: "What's the time commitment?",
    a: "Show up when you can. There's no minimum. That said — the more you put in, the more you get out. The members who get the most out of The Round are the ones who actually show up.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-border">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 py-6 text-left"
      >
        <span className="font-serif text-lg text-ink sm:text-xl">{q}</span>
        <span
          className={`relative h-4 w-4 shrink-0 text-gold transition-transform duration-300 ${
            open ? "rotate-45" : ""
          }`}
        >
          <span className="absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 bg-gold" />
          <span className="absolute left-1/2 top-1/2 h-4 w-px -translate-x-1/2 -translate-y-1/2 bg-gold" />
        </span>
      </button>
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pb-6 leading-relaxed text-ink-muted">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="border-t border-border px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <FadeIn>
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl md:text-5xl">
            Questions you may have.
          </h2>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="mt-12 border-t border-border">
            {FAQS.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
