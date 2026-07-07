import { Glass } from "@/components/glass";
import { Skeleton } from "@/components/ui";

interface SectionPlaceholderProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export function SectionPlaceholder({ title, description, icon }: SectionPlaceholderProps) {
  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-(--text-primary)">{title}</h1>
        <p className="text-sm text-(--text-secondary) mt-1">{description}</p>
      </div>
      <Glass className="rounded-2xl p-12 flex flex-col items-center justify-center gap-4 text-center">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-(--accent)/8 text-(--accent)">
          {icon}
        </div>
        <p className="text-lg font-black text-(--text-primary)">در حال توسعه</p>
        <p className="text-sm text-(--text-secondary) max-w-md">
          این بخش به زودی اضافه خواهد شد
        </p>
      </Glass>
    </div>
  );
}

export function SectionLoading() {
  return (
    <div className="p-6 lg:p-8 space-y-6">
      <Skeleton className="h-8 w-48 rounded-lg" />
      <Skeleton className="h-4 w-64 rounded-md" />
      <div className="rounded-2xl p-12 glass flex flex-col items-center gap-4">
        <Skeleton className="w-16 h-16 rounded-2xl" />
        <Skeleton className="h-6 w-32 rounded-md" />
        <Skeleton className="h-4 w-56 rounded-md" />
      </div>
    </div>
  );
}
