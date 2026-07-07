import { PageBackground } from "@/components/layout";
import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex-1 flex items-center justify-center">
      <PageBackground wrapperClassName="opacity-100" />
      {children}
    </main>
  );
}
