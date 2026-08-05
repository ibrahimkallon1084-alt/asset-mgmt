"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { CategoryBadge, SerialChip } from "@/components/ui/tag-badge";
import type { Asset } from "@/types/asset";

export function ViewAssetDialog({
  asset,
  open,
  onOpenChange,
}: {
  asset: Asset | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  if (!asset) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{asset.asset_name}</DialogTitle>
          <DialogDescription>Asset details</DialogDescription>
        </DialogHeader>
        <dl className="flex flex-col gap-4 text-sm">
          <div className="flex items-center justify-between">
            <dt className="text-[rgb(var(--fg-muted))]">Category</dt>
            <dd>
              <CategoryBadge category={asset.asset_category} />
            </dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-[rgb(var(--fg-muted))]">Serial Number</dt>
            <dd>
              <SerialChip serial={asset.asset_serial_number} />
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-[rgb(var(--fg-muted))]">Description</dt>
            <dd>{asset.asset_description || "—"}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-[rgb(var(--fg-muted))]">Date Created</dt>
            <dd>{new Date(asset.created_at).toLocaleString()}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-[rgb(var(--fg-muted))]">Last Updated</dt>
            <dd>{new Date(asset.updated_at).toLocaleString()}</dd>
          </div>
        </dl>
      </DialogContent>
    </Dialog>
  );
}
