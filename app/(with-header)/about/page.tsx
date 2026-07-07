import { Glass } from "@/components/glass";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="p-6 lg:p-10 space-y-10 max-w-4xl mx-auto">
      <section className="text-center space-y-4">
        <h1 className="text-3xl lg:text-5xl font-black text-(--text-primary)">
          درباره <span className="text-(--accent)">طریق</span>
        </h1>
        <p className="text-(--text-secondary) max-w-2xl mx-auto leading-relaxed">
          حسینیه عاشقان ائمه اطهار (ع) با هدف گسترش فرهنگ و معارف اهل بیت (ع) فعالیت
          خود را آغاز کرده است. این مجموعه با برگزاری مراسمات مذهبی، کلاس‌های آموزشی و
          طرح‌های فرهنگی در خدمت جامعه است.
        </p>
      </section>

      <div className="grid md:grid-cols-2 gap-6">
        <Glass className="rounded-2xl p-6 space-y-3">
          <MapPin className="w-5 h-5 text-(--accent)" />
          <h3 className="font-black text-sm text-(--text-primary)">آدرس</h3>
          <p className="text-sm text-(--text-secondary) leading-relaxed">
            تهران، خیابان انقلاب، خیابان قدس، حسینیه عاشقان ائمه اطهار (ع)
          </p>
        </Glass>
        <Glass className="rounded-2xl p-6 space-y-3">
          <Phone className="w-5 h-5 text-(--accent)" />
          <h3 className="font-black text-sm text-(--text-primary)">تلفن تماس</h3>
          <p className="text-sm text-(--text-secondary)">۰۲۱-۶۶۰۰۰۰۰۰</p>
        </Glass>
        <Glass className="rounded-2xl p-6 space-y-3">
          <Mail className="w-5 h-5 text-(--accent)" />
          <h3 className="font-black text-sm text-(--text-primary)">ایمیل</h3>
          <p className="text-sm text-(--text-secondary)">info@tarig.ir</p>
        </Glass>
        <Glass className="rounded-2xl p-6 space-y-3">
          <Clock className="w-5 h-5 text-(--accent)" />
          <h3 className="font-black text-sm text-(--text-primary)">ساعت کاری</h3>
          <p className="text-sm text-(--text-secondary)">شنبه تا پنجشنبه ۸:۰۰ الی ۲۰:۰۰</p>
        </Glass>
      </div>

      <Glass className="rounded-2xl p-8 space-y-4">
        <h2 className="font-black text-lg text-(--accent) text-center">رسالت ما</h2>
        <p className="text-sm text-(--text-secondary) leading-relaxed text-center max-w-3xl mx-auto">
          حسینیه عاشقان ائمه اطهار (ع) به عنوان یک مرکز فرهنگی و مذهبی، ترویج فرهنگ
          اسلامی و ایجاد فضای مناسب برای فعالیت‌های دینی، آموزشی و اجتماعی را رسالت
          خود می‌داند. ما با برگزاری مراسمات مناسبتی، کلاس‌های آموزشی، کارگاه‌های
          فرهنگی و طرح‌های مشارکتی در خدمت شما هستیم.
        </p>
      </Glass>
    </div>
  );
}
