import { Header, PageBackground } from "@/components/layout";
import { ReactNode } from "react";

export default function WithHeaderLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}
