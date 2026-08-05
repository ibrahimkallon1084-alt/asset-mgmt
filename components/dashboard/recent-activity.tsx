import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CategoryBadge, SerialChip } from "@/components/ui/tag-badge";
import type { Asset } from "@/types/asset";

export function RecentActivity({ assets }: { assets: Asset[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        {assets.length === 0 ? (
          <p className="py-6 text-center text-sm text-[rgb(var(--fg-muted))]">
            No assets logged yet.
          </p>
        ) : (
          <ul className="flex flex-col divide-y divide-[rgb(var(--border))]">
            {assets.map((asset) => (
              <li key={asset.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div>
                  <p className="text-sm font-medium">{asset.asset_name}</p>
                  <p className="text-xs text-[rgb(var(--fg-muted))]">
                    {new Date(asset.created_at).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <CategoryBadge category={asset.asset_category} />
                  <SerialChip serial={asset.asset_serial_number} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
