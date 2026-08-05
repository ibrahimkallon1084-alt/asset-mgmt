import type { Asset } from "@/types/asset";

const HEADERS = [
  "Asset Name",
  "Category",
  "Date Created",
  "Description",
  "Serial Number",
];

function toRows(assets: Asset[]) {
  return assets.map((a) => [
    a.asset_name,
    a.asset_category,
    new Date(a.created_at).toLocaleDateString(),
    a.asset_description ?? "",
    a.asset_serial_number,
  ]);
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportToCsv(assets: Asset[], filename = "assets.csv") {
  const rows = [HEADERS, ...toRows(assets)];
  const csv = rows
    .map((row) =>
      row
        .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
        .join(","),
    )
    .join("\n");

  downloadBlob(new Blob([csv], { type: "text/csv;charset=utf-8;" }), filename);
}

export async function exportToExcel(assets: Asset[], filename = "assets.xlsx") {
  const XLSX = await import("xlsx");
  const worksheet = XLSX.utils.aoa_to_sheet([HEADERS, ...toRows(assets)]);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Assets");
  XLSX.writeFile(workbook, filename);
}

export function printAssets(assets: Asset[]) {
  const rows = toRows(assets);
  const win = window.open("", "_blank");
  if (!win) return;

  win.document.write(`
    <html>
      <head>
        <title>Asset Registry — Print</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 24px; }
          h1 { font-size: 18px; margin-bottom: 12px; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #ccc; padding: 6px 8px; font-size: 12px; text-align: left; }
          th { background: #f2f2f2; }
        </style>
      </head>
      <body>
        <h1>Asset Registry</h1>
        <table>
          <thead><tr>${HEADERS.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
          <tbody>
            ${rows
              .map(
                (row) =>
                  `<tr>${row.map((c) => `<td>${escapeHtml(String(c))}</td>`).join("")}</tr>`,
              )
              .join("")}
          </tbody>
        </table>
      </body>
    </html>
  `);
  win.document.close();
  win.focus();
  win.print();
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
