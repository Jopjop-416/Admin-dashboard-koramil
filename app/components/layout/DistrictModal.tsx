import type { KecamatanRow } from "../../data/types";
import { fmt } from "../../lib/format";
import {
  Building2,
  Briefcase,
  GraduationCap,
  Heart,
  Layers,
  Map,
  MapPin,
  TrendingUp,
  Users,
  X,
} from "lucide-react";

export default function DistrictModal({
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
