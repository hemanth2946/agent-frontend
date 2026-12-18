"use client";

import { useState } from "react";
import type { Client } from "@/features/clients";

export function ClientMarquee({ clients }: { clients: Client[] }) {
  const [paused, setPaused] = useState(false);
  if (!clients.length) return null;

  return (
    <section aria-labelledby="client-heading" className="border-border border-y py-6">
      <div className="agency-container mb-3 flex items-center justify-between">
        {/* DRAFT */}
        <h2 id="client-heading" className="text-muted-foreground text-sm">
          Sample clients
        </h2>
        <button
          type="button"
          className="text-sm underline motion-reduce:hidden"
          onClick={() => setPaused(!paused)}
        >
          {paused ? "Resume logos" : "Pause logos"}
        </button>
      </div>
      <div className="agency-marquee" tabIndex={0} aria-label="Client logos">
        <div
          className="agency-marquee-row"
          style={paused ? { animationPlayState: "paused" } : undefined}
        >
          {[false, true].map((duplicate) => (
            <ul
              key={String(duplicate)}
              aria-hidden={duplicate || undefined}
              className={`flex gap-5 pr-5 ${duplicate ? "agency-marquee-copy" : ""}`}
            >
              {clients.map(({ id, name, logo }) => (
                <li key={id} className="w-32 shrink-0 md:w-40">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logo}
                    alt={duplicate ? "" : name}
                    width={160}
                    height={64}
                    className="h-16 w-full object-contain"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
