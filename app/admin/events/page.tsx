import { Calendar } from "lucide-react";
import { SectionPlaceholder } from "../_components/section-placeholder";

export default function EventsPage() {
  return (
    <SectionPlaceholder
      title="مدیریت مراسمات"
      description="ایجاد، ویرایش و مدیریت مراسمات حسینیه"
      icon={<Calendar className="w-7 h-7" />}
    />
  );
}
