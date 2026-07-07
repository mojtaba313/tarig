"use client";

import { useState } from "react";
import { Search, Bell, Settings, User, Mail } from "lucide-react";
import { PageBackground, Footer } from "@/components/layout";
import { Glass } from "@/components/glass";
import {
  Button,
  Card,
  Input,
  Textarea,
  Select,
  Checkbox,
  RadioGroup,
  Switch,
  FileUpload,
  Tabs,
  Dropdown,
  Modal,
  ToastProvider,
  useToast,
  Tooltip,
  Badge,
  Progress,
  Skeleton,
  SkeletonGroup,
} from "@/components/ui";

function ButtonsSection() {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="w-1 h-5 rounded-full bg-(--accent)" />
        <h2 className="text-lg font-black text-(--text-primary)">دکمه‌ها</h2>
        <Badge variant="info" size="sm">
          ۶ واریانت
        </Badge>
      </div>
      <div className="flex flex-wrap gap-3 items-center">
        <Button variant="primary">primary</Button>
        <Button variant="secondary">secondary</Button>
        <Button variant="ghost">ghost</Button>
        <Button variant="danger">danger</Button>
        <Button variant="glass">glass</Button>
        <Button variant="primary" size="sm">
          کوچک
        </Button>
        <Button variant="primary" size="lg">
          بزرگ
        </Button>
        <Button variant="primary" loading>
          در حال...
        </Button>
        <Button variant="primary" icon={<Bell className="w-4 h-4" />}>
          با آیکون
        </Button>
        <Button variant="secondary" disabled>
          غیرفعال
        </Button>
        <Button variant="primary" fullWidth className="max-w-xs">
          تمام عرض
        </Button>
      </div>
    </section>
  );
}

function FormSection() {
  const [radioVal, setRadioVal] = useState("opt1");
  const [checked, setChecked] = useState(false);
  const [switchOn, setSwitchOn] = useState(false);

  return (
    <section className="space-y-6">
      <div className="flex items-center gap-2">
        <span className="w-1 h-5 rounded-full bg-(--accent)" />
        <h2 className="text-lg font-black text-(--text-primary)">فرم‌ها</h2>
        <Badge variant="info" size="sm">
          ۷ کامپوننت
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Glass className="rounded-2xl p-5 space-y-4">
          <p className="text-xs font-bold text-(--text-secondary) mb-2">
            Input
          </p>
          <Input label="ورودی متن" placeholder="مثال: نام خود را وارد کنید" />
          <Input
            label="با آیکون"
            icon={<Search className="w-4 h-4" />}
            placeholder="جستجو..."
          />
          <Input
            label="با خطا"
            error="این فیلد اجباری است"
            defaultValue="نادرست"
          />
          <Input label="راهنما" helperText="حداقل ۸ کاراکتر" />
          <Input label="غیرفعال" disabled defaultValue="نمی‌توان تغییر داد" />
          <Input label="سایز sm" size="sm" placeholder="کوچک" />
          <Input size="lg" placeholder="بزرگ (بدون لیبل)" />
        </Glass>

        <Glass className="rounded-2xl p-5 space-y-4">
          <p className="text-xs font-bold text-(--text-secondary) mb-2">
            Textarea
          </p>
          <Textarea
            label="توضیحات"
            placeholder="متن خود را بنویسید..."
            rows={3}
          />
          <Textarea label="با خطا" error="توضیحات اجباری است" />
          <Textarea label="غیرفعال" disabled defaultValue="غیرقابل ویرایش" />
        </Glass>

        <Glass className="rounded-2xl p-5 space-y-4">
          <p className="text-xs font-bold text-(--text-secondary) mb-2">
            Select
          </p>
          <Select
            label="انتخاب گزینه"
            options={[
              { value: "1", label: "گزینه اول" },
              { value: "2", label: "گزینه دوم" },
              { value: "3", label: "گزینه سوم" },
            ]}
            placeholder="یک گزینه انتخاب کنید..."
          />
          <Select
            label="با خطا"
            error="لطفاً یک گزینه انتخاب کنید"
            options={[{ value: "1", label: "..." }]}
          />
          <Select
            label="غیرفعال"
            disabled
            options={[{ value: "1", label: "..." }]}
          />
        </Glass>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Glass className="rounded-2xl p-5 space-y-4">
          <p className="text-xs font-bold text-(--text-secondary) mb-2">
            Checkbox
          </p>
          <Checkbox
            label="قوانین را می‌پذیرم"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
          />
          <Checkbox label="گزینه غیرفعال" disabled />
        </Glass>

        <Glass className="rounded-2xl p-5 space-y-4">
          <p className="text-xs font-bold text-(--text-secondary) mb-2">
            Radio
          </p>
          <RadioGroup
            name="demo-radio"
            label="انتخاب یکی"
            value={radioVal}
            onChange={setRadioVal}
            options={[
              { value: "opt1", label: "اولویت بالا" },
              { value: "opt2", label: "اولویت متوسط" },
              { value: "opt3", label: "اولویت پایین", disabled: true },
            ]}
          />
        </Glass>

        <Glass className="rounded-2xl p-5 space-y-4">
          <p className="text-xs font-bold text-(--text-secondary) mb-2">
            Switch
          </p>
          <Switch
            label="اعلان‌ها"
            checked={switchOn}
            onChange={(e) => setSwitchOn(e.target.checked)}
          />
          <Switch label="غیرفعال" disabled />
        </Glass>
      </div>

      <FileUpload
        label="آپلود فایل"
        accept="image/*"
        multiple
        maxSize={5 * 1024 * 1024}
        maxFiles={3}
      />
    </section>
  );
}

function CardsSection() {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="w-1 h-5 rounded-full bg-(--accent)" />
        <h2 className="text-lg font-black text-(--text-primary)">کارت‌ها</h2>
        <Badge variant="info" size="sm">
          با hover
        </Badge>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card hover>
          <Card.Header>Header</Card.Header>
          <Card.Body>
            متن داخل کارت با قابلیت hover که کارت را کمی بالا می‌برد.
          </Card.Body>
          <Card.Footer>Footer</Card.Footer>
        </Card>
        <Card hover className="text-center">
          <Card.Body>
            <div className="w-12 h-12 rounded-2xl bg-(--accent)/10 flex items-center justify-center mx-auto mb-3">
              <Settings className="w-5 h-5 text-(--accent)" />
            </div>
            <h3 className="font-black text-sm text-(--text-primary) mb-1">
              تنظیمات
            </h3>
            <p className="text-[11px] text-(--text-secondary)">
              مدیریت تنظیمات حساب کاربری
            </p>
          </Card.Body>
        </Card>
        <Card>
          <Card.Body>
            <p className="text-sm font-medium text-(--text-primary)">
              بدون hover
            </p>
            <p className="text-xs text-(--text-secondary) mt-1">
              این کارت hover effect ندارد
            </p>
          </Card.Body>
        </Card>
      </div>
    </section>
  );
}

function TabsSection() {
  const tabVariants = ["underline", "pills", "glass"] as const;

  return (
    <section className="space-y-6">
      <div className="flex items-center gap-2">
        <span className="w-1 h-5 rounded-full bg-(--accent)" />
        <h2 className="text-lg font-black text-(--text-primary)">تب‌ها</h2>
        <Badge variant="info" size="sm">
          ۳ واریانت
        </Badge>
      </div>
      {tabVariants.map((variant) => (
        <div key={variant} className="glass rounded-2xl p-5">
          <p className="text-xs font-bold text-(--text-secondary) mb-3">
            variant = &quot;{variant}&quot;
          </p>
          <Tabs
            variant={variant}
            tabs={[
              {
                id: "1",
                label: "خانه",
                content: (
                  <p className="text-sm text-(--text-primary)">
                    محتوای تب خانه
                  </p>
                ),
              },
              {
                id: "2",
                label: "پروفایل",
                icon: <User className="w-4 h-4" />,
                content: (
                  <p className="text-sm text-(--text-primary)">
                    محتوای تب پروفایل
                  </p>
                ),
              },
              { id: "3", label: "تنظیمات", disabled: true, content: null },
            ]}
          />
        </div>
      ))}
    </section>
  );
}

function DropdownSection({ notify }: { notify: (msg: string) => void }) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="w-1 h-5 rounded-full bg-(--accent)" />
        <h2 className="text-lg font-black text-(--text-primary)">منوی کشویی</h2>
      </div>
      <div className="flex gap-4 items-start">
        <Dropdown
          trigger={<Button variant="glass">باز کردن منو</Button>}
          items={[
            {
              label: "پروفایل",
              value: "profile",
              icon: <User className="w-4 h-4" />,
            },
            {
              label: "تنظیمات",
              value: "settings",
              icon: <Settings className="w-4 h-4" />,
            },
            {
              label: "پیام‌ها",
              value: "messages",
              icon: <Mail className="w-4 h-4" />,
              disabled: true,
            },
            { label: "", value: "divider1", divider: true },
            { label: "خروج", value: "logout", danger: true },
          ]}
          onSelect={(v) => notify(`انتخاب شد: ${v}`)}
        />
        <Dropdown
          align="end"
          trigger={<Button variant="secondary">چپ‌چین</Button>}
          items={[
            { label: "حذف", value: "delete", danger: true },
            { label: "ویرایش", value: "edit" },
          ]}
        />
      </div>
    </section>
  );
}

function ModalSection() {
  const [open, setOpen] = useState(false);
  const [openLarge, setOpenLarge] = useState(false);
  const [openFull, setOpenFull] = useState(false);

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="w-1 h-5 rounded-full bg-(--accent)" />
        <h2 className="text-lg font-black text-(--text-primary)">مودال</h2>
        <Badge variant="info" size="sm">
          ۳ سایز
        </Badge>
      </div>
      <div className="flex gap-3 flex-wrap">
        <Button onClick={() => setOpen(true)}>مودال معمولی</Button>
        <Button variant="secondary" onClick={() => setOpenLarge(true)}>
          مودال بزرگ
        </Button>
        <Button variant="glass" onClick={() => setOpenFull(true)}>
          مودال تمام عرض
        </Button>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="عنوان مودال">
        <p className="text-sm text-(--text-secondary) mb-4">
          این محتوای داخل مودال است. می‌توانید هر چیزی اینجا قرار دهید.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="secondary" onClick={() => setOpen(false)}>
            انصراف
          </Button>
          <Button onClick={() => setOpen(false)}>تأیید</Button>
        </div>
      </Modal>

      <Modal
        open={openLarge}
        onClose={() => setOpenLarge(false)}
        title="مودال بزرگ"
        size="lg"
      >
        <p className="text-sm text-(--text-secondary)">
          مودال با سایز بزرگ — مناسب برای فرم‌های طولانی یا محتوای گسترده.
        </p>
      </Modal>

      <Modal
        open={openFull}
        onClose={() => setOpenFull(false)}
        title="مودال تمام عرض"
        size="full"
      >
        <p className="text-sm text-(--text-secondary)">
          این مودال تمام عرض صفحه را می‌پوشاند.
        </p>
      </Modal>
    </section>
  );
}

function ToastSection() {
  const { toast } = useToast();

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="w-1 h-5 rounded-full bg-(--accent)" />
        <h2 className="text-lg font-black text-(--text-primary)">نوتیفیکیشن</h2>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button
          onClick={() =>
            toast({
              type: "success",
              title: "موفقیت",
              message: "عملیات با موفقیت انجام شد",
            })
          }
        >
          موفقیت
        </Button>
        <Button
          variant="danger"
          onClick={() =>
            toast({
              type: "error",
              title: "خطا",
              message: "مشکلی پیش آمده است",
            })
          }
        >
          خطا
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            toast({
              type: "info",
              title: "اطلاع",
              message: "این یک پیام اطلاعاتی است",
            })
          }
        >
          اطلاعات
        </Button>
        <Button
          variant="glass"
          onClick={() =>
            toast({
              type: "warning",
              title: "هشدار",
              message: "به زودی منقضی می‌شود",
            })
          }
        >
          هشدار
        </Button>
        <Button
          variant="ghost"
          onClick={() => toast({ type: "success", message: "بدون عنوان" })}
        >
          بدون عنوان
        </Button>
        <Button
          variant="primary"
          onClick={() =>
            toast({ type: "info", message: "مدت ۸ ثانیه", duration: 8000 })
          }
        >
          مدت ۸ ثانیه
        </Button>
      </div>
    </section>
  );
}

function TooltipSection() {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="w-1 h-5 rounded-full bg-(--accent)" />
        <h2 className="text-lg font-black text-(--text-primary)">
          راهنما (Tooltip)
        </h2>
        <Badge variant="info" size="sm">
          متحرک
        </Badge>
      </div>
      <div className="flex flex-wrap gap-6 items-center pt-2">
        <Tooltip content="نوک بالا" position="top">
          <Button variant="glass">بالا</Button>
        </Tooltip>
        <Tooltip content="نوک پایین" position="bottom">
          <Button variant="glass">پایین</Button>
        </Tooltip>
        <Tooltip content="نوک راست" position="right">
          <Button variant="glass">راست</Button>
        </Tooltip>
        <Tooltip content="نوک چپ" position="left">
          <Button variant="glass">چپ</Button>
        </Tooltip>
        <Tooltip content="تأخیر در نمایش" delay={1000}>
          <span className="text-sm font-bold text-(--text-secondary) cursor-pointer hover:text-(--accent) transition-colors">
            ۱ ثانیه تأخیر
          </span>
        </Tooltip>
      </div>
    </section>
  );
}

function BadgeSection() {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="w-1 h-5 rounded-full bg-(--accent)" />
        <h2 className="text-lg font-black text-(--text-primary)">
          نشان (Badge)
        </h2>
        <Badge variant="info" size="sm">
          جدید
        </Badge>
      </div>
      <div className="flex flex-wrap gap-3 items-center">
        <Badge>پیش‌فرض</Badge>
        <Badge variant="success">موفقیت</Badge>
        <Badge variant="warning">هشدار</Badge>
        <Badge variant="danger">خطا</Badge>
        <Badge variant="info">اطلاع</Badge>
        <Badge size="sm">کوچک</Badge>
        <Badge variant="success" size="sm">
          تأیید
        </Badge>
      </div>
    </section>
  );
}

function ProgressSection() {
  const [val, setVal] = useState(65);
  const variants = ["accent", "success", "warning", "danger"] as const;

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="w-1 h-5 rounded-full bg-(--accent)" />
        <h2 className="text-lg font-black text-(--text-primary)">
          درصد پیشرفت
        </h2>
        <Badge variant="info" size="sm">
          متحرک
        </Badge>
      </div>
      <div className="space-y-4">
        <Progress value={val} label="پیشرفت کلی" showValue size="md" />
        <div className="flex gap-2">
          <Button size="sm" onClick={() => setVal((v) => Math.max(0, v - 10))}>
            -۱۰
          </Button>
          <Button
            size="sm"
            onClick={() => setVal((v) => Math.min(100, v + 10))}
          >
            +۱۰
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {variants.map((v) => (
            <div key={v} className="space-y-2">
              <p className="text-[10px] font-bold text-(--text-secondary)">
                {v}
              </p>
              <Progress value={val} variant={v} size="sm" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkeletonSection() {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="w-1 h-5 rounded-full bg-(--accent)" />
        <h2 className="text-lg font-black text-(--text-primary)">
          بارگذاری (Skeleton)
        </h2>
        <Badge variant="info" size="sm">
          جدید
        </Badge>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Glass className="rounded-2xl p-5 space-y-3">
          <p className="text-xs font-bold text-(--text-secondary) mb-2">
            واریانت‌ها
          </p>
          <Skeleton variant="text" />
          <Skeleton variant="text" className="w-3/4" />
          <div className="flex gap-3 items-center">
            <Skeleton variant="circular" width={40} height={40} />
            <Skeleton variant="rounded" className="flex-1 h-10" />
          </div>
          <Skeleton variant="rectangular" className="w-full h-24" />
        </Glass>
        <Glass className="rounded-2xl p-5">
          <p className="text-xs font-bold text-(--text-secondary) mb-2">
            گروه اسکلتون
          </p>
          <SkeletonGroup count={4} />
        </Glass>
        <Glass className="rounded-2xl p-5 space-y-3">
          <p className="text-xs font-bold text-(--text-secondary) mb-2">
            کارت در حال بارگذاری
          </p>
          <div className="space-y-3">
            <Skeleton variant="rounded" className="w-full h-32" />
            <Skeleton variant="text" />
            <Skeleton variant="text" className="w-2/3" />
          </div>
        </Glass>
      </div>
    </section>
  );
}

function ProgressAndBadgeSection() {
  return (
    <>
      <BadgeSection />
      <hr className="border-[var(--glass-border)]" />
      <ProgressSection />
      <hr className="border-[var(--glass-border)]" />
      <SkeletonSection />
    </>
  );
}

function PageInner() {
  const { toast } = useToast();
  return (
    <>
      <PageBackground />
      <div
        className="min-h-screen antialiased relative transition-colors duration-300"
        dir="rtl"
      >
        <main className="max-w-6xl mx-auto px-5 py-8 lg:py-12 space-y-12">
          <div className="text-center space-y-3">
            <h1 className="text-3xl lg:text-4xl font-black text-(--text-primary)">
              راهنمای کامپوننت‌های <span className="text-(--accent)">طریق</span>
            </h1>
            <p className="text-sm text-(--text-secondary) max-w-xl mx-auto">
              نمایش و آزمایش تمام کامپوننت‌های رابط کاربری
            </p>
          </div>

          <Glass className="rounded-3xl p-6 lg:p-8 space-y-10">
            <ButtonsSection />
            <hr className="border-[var(--glass-border)]" />
            <FormSection />
          </Glass>

          <Glass className="rounded-3xl p-6 lg:p-8 space-y-10">
            <CardsSection />
            <hr className="border-[var(--glass-border)]" />
            <TabsSection />
          </Glass>

          <Glass className="rounded-3xl p-6 lg:p-8 space-y-10">
            <DropdownSection
              notify={(msg) => toast({ type: "info", message: msg })}
            />
            <hr className="border-[var(--glass-border)]" />
            <ModalSection />
          </Glass>

          <Glass className="rounded-3xl p-6 lg:p-8 space-y-10">
            <TooltipSection />
            <hr className="border-[var(--glass-border)]" />
            <ToastSection />
          </Glass>

          <Glass className="rounded-3xl p-6 lg:p-8 space-y-10">
            <ProgressAndBadgeSection />
          </Glass>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default function UIPage() {
  return (
    <ToastProvider>
      <PageInner />
    </ToastProvider>
  );
}
