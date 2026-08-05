import Link from "next/link";
import { PackageOpen, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyState({ hasFilters }: { hasFilters: boolean }) {
  if (hasFilters) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-center">
        <SearchX className="h-10 w-10 text-[rgb(var(--fg-muted))]" />
        <div>
          <p className="font-medium">No results for this filter</p>
          <p className="text-sm text-[rgb(var(--fg-muted))]">
            Try a different search term or category.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3 py-16 text-center">
      <PackageOpen className="h-10 w-10 text-[rgb(var(--fg-muted))]" />
      <div>
        <p className="font-medium">No assets yet</p>
        <p className="text-sm text-[rgb(var(--fg-muted))]">
          Get started by adding your first asset to the registry.
        </p>
      </div>
      <Button asChild size="sm" className="mt-1">
        <Link href="/assets/new" prefetch={false}>Add Asset</Link>
      </Button>
    </div>
  );
}
