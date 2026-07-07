"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Glass } from "@/components/glass";
import { Button, Input } from "@/components/ui";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth";
import { registerUser } from "@/lib/actions/auth";

export default function RegisterPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterInput) => {
    setServerError(null);
    const result = await registerUser(data);

    if (!result.success) {
      if (result.fieldErrors) {
        for (const [field, messages] of Object.entries(result.fieldErrors)) {
          if (messages?.[0]) {
            setError(field as keyof RegisterInput, { message: messages[0] });
          }
        }
        return;
      }
      setServerError(result.error);
      return;
    }

    router.push("/login?registered=true");
  };

  return (
    <div className="flex items-center justify-center p-4 w-full">
      <Glass className="w-full max-w-md rounded-3xl p-8 space-y-6">
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-black text-(--text-primary)">ثبت‌نام</h1>
          <p className="text-sm text-(--text-secondary)">
            عضویت در حسینیه عاشقان ائمه اطهار (ع)
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="نام"
              placeholder="علی"
              {...register("firstName")}
              error={errors.firstName?.message}
              fullWidth
            />
            <Input
              label="نام خانوادگی"
              placeholder="محمدی"
              {...register("lastName")}
              error={errors.lastName?.message}
              fullWidth
            />
          </div>
          <Input
            label="شماره موبایل"
            type="tel"
            placeholder="۰۹۱۲XXXXXXX"
            {...register("phone")}
            error={errors.phone?.message}
            fullWidth
          />
          <Input
            label="ایمیل (دلخواه)"
            type="email"
            placeholder="example@email.com"
            {...register("email")}
            error={errors.email?.message}
            fullWidth
          />
          <Input
            label="رمز عبور"
            type="password"
            placeholder="حداقل ۸ کاراکتر"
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
            ثبت‌نام
          </Button>
        </form>

        <div className="text-center text-xs text-(--text-secondary)">
          <p>
            قبلاً ثبت‌نام کرده‌اید؟{" "}
            <Link href="/login" className="text-(--accent) font-bold hover:underline">
              وارد شوید
            </Link>
          </p>
        </div>
      </Glass>
    </div>
  );
}
