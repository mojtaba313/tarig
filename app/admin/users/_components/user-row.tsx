"use client";

import { useRef } from "react";
import { updateUserRole, deleteUser } from "@/lib/actions/admin";
import { Button } from "@/components/ui";
import { Trash2 } from "lucide-react";

interface User {
  id: string;
  firstName: string | null;
  lastName: string | null;
  phone: string;
  email: string | null;
  role: string;
  points: number;
  createdAt: Date;
}

const roles = ["USER", "CONTENT_ADMIN", "FINANCIAL_ADMIN", "SUPER_ADMIN"] as const;

export function UserRow({ user }: { user: User }) {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <tr className="border-b border-(--glass-border) last:border-0 hover:bg-white/[0.02] transition-colors">
      <td className="p-4">
        <span className="font-bold text-(--text-primary)">
          {[user.firstName, user.lastName].filter(Boolean).join(" ") || "بدون نام"}
        </span>
      </td>
      <td className="p-4 text-(--text-secondary)">{user.phone}</td>
      <td className="p-4 text-(--text-secondary)">{user.email || "—"}</td>
      <td className="p-4">
        <form action={updateUserRole} ref={formRef}>
          <input type="hidden" name="userId" value={user.id} />
          <select
            name="role"
            defaultValue={user.role}
            onChange={() => formRef.current?.requestSubmit()}
            className="text-[10px] px-2 py-1 rounded-md font-bold bg-(--glass-bg) border border-(--glass-border) text-(--accent) cursor-pointer focus:outline-none focus:ring-1 focus:ring-(--accent)"
          >
            {roles.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </form>
      </td>
      <td className="p-4">
        <span className="text-xs font-bold text-(--accent)">{user.points}</span>
      </td>
      <td className="p-4 text-xs text-(--text-secondary)">
        {new Date(user.createdAt).toLocaleDateString("fa-IR")}
      </td>
      <td className="p-4">
        <form action={deleteUser}>
          <input type="hidden" name="userId" value={user.id} />
          <Button
            variant="ghost"
            size="sm"
            icon={<Trash2 className="w-3.5 h-3.5" />}
            aria-label="حذف کاربر"
          />
        </form>
      </td>
    </tr>
  );
}
