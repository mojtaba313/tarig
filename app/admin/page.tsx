import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { DashboardStats } from "./_components/dashboard-stats";
import { RecentUsers } from "./_components/recent-users";

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);
  const user = session?.user;

  return (
    <div className="p-6 lg:p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-(--text-primary)">داشبورد</h1>
          <p className="text-sm text-(--text-secondary) mt-1">
            خوش آمدید، {user?.name || "مدیر"}
          </p>
        </div>
      </div>

      <Suspense fallback={<div className="text-(--text-secondary)">در حال بارگذاری آمار...</div>}>
        <DashboardStats />
      </Suspense>

      <Suspense fallback={<div className="text-(--text-secondary)">در حال بارگذاری...</div>}>
        <RecentUsers />
      </Suspense>
    </div>
  );
}
