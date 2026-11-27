import {
  ArrowRight,
  Bot,
  Globe,
  Rocket,
  Smartphone,
  Workflow,
} from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Bot,
    title: "AI Solutions",
    body: "Chatbots, AI assistants and smart automation for customer queries — answering the same questions your staff answer fifty times a day.",
  },
  {
    icon: Workflow,
    title: "Business Workflow Automation",
    body: "Bookings, reminders, follow-ups and lead management, connected so nothing depends on someone remembering.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    body: "Android apps like DocDoor and Focus, built for your business and published on Google Play.",
  },
  {
    icon: Globe,
    title: "Website Development",
    body: "Fast, affordable websites that get your business online and found — built to load on slow connections.",
  },
  {
    icon: Rocket,
    title: "Digital Launch Support",
    body: "Help for new businesses going online for the first time: what to set up, in what order, and what to skip.",
  },
];

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Our services"
            title={
              <>
                Affordable technology for businesses ready to{" "}
                <span className="text-gradient">launch and grow</span>
              </>
            }
            description="Built for Tier 2 and Tier 3 India — where a good website and a working booking system shouldn't cost a big-city budget."
          />
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, body }, index) => (
            <li key={title} className={index === 0 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <Reveal delay={index * 60}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lift">
                  <div
                    aria-hidden="true"
                    className="absolute -right-8 -top-8 size-24 rounded-full bg-brand-100/70 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-brand-200/40"
                  />
                  <span className="relative inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-700 to-brand-500 text-white shadow-[0_10px_20px_-12px_rgba(27,94,63,0.9)]">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="relative mt-4 text-[1.0625rem] font-bold leading-snug">
                    {title}
                  </h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                    {body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}

          <li className="sm:col-span-2 lg:col-span-1">
            <Reveal delay={300}>
              <div className="flex h-full flex-col justify-between gap-5 rounded-2xl bg-gradient-to-br from-brand-700 to-brand-500 p-6 text-white shadow-[0_20px_40px_-24px_rgba(27,94,63,0.9)]">
                <div>
                  <h3 className="text-[1.0625rem] font-bold leading-snug">
                    Not sure what you need?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    Tell us how your business runs today. We'll suggest the
                    smallest thing that fixes the biggest problem — and say so
                    if you don't need us yet.
                  </p>
                </div>
                <Button
                  asChild
                  variant="amber"
                  className="w-full justify-center sm:w-auto"
                >
                  <a href="#contact">
                    Get a free consultation
                    <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </Reveal>
          </li>
        </ul>
      </div>
    </section>
  );
}
