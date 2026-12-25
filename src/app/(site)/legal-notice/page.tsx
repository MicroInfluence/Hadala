import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";
import { getCompanySettingsAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Legal Notice",
  description:
    "Corporate identity and statutory disclosure notice for Hadala Nig Ltd (formerly E.T.A Global Projects Ltd).",
};

export default async function LegalNoticePage() {
  const company = await getCompanySettingsAsync();

  return (
    <LegalDocumentLayout
      eyebrow="Corporate Disclosure"
      title="Legal Notice"
      lead="Statutory corporate identification and editorial notice in alignment with Nigerian corporate governance practices (CAMA 2020)."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Corporate Entity",
          paragraphs: [
            `${company.legalName} (formerly operating as ${company.formerName}) is a Nigerian multi-sector corporate enterprise.`,
            `Registered Office: ${company.address}, ${company.cityState}.`,
            ...(company.rcNumber
              ? [`Corporate Affairs Commission (CAC) RC Number: ${company.rcNumber}.`]
              : []),
          ],
        },
        {
          heading: "2. Contact Desk",
          paragraphs: [
            `Official Email: ${company.email}`,
            `Telephone: ${company.phonePrimary}${company.phoneSecondary ? ` / ${company.phoneSecondary}` : ""}`,
            `Business Hours: ${company.officeHours}`,
          ],
        },
        {
          heading: "3. Jurisdiction",
          paragraphs: [
            "This website and all related corporate notices are governed by the laws of the Federal Republic of Nigeria.",
          ],
        },
      ]}
    />
  );
}
