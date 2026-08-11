import { supabase } from '../lib/supabaseClient';
import {
  useState,
  useCallback,
  useEffect,
  useRef,
  useMemo,
} from "react";
import logo from "../components/asset/image/logo.png";
import bg1 from "../components/asset/image/bg1.jpg";
import bg2 from "../components/asset/image/bg2.jpg";
import bg3 from "../components/asset/image/bg 3.jpg";
import bg4 from "../components/asset/image/bg 4.jpg";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import Populasi from "./menu/populasi";
import Geographic from "./menu/geographic";
import Ekonomi from "./menu/ekonomi";
import Sosial from "./menu/sosial";
import Labuhan from "./menu/labuhan";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Treemap,
} from "recharts";
import {
  LayoutDashboard,
  Map,
  FileText,
  Users,
  TrendingUp,
  Download,
  Search,
  Filter,
  X,
  Building2,
  GraduationCap,
  Heart,
  Briefcase,
  ArrowUpRight,
  Bell,
  ChevronRight,
  ChevronDown,
  Layers,
  MapPin,
  Table2,
  BarChart3,
  Activity,
} from "lucide-react";

// ─── DATA ──────────────────────────────────────────────────────────────────────

export type KecamatanRow = {
  [key: string]: any;
  id: number;
  name: string;
  lat: number;
  lng: number;
  population: number;
  area: number;
  villages: number;
  male: number;
  female: number;
  density: number;
  literacy: number;
  unemployment: number;
  growth: number;
  gridCol: number;
  gridRow: number;
  // Extended fields
  households: number;      // jumlah KK
  schoolCount: number;     // total sekolah SD+SMP+SMA
  healthFacility: number;  // puskesmas + pustu
  posyandu: number;
  worshipPlace: number;    // masjid, musala, dll.
  roadLength: number;      // km
  elevation: number;       // mdpl
  avgSchooling: number;    // rata-rata lama sekolah (tahun)
  industry: number;        // industri kecil/RT
  markets: number;         // pasar
  cooperatives: number;    // koperasi
  pdrb: number;            // ribu rupiah per kapita
  hamlets: number;         // dusun
  distanceToCapital: number; // km ke ibukota kabupaten
  sawahPct: number;        // % lahan sawah
  aps: number;             // angka partisipasi sekolah (%)
};



export const kecamatan: KecamatanRow[] = [];

export type DesaRow = {
  [key: string]: any;
  id: number;
  name: string;
  lat: number;
  lng: number;
  population: number;
  area: number;
  male: number;
  female: number;
  density: number;
  literacy: number;
  unemployment: number;
  growth: number;
  households: number;
  schoolCount: number;
  healthFacility: number;
  posyandu: number;
  worshipPlace: number;
  roadLength: number;
  elevation: number;
  avgSchooling: number;
  industry: number;
  markets: number;
  cooperatives: number;
  pdrb: number;
  hamlets: number;
  distanceToCapital: number;
  sawahPct: number;
  aps: number;
  bpd: number;
  bpr: number;
  rt?: number;
  bankUmum?: number;
  kospin?: number;
};
const DEFAULT_DESA: DesaRow[] = [
  { id: 101, name: "Labuhan Haji", lat: -8.6584, lng: 116.5853, population: 11824, male: 5860, female: 5964, area: 4.86, density: 2433, populationPercentage: 16.99, sexRatio: 98, literacy: 95.2, unemployment: 4.1, households: 3120, schoolCount: 12, healthFacility: 3, posyandu: 8, worshipPlace: 15, roadLength: 18.5, elevation: 12, avgSchooling: 9.8, industry: 24, markets: 2, cooperatives: 5, pdrb: 14500, hamlets: 10, distanceToCapital: 7, sawahPct: 35, aps: 92, growth: 1.5, bpd: 1, bpr: 1 },
  { id: 102, name: "Tiram", lat: -8.6380, lng: 116.5960, population: 4890, male: 2410, female: 2480, area: 3.12, density: 1567, populationPercentage: 7.03, sexRatio: 97, literacy: 94.1, unemployment: 4.5, households: 1350, schoolCount: 5, healthFacility: 1, posyandu: 5, worshipPlace: 8, roadLength: 11.2, elevation: 15, avgSchooling: 9.2, industry: 12, markets: 1, cooperatives: 2, pdrb: 13200, hamlets: 6, distanceToCapital: 8, sawahPct: 40, aps: 90, growth: 1.2, bpd: 0, bpr: 0 },
  { id: 103, name: "Korleko", lat: -8.6300, lng: 116.6000, population: 7420, male: 3690, female: 3730, area: 5.40, density: 1374, populationPercentage: 10.66, sexRatio: 99, literacy: 94.8, unemployment: 3.8, households: 2100, schoolCount: 8, healthFacility: 2, posyandu: 7, worshipPlace: 11, roadLength: 14.8, elevation: 22, avgSchooling: 9.5, industry: 18, markets: 1, cooperatives: 3, pdrb: 13800, hamlets: 8, distanceToCapital: 9, sawahPct: 45, aps: 91, growth: 1.4, bpd: 1, bpr: 0 },
  { id: 104, name: "Korleko Selatan", lat: -8.6420, lng: 116.5980, population: 5120, male: 2540, female: 2580, area: 3.80, density: 1347, populationPercentage: 7.36, sexRatio: 98, literacy: 93.9, unemployment: 4.2, households: 1420, schoolCount: 6, healthFacility: 1, posyandu: 5, worshipPlace: 7, roadLength: 10.5, elevation: 18, avgSchooling: 9.0, industry: 14, markets: 0, cooperatives: 2, pdrb: 12900, hamlets: 6, distanceToCapital: 8.5, sawahPct: 42, aps: 89, growth: 1.1, bpd: 0, bpr: 0 },
  { id: 105, name: "Penedagandor", lat: -8.6900, lng: 116.5538, population: 6350, male: 3140, female: 3210, area: 4.10, density: 1548, populationPercentage: 9.13, sexRatio: 98, literacy: 95.0, unemployment: 3.9, households: 1780, schoolCount: 7, healthFacility: 2, posyandu: 6, worshipPlace: 10, roadLength: 13.0, elevation: 25, avgSchooling: 9.6, industry: 16, markets: 1, cooperatives: 3, pdrb: 14100, hamlets: 7, distanceToCapital: 7.5, sawahPct: 38, aps: 93, growth: 1.6, bpd: 1, bpr: 0 },
  { id: 106, name: "Banjarsari Barat", lat: -8.6510, lng: 116.5620, population: 5980, male: 2950, female: 3030, area: 4.50, density: 1328, populationPercentage: 8.59, sexRatio: 97, literacy: 93.5, unemployment: 4.6, households: 1650, schoolCount: 6, healthFacility: 1, posyandu: 6, worshipPlace: 9, roadLength: 12.4, elevation: 30, avgSchooling: 8.9, industry: 15, markets: 0, cooperatives: 2, pdrb: 12800, hamlets: 7, distanceToCapital: 8, sawahPct: 48, aps: 88, growth: 1.0, bpd: 0, bpr: 0 },
  { id: 107, name: "Kertasari", lat: -8.7093, lng: 116.5530, population: 5410, male: 2680, female: 2730, area: 3.90, density: 1387, populationPercentage: 7.78, sexRatio: 98, literacy: 94.3, unemployment: 4.0, households: 1490, schoolCount: 5, healthFacility: 1, posyandu: 5, worshipPlace: 8, roadLength: 11.8, elevation: 20, avgSchooling: 9.3, industry: 13, markets: 0, cooperatives: 2, pdrb: 13400, hamlets: 6, distanceToCapital: 6.5, sawahPct: 36, aps: 91, growth: 1.3, bpd: 0, bpr: 0 },
  { id: 108, name: "Tanjung", lat: -8.6650, lng: 116.5870, population: 6780, male: 3360, female: 3420, area: 4.25, density: 1595, populationPercentage: 9.74, sexRatio: 98, literacy: 95.1, unemployment: 3.7, households: 1890, schoolCount: 7, healthFacility: 2, posyandu: 7, worshipPlace: 11, roadLength: 13.6, elevation: 14, avgSchooling: 9.7, industry: 20, markets: 1, cooperatives: 4, pdrb: 14300, hamlets: 8, distanceToCapital: 6, sawahPct: 30, aps: 94, growth: 1.7, bpd: 1, bpr: 0 },
  { id: 109, name: "Tete Batu", lat: -8.5014, lng: 116.4114, population: 4230, male: 2090, female: 2140, area: 3.10, density: 1364, populationPercentage: 6.08, sexRatio: 98, literacy: 93.8, unemployment: 4.3, households: 1180, schoolCount: 4, healthFacility: 1, posyandu: 4, worshipPlace: 6, roadLength: 9.5, elevation: 16, avgSchooling: 9.1, industry: 10, markets: 0, cooperatives: 1, pdrb: 13000, hamlets: 5, distanceToCapital: 7, sawahPct: 34, aps: 89, growth: 1.1, bpd: 0, bpr: 0 },
  { id: 110, name: "Labuhan Haji Barat", lat: -8.6800, lng: 116.5670, population: 4950, male: 2450, female: 2500, area: 3.60, density: 1375, populationPercentage: 7.11, sexRatio: 98, literacy: 94.6, unemployment: 4.1, households: 1380, schoolCount: 5, healthFacility: 1, posyandu: 5, worshipPlace: 8, roadLength: 10.8, elevation: 15, avgSchooling: 9.4, industry: 12, markets: 0, cooperatives: 2, pdrb: 13600, hamlets: 6, distanceToCapital: 6.8, sawahPct: 32, aps: 92, growth: 1.3, bpd: 0, bpr: 0 },
  { id: 111, name: "Banjarsari", lat: -8.6725, lng: 116.5612, population: 3820, male: 1890, female: 1930, area: 2.85, density: 1340, populationPercentage: 5.49, sexRatio: 98, literacy: 93.7, unemployment: 4.4, households: 1060, schoolCount: 4, healthFacility: 1, posyandu: 4, worshipPlace: 6, roadLength: 8.9, elevation: 28, avgSchooling: 9.0, industry: 9, markets: 0, cooperatives: 1, pdrb: 12700, hamlets: 5, distanceToCapital: 8.2, sawahPct: 40, aps: 89, growth: 1.0, bpd: 0, bpr: 0 },
  { id: 112, name: "Tiram Utama", lat: -8.6280, lng: 116.6080, population: 2817, male: 1400, female: 1417, area: 6.09, density: 462, populationPercentage: 4.05, sexRatio: 99, literacy: 94.0, unemployment: 4.2, households: 790, schoolCount: 3, healthFacility: 1, posyandu: 3, worshipPlace: 4, roadLength: 7.5, elevation: 10, avgSchooling: 9.2, industry: 7, markets: 0, cooperatives: 1, pdrb: 13100, hamlets: 4, distanceToCapital: 8.8, sawahPct: 50, aps: 90, growth: 0.9, bpd: 0, bpr: 0 },
];

export const desaLabuhanHaji: DesaRow[] = [...DEFAULT_DESA];

export async function updateKecamatanCoord(id: number, lat: number, lng: number) {
  const k = kecamatan.find((x) => x.id === id);
  if (k) {
    k.lat = lat;
    k.lng = lng;
    try {
      const saved = localStorage.getItem("kecamatan_coords");
      const parsed = saved ? JSON.parse(saved) : {};
      parsed[id] = { lat, lng };
      localStorage.setItem("kecamatan_coords", JSON.stringify(parsed));
    } catch (e) {}

    try {
      await supabase.from("kecamatan").update({ lat, lng }).eq("id", id);
    } catch (err) {
      console.warn("Gagal update koordinat kecamatan ke Supabase:", err);
    }
  }
}

export async function updateDesaCoord(id: number, lat: number, lng: number) {
  const d = desaLabuhanHaji.find((x) => x.id === id);
  if (d) {
    d.lat = lat;
    d.lng = lng;
    try {
      const saved = localStorage.getItem("desa_coords");
      const parsed = saved ? JSON.parse(saved) : {};
      parsed[id] = { lat, lng };
      localStorage.setItem("desa_coords", JSON.stringify(parsed));
    } catch (e) {}

    try {
      await supabase.from("desa").update({ lat, lng }).eq("id", id);
    } catch (err) {
      console.warn("Gagal update koordinat desa ke Supabase:", err);
    }
  }
}

try {
  const savedDesa = localStorage.getItem("desa_coords");
  if (savedDesa) {
    const parsedDesa = JSON.parse(savedDesa);
    DEFAULT_DESA.forEach((d) => {
      if (parsedDesa[d.id]) {
        d.lat = parsedDesa[d.id].lat;
        d.lng = parsedDesa[d.id].lng;
      }
    });
  }
} catch (e) {}

// Data arrays populated from Supabase (no hardcode)
const populationTrend: { year: string; penduduk: number; laju: number }[] = [];
const ageGroups: { name: string; value: number; color: string }[] = [];
const monthlyData: { month: string; kelahiran: number; kematian: number }[] = [];

// Derived from kecamatan data (computed, not hardcoded)
function getTopDistricts() {
  return [...kecamatan].sort((a, b) => b.population - a.population).slice(0, 8);
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────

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

function normalizeSearch(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/[aiueo]/g, "");
}

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────

type Page = "dashboard" | "maps" | "labuhan_haji" | "laporan" | "populasi" | "geographic" | "ekonomi" | "sosial";

const navItems: {
  id: Page;
  label: string;
  icon: React.ReactNode;
}[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: <LayoutDashboard size={18} />,
  },
  {
    id: "maps",
    label: "Peta Wilayah",
    icon: <Map size={18} />,
  },
  {
    id: "labuhan_haji",
    label: "Data Labuhan Haji",
    icon: <Building2 size={18} />,
  },
  {
    id: "laporan",
    label: "Data Kecamatan",
    icon: <FileText size={18} />,
  },
  {
    id: "populasi",
    label: "Data Populasi",
    icon: <Users size={18} />,
  },
  {
    id: "geographic",
    label: "Data Geographic",
    icon: <MapPin size={18} />,
  },
  {
    id: "ekonomi",
    label: "Data Ekonomi",
    icon: <TrendingUp size={18} />,
  },
  {
    id: "sosial",
    label: "Data Sosial",
    icon: <Heart size={18} />,
  },
];

function Sidebar({
  page,
  onNavigate,
}: {
  page: Page;
  onNavigate: (p: Page) => void;
}) {
  return (
    <aside className="w-60 shrink-0 flex flex-col bg-sidebar border-r border-sidebar-border h-screen">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg overflow-hidden flex items-center justify-center">
            <img
              src={logo}
              alt="Logo Koramil 08"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <p className="text-md font-semibold text-foreground leading-none text-[16px]">
              Koramil 08
            </p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map((item) => {
          const active = page === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${ active ? "bg-black text-white" : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground" } mx-[0px] mt-[0px] mb-[2px] px-[11px] py-[10px]`}
            >
              <span
                className={
                  active
                    ? "text-white"
                    : "text-muted-foreground"
                }
              >
                {item.icon}
              </span>
              {item.label}
              {active && (
                <ChevronRight
                  size={14}
                  className="ml-auto text-primary"
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <Users size={14} className="text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-foreground truncate">
              Admin Dinas
            </p>
            <p className="text-[10px] text-muted-foreground truncate">
              Lombok Timur
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

// ─── TOPBAR ───────────────────────────────────────────────────────────────────

function TopBar({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  const now = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  return (
    <header className="shrink-0 h-14 flex items-center justify-between border-b border-border bg-card/50 backdrop-blur px-[23px] py-[40px]">
      <div>
        <h1 className="text-sm font-semibold text-foreground leading-none">
          {title}
        </h1>
        <p className="text-[11px] text-muted-foreground mt-0.5">
          {subtitle}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-[11px] text-muted-foreground hidden sm:block font-sans">
          {now}
        </span>
      </div>
    </header>
  );
}

// ─── STAT CARD ────────────────────────────────────────────────────────────────

function StatCard({
  icon,
  label,
  value,
  sub,
  color,
  trend,
  bgImage,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  color: string;
  trend?: number;
  bgImage?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-all duration-200 group ${bgImage ? 'text-white' : ''}`}>
      {bgImage && (
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center" 
          style={{ backgroundImage: `url(${bgImage})` }} 
        />
      )}
      {bgImage && (
        <div className="absolute inset-0 z-0 bg-black/60" />
      )}
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-3">
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center ${color}`}
          >
            {icon}
          </div>
          {trend !== undefined && (
            <span className={`flex items-center gap-0.5 text-[11px] font-sans ${bgImage ? 'text-white/80' : 'text-muted-foreground'}`}>
              <ArrowUpRight size={12} />
              {trend}%
            </span>
          )}
        </div>
        <p className={`text-xl font-semibold tracking-tight font-sans ${bgImage ? 'text-white' : 'text-foreground'}`}>
          {value}
        </p>
        <p className={`text-[11px] font-medium mt-0.5 ${bgImage ? 'text-white/90' : 'text-foreground'}`}>
          {label}
        </p>
        <p className={`text-[10px] mt-0.5 ${bgImage ? 'text-white/70' : 'text-muted-foreground'}`}>
          {sub}
        </p>
      </div>
    </div>
  );
}

// ─── MINI MAP (SVG Grid) ───────────────────────────────────────────────────────

function MiniMap({
  onSelect,
  title = "Peta Kecamatan",
  subtitle = "Klik untuk detail",
  maxHeight = 280,
}: {
  onSelect: (k: KecamatanRow) => void;
  title?: string;
  subtitle?: string;
  maxHeight?: number;
}) {
  const COLS = 8;
  const ROWS = 8;
  const CW = 52;
  const CH = 36;
  const PAD = 3;

  const grid: (KecamatanRow | null)[][] = Array.from(
    { length: ROWS },
    () => Array(COLS).fill(null),
  );
  kecamatan.forEach((k) => {
    if (k.gridRow < ROWS && k.gridCol < COLS) {
      grid[k.gridRow][k.gridCol] = k;
    }
  });

  return (
    <div className="bg-card border border-border rounded-xl p-4 overflow-hidden">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-xs font-semibold text-foreground">{title}</p>
          <p className="text-[10px] text-muted-foreground">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <span
              className="inline-block w-3 h-3 rounded-sm"
              style={{ background: "#1d4ed8" }}
            />{" "}
            &gt;70rb
          </span>
          <span className="flex items-center gap-1">
            <span
              className="inline-block w-3 h-3 rounded-sm"
              style={{ background: "#60a5fa" }}
            />{" "}
            &gt;35rb
          </span>
          <span className="flex items-center gap-1">
            <span
              className="inline-block w-3 h-3 rounded-sm"
              style={{ background: "#bfdbfe" }}
            />{" "}
            lainnya
          </span>
        </div>
      </div>
      <svg
        viewBox={`0 0 ${COLS * (CW + PAD) + PAD} ${ROWS * (CH + PAD) + PAD}`}
        className="w-full h-full"
        style={{ maxHeight }}
      >
        {grid.map((row, ri) =>
          row.map((cell, ci) => {
            if (!cell) return null;
            const x = PAD + ci * (CW + PAD);
            const y = PAD + ri * (CH + PAD);
            const col = populationColor(cell.population);
            return (
              <g
                key={cell.id}
                onClick={() => onSelect(cell)}
                className="cursor-pointer"
              >
                <rect
                  x={x}
                  y={y}
                  width={CW}
                  height={CH}
                  rx={4}
                  ry={4}
                  fill={col}
                  fillOpacity={0.18}
                  stroke={col}
                  strokeOpacity={0.5}
                  strokeWidth={1}
                />
                <rect
                  x={x}
                  y={y}
                  width={CW}
                  height={CH}
                  rx={4}
                  ry={4}
                  fill="transparent"
                  stroke={col}
                  strokeOpacity={0}
                  strokeWidth={2}
                  className="hover:stroke-opacity-100 transition-all"
                />
                <text
                  x={x + CW / 2}
                  y={y + CH / 2 - 5}
                  textAnchor="middle"
                  fontSize="7.5"
                  fontFamily="Inter, sans-serif"
                  fontWeight="600"
                  fill="#ffffff"
                  fillOpacity={0.95}
                >
                  {cell.name.length > 9
                    ? cell.name.slice(0, 8) + "…"
                    : cell.name}
                </text>
                <text
                  x={x + CW / 2}
                  y={y + CH / 2 + 7}
                  textAnchor="middle"
                  fontSize="7"
                  fontFamily="Inter, sans-serif"
                  fill={col}
                  fillOpacity={0.9}
                >
                  {fmtK(cell.population)}
                </text>
              </g>
            );
          }),
        )}
      </svg>
    </div>
  );
}

// ─── DISTRICT MODAL ───────────────────────────────────────────────────────────

function DistrictModal({
  k,
  onClose,
}: {
  k: KecamatanRow;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.7)" }}
      onClick={onClose}
    >
      <div
        className="bg-card border border-border rounded-2xl w-full max-w-md p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center">
              <MapPin size={18} className="text-primary" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">
                Kec. {k.name}
              </h2>
              <p className="text-[11px] text-muted-foreground">
                Kabupaten Lombok Timur
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center border border-border hover:bg-secondary transition-colors"
          >
            <X size={14} className="text-muted-foreground" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            {
              label: "Total Penduduk",
              value: fmt(k.population) + " jiwa",
              icon: <Users size={14} />,
              col: "text-foreground",
            },
            {
              label: "Laki-laki",
              value: fmt(k.male) + " jiwa",
              icon: <Users size={14} />,
              col: "text-foreground",
            },
            {
              label: "Perempuan",
              value: fmt(k.female) + " jiwa",
              icon: <Users size={14} />,
              col: "text-foreground",
            },
            {
              label: "Luas Wilayah",
              value: k.area.toFixed(2) + " km²",
              icon: <Map size={14} />,
              col: "text-foreground",
            },
            {
              label: "Kepadatan",
              value: fmt(k.density) + "/km²",
              icon: <Building2 size={14} />,
              col: "text-foreground",
            },
            {
              label: "Jumlah Desa",
              value: k.villages + " Desa/Kel.",
              icon: <Layers size={14} />,
              col: "text-foreground",
            },
            {
              label: "Melek Huruf",
              value: k.literacy.toFixed(1) + "%",
              icon: <GraduationCap size={14} />,
              col: "text-foreground",
            },
            {
              label: "Pengangguran",
              value: k.unemployment.toFixed(1) + "%",
              icon: <Briefcase size={14} />,
              col: "text-muted-foreground",
            },
          ].map((d) => (
            <div
              key={d.label}
              className="bg-secondary/50 border border-border rounded-lg p-3"
            >
              <div
                className={`flex items-center gap-1.5 mb-1 ${d.col}`}
              >
                {d.icon}
                <span className="text-[10px] font-medium text-muted-foreground">
                  {d.label}
                </span>
              </div>
              <p className="text-sm font-semibold font-sans text-foreground">
                {d.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 p-3 bg-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-center gap-2">
            <TrendingUp size={13} className="text-primary" />
            <span className="text-[11px] text-muted-foreground">
              Laju pertumbuhan penduduk
            </span>
            <span className="ml-auto text-xs font-sans font-semibold text-primary">
              +{k.growth}%/thn
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── TOOLTIP ──────────────────────────────────────────────────────────────────

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { name: string; value: number; color: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg p-3 shadow-xl text-xs">
      <p className="font-semibold text-foreground mb-1">
        {label}
      </p>
      {payload.map((p) => (
        <div
          key={p.name}
          className="flex items-center gap-2 text-muted-foreground"
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: p.color }}
          />
          <span>{p.name}:</span>
          <span className="font-sans font-semibold text-foreground">
            {fmt(p.value)}
          </span>
        </div>
      ))}
    </div>
  );
}

function PopulationAreaChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={populationTrend}>
        <defs>
          <linearGradient
            id="popGrad"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop
              offset="0%"
              stopColor="#3b82f6"
              stopOpacity={0.25}
            />
            <stop
              offset="100%"
              stopColor="#3b82f6"
              stopOpacity={0}
            />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="rgba(0,0,0,0.07)"
        />
        <XAxis
          dataKey="year"
          tick={{ fontSize: 10, fill: "#888" }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 10, fill: "#888" }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => fmtK(v)}
        />
        <Tooltip content={<ChartTooltip />} />
        <Area
          type="monotone"
          dataKey="penduduk"
          name="Penduduk"
          stroke="#3b82f6"
          strokeWidth={2}
          fill="url(#popGrad)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function BirthDeathBarChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={monthlyData}>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="rgba(0,0,0,0.07)"
        />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 10, fill: "#888" }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 10, fill: "#888" }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<ChartTooltip />} />
        <Bar
          dataKey="kelahiran"
          name="Kelahiran"
          fill="#10b981"
          radius={[3, 3, 0, 0]}
        />
        <Bar
          dataKey="kematian"
          name="Kematian"
          fill="#f43f5e"
          radius={[3, 3, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

function DistrictBarChart() {
  const colors = [
    "#1d4ed8",
    "#2563eb",
    "#3b82f6",
    "#0ea5e9",
    "#06b6d4",
    "#0891b2",
    "#0284c7",
    "#0369a1",
  ];
  const topDistricts = getTopDistricts();
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={topDistricts} layout="vertical">
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="rgba(0,0,0,0.07)"
          horizontal={false}
        />
        <XAxis
          type="number"
          tick={{ fontSize: 10, fill: "#888" }}
          axisLine={false}
          tickLine={false}
          tickFormatter={fmtK}
        />
        <YAxis
          type="category"
          dataKey="name"
          tick={{ fontSize: 10, fill: "#555" }}
          axisLine={false}
          tickLine={false}
          width={80}
        />
        <Tooltip content={<ChartTooltip />} />
        <Bar
          dataKey="population"
          name="Penduduk"
          radius={[0, 4, 4, 0]}
          maxBarSize={18}
        >
          {topDistricts.map((_: any, i: number) => (
            <Cell
              key={`bar-${i}`}
              fill={colors[i % colors.length]}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

// ─── EXTRA ANALYTICS DATA (populated from Supabase) ─────────────────────────

const pdrbTrend5yr: Record<string, number | string>[] = [];
const literacyTrend6yr: { yr: string; rate: number }[] = [];

const LINE_COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ec4899", "#8b5cf6", "#06b6d4", "#f43f5e", "#84cc16"];

// ─── ANALYTICS HELPERS ────────────────────────────────────────────────────────

type ColDef = { key: string; label: string; render?: (row: KecamatanRow) => React.ReactNode };

function buildDistrictTrend(districts: KecamatanRow[]): Record<string, number | string>[] {
  return [2020, 2021, 2022, 2023, 2024].map((yr) => {
    const row: Record<string, number | string> = { yr: String(yr) };
    districts.forEach((k) => {
      const back = 2024 - yr;
      row[k.name] = Math.round(k.population / Math.pow(1 + k.growth / 100, back));
    });
    return row;
  });
}

function DonutRing({ pct, label, sublabel, color, horizontal }: { pct: number; label: string; sublabel: string; color: string; horizontal?: boolean }) {
  const r = 34, cx = 46, cy = 46;
  const circ = 2 * Math.PI * r;
  const safePct = Math.max(0, Math.min(100, pct));
  const [currentPct, setCurrentPct] = useState(0);

  useEffect(() => {
    setCurrentPct(0);
    const timer = setTimeout(() => {
      setCurrentPct(safePct);
    }, 60);
    return () => clearTimeout(timer);
  }, [pct, safePct]);

  const dash = (currentPct / 100) * circ;
  return (
    <div className={`flex ${horizontal ? 'flex-row text-left' : 'flex-col text-center'} items-center gap-3 flex-1 min-w-0`}>
      <div className="relative shrink-0">
        <svg width={92} height={92}>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f0f0f0" strokeWidth={10} />
          <circle
            cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={10}
            strokeDasharray={dash + " " + circ} strokeLinecap="round"
            transform={"rotate(-90 " + cx + " " + cy + ")"}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[15px] font-bold text-foreground leading-none">{safePct}%</span>
        </div>
      </div>
      <div>
        <p className={`text-[11px] font-semibold leading-tight text-foreground ${horizontal ? '' : 'px-1'}`}>{label}</p>
        <p className={`text-[10px] text-muted-foreground leading-tight mt-0.5 ${horizontal ? '' : 'px-1'}`}>{sublabel}</p>
      </div>
    </div>
  );
}

function MetricRing({
  value,
  max,
  label,
  sublabel,
  color,
  display,
  unit,
}: {
  value: number;
  max: number;
  label: string;
  sublabel: string;
  color: string;
  display: string;
  unit?: string;
}) {
  const r = 34;
  const cx = 46;
  const cy = 46;
  const circ = 2 * Math.PI * r;
  const safePct = Math.max(0, Math.min(100, (value / max) * 100));
  const dash = (safePct / 100) * circ;

  return (
    <div className="flex flex-col items-center gap-1.5 flex-1 min-w-0">
      <div className="relative shrink-0">
        <svg width={92} height={92}>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f0f0f0" strokeWidth={10} />
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth={10}
            strokeDasharray={dash + " " + circ}
            strokeLinecap="round"
            transform={"rotate(-90 " + cx + " " + cy + ")"}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[15px] font-bold text-foreground leading-none">{display}</span>
          {unit && <span className="text-[9px] font-medium text-muted-foreground leading-none mt-0.5">{unit}</span>}
        </div>
      </div>
      <p className="text-[11px] font-semibold text-center leading-tight text-foreground px-1">{label}</p>
      <p className="text-[10px] text-muted-foreground text-center leading-tight px-1">{sublabel}</p>
    </div>
  );
}

function ThreeDonutCard({
  title,
  sub,
  donuts,
  isSidebar,
}: {
  title: string;
  sub: string;
  donuts: { pct: number; label: string; sublabel: string; color: string }[];
  isSidebar?: boolean;
}) {
  return (
    <div className="bg-card border border-border rounded-xl p-5 flex flex-col">
      <p className="text-xs font-semibold text-foreground">{title}</p>
      <p className="text-[10px] text-muted-foreground mt-0.5 mb-5">{sub}</p>
      <div className={isSidebar ? "flex flex-col gap-5 flex-1" : "flex items-start justify-around gap-2 flex-1"}>
        {donuts.map((d, i) => (
          <DonutRing key={i} {...d} horizontal={isSidebar} />
        ))}
      </div>
    </div>
  );
}

function PopulationPieCard({
  title,
  sub,
  data,
}: {
  title: string;
  sub: string;
  data: { name: string; value: number; color: string }[];
}) {
  const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, value }: any) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.58;
    const x = cx + radius * Math.cos((-midAngle * Math.PI) / 180);
    const y = cy + radius * Math.sin((-midAngle * Math.PI) / 180);

    return (
      <text
        x={x}
        y={y}
        fill="#fff"
        textAnchor="middle"
        dominantBaseline="central"
        className="text-[13px] font-bold"
      >
        {value}%
      </text>
    );
  };

  return (
    <div className="bg-card border border-border rounded-xl p-5 flex flex-col">
      <p className="text-xs font-semibold text-foreground">{title}</p>
      <p className="text-[10px] text-muted-foreground mt-0.5 mb-3">{sub}</p>
      <div className="h-[230px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              dataKey="value"
              startAngle={90}
              endAngle={-270}
              outerRadius={92}
              paddingAngle={4}
              stroke="#fff"
              strokeWidth={8}
              labelLine={false}
              label={renderLabel}
              isAnimationActive={true}
              animationDuration={1200}
              animationEasing="ease-in-out"
            >
              {data.map((item) => (
                <Cell key={item.name} fill={item.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-1.5 min-w-0">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="truncate text-[10px] font-medium text-muted-foreground">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DataTable({ cols, rows }: { cols: ColDef[]; rows: KecamatanRow[] }) {
  const headerCount = cols.length + 1;

  return (
    <div className="overflow-auto max-h-[350px] pb-3">
      <table className="w-full text-xs">
        <thead className="sticky top-0 z-10 bg-card backdrop-blur-sm">
          <tr className="bg-card shadow-[inset_0_-1px_0_rgba(0,0,0,0.18)]">
            <th className="pl-5 pr-3 py-2.5 text-center text-[10px] font-semibold text-muted-foreground uppercase w-12 tracking-wider bg-card">
              No
            </th>
            {cols.map((c) => (
              <th
                key={c.key}
                className="px-3 py-2.5 text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap bg-card"
              >
                {c.label}
              </th>
            ))}
          </tr>
          <tr aria-hidden="true">
            <th colSpan={headerCount} className="p-0">
              <div className="h-px bg-border/70" />
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.id} className="border-b border-border/40 last:border-b-0 hover:bg-secondary/30 transition-colors">
              <td className="pl-5 pr-3 py-2.5 text-[10px] text-center text-muted-foreground font-sans">{i + 1}</td>
              {cols.map((c) => (
                <td key={c.key} className="px-3 py-2.5 font-sans text-[11px] text-foreground whitespace-nowrap">
                  {c.render ? c.render(row) : String((row as Record<string, unknown>)[c.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── POPULATION ANALYTICS ─────────────────────────────────────────────────────

function PopulationAnalytics({
  D,
  scaleFactor,
  onDistrict,
  selectedDistrict,
  onClearFocus,
  hideMapAndFocus,
  viewLevel = "kecamatan",
  sidebarChartHeight = 260,
}: {
  D: any[];
  scaleFactor: number;
  onDistrict: (k: any) => void;
  selectedDistrict: any | null;
  onClearFocus: () => void;
  hideMapAndFocus?: boolean;
  viewLevel?: "kecamatan" | "desa";
  sidebarChartHeight?: number;
}) {
  const activeRows = selectedDistrict ? [selectedDistrict] : D;
  const n = activeRows.length || 1;
  const totalPop      = activeRows.reduce((s, k) => s + (Number(k.population) || 0), 0);
  const totalMale     = activeRows.reduce((s, k) => s + (Number(k.male) || 0), 0);
  const totalFemale   = activeRows.reduce((s, k) => s + (Number(k.female) || 0), 0);
  const totalArea     = activeRows.reduce((s, k) => s + (Number(k.area) || 0), 0);
  const totalSchools  = activeRows.reduce((s, k) => s + (Number(k.schoolCount) || 0), 0);
  const totalHealth   = activeRows.reduce((s, k) => s + (Number(k.healthFacility) || 0), 0);
  const avgLiteracy   = (activeRows.reduce((s, k) => s + (Number(k.literacy) || 0), 0) / n).toFixed(1);
  const avgPdrb       = Math.round(activeRows.reduce((s, k) => s + (Number(k.pdrb) || 0), 0) / n);
  const totalHH       = activeRows.reduce((s, k) => s + (Number(k.households) || 0), 0);
  const avgHouseholdSize = totalHH > 0 ? (totalPop / totalHH).toFixed(1) : "0";
  const avgDensity    = totalArea > 0 ? Math.round(totalPop / totalArea) : 0;
  const sortedByDensity = [...activeRows].sort((a, b) => (b.density || 0) - (a.density || 0));
  const mostDenseDesa = sortedByDensity[0];
  const leastDenseDesa = sortedByDensity[sortedByDensity.length - 1];
  const totalHamlets   = activeRows.reduce((s, k) => s + (Number(k.hamlets) || 0), 0);
  const totalRt        = activeRows.reduce((s, k) => s + (Number(k.rt) || 0), 0);
  const totalPosyandu  = activeRows.reduce((s, k) => s + (Number(k.posyandu) || 0), 0);
  const totalWorship   = activeRows.reduce((s, k) => s + (Number(k.worshipPlace) || 0), 0);
  const totalRoadLength = activeRows.reduce((s, k) => s + (Number(k.roadLength) || 0), 0);

  const pctLakiLaki   = totalPop > 0 ? Math.round((totalMale / totalPop) * 100) : 49;
  const pctPerempuan  = totalPop > 0 ? Math.round((totalFemale / totalPop) * 100) : 51;
  const sexRatioVal   = totalFemale > 0 ? Math.round((totalMale / totalFemale) * 100) : 100;
  const pctGrowthPos  = Math.round((activeRows.filter((k) => (k.growth || 0) >= 1.5).length / n) * 100);

  const trendScaleFactor = selectedDistrict
    ? selectedDistrict.population / 1293040
    : scaleFactor;
  const scaledTrend = populationTrend.map((r) => ({ ...r, penduduk: Math.round(r.penduduk * trendScaleFactor) }));
  const scaledVital = monthlyData.map((r) => ({ ...r, kelahiran: Math.round(r.kelahiran * trendScaleFactor), kematian: Math.round(r.kematian * trendScaleFactor) }));
  const top5 = [...activeRows].sort((a, b) => b.population - a.population).slice(0, 5);
  const trendData = buildDistrictTrend(top5);

  const popColsKec: ColDef[] = [
    { key: "name",       label: "Kecamatan",    render: (k) => <span className="font-semibold">{k.name}</span> },
    { key: "population", label: "Penduduk",     render: (k) => fmt(k.population) },
    { key: "male",       label: "Laki-laki",    render: (k) => fmt(k.male) },
    { key: "female",     label: "Perempuan",    render: (k) => fmt(k.female) },
    { key: "density",    label: "Kepadatan/km²",render: (k) => fmt(k.density) },
    { key: "households", label: "Jml KK",       render: (k) => fmt(k.households) },
    { key: "growth",     label: "Laju (%)",     render: (k) => <span className={(k.growth || 0) >= 2 ? "text-green-600 font-semibold" : "text-muted-foreground"}>{(k.growth || 0).toFixed(1)}%</span> },
  ];

  const popColsDesa: ColDef[] = [
    { key: "name", label: "Desa/Kelurahan", render: (k) => <span className="font-semibold">{k.name}</span> },
    { key: "population", label: "Jumlah", render: (k) => fmt(k.population) },
    { key: "male", label: "Laki-Laki", render: (k) => fmt(k.male) },
    { key: "female", label: "Perempuan", render: (k) => fmt(k.female) },
    { key: "populationPercentage", label: "Persentase (%)", render: (k) => ((k.populationPercentage ?? (totalPop ? (k.population / totalPop * 100) : 0)) || 0).toFixed(2) + "%" },
    { key: "density", label: "Kepadatan/km²", render: (k) => fmt(k.density) },
    { key: "sexRatio", label: "Rasio J. Kelamin", render: (k) => String(k.sexRatio ?? (k.female ? (k.male / k.female * 100).toFixed(1) : 100)) },
  ];

  const popCols = viewLevel === "desa" ? popColsDesa : popColsKec;

  const indikatorLayananBlock = (
    <div className="bg-card border border-border rounded-xl p-5">
      <p className="text-xs font-semibold text-foreground">Indikator Layanan</p>
      <p className="text-[10px] text-muted-foreground mt-0.5 mb-4">
        Pendidikan, kesehatan, dan ekonomi wilayah
      </p>
      <div className="space-y-3">
        {[
          { label: "Sekolah", value: fmt(totalSchools), note: "fasilitas", pct: Math.min(100, totalSchools / (selectedDistrict ? 50 : 760) * 100), color: "#10b981" },
          { label: "Faskes", value: fmt(totalHealth), note: "layanan", pct: Math.min(100, totalHealth / (selectedDistrict ? 10 : 130) * 100), color: "#f43f5e" },
          { label: "Melek Huruf", value: `${avgLiteracy}%`, note: "literasi", pct: Number(avgLiteracy), color: "#14b8a6" },
          { label: "PDRB/Kapita", value: `Rp ${(avgPdrb / 1000).toFixed(2)} jt`, note: "ekonomi", pct: Math.min(100, (avgPdrb / 20000) * 100), color: "#f59e0b" },
        ].map((item) => (
          <div key={item.label}>
            <div className="mb-1 flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold text-foreground leading-tight">{item.label}</p>
                <p className="text-[10px] text-muted-foreground leading-tight">{item.note}</p>
              </div>
              <p className="text-[11px] font-normal text-foreground whitespace-nowrap">{item.value}</p>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full"
                style={{ width: `${Math.max(8, item.pct)}%`, backgroundColor: item.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );



  return (
    <div className="space-y-5">
      {selectedDistrict && !hideMapAndFocus && (
        <div className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3">
          <div>
            <p className="text-xs font-semibold text-foreground">
              Fokus wilayah: {selectedDistrict.name}
            </p>
            <p className="text-[10px] text-muted-foreground">
              Grafik di bawah mengikuti wilayah yang dipilih dari peta
            </p>
          </div>
          <button
            onClick={onClearFocus}
            className="text-[11px] text-white font-medium px-3 py-1.5 rounded-lg border border-border bg-red-500 hover:bg-red-600 transition-colors"
          >
            Tampilkan semua
          </button>
        </div>
      )}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-start">
        <div className="space-y-5">
          <ThreeDonutCard
            title="Komposisi Kependudukan"
            sub={viewLevel === "desa" ? "Indikator demografis 12 desa Labuhan Haji" : "Tiga indikator demografis utama"}
            isSidebar={hideMapAndFocus}
            donuts={
              viewLevel === "desa"
                ? [
                    { pct: pctLakiLaki, label: "Laki-laki", sublabel: `${pctLakiLaki}% dari total`, color: "#0ea5e9" },
                    { pct: pctPerempuan, label: "Perempuan", sublabel: `${pctPerempuan}% dari total`, color: "#ec4899" },
                    { pct: Math.min(100, sexRatioVal), label: "Rasio Jenis Kelamin", sublabel: `${sexRatioVal} Laki per 100 Pr`, color: "#8b5cf6" },
                  ]
                : [
                    { pct: pctPerempuan,  label: "Perempuan",    sublabel: "% dari total penduduk",          color: "#ec4899" },
                    { pct: pctGrowthPos,  label: "Laju Positif", sublabel: "Kec. tumbuh ≥ 1.5%/thn",        color: "#10b981" },
                    { pct: Math.round((activeRows.filter((k) => (k.literacy || 0) >= 90).length / n) * 100),
                      label: "Melek Huruf Tinggi", sublabel: "Kec. dgn literasi ≥ 90%", color: "#8b5cf6" },
                  ]
            }
          />

          <div className="bg-card border border-border rounded-xl p-4 sm:p-5">
            <p className="text-xs font-semibold text-foreground">Demografi & Rumah Tangga</p>
            <p className="text-[10px] text-muted-foreground mt-0.5 mb-3.5">
              {selectedDistrict ? `Ringkasan demografi ${selectedDistrict.name}` : (viewLevel === "desa" ? "Ringkasan demografi 12 desa Labuhan Haji" : "Ringkasan demografi seluruh kecamatan")}
            </p>
            <div className="space-y-3.5">
              <div className="relative overflow-hidden rounded-xl border border-blue-100 dark:border-blue-900/40 bg-gradient-to-br from-blue-50/80 via-slate-50 to-indigo-50/60 dark:from-slate-900 dark:to-blue-950/40 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold text-blue-900 dark:text-blue-200">Total Kepala Keluarga (KK)</p>
                    <p className="mt-1 text-xl font-bold leading-tight text-slate-900 dark:text-slate-100">
                      {fmt(totalHH)}<span className="text-xs font-medium text-slate-600 dark:text-slate-400 ml-1">KK</span>
                    </p>
                    <p className="text-[10px] text-slate-600 dark:text-slate-400 mt-0.5">Rata-rata {avgHouseholdSize} jiwa / KK</p>
                  </div>
                  <div className="flex h-10 items-end gap-1 shrink-0 px-1">
                    <span className="w-2.5 rounded-t bg-blue-400/80" style={{ height: `${Math.min(100, Math.max(25, (totalHH / (selectedDistrict ? 2000 : 35000)) * 100))}%` }} title="KK" />
                    <span className="w-2.5 rounded-t bg-blue-600" style={{ height: `${Math.min(100, Math.max(25, (totalMale / (totalPop || 1)) * 100))}%` }} title="Laki-laki" />
                    <span className="w-2.5 rounded-t bg-indigo-600" style={{ height: `${Math.min(100, Math.max(25, (totalFemale / (totalPop || 1)) * 100))}%` }} title="Perempuan" />
                  </div>
                </div>
              </div>

              {[
                { label: "Kepadatan Penduduk", value: `${fmt(avgDensity)} /km²`, note: "jiwa per km²", pct: Math.min(100, (avgDensity / 2500) * 100), color: "#3b82f6" },
                { label: "Rata-rata Ukuran KK", value: `${avgHouseholdSize} jiwa`, note: "anggota / KK", pct: Math.min(100, (Number(avgHouseholdSize) / 5) * 100), color: "#10b981" },
                { label: "Rasio Jenis Kelamin", value: `${sexRatioVal} : 100`, note: "L per 100 P", pct: Math.min(100, sexRatioVal), color: "#8b5cf6" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-1 flex items-center justify-between gap-2 text-[10px]">
                    <div className="min-w-0 truncate">
                      <span className="font-semibold text-foreground">{item.label}</span>
                      <span className="text-muted-foreground ml-1 text-[9px]">({item.note})</span>
                    </div>
                    <span className="font-medium text-foreground shrink-0">{item.value}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.max(8, item.pct)}%`, backgroundColor: item.color }} />
                  </div>
                </div>
              ))}

              {/* Sorotan Kependudukan / Ringkasan Wilayah (tampil di dashboard utama, disembunyikan di panel samping) */}
              {!hideMapAndFocus && !(viewLevel === "desa" && !hideMapAndFocus) && (
                <div className="rounded-xl border border-border bg-secondary/30 p-3">
                  {selectedDistrict ? (
                    <div className="grid grid-cols-2 gap-2 text-center text-[10px]">
                      <div className="rounded-lg bg-card border border-border/50 p-2 min-w-0">
                        <p className="text-[9px] text-muted-foreground">Luas Wilayah</p>
                        <p className="mt-0.5 text-xs font-bold text-foreground">{selectedDistrict.area} km²</p>
                      </div>
                      <div className="rounded-lg bg-card border border-border/50 p-2 min-w-0">
                        <p className="text-[9px] text-muted-foreground">Lahan Sawah</p>
                        <p className="mt-0.5 text-xs font-bold text-emerald-600">{selectedDistrict.sawahPct ?? 0}%</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <p className="text-[10px] font-semibold text-foreground">Sorotan Kependudukan</p>
                        <span className="text-[9px] text-muted-foreground">{n} {viewLevel === "desa" ? "desa" : "kecamatan"}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="rounded-lg bg-card border border-border/50 p-2 min-w-0">
                          <p className="text-[9px] text-muted-foreground">Terpadat</p>
                          <p className="mt-0.5 text-[10px] font-bold text-foreground truncate" title={mostDenseDesa?.name}>{mostDenseDesa?.name ?? "-"}</p>
                          <p className="text-[9px] font-medium text-blue-600">{fmt(mostDenseDesa?.density)}/km²</p>
                        </div>
                        <div className="rounded-lg bg-card border border-border/50 p-2 min-w-0">
                          <p className="text-[9px] text-muted-foreground">Paling Renggang</p>
                          <p className="mt-0.5 text-[10px] font-bold text-foreground truncate" title={leastDenseDesa?.name}>{leastDenseDesa?.name ?? "-"}</p>
                          <p className="text-[9px] font-medium text-emerald-600">{fmt(leastDenseDesa?.density)}/km²</p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          {!hideMapAndFocus && viewLevel !== "desa" && indikatorLayananBlock}

          {/* Mode Desa: Jumlah Dusun & RT Menurut Desa (Hanya di Dashboard Utama di kolom kiri) */}
          {viewLevel === "desa" && !hideMapAndFocus && (
            <div className="bg-card border border-border rounded-xl p-4 sm:p-5">
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <p className="text-xs font-semibold text-foreground">Jumlah Dusun & RT Menurut Desa</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">Klasifikasi Wilayah Administrasi Desa</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-medium text-black dark:text-emerald-400">{totalHamlets} Dusun / {totalRt} RT</span>
                  <p className="text-[9px] text-muted-foreground">Total Wilayah Administrasi</p>
                </div>
              </div>

              {/* Chart Dusun & RT per Desa */}
              <div className="mt-2 pt-2 border-t border-border/50">
                <div className="flex items-center justify-between text-[10px] text-muted-foreground mb-2">
                  <span className="font-medium text-foreground">Distribusi Dusun & RT per Desa</span>
                  <div className="flex items-center gap-3 text-[9px]">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> Dusun</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-600 inline-block" /> RT</span>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={165}>
                  <BarChart
                    data={(D && D.length > 0 ? D : activeRows).map((k) => ({
                      name: k.name.length > 10 ? k.name.slice(0, 9) + "…" : k.name,
                      fullName: k.name,
                      dusun: Number(k.hamlets) || 0,
                      rt: Number(k.rt) || 0,
                    }))}
                    margin={{ top: 5, right: 5, left: -20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                    <XAxis dataKey="name" tick={{ fontSize: 8, fill: "#888" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 9, fill: "#888" }} axisLine={false} tickLine={false} allowDecimals={false} />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const d = payload[0].payload;
                          return (
                            <div className="rounded-lg border border-border bg-card p-2 text-[10px] shadow-md space-y-1">
                              <p className="font-bold text-foreground">{d.fullName}</p>
                              <div className="flex items-center justify-between gap-3 text-emerald-600 dark:text-emerald-400">
                                <span>Jumlah Dusun:</span> <span className="font-bold">{d.dusun} dusun</span>
                              </div>
                              <div className="flex items-center justify-between gap-3 text-indigo-600 dark:text-indigo-400">
                                <span>Jumlah RT:</span> <span className="font-bold">{d.rt} RT</span>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar dataKey="dusun" name="Dusun" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
                    <Bar dataKey="rt" name="RT" stackId="a" fill="#6366f1" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
        <div className="xl:col-span-2 space-y-5">
        {!hideMapAndFocus && (
          <PopulationBubbleMap
            selectedId={selectedDistrict?.id ?? null}
            onSelect={(k) => {
              onDistrict(k);
            }}
            onClearFocus={() => {
              onClearFocus();
            }}
            height={360}
            viewLevel={viewLevel}
          />
        )}

        {/* Chart Tren & Kelahiran: hanya tampil di mode kecamatan */}
        {viewLevel !== "desa" && (
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="text-xs font-semibold text-foreground">Perbandingan 5 Kecamatan Terpadat 2020–2024</p>
            <p className="text-[10px] text-muted-foreground mb-2">Tren populasi multi-kecamatan</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mb-3">
              {top5.map((k, i) => (
                <div key={k.id} className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full inline-block shrink-0" style={{ background: LINE_COLORS[i] }} />
                  <span className="text-[10px] text-muted-foreground">{k.name}</span>
                </div>
              ))}
            </div>
            <ResponsiveContainer width="100%" height={185}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="yr" tick={{ fontSize: 10, fill: "#888" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#888" }} axisLine={false} tickLine={false} tickFormatter={fmtK} />
                <Tooltip formatter={(v, name) => [fmt(Number(v)), String(name)]} />
                {top5.map((k, i) => (
                  <Line key={k.id} type="monotone" dataKey={k.name} stroke={LINE_COLORS[i]} strokeWidth={2} dot={false} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out" />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {viewLevel !== "desa" && (
          <div className="bg-card border border-border rounded-xl p-4 min-h-[160px]">
            <p className="text-xs font-semibold text-foreground">Kelahiran vs Kematian 2024</p>
            <p className="text-[10px] text-muted-foreground mb-2">Vital statistik bulanan kabupaten</p>
            <div className="flex gap-4 mb-3">
              <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><span className="w-3 h-2.5 rounded-sm bg-emerald-500 inline-block" /> Kelahiran</div>
              <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><span className="w-3 h-2.5 rounded-sm bg-rose-500 inline-block" /> Kematian</div>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={scaledVital}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="month" tick={{ fontSize: 9, fill: "#888" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#888" }} axisLine={false} tickLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="kelahiran" name="Kelahiran" fill="#10b981" radius={[3, 3, 0, 0]} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out" />
                <Bar dataKey="kematian"  name="Kematian"  fill="#f43f5e" radius={[3, 3, 0, 0]} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Mode Desa: Lollipop Chart Perbandingan Penduduk per Desa */}
        {viewLevel === "desa" && (
          <div className="bg-card border border-border rounded-xl p-5">
            <p className="text-xs font-semibold text-foreground mb-1">Perbandingan Penduduk per Desa</p>
            <p className="text-[10px] text-muted-foreground mb-3">Distribusi populasi 12 desa Kecamatan Labuhan Haji</p>
            <ResponsiveContainer width="100%" height={hideMapAndFocus ? sidebarChartHeight : 360}>
              <BarChart
                layout="vertical"
                data={[...D].sort((a, b) => b.population - a.population)}
                margin={{ top: 5, right: 35, left: 10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 9, fill: "#888" }} axisLine={false} tickLine={false} tickFormatter={fmtK} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 9, fill: "#555" }} axisLine={false} tickLine={false} width={95} />
                <Tooltip formatter={(v: number) => [fmt(v) + " jiwa", "Penduduk"]} />
                <Bar
                  dataKey="population"
                  name="Penduduk"
                  fill="#0ea5e9"
                  isAnimationActive={true}
                  animationDuration={1200}
                  animationEasing="ease-in-out"
                  shape={(props: any) => {
                    const { x, y, width, height, fill } = props;
                    const circleX = x + width;
                    const circleY = y + height / 2;
                    return (
                      <g>
                        {/* Garis batang tipis (Lollipop stick) */}
                        <line x1={x} y1={circleY} x2={circleX} y2={circleY} stroke={fill} strokeWidth={2} strokeLinecap="round" opacity={0.8} />
                        {/* Lingkaran (Lollipop head) */}
                        <circle cx={circleX} cy={circleY} r={6} fill={fill} stroke="#ffffff" strokeWidth={2} />
                      </g>
                    );
                  }}
                >
                  {[...D].sort((a, b) => b.population - a.population).map((_, i) => {
                    const barColors = ["#3b82f6","#0ea5e9","#10b981","#14b8a6","#8b5cf6","#f59e0b","#f43f5e","#ec4899","#6366f1","#84cc16","#f97316","#06b6d4"];
                    return <Cell key={i} fill={barColors[i % barColors.length]} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Mode Desa: Jumlah Dusun & RT Menurut Desa (Khusus di Panel Samping) */}
        {viewLevel === "desa" && hideMapAndFocus && (
          <div className="bg-card border border-border rounded-xl p-4 sm:p-5">
            <div className="flex items-start justify-between gap-2 mb-3">
              <div>
                <p className="text-xs font-semibold text-foreground">Jumlah Dusun & RT Menurut Desa</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Klasifikasi Wilayah Administrasi Desa</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{totalHamlets} Dusun / {totalRt} RT</span>
                <p className="text-[9px] text-muted-foreground">Total Wilayah Administrasi</p>
              </div>
            </div>

            {/* Chart Dusun & RT per Desa */}
            <div className="mt-2 pt-2 border-t border-border/50">
              <div className="flex items-center justify-between text-[10px] text-muted-foreground mb-2">
                <span className="font-medium text-foreground">Distribusi Dusun & RT per Desa</span>
                <div className="flex items-center gap-3 text-[9px]">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> Dusun</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-600 inline-block" /> RT</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={165}>
                <BarChart
                  data={(D && D.length > 0 ? D : activeRows).map((k) => ({
                    name: k.name.length > 10 ? k.name.slice(0, 9) + "…" : k.name,
                    fullName: k.name,
                    dusun: Number(k.hamlets) || 0,
                    rt: Number(k.rt) || 0,
                  }))}
                  margin={{ top: 5, right: 5, left: -20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                  <XAxis dataKey="name" tick={{ fontSize: 8, fill: "#888" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 9, fill: "#888" }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const d = payload[0].payload;
                        return (
                          <div className="rounded-lg border border-border bg-card p-2 text-[10px] shadow-md space-y-1">
                            <p className="font-bold text-foreground">{d.fullName}</p>
                            <div className="flex items-center justify-between gap-3 text-emerald-600 dark:text-emerald-400">
                              <span>Jumlah Dusun:</span> <span className="font-bold">{d.dusun} dusun</span>
                            </div>
                            <div className="flex items-center justify-between gap-3 text-indigo-600 dark:text-indigo-400">
                              <span>Jumlah RT:</span> <span className="font-bold">{d.rt} RT</span>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="dusun" name="Dusun" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="rt" name="RT" stackId="a" fill="#6366f1" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {hideMapAndFocus && viewLevel !== "desa" && indikatorLayananBlock}
      </div>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-border flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-foreground">Tabel Rekapitulasi Kependudukan</p>
            <p className="text-[10px] text-muted-foreground">{D.length} {viewLevel === "desa" ? "desa" : "kecamatan"} — diurutkan berdasarkan populasi</p>
          </div>
          <span className="text-[10px] font-sans font-semibold text-muted-foreground bg-secondary px-2 py-1 rounded">{fmt(totalPop)} jiwa</span>
        </div>
        <DataTable cols={popCols} rows={[...D].sort((a, b) => b.population - a.population)} />
      </div>
    </div>
  );
}

// ─── GEOGRAFIS ANALYTICS ──────────────────────────────────────────────────────

function GeografisAnalytics({ D, viewLevel = "kecamatan" }: { D: any[]; viewLevel?: "kecamatan" | "desa" }) {
  const n = D.length || 1;
  const avgSawah  = D.reduce((s, k) => s + (Number(k.sawahPct) || 0), 0) / n;
  const totalArea = D.reduce((s, k) => s + (Number(k.area) || 0), 0);

  const pctSawah   = Math.round(avgSawah);
  const pctBesar   = viewLevel === "desa" ? Math.round((D.filter((k) => (k.area || 0) > 3).length / n) * 100) : Math.round((D.filter((k) => (k.villages || 0) > 8).length / n) * 100);
  const pctDataran = Math.round((D.filter((k) => (k.elevation || 0) < 100).length / n) * 100);

  const byArea     = [...D].sort((a, b) => b.area - a.area);
  const byDensity  = [...D].sort((a, b) => b.density - a.density).slice(0, 8);
  const roadVsArea = [...D].sort((a, b) => b.area - a.area).slice(0, 8).map((k) => ({
    name: k.name, area: Math.round(k.area || 0), road: k.roadLength || 0,
  }));

  const geoColsKec: ColDef[] = [
    { key: "name",              label: "Kecamatan",      render: (k) => <span className="font-semibold">{k.name}</span> },
    { key: "area",              label: "Luas (km²)",     render: (k) => (k.area || 0).toFixed(2) },
    { key: "villages",          label: "Desa/Kel",       render: (k) => String(k.villages || 0) },
    { key: "hamlets",           label: "Dusun",          render: (k) => String(k.hamlets || 0) },
    { key: "roadLength",        label: "Jalan (km)",     render: (k) => String(k.roadLength || 0) },
    { key: "elevation",         label: "Elevasi (m)",    render: (k) => String(k.elevation || 0) },
    { key: "sawahPct",          label: "Sawah (%)",      render: (k) => (k.sawahPct || 0).toFixed(0) + "%" },
    { key: "distanceToCapital", label: "Jarak Kab (km)", render: (k) => String(k.distanceToCapital || 0) },
  ];

  const geoColsDesa: ColDef[] = [
    { key: "name",              label: "Desa/Kelurahan",    render: (k) => <span className="font-semibold">{k.name}</span> },
    { key: "area",              label: "Luas (km²)",        render: (k) => (k.area || 0).toFixed(2) },
    { key: "areaPercentage",    label: "% Luas",            render: (k) => ((k.areaPercentage ?? (totalArea ? (k.area / totalArea * 100) : 0)) || 0).toFixed(2) + "%" },
    { key: "hamlets",           label: "Dusun",             render: (k) => String(k.hamlets || 0) },
    { key: "roadLength",        label: "Jalan (km)",        render: (k) => (k.roadLength || 0).toFixed(1) },
    { key: "elevation",         label: "Elevasi (m)",       render: (k) => String(k.elevation || 0) },
    { key: "sawahPct",          label: "Sawah (%)",         render: (k) => (k.sawahPct || 0).toFixed(0) + "%" },
    { key: "distanceToCapital", label: "Jarak Kab (km)",    render: (k) => (k.distanceToCapital || 0).toFixed(1) },
  ];

  const geoCols = viewLevel === "desa" ? geoColsDesa : geoColsKec;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <ThreeDonutCard
          title="Karakteristik Wilayah"
          sub="Distribusi lahan dan topografi"
          donuts={[
            { pct: pctSawah,   label: "Lahan Sawah",    sublabel: "Rata-rata dari total lahan",   color: "#10b981" },
            { pct: pctBesar,   label: viewLevel === "desa" ? "Desa Luas (>3km²)" : "Kec. Besar (>8 Desa)", sublabel: viewLevel === "desa" ? "Desa dengan lahan luas" : "Kecamatan dgn lebih dari 8 desa", color: "#0ea5e9" },
            { pct: pctDataran, label: "Dataran Rendah", sublabel: "Elevasi di bawah 100 mdpl",    color: "#f59e0b" },
          ]}
        />
        <div className="xl:col-span-2 bg-card border border-border rounded-xl p-4">
          <p className="text-xs font-semibold text-foreground">{viewLevel === "desa" ? "Luas Wilayah per Desa" : "Luas Wilayah per Kecamatan"}</p>
          <p className="text-[10px] text-muted-foreground mb-3">{D.length} {viewLevel === "desa" ? "desa" : "kecamatan"} — total {totalArea.toFixed(0)} km²</p>
          <ResponsiveContainer width="100%" height={195}>
            <BarChart data={byArea} layout="vertical" margin={{ left: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 9, fill: "#888" }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 8.5, fill: "#555" }} axisLine={false} tickLine={false} width={76} />
              <Tooltip formatter={(v: number) => [v.toFixed(2) + " km²", "Luas"]} />
              <Bar dataKey="area" name="Luas" fill="#10b981" radius={[0, 4, 4, 0]} maxBarSize={11} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out">
                {byArea.map((_, i) => <Cell key={i} fill={i < 3 ? "#059669" : i < 7 ? "#10b981" : "#6ee7b7"} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs font-semibold text-foreground">Kepadatan Penduduk (Jiwa / km²)</p>
          <p className="text-[10px] text-muted-foreground mb-3">{D.length > 8 ? "8" : D.length} {viewLevel === "desa" ? "desa" : "kecamatan"} dengan kepadatan tertinggi</p>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={byDensity} layout="vertical" margin={{ left: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 9, fill: "#888" }} axisLine={false} tickLine={false} tickFormatter={fmtK} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 8.5, fill: "#555" }} axisLine={false} tickLine={false} width={76} />
              <Tooltip formatter={(v: number) => [fmt(v) + " jiwa/km²", "Kepadatan"]} />
              <Bar dataKey="density" name="Kepadatan" fill="#0ea5e9" radius={[0, 4, 4, 0]} maxBarSize={16} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out">
                {byDensity.map((_, i) => <Cell key={i} fill={i === 0 ? "#0284c7" : i < 3 ? "#0ea5e9" : "#38bdf8"} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs font-semibold text-foreground">Luas Wilayah vs Panjang Jalan</p>
          <p className="text-[10px] text-muted-foreground mb-2">{D.length > 8 ? "8" : D.length} {viewLevel === "desa" ? "desa" : "kecamatan"} terluas — infrastruktur jalan</p>
          <div className="flex gap-4 mb-3">
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><span className="w-3 h-2.5 rounded-sm bg-emerald-500 inline-block" /> Luas (km²)</div>
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><span className="w-3 h-2.5 rounded-sm bg-sky-500 inline-block" /> Jalan (km)</div>
          </div>
          <ResponsiveContainer width="100%" height={195}>
            <BarChart data={roadVsArea}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis dataKey="name" tick={{ fontSize: 8, fill: "#888" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 9, fill: "#888" }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="area" name="Luas (km²)" fill="#10b981" radius={[3, 3, 0, 0]} maxBarSize={16} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out" />
              <Bar dataKey="road" name="Jalan (km)" fill="#0ea5e9" radius={[3, 3, 0, 0]} maxBarSize={16} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-border flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-foreground">Tabel Rekapitulasi Data Geografis</p>
            <p className="text-[10px] text-muted-foreground">{D.length} {viewLevel === "desa" ? "desa" : "kecamatan"} — diurutkan berdasarkan luas wilayah</p>
          </div>
          <span className="text-[10px] font-sans font-semibold text-muted-foreground bg-secondary px-2 py-1 rounded">{totalArea.toFixed(1)} km²</span>
        </div>
        <DataTable cols={geoCols} rows={[...D].sort((a, b) => b.area - a.area)} />
      </div>
    </div>
  );
}

function CustomTreemapCell(props: any) {
  const { x, y, width, height, index, depth, name, pdrb } = props;
  const orangePalette = [
    "#9a3412", "#c2410c", "#ea580c", "#d97706", "#b45309",
    "#f97316", "#f59e0b", "#fb923c", "#fbbf24", "#fdba74", "#fcd34d", "#fed7aa"
  ];
  const bg = orangePalette[(index || 0) % orangePalette.length];

  if (depth === 0 || !width || !height || width < 20 || height < 15) return null;

  return (
    <g>
      <rect
        x={x + 1}
        y={y + 1}
        width={width - 2}
        height={height - 2}
        rx={0}
        ry={0}
        style={{
          fill: bg,
          stroke: "#ffffff",
          strokeWidth: 1.5,
        }}
      />
      {width > 35 && height > 24 && (
        <text
          x={x + 6}
          y={height > 36 ? y + height - 16 : y + height - 6}
          textAnchor="start"
          fill="#ffffff"
          fontSize={9}
          fontWeight="400"
        >
          {name}
        </text>
      )}
      {width > 35 && height > 36 && (
        <text
          x={x + 6}
          y={y + height - 5}
          textAnchor="start"
          fill="rgba(255,255,255,0.9)"
          fontSize={8}
          fontWeight="400"
        >
          {`Rp ${fmt(pdrb)} rb`}
        </text>
      )}
    </g>
  );
}

// ─── EKONOMI ANALYTICS ────────────────────────────────────────────────────────

function EkonomiAnalytics({ D, viewLevel = "kecamatan" }: { D: any[]; viewLevel?: "kecamatan" | "desa" }) {
  const n = D.length || 1;
  const avgPdrb = Math.round(D.reduce((s, k) => s + (Number(k.pdrb) || 0), 0) / n);

  const byPdrb  = [...D].sort((a, b) => (b.pdrb || 0) - (a.pdrb || 0)).slice(0, 8);
  const byUnemp = [...D].sort((a, b) => (b.unemployment || 0) - (a.unemployment || 0)).slice(0, 8);
  const mixedEko = [...D].sort((a, b) => (b.pdrb || 0) - (a.pdrb || 0)).slice(0, 8).map((k) => ({
    name: k.name,
    pengangguran: k.unemployment || 0,
    pasar: (k.markets || 0) * 5,
    industri: Math.round((k.industry || 0) / 10),
  }));

  const ekoColsKec: ColDef[] = [
    { key: "name",         label: "Kecamatan",        render: (k) => <span className="font-semibold">{k.name}</span> },
    { key: "pdrb",         label: "PDRB (ribu Rp)",   render: (k) => fmt(k.pdrb) },
    { key: "unemployment", label: "Pengangguran (%)",  render: (k) => <span className={(k.unemployment || 0) > 6 ? "text-red-500 font-semibold" : ""}>{(k.unemployment || 0).toFixed(1)}%</span> },
    { key: "markets",      label: "Pasar",            render: (k) => String(k.markets || 0) },
    { key: "industry",     label: "Industri RT",      render: (k) => String(k.industry || 0) },
    { key: "cooperatives", label: "Koperasi",         render: (k) => String(k.cooperatives || 0) },
    { key: "growth",       label: "Laju Pop (%)",     render: (k) => (k.growth || 0).toFixed(1) + "%" },
  ];

  const ekoColsDesa: ColDef[] = [
    { key: "name",         label: "Desa/Kelurahan",    render: (k) => <span className="font-semibold">{k.name}</span> },
    { key: "unemployment", label: "Pengangguran (%)",  render: (k) => <span className={(k.unemployment || 0) > 5 ? "text-red-500 font-semibold" : ""}>{(k.unemployment || 0).toFixed(1)}%</span> },
    { key: "markets",      label: "Pasar",             render: (k) => String(k.markets || 0) },
    { key: "industry",     label: "Industri RT",       render: (k) => String(k.industry || 0) },
    { key: "cooperatives", label: "Koperasi",          render: (k) => String(k.cooperatives || 0) },
    { key: "bankUmum",     label: "Bank Pemerintah",   render: (k) => String(k.bankUmum ?? 0) },
    { key: "bpr",          label: "BPR",               render: (k) => String(k.bpr ?? 0) },
  ];

  const ekoCols = viewLevel === "desa" ? ekoColsDesa : ekoColsKec;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {viewLevel !== "desa" ? (
          <ThreeDonutCard
            title="Struktur Ekonomi Kabupaten"
            sub="Komposisi sektor dan tenaga kerja"
            donuts={[
              { pct: 42, label: "Sektor Primer",     sublabel: "Pertanian & perikanan",   color: "#f59e0b" },
              { pct: 65, label: "Partisipasi Kerja", sublabel: "Angkatan kerja aktif",    color: "#10b981" },
              { pct: 58, label: "Kontribusi UMKM",   sublabel: "Terhadap PDRB lokal",     color: "#8b5cf6" },
            ]}
          />
        ) : (
          <ThreeDonutCard
            title="Indikator Ekonomi Desa"
            sub="Distribusi pasar, industri & koperasi"
            donuts={[
              { pct: Math.round((D.filter((k) => (k.markets || 0) > 0).length / Math.max(D.length, 1)) * 100), label: "Desa Ada Pasar",     sublabel: "Desa dengan pasar aktif",      color: "#f59e0b" },
              { pct: Math.round((D.filter((k) => (k.cooperatives || 0) > 0).length / Math.max(D.length, 1)) * 100), label: "Ada Koperasi",  sublabel: "Desa dengan koperasi aktif",   color: "#10b981" },
              { pct: Math.min(100, Math.round(D.reduce((s, k) => s + (k.industry || 0), 0) / Math.max(D.length, 1))), label: "Avg Industri", sublabel: "Rata-rata industri RT/desa",   color: "#8b5cf6" },
            ]}
          />
        )}
        {viewLevel !== "desa" ? (
          <div className="xl:col-span-2 bg-card border border-border rounded-xl p-4">
            <p className="text-xs font-semibold text-foreground">Tren PDRB Per Kapita 2019–2024</p>
            <p className="text-[10px] text-muted-foreground mb-3">Ribu rupiah — Selong, Masbagik, Suralaga vs rata-rata kabupaten</p>
            <ResponsiveContainer width="100%" height={195}>
              <LineChart data={pdrbTrend5yr}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="yr" tick={{ fontSize: 10, fill: "#888" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#888" }} axisLine={false} tickLine={false} tickFormatter={fmtK} />
                <Tooltip formatter={(v, name) => ["Rp " + fmt(Number(v)) + " rb", String(name)]} />
                <Legend wrapperStyle={{ fontSize: 10 }} iconSize={10} />
                <Line type="monotone" dataKey="RataRata" name="Rata-rata Kab" stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="4 4" dot={false} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out" />
                <Line type="monotone" dataKey="Selong"   name="Selong"       stroke="#f59e0b" strokeWidth={2}   dot={{ r: 3 }} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out" />
                <Line type="monotone" dataKey="Masbagik" name="Masbagik"     stroke="#10b981" strokeWidth={2}   dot={{ r: 3 }} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out" />
                <Line type="monotone" dataKey="Suralaga" name="Suralaga"     stroke="#8b5cf6" strokeWidth={2}   dot={{ r: 3 }} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="xl:col-span-2 bg-card border border-border rounded-xl p-4">
            <p className="text-xs font-semibold text-foreground">Sebaran PDRB Estimasi Per Desa</p>
            <p className="text-[10px] text-muted-foreground mb-3">Estimasi PDRB per kapita (ribu rupiah) 12 desa Kec. Labuhan Haji</p>
            <ResponsiveContainer width="100%" height={195}>
              <AreaChart
                data={[...D].sort((a, b) => (b.pdrb || 0) - (a.pdrb || 0)).map((k) => ({
                  name: k.name,
                  pdrb: k.pdrb || 0,
                }))}
                margin={{ top: 10, right: 15, left: 5, bottom: 25 }}
              >
                <defs>
                  <linearGradient id="pdrbAreaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.7} />
                    <stop offset="95%" stopColor="#ea580c" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 8, fill: "#666" }}
                  interval={0}
                  angle={-25}
                  textAnchor="end"
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis tick={{ fontSize: 8.5, fill: "#888" }} axisLine={false} tickLine={false} tickFormatter={fmtK} domain={['auto', 'auto']} />
                <Tooltip formatter={(v: number) => ["Rp " + fmt(v) + " rb", "Estimasi PDRB/Kapita"]} />
                <Area
                  type="monotone"
                  dataKey="pdrb"
                  name="PDRB Per Kapita"
                  stroke="#ea580c"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#pdrbAreaGradient)"
                  dot={{ r: 3, fill: "#ea580c", stroke: "#ffffff", strokeWidth: 1.5 }}
                  activeDot={{ r: 5, fill: "#c2410c" }}
                  isAnimationActive={true}
                  animationDuration={1000}
                  animationEasing="ease-in-out"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs font-semibold text-foreground">PDRB Per Kapita Tertinggi</p>
          <p className="text-[10px] text-muted-foreground mb-3">Ribu rupiah per kapita — {D.length > 8 ? "8" : D.length} {viewLevel === "desa" ? "desa" : "kecamatan"}</p>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={byPdrb} layout="vertical" margin={{ left: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 9, fill: "#888" }} axisLine={false} tickLine={false} tickFormatter={fmtK} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 8.5, fill: "#555" }} axisLine={false} tickLine={false} width={76} />
              <Tooltip formatter={(v: number) => ["Rp " + fmt(v) + " rb", "PDRB/kapita"]} />
              <Bar dataKey="pdrb" name="PDRB" fill="#f59e0b" radius={[0, 4, 4, 0]} maxBarSize={16} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out">
                {byPdrb.map((_, i) => <Cell key={i} fill={i === 0 ? "#d97706" : i < 3 ? "#f59e0b" : "#fcd34d"} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs font-semibold text-foreground">Pengangguran, Pasar & Industri RT</p>
          <p className="text-[10px] text-muted-foreground mb-2">Multi-indikator ekonomi — {D.length > 8 ? "8" : D.length} {viewLevel === "desa" ? "desa" : "kecamatan"} PDRB tertinggi</p>
          <div className="flex flex-wrap gap-x-3 gap-y-1 mb-3">
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><span className="w-3 h-2.5 rounded-sm bg-rose-500 inline-block" /> Pengangguran (%)</div>
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><span className="w-3 h-2.5 rounded-sm bg-amber-400 inline-block" /> Pasar ×5</div>
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><span className="w-3 h-2.5 rounded-sm bg-violet-500 inline-block" /> Industri ÷10</div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={mixedEko}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis dataKey="name" tick={{ fontSize: 7.5, fill: "#888" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 9, fill: "#888" }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="pengangguran" name="Pengangguran" fill="#f43f5e" radius={[3, 3, 0, 0]} maxBarSize={12} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out" />
              <Bar dataKey="pasar"        name="Pasar x5"    fill="#f59e0b" radius={[3, 3, 0, 0]} maxBarSize={12} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out" />
              <Bar dataKey="industri"     name="Industri /10" fill="#8b5cf6" radius={[3, 3, 0, 0]} maxBarSize={12} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-border flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-foreground">Tabel Rekapitulasi Data Ekonomi</p>
            <p className="text-[10px] text-muted-foreground">{D.length} {viewLevel === "desa" ? "desa" : "kecamatan"} — diurutkan berdasarkan PDRB</p>
          </div>
          <span className="text-[10px] font-sans font-semibold text-muted-foreground bg-secondary px-2 py-1 rounded">Rp {fmt(avgPdrb)} rb avg</span>
        </div>
        <DataTable cols={ekoCols} rows={[...D].sort((a, b) => (b.pdrb || 0) - (a.pdrb || 0))} />
      </div>
    </div>
  );
}

// ─── SOSIAL ANALYTICS ─────────────────────────────────────────────────────────

function SosialAnalytics({ D, viewLevel = "kecamatan" }: { D: any[]; viewLevel?: "kecamatan" | "desa" }) {
  const n = D.length || 1;
  const avgLit = D.reduce((s, k) => s + (Number(k.literacy) || 0), 0) / n;
  const avgAps = D.reduce((s, k) => s + (Number(k.aps) || 0), 0) / n;

  const byAps    = [...D].sort((a, b) => (b.aps || 0) - (a.aps || 0)).slice(0, 8);
  const byHealth = [...D].sort((a, b) => (b.posyandu || 0) - (a.posyandu || 0)).slice(0, 8).map((k) => ({
    name: k.name, posyandu: k.posyandu || 0, healthFacility: k.healthFacility || 0, worshipPlace: Math.round((k.worshipPlace || 0) / 3),
  }));
  const bySchool = [...D].sort((a, b) => (b.schoolCount || 0) - (a.schoolCount || 0)).slice(0, 8);

  const sosialColsKec: ColDef[] = [
    { key: "name",           label: "Kecamatan",           render: (k) => <span className="font-semibold">{k.name}</span> },
    { key: "literacy",       label: "Melek Huruf (%)",      render: (k) => <span className={(k.literacy || 0) >= 90 ? "text-violet-600 font-semibold" : ""}>{(k.literacy || 0).toFixed(1)}%</span> },
    { key: "avgSchooling",   label: "Lama Sekolah (thn)",   render: (k) => (k.avgSchooling || 0).toFixed(1) },
    { key: "schoolCount",    label: "Sekolah",              render: (k) => String(k.schoolCount || 0) },
    { key: "healthFacility", label: "Puskesmas/Pustu",      render: (k) => String(k.healthFacility || 0) },
    { key: "posyandu",       label: "Posyandu",             render: (k) => String(k.posyandu || 0) },
    { key: "aps",            label: "APS (%)",              render: (k) => (k.aps || 0).toFixed(1) + "%" },
    { key: "worshipPlace",   label: "Tempat Ibadah",        render: (k) => String(k.worshipPlace || 0) },
  ];

  const sosialColsDesa: ColDef[] = [
    { key: "name",           label: "Desa/Kelurahan",     render: (k) => <span className="font-semibold">{k.name}</span> },
    { key: "literacy",       label: "Melek Huruf (%)",    render: (k) => <span className={(k.literacy || 0) >= 90 ? "text-violet-600 font-semibold" : ""}>{(k.literacy || 0).toFixed(1)}%</span> },
    { key: "avgSchooling",   label: "Lama Sekolah (thn)", render: (k) => (k.avgSchooling || 0).toFixed(1) },
    { key: "schoolCount",    label: "Sekolah",            render: (k) => String(k.schoolCount || 0) },
    { key: "healthFacility", label: "Faskes",             render: (k) => String(k.healthFacility || 0) },
    { key: "posyandu",       label: "Posyandu",           render: (k) => String(k.posyandu || 0) },
    { key: "worshipPlace",   label: "Tempat Ibadah",      render: (k) => String(k.worshipPlace || 0) },
    { key: "hamlets",        label: "Dusun",              render: (k) => String(k.hamlets || 0) },
  ];

  const sosialCols = viewLevel === "desa" ? sosialColsDesa : sosialColsKec;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {viewLevel !== "desa" ? (
        <ThreeDonutCard
          title="Indikator Sosial Utama"
          sub="Pendidikan, kesehatan & partisipasi"
          donuts={[
            { pct: Math.round(avgLit), label: "Melek Huruf",      sublabel: "Rata-rata kecamatan",           color: "#8b5cf6" },
            { pct: Math.round(avgAps), label: "APS Rata-rata",    sublabel: "Angka partisipasi sekolah",     color: "#3b82f6" },
            { pct: 78,                 label: "Cakupan Posyandu", sublabel: "Estimasi cakupan aktif",       color: "#ec4899" },
          ]}
        />
      ) : (
        <ThreeDonutCard
          title="Indikator Sosial Desa"
          sub="Literasi, fasilitas & cakupan layanan"
          donuts={[
            { pct: Math.round(avgLit), label: "Melek Huruf",          sublabel: "Rata-rata literasi 12 desa",                                                       color: "#8b5cf6" },
            { pct: Math.round((D.reduce((s, k) => s + (k.posyandu || 0), 0) / Math.max(D.length, 1) / 8) * 100), label: "Cakupan Posyandu", sublabel: "Rata-rata posyandu per desa (max 8)", color: "#ec4899" },
            { pct: Math.round((D.filter((k) => (k.healthFacility || 0) >= 2).length / Math.max(D.length, 1)) * 100), label: "Faskes Memadai", sublabel: "Desa dengan ≥ 2 faskes",                color: "#10b981" },
          ]}
        />
      )}
        <div className="xl:col-span-2 bg-card border border-border rounded-xl p-4">
          {viewLevel !== "desa" ? (
            <>
              <p className="text-xs font-semibold text-foreground">Tren Melek Huruf Kabupaten 2019–2024</p>
              <p className="text-[10px] text-muted-foreground mb-3">Rata-rata tingkat melek huruf kabupaten (%)</p>
              <ResponsiveContainer width="100%" height={195}>
                <AreaChart data={literacyTrend6yr}>
                  <defs>
                    <linearGradient id="litG" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.18} />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                  <XAxis dataKey="yr" tick={{ fontSize: 10, fill: "#888" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: "#888" }} axisLine={false} tickLine={false} domain={[78, 95]} tickFormatter={(v) => v + "%"} />
                  <Tooltip formatter={(v: number) => [v.toFixed(1) + "%", "Melek Huruf"]} />
                  <Area type="monotone" dataKey="rate" name="Melek Huruf" stroke="#8b5cf6" strokeWidth={2.5} fill="url(#litG)" dot={{ r: 4, fill: "#8b5cf6" }} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out" />
                </AreaChart>
              </ResponsiveContainer>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-xs font-semibold text-foreground">Melek Huruf & Lama Sekolah per Desa</p>
                  <p className="text-[10px] text-muted-foreground">Tren perbandingan persentase literasi & lama sekolah 12 desa</p>
                </div>
                <div className="flex items-center gap-3 text-[10px]">
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-0.5 rounded bg-purple-500 inline-block" /> Melek Huruf (%)</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-0.5 rounded bg-sky-500 inline-block" /> Lama Sekolah (Thn)</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={195}>
                <LineChart
                  data={[...D].sort((a, b) => (b.literacy || 0) - (a.literacy || 0)).map((k) => ({
                    name: k.name,
                    literacy: Number((k.literacy || 0).toFixed(1)),
                    avgSchooling: Number((k.avgSchooling || 0).toFixed(1)),
                  }))}
                  margin={{ top: 10, right: 15, left: 0, bottom: 25 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 8, fill: "#666" }}
                    interval={0}
                    angle={-25}
                    textAnchor="end"
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    yAxisId="left"
                    domain={[85, 100]}
                    tick={{ fontSize: 8.5, fill: "#8b5cf6" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => v + "%"}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    domain={[7, 12]}
                    tick={{ fontSize: 8.5, fill: "#0ea5e9" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => v + " thn"}
                  />
                  <Tooltip formatter={(v: number, name: string) => [name === "Melek Huruf" ? `${v}%` : `${v} tahun`, name]} />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="literacy"
                    name="Melek Huruf"
                    stroke="#8b5cf6"
                    strokeWidth={2.5}
                    dot={{ r: 3.5, fill: "#8b5cf6", stroke: "#ffffff", strokeWidth: 1.5 }}
                    activeDot={{ r: 5.5, fill: "#7c3aed" }}
                    isAnimationActive={true}
                    animationDuration={1000}
                    animationEasing="ease-in-out"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="avgSchooling"
                    name="Lama Sekolah"
                    stroke="#0ea5e9"
                    strokeWidth={2.5}
                    dot={{ r: 3.5, fill: "#0ea5e9", stroke: "#ffffff", strokeWidth: 1.5 }}
                    activeDot={{ r: 5.5, fill: "#0284c7" }}
                    isAnimationActive={true}
                    animationDuration={1000}
                    animationEasing="ease-in-out"
                  />
                </LineChart>
              </ResponsiveContainer>
            </>
          )}
        </div>

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs font-semibold text-foreground">Angka Partisipasi Sekolah (APS)</p>
          <p className="text-[10px] text-muted-foreground mb-3">{D.length > 8 ? "8" : D.length} {viewLevel === "desa" ? "desa" : "kecamatan"} dengan APS tertinggi (%)</p>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={byAps} layout="vertical" margin={{ left: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 9, fill: "#888" }} axisLine={false} tickLine={false} tickFormatter={(v) => v + "%"} domain={[65, 100]} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 8.5, fill: "#555" }} axisLine={false} tickLine={false} width={76} />
              <Tooltip formatter={(v: number) => [v.toFixed(1) + "%", "APS"]} />
              <Bar dataKey="aps" name="APS (%)" fill="#8b5cf6" radius={[0, 4, 4, 0]} maxBarSize={16} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out">
                {byAps.map((_, i) => <Cell key={i} fill={i === 0 ? "#7c3aed" : i < 3 ? "#8b5cf6" : "#a78bfa"} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs font-semibold text-foreground">Posyandu, Puskesmas & Tempat Ibadah</p>
          <p className="text-[10px] text-muted-foreground mb-2">Fasilitas sosial per {viewLevel === "desa" ? "desa" : "kecamatan"} ({D.length > 8 ? "8 teratas" : "semua"})</p>
          <div className="flex flex-wrap gap-x-3 gap-y-1 mb-3">
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><span className="w-3 h-2.5 rounded-sm bg-pink-500 inline-block" /> Posyandu</div>
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><span className="w-3 h-2.5 rounded-sm bg-rose-500 inline-block" /> Puskesmas+</div>
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><span className="w-3 h-2.5 rounded-sm bg-violet-500 inline-block" /> Ibadah div3</div>
          </div>
          <ResponsiveContainer width="100%" height={195}>
            <BarChart data={byHealth}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis dataKey="name" tick={{ fontSize: 8, fill: "#888" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 9, fill: "#888" }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="posyandu"       name="Posyandu"    fill="#ec4899" radius={[3, 3, 0, 0]} maxBarSize={12} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out" />
              <Bar dataKey="healthFacility" name="Puskesmas+"  fill="#f43f5e" radius={[3, 3, 0, 0]} maxBarSize={12} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out" />
              <Bar dataKey="worshipPlace"   name="Ibadah /3"   fill="#8b5cf6" radius={[3, 3, 0, 0]} maxBarSize={12} isAnimationActive={true} animationDuration={1200} animationEasing="ease-in-out" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-border flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-foreground">Tabel Rekapitulasi Data Sosial</p>
            <p className="text-[10px] text-muted-foreground">{D.length} {viewLevel === "desa" ? "desa" : "kecamatan"} — diurutkan berdasarkan melek huruf</p>
          </div>
          <span className="text-[10px] font-sans font-semibold text-muted-foreground bg-secondary px-2 py-1 rounded">{avgLit.toFixed(1)}% avg</span>
        </div>
        <DataTable cols={sosialCols} rows={[...D].sort((a, b) => (b.literacy || 0) - (a.literacy || 0))} />
      </div>
    </div>
  );
}

// ─── DASHBOARD PAGE ───────────────────────────────────────────────────────────

type Category = "penduduk" | "geografis" | "ekonomi" | "sosial";

const CATEGORY_LABELS: Record<Category, string> = {
  penduduk:  "Population",
  geografis: "Geographic",
  ekonomi:   "Ekonomi",
  sosial:    "Sosial",
};

function DashboardPage({ onDistrict }: { onDistrict: (k: KecamatanRow | DesaRow) => void }) {
  const [category, setCategory] = useState<Category>("penduduk");
  const [search, setSearch]     = useState("");
  const [selectedDistrictId, setSelectedDistrictId] = useState<number | null>(null);
  const [viewLevel, setViewLevel] = useState<"kecamatan" | "desa">("desa");
  
  const activeDataSrc = viewLevel === "kecamatan" ? kecamatan : desaLabuhanHaji;

  const filteredKec = useMemo(
    () => {
      const q = search.trim().toLowerCase();
      const normalizedQ = normalizeSearch(search);
      if (!q) return activeDataSrc;

      return activeDataSrc.filter((k) => {
        const name = k.name.toLowerCase();
        return name.includes(q) || (!!normalizedQ && normalizeSearch(k.name).includes(normalizedQ));
      });
    },
    [search, activeDataSrc],
  );

  const selectedDistrict = useMemo(
    () => activeDataSrc.find((k) => k.id === selectedDistrictId) ?? null,
    [selectedDistrictId, activeDataSrc],
  );

  useEffect(() => {
    const q = search.trim().toLowerCase();
    if (!q) {
      setSelectedDistrictId(null);
      return;
    }

    const normalizedQ = normalizeSearch(search);
    const exact = activeDataSrc.find(
      (k) => k.name.toLowerCase() === q || (!!normalizedQ && normalizeSearch(k.name) === normalizedQ),
    );
    const matches = activeDataSrc.filter((k) =>
      k.name.toLowerCase().includes(q) || (!!normalizedQ && normalizeSearch(k.name).includes(normalizedQ)),
    );
    const next = exact ?? (matches.length === 1 ? matches[0] : null);

    setSelectedDistrictId((prev) => (next ? next.id : prev === null ? prev : null));
  }, [search, activeDataSrc]);

  const D = filteredKec;
  const statRows = selectedDistrict ? [selectedDistrict] : filteredKec;
  const n = statRows.length || 1;

  const totalPop       = statRows.reduce((s, k) => s + (Number(k.population) || 0), 0);
  const totalMale      = statRows.reduce((s, k) => s + (Number(k.male) || 0), 0);
  const totalFemale    = statRows.reduce((s, k) => s + (Number(k.female) || 0), 0);
  const totalArea      = statRows.reduce((s, k) => s + (Number(k.area) || 0), 0);
  const totalVillages  = viewLevel === "desa" ? statRows.length : statRows.reduce((s, k) => s + (Number((k as any).villages) || 0), 0);
  const totalHH        = statRows.reduce((s, k) => s + (Number(k.households) || 0), 0);
  const totalSchools   = statRows.reduce((s, k) => s + (Number(k.schoolCount) || 0), 0);
  const totalHealth    = statRows.reduce((s, k) => s + (Number(k.healthFacility) || 0), 0);
  const totalPostyandu = statRows.reduce((s, k) => s + (Number(k.posyandu) || 0), 0);
  const totalWorship   = statRows.reduce((s, k) => s + (Number(k.worshipPlace) || 0), 0);
  const totalIndustry  = statRows.reduce((s, k) => s + (Number(k.industry) || 0), 0);
  const totalMarkets   = statRows.reduce((s, k) => s + (Number(k.markets) || 0), 0);
  const totalCoops     = statRows.reduce((s, k) => s + (Number(k.cooperatives) || 0), 0);
  const totalHamlets   = statRows.reduce((s, k) => s + (Number(k.hamlets) || 0), 0);
  const totalRoad      = statRows.reduce((s, k) => s + (Number(k.roadLength) || 0), 0);

  const avgDensity  = totalArea > 0 ? Math.round(totalPop / totalArea) : 0;
  const avgLiteracy = (statRows.reduce((s, k) => s + (Number(k.literacy) || 0), 0) / n).toFixed(1);
  const avgUnemp    = (statRows.reduce((s, k) => s + (Number(k.unemployment) || 0), 0) / n).toFixed(1);
  const avgGrowth   = (statRows.reduce((s, k) => s + (Number(k.growth) || 0), 0) / n).toFixed(1);
  const avgSchool   = (statRows.reduce((s, k) => s + (Number(k.avgSchooling) || 0), 0) / n).toFixed(1);
  const avgPdrb     = Math.round(statRows.reduce((s, k) => s + (Number(k.pdrb) || 0), 0) / n);
  const avgAps      = (statRows.reduce((s, k) => s + (Number(k.aps) || 0), 0) / n).toFixed(1);
  const avgElev     = Math.round(statRows.reduce((s, k) => s + (Number(k.elevation) || 0), 0) / n);
  const avgSawah    = (statRows.reduce((s, k) => s + (Number(k.sawahPct) || 0), 0) / n).toFixed(1);
  const sexRatio    = totalFemale > 0 ? (totalMale / totalFemale * 100).toFixed(1) : "0";
  const scaleFactor = statRows.length === 1 ? statRows[0].population / 1293040 : 1;

  type CardDef = { icon: React.ReactNode; label: string; value: string; sub: string; color: string; iconColor: string; trend?: number; bgImage?: string };

  // ── Cards mode Kecamatan (data dari seluruh kecamatan) ──
  const cardsKecamatan: Record<Category, CardDef[]> = {
    penduduk: [
      { icon: <Users size={17} />,      label: "Total Penduduk",           value: fmtK(totalPop),                          sub: "Jiwa terdaftar 2024",                           color: "bg-blue-50",   iconColor: "text-blue-600",   trend: parseFloat(avgGrowth), bgImage: bg1 },
      { icon: <Users size={17} />,      label: "Laki-laki",                value: fmtK(totalMale),                         sub: (totalPop ? ((totalMale / totalPop) * 100).toFixed(1) : "0") + "% dari total",  color: "bg-sky-50",    iconColor: "text-sky-600" },
      { icon: <Heart size={17} />,      label: "Perempuan",                value: fmtK(totalFemale),                       sub: (totalPop ? ((totalFemale / totalPop) * 100).toFixed(1) : "0") + "% dari total", color: "bg-rose-50",   iconColor: "text-rose-500" },
      { icon: <Activity size={17} />,   label: "Rasio Jenis Kelamin",      value: sexRatio,                                sub: "Laki per 100 perempuan",                        color: "bg-purple-50", iconColor: "text-purple-600" },
      { icon: <Building2 size={17} />,  label: "Kepadatan Penduduk",       value: fmt(avgDensity) + "/km²",           sub: "Jiwa per km persegi",                           color: "bg-cyan-50",   iconColor: "text-cyan-600" },
      { icon: <Layers size={17} />,     label: "Jumlah KK",                value: fmtK(totalHH),                           sub: "Kepala keluarga terdaftar",                     color: "bg-amber-50",  iconColor: "text-amber-600" },
      { icon: <TrendingUp size={17} />, label: "Laju Pertumbuhan",         value: "+" + avgGrowth + "%",                   sub: "Per tahun 2023–2024",                           color: "bg-teal-50",   iconColor: "text-teal-600",  trend: parseFloat(avgGrowth) },
      { icon: <Users size={17} />,      label: "Usia Produktif 15–64",     value: fmtK(Math.round(totalPop * 0.659)),      sub: "Estimasi 65.9% dari total",                     color: "bg-indigo-50", iconColor: "text-indigo-600" },
    ],
    geografis: [
      { icon: <Map size={17} />,        label: "Luas Wilayah Total",       value: totalArea.toFixed(0) + " km²",      sub: "Wilayah yang dipilih",                          color: "bg-green-50",  iconColor: "text-green-600", bgImage: bg2 },
      { icon: <Building2 size={17} />,  label: "Jumlah Desa/Kel.",         value: String(totalVillages),                   sub: "Desa dan kelurahan aktif",                      color: "bg-teal-50",   iconColor: "text-teal-600" },
      { icon: <MapPin size={17} />,     label: "Jumlah Dusun",             value: String(totalHamlets),                    sub: "Dusun/lingkungan desa",                         color: "bg-sky-50",    iconColor: "text-sky-600" },
      { icon: <Activity size={17} />,   label: "Panjang Jalan",            value: totalRoad.toFixed(0) + " km",            sub: "Jaringan jalan desa",                           color: "bg-blue-50",   iconColor: "text-blue-600" },
      { icon: <Layers size={17} />,     label: "Ketinggian Rata-rata",     value: avgElev + " mdpl",                       sub: "Di atas permukaan laut",                        color: "bg-violet-50", iconColor: "text-violet-600" },
      { icon: <MapPin size={17} />,     label: "Jumlah Kecamatan",         value: String(statRows.length),                 sub: "Wilayah kecamatan aktif",                       color: "bg-amber-50",  iconColor: "text-amber-600" },
      { icon: <Building2 size={17} />,  label: "% Lahan Sawah",            value: avgSawah + "%",                          sub: "Rata-rata dari total lahan",                    color: "bg-lime-50",   iconColor: "text-lime-600" },
      { icon: <Activity size={17} />,   label: "Kepadatan Penduduk",       value: fmt(avgDensity) + "/km²",           sub: "Jiwa per km persegi",                           color: "bg-rose-50",   iconColor: "text-rose-500" },
    ],
    ekonomi: [
      { icon: <Briefcase size={17} />,  label: "Tingkat Pengangguran",     value: avgUnemp + "%",                          sub: "Rata-rata kecamatan 2024",                      color: "bg-red-50",    iconColor: "text-red-500",   bgImage: bg3 },
      { icon: <TrendingUp size={17} />, label: "PDRB Per Kapita",          value: "Rp " + fmtK(avgPdrb * 1000),           sub: "Rata-rata per kapita / tahun",                  color: "bg-green-50",  iconColor: "text-green-600", trend: 3.2 },
      { icon: <Building2 size={17} />,  label: "Jumlah Pasar",             value: String(totalMarkets),                    sub: "Pasar tradisional & modern",                    color: "bg-amber-50",  iconColor: "text-amber-600" },
      { icon: <Layers size={17} />,     label: "Industri Kecil/RT",        value: String(totalIndustry),                   sub: "Usaha industri rumahan",                        color: "bg-orange-50", iconColor: "text-orange-600" },
      { icon: <Briefcase size={17} />,  label: "Jumlah Koperasi",          value: String(totalCoops),                      sub: "Koperasi aktif",                                color: "bg-blue-50",   iconColor: "text-blue-600" },
      { icon: <Users size={17} />,      label: "Angkatan Kerja",           value: fmtK(Math.round(totalPop * 0.55)),       sub: "Estimasi 55% dari penduduk",                    color: "bg-indigo-50", iconColor: "text-indigo-600" },
      { icon: <Activity size={17} />,   label: "Sektor Pertanian",         value: "42.3%",                                 sub: "Tenaga kerja di pertanian",                     color: "bg-lime-50",   iconColor: "text-lime-600" },
      { icon: <TrendingUp size={17} />, label: "Pertumbuhan Ekonomi",      value: "+5.2%",                                 sub: "Estimasi riil 2023–2024",                       color: "bg-teal-50",   iconColor: "text-teal-600",  trend: 5.2 },
    ],
    sosial: [
      { icon: <GraduationCap size={17} />, label: "Melek Huruf",           value: avgLiteracy + "%",                       sub: "Rata-rata kecamatan",                           color: "bg-violet-50", iconColor: "text-violet-600", trend: 0.8, bgImage: bg4 },
      { icon: <GraduationCap size={17} />, label: "Rata-rata Lama Sekolah",value: avgSchool + " thn",                      sub: "Mean years of schooling",                       color: "bg-blue-50",   iconColor: "text-blue-600" },
      { icon: <Building2 size={17} />,  label: "Jumlah Sekolah",           value: String(totalSchools),                    sub: "SD + SMP + SMA/K sederajat",                    color: "bg-sky-50",    iconColor: "text-sky-600",   trend: 0.3 },
      { icon: <Heart size={17} />,      label: "Fasilitas Kesehatan",      value: String(totalHealth),                     sub: "Puskesmas + Pustu + Poskesdes",                 color: "bg-rose-50",   iconColor: "text-rose-500" },
      { icon: <Heart size={17} />,      label: "Posyandu",                 value: String(totalPostyandu),                  sub: "Pos Pelayanan Terpadu",                         color: "bg-pink-50",   iconColor: "text-pink-500" },
      { icon: <Layers size={17} />,     label: "Tempat Ibadah",            value: String(totalWorship),                    sub: "Masjid, musala di desa",                        color: "bg-amber-50",  iconColor: "text-amber-600" },
      { icon: <GraduationCap size={17} />, label: "Angka Partisipasi Sek.",value: avgAps + "%",                            sub: "Rata-rata APS kecamatan",                       color: "bg-teal-50",   iconColor: "text-teal-600" },
      { icon: <Users size={17} />,      label: "Jumlah KK",                value: fmtK(totalHH),                           sub: "Kepala keluarga terdaftar",                     color: "bg-indigo-50", iconColor: "text-indigo-600" },
    ],
  };

  // ── Cards mode Desa — hanya data aktual dari field DesaRow ──
  const cardsDesa: Record<Category, CardDef[]> = {
    penduduk: [
      { icon: <Users size={17} />,      label: "Total Penduduk",           value: fmtK(totalPop),                          sub: "Total penduduk 12 desa 2024",                   color: "bg-blue-50",   iconColor: "text-blue-600",  bgImage: bg1 },
      { icon: <Users size={17} />,      label: "Laki-laki",                value: fmtK(totalMale),                         sub: (totalPop ? ((totalMale / totalPop) * 100).toFixed(1) : "0") + "% dari total penduduk",  color: "bg-sky-50",    iconColor: "text-sky-600" },
      { icon: <Heart size={17} />,      label: "Perempuan",                value: fmtK(totalFemale),                       sub: (totalPop ? ((totalFemale / totalPop) * 100).toFixed(1) : "0") + "% dari total penduduk", color: "bg-rose-50",   iconColor: "text-rose-500" },
      { icon: <Activity size={17} />,   label: "Rasio Jenis Kelamin",      value: sexRatio,                                sub: "Laki per 100 perempuan",                        color: "bg-purple-50", iconColor: "text-purple-600" },
      { icon: <Building2 size={17} />,  label: "Kepadatan Penduduk",       value: fmt(avgDensity) + "/km²",           sub: "Rata-rata kepadatan per desa",                  color: "bg-cyan-50",   iconColor: "text-cyan-600" },
      { icon: <Layers size={17} />,     label: "Jumlah KK",                value: fmtK(totalHH),                           sub: "Kepala keluarga terdaftar",                     color: "bg-amber-50",  iconColor: "text-amber-600" },
    ],
    geografis: [
      { icon: <Map size={17} />,        label: "Luas Wilayah Total",       value: totalArea.toFixed(2) + " km²",      sub: "12 desa Kecamatan Labuhan Haji",                color: "bg-green-50",  iconColor: "text-green-600", bgImage: bg2 },
      { icon: <Building2 size={17} />,  label: "Jumlah Desa",              value: String(statRows.length),                 sub: "Desa di Kec. Labuhan Haji",                     color: "bg-teal-50",   iconColor: "text-teal-600" },
      { icon: <MapPin size={17} />,     label: "Jumlah Dusun",             value: String(totalHamlets),                    sub: "Total dusun seluruh desa",                      color: "bg-sky-50",    iconColor: "text-sky-600" },
      { icon: <Activity size={17} />,   label: "Panjang Jalan",            value: totalRoad.toFixed(1) + " km",            sub: "Total jaringan jalan desa",                     color: "bg-blue-50",   iconColor: "text-blue-600" },
      { icon: <Layers size={17} />,     label: "Ketinggian Rata-rata",     value: avgElev + " mdpl",                       sub: "Rata-rata elevasi per desa",                    color: "bg-violet-50", iconColor: "text-violet-600" },
      { icon: <Building2 size={17} />,  label: "% Lahan Sawah",            value: avgSawah + "%",                          sub: "Rata-rata lahan sawah per desa",                color: "bg-lime-50",   iconColor: "text-lime-600" },
    ],
    ekonomi: [
      { icon: <Briefcase size={17} />,  label: "Tingkat Pengangguran",     value: avgUnemp + "%",                          sub: "Rata-rata pengangguran desa 2024",              color: "bg-red-50",    iconColor: "text-red-500",   bgImage: bg3 },
      { icon: <Building2 size={17} />,  label: "Jumlah Pasar",             value: String(totalMarkets),                    sub: "Pasar tradisional & modern",                    color: "bg-amber-50",  iconColor: "text-amber-600" },
      { icon: <Layers size={17} />,     label: "Industri Kecil/RT",        value: String(totalIndustry),                   sub: "Usaha industri rumah tangga",                   color: "bg-orange-50", iconColor: "text-orange-600" },
      { icon: <Briefcase size={17} />,  label: "Jumlah Koperasi",          value: String(totalCoops),                      sub: "Koperasi aktif di desa",                        color: "bg-blue-50",   iconColor: "text-blue-600" },
      { icon: <TrendingUp size={17} />, label: "PDRB/Kapita (Est.)",       value: "Rp " + fmtK(avgPdrb * 1000),           sub: "Estimasi rata-rata per kapita",                 color: "bg-green-50",  iconColor: "text-green-600" },
    ],
    sosial: [
      { icon: <GraduationCap size={17} />, label: "Melek Huruf",           value: avgLiteracy + "%",                       sub: "Rata-rata tingkat literasi desa",                color: "bg-violet-50", iconColor: "text-violet-600", bgImage: bg4 },
      { icon: <GraduationCap size={17} />, label: "Rata-rata Lama Sekolah",value: avgSchool + " thn",                      sub: "Rata-rata lama sekolah per desa",               color: "bg-blue-50",   iconColor: "text-blue-600" },
      { icon: <Building2 size={17} />,  label: "Jumlah Sekolah",           value: String(totalSchools),                    sub: "SD + SMP + SMA/K se-kecamatan",                 color: "bg-sky-50",    iconColor: "text-sky-600" },
      { icon: <Heart size={17} />,      label: "Fasilitas Kesehatan",      value: String(totalHealth),                     sub: "Puskesmas + Pustu + Poskesdes",                 color: "bg-rose-50",   iconColor: "text-rose-500" },
      { icon: <Heart size={17} />,      label: "Posyandu",                 value: String(totalPostyandu),                  sub: "Pos Pelayanan Terpadu aktif",                   color: "bg-pink-50",   iconColor: "text-pink-500" },
      { icon: <Layers size={17} />,     label: "Tempat Ibadah",            value: String(totalWorship),                    sub: "Masjid & musala se-kecamatan",                  color: "bg-amber-50",  iconColor: "text-amber-600" },
    ],
  };

  const activeCards = viewLevel === "desa" ? cardsDesa[category] : cardsKecamatan[category];



  return (
    <div className="space-y-5 p-[23px]">

      {/* Category selector + ViewLevel toggle + Search */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex gap-1 bg-secondary rounded-md p-1 border border-border">
          {(Object.keys(CATEGORY_LABELS) as Category[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={"text-xs px-3.5 py-1.5 rounded-lg font-medium transition-all " + (category === cat ? "bg-black text-white shadow-sm" : "text-muted-foreground hover:text-foreground")}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>

        {/* ViewLevel (Kecamatan / Desa) Toggle */}
        <div className="flex gap-1 bg-secondary rounded-md p-1 border border-border">
          <button
            onClick={() => { setViewLevel("kecamatan"); setSelectedDistrictId(null); }}
            className={"text-xs px-3.5 py-1.5 rounded-lg font-medium transition-all " + (viewLevel === "kecamatan" ? "bg-black text-white shadow-sm" : "text-muted-foreground hover:text-foreground")}
          >
            Kecamatan
          </button>
          <button
            onClick={() => { setViewLevel("desa"); setSelectedDistrictId(null); }}
            className={"text-xs px-3.5 py-1.5 rounded-lg font-medium transition-all " + (viewLevel === "desa" ? "bg-black text-white shadow-sm" : "text-muted-foreground hover:text-foreground")}
          >
            Desa
          </button>
        </div>

        <div className="relative ml-auto">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={viewLevel === "kecamatan" ? "Cari kecamatan..." : "Cari desa..."}
            className="pl-8 pr-7 py-1.5 text-xs bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/30 w-52 transition-colors"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-2 top-1/2 -translate-y-1/2">
              <X size={12} className="text-muted-foreground" />
            </button>
          )}
        </div>
        {search && (
          <span className={"text-[11px] px-2.5 py-1 rounded-md border " + (filteredKec.length === 0 ? "bg-red-50 border-red-200 text-red-600" : "border-border text-white bg-black")}>
            {filteredKec.length === 0 ? "Tidak ditemukan" : filteredKec.length === 1 ? ((viewLevel === "desa" ? "Desa " : "Kec. ") + filteredKec[0].name) : (filteredKec.length + (viewLevel === "desa" ? " desa" : " kecamatan"))}
          </span>
        )}
      </div>

      {/* Stat Cards (4 top + 4 bottom for Kecamatan, 3 top + 3 bottom for Desa) */}
      <div className={"grid gap-3 " + (viewLevel === "desa" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-2 lg:grid-cols-4")}>
        {activeCards.map((c, i) => (
          <StatCard key={i} icon={<span className={c.iconColor}>{c.icon}</span>} label={c.label} value={c.value} sub={c.sub} color={c.color} trend={c.trend} bgImage={c.bgImage} />
        ))}
      </div>

      {/* Analytics section divider */}
      {["geografis", "ekonomi", "sosial"].includes(category) && (
        <div className="space-y-5 mt-5">
          <div className="bg-card border border-border rounded-xl p-2" style={{ height: 400 }}>
            <LeafletMap
              filter="all"
              selectedId={selectedDistrict?.id ?? null}
              onSelect={(k) => {
                setSelectedDistrictId(k.id);
                setSearch(k.name);
              }}
              viewLevel={viewLevel}
            />
          </div>
          {selectedDistrict && (
            <div className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3">
              <div>
                <p className="text-xs font-semibold text-foreground">
                  Fokus wilayah: {selectedDistrict.name}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  Grafik di bawah mengikuti wilayah yang dipilih dari peta
                </p>
              </div>
              <button
                onClick={() => {
                  setSelectedDistrictId(null);
                  setSearch("");
                }}
                className="text-[11px] text-white font-medium px-3 py-1.5 rounded-lg border border-border bg-red-500 hover:bg-red-600 transition-colors"
              >
                Tampilkan semua
              </button>
            </div>
          )}
        </div>
      )}

      {/* Per-category rich analytics */}
      {category === "penduduk"  && (
        <PopulationAnalytics
          D={D}
          scaleFactor={scaleFactor}
          onDistrict={(k) => {
            setSelectedDistrictId(k.id);
            setSearch(k.name);
          }}
          selectedDistrict={selectedDistrict}
          onClearFocus={() => {
            setSelectedDistrictId(null);
            setSearch("");
          }}
          viewLevel={viewLevel}
        />
      )}
      {category === "geografis" && <GeografisAnalytics  D={D} viewLevel={viewLevel} />}
      {category === "ekonomi"   && <EkonomiAnalytics    D={D} viewLevel={viewLevel} />}
      {category === "sosial"    && <SosialAnalytics     D={D} viewLevel={viewLevel} />}
    </div>
  );
}



// ─── VANILLA LEAFLET MAP ──────────────────────────────────────────────────────

export function LeafletMap({
  filter,
  selectedId,
  onSelect,
  viewLevel = "kecamatan",
}: {
  filter: "all" | "padat" | "jarang";
  selectedId: number | null;
  onSelect: (k: any) => void;
  viewLevel?: "kecamatan" | "desa";
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileGroupRef = useRef<L.LayerGroup | null>(null);
  const markersRef = useRef<Map<number, L.Marker>>(new globalThis.Map());
  const [mapStyle, setMapStyle] = useState<"street" | "satellite" | "voyager">("street");

  // Init map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current, {
      center: [-8.58, 116.53],
      zoom: 10,
      zoomControl: false,
    });
    
    const tileGroup = L.layerGroup().addTo(map);
    tileGroupRef.current = tileGroup;
    mapRef.current = map;

    requestAnimationFrame(() => {
      map.invalidateSize();
    });

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      markersRef.current.clear();
      tileGroupRef.current = null;
    };
  }, []);

  // Update tile layer based on mapStyle
  useEffect(() => {
    const tileGroup = tileGroupRef.current;
    if (!tileGroup) return;
    tileGroup.clearLayers();

    if (mapStyle === "satellite") {
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        attribution: "&copy; Esri &mdash; Satellite",
        maxZoom: 19,
      }).addTo(tileGroup);
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community",
        maxZoom: 19,
      }).addTo(tileGroup);
    } else if (mapStyle === "voyager") {
      L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
        attribution: "&copy; OpenStreetMap &copy; CARTO",
        maxZoom: 19,
      }).addTo(tileGroup);
    } else {
      // Standard OpenStreetMap with rich, high-contrast labels
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(tileGroup);
    }
  }, [mapStyle]);

  // Sync markers when filter or selectedId changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const activeDataSrc = viewLevel === "kecamatan" ? kecamatan : desaLabuhanHaji;
    const visible = activeDataSrc.filter((k) => {
      if (filter === "padat") return k.density > 500;
      if (filter === "jarang") return k.density <= 500;
      return true;
    });

    const visibleIds = new Set(visible.map(k => k.id));

    // Remove markers that are no longer visible
    for (const [id, marker] of markersRef.current.entries()) {
      if (!visibleIds.has(id)) {
        marker.remove();
        markersRef.current.delete(id);
      }
    }

    const bounds = L.latLngBounds([]);
    let hasSelected = false;

    visible.forEach((k) => {
      const isSel = selectedId === k.id;
      if (isSel) hasSelected = true;
      
      const pinColor = isSel ? '#f59e0b' : populationColor(k.population);
      const pinHtml = `<div style="color: ${pinColor}; filter: drop-shadow(0px 2px 5px rgba(0,0,0,0.4)); transform: scale(${isSel ? '1.25' : '1.0'}); transition: transform 0.2s;" aria-label="Marker for ${k.name}">
                         <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="white" stroke-width="1.2">
                           <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                           <circle cx="12" cy="10" r="3.5" fill="white"/>
                         </svg>
                       </div>`;
                       
      const customIcon = L.divIcon({
        html: pinHtml,
        className: '',
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
      });

      let marker = markersRef.current.get(k.id);
      
      if (!marker) {
        marker = L.marker([k.lat, k.lng], {
          icon: customIcon,
          zIndexOffset: isSel ? 1000 : 0,
          draggable: true,
          alt: k.name
        }).addTo(map);

        marker.on("dragend", (e) => {
          const latlng = e.target.getLatLng();
          if (viewLevel === "kecamatan") {
            updateKecamatanCoord(k.id, latlng.lat, latlng.lng);
          } else {
            updateDesaCoord(k.id, latlng.lat, latlng.lng);
          }
        });
        
        marker.on("click", () => onSelect(k));
        markersRef.current.set(k.id, marker);
      } else {
        // Update existing marker
        marker.setIcon(customIcon);
        marker.setZIndexOffset(isSel ? 1000 : 0);
        marker.setLatLng([k.lat, k.lng]);
      }

      marker.bindPopup(
        `<div style="font-family:Inter,sans-serif;min-width:150px">
          <strong style="font-size:13px;color:#111">${k.name}</strong>
          <div style="font-size:11px;margin-top:4px;color:#666">
            <div>Penduduk: <strong style="color:#111">${fmt(k.population)}</strong> jiwa</div>
            <div>Luas: ${k.area} km²</div>
            <div>Kepadatan: ${fmt(k.density)}/km²</div>
            <div>Melek huruf: ${k.literacy}%</div>
          </div>
        </div>`,
      );

      marker.bindTooltip(
        `<strong>${k.name}</strong><br/>${fmt(k.population)} jiwa`,
        {
          direction: "top",
          sticky: true,
          opacity: 0.95,
        },
      );

      if (k.lat && k.lng) {
        bounds.extend([k.lat, k.lng]);
      }

      if (isSel) {
        map.flyTo([k.lat, k.lng], Math.max(map.getZoom(), 12.4), {
          animate: true,
          duration: 0.75,
        });
      }
    });

    if (!hasSelected && bounds.isValid()) {
      map.flyToBounds(bounds.pad(0.18), { animate: true, duration: 0.75 });
    }
  }, [filter, selectedId, onSelect, viewLevel, mapStyle]);

  return (
    <div className="relative w-full h-full">
      {/* Map Layer Switcher */}
      <div className="absolute top-4 right-4 z-[1000] flex gap-1 bg-card/90 p-1 rounded-xl border border-border shadow-lg backdrop-blur-sm">
        <button
          onClick={() => setMapStyle("street")}
          className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all ${mapStyle === "street" ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:text-foreground"}`}
        >
          🗺️ Peta Jalan
        </button>
        <button
          onClick={() => setMapStyle("satellite")}
          className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all ${mapStyle === "satellite" ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:text-foreground"}`}
        >
          🛰️ Satelit
        </button>
        <button
          onClick={() => setMapStyle("voyager")}
          className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all ${mapStyle === "voyager" ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:text-foreground"}`}
        >
          🎨 Vektor
        </button>
      </div>

      <div
        ref={containerRef}
        className="absolute inset-0"
        style={{ width: "100%" }}
      />
    </div>
  );
}

function PopulationBubbleMap({
  selectedId = null,
  onSelect,
  onClearFocus,
  height = 380,
  viewLevel = "kecamatan",
}: {
  selectedId?: number | null;
  onSelect: (k: any) => void;
  onClearFocus: () => void;
  height?: number;
  viewLevel?: "kecamatan" | "desa";
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileGroupRef = useRef<L.LayerGroup | null>(null);
  const markersRef = useRef<Map<number, L.Marker>>(new globalThis.Map());
  const hasFitRef = useRef(false);
  const lastSelectedRef = useRef<number | null>(null);
  const lastViewLevelRef = useRef<"kecamatan" | "desa">(viewLevel);
  const [mapStyle, setMapStyle] = useState<"street" | "satellite" | "voyager">("street");

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [-8.56, 116.53],
      zoom: 10.2,
      zoomControl: false,
      scrollWheelZoom: true,
    });

    const tileGroup = L.layerGroup().addTo(map);
    tileGroupRef.current = tileGroup;
    mapRef.current = map;

    requestAnimationFrame(() => {
      map.invalidateSize();
    });

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      markersRef.current.clear();
      tileGroupRef.current = null;
    };
  }, []);

  // Update tile layer based on mapStyle
  useEffect(() => {
    const tileGroup = tileGroupRef.current;
    if (!tileGroup) return;
    tileGroup.clearLayers();

    if (mapStyle === "satellite") {
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        attribution: "&copy; Esri &mdash; Satellite",
        maxZoom: 19,
      }).addTo(tileGroup);
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", {
        attribution: "",
        maxZoom: 19,
      }).addTo(tileGroup);
    } else if (mapStyle === "voyager") {
      L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
        attribution: "&copy; OpenStreetMap &copy; CARTO",
        maxZoom: 19,
      }).addTo(tileGroup);
    } else {
      // Standard OpenStreetMap with clear street and village labels
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(tileGroup);
    }
  }, [mapStyle]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current.clear();

    const bounds = L.latLngBounds([]);
    const activeDataSrc = viewLevel === "kecamatan" ? kecamatan : desaLabuhanHaji;
    const visible = [...activeDataSrc].sort((a, b) => a.population - b.population);

    visible.forEach((k) => {
      const isSelected = selectedId === k.id;
      
      const pinColor = isSelected ? '#f59e0b' : populationColor(k.population);
      const pinHtml = `<div style="color: ${pinColor}; filter: drop-shadow(0px 2px 5px rgba(0,0,0,0.4)); transform: scale(${isSelected ? '1.25' : '1.0'}); transition: transform 0.2s;">
                         <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="white" stroke-width="1.2">
                           <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                           <circle cx="12" cy="10" r="3.5" fill="white"/>
                         </svg>
                       </div>`;
                       
      const customIcon = L.divIcon({
        html: pinHtml,
        className: '',
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
      });

      const lat = k.lat || -8.6605;
      const lng = k.lng || 116.5806;

      const marker = L.marker([lat, lng], {
        icon: customIcon,
        zIndexOffset: isSelected ? 1000 : 0,
        draggable: true
      }).addTo(map);

      marker.on("dragend", (e) => {
        const latlng = e.target.getLatLng();
        if (viewLevel === "kecamatan") {
          updateKecamatanCoord(k.id, latlng.lat, latlng.lng);
        } else {
          updateDesaCoord(k.id, latlng.lat, latlng.lng);
        }
      });

      marker.bindTooltip(
        `<strong>${k.name}</strong><br/>${fmt(k.population)} jiwa`,
        {
          direction: "top",
          sticky: true,
          opacity: 0.95,
        },
      );

      marker.on("click", () => onSelect(k));
      markersRef.current.set(k.id, marker);
      bounds.extend([lat, lng]);
    });

    const selected = selectedId
      ? activeDataSrc.find((k) => k.id === selectedId) ?? null
      : null;

    const viewLevelChanged = lastViewLevelRef.current !== viewLevel;
    lastViewLevelRef.current = viewLevel;

    // Always reset and re-fit when viewLevel switches
    if (viewLevelChanged) {
      hasFitRef.current = false;
    }

    if (selected && selected.lat && selected.lng) {
      map.flyTo([selected.lat, selected.lng], Math.max(map.getZoom(), 13), {
        animate: true,
        duration: 0.75,
      });
    } else if (bounds.isValid() && (!hasFitRef.current || lastSelectedRef.current !== null)) {
      if (viewLevel === "desa") {
        map.flyToBounds(bounds.pad(0.25), { animate: true, duration: 0.9, maxZoom: 14 });
      } else {
        map.flyToBounds(bounds.pad(0.18), { animate: true, duration: 0.9 });
      }
      hasFitRef.current = true;
    }

    lastSelectedRef.current = selectedId;
  }, [selectedId, onSelect, viewLevel, mapStyle]);

  const activeDataSrc = viewLevel === "kecamatan" ? kecamatan : desaLabuhanHaji;
  const selectedLabel = selectedId
    ? activeDataSrc.find((k) => k.id === selectedId)?.name
    : null;

  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-[#eef2f7]">
      {/* Top Left Title */}
      <div className="pointer-events-none absolute top-4 left-4 z-[1000] rounded-xl border border-border bg-card/90 px-3 py-2 shadow-lg backdrop-blur-sm">
        <p className="text-xs font-semibold text-foreground">
          {viewLevel === "desa" ? "Peta Wilayah Labuhan Haji" : "Peta Wilayah Kecamatan"}
        </p>
        <p className="text-[10px] text-muted-foreground">
          {viewLevel === "desa" ? "Klik titik desa untuk detail dan zoom" : "Klik titik lokasi untuk zoom dan ubah grafik"}
        </p>
      </div>

      {/* Top Right Controls & Legend */}
      <div className="absolute top-4 right-4 z-[1000] flex flex-col items-end gap-2">
        {/* Layer Switcher */}
        <div className="flex gap-1 bg-card/90 p-1 rounded-xl border border-border shadow-lg backdrop-blur-sm">
          <button
            onClick={() => setMapStyle("street")}
            className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all ${mapStyle === "street" ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:text-foreground"}`}
          >
            🗺️ Peta Jalan
          </button>
          <button
            onClick={() => setMapStyle("satellite")}
            className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all ${mapStyle === "satellite" ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:text-foreground"}`}
          >
            🛰️ Satelit
          </button>
          <button
            onClick={() => setMapStyle("voyager")}
            className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all ${mapStyle === "voyager" ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:text-foreground"}`}
          >
            🎨 Vektor
          </button>
        </div>

        {/* Legend */}
        <div className="pointer-events-none rounded-xl border border-border bg-card/90 px-3 py-2 shadow-lg backdrop-blur-sm">
          <p className="text-[10px] font-semibold text-foreground mb-1">Legenda Penduduk</p>
          <div className="space-y-1 text-[10px] text-muted-foreground">
            {viewLevel === "desa" ? (
              <>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#1d4ed8] inline-block" /> &gt;7rb</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb] inline-block" /> &gt;6rb</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#3b82f6] inline-block" /> &gt;5rb</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#60a5fa] inline-block" /> &gt;4rb</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#bfdbfe] inline-block" /> lainnya</div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#1d4ed8] inline-block" /> &gt;70rb</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb] inline-block" /> &gt;50rb</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#3b82f6] inline-block" /> &gt;35rb</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#60a5fa] inline-block" /> &gt;20rb</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#bfdbfe] inline-block" /> lainnya</div>
              </>
            )}
          </div>
        </div>
      </div>

      {selectedLabel && (
        <div className="pointer-events-none absolute bottom-4 left-4 z-[1000] rounded-xl border border-border bg-card/90 px-3 py-2 shadow-lg backdrop-blur-sm">
          <button
            onClick={onClearFocus}
            className="pointer-events-auto text-[10px] font-medium text-primary hover:underline"
          >
            Tampilkan semua wilayah
          </button>
        </div>
      )}

      <div ref={containerRef} className="w-full" style={{ height }} />
    </div>
  );
}

// ─── MAPS PAGE ────────────────────────────────────────────────────────────────

function MapsPage() {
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

function DataLaporanPage() {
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
    const csv = [header, ...rows]
      .map((r) => r.join(","))
      .join("\n");
    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data-kependudukan-lotim-2024.csv";
    a.click();
    URL.revokeObjectURL(url);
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



// ─── APP ──────────────────────────────────────────────────────────────────────

const PAGE_META: Record<
  Page,
  { title: string; subtitle: string }
> = {
  dashboard: {
    title: "Dashboard Statistik",
    subtitle:
      "Sistem Informasi Penduduk Kabupaten Lombok Timur",
  },
  maps: {
    title: "Peta Wilayah Interaktif",
    subtitle: "Visualisasi GIS Kecamatan — Lombok Timur, NTB",
  },
  labuhan_haji: {
    title: "Data Labuhan Haji",
    subtitle: "Informasi & Rekapitulasi Wilayah Labuhan Haji",
  },
  laporan: {
    title: "Data Kecamatan",
    subtitle: "Rekapitulasi Data Statistik Seluruh Kecamatan",
  },
  populasi: {
    title: "Data Populasi",
    subtitle: "Detail Penduduk & Demografi",
  },
  geographic: {
    title: "Data Geografis",
    subtitle: "Detail Wilayah & Geografi",
  },
  ekonomi: {
    title: "Data Ekonomi",
    subtitle: "Detail Perekonomian & Ketenagakerjaan",
  },
  sosial: {
    title: "Data Sosial",
    subtitle: "Detail Pendidikan & Kesehatan",
  },
};

export default function App() {
  const [page, setPage] = useState<Page>("dashboard");
  const [modal, setModal] = useState<KecamatanRow | null>(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const { data: kecData, error: kecError } = await supabase.from('kecamatan').select('*');
        const { data: desaData, error: desaError } = await supabase.from('desa').select('*');

        if (kecError) throw kecError;
        if (desaError) throw desaError;

        const toCamel = (obj: any) => {
          if (!obj || typeof obj !== 'object') return obj;
          const newObj: any = {};
          for (const key in obj) {
            const camelKey = key.replace(/_([a-z])/g, (g) => g[1].toUpperCase());
            newObj[camelKey] = obj[key];
          }
          return newObj;
        };

        if (kecData && kecData.length > 0) {
          kecamatan.length = 0;
          const mapped = kecData.map(toCamel).map((k: any) => ({
            ...k,
            color: k.color || populationColor(Number(k.population || 0)),
            gridCol: Number(k.gridCol || 0),
            gridRow: Number(k.gridRow || 0),
            population: Number(k.population || 0),
            male: Number(k.male || 0),
            female: Number(k.female || 0),
            area: Number(k.area || 0),
            growth: Number(k.growth || 0),
            literacy: Number(k.literacy || 0),
            unemployment: Number(k.unemployment || 0),
            households: Number(k.households || 0),
            schoolCount: Number(k.schoolCount || 0),
            healthFacility: Number(k.healthFacility || 0),
            posyandu: Number(k.posyandu || 0),
            worshipPlace: Number(k.worshipPlace || 0),
            roadLength: Number(k.roadLength || 0),
            elevation: Number(k.elevation || 0),
            avgSchooling: Number(k.avgSchooling || 0),
            industry: Number(k.industry || 0),
            markets: Number(k.markets || 0),
            cooperatives: Number(k.cooperatives || 0),
            pdrb: Number(k.pdrb || 0),
            hamlets: Number(k.hamlets || 0),
            sawahPct: Number(k.sawahPct || 0),
            aps: Number(k.aps || 0),
            density: Number(k.density || 0),
          }));
          kecamatan.push(...mapped);

          // Apply stored coords from localStorage after kecamatan is populated
          try {
            const saved = localStorage.getItem("kecamatan_coords");
            if (saved) {
              const parsed = JSON.parse(saved);
              kecamatan.forEach((k) => {
                if (parsed[k.id]) {
                  k.lat = parsed[k.id].lat;
                  k.lng = parsed[k.id].lng;
                }
              });
            }
          } catch (_e) {}
        }

        if (desaData && desaData.length > 0) {
          const desaCoordsMap: Record<string, { lat: number; lng: number }> = {
            "Labuhan Haji": { lat: -8.6605, lng: 116.5806 },
            "Banjar Sari": { lat: -8.6510, lng: 116.5620 },
            "Banjarsari": { lat: -8.6510, lng: 116.5620 },
            "Korleko": { lat: -8.6350, lng: 116.5680 },
            "Korleko Selatan": { lat: -8.6420, lng: 116.5710 },
            "Tiram Utama": { lat: -8.6450, lng: 116.5820 },
            "Tiram": { lat: -8.6480, lng: 116.5750 },
            "Penedagandeng": { lat: -8.6580, lng: 116.5510 },
            "Kertasari": { lat: -8.6650, lng: 116.5650 },
            "Tanjung": { lat: -8.6720, lng: 116.5780 },
            "Tete Batu": { lat: -8.6790, lng: 116.5720 },
            "Labuhan Haji Barat": { lat: -8.6630, lng: 116.5720 },
          };

          const mappedDesa = desaData.map(toCamel).map((d: any, idx: number) => {
            const known = desaCoordsMap[d.name];
            const genLat = -8.6605 + ((idx % 4) - 1.5) * 0.012;
            const genLng = 116.5806 + (Math.floor(idx / 4) - 1.5) * 0.015;
            return {
              ...d,
              lat: Number(d.lat || (known ? known.lat : genLat)),
              lng: Number(d.lng || (known ? known.lng : genLng)),
              population: Number(d.population || 0),
              male: Number(d.male || 0),
              female: Number(d.female || 0),
              area: Number(d.area || 0),
              growth: Number(d.growth || 0),
              literacy: Number(d.literacy || 0),
              unemployment: Number(d.unemployment || 0),
              households: Number(d.households || 0),
              schoolCount: Number(d.schoolCount || 0),
              healthFacility: Number(d.healthFacility || 0),
              posyandu: Number(d.posyandu || 0),
              worshipPlace: Number(d.worshipPlace || 0),
              roadLength: Number(d.roadLength || 0),
              elevation: Number(d.elevation || 0),
              avgSchooling: Number(d.avgSchooling || 0),
              industry: Number(d.industry || 0),
              markets: Number(d.markets || 0),
              cooperatives: Number(d.cooperatives || 0),
              pdrb: Number(d.pdrb || 0),
              hamlets: Number(d.hamlets || 0),
              rt: Number(d.rt || 0),
              sawahPct: Number(d.sawahPct || 0),
              aps: Number(d.aps || 0),
              density: Number(d.density || 0),
              bankUmum: Number(d.bankUmum || 0),
              bpr: Number(d.bpr || 0),
              bpd: Number(d.bpd || 0),
            };
          });
          desaLabuhanHaji.length = 0;
          desaLabuhanHaji.push(...mappedDesa);

          // Apply stored desa coords from localStorage after Supabase load
          try {
            const savedDesa = localStorage.getItem("desa_coords");
            if (savedDesa) {
              const parsedDesa = JSON.parse(savedDesa);
              desaLabuhanHaji.forEach((d) => {
                if (parsedDesa[d.id]) {
                  d.lat = parsedDesa[d.id].lat;
                  d.lng = parsedDesa[d.id].lng;
                }
              });
            }
          } catch (_e) {}
        }

        // ─── Fetch tren_penduduk ───
        const { data: trenPendudukData } = await supabase.from('tren_penduduk').select('*').order('id');
        if (trenPendudukData && trenPendudukData.length > 0) {
          populationTrend.length = 0;
          populationTrend.push(...trenPendudukData.map((r: any) => ({ year: r.year, penduduk: Number(r.penduduk), laju: Number(r.laju) })));
        }

        // ─── Fetch kelompok_umur ───
        const { data: ageData } = await supabase.from('kelompok_umur').select('*').order('id');
        if (ageData && ageData.length > 0) {
          ageGroups.length = 0;
          ageGroups.push(...ageData.map((r: any) => ({ name: r.name, value: Number(r.value), color: r.color })));
        }

        // ─── Fetch data_bulanan ───
        const { data: bulananData } = await supabase.from('data_bulanan').select('*').order('id');
        if (bulananData && bulananData.length > 0) {
          monthlyData.length = 0;
          monthlyData.push(...bulananData.map((r: any) => ({ month: r.month, kelahiran: Number(r.kelahiran), kematian: Number(r.kematian) })));
        }

        // ─── Fetch tren_pdrb ───
        const { data: pdrbData } = await supabase.from('tren_pdrb').select('*').order('id');
        if (pdrbData && pdrbData.length > 0) {
          pdrbTrend5yr.length = 0;
          pdrbTrend5yr.push(...pdrbData.map((r: any) => ({ yr: r.yr, RataRata: Number(r.rata_rata), Selong: Number(r.selong), Masbagik: Number(r.masbagik), Suralaga: Number(r.suralaga) })));
        }

        // ─── Fetch tren_literasi ───
        const { data: litData } = await supabase.from('tren_literasi').select('*').order('id');
        if (litData && litData.length > 0) {
          literacyTrend6yr.length = 0;
          literacyTrend6yr.push(...litData.map((r: any) => ({ yr: r.yr, rate: Number(r.rate) })));
        }

        setDataLoaded(true);
      } catch (err: any) {
        console.error('Failed to load data from Supabase:', err);
        setLoadError(err?.message ?? 'Gagal memuat data. Periksa koneksi internet Anda.');
        setDataLoaded(true); // still unlock the UI with fallback data
      }
    }
    loadData();
  }, []);

  const handleDistrict = useCallback(
    (k: KecamatanRow | DesaRow) => setModal(k as any),
    [],
  );

  if (!dataLoaded) return <div className="flex h-screen items-center justify-center bg-background"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;
  if (loadError) console.warn('[App] Data load warning:', loadError);

  return (
    <div
      className="flex h-screen bg-background text-foreground overflow-hidden"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <Sidebar page={page} onNavigate={setPage} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar {...PAGE_META[page]} />

        <main className="flex-1 overflow-auto min-h-0">
          {page === "dashboard" && (
            <DashboardPage onDistrict={handleDistrict} />
          )}
          {page === "maps" && <MapsPage />}
          {page === "labuhan_haji" && <Labuhan />}
          {page === "laporan" && <DataLaporanPage />}
          {page === "populasi" && <Populasi />}
          {page === "geographic" && <Geographic />}
          {page === "ekonomi" && <Ekonomi />}
          {page === "sosial" && <Sosial />}
        </main>
      </div>

      {modal && (
        <DistrictModal
          k={modal}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
