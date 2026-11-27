"use client";

import * as React from "react";
import { CheckCircle2, Loader2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { site, whatsappHref } from "@/lib/site";

const needs = [
  "DocDoor for my clinic",
  "DocDoor for my hospital",
  "AI solutions",
  "Workflow automation",
  "App/Website development",
  "Other",
];

type Status = "idle" | "submitting" | "success";

export function Contact() {
  const [status, setStatus] = React.useState<Status>("idle");
  const [need, setNeed] = React.useState<string>("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("submitting");

    // No backend yet: hand the enquiry to the visitor's mail app so nothing is
    // silently lost. Swap this for a fetch() to your API/Formspree endpoint.
    const lines = [
      `Name: ${data.get("name") ?? ""}`,
      `Business: ${data.get("business") ?? ""}`,
      `Phone: ${data.get("phone") ?? ""}`,
      `City: ${data.get("city") ?? ""}`,
      `Needs help with: ${need || "(not selected)"}`,
      "",
      `${data.get("message") ?? ""}`,
    ];

    const subject = encodeURIComponent(
      `Website enquiry — ${data.get("name") ?? "New enquiry"}`,
    );
    const body = encodeURIComponent(lines.join("\n"));

    window.setTimeout(() => {
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      form.reset();
      setNeed("");
    }, 500);
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title={
              <>
                Tell us what's not working.{" "}
                <span className="text-gradient">We'll tell you what will.</span>
              </>
            }
            description="A free 15-minute conversation, no obligation. We reply on WhatsApp or by phone — whichever is easier for you."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          <Reveal>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-7"
              aria-describedby="contact-form-note"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="name">
                    Name <span className="text-amber-600">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder="Your full name"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="business">Business name</Label>
                  <Input
                    id="business"
                    name="business"
                    autoComplete="organization"
                    placeholder="Clinic, shop or company"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="phone">
                    Phone <span className="text-amber-600">*</span>
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    placeholder="10-digit mobile number"
                    pattern="[0-9+\s-]{10,15}"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    name="city"
                    autoComplete="address-level2"
                    placeholder="e.g. Tinsukia"
                  />
                </div>

                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <Label htmlFor="need">What do you need help with?</Label>
                  <Select value={need} onValueChange={setNeed} name="need">
                    <SelectTrigger id="need" aria-label="What do you need help with?">
                      <SelectValue placeholder="Choose an option" />
                    </SelectTrigger>
                    <SelectContent>
                      {needs.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us a little about your business and what you'd like to fix."
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button
                  type="submit"
                  size="lg"
                  disabled={status === "submitting"}
                  className="w-full sm:w-auto"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 aria-hidden="true" className="animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send aria-hidden="true" />
                      Send enquiry
                    </>
                  )}
                </Button>
                <p
                  id="contact-form-note"
                  className="text-xs leading-relaxed text-muted-foreground"
                >
                  We only use your details to reply to this enquiry.
                </p>
              </div>

              <div aria-live="polite" className="min-h-0">
                {status === "success" ? (
                  <p className="mt-4 flex items-start gap-2 rounded-xl border border-brand-200 bg-brand-50 p-3 text-[0.8125rem] font-medium text-brand-800 dark:border-brand-300 dark:bg-brand-100 dark:text-brand-800">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                    Your email app should have opened with the details filled in.
                    If it didn't, message us on WhatsApp instead — we'll reply
                    quickly.
                  </p>
                ) : null}
              </div>
            </form>
          </Reveal>

          <Reveal delay={80}>
            <div className="flex h-full flex-col gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3.5 rounded-2xl bg-gradient-to-br from-brand-700 to-brand-500 p-5 text-white shadow-[0_18px_36px_-22px_rgba(27,94,63,0.9)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/15">
                  <MessageCircle aria-hidden="true" className="size-5" />
                </span>
                <span>
                  <span className="block text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-white/70">
                    Fastest reply
                  </span>
                  <span className="mt-0.5 block text-[0.9375rem] font-bold">
                    Chat on WhatsApp
                  </span>
                  <span className="mt-0.5 block text-[0.8125rem] text-white/75">
                    {site.whatsapp}
                  </span>
                </span>
              </a>

              <a
                href={`tel:${site.phone}`}
                className="flex items-start gap-3.5 rounded-2xl border border-border bg-surface p-5 shadow-soft transition-colors hover:border-brand-300"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700 dark:bg-brand-200 dark:text-brand-800">
                  <Phone aria-hidden="true" className="size-5" />
                </span>
                <span>
                  <span className="block text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    Call us
                  </span>
                  <span className="mt-0.5 block text-[0.9375rem] font-bold text-foreground">
                    {site.phone}
                  </span>
                  <span className="mt-0.5 block text-[0.8125rem] text-muted-foreground">
                    Mon–Sat, 10 AM – 7 PM IST
                  </span>
                </span>
              </a>

              <a
                href={`mailto:${site.email}`}
                className="flex items-start gap-3.5 rounded-2xl border border-border bg-surface p-5 shadow-soft transition-colors hover:border-brand-300"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700 dark:bg-brand-200 dark:text-brand-800">
                  <Mail aria-hidden="true" className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    Email
                  </span>
                  <span className="mt-0.5 block break-all text-[0.9375rem] font-bold text-foreground">
                    {site.email}
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-3.5 rounded-2xl border border-border bg-surface-muted p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface text-brand-700 shadow-soft dark:text-brand-600">
                  <MapPin aria-hidden="true" className="size-5" />
                </span>
                <span>
                  <span className="block text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    Office
                  </span>
                  <span className="mt-0.5 block text-[0.8125rem] leading-relaxed text-foreground/85">
                    {site.address}
                  </span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
