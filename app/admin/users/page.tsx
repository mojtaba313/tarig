import { Suspense } from "react";
import { UserTable } from "./_components/user-table";
import { UserTableSkeleton } from "./_components/user-table-skeleton";

export default function AdminUsersPage() {
  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-(--text-primary)">مدیریت کاربران</h1>
        <p className="text-sm text-(--text-secondary) mt-1">
          مشاهده و مدیریت تمام کاربران سامانه
        </p>
      </div>

      <Suspense fallback={<UserTableSkeleton />}>
        <UserTable />
      </Suspense>
    </div>
  );
}
