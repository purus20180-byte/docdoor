import {
  BellRing,
  Building2,
  CalendarCheck2,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Eye,
  HeartPulse,
  MapPin,
  PhoneCall,
  Repeat2,
  Search,
  ShieldOff,
  SlidersHorizontal,
  Stethoscope,
  Timer,
  UserCog,
  Users,
  Wallet,
} from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Feature = { icon: React.ElementType; title: string; body: string };

const patientFeatures: Feature[] = [
  {
    icon: MapPin,
    title: "Find doctors near you",
    body: "See clinics around your location, with the address, fee and timings you need before you step out.",
  },
  {
    icon: CalendarCheck2,
    title: "Book any time, 24/7",
    body: "No waiting on the phone. Pick a slot whenever it suits you — even at night or on a Sunday.",
  },
  {
    icon: BellRing,
    title: "Instant cancellation alerts",
    body: "If the clinic cancels, you get a notification on your phone straight away — before you leave home.",
  },
  {
    icon: Clock3,
    title: "Request urgent appointments",
    body: "Need to be seen soon? Request a visit 3 to 12 hours from now and the doctor approves or declines.",
  },
  {
    icon: Repeat2,
    title: "Free follow-up visits",
    body: "Come back free of charge within the doctor's follow-up window — no second fee for the same problem.",
  },
  {
    icon: PhoneCall,
    title: "Phone bookings in one place",
    body: "Booked by phone or walked in with your registered number? See it under My Appointments → Offline.",
  },
];

const doctorFeatures: Feature[] = [
  {
    icon: Stethoscope,
    title: "Simple clinic setup",
    body: "Add your clinic address, GPS location, consultation fee and follow-up days limit. That's it.",
  },
  {
    icon: CalendarDays,
    title: "Flexible availability",
    body: "Day-wise timings that repeat weekly and stay bookable 4 weeks ahead, or exact dates within the next 30 days.",
  },
  {
    icon: Timer,
    title: "Follow-up-only hours",
    body: "Reserve quiet hours for free follow-ups, then switch them off during rush hours to keep slots for paid first visits.",
  },
  {
    icon: Clock3,
    title: "Urgent requests you control",
    body: "Approve or reject urgent requests. If you don't respond 3 hours before the slot, it's auto-rejected for you.",
  },
  {
    icon: SlidersHorizontal,
    title: "Optional buffer minutes",
    body: "Add breathing room between patients for rest, notes or a quick chai — your choice, per schedule.",
  },
  {
    icon: ClipboardList,
    title: "One ordered queue",
    body: "Online and walk-in/phone bookings sit in a single queue, so nobody is served out of turn.",
  },
  {
    icon: CheckCircle2,
    title: "My Schedule view",
    body: "Mark each visit Completed, Cancelled, No Show or Late Cancel, and download monthly reports.",
  },
  {
    icon: ShieldOff,
    title: "Block repeat no-shows",
    body: "Stop a number from booking again after repeated no-shows — and unblock it later if you change your mind.",
  },
  {
    icon: Search,
    title: "Search any mobile number",
    body: "Pull up a patient's full appointment history, online and offline, in one search.",
  },
  {
    icon: Wallet,
    title: "Free, no commission",
    body: "No cut from you or your patient. Fees are collected in person at the clinic, exactly as usual.",
  },
];

const hospitalFeatures: Feature[] = [
  {
    icon: Building2,
    title: "One account, many doctors",
    body: "A single hospital account manages a whole pool of doctors under one roof.",
  },
  {
    icon: UserCog,
    title: "Admin-managed schedules",
    body: "The hospital admin creates and manages time schedules for every doctor from one place.",
  },
  {
    icon: Users,
    title: "Profiles handled centrally",
    body: "The admin keeps every doctor's profile up to date — fees, timings and clinic details.",
  },
  {
    icon: Eye,
    title: "Read-only for doctors",
    body: "Doctors see hospital appointments without worrying about administration or double-booking.",
  },
  {
    icon: HeartPulse,
    title: "Hospital Invitations & My Hospital",
    body: "Linked doctors see hospital appointments alongside their own clinic, in familiar views.",
  },
  {
    icon: ClipboardList,
    title: "Centralised front desk",
    body: "Reception manages online and walk-in bookings for all doctors from a single screen.",
  },
];

function FeatureGrid({ features }: { features: Feature[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {features.map(({ icon: Icon, title, body }, index) => (
        <li key={title}>
          <Reveal delay={Math.min(index, 5) * 45}>
            <div className="group h-full rounded-2xl border border-border bg-surface p-5 transition-colors duration-300 hover:border-brand-300 hover:bg-brand-50/60 dark:hover:bg-brand-100/60">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-brand-100 text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white dark:bg-brand-200 dark:text-brand-800 dark:group-hover:bg-brand-500 dark:group-hover:text-brand-900">
                <Icon aria-hidden="true" className="size-[1.05rem]" />
              </span>
              <h3 className="mt-3 text-[0.9375rem] font-bold leading-snug">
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
  );
}

export function DocDoorAudiences() {
  return (
    <section
      id="docdoor-for-everyone"
      aria-labelledby="audiences-heading"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="DocDoor for everyone"
            title={
              <>
                One app, three very different{" "}
                <span className="text-gradient">days made easier</span>
              </>
            }
            description="Patients get a door that's always open. Doctors get their time back. Hospitals get one screen for the whole front desk."
          />
        </Reveal>

        <Tabs defaultValue="patients" className="mt-9">
          <TabsList aria-label="Choose who you are">
            <TabsTrigger value="patients">
              <HeartPulse aria-hidden="true" />
              Patients
            </TabsTrigger>
            <TabsTrigger value="doctors">
              <Stethoscope aria-hidden="true" />
              Doctors
            </TabsTrigger>
            <TabsTrigger value="hospitals">
              <Building2 aria-hidden="true" />
              Hospitals
            </TabsTrigger>
          </TabsList>

          <TabsContent value="patients">
            <p className="mb-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              For anyone who has ever called a clinic five times and still not
              got through.
            </p>
            <FeatureGrid features={patientFeatures} />
          </TabsContent>

          <TabsContent value="doctors">
            <p className="mb-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              For solo practitioners and clinic doctors who want control without
              extra software to learn.
            </p>
            <FeatureGrid features={doctorFeatures} />
          </TabsContent>

          <TabsContent value="hospitals">
            <p className="mb-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              For multi-doctor hospitals where the front desk runs the day and
              doctors just want to see patients.
            </p>
            <FeatureGrid features={hospitalFeatures} />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
