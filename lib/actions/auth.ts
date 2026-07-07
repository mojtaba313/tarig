"use server";

import { hash } from "bcrypt-ts";
import prisma from "@/lib/prisma";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth";

export async function registerUser(data: RegisterInput) {
  const parsed = registerSchema.safeParse(data);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return { error: "لطفاً خطاهای فرم را اصلاح کنید", fieldErrors, success: false as const };
  }

  const { firstName, lastName, phone, email, password } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { phone } });
  if (existing) {
    return { error: "این شماره موبایل قبلاً ثبت‌نام شده است", success: false as const };
  }

  const passwordHash = await hash(password, 12);

  await prisma.user.create({
    data: {
      firstName,
      lastName,
      phone,
      email: email || null,
      passwordHash,
    },
  });

  return { success: true as const, error: null };
}
