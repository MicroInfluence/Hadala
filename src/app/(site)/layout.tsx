import { SmartHeader } from "@/components/layout/SmartHeader";
import { Footer } from "@/components/layout/Footer";
import { getCompanySettingsAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const company = await getCompanySettingsAsync();

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <SmartHeader company={company} />
      <main className="flex-1">{children}</main>
      <Footer company={company} />
    </div>
  );
}
