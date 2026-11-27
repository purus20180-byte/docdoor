import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Focus Privacy Policy",
  description:
    "Privacy Policy for Focus: Reclaim Your Time. The app does not collect, store, or share any personal information.",
  alternates: { canonical: "/privacy/focus" },
};

export default function FocusPrivacyPage() {
  return (
    <LegalPage
      currentPath="/privacy/focus"
      eyebrow="Legal"
      title="Privacy Policy"
      subtitle="Focus: Reclaim Your Time"
      updated="Effective date: 26 November 2026"
      intro="This Privacy Policy explains how Focus: Reclaim Your Time (“the App”, “we”, “us”) handles information. We built the App to respect your privacy completely. This policy applies to the App as installed on your mobile device."
      contactEmail={site.email}
      sections={[
        {
          heading: "In short",
          groups: [
            {
              label: "The whole policy in four lines",
              items: [
                "We do not collect, store, or share any personal information.",
                "No sign-up, no login, and no account of any kind.",
                "The app works fully offline and needs no internet connection.",
                "Everything you create in the app stays on your device.",
              ],
            },
          ],
        },
        {
          heading: "1. Information we collect",
          body: [
            "We do not collect any information from you. Specifically, the App does not collect, request, or transmit:",
          ],
          groups: [
            {
              label: "Not collected",
              items: [
                "Your name, email address, phone number, or any contact details.",
                "Account credentials — there are no accounts.",
                "Location data.",
                "Device identifiers or advertising IDs.",
                "Usage analytics, crash reports, or diagnostics.",
                "Contacts, photos, files, or any other content on your device.",
              ],
            },
          ],
        },
        {
          heading: "2. Data stored on your device",
          body: [
            "Any settings, preferences, timers, or progress you create while using the App are saved locally on your device only. This data never leaves your device and is never sent to us or to anyone else. We have no access to it.",
            "You can delete this data at any time by clearing the App's data in your device settings or by uninstalling the App.",
          ],
        },
        {
          heading: "3. Internet access",
          body: [
            "The App does not require an internet connection to function and does not send or receive data over the network.",
          ],
        },
        {
          heading: "4. Third-party services",
          body: [
            "The App does not include any third-party analytics, advertising, tracking, or data-collection services. We do not sell, trade, rent, or share information with anyone, because we do not have any information to share.",
            "Please note that the app store you downloaded the App from (such as Google Play or the Apple App Store) may collect information under its own privacy policy. We do not control and are not responsible for those practices.",
          ],
        },
        {
          heading: "5. Device permissions",
          body: [
            "If the App asks for any device permission — for example, to show notifications or reminders — it is used only to provide that feature on your device. Any information involved is processed locally and is never collected or transmitted by us. You can manage or revoke permissions at any time in your device settings.",
          ],
        },
        {
          heading: "6. Children's privacy",
          body: [
            "Because the App does not collect any personal information from anyone, it does not knowingly collect personal information from children under the age of 13, or the equivalent minimum age in your region.",
          ],
        },
        {
          heading: "7. Security",
          body: [
            "Since no data is transmitted or stored by us, there is no data on our side that could be exposed. Data stored locally on your device is protected by your device's own security features, such as your screen lock.",
          ],
        },
        {
          heading: "8. Your rights",
          body: [
            "Because we do not collect or hold any personal data about you, there is nothing for us to access, correct, export, or delete on your behalf. You remain in full control of the local data on your device.",
          ],
        },
        {
          heading: "9. Changes to this policy",
          body: [
            "We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date. If a future version of the App ever begins collecting information, this policy will be updated before that change takes effect.",
          ],
        },
      ]}
    />
  );
}
