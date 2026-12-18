"use client";

import Link from "next/link";
import { useEffect } from "react";
import { logger } from "@/lib/logger";

export default function PublicError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    logger.error("Public route error", { error });
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-h1 font-bold">Something went wrong</h1>
      <p className="text-muted-foreground max-w-md">
        We had trouble loading this page. Please try again.
      </p>
      <div className="mt-2 flex gap-4">
        <button
          type="button"
          onClick={reset}
          className="text-primary underline-offset-4 hover:underline"
        >
          Try again
        </button>
        <Link href="/" className="text-primary underline-offset-4 hover:underline">
          Go home
        </Link>
      </div>
    </div>
  );
}
