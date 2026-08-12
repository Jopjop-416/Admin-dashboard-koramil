import type React from "react";
import logo from "../../../components/asset/image/logo.png";
import type { Page } from "../../data/types";
import {
  Building2,
  ChevronRight,
  FileText,
  Heart,
  LayoutDashboard,
  Map,
  MapPin,
  TrendingUp,
  Users,
} from "lucide-react";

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

export function Sidebar({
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

export function TopBar({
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

export const PAGE_META: Record<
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
