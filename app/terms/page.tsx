import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms that apply when you use the Divya Tech Solutions website, the DocDoor app and the Focus app.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      currentPath="/terms"
      eyebrow="Legal"
      title="Terms of Use"
      updated="Last updated: {{LAST_UPDATED_DATE}}"
      intro="These terms apply to this website and to the DocDoor and Focus apps. By using them, you agree to what is written below. If something is not clear, ask us before you rely on it."
      contactEmail={site.email}
      sections={[
        {
          heading: "About these terms",
          body: [
            `These terms are between you and ${site.name}, ${site.address}.`,
            "If you use the service on behalf of a clinic or hospital, you confirm you are authorised to accept these terms for that organisation.",
          ],
        },
        {
          heading: "DocDoor is a booking tool, not medical advice",
          body: [
            "DocDoor helps patients find clinics and book appointments. It does not provide medical advice, diagnosis or treatment, and it does not verify the clinical qualifications of every doctor.",
            "The doctor-patient relationship is between you and the clinic. Any consultation fee is paid directly to the clinic, in person, as usual.",
          ],
        },
        {
          heading: "Free to use",
          body: [
            "DocDoor is free for patients and for doctors. We do not take a commission from either side.",
            "We may introduce optional paid features in future. If we do, they will be clearly labelled and entirely optional.",
          ],
        },
        {
          heading: "Your responsibilities",
          groups: [
            {
              label: "As a user",
              items: [
                "Give accurate information — correct name, working mobile number and a real reason for the visit.",
                "Attend the appointments you book, or cancel in the app so the slot can go to someone else.",
                "Do not book on someone else's behalf without their permission.",
                "Do not use the service to send spam, scrape data, or attempt to break security.",
              ],
            },
          ],
        },
        {
          heading: "Clinic responsibilities",
          groups: [
            {
              label: "As a clinic or hospital",
              items: [
                "Keep clinic details, fees and availability up to date.",
                "Honour confirmed appointments, and cancel a day in the app as early as possible so patients are notified before they travel.",
                "Collect fees in person and issue receipts as required by law.",
                "Handle patient information in line with applicable Indian law, including the Digital Personal Data Protection Act, 2023.",
              ],
            },
          ],
        },
        {
          heading: "Cancellations and no-shows",
          body: [
            "Clinics may cancel appointments, including in emergencies. Patients are notified in the app.",
            "Repeated no-shows may result in a mobile number being blocked from booking with that clinic. The clinic can unblock the number later.",
          ],
        },
        {
          heading: "Focus app",
          body: [
            "Focus helps you limit your own screen time. It relies on Android accessibility and usage-access permissions that you grant, and you can revoke them at any time in your phone settings.",
            "Focus is a self-management tool. It is not a parental-control or enterprise device-management product.",
          ],
        },
        {
          heading: "Our services for businesses",
          body: [
            "Quotes, scope and delivery timelines for AI solutions, automation, app development and website work are agreed separately in writing before work begins.",
            "Unless agreed otherwise, intellectual property in custom work transfers to you on full payment.",
          ],
        },
        {
          heading: "Availability",
          body: [
            "We work to keep the service running, but we cannot promise uninterrupted availability. Maintenance, network problems and third-party outages can happen.",
          ],
        },
        {
          heading: "Limitation of liability",
          body: [
            "To the extent permitted by law, we are not liable for indirect or consequential losses, or for losses arising from a clinic's own acts or omissions.",
            "Nothing in these terms limits liability that cannot be limited under Indian law.",
          ],
        },
        {
          heading: "Governing law",
          body: [
            "These terms are governed by the laws of India. Courts in Assam have exclusive jurisdiction.",
          ],
        },
        {
          heading: "Company details",
          body: [
            `Registered office: ${site.address}.`,
            `GSTIN: ${site.gstin}.`,
          ],
        },
      ]}
    />
  );
}
