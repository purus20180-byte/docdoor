import {
  CalendarRange,
  ClipboardCheck,
  MapPinned,
  SlidersHorizontal,
} from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const steps = [
  {
    icon: MapPinned,
    title: "Add clinic details",
    body: "Address, GPS location, consultation fee and follow-up days limit. Takes a few minutes.",
  },
  {
    icon: CalendarRange,
    title: "Set availability",
    body: "Choose day-wise timings that repeat weekly, or exact dates within the next 30 days.",
  },
  {
    icon: SlidersHorizontal,
    title: "Manage slots",
    body: "Open urgent slots, mark follow-up-only hours, add buffer minutes, and clear empty slots.",
  },
  {
    icon: ClipboardCheck,
    title: "Run your daily schedule",
    body: "One ordered queue for online and walk-in visits. Mark each visit and download monthly reports.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="scroll-mt-24 border-y border-border bg-surface-muted py-16 sm:py-20 lg:py-24"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title={
              <>
                Set up once. Then just{" "}
                <span className="text-gradient">run your clinic</span>.
              </>
            }
            description="Four steps for doctors. No training, no manual, no IT person needed."
          />
        </Reveal>

        <ol className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* connector line on large screens */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-brand-300 to-transparent lg:block"
          />
          {steps.map(({ icon: Icon, title, body }, index) => (
            <li key={title} className="relative">
              <Reveal delay={index * 80}>
                <div className="flex flex-col items-start lg:items-center lg:text-center">
                  <div className="relative">
                    <span className="grid size-14 place-items-center rounded-2xl border border-brand-200 bg-surface text-brand-700 shadow-soft dark:border-brand-300 dark:text-brand-600">
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <span className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-brand-700 text-[0.6875rem] font-extrabold text-white ring-4 ring-surface-muted dark:bg-brand-500 dark:text-brand-900">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[0.9375rem] font-bold">
                    <span className="sr-only">Step {index + 1}: </span>
                    {title}
                  </h3>
                  <p className="mt-1.5 max-w-xs text-[0.8125rem] leading-relaxed text-muted-foreground">
                    {body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
