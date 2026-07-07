import { BookOpen } from "lucide-react";
import { SectionPlaceholder } from "../_components/section-placeholder";

export default function ClassesPage() {
  return (
    <SectionPlaceholder
      title="مدیریت کلاس‌ها"
      description="ایجاد، ویرایش و مدیریت کلاس‌های آموزشی"
      icon={<BookOpen className="w-7 h-7" />}
    />
  );
}
