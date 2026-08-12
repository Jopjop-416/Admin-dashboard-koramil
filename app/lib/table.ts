export function sortRows<Row extends Record<string, any>>(
  rows: Row[],
  sortKey: string,
  sortDir: "asc" | "desc",
): Row[] {
  return [...rows].sort((a, b) => {
    const va = a[sortKey];
    const vb = b[sortKey];
    if (typeof va === "string") {
      return sortDir === "asc"
        ? va.localeCompare(String(vb))
        : String(vb).localeCompare(va);
    }
    return sortDir === "asc" ? Number(va) - Number(vb) : Number(vb) - Number(va);
  });
}

export function filterAndSortRows<Row extends { name: string } & Record<string, any>>(
  rows: readonly Row[],
  search: string,
  sortKey: string,
  sortDir: "asc" | "desc",
): Row[] {
  const q = search.toLowerCase();
  return sortRows(
    rows.filter((row) => row.name.toLowerCase().includes(q)),
    sortKey,
    sortDir,
  );
}

export function downloadCSV(filename: string, header: unknown[], rows: unknown[][]) {
  const csv = [header, ...rows].map((row) => row.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
