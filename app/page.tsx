"use client";

import { BorderLight } from "../components/glass";
import { PageBackground, Header, Footer } from "../components/layout";
import {
  NextCeremony,
  HeroSection,
  HeroBackground,
  NewsSidebar,
  QuickCards,
  UpcomingEvents,
} from "./_components";

function Home() {
  return (
    <>
      <PageBackground />

      <div
        className="min-h-screen antialiased relative transition-colors duration-300"
        dir="rtl"
      >
        <Header />

        <main className="space-y-8 lg:space-y-12 pb-6 lg:pb-10">
          {/* Hero Section — full width, compact */}
          <section className="relative overflow-hidden">
            <HeroSection />
            <HeroBackground />
          </section>

          {/* Content Section — 2-column grid */}
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 p-6 lg:p-10">
            {/* Sidebar: NextCeremony + NewsSidebar */}
            <div className="relative z-10 lg:col-span-4 lg:col-start-1 space-y-6 lg:space-y-8">
              <NextCeremony />
              <div className="hidden lg:block">
                <NewsSidebar />
              </div>
            </div>

            {/* Main content */}
            <div className="relative z-10 lg:col-span-8 lg:col-start-5 space-y-8 lg:space-y-10 mt-8 lg:mt-0">
              <QuickCards />
              <UpcomingEvents />
              <div className="lg:hidden">
                <NewsSidebar />
              </div>
            </div>
          </div>
        </main>

        <Footer />
        <BorderLight place="bottom" />
      </div>
    </>
  );
}

export default Home;
