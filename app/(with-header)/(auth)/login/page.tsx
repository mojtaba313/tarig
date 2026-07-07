"use client";

import { useState } from "react";
import { signIn, getSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Glass } from "@/components/glass";
import { Button, Input } from "@/components/ui";
import { loginSchema, type LoginInput } from "@/lib/validations/auth";

export default function LoginPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    setServerError(null);

    const result = await signIn("credentials", {
      phone: data.phone,
      password: data.password,
      redirect: false,
    });

    if (result?.error) {
      setServerError("شماره موبایل یا رمز عبور اشتباه است");
      return;
    }

    const session = await getSession();
    const role = (session?.user as { role?: string })?.role;
    if (role === "SUPER_ADMIN" || role === "CONTENT_ADMIN" || role === "FINANCIAL_ADMIN") {
      router.push("/admin");
    } else {
      router.push("/panel");
    }
    router.refresh();
  };

  return (
    <div className="flex items-center justify-center p-4 w-full">
      <Glass className="w-full max-w-md rounded-3xl p-8 space-y-6">
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-black text-(--text-primary)">ورود</h1>
          <p className="text-sm text-(--text-secondary)">
            به حسینیه عاشقان ائمه اطهار (ع) خوش آمدید
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="شماره موبایل"
            type="tel"
            placeholder="۰۹۱۲XXXXXXX"
            {...register("phone")}
            error={errors.phone?.message}
            fullWidth
          />
          <Input
            label="رمز عبور"
            type="password"
            placeholder="••••••••"
            {...register("password")}
            error={errors.password?.message}
            fullWidth
          />

          {serverError && (
            <p className="text-[11px] font-medium text-red-500 text-center">
              {serverError}
            </p>
          )}

          <Button type="submit" loading={isSubmitting} fullWidth>
            ورود
          </Button>
        </form>

        <div className="text-center text-xs text-(--text-secondary) space-y-2">
          <p>
            حساب کاربری ندارید؟{" "}
            <Link href="/register" className="text-(--accent) font-bold hover:underline">
              ثبت‌نام
            </Link>
          </p>
        </div>
      </Glass>
    </div>
  );
}
