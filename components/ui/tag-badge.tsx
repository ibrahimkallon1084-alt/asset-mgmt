import { cn } from "@/lib/utils";
import type { AssetCategory } from "@/types/asset";

const CATEGORY_COLORS: Record<AssetCategory, string> = {
  Computers: "text-teal-600 dark:text-teal-300 border-teal-300/60 dark:border-teal-600/60",
  Printers: "text-brass-600 dark:text-brass-300 border-brass-300/60 dark:border-brass-600/60",
  Networking: "text-ink-600 dark:text-ink-200 border-ink-300/60 dark:border-ink-500/60",
  Furniture: "text-rust-600 dark:text-rust-300 border-rust-300/60 dark:border-rust-600/60",
  Electronics: "text-teal-600 dark:text-teal-300 border-teal-300/60 dark:border-teal-600/60",
  Vehicles: "text-rust-600 dark:text-rust-300 border-rust-300/60 dark:border-rust-600/60",
  Other: "text-ink-500 dark:text-ink-300 border-ink-300/60 dark:border-ink-500/60",
};

export function CategoryBadge({ category }: { category: AssetCategory }) {
  return (
    <span className={cn("asset-tag font-medium", CATEGORY_COLORS[category])}>
      {category}
    </span>
  );
}

export function SerialChip({ serial }: { serial: string }) {
  return <span className="asset-tag text-[rgb(var(--fg-muted))]">{serial}</span>;
}
