import { HandHelping } from "lucide-react";
import { SectionPlaceholder } from "../_components/section-placeholder";

export default function ProjectsPage() {
  return (
    <SectionPlaceholder
      title="مدیریت طرح‌ها"
      description="مدیریت طرح‌های خیریه و مشارکتی"
      icon={<HandHelping className="w-7 h-7" />}
    />
  );
}
