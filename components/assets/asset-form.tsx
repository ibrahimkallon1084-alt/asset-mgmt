"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, RotateCcw } from "lucide-react";
import { createAsset, updateAsset, type AssetActionState } from "@/lib/actions/assets";
import { ASSET_CATEGORIES, type Asset } from "@/types/asset";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const initialState: AssetActionState = {};

export function AssetForm({ asset }: { asset?: Asset }) {
  const router = useRouter();
  const isEdit = Boolean(asset);

  const action = isEdit
    ? updateAsset.bind(null, asset!.id)
    : createAsset;

  const [state, formAction, isPending] = useActionState(action, initialState);
  const [category, setCategory] = useState(asset?.asset_category ?? "");

  useEffect(() => {
    if (state.success) {
      toast.success(isEdit ? "Asset updated" : "Asset created");
      router.push("/assets");
    } else if (state.error) {
      toast.error(state.error);
    }
  }, [state, isEdit, router]);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="asset_name">Asset Name</Label>
        <Input
          id="asset_name"
          name="asset_name"
          defaultValue={asset?.asset_name}
          placeholder="e.g. Dell Latitude 5540"
          required
        />
        {state.fieldErrors?.asset_name && (
          <p className="text-xs text-rust-500">{state.fieldErrors.asset_name}</p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="asset_category">Asset Category</Label>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger id="asset_category">
            <SelectValue placeholder="Select a category" />
          </SelectTrigger>
          <SelectContent>
            {ASSET_CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {/* Radix Select doesn't submit a native form value on its own trigger,
            so mirror the selection into a hidden input for the Server Action. */}
        <input type="hidden" name="asset_category" value={category} />
        {state.fieldErrors?.asset_category && (
          <p className="text-xs text-rust-500">{state.fieldErrors.asset_category}</p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="asset_description">Asset Description</Label>
        <Textarea
          id="asset_description"
          name="asset_description"
          defaultValue={asset?.asset_description ?? ""}
          placeholder="Optional notes about condition, location, assigned user, etc."
        />
        {state.fieldErrors?.asset_description && (
          <p className="text-xs text-rust-500">{state.fieldErrors.asset_description}</p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="asset_serial_number">Asset Serial Number</Label>
        <Input
          id="asset_serial_number"
          name="asset_serial_number"
          defaultValue={asset?.asset_serial_number}
          placeholder="e.g. SN-2024-00931"
          className="font-mono"
          required
        />
        {state.fieldErrors?.asset_serial_number && (
          <p className="text-xs text-rust-500">{state.fieldErrors.asset_serial_number}</p>
        )}
      </div>

      <div className="mt-2 flex gap-3">
        <Button type="submit" disabled={isPending}>
          {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
          {isEdit ? "Save Changes" : "Save Asset"}
        </Button>
        <Button type="reset" variant="outline">
          <RotateCcw className="h-4 w-4" />
          Reset
        </Button>
      </div>
    </form>
  );
}
