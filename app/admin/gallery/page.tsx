import { Images } from "lucide-react";
import { SectionPlaceholder } from "../_components/section-placeholder";

export default function GalleryPage() {
  return (
    <SectionPlaceholder
      title="مدیریت گالری"
      description="مدیریت تصاویر و آلبوم‌های تصویری"
      icon={<Images className="w-7 h-7" />}
    />
  );
}
