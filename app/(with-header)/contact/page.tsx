"use client";

import { useState } from "react";
import { Glass } from "@/components/glass";
import { Button, Input } from "@/components/ui";
import { submitContactMessage } from "@/lib/actions/contact";
import { Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [state, setState] = useState<{ success?: boolean; error?: string } | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const result = await submitContactMessage(formData);
    setState(result);
    setPending(false);
    if (result.success) form.reset();
  }

  return (
    <div className="p-6 lg:p-10 max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-3xl lg:text-4xl font-black text-(--text-primary)">
          ارتباط با <span className="text-(--accent)">ما</span>
        </h1>
        <p className="text-(--text-secondary) text-sm">
          نظرات، پیشنهادات و انتقادات خود را با ما در میان بگذارید
        </p>
      </div>

      {state?.success ? (
        <Glass className="rounded-2xl p-10 text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-(--accent) mx-auto" />
          <p className="font-black text-lg text-(--text-primary)">پیام شما با موفقیت ارسال شد</p>
          <p className="text-sm text-(--text-secondary)">در اسرع وقت پاسخگوی شما خواهیم بود</p>
          <Button variant="glass" onClick={() => setState(null)}>
            ارسال پیام جدید
          </Button>
        </Glass>
      ) : (
        <Glass className="rounded-2xl p-8">
          <form onSubmit={onSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <Input label="نام و نام خانوادگی" name="name" required placeholder="نام خود را وارد کنید" />
              <Input label="شماره موبایل" name="phone" type="tel" placeholder="۰۹۱۲XXXXXXX" />
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <Input label="ایمیل" name="email" type="email" placeholder="example@mail.com" />
              <Input label="موضوع" name="subject" placeholder="موضوع پیام" />
            </div>
            <div>
              <label className="block text-xs font-bold text-(--text-secondary) mb-2">پیام شما</label>
              <textarea
                name="message"
                required
                rows={5}
                className="w-full rounded-2xl bg-(--glass-bg) border border-(--glass-border) text-(--text-primary) px-4 py-3 text-sm placeholder:text-(--text-secondary)/50 focus:outline-none focus:ring-2 focus:ring-(--accent) transition-all"
                placeholder="پیام خود را بنویسید..."
              />
            </div>
            {state?.error && (
              <p className="text-sm text-red-500">{state.error}</p>
            )}
            <Button type="submit" loading={pending} icon={<Send className="w-4 h-4" />} fullWidth>
              ارسال پیام
            </Button>
          </form>
        </Glass>
      )}
    </div>
  );
}
