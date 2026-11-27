import {
  CalendarX2,
  CheckCircle2,
  PhoneMissed,
  Users,
  Zap,
} from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";

const problems = [
  {
    icon: PhoneMissed,
    title: "Missed calls = lost patients",
    body: "Busy line, no pickup, phone switched off, or a receptionist already helping someone else. To the patient it all looks the same, so they book elsewhere and the clinic never knows.",
  },
  {
    icon: Users,
    title: "One receptionist, one call at a time",
    body: "When 3–4 patients call in the same minute, only one gets through. Adding phone lines and staff just for peak hours costs money every month.",
  },
  {
    icon: CalendarX2,
    title: "Emergency cancellations",
    body: "Staff can't start calling patients until the clinic opens (often 9–10 AM). Patients travelling from far away arrive at a locked clinic.",
  },
];

const solutions = [
  {
    icon: CheckCircle2,
    title: "Works alongside what you already do, at no cost",
    body: "Phone and WhatsApp bookings continue unchanged; the app adds an always-open booking door.",
  },
  {
    icon: Zap,
    title: "Absorbs the overflow",
    body: "When lines are busy, patients still reach you through the app, with no extra staff or phone lines needed.",
  },
  {
    icon: CalendarX2,
    title: "Emergency cancellation in one tap",
    body: "Cancel a day in the app and every booked patient is notified instantly on their phone, before they leave home.",
  },
];

export function ProblemSolution() {
  return (
    <section
      id="docdoor"
      aria-labelledby="problem-heading"
      className="scroll-mt-24 border-y border-border bg-surface-muted py-16 sm:py-20 lg:py-24"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="The problem"
            title={
              <>
                Where bookings quietly{" "}
                <span className="text-gradient">slip away</span>
              </>
            }
            description="When the phone isn't answered, the patient doesn't wait — they call the next clinic. Three things happen in almost every busy clinic."
          />
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {problems.map(({ icon: Icon, title, body }, index) => (
            <li key={title}>
              <Reveal delay={index * 70}>
                <Card className="h-full p-6 transition-shadow duration-300 hover:shadow-lift">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="mt-4 text-[1.0625rem] font-bold leading-snug">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {body}
                  </p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-16 sm:mt-20">
          <Reveal>
            <SectionHeading
              eyebrow="How DocDoor solves it"
              title={
                <>
                  An always-open door,{" "}
                  <span className="text-gradient">not a replacement</span>
                </>
              }
              description="DocDoor doesn't ask you to change how your clinic runs. It fills the gaps your phone can't cover."
            />
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {solutions.map(({ icon: Icon, title, body }, index) => (
              <li key={title}>
                <Reveal delay={index * 70}>
                  <Card className="h-full border-brand-200/70 bg-gradient-to-b from-brand-50 to-surface p-6 transition-shadow duration-300 hover:shadow-lift dark:border-brand-300/40 dark:from-brand-100 dark:to-surface">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-700 text-white shadow-[0_8px_18px_-10px_rgba(27,94,63,0.9)] dark:bg-brand-500 dark:text-brand-900">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <h3 className="mt-4 text-[1.0625rem] font-bold leading-snug">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {body}
                    </p>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
