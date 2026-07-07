"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  Calendar,
  BookOpen,
  HandHelping,
  Image,
  Images,
  Settings,
  PanelRightClose,
  LogOut,
  Home,
} from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import { Button } from "@/components/ui";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  roles?: string[];
}

const navItems: NavItem[] = [
  { label: "داشبورد", href: "/admin", icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: "کاربران", href: "/admin/users", icon: <Users className="w-4 h-4" />, roles: ["SUPER_ADMIN"] },
  { label: "مراسمات", href: "/admin/events", icon: <Calendar className="w-4 h-4" /> },
  { label: "کلاس‌ها", href: "/admin/classes", icon: <BookOpen className="w-4 h-4" /> },
  { label: "طرح‌ها", href: "/admin/projects", icon: <HandHelping className="w-4 h-4" /> },
  // eslint-disable-next-line jsx-a11y/alt-text
  { label: "رسانه", href: "/admin/media", icon: <Image className="w-4 h-4" /> },
  { label: "گالری", href: "/admin/gallery", icon: <Images className="w-4 h-4" /> },
  { label: "تنظیمات", href: "/admin/settings", icon: <Settings className="w-4 h-4" /> },
];

export function AdminSidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const userRole = (session?.user as { role?: string })?.role;

  const visibleItems = navItems.filter(
    (item) => !item.roles || (userRole && item.roles.includes(userRole)),
  );

  return (
    <aside
      className={cn(
        "sticky top-0 h-dvh flex flex-col overflow-hidden transition-all duration-400 ease-out border-l border-(--glass-border) bg-(--page-bg)/90 backdrop-blur-xl",
        collapsed ? "w-16" : "w-64",
      )}
    >
      <div className="flex items-center justify-between h-20 lg:h-24 px-4 border-b border-(--glass-border)">
        {!collapsed && (
          <Link href="/admin" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-(--glass-bg) border border-(--glass-border)">
              <div className="w-4 h-4 rounded-full border-2 border-dashed border-(--accent) animate-spin-slow" />
            </div>
            <h3 className="font-black text-sm text-(--accent)">پنل مدیریت</h3>
          </Link>
        )}
        <button
          onClick={onToggle}
          className={cn(
            "p-2 rounded-xl hover:bg-white/5 transition-colors text-(--text-secondary)",
            collapsed && "mx-auto",
          )}
          aria-label={collapsed ? "باز کردن منو" : "بستن منو"}
        >
          <PanelRightClose className="w-4 h-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
        {visibleItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm font-bold transition-all duration-200",
                isActive
                  ? "text-(--accent) bg-(--accent)/8"
                  : "text-(--text-secondary) hover:text-(--text-primary) hover:bg-white/5",
              )}
            >
              <span className="shrink-0">{item.icon}</span>
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-2 space-y-1 border-t border-(--glass-border)">
        <Link
          href="/"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm font-bold transition-all duration-200 text-(--text-secondary) hover:text-(--text-primary) hover:bg-white/5",
            collapsed && "justify-center px-2",
          )}
        >
          <Home className="w-4 h-4 shrink-0" />
          {!collapsed && <span className="truncate">بازگشت به سایت</span>}
        </Link>
        {!collapsed && (
          <div className="px-3 py-2 mb-1">
            <p className="text-xs font-bold text-(--text-secondary) truncate">
              {session?.user?.name}
            </p>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          icon={<LogOut className="w-4 h-4" />}
          onClick={() => signOut()}
          className={cn("w-full", collapsed ? "justify-center" : "justify-start")}
          aria-label="خروج"
        >
          {!collapsed && "خروج"}
        </Button>
      </div>
    </aside>
  );
}
