import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { BrandMark } from "@/components/brand-mark";
import { PlayStoreButton } from "@/components/play-store-button";
import { footerLinks, site, whatsappHref } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface-muted">
      <div className="container-page py-12 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5" aria-label={`${site.name} — home`}>
              <BrandMark className="size-9" />
              <span className="flex flex-col leading-none">
                <span className="text-[0.9375rem] font-extrabold tracking-tight text-foreground">
                  Divya Tech
                </span>
                <span className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-brand-600 dark:text-brand-500">
                  Solutions
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-[0.8125rem] leading-relaxed text-muted-foreground">
              Affordable AI and automation for clinics, shops and growing
              businesses across Tier 2 and Tier 3 India. Makers of DocDoor and
              Focus.
            </p>

            <ul className="mt-5 flex flex-col gap-2 text-[0.8125rem] text-muted-foreground">
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-brand-700 dark:hover:text-brand-600"
                >
                  <MessageCircle aria-hidden="true" className="size-4 text-brand-500" />
                  WhatsApp {site.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phone}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-brand-700 dark:hover:text-brand-600"
                >
                  <Phone aria-hidden="true" className="size-4 text-brand-500" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 break-all transition-colors hover:text-brand-700 dark:hover:text-brand-600"
                >
                  <Mail aria-hidden="true" className="size-4 text-brand-500" />
                  {site.email}
                </a>
              </li>
              <li className="inline-flex items-start gap-2">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-500" />
                {site.address}
              </li>
            </ul>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-foreground/70">
              Quick links
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[0.8125rem] text-muted-foreground transition-colors hover:text-brand-700 dark:hover:text-brand-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/privacy"
                  className="text-[0.8125rem] text-muted-foreground transition-colors hover:text-brand-700 dark:hover:text-brand-600"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  className="text-[0.8125rem] text-muted-foreground transition-colors hover:text-brand-700 dark:hover:text-brand-600"
                >
                  Terms of Use
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-foreground/70">
              Our apps
            </h2>
            <div className="mt-4 flex flex-col gap-2.5">
              <PlayStoreButton
                href={site.docdoorPlayStoreUrl}
                appName="DocDoor"
                variant="light"
                className="w-full"
              />
              <PlayStoreButton
                href={site.focusPlayStoreUrl}
                appName="Focus: Reclaim Your Time"
                variant="light"
                className="w-full"
              />
            </div>
            <p className="mt-3 text-[0.6875rem] leading-relaxed text-muted-foreground">
              Free to download. DocDoor is free forever for doctors and patients.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-[0.75rem] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>GSTIN {site.gstin}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span>Made in Assam, India</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
