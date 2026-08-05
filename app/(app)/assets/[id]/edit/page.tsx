import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAssetById } from "@/lib/actions/assets";
import { AssetForm } from "@/components/assets/asset-form";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: "Edit Asset — Asset Registry" };

export default async function EditAssetPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const asset = await getAssetById(id);

  if (!asset) notFound();

  return (
    <div className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Edit Asset</CardTitle>
          <CardDescription>Update the details for this asset.</CardDescription>
        </CardHeader>
        <CardContent>
          <AssetForm asset={asset} />
        </CardContent>
      </Card>
    </div>
  );
}
