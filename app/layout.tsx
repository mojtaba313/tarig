import localFont from "next/font/local";
import type { Metadata } from "next";
import "./globals.css";
import Providers from "./_components/providers";
import { PageTransition } from "@/components/ui/page-transition";
import { PageBackground, Header } from "@/components/layout";

export const metadata: Metadata = {
  title: "طریق | حسینیه عاشقان ائمه اطهار",
  description:
    "پایگاه اطلاع‌رسانی و سامانه خدمات فرهنگی، آموزشی و اجتماعی حسینیه عاشقان ائمه اطهار (ع)",
};

const vazir = localFont({
  variable: "--font-vazir",
  src: [
    {
      path: "../public/fonts/Vazirmatn-Regular.woff2",
      weight: "400",
      style: "normal",
    },
  ],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html
        lang="fa"
        dir="rtl"
        className={`h-full antialiased ${vazir.className}`}
        style={{ colorScheme: "dark" }}
        suppressHydrationWarning
      >
        <head>
          <script
            dangerouslySetInnerHTML={{
              __html: `
                (function() {
                  try {
                    var theme = localStorage.getItem('theme');
                    if (theme === 'light') {
                      document.documentElement.classList.remove('dark');
                      document.documentElement.classList.add('light');
                      document.documentElement.style.colorScheme = 'light';
                    } else {
                      document.documentElement.classList.add('dark');
                      document.documentElement.style.colorScheme = 'dark';
                    }
                  } catch(e) {
                    document.documentElement.classList.add('dark');
                    document.documentElement.style.colorScheme = 'dark';
                  }
                })();
              `,
            }}
          />
        </head>
      <body className="min-h-full flex flex-col">
        <Providers>
          <PageBackground />
          {children}
        </Providers>
      </body>
    </html>
  );
}
