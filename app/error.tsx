"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html>
      <body>
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[rgb(var(--bg-subtle))] px-4 text-center">
          <div className="asset-tag text-rust-600">ERROR</div>
          <h1 className="font-display text-2xl font-semibold">
            Something went wrong
          </h1>
          <p className="max-w-sm text-sm text-[rgb(var(--fg-muted))]">
            An unexpected error occurred. You can try again, or head back to
            the dashboard.
          </p>
          <Button onClick={reset}>Try again</Button>
        </div>
      </body>
    </html>
  );
}
