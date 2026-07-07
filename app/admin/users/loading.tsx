import { UserTableSkeleton } from "./_components/user-table-skeleton";

export default function UsersLoading() {
  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div className="space-y-1">
        <div className="h-8 w-40 bg-(--glass-bg) rounded-lg animate-pulse" />
        <div className="h-4 w-56 bg-(--glass-bg) rounded-md animate-pulse" />
      </div>
      <UserTableSkeleton />
    </div>
  );
}
