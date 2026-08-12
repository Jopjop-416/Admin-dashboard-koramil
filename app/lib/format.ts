export function fmt(n: number | undefined | null) {
  if (n === undefined || n === null || Number.isNaN(Number(n))) return "0";
  return Number(n).toLocaleString("id-ID");
}

export function fmtK(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(2) + " jt";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + " rb";
  return String(n);
}

export function populationColor(pop: number): string {
  if (pop > 70000) return "#1d4ed8";
  if (pop > 50000) return "#2563eb";
  if (pop > 35000) return "#3b82f6";
  if (pop > 20000) return "#60a5fa";
  return "#93c5fd";
}

export function normalizeSearch(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/[aiueo]/g, "");
}

export function escapeHtml(value: unknown): string {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
