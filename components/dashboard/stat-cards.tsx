import { Boxes, Tags, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { AssetStats } from "@/types/asset";

export function StatCards({ stats }: { stats: AssetStats }) {
  const items = [
    { label: "Total Assets", value: stats.total, icon: Boxes, color: "text-brass-500" },
    { label: "Categories", value: stats.categoryCount, icon: Tags, color: "text-teal-500" },
    { label: "Added This Week", value: stats.addedThisWeek, icon: TrendingUp, color: "text-rust-500" },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {items.map(({ label, value, icon: Icon, color }) => (
        <Card key={label} className="flex items-center justify-between">
          <div>
            <p className="text-sm text-[rgb(var(--fg-muted))]">{label}</p>
            <p className="mt-1 font-display text-3xl font-semibold">{value}</p>
          </div>
          <div className={`rounded-tag bg-[rgb(var(--bg-subtle))] p-3 ${color}`}>
            <Icon className="h-5 w-5" />
          </div>
        </Card>
      ))}
    </div>
  );
}
