"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

type AdminRole = "CONTENT_ADMIN" | "FINANCIAL_ADMIN" | "SUPER_ADMIN";

async function requireRole(allowedRoles: AdminRole[]) {
  const session = await getServerSession(authOptions);
  const role = (session?.user as { role?: string })?.role;
  if (!session?.user || !role || !allowedRoles.includes(role as AdminRole)) {
    throw new Error("Unauthorized");
  }
  return { session, role: role as AdminRole };
}

export async function getUsers() {
  await requireRole(["SUPER_ADMIN", "CONTENT_ADMIN"]);
  return prisma.user.findMany({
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
}

export async function updateUserRole(formData: FormData) {
  await requireRole(["SUPER_ADMIN"]);
  const userId = formData.get("userId") as string;
  const role = formData.get("role") as AdminRole;

  if (!userId || !role) throw new Error("Missing fields");

  await prisma.user.update({
    where: { id: userId },
    data: { role },
  });

  revalidatePath("/admin/users");
}

export async function deleteUser(formData: FormData) {
  await requireRole(["SUPER_ADMIN"]);
  const userId = formData.get("userId") as string;
  if (!userId) throw new Error("Missing userId");

  await prisma.user.delete({ where: { id: userId } });
  revalidatePath("/admin/users");
}

export async function getDashboardStats() {
  const session = await getServerSession(authOptions);
  if (!session?.user) throw new Error("Unauthorized");

  const [userCount] = await Promise.all([
    prisma.user.count(),
  ]);

  return { userCount };
}
