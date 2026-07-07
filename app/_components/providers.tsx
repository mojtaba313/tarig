"use client";

import { ReactNode } from "react";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "../../components/glass";
import { PageTransition } from "@/components/ui/page-transition";

interface Props {
  children: ReactNode;
}

const Providers = ({ children }: Props) => {
  return (
    <SessionProvider>
      <ThemeProvider>
        <PageTransition>{children}</PageTransition>
      </ThemeProvider>
    </SessionProvider>
  );
};

export default Providers;
