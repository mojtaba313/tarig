import { Settings } from "lucide-react";
import { SectionPlaceholder } from "../_components/section-placeholder";

export default function SettingsPage() {
  return (
    <SectionPlaceholder
      title="تنظیمات"
      description="مدیریت تنظیمات سامانه"
      icon={<Settings className="w-7 h-7" />}
    />
  );
}
