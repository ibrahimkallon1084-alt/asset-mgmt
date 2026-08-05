import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { getAssets } from "@/lib/actions/assets";
import { AssetTable } from "@/components/assets/asset-table";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "All Assets — Asset Registry" };

export default async function AssetsPage() {
  const assets = await getAssets();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold">All Assets</h1>
          <p className="text-sm text-[rgb(var(--fg-muted))]">
            Search, filter, and manage every asset in the registry.
          </p>
        </div>
        <Button asChild>
          <Link href="/assets/new" prefetch={false}>
            <Plus className="h-4 w-4" />
            Add Asset
          </Link>
        </Button>
      </div>

      <AssetTable initialAssets={assets} />
    </div>
  );
}
