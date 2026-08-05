"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase-server";
import { assetSchema } from "@/lib/validations/asset";
import type { Asset, AssetStats } from "@/types/asset";

export interface AssetActionState {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
}

async function isSerialNumberTaken(
  serial: string,
  excludeId?: string,
): Promise<boolean> {
  const supabase = await createClient();
  let query = supabase
    .from("assets")
    .select("id", { count: "exact", head: true })
    .eq("asset_serial_number", serial);

  if (excludeId) {
    query = query.neq("id", excludeId);
  }

  const { count, error } = await query;
  if (error) throw error;
  return (count ?? 0) > 0;
}

export async function createAsset(
  _prevState: AssetActionState,
  formData: FormData,
): Promise<AssetActionState> {
  const parsed = assetSchema.safeParse({
    asset_name: formData.get("asset_name"),
    asset_category: formData.get("asset_category"),
    asset_description: formData.get("asset_description") || undefined,
    asset_serial_number: formData.get("asset_serial_number"),
  });

  if (!parsed.success) {
    return { fieldErrors: flattenZodErrors(parsed.error) };
  }

  try {
    if (await isSerialNumberTaken(parsed.data.asset_serial_number)) {
      return {
        fieldErrors: {
          asset_serial_number: "This serial number is already registered",
        },
      };
    }

    const supabase = await createClient();
    const { error } = await supabase.from("assets").insert({
      asset_name: parsed.data.asset_name,
      asset_category: parsed.data.asset_category,
      asset_description: parsed.data.asset_description || null,
      asset_serial_number: parsed.data.asset_serial_number,
    });

    if (error) {
      if (error.code === "23505") {
        return {
          fieldErrors: {
            asset_serial_number: "This serial number is already registered",
          },
        };
      }
      return { error: error.message };
    }
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to create asset" };
  }

  revalidatePath("/assets");
  revalidatePath("/");
  return { success: true };
}

export async function updateAsset(
  id: string,
  _prevState: AssetActionState,
  formData: FormData,
): Promise<AssetActionState> {
  const parsed = assetSchema.safeParse({
    asset_name: formData.get("asset_name"),
    asset_category: formData.get("asset_category"),
    asset_description: formData.get("asset_description") || undefined,
    asset_serial_number: formData.get("asset_serial_number"),
  });

  if (!parsed.success) {
    return { fieldErrors: flattenZodErrors(parsed.error) };
  }

  try {
    if (await isSerialNumberTaken(parsed.data.asset_serial_number, id)) {
      return {
        fieldErrors: {
          asset_serial_number: "This serial number is already registered",
        },
      };
    }

    const supabase = await createClient();
    const { error } = await supabase
      .from("assets")
      .update({
        asset_name: parsed.data.asset_name,
        asset_category: parsed.data.asset_category,
        asset_description: parsed.data.asset_description || null,
        asset_serial_number: parsed.data.asset_serial_number,
      })
      .eq("id", id);

    if (error) {
      if (error.code === "23505") {
        return {
          fieldErrors: {
            asset_serial_number: "This serial number is already registered",
          },
        };
      }
      return { error: error.message };
    }
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to update asset" };
  }

  revalidatePath("/assets");
  revalidatePath("/");
  return { success: true };
}

export async function deleteAsset(id: string): Promise<AssetActionState> {
  const supabase = await createClient();
  const { error } = await supabase.from("assets").delete().eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/assets");
  revalidatePath("/");
  return { success: true };
}

export async function getAssets(): Promise<Asset[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("assets")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data as Asset[];
}

export async function getAssetById(id: string): Promise<Asset | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("assets")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data as Asset;
}

export async function getAssetStats(): Promise<AssetStats> {
  const supabase = await createClient();

  const { count: total } = await supabase
    .from("assets")
    .select("*", { count: "exact", head: true });

  const { data: categoryRows } = await supabase
    .from("assets")
    .select("asset_category");

  const categoryCount = new Set(
    (categoryRows ?? []).map((r) => r.asset_category),
  ).size;

  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);

  const { count: addedThisWeek } = await supabase
    .from("assets")
    .select("*", { count: "exact", head: true })
    .gte("created_at", weekAgo.toISOString());

  return {
    total: total ?? 0,
    categoryCount,
    addedThisWeek: addedThisWeek ?? 0,
  };
}

export async function getRecentAssets(limit = 5): Promise<Asset[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("assets")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data as Asset[];
}

function flattenZodErrors(error: import("zod").ZodError) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0]?.toString() ?? "form";
    if (!fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return fieldErrors;
}
