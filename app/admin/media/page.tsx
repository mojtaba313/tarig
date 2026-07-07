import { Image } from "lucide-react";
import { SectionPlaceholder } from "../_components/section-placeholder";

export default function MediaPage() {
  return (
    <SectionPlaceholder
      title="مدیریت رسانه"
      description="آپلود و مدیریت فایل‌های چندرسانه‌ای"
      // eslint-disable-next-line jsx-a11y/alt-text
      icon={<Image className="w-7 h-7" />}
    />
  );
}
