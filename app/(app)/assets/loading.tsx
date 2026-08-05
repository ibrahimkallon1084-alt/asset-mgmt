import { TableSkeleton } from "@/components/assets/table-skeleton";

export default function AssetsLoading() {
  return (
    <div className="flex flex-col gap-6">
      <div className="h-14 w-full max-w-md animate-pulse rounded-tag bg-ink-100 dark:bg-ink-800" />
      <div className="card overflow-hidden p-0">
        <TableSkeleton rows={10} />
      </div>
    </div>
  );
}
