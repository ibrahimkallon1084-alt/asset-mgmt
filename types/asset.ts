export const ASSET_CATEGORIES = [
  "Computers",
  "Printers",
  "Networking",
  "Furniture",
  "Electronics",
  "Vehicles",
  "Other",
] as const;

export type AssetCategory = (typeof ASSET_CATEGORIES)[number];

export interface Asset {
  id: string;
  asset_name: string;
  asset_category: AssetCategory;
  asset_description: string | null;
  asset_serial_number: string;
  created_at: string;
  updated_at: string;
}

export interface AssetInput {
  asset_name: string;
  asset_category: AssetCategory;
  asset_description?: string;
  asset_serial_number: string;
}

export interface AssetStats {
  total: number;
  categoryCount: number;
  addedThisWeek: number;
}

export type SortField = "asset_name" | "asset_category" | "created_at";
export type SortDirection = "asc" | "desc";
