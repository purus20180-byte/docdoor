import { BadgeIndianRupee, MapPinned, MessageSquareHeart, Smartphone } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const reasons = [
  {
    icon: BadgeIndianRupee,
    title: "Affordable pricing",
    body: "Designed for small and growing businesses, not enterprise budgets. You'll always know the price before we start.",
  },
  {
    icon: MapPinned,
    title: "We understand Tier 2 & 3",
    body: "We build for patchy networks, low-end Android phones and customers who prefer a phone call or WhatsApp.",
  },
  {
    icon: Smartphone,
    title: "Proven products, live today",
    body: "DocDoor and Focus are both on Google Play. We ship real apps, not slide decks.",
  },
  {
    icon: MessageSquareHeart,
    title: "Simple, friendly support",
    body: "Plain language, on WhatsApp or a call, in the language you're comfortable with. No ticket numbers.",
  },
];

export function WhyUs() {
  return (
    <section
      id="about"
      aria-labelledby="why-heading"
      className="scroll-mt-24 border-y border-border bg-surface-muted py-16 sm:py-20 lg:py-24"
    >
      <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="Why Divya Tech Solutions"
            title={
              <>
                A local team that{" "}
                <span className="text-gradient">actually ships</span>
              </>
            }
            description="We're based in Assam and we build for the India we live in — where a clinic in Tinsukia deserves the same quality of software as one in Bengaluru."
          />
          <div className="mt-6 rounded-2xl border border-amber-400/40 bg-amber-100/70 p-4 dark:bg-amber-100/60">
            <p className="text-[0.8125rem] leading-relaxed text-amber-600">
              <strong className="font-bold">Our promise:</strong> if a simpler,
              cheaper option solves your problem, we'll tell you. We'd rather
              earn a long-term customer than a one-time invoice.
            </p>
          </div>
        </Reveal>

        <ul className="grid gap-3 sm:grid-cols-2">
          {reasons.map(({ icon: Icon, title, body }, index) => (
            <li key={title}>
              <Reveal delay={index * 70}>
                <div className="h-full rounded-2xl border border-border bg-surface p-5 shadow-soft">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-100 text-brand-700 dark:bg-brand-200 dark:text-brand-800">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="mt-3.5 text-[0.9375rem] font-bold leading-snug">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted-foreground">
                    {body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
