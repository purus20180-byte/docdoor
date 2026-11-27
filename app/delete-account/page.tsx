import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete Your DocDoor Account",
  description:
    "How to permanently delete your DocDoor account, what happens to your data, and how to request deletion if you cannot access the app.",
  alternates: { canonical: "/delete-account" },
};

export default function DeleteAccountPage() {
  return (
    <LegalPage
      currentPath="/delete-account"
      eyebrow="Account"
      title="Delete your account"
      subtitle="DocDoor — account deletion guide"
      updated="DocDoor v1.1"
      intro="DocDoor allows you to permanently delete your account at any time. This guide explains how to delete your account, what happens to your data, and how to contact us if you need assistance. Account deletion is permanent and cannot be undone — all your data, appointments and profile information will be removed from DocDoor."
      contactEmail={site.email}
      sections={[
        {
          heading: "Method 1 — delete in the app (recommended)",
          groups: [
            {
              label: "Steps",
              items: [
                "Open the DocDoor app and log in with your credentials if needed.",
                "Tap the profile icon, usually in the bottom navigation bar or the top-right corner.",
                "Look for “Settings”, “Account” or “Profile Settings” in the menu.",
                "Scroll down to the “Delete Account” or “Remove Account” button, usually in red text or a warning section.",
                "Read the confirmation dialog carefully, then tap “Delete” or “Confirm”.",
                "Enter your password or verify your phone number if asked, for security.",
                "You will be logged out and returned to the login screen. Your account is now permanently deleted.",
              ],
            },
          ],
        },
        {
          heading: "Method 2 — request via Google Play",
          body: [
            "If you cannot access the app, you can request account deletion through the Google Play Store:",
          ],
          groups: [
            {
              label: "Steps",
              items: [
                "Open the Google Play Store and search for “DocDoor”.",
                "Tap the app, then “About this app”.",
                "Tap the three-dot menu and select “Report an issue”.",
                "Request account deletion with your email address.",
                "We will process your request within 30 days.",
              ],
            },
          ],
        },
        {
          heading: "Method 3 — contact support",
          body: [
            `Email ${site.email} with the subject “Account Deletion Request”. Include your registered email address and full name.`,
          ],
        },
        {
          heading: "What happens when you delete your account",
          groups: [
            {
              label: "Deleted immediately",
              items: [
                "Your account profile (name, email, phone number).",
                "Profile photo and uploaded images.",
                "Authentication tokens and session data.",
                "Local app data on your device.",
                "Device tokens (push notification access).",
              ],
            },
            {
              label: "Appointment data",
              items: [
                "Future appointments are cancelled.",
                "Doctors and hospitals are notified of cancellations.",
                "Past appointment records are anonymised, not deleted, for medical record retention.",
                "Any consultation fees already paid are non-refundable.",
              ],
            },
            {
              label: "Retained for compliance",
              items: [
                "Medical and healthcare compliance, per medical council regulations.",
                "Financial audit trails (payment records, anonymised).",
                "Fraud prevention and security.",
                "Duration: up to 7 years as per Indian regulations.",
              ],
            },
          ],
          note: {
            tone: "warn",
            text: "Even after account deletion, anonymised appointment history may be retained for legal compliance. Personal identifiers (name, email, phone) are removed.",
          },
        },
        {
          heading: "What you cannot recover",
          groups: [
            {
              label: "Permanent",
              items: [
                "Account credentials — you cannot re-register with the same email immediately; you may register again after 30 days.",
                "Appointment history — cannot be recovered, though you can request records for medical purposes.",
                "Reviews and ratings — deleted permanently, and doctors lose your feedback.",
                "Profile photos — deleted from servers, though backups may exist in line with our privacy policy.",
                "Saved doctors and favourites — all deleted; you start fresh after re-registration.",
              ],
            },
          ],
        },
        {
          heading: "Frequently asked questions",
          groups: [
            {
              label: "Common questions",
              items: [
                "Can I recover my deleted account? No. Deletion is permanent, but you can create a new account after 30 days using the same email address.",
                "Will my appointments be cancelled? Yes. All future appointments are cancelled and the assigned doctors are notified. If you are a doctor, patients who booked with you are also notified.",
                "Will I get a refund? No. Consultation fees and paid services are non-refundable, though you can cancel individual appointments before deletion under the cancellation policy.",
                "How long does deletion take? It is processed immediately in the app, but it may take 24–48 hours for all associated data to be fully removed from backup systems.",
                "Will my identity documents be deleted? For doctors, Aadhaar and medical certificates are removed from your profile immediately, though anonymised records may be retained for 7 years for medical council compliance.",
                "Can I delete my account if I am a doctor with active appointments? Yes, but all active appointments will be cancelled. Notify your patients beforehand and ensure continuity of their care.",
                "Will my data be shared with third parties after deletion? No. Firebase and Google services stop receiving your device tokens immediately.",
                "Can I export my data first? Yes. Email us with “Data Export Request” in the subject line and we will provide your data in JSON or CSV format within 7 days.",
                "What if deletion fails? Try the Google Play method or contact support with your account email and the error message you received.",
                "When can I re-register with the same email? After 30 days, to prevent accidental re-registration and ensure a complete data purge.",
              ],
            },
          ],
        },
        {
          heading: "Before you delete — checklist",
          groups: [
            {
              label: "Consider these steps first",
              items: [
                "Export your data if you need records for medical purposes.",
                "Cancel upcoming appointments individually to avoid cancellation by deletion.",
                "Download receipts and appointment confirmations.",
                "If you are a doctor, inform your patients about closing your practice.",
                "Check whether any appointments are eligible for refunds under the cancellation policy.",
                "Take screenshots of important appointment or medical history data.",
              ],
            },
          ],
          note: {
            tone: "info",
            text: "If you are only taking a break, consider deactivating your account instead of permanently deleting it.",
          },
        },
        {
          heading: "Alternatives to deletion",
          groups: [
            {
              label: "Options",
              items: [
                "Temporarily disable your profile — contact us to hide your profile or disable notifications without losing your data.",
                "Change your privacy settings — disable location services, turn off push notifications, opt out of recommended doctors, or hide your profile from public search.",
                "Update your information — change your email, phone number or password, or remove your profile photo.",
                "Contact support first — if you have concerns, reach out before deleting. We may be able to help.",
              ],
            },
          ],
        },
        {
          heading: "Legal information",
          body: [
            "Even after deletion, DocDoor may retain anonymised data for 7 years in compliance with Indian Medical Council regulations, Ministry of Health and Family Welfare guidelines, financial audit and compliance requirements, and fraud prevention and security.",
            "You have the right to request complete data deletion. After initial deletion, you may request a purge of anonymised records by contacting support.",
          ],
        },
      ]}
    />
  );
}
