import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";
import { getCompanySettingsAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Legal Notice",
  description: "Corporate disclosure notice for Hadala Nig Ltd.",
};

export default async function LegalNoticePage() {
  const company = await getCompanySettingsAsync();

  return (
    <LegalDocumentLayout
      eyebrow="Legal"
      title="Legal Notice"
      lead="Corporate identification for Hadala Nig Ltd."
      sections={[
        {
          heading: "1. Entity Details",
          paragraphs: [
            `${company.legalName} (formerly ${company.formerName}).`,
            `Office: ${company.address}, ${company.cityState}.`,
            ...(company.rcNumber ? [`CAC RC Number: ${company.rcNumber}.`] : []),
          ],
        },
        {
          heading: "2. Contact",
          paragraphs: [
            `Email: ${company.email}`,
            `Phone: ${company.phonePrimary}${company.phoneSecondary ? `, ${company.phoneSecondary}` : ""}`,
            `Hours: ${company.officeHours}`,
          ],
        },
        {
          heading: "3. Governing Law",
          paragraphs: [
            "This website is governed by the laws of the Federal Republic of Nigeria.",
          ],
        },
      ]}
    />
  );
}
