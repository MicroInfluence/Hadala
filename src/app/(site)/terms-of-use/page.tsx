import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";

export const metadata = {
  title: "Terms of Use",
  description: "Terms governing access to and use of the Hadala Nig Ltd corporate website.",
};

export default function TermsOfUsePage() {
  return (
    <LegalDocumentLayout
      eyebrow="Legal & Compliance"
      title="Terms of Use"
      lead="Conditions governing your access to corporate information, capability profiles, and online inquiry services operated by Hadala Nig Ltd."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Informational Scope",
          paragraphs: [
            "Content on this website is provided for general corporate information and institutional reference. Project scopes labeled as 'Representative Scope' illustrate operational capability and do not constitute a claim of a specific awarded contract.",
          ],
        },
        {
          heading: "2. No Binding Offer",
          paragraphs: [
            "Submitting an inquiry, RFQ, or tender notice via our online form does not establish a contractual relationship. All binding commercial commitments arise strictly through duly executed formal agreements.",
          ],
        },
        {
          heading: "3. Intellectual Property",
          paragraphs: [
            "The Hadala Nig Ltd name, wordmark, layout design, and written content remain the property of Hadala Nig Ltd and may not be reproduced for commercial misrepresentation without prior written authorization.",
          ],
        },
      ]}
    />
  );
}
