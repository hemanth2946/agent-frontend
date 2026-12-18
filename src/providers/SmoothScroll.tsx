"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import gsap from "gsap";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scroll: Lenis | undefined;

    const tick = (seconds: number) => scroll?.raf(seconds * 1000);

    function stop() {
      gsap.ticker.remove(tick);
      scroll?.destroy();
      scroll = undefined;
    }

    function syncPreference() {
      stop();
      if (preference.matches) return;
      scroll = new Lenis({ autoRaf: false });
      gsap.ticker.add(tick);
    }

    syncPreference();
    preference.addEventListener("change", syncPreference);
    return () => {
      preference.removeEventListener("change", syncPreference);
      stop();
    };
  }, []);

  return children;
}
