import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

type AllowedRole = "CONTENT_ADMIN" | "FINANCIAL_ADMIN" | "SUPER_ADMIN";

export async function RoleGuard({
  children,
  roles,
}: {
  children: ReactNode;
  roles: AllowedRole[];
}) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  const userRole = (session.user as { role?: AllowedRole }).role;

  if (!userRole || !roles.includes(userRole)) {
    redirect("/panel");
  }

  return <>{children}</>;
}
