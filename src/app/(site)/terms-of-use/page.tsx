import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";

export const metadata = {
  title: "Terms of Use",
  description: "Terms governing use of the Hadala Nig Ltd website.",
};

export default function TermsOfUsePage() {
  return (
    <LegalDocumentLayout
      eyebrow="Legal"
      title="Terms of Use"
      lead="Conditions governing access to information and inquiry services operated by Hadala Nig Ltd."
      sections={[
        {
          heading: "1. Information Scope",
          paragraphs: [
            "Website content is provided for general corporate reference. Items marked as Capability Scope illustrate service capacity rather than specific awarded contracts.",
          ],
        },
        {
          heading: "2. Non-Binding Inquiries",
          paragraphs: [
            "Submitting an inquiry does not create a binding contract. Agreements take effect only through formally executed documents.",
          ],
        },
        {
          heading: "3. Intellectual Property",
          paragraphs: [
            "The Hadala Nig Ltd name, wordmark, and site content remain the property of Hadala Nig Ltd.",
          ],
        },
      ]}
    />
  );
}
