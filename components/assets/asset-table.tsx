"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Eye,
  Pencil,
  Trash2,
  Download,
  FileSpreadsheet,
  Printer,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";
import { exportToCsv, exportToExcel, printAssets } from "@/utils/export";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CategoryBadge, SerialChip } from "@/components/ui/tag-badge";
import { EmptyState } from "@/components/assets/empty-state";
import { ViewAssetDialog } from "@/components/assets/view-asset-dialog";
import { DeleteAssetDialog } from "@/components/assets/delete-asset-dialog";
import { ASSET_CATEGORIES, type Asset, type SortDirection, type SortField } from "@/types/asset";

const PAGE_SIZE = 10;

export function AssetTable({ initialAssets }: { initialAssets: Asset[] }) {
  const [assets, setAssets] = useState(initialAssets);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);
  const [category, setCategory] = useState<string>("all");
  const [sortField, setSortField] = useState<SortField>("created_at");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [page, setPage] = useState(1);

  const [viewAsset, setViewAsset] = useState<Asset | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Asset | null>(null);

  const hasFilters = debouncedSearch.trim().length > 0 || category !== "all";

  const filtered = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    let result = assets;

    if (category !== "all") {
      result = result.filter((a) => a.asset_category === category);
    }

    if (q) {
      result = result.filter(
        (a) =>
          a.asset_name.toLowerCase().includes(q) ||
          a.asset_category.toLowerCase().includes(q) ||
          a.asset_serial_number.toLowerCase().includes(q),
      );
    }

    const sorted = [...result].sort((a, b) => {
      let cmp = 0;
      if (sortField === "created_at") {
        cmp = new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      } else {
        cmp = a[sortField].localeCompare(b[sortField]);
      }
      return sortDirection === "asc" ? cmp : -cmp;
    });

    return sorted;
  }, [assets, debouncedSearch, category, sortField, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
    setPage(1);
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown className="h-3.5 w-3.5 opacity-40" />;
    return sortDirection === "asc" ? (
      <ArrowUp className="h-3.5 w-3.5" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5" />
    );
  };

  const handleDeleted = (id: string) => {
    setAssets((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="card overflow-hidden p-0">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 border-b border-[rgb(var(--border))] p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row">
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[rgb(var(--fg-muted))]" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search name, category, serial…"
              className="pl-9"
              aria-label="Search assets"
            />
          </div>
          <Select
            value={category}
            onValueChange={(v) => {
              setCategory(v);
              setPage(1);
            }}
          >
            <SelectTrigger className="sm:w-48" aria-label="Filter by category">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {ASSET_CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportToCsv(filtered)}
            aria-label="Export to CSV"
          >
            <Download className="h-4 w-4" />
            CSV
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportToExcel(filtered)}
            aria-label="Export to Excel"
          >
            <FileSpreadsheet className="h-4 w-4" />
            Excel
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => printAssets(filtered)}
            aria-label="Print"
          >
            <Printer className="h-4 w-4" />
            Print
          </Button>
        </div>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <EmptyState hasFilters={hasFilters} />
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgb(var(--border))] text-left text-xs uppercase tracking-wide text-[rgb(var(--fg-muted))]">
                  <th className="px-4 py-3 font-medium">#</th>
                  <th className="px-4 py-3 font-medium">
                    <button
                      onClick={() => toggleSort("asset_name")}
                      className="flex items-center gap-1 hover:text-[rgb(var(--fg))]"
                    >
                      Asset Name <SortIcon field="asset_name" />
                    </button>
                  </th>
                  <th className="px-4 py-3 font-medium">
                    <button
                      onClick={() => toggleSort("asset_category")}
                      className="flex items-center gap-1 hover:text-[rgb(var(--fg))]"
                    >
                      Category <SortIcon field="asset_category" />
                    </button>
                  </th>
                  <th className="px-4 py-3 font-medium">
                    <button
                      onClick={() => toggleSort("created_at")}
                      className="flex items-center gap-1 hover:text-[rgb(var(--fg))]"
                    >
                      Date Created <SortIcon field="created_at" />
                    </button>
                  </th>
                  <th className="px-4 py-3 font-medium">Description</th>
                  <th className="px-4 py-3 font-medium">Serial Number</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((asset, i) => (
                  <tr
                    key={asset.id}
                    className="border-b border-[rgb(var(--border))] last:border-0 hover:bg-[rgb(var(--bg-subtle))]"
                  >
                    <td className="px-4 py-3 text-[rgb(var(--fg-muted))]">
                      {(currentPage - 1) * PAGE_SIZE + i + 1}
                    </td>
                    <td className="px-4 py-3 font-medium">{asset.asset_name}</td>
                    <td className="px-4 py-3">
                      <CategoryBadge category={asset.asset_category} />
                    </td>
                    <td className="px-4 py-3 text-[rgb(var(--fg-muted))]">
                      {new Date(asset.created_at).toLocaleDateString()}
                    </td>
                    <td className="max-w-xs truncate px-4 py-3 text-[rgb(var(--fg-muted))]">
                      {asset.asset_description || "—"}
                    </td>
                    <td className="px-4 py-3">
                      <SerialChip serial={asset.asset_serial_number} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`View ${asset.asset_name}`}
                          onClick={() => setViewAsset(asset)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" asChild aria-label={`Edit ${asset.asset_name}`}>
                          <Link href={`/assets/${asset.id}/edit`} prefetch={false}>
                            <Pencil className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Delete ${asset.asset_name}`}
                          onClick={() => setDeleteTarget(asset)}
                        >
                          <Trash2 className="h-4 w-4 text-rust-500" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-[rgb(var(--border))] px-4 py-3 text-sm">
            <p className="text-[rgb(var(--fg-muted))]">
              Showing {(currentPage - 1) * PAGE_SIZE + 1}–
              {Math.min(currentPage * PAGE_SIZE, filtered.length)} of {filtered.length}
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                disabled={currentPage === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-[rgb(var(--fg-muted))]">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="icon"
                disabled={currentPage === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </>
      )}

      <ViewAssetDialog
        asset={viewAsset}
        open={Boolean(viewAsset)}
        onOpenChange={(open) => !open && setViewAsset(null)}
      />
      <DeleteAssetDialog
        asset={deleteTarget}
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        onDeleted={handleDeleted}
      />
    </div>
  );
}
