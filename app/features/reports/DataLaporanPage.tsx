import { useState } from "react";
import { useRegionalData } from "../../data/RegionalDataContext";
import type { KecamatanRow } from "../../data/types";
import { fmt, fmtK } from "../../lib/format";
import { downloadCSV } from "../../lib/table";
import { Activity, Building2, Download, Filter, Map, Search, Users } from "lucide-react";

export default function DataLaporanPage() {
  const { kecamatan } = useRegionalData();
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] =
    useState<keyof KecamatanRow>("population");
  const [sortDir, setSortDir] = useState<"asc" | "desc">(
    "desc",
  );

  const filtered = kecamatan
    .filter((k) =>
      k.name.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => {
      const va = a[sortKey] as number;
      const vb = b[sortKey] as number;
      return sortDir === "asc" ? va - vb : vb - va;
    });

  const totalPop = kecamatan.reduce(
    (s, k) => s + k.population,
    0,
  );
  const totalArea = kecamatan.reduce((s, k) => s + k.area, 0);
  const totalVill = kecamatan.reduce(
    (s, k) => s + k.villages,
    0,
  );
  const totalHamlets = kecamatan.reduce(
    (s, k) => s + k.hamlets,
    0,
  );

  function exportCSV() {
    const header = [
      "No",
      "Kecamatan",
      "Penduduk",
      "Laki-laki",
      "Perempuan",
      "Luas (km²)",
      "Kepadatan",
      "Desa/Kel",
      "Melek Huruf (%)",
      "Pengangguran (%)",
    ];
    const rows = kecamatan.map((k, i) => [
      i + 1,
      k.name,
      k.population,
      k.male,
      k.female,
      k.area,
      k.density,
      k.villages,
      k.literacy,
      k.unemployment,
    ]);
    downloadCSV("data-kependudukan-lotim-2024.csv", header, rows);
  }

  function exportPDF() {
    window.print();
  }

  function toggleSort(key: keyof KecamatanRow) {
    if (sortKey === key)
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("desc");
    }
  }

  const cols: {
    key: keyof KecamatanRow;
    label: string;
    fmt: (k: KecamatanRow) => string;
  }[] = [
    { key: "name", label: "Kecamatan", fmt: (k) => k.name },
    {
      key: "population",
      label: "Penduduk",
      fmt: (k) => fmt(k.population),
    },
    {
      key: "male",
      label: "Laki-laki",
      fmt: (k) => fmt(k.male),
    },
    {
      key: "female",
      label: "Perempuan",
      fmt: (k) => fmt(k.female),
    },
    {
      key: "area",
      label: "Luas (km²)",
      fmt: (k) => k.area.toFixed(2),
    },
    {
      key: "density",
      label: "Kepadatan",
      fmt: (k) => fmt(k.density),
    },
    {
      key: "villages",
      label: "Desa/Kel",
      fmt: (k) => String(k.villages),
    },
    {
      key: "literacy",
      label: "Melek Huruf",
      fmt: (k) => k.literacy.toFixed(1) + "%",
    },
    {
      key: "unemployment",
      label: "Pengangguran",
      fmt: (k) => k.unemployment.toFixed(1) + "%",
    },
    {
      key: "growth",
      label: "Pertumbuhan",
      fmt: (k) => "+" + k.growth + "%",
    },
  ];

  return (
    <div className="px-6 pt-4 pb-6 space-y-5">
      {/* Summary row */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-card border border-border rounded-xl p-4 flex items-center gap-4">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <Users size={17} className="text-primary" />
          </div>
          <div>
            <p className="text-lg font-semibold font-sans text-foreground">
              {fmtK(totalPop)}
            </p>
            <p className="text-[10px] text-muted-foreground">
              Total Penduduk
            </p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 flex items-center gap-4">
          <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
            <Map size={17} className="text-muted-foreground" />
          </div>
          <div>
            <p className="text-lg font-semibold font-sans text-foreground">
              {totalArea.toFixed(0)} km²
            </p>
            <p className="text-[10px] text-muted-foreground">
              Total Luas Wilayah
            </p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 flex items-center gap-4">
          <div className="w-9 h-9 rounded-lg bg-amber-400/10 flex items-center justify-center">
            <Building2 size={17} className="text-amber-400" />
          </div>
          <div>
            <p className="text-lg font-semibold font-sans text-foreground">
              {totalVill}
            </p>
            <p className="text-[10px] text-muted-foreground">
              Total Desa / Kelurahan
            </p>
          </div>
        </div>
      </div>

      {/* Table card */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {/* Toolbar */}
        <div className="px-4 py-3 border-b border-border flex items-center gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search
              size={13}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kecamatan…"
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50"
            />
          </div>
          <div className="flex items-center gap-1 text-[10px] text-muted-foreground border border-border rounded-lg px-2.5 py-1.5">
            <Filter size={11} />
            <span>
              {filtered.length} dari {kecamatan.length}{" "}
              kecamatan
            </span>
          </div>
          <div className="ml-auto flex gap-2">
            <button
              onClick={exportCSV}
              className="flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-lg bg-[#217346] border border-[#217346] text-white hover:opacity-90 transition-colors"
            >
              <Download size={12} className="text-white" /> Excel (CSV)
            </button>
            <button
              onClick={exportPDF}
              className="flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-lg bg-white border border-[#EC1C24] text-[#EC1C24] hover:bg-red-50 transition-colors"
            >
              <Download size={12} className="text-[#EC1C24]" /> PDF
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-white border-b-2 border-border/70">
                <th className="text-left px-4 py-3 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider w-8 border-b-2 border-border/70 bg-white">
                  No
                </th>
                {cols.map((c) => (
                  <th
                    key={c.key}
                    onClick={() => toggleSort(c.key)}
                    className="text-left px-3 py-3 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground transition-colors whitespace-nowrap select-none border-b-2 border-border/70 bg-white"
                  >
                    <span className="flex items-center gap-1">
                      {c.label}
                      {sortKey === c.key && (
                        <span className="text-primary">
                          {sortDir === "desc" ? "↓" : "↑"}
                        </span>
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((k, i) => (
                <tr
                  key={k.id}
                  className="border-b border-border/50 hover:bg-secondary/40 transition-colors"
                >
                  <td className="px-4 py-3 font-sans text-muted-foreground text-[10px]">
                    {i + 1}
                  </td>
                  {cols.map((c) => (
                    <td
                      key={c.key}
                      className="px-3 py-3 font-sans text-foreground whitespace-nowrap"
                    >
                      {c.key === "name" ? (
                        <span className="font-medium text-foreground">
                          {c.fmt(k)}
                        </span>
                      ) : c.key === "growth" ? (
                        <span className="text-muted-foreground">
                          {c.fmt(k)}
                        </span>
                      ) : c.key === "population" ? (
                        <span className="font-semibold">
                          {c.fmt(k)}
                        </span>
                      ) : (
                        c.fmt(k)
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            {/* Footer totals */}
            <tfoot>
              <tr className="border-t border-border bg-secondary/30">
                <td className="px-4 py-3 text-[10px] font-semibold text-muted-foreground" />
                <td className="px-3 py-3 text-[10px] font-semibold text-muted-foreground">
                  TOTAL / RATA-RATA
                </td>
                <td className="px-3 py-3 font-sans font-semibold text-primary">
                  {fmt(totalPop)}
                </td>
                <td className="px-3 py-3 font-sans text-muted-foreground">
                  {fmt(
                    kecamatan.reduce((s, k) => s + k.male, 0),
                  )}
                </td>
                <td className="px-3 py-3 font-sans text-muted-foreground">
                  {fmt(
                    kecamatan.reduce((s, k) => s + k.female, 0),
                  )}
                </td>
                <td className="px-3 py-3 font-sans text-muted-foreground">
                  {totalArea.toFixed(2)}
                </td>
                <td className="px-3 py-3 font-sans text-muted-foreground">
                  {totalHamlets}
                </td>
                <td className="px-3 py-3 font-sans text-muted-foreground">
                  {totalVill}
                </td>
                <td className="px-3 py-3 font-sans text-muted-foreground">
                  {(
                    kecamatan.reduce(
                      (s, k) => s + k.literacy,
                      0,
                    ) / kecamatan.length
                  ).toFixed(1)}
                  %
                </td>
                <td className="px-3 py-3 font-sans text-muted-foreground">
                  {(
                    kecamatan.reduce(
                      (s, k) => s + k.unemployment,
                      0,
                    ) / kecamatan.length
                  ).toFixed(1)}
                  %
                </td>
                <td className="px-3 py-3 font-sans text-muted-foreground">
                  +
                  {(
                    kecamatan.reduce(
                      (s, k) => s + k.growth,
                      0,
                    ) / kecamatan.length
                  ).toFixed(1)}
                  %
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
