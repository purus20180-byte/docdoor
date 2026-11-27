import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { site } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "DocDoor — Free Doctor Appointment App for Indian Clinics | Divya Tech Solutions",
    template: "%s | Divya Tech Solutions",
  },
  description:
    "DocDoor is a free doctor appointment app for clinics in India. Patients book online 24/7 while your phone and WhatsApp bookings keep working. No commission. Plus affordable AI solutions, workflow automation and app development for small businesses in Tier 2 and Tier 3 cities.",
  keywords: [
    "doctor appointment app India",
    "clinic booking app",
    "free appointment booking app for doctors",
    "doctor appointment app for clinic",
    "online appointment booking India",
    "affordable AI solutions for small business",
    "app development Tier 2 cities",
    "business workflow automation India",
    "clinic management app India",
    "DocDoor app",
    "Divya Tech Solutions",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  applicationName: site.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title:
      "DocDoor — Never lose a patient to a missed call again | Divya Tech Solutions",
    description:
      "A free, always-open booking door for Indian clinics. Patients book online any time, day or night — your phone and WhatsApp bookings keep working exactly as they do today. No commission, no hidden charges.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DocDoor — Free doctor appointment app for Indian clinics",
    description:
      "Patients book online 24/7. Phone and WhatsApp bookings keep working. Free for doctors and patients, zero commission.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#08130e" },
  ],
  colorScheme: "light dark",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: "1 No. Chota Hapjan, Makum",
    addressLocality: "Tinsukia",
    addressRegion: "Assam",
    postalCode: "786170",
    addressCountry: "IN",
  },
  areaServed: "IN",
  knowsAbout: [
    "Doctor appointment booking",
    "Clinic management software",
    "AI solutions for small business",
    "Business workflow automation",
    "Android app development",
  ],
};

const docdoorSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "DocDoor",
  applicationCategory: "HealthApplication",
  operatingSystem: "Android",
  description:
    "DocDoor is a free doctor appointment app that lets patients book clinic appointments online 24/7 while phone and WhatsApp bookings continue as usual. No commission is charged to doctors or patients.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
  publisher: {
    "@type": "Organization",
    name: site.name,
    url: site.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body className={`${jakarta.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-700 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          {children}
        </ThemeProvider>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationSchema, docdoorSchema]),
          }}
        />
      </body>
    </html>
  );
}
