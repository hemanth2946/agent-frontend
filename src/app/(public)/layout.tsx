import type { ReactNode } from "react";
import { Header } from "./_components/Header";
import { Footer } from "./_components/Footer";
import { IntroReveal } from "./_components/IntroReveal";

import { SmoothScroll } from "@/providers/SmoothScroll";
import "./agency.css";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <IntroReveal />
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1" id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}
