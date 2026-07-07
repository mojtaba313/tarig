"use client";

import { useState, type ReactNode } from "react";
import { AdminSidebar } from "./sidebar";

export function AdminShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-dvh" dir="rtl">
      <AdminSidebar collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />
      <main className="flex-1 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}
