import { ReactNode } from "react";
import { PageBackground, Header } from "@/components/layout";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageBackground />
      <Header />
      <main className="flex-1 flex items-center justify-center">
        {children}
      </main>
    </>
  );
}

