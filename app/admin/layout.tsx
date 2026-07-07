import { ReactNode, Suspense } from "react";
import { RoleGuard } from "@/components/auth/role-guard";
import { AdminShell } from "./_components/admin-shell";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <RoleGuard roles={["CONTENT_ADMIN", "FINANCIAL_ADMIN", "SUPER_ADMIN"]}>
      <AdminShell>
        <Suspense fallback={<div className="p-8 text-(--text-secondary)">در حال بارگذاری...</div>}>
          {children}
        </Suspense>
      </AdminShell>
    </RoleGuard>
  );
}
