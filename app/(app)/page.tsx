import Link from "next/link";
import { Plus } from "lucide-react";
import { getAssetStats, getRecentAssets } from "@/lib/actions/assets";
import { StatCards } from "@/components/dashboard/stat-cards";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { Button } from "@/components/ui/button";

export default async function DashboardPage() {
  const [stats, recentAssets] = await Promise.all([
    getAssetStats(),
    getRecentAssets(5),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold">Dashboard</h1>
          <p className="text-sm text-[rgb(var(--fg-muted))]">
            An overview of your organization&apos;s asset registry.
          </p>
        </div>
        <Button asChild>
          <Link href="/assets/new" prefetch={false}>
            <Plus className="h-4 w-4" />
            Add Asset
          </Link>
        </Button>
      </div>

      <StatCards stats={stats} />
      <RecentActivity assets={recentAssets} />
    </div>
  );
}
