import { getActiveAdminSession } from "@/lib/http";
import {
  getCompanySettingsAsync,
  getDbHealthStatusAsync,
  listProjectsAsync,
  listRfqSubmissionsAsync,
} from "@/lib/db";
import { AdminLoginGate } from "@/components/admin/AdminLoginGate";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Console",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getActiveAdminSession();

  if (!session) {
    return <AdminLoginGate />;
  }

  const [inquiriesData, projects, settings, health] = await Promise.all([
    listRfqSubmissionsAsync({ limit: 100 }),
    listProjectsAsync(),
    getCompanySettingsAsync(),
    getDbHealthStatusAsync(),
  ]);

  return (
    <AdminDashboardClient
      user={{ name: session.name, email: session.email, role: session.role }}
      initialInquiries={inquiriesData.inquiries}
      initialCounts={inquiriesData.counts}
      initialProjects={projects}
      initialSettings={settings}
      health={health}
    />
  );
}
