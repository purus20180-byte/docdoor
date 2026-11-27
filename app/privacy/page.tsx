import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Divya Tech Solutions collects, uses and protects your information across DocDoor, Focus and our website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      updated="Last updated: {{LAST_UPDATED_DATE}}"
      intro="This policy explains what information Divya Tech Solutions collects through our website, the DocDoor app and the Focus app, why we collect it, and the choices you have. We've kept it in plain language on purpose."
      sections={[
        {
          heading: "Who we are",
          body: [
            `${site.name} ("we", "us") operates ${site.domain}, the DocDoor app and the Focus app. Our registered office is ${site.address}.`,
            "If you have any question about this policy, write to us at {{EMAIL}}.",
          ],
        },
        {
          heading: "Information we collect",
          body: [
            "Website: if you use the contact form, we receive the name, business name, phone number, city, the option you selected and your message. We use this only to reply to your enquiry.",
            "DocDoor (patients): your name, mobile number, and the appointments you book. If you book a walk-in or phone appointment with a clinic, that clinic may add your name, number, address and reason for visit with your permission.",
            "DocDoor (doctors and hospitals): clinic details, clinic address, GPS location, consultation fee, follow-up window, availability and appointment records.",
            "Focus: the apps you choose to limit, your daily limits, focus sessions and timer settings. These stay on your device unless you explicitly enable a backup feature.",
            "Technical: standard server logs such as IP address, browser type and pages visited, used for security and to keep the site working.",
          ],
        },
        {
          heading: "How we use information",
          body: [
            "To create and manage your account and appointments.",
            "To send appointment confirmations, reminders and cancellation notices.",
            "To show patients nearby clinics and to show doctors their daily schedule.",
            "To reply to enquiries submitted through this website.",
            "To keep the service secure, prevent abuse and fix bugs.",
          ],
        },
        {
          heading: "What we never do",
          body: [
            "We do not sell your personal information.",
            "We do not charge doctors or patients a commission on appointments.",
            "We do not use your health-related appointment details for advertising.",
          ],
        },
        {
          heading: "Sharing with clinics",
          body: [
            "When you book an appointment, the clinic you chose receives the details needed to see you: your name, mobile number and the reason for your visit. Clinics are independent businesses and handle that information under their own privacy practices.",
          ],
        },
        {
          heading: "Service providers",
          body: [
            "We use trusted third parties for hosting, notifications and analytics. They only process data on our instructions and are bound by confidentiality obligations.",
          ],
        },
        {
          heading: "Data retention",
          body: [
            "We keep appointment records for as long as your account is active, and afterwards only as long as required for legal, tax or dispute-resolution purposes.",
          ],
        },
        {
          heading: "Your rights",
          body: [
            "You can ask us to show you the information we hold about you, correct it, or delete your account and associated data.",
            "To make a request, email {{EMAIL}} from the number or address registered with us. We respond within 30 days.",
          ],
        },
        {
          heading: "Children",
          body: [
            "DocDoor and Focus are not intended for children under 13. If a child's appointment is booked, it must be booked by a parent or guardian.",
          ],
        },
        {
          heading: "Security",
          body: [
            "We use encryption in transit, access controls and least-privilege access for our team. No system is perfectly secure, but we take these obligations seriously and review them regularly.",
          ],
        },
        {
          heading: "Changes to this policy",
          body: [
            "If we make a material change, we will update the date at the top of this page and, where appropriate, notify you in the app.",
          ],
        },
        {
          heading: "Contact",
          body: [
            "Email: {{EMAIL}}",
            "Phone: {{PHONE}}",
            "WhatsApp: {{WHATSAPP_NUMBER}}",
            `Post: ${site.address}`,
          ],
        },
      ]}
    />
  );
}
