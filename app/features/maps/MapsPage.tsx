import { useCallback, useState } from "react";
import { useRegionalData } from "../../data/RegionalDataContext";
import type { Category, DesaRow, KecamatanRow } from "../../data/types";
import { fmtK } from "../../lib/format";
import {
  EkonomiAnalytics,
  GeografisAnalytics,
  PopulationAnalytics,
  SosialAnalytics,
} from "../dashboard/DashboardPage";
import { LeafletMap } from "./LeafletMap";
import { Map, MapPin, ChevronDown } from "lucide-react";

const CATEGORY_LABELS: Record<Category, string> = {
  penduduk: "Penduduk",
  geografis: "Geografis",
  ekonomi: "Ekonomi",
  sosial: "Sosial",
};

export default function MapsPage() {
  const { kecamatan, desaLabuhanHaji } = useRegionalData();
  const [selected, setSelected] = useState<KecamatanRow | DesaRow | null>(
    null,
  );
  const [filter, setFilter] = useState<
    "all" | "padat" | "jarang"
  >("all");
  const [category, setCategory] = useState<Category>("penduduk");
  const [viewLevel, setViewLevel] = useState<"kecamatan" | "desa">("desa");
  const activeDataSrc = viewLevel === "kecamatan" ? kecamatan : desaLabuhanHaji;

  const handleSelect = useCallback(
    (k: KecamatanRow | DesaRow) => setSelected(k),
    [],
  );

  return (
    <div className="flex h-full min-h-0">
      {/* Map container */}
      <div className="flex-1 relative min-h-[640px]">
        <LeafletMap
          filter={filter}
          selectedId={selected?.id ?? null}
          onSelect={handleSelect}
          viewLevel={viewLevel}
        />

        {/* Filter overlay */}
        <div className="absolute top-4 left-4 z-[1000] flex gap-1 pointer-events-auto">
          <div className="flex gap-1 bg-secondary rounded-md p-1 border border-border shadow-lg" style={{ backdropFilter: "blur(8px)" }}>
            <button
              onClick={() => { setViewLevel("kecamatan"); setSelected(null); }}
              className={"text-[11px] px-3 py-1.5 rounded-lg font-medium transition-all " + (viewLevel === "kecamatan" ? "bg-black text-white shadow-sm" : "text-muted-foreground hover:text-foreground")}
            >
              Kecamatan
            </button>
            <button
              onClick={() => { setViewLevel("desa"); setSelected(null); }}
              className={"text-[11px] px-3 py-1.5 rounded-lg font-medium transition-all " + (viewLevel === "desa" ? "bg-black text-white shadow-sm" : "text-muted-foreground hover:text-foreground")}
            >
              Desa
            </button>
          </div>
        </div>

        {/* Legend */}
        <div
          className="absolute bottom-4 left-4 z-[1000] bg-card/90 border border-border rounded-xl p-3 text-[10px] space-y-1.5"
          style={{ backdropFilter: "blur(8px)" }}
        >
          <p className="font-semibold text-foreground mb-2">
            Legenda Penduduk
          </p>
          {[
            { label: "> 70.000 jiwa", color: "#1d4ed8" },
            { label: "> 50.000 jiwa", color: "#2563eb" },
            { label: "> 35.000 jiwa", color: "#3b82f6" },
            { label: "> 20.000 jiwa", color: "#60a5fa" },
            { label: "≤ 20.000 jiwa", color: "#93c5fd" },
          ].map((l) => (
            <div
              key={l.label}
              className="flex items-center gap-2"
            >
              <span
                className="w-3 h-3 rounded-full inline-block shrink-0"
                style={{ background: l.color }}
              />
              <span className="text-muted-foreground">
                {l.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Panel */}
      <div className={`shrink-0 bg-card border-l border-border flex flex-col transition-all duration-300 ${selected ? 'w-[50vw]' : 'w-72'}`}>
        <div className="p-4 border-b border-border bg-card z-10 shrink-0">
          <p className="text-xs font-semibold text-foreground">
            {selected ? "Detail Wilayah & Analisis" : viewLevel === "desa" ? "Detail Desa" : "Detail Kecamatan"}
          </p>
          <p className="text-[10px] text-muted-foreground">
            {selected ? (viewLevel === "desa" ? "Statistik komprehensif desa" : "Statistik komprehensif kecamatan") : "Klik penanda di peta untuk detail"}
          </p>
        </div>

        <div className="flex-1 overflow-y-auto">
          {selected ? (
            <div className="p-4 space-y-5">
              {/* Header Info */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">
                    {viewLevel === "desa" ? `Desa ${selected.name}` : `Kecamatan ${selected.name}`}
                  </p>
                  <p className="text-[10px] text-muted-foreground truncate">
                    Lombok Timur, Nusa Tenggara Barat
                  </p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="px-3 py-1.5 text-[10px] font-medium rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors shrink-0"
                >
                  Tutup
                </button>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {/* Category selector */}
                <div className="flex w-fit shrink-0 gap-1 bg-secondary rounded-md p-1 border border-border">
                  {(Object.keys(CATEGORY_LABELS) as Category[]).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={"text-[11px] px-3 py-1.5 rounded-lg font-medium transition-all whitespace-nowrap " + (category === cat ? "bg-black text-white shadow-sm" : "text-muted-foreground hover:text-foreground")}
                    >
                      {CATEGORY_LABELS[cat]}
                    </button>
                  ))}
                </div>
                
                {/* Year Dropdown */}
                <div className="relative shrink-0 flex items-center">
                  <select 
                    defaultValue=""
                    className="px-3 py-1.5 pr-8 h-[34px] text-[11px] font-medium bg-card border border-border rounded-lg outline-none cursor-pointer hover:bg-secondary appearance-none transition-colors text-muted-foreground focus:text-foreground"
                  >
                    <option value="" disabled hidden>Tahun</option>
                    <option value="2026">2026</option>
                    <option value="2025">2025</option>
                    <option value="2024">2024</option>
                    <option value="2023">2023</option>
                  </select>
                  <ChevronDown size={13} className="absolute right-2.5 text-muted-foreground pointer-events-none" />
                </div>
              </div>

              {/* Analytics Content */}
              <div className="mt-4">
                {category === "penduduk" && (
                  <PopulationAnalytics
                    D={[selected]}
                    scaleFactor={1}
                    onDistrict={() => {}}
                    selectedDistrict={selected}
                    onClearFocus={() => setSelected(null)}
                    hideMapAndFocus={true}
                    viewLevel={viewLevel}
                    sidebarChartHeight={333}
                  />
                )}
                {category === "geografis" && <GeografisAnalytics D={[selected]} viewLevel={viewLevel} />}
                {category === "ekonomi"   && <EkonomiAnalytics D={[selected]} viewLevel={viewLevel} />}
                {category === "sosial"    && <SosialAnalytics D={[selected]} viewLevel={viewLevel} />}
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center h-full min-h-[400px]">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-3">
                <Map
                  size={20}
                  className="text-muted-foreground"
                />
              </div>
              <p className="text-xs font-medium text-foreground">
                Belum ada {viewLevel === "desa" ? "Desa" : "kecamatan"} dipilih
              </p>
              <p className="text-[10px] text-muted-foreground mt-1 max-w-[200px]">
                Klik salah satu {viewLevel === "desa" ? "penanda" : "lingkaran"} di peta untuk melihat detail informasi dan analitik wilayah.
              </p>
            </div>
          )}

          {/* Districts list (only show when no district is selected) */}
          {!selected && (
            <div className="border-t border-border p-4">
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Daftar {viewLevel === "desa" ? "Desa" : "Kecamatan"}
              </p>
              <div className="space-y-1">
                {(viewLevel === "desa" ? desaLabuhanHaji : kecamatan).map((k) => (
                  <button
                    key={k.id}
                    onClick={() => setSelected(k)}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-left transition-colors hover:bg-secondary border border-transparent`}
                  >
                    <span className="text-[11px] text-foreground">
                      {k.name}
                    </span>
                    <span className="text-[10px] font-sans text-muted-foreground">
                      {fmtK(k.population)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── DATA LAPORAN PAGE ────────────────────────────────────────────────────────
