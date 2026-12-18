"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { Work } from "@/features/works";

function WorkCard({ work }: { work: Work }) {
  const video = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (reducedMotion) video.current?.pause();
  }, [reducedMotion]);

  function play() {
    void video.current?.play().catch(() => setPlaying(false));
  }

  return (
    <article
      className="border-border border-b pb-4"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && !reducedMotion) play();
      }}
      onPointerLeave={() => video.current?.pause()}
    >
      <div className="bg-muted relative aspect-video overflow-hidden rounded-sm">
        {/* Media URLs come from the CMS and may point to any configured CDN. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={work.cover}
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full object-cover"
        />
        {work.video && (
          <>
            <video
              ref={video}
              src={work.video}
              preload="none"
              muted
              playsInline
              loop
              className={`absolute inset-0 size-full object-cover ${playing ? "visible" : "invisible"}`}
              onPlaying={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={() => setPlaying(false)}
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => (playing ? video.current?.pause() : play())}
              className="absolute right-3 bottom-3 rounded-full bg-black/80 px-3 py-2 text-sm text-white"
              aria-label={`${playing ? "Pause" : "Play"} preview for ${work.title}`}
            >
              {playing ? "Pause" : "Play"}
            </button>
          </>
        )}
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="font-serif text-2xl">
          <Link href={`/work/${work.slug}`} className="hover:underline">
            {work.title}
          </Link>
        </h3>
        <p className="text-muted-foreground text-right text-sm">{work.category}</p>
      </div>
    </article>
  );
}

export function WorkGrid({ works, filter = false }: { works: Work[]; filter?: boolean }) {
  const [selected, setSelected] = useState<string | null>(null);
  const categories = [...new Set(works.map(({ category }) => category))];
  const category = categories.includes(selected ?? "") ? selected : null;
  const visible = category ? works.filter((work) => work.category === category) : works;

  return (
    <>
      {filter && categories.length > 0 && (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {[null, ...categories].map((value) => (
            <button
              key={value ?? "all"}
              type="button"
              onClick={() => setSelected(value)}
              aria-pressed={category === value}
              className="border-border aria-pressed:bg-primary aria-pressed:text-primary-foreground rounded-full border px-4 py-2 text-sm"
            >
              {value ?? "All work"}
            </button>
          ))}
        </div>
      )}
      {visible.length > 0 ? (
        <div className="grid gap-x-6 gap-y-9 md:grid-cols-2">
          {visible.map((work) => (
            <WorkCard key={work.id} work={work} />
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground">No projects available yet.</p>
      )}
    </>
  );
}
