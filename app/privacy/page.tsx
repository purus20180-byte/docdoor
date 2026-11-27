import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "DocDoor Privacy Policy",
  description:
    "How DocDoor, operated by Divya Tech, collects, uses, protects and shares information for patients, doctors and hospital admins.",
  alternates: { canonical: "/privacy" },
};

export default function DocDoorPrivacyPage() {
  return (
    <LegalPage
      currentPath="/privacy"
      eyebrow="Legal"
      title="Privacy Policy"
      subtitle="DocDoor — your trusted doctor appointment platform"
      updated="Effective date: 21 May 2025 · Last updated: 21 May 2026"
      intro="Welcome to DocDoor, operated by Divya Tech. We are committed to protecting your personal information and your right to privacy. This policy explains how we collect, use and safeguard your information when you use our mobile application — whether you are a Patient, a Doctor or a Hospital Admin. By using DocDoor, you agree to the collection and use of information as described here. If you do not agree, please discontinue use of the app."
      contactEmail={site.email}
      sections={[
        {
          heading: "1. Information we collect",
          body: [
            "The information we collect depends on the role you use the app as. All roles share the items listed under “All users”, and each role has additional role-specific data.",
          ],
          groups: [
            {
              label: "All users",
              items: [
                "Full name.",
                "Mobile number — used as your primary login ID.",
                "Email address.",
                "Profile picture — optional, only if you choose to upload one.",
                "State and district of residence.",
                "Account status flags (active / verified / role).",
                "Device and login information — device type, OS version, login timestamps.",
                "App usage data — screens visited and features used, for support and debugging.",
                "Push notification device token — so we can send you appointment and system alerts.",
                "Aadhaar verification status — we only store a yes/no flag. Your Aadhaar number and images are processed by the UIDAI-verified provider and discarded by us.",
              ],
            },
            {
              label: "Patient",
              items: [
                "Appointment history (dates, times, assigned doctor or hospital, status, your notes).",
                "Reviews and ratings you leave for doctors or hospitals.",
                "Bookmarks (doctors or hospitals you save for later).",
                "Identity verification state (mobile OTP verification, email verification).",
                "No-show and cancellation history, used for the freeze-on-repeat-no-show policy.",
              ],
            },
            {
              label: "Doctor",
              items: [
                "Medical council licence or registration number.",
                "Specialisation (for example General Medicine, Cardiology) and specialisation ID.",
                "Qualifications (for example MBBS, MD), years of experience, optional bio, languages spoken.",
                "State, district, and subdivision / taluk / block.",
                "Clinic or hospital name and full street address, if you add practice details.",
                "Consultation fee, consultation type(s), working days and hours.",
                "Aadhaar QR code image, used to confirm name and date of birth and stored for audit purposes.",
                "Medical council registration certificate, uploaded by you.",
                "Matching flags (name matched with Aadhaar, date of birth matched, registration type, state council).",
                "Availability slots, daily slots, follow-up slots and urgent-booking flags.",
                "Appointments booked with you (patient name, phone, date and time, status, notes, review).",
                "Free-up and cancellation reasons, walk-in reservations, reviews and ratings from patients.",
                "Aggregated statistics (average rating, total reviews, total appointments, verification badge).",
                "If a platform admin acts on your account for support, the action and reason are logged.",
              ],
            },
            {
              label: "Hospital admin",
              items: [
                "Personal account data, the same as for all users.",
                "Hospital profile: name, description, phone, email, logo, full address, state, district, pincode, latitude and longitude, verification status.",
                "Hospital–doctor associations: invitations sent, per-doctor consultation fee overrides.",
                "Hospital availability: day-wise and date-range availability, slot duration, capacity, booking counts.",
                "Hospital appointments and operations: patient appointments, prescriptions, payments (amount, status, gateway, transaction ID, refund details), walk-in reservations, free-up actions.",
                "Aggregated hospital statistics and admin or impersonation logs.",
              ],
            },
          ],
          note: {
            tone: "warn",
            text: "We do not collect medical records, diagnoses, prescriptions, or any clinical health data.",
          },
        },
        {
          heading: "2. Why we collect it",
          body: ["Your information is used solely for:"],
          groups: [
            {
              label: "Purposes",
              items: [
                "Account creation, authentication and role-based access control.",
                "Identity validation (mobile OTP, email verification, Aadhaar-based identity verification for doctors, hospital verification for hospital admins).",
                "Helping patients find and book the right doctor or hospital.",
                "Appointment booking, management, reminders (SMS, email, push) and follow-ups.",
                "Processing payments, refunds and consultation fees.",
                "Detecting fraud, abuse and repeat no-shows.",
                "Customer and technical support.",
                "Internal analytics in aggregate form to improve the service.",
              ],
            },
          ],
          note: {
            tone: "warn",
            text: "Your data is never used for advertising, behavioural profiling, or any commercial purpose unrelated to this service.",
          },
        },
        {
          heading: "3. How we protect it",
          body: ["We apply industry-standard security measures across all systems:"],
          groups: [
            {
              label: "Security measures",
              items: [
                "All data transmitted between your device and our servers is encrypted using TLS 1.2 or higher.",
                "Data stored at rest is protected with AES-256 encryption.",
                "Passwords are never stored in plain text — they are hashed using bcrypt with a unique salt.",
                "Access to authentication records is restricted to role-authorised internal services only.",
                "Identity verification images (Aadhaar QR, medical certificate) are stored encrypted and accessible only to the verification workflow and authorised reviewers.",
                "Regular security audits and vulnerability assessments are performed.",
              ],
            },
          ],
        },
        {
          heading: "4. Who we share it with",
          body: [
            "We share your data only where strictly necessary, and only with the parties relevant to your role.",
          ],
          groups: [
            {
              label: "All users",
              items: [
                "SMS, email and push notification providers — receive your phone number, email or device token solely to deliver appointment reminders and important alerts on our behalf.",
                "Encrypted cloud infrastructure — data is stored in secure, encrypted cloud environments.",
              ],
            },
            {
              label: "Patient",
              items: [
                "Your assigned doctor or hospital — receives your appointment details (date, time and any notes you provide).",
                "Other patients, anonymously — see only anonymised statistics on doctor or hospital profiles, such as average rating and total reviews.",
              ],
            },
            {
              label: "Doctor",
              items: [
                "Patients searching for a doctor — see your public profile: name, specialisation, qualifications, years of experience, languages, public bio, state, district, consultation fee, working days and hours, average rating and total reviews.",
                "The hospital admin you associate with — sees your professional details and per-doctor availability at that hospital.",
                "The patient who books with you — sees appointment details and can leave a review.",
              ],
            },
            {
              label: "Hospital admin",
              items: [
                "Patients searching for hospitals — see your public hospital profile: name, description, logo, address, state, district, pincode, verification status and associated doctors.",
                "Doctors you invite — see your invitation notes and hospital name.",
                "Patients who book at your hospital — see your hospital name, address and the relevant doctor for their slot.",
              ],
            },
          ],
          note: {
            tone: "warn",
            text: "We never sell, rent, trade, or otherwise disclose your personal data to any third party for their own purposes.",
          },
        },
        {
          heading: "5. Your rights",
          body: [
            "You have the following rights over your personal data at any time, regardless of your role:",
          ],
          groups: [
            {
              label: "View, correct, export",
              items: [
                "View — request a copy of the data we hold about you.",
                "Correct — request correction of inaccurate or incomplete data.",
                "Export — receive your data in a portable format.",
              ],
            },
            {
              label: "Freeze",
              items: [
                "Your account may be temporarily frozen if repeated no-shows are detected. During a freeze you may view existing appointments but cannot book new ones.",
                "Strike history is tied to your phone number and persists across account deletion.",
              ],
            },
            {
              label: "Delete",
              items: [
                "Appointments past the cancellation window will not be auto-cancelled and will proceed as scheduled, marked as no-show if you do not attend.",
                "Appointments outside the cancellation window are cancelled automatically.",
                "Re-registration with the same credentials is restricted for 30 days.",
                "Past appointment records (date, time, status, rating) are retained in anonymised form for the other party's reference.",
                "Personally identifying details (name, phone, email, profile picture, Aadhaar data) are removed within 30 days.",
              ],
            },
          ],
          note: {
            tone: "info",
            text: "For doctors and hospital admins, deleting your account does not automatically remove appointment, prescription, payment or review records you created — those are retained in anonymised form so the other party keeps an accurate history.",
          },
        },
        {
          heading: "6. Retention",
          body: [
            "Upon account deletion, the following applies for all roles — patient, doctor and hospital admin:",
          ],
          groups: [
            {
              label: "What happens to your data",
              items: [
                "Future appointments are cancelled immediately and the account is deactivated.",
                "Personally identifying information (name, phone number, email, profile picture, Aadhaar data, identity verification images) is permanently erased within 30 days of deletion.",
                "Appointment history visible to the other party is retained with the identity shown as “Deleted User” after 30 days.",
                "Review ratings are retained anonymously to preserve doctor rating integrity; review comments are removed after 30 days.",
                "Prescriptions, payment records and audit logs are retained for up to 7 years as required by financial and medical regulations, with personal identifiers removed after 30 days.",
                "Hospital profiles created by a hospital admin are deactivated and personal contact details erased; anonymised aggregate statistics may be retained.",
                "System and access logs, including impersonation actions taken by platform admins, are purged after 12 months.",
              ],
            },
          ],
        },
        {
          heading: "Third-party services",
          body: [
            "DocDoor uses the following third-party services, which have their own privacy policies:",
          ],
          groups: [
            {
              label: "Providers",
              items: [
                "Firebase Cloud Messaging (Google) — for push notifications.",
                "SMS and email notification providers — for appointment reminders.",
                "UIDAI-verified Aadhaar provider — for identity verification of doctors; Aadhaar numbers and images are processed by the provider and discarded by us.",
                "Encrypted cloud infrastructure — for secure data storage.",
                "Google Play Services — for app distribution and device authentication.",
              ],
            },
          ],
          note: {
            tone: "info",
            text: "We encourage you to review the privacy policies of these services. DocDoor is not responsible for the data practices of third-party providers.",
          },
        },
        {
          heading: "Children's privacy",
          body: [
            "DocDoor is not intended for use by individuals under the age of 13. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us and we will delete it promptly.",
          ],
        },
        {
          heading: "Changes to this policy",
          body: [
            "We may update this Privacy Policy from time to time. When we do, we will update the “Last updated” date at the top of this page. We encourage you to review this policy periodically. Continued use of DocDoor after changes constitutes acceptance of the updated policy.",
          ],
        },
      ]}
    />
  );
}
