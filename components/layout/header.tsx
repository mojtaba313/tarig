"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, User, LogOut, LayoutDashboard, Menu, X, Shield } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { motion, AnimatePresence, Transition } from "framer-motion";
import { BorderLight, CornerLight, ThemeToggle } from "../glass";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import PageBackground from "./page-background";

const navItems = [
  { label: "صفحه اصلی", href: "/" },
  { label: "مراسمات", href: "/events" },
  { label: "کلاس‌ها", href: "/classes" },
  { label: "طرح‌ها", href: "/projects" },
  { label: "رسانه", href: "/media" },
  { label: "گالری", href: "/gallery" },
  { label: "درباره ما", href: "/about" },
  { label: "ارتباط با ما", href: "/contact" },
];

const NAV_BASE_CLASSES =
  "absolute left-1/2 -translate-x-1/2 flex items-center justify-between overflow-hidden border border-(--glass-border)/0";

const NAV_SCROLLED_CLASSES =
  "max-w-[1152px] top-3 w-[calc(100%-2rem)] rounded-2xl h-[75%] px-4 border-(--glass-border) backdrop-blur-[24px] backdrop-saturate-[160%]";

const NAV_UNSCROLLED_CLASSES =
  "max-w-[1440px] top-0 w-full rounded-none h-full px-10 border-transparent backdrop-blur-[8px] backdrop-saturate-[100%]";

// Transition spring
const springTransition: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 25,
};

const navbarVariants = {
  scrolled: {
    maxWidth: "1152px",
    top: "0.75rem",
    width: "calc(100% - 2rem)",
    borderRadius: "1rem",
    height: "75%",
    paddingLeft: "1rem",
    paddingRight: "1rem",
  },
  unscrolled: {
    maxWidth: "1440px",
    top: "0px",
    width: "100%",
    borderRadius: "0px",
    height: "100%",
    paddingLeft: "2.5rem",
    paddingRight: "2.5rem",
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: springTransition,
  },
};

const logoVariants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: springTransition,
  },
};

const actionsVariants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: springTransition,
  },
};

const Header = () => {
  const { data: session } = useSession();
  const router = useRouter();
  const user = session?.user;
  const userRole = (user as { role?: string })?.role;
  const isAdmin = userRole === "SUPER_ADMIN" || userRole === "CONTENT_ADMIN" || userRole === "FINANCIAL_ADMIN";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="overflow-x-hidden overflow-y-clip sticky top-0 z-50 w-full h-20 lg:h-24">
      <motion.div
        className={cn(
          NAV_BASE_CLASSES,
          scrolled ? NAV_SCROLLED_CLASSES : NAV_UNSCROLLED_CLASSES,
        )}
        initial={{ width: "100%", height: "100%" }}
        animate={scrolled ? "scrolled" : "unscrolled"}
        variants={navbarVariants}
        transition={springTransition}
      >
        <PageBackground
          wrapperClassName={cn(
            "transition-opacity duration-700 scale-105",
            !scrolled && "opacity-100",
          )}
        />

        {scrolled ? (
          <>
            <CornerLight place="top-right" />
            <CornerLight place="bottom-left" />
          </>
        ) : (
          <BorderLight place="bottom" />
        )}

        <motion.div
          className="flex items-center justify-between w-full"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div variants={logoVariants}>
            <Link
              href="/"
              className="flex items-center gap-3 relative z-10 shrink-0"
            >
              <motion.div
                className="w-10 h-10 rounded-2xl flex items-center justify-center bg-(--glass-bg) border border-(--glass-border)"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-5 h-5 rounded-full border-2 border-dashed border-(--accent) animate-spin-slow" />
              </motion.div>
              <div className="hidden sm:block">
                <h3 className="font-black text-sm lg:text-[18px] tracking-tight text-(--accent)">
                  طریق
                </h3>
                <p className="text-[10px] font-bold mt-0.5 text-(--text-secondary)">
                  حسینیه عاشقان ائمه اطهار(ع)
                </p>
              </div>
            </Link>
          </motion.div>

          <motion.nav
            variants={itemVariants}
            className="hidden lg:flex items-center gap-6 text-[13px] font-bold relative z-10 text-(--text-secondary)"
          >
            {navItems.map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className={cn(
                  "relative py-6 transition-colors duration-200",
                  i === 0 ? "text-(--accent)" : "hover:text-(--accent)",
                )}
              >
                {item.label}
                {i === 0 && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.75 rounded-t-full bg-(--accent)" />
                )}
              </Link>
            ))}
          </motion.nav>

          <motion.div
            variants={actionsVariants}
            className="flex items-center gap-2 relative z-10 text-(--text-secondary)"
          >
            <AnimatePresence mode="wait">
              {user ? (
                <motion.div
                  key="user-auth"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-2"
                >
                  <Button
                    variant="glass"
                    size="sm"
                    icon={<LayoutDashboard className="w-4 h-4" />}
                    onClick={() => router.push("/panel")}
                    className="hidden sm:inline-flex"
                  >
                    <span className="max-w-20 truncate">
                      {user.name || user.email}
                    </span>
                  </Button>
                  {isAdmin && (
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={<Shield className="w-4 h-4" />}
                      onClick={() => router.push("/admin")}
                      aria-label="پنل مدیریت"
                      className="text-(--accent)! hover:text-(--accent)!"
                    />
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={<LogOut className="w-4 h-4" />}
                    onClick={() => signOut()}
                    aria-label="خروج"
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="guest-auth"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <Button
                    variant="primary"
                    size="sm"
                    icon={<User className="w-4 h-4 stroke-[2.5]" />}
                    onClick={() => router.push("/login")}
                  >
                    <span className="hidden sm:inline">ورود / ثبت‌نام</span>
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>

            <ThemeToggle />
            <Button
              variant="glass"
              size="sm"
              icon={<Search className="w-4 h-4" />}
              aria-label="جستجو"
              className="hidden lg:inline-flex"
            />
            <Button
              variant="ghost"
              size="sm"
              icon={
                mobileOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )
              }
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "بستن منو" : "منو"}
              className="lg:hidden"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={springTransition}
            className="lg:hidden absolute top-full inset-x-0 z-40 flex flex-col items-center gap-4 py-8 text-base font-bold text-(--text-secondary) backdrop-blur-xl bg-(--page-bg)/90 border-b border-(--glass-border)"
          >
            {navItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: i * 0.04,
                  ...springTransition,
                }}
              >
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "inline-block transition-colors hover:text-(--accent)",
                    i === 0 && "text-(--accent)",
                  )}
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
            {user && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: navItems.length * 0.03,
                  ...springTransition,
                }}
              >
                <Link
                  href="/panel"
                  onClick={() => setMobileOpen(false)}
                  className="mt-4 px-6 py-3 rounded-2xl glass text-sm font-black inline-block"
                >
                  پنل کاربری
                </Link>
              </motion.div>
            )}
            {isAdmin && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: (navItems.length + 1) * 0.03,
                  ...springTransition,
                }}
              >
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="px-6 py-3 rounded-2xl text-sm font-black inline-block text-(--accent)"
                >
                  پنل مدیریت
                </Link>
              </motion.div>
            )}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;