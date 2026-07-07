import prisma from "@/lib/prisma";
import { Glass } from "@/components/glass";
import { UserRow } from "./user-row";

export async function UserTable() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      phone: true,
      email: true,
      role: true,
      points: true,
      createdAt: true,
    },
  });

  return (
    <Glass className="rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-(--glass-border) text-(--text-secondary) text-xs font-bold">
              <th className="text-right p-4">نام</th>
              <th className="text-right p-4">شماره موبایل</th>
              <th className="text-right p-4">ایمیل</th>
              <th className="text-right p-4">نقش</th>
              <th className="text-right p-4">امتیاز</th>
              <th className="text-right p-4">تاریخ ثبت‌نام</th>
              <th className="text-right p-4">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <UserRow key={user.id} user={user} />
            ))}
          </tbody>
        </table>
      </div>
      {users.length === 0 && (
        <p className="p-8 text-center text-sm text-(--text-secondary)">کاربری یافت نشد</p>
      )}
    </Glass>
  );
}
