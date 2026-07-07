import prisma from "@/lib/prisma";
import { Glass } from "@/components/glass";
import Link from "next/link";

export async function RecentUsers() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
    select: {
      id: true,
      firstName: true,
      lastName: true,
      phone: true,
      role: true,
      createdAt: true,
    },
  });

  return (
    <Glass className="rounded-2xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-black text-sm text-(--text-primary)">کاربران جدید</h2>
        <Link
          href="/admin/users"
          className="text-xs font-bold text-(--accent) hover:underline"
        >
          مشاهده همه
        </Link>
      </div>
      <div className="space-y-3">
        {users.map((user) => (
          <div
            key={user.id}
            className="flex items-center justify-between py-2 border-b border-(--glass-border) last:border-0"
          >
            <div>
              <p className="text-sm font-bold text-(--text-primary)">
                {[user.firstName, user.lastName].filter(Boolean).join(" ") || "بدون نام"}
              </p>
              <p className="text-xs text-(--text-secondary)">{user.phone}</p>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-md font-bold text-(--accent) bg-(--accent)/8">
              {user.role}
            </span>
          </div>
        ))}
      </div>
    </Glass>
  );
}
