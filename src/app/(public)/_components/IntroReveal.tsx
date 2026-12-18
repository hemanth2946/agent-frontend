"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/ui/brand/Logo";

import { STORAGE_PREFIX } from "@/config/constants";

const SESSION_KEY = `${STORAGE_PREFIX}intro-seen`;

export function IntroReveal() {
  const [phase, setPhase] = useState<"hidden" | "visible" | "done">("hidden");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      return;
    }

    const showTimer = setTimeout(() => setPhase("visible"), 0);
    const hideTimer = setTimeout(() => setPhase("done"), 2000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (phase === "hidden" || phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      style={{
        animation:
          phase === "visible"
            ? "fadeIn 0.5s ease-out forwards, fadeOut 0.5s 1.5s ease-in forwards"
            : undefined,
      }}
      className="bg-background pointer-events-none fixed inset-0 z-[900] flex flex-col items-center justify-center motion-reduce:hidden"
    >
      <Logo size="lg" />
    </div>
  );
}
