import { cn } from "@/lib/utils";

// DRAFT

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const wordmarkSize = { sm: "text-xl", md: "text-2xl", lg: "text-4xl" };
// Script sizes: sm = header (22px), md = footer (28px), lg = intro (36px)
const taglineSize = { sm: "text-[1.375rem]", md: "text-[1.75rem]", lg: "text-[2.25rem]" };

export function Logo({ className, size = "md" }: LogoProps) {
  return (
    <span
      aria-label="House of Anbava — Independent ad agency"
      className={cn("flex flex-col items-start leading-none select-none", className)}
    >
      <span
        aria-hidden="true"
        className={cn(
          "text-foreground font-serif font-black tracking-[0.06em] uppercase",
          wordmarkSize[size],
        )}
      >
        House of Anbava
      </span>
      {/* DRAFT */}
      <span
        aria-hidden="true"
        className={cn("font-script text-foreground leading-tight font-bold", taglineSize[size])}
        style={{ fontWeight: 700 }}
      >
        Independent ad agency
      </span>
    </span>
  );
}
