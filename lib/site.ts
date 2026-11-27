/**
 * Central place for every detail you may want to change later.
 *
 * Anything wrapped in double curly braces is a PLACEHOLDER — search the
 * project for "{{" to find them all and replace with real values.
 */
export const site = {
  name: "Divya Tech Solutions",
  shortName: "Divya Tech",
  domain: "divyatechsolutions.in",
  url: "https://divyatechsolutions.in",
  tagline:
    "Affordable AI and automation for businesses in Tier 2 and Tier 3 India.",
  description:
    "Divya Tech Solutions brings AI solutions and business workflow automation to clinics, shops and growing businesses across Tier 2 and Tier 3 India — at prices that make sense. Makers of DocDoor, the free doctor appointment app.",

  // ── Contact ─────────────────────────────────────────────────────────────
  email: "support.docdoor@gmail.com",
  /** Digits only, with country code — used to build the wa.me link. */
  whatsapp: "918011861495",
  /** Human-readable form shown on the page. */
  whatsappDisplay: "+91 80118 61495",

  // ── App store links ─────────────────────────────────────────────────────
  docdoorPlayStoreUrl:
    "https://play.google.com/store/apps/details?id=com.app.docdoor&pli=1",
  focusPlayStoreUrl: "{{FOCUS_PLAYSTORE_URL}}",

  // ── Company details (from the DocDoor onboarding guide) ─────────────────
  address: "1 No. Chota Hapjan, Makum, Tinsukia, Assam 786170",
  gstin: "18DKVPS9225R1ZN",
} as const;

export const mailtoHref = `mailto:${site.email}`;
export const whatsappHref = `https://wa.me/${site.whatsapp}`;

export const navLinks = [
  { label: "DocDoor", href: "#docdoor" },
  { label: "Focus", href: "#focus" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const footerLinks = [
  { label: "DocDoor", href: "#docdoor" },
  { label: "Focus", href: "#focus" },
  { label: "Services", href: "#services" },
  { label: "Why us", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const legalLinks = [
  { label: "DocDoor Privacy Policy", href: "/privacy" },
  { label: "Focus Privacy Policy", href: "/privacy/focus" },
  { label: "Delete your account", href: "/delete-account" },
  { label: "Terms of Use", href: "/terms" },
] as const;
