import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How Hadala Nig Ltd collects, safeguards, and processes corporate inquiry data in compliance with Nigeria Data Protection Act (NDPA) 2023.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      eyebrow="Legal & Compliance"
      title="Privacy Policy (NDPA 2023)"
      lead="Hadala Nig Ltd respects your privacy and handles inquiry data strictly in accordance with the Nigeria Data Protection Act 2023."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Data We Collect",
          paragraphs: [
            "When you submit a proposal request, tender notice, or advisory inquiry through our website, we collect the contact information you provide (name, organization, email address, phone number, project location, tender reference, and project brief).",
          ],
        },
        {
          heading: "2. Purpose & Lawful Basis",
          paragraphs: [
            "Submitted information is used solely to evaluate, respond to, and track your business inquiry, maintain security audit logs, and protect our web forms against automated abuse.",
          ],
          bullets: [
            "We do not sell or rent contact details to third parties.",
            "Rate-limiting keys store cryptographic hashes rather than raw client IP logs where persisted with submissions.",
            "Email acknowledgements are dispatched only in direct response to your request.",
          ],
        },
        {
          heading: "3. Data Retention & Your Rights",
          paragraphs: [
            "Corporate inquiry records are retained only as long as reasonably required for procurement correspondence, statutory compliance, or audit recordkeeping. Under NDPA 2023, you may request access, correction, or deletion of your personal data by emailing info@hadala.com.ng.",
          ],
        },
      ]}
    />
  );
}
