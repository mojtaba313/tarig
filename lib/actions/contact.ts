"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function submitContactMessage(formData: FormData) {
  const name = formData.get("name") as string;
  const phone = formData.get("phone") as string;
  const email = formData.get("email") as string;
  const subject = formData.get("subject") as string;
  const message = formData.get("message") as string;

  if (!name || !message) {
    return { error: "نام و پیام الزامی است" };
  }

  await prisma.contactMessage.create({
    data: { name, phone, email, subject, message },
  });

  revalidatePath("/contact");
  return { success: true };
}
