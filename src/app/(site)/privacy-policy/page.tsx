import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How Hadala Nig Ltd handles inquiry data under the Nigeria Data Protection Act 2023.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      eyebrow="Legal"
      title="Privacy Policy"
      lead="Hadala Nig Ltd processes inquiry data in accordance with the Nigeria Data Protection Act 2023."
      sections={[
        {
          heading: "1. Data Collected",
          paragraphs: [
            "We collect only the details you submit through our inquiry form: name, organization, email, phone number, location, tender reference, and project brief.",
          ],
        },
        {
          heading: "2. How Data Is Used",
          paragraphs: [
            "Your information is used strictly to evaluate and respond to your inquiry, keep correspondence records, and prevent automated spam.",
          ],
          bullets: [
            "Contact details are never sold or rented.",
            "Security rate limits store hashed IP values.",
            "Acknowledgements are sent only for submitted requests.",
          ],
        },
        {
          heading: "3. Your Rights",
          paragraphs: [
            "To request access, correction, or deletion of your inquiry data, email info@hadala.com.ng.",
          ],
        },
      ]}
    />
  );
}
