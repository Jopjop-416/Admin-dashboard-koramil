import React, { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";
import {
  Map,
  MapPin,
  CloudRain,
  Users,
  Building2,
  GraduationCap,
  Heart,
  Briefcase,
  TrendingUp,
  Sprout,
  Store,
  Compass,
  PhoneCall,
  BookOpen,
  Layers,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import bg1 from "../../components/asset/image/bg1.jpg";
import bg2 from "../../components/asset/image/bg2.jpg";
import bg3 from "../../components/asset/image/bg 3.jpg";
import bg4 from "../../components/asset/image/bg 4.jpg";
import bg6 from "../../components/asset/image/bg6.jpg";
import bg7 from "../../components/asset/image/bg7.jpg";
import bg8 from "../../components/asset/image/bg8.jpg";
import bg9 from "../../components/asset/image/bg9.jpg";

export default function Labuhan() {
  const [activeBab, setActiveBab] = useState<number>(1);
  const [remoteData, setRemoteData] = useState<any[]>([]);
  const [iklimData, setIklimData] = useState<any[]>([]);
  const [sdmPerangkat, setSdmPerangkat] = useState<any[]>([]);
  const [pnsData, setPnsData] = useState<any[]>([]);
  const [pendidikanData, setPendidikanData] = useState<any[]>([]);
  const [pertanianSemusim, setPertanianSemusim] = useState<any[]>([]);
  const [pertanianTahunan, setPertanianTahunan] = useState<any[]>([]);
  const [komunikasiInfo, setKomunikasiInfo] = useState<any[]>([]);

  useEffect(() => {
    async function loadData() {
      const { data } = await supabase.from('data_labuhan_haji').select('*');
      if (data && data.length > 0) {
        const toCamel = (obj: any) => {
          if (!obj || typeof obj !== 'object') return obj;
          const newObj: any = {};
          for (const key in obj) {
            const camelKey = key.replace(/_([a-z])/g, (g) => g[1].toUpperCase());
            newObj[camelKey] = obj[key];
          }
          return newObj;
        };
        setRemoteData(data.map(toCamel));
      }

      const { data: iklimRows } = await supabase.from('data_iklim').select('*');
      if (iklimRows) setIklimData(iklimRows);

      const { data: sdmRows } = await supabase.from('sdm_perangkat').select('*');
      if (sdmRows) setSdmPerangkat(sdmRows.map((r: any) => ({ jab: r.jabatan, total: r.total, male: r.male, female: r.female, sma: r.sma, s1: r.s1, s2s3: r.s2s3 })));

      const { data: pnsRows } = await supabase.from('data_pns').select('*');
      if (pnsRows) setPnsData(pnsRows);

      const { data: pendidikanRows } = await supabase.from('data_pendidikan').select('*');
      if (pendidikanRows) setPendidikanData(pendidikanRows);

      const { data: semusimRows } = await supabase.from('pertanian_semusim').select('*');
      if (semusimRows) setPertanianSemusim(semusimRows);

      const { data: tahunanRows } = await supabase.from('pertanian_tahunan').select('*');
      if (tahunanRows) setPertanianTahunan(tahunanRows);

      const { data: komRows } = await supabase.from('info_komunikasi').select('*');
      if (komRows) setKomunikasiInfo(komRows);
    }
    loadData();
  }, []);

  const geografiData = remoteData.map((r, i) => ({
    id: r.id || i + 1,
    name: r.name || "",
    area: Number(r.area || 0),
    pct: Number(r.areaPct || 0),
    distKec: Number(r.distKec || 0),
    distKab: Number(r.distKab || 0),
  }));



  // ─── DATA BAB 2: PEMERINTAHAN ──────────────────────────────────────────────
  const dusunData = remoteData.map((r, i) => ({
    id: r.id || i + 1,
    name: r.name || "",
    dusun: Number(r.dusun || 0),
    rt: Number(r.rt || 0),
  }));



  // ─── DATA BAB 3: PENDUDUK ──────────────────────────────────────────────────
  const pendudukData = remoteData.map((r, i) => ({
    id: r.id || i + 1,
    name: r.name || "",
    male: Number(r.male || 0),
    female: Number(r.female || 0),
    total: Number(r.population || 0),
    pct: Number(r.populationPct || 0),
    density: Number(r.density || 0),
    sexRatio: Number(r.sexRatio || 0),
  }));

  // ─── DATA BAB 4: SOSIAL & KESEJAHTERAAN RAKYAT ─────────────────────────────


  const ibadahData = remoteData.map((r, i) => ({
    id: r.id || i + 1,
    name: r.name || "",
    masjid: Number(r.masjid || 0),
    musala: Number(r.musala || 0),
  }));

  // ─── DATA BAB 5: PERTANIAN ─────────────────────────────────────────────────


  // ─── DATA BAB 6: PARIWISATA, TRANSPORTASI, KOMUNIKASI ──────────────────────


  const perbankanData = remoteData.map((r, i) => ({
    id: r.id || i + 1,
    name: r.name || "",
    bankUmum: Number(r.bankUmum || 0),
    bpr: Number(r.bpr || 0),
    kospin: Number(r.kospin || 0),
  }));

  // ─── DYNAMIC AUTOMATED CALCULATIONS FOR TOTALS & FOOTERS ──────────────────
  const totalArea = geografiData.reduce((acc, r) => acc + r.area, 0);
  const totalAreaPct = geografiData.reduce((acc, r) => acc + r.pct, 0);

  const totalDusun = dusunData.reduce((acc, r) => acc + r.dusun, 0);
  const totalRt = dusunData.reduce((acc, r) => acc + r.rt, 0);

  const totalSdm = {
    total: sdmPerangkat.reduce((acc, r) => acc + Number(r.total || 0), 0),
    male: sdmPerangkat.reduce((acc, r) => acc + Number(r.male || 0), 0),
    female: sdmPerangkat.reduce((acc, r) => acc + Number(r.female || 0), 0),
    sma: sdmPerangkat.reduce((acc, r) => acc + Number(r.sma || 0), 0),
    s1: sdmPerangkat.reduce((acc, r) => acc + Number(r.s1 || 0), 0),
  };

  const totalPns = {
    male: pnsData.reduce((acc, r) => acc + Number(r.male || 0), 0),
    female: pnsData.reduce((acc, r) => acc + Number(r.female || 0), 0),
    total: pnsData.reduce((acc, r) => acc + Number(r.total || 0), 0),
  };

  const totalPendudukMale = pendudukData.reduce((acc, r) => acc + r.male, 0);
  const totalPendudukFemale = pendudukData.reduce((acc, r) => acc + r.female, 0);
  const totalPendudukTotal = pendudukData.reduce((acc, r) => acc + r.total, 0);
  const totalPendudukPct = pendudukData.reduce((acc, r) => acc + r.pct, 0);
  const avgDensity = totalArea > 0 
    ? Math.round(totalPendudukTotal / totalArea)
    : (pendudukData.length > 0 ? Math.round(pendudukData.reduce((acc, r) => acc + r.density, 0) / pendudukData.length) : 0);
  const overallSexRatio = totalPendudukFemale > 0 
    ? Math.round((totalPendudukMale / totalPendudukFemale) * 100)
    : 0;

  const totalPendidikan = {
    sekolah: pendidikanData.reduce((acc, r) => acc + Number(r.sekolah || 0), 0),
    guru: pendidikanData.reduce((acc, r) => acc + Number(r.guru || 0), 0),
    murid: pendidikanData.reduce((acc, r) => acc + Number(r.murid || 0), 0),
  };

  const totalIbadah = {
    masjid: ibadahData.reduce((acc, r) => acc + r.masjid, 0),
    musala: ibadahData.reduce((acc, r) => acc + r.musala, 0),
  };

  const totalPertanianSemusim = {
    panen: pertanianSemusim.reduce((acc, r) => acc + Number(r.panen || 0), 0),
    prod: pertanianSemusim.reduce((acc, r) => acc + Number(r.prod || 0), 0),
  };

  const totalPertanianTahunan = {
    prod: pertanianTahunan.reduce((acc, r) => acc + Number(r.prod || 0), 0),
  };

  const totalPerbankan = {
    bankUmum: perbankanData.reduce((acc, r) => acc + r.bankUmum, 0),
    bpr: perbankanData.reduce((acc, r) => acc + r.bpr, 0),
    kospin: perbankanData.reduce((acc, r) => acc + r.kospin, 0),
  };

  const babs = [
    { id: 1, title: "Geografi & Iklim", icon: <Map size={16} />, desc: "Luas Wilayah, Jarak & Curah Hujan", bg: bg2, iconBg: "bg-emerald-500/30 text-emerald-300 border border-emerald-400/40 backdrop-blur-xs", activeIconBg: "bg-emerald-500 text-white shadow-md shadow-emerald-500/30 border border-emerald-400" },
    { id: 2, title: "Pemerintahan", icon: <Building2 size={16} />, desc: "Dusun, RT, Kades & PNS Kecamatan", bg: bg7, iconBg: "bg-amber-500/30 text-amber-300 border border-amber-400/40 backdrop-blur-xs", activeIconBg: "bg-amber-500 text-white shadow-md shadow-amber-500/30 border border-amber-400" },
    { id: 3, title: "Penduduk", icon: <Users size={16} />, desc: "Jumlah Penduduk, Kepadatan & Sex Ratio", bg: bg1, iconBg: "bg-sky-500/30 text-sky-300 border border-sky-400/40 backdrop-blur-xs", activeIconBg: "bg-sky-500 text-white shadow-md shadow-sky-500/30 border border-sky-400" },
    { id: 4, title: "Sosial", icon: <Heart size={16} />, desc: "Pendidikan, Kesehatan, Agama & Air", bg: bg4, iconBg: "bg-rose-500/30 text-rose-300 border border-rose-400/40 backdrop-blur-xs", activeIconBg: "bg-rose-500 text-white shadow-md shadow-rose-500/30 border border-rose-400" },
    { id: 5, title: "Pertanian", icon: <Sprout size={16} />, desc: "Panen Sayuran, Buah & Biofarmaka", bg: bg8, iconBg: "bg-lime-500/30 text-lime-300 border border-lime-400/40 backdrop-blur-xs", activeIconBg: "bg-lime-500 text-white shadow-md shadow-lime-500/30 border border-lime-400" },
    { id: 6, title: "Infrastruktur", icon: <PhoneCall size={16} />, desc: "Jalan, Menara Seluler & Sinyal 4G", bg: bg9, iconBg: "bg-indigo-500/30 text-indigo-300 border border-indigo-400/40 backdrop-blur-xs", activeIconBg: "bg-indigo-500 text-white shadow-md shadow-indigo-500/30 border border-indigo-400" },
    { id: 7, title: "Ekonomi", icon: <Store size={16} />, desc: "Bank Umum, BPR & Koperasi", bg: bg3, iconBg: "bg-violet-500/30 text-violet-300 border border-violet-400/40 backdrop-blur-xs", activeIconBg: "bg-violet-500 text-white shadow-md shadow-violet-500/30 border border-violet-400" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Top Banner Info */}
      <div 
        className="relative overflow-hidden rounded-xl border border-border p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-cover bg-center min-h-[200px]"
        style={{ backgroundImage: `url(${bg6})` }}
      >
        {/* Dark overlay for text legibility */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px] z-0" />

        <div className="relative z-10">
          <div className="flex items-center gap-2">
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">Kecamatan Labuhan Haji</h2>
          </div>
          <p className="text-xs md:text-sm text-gray-200 mt-2 max-w-2xl leading-relaxed">Rekapitulasi Data Statistik Lengkap Kabupaten Labuhan Haji</p>
        </div>
        <div className="relative z-10 flex items-center gap-4 text-xs font-medium">
        </div>
      </div>

      {/* Bab Navigation Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {babs.map((b) => {
          const isActive = activeBab === b.id;
          return (
            <button
              key={b.id}
              onClick={() => setActiveBab(b.id)}
              className={
                "relative overflow-hidden p-3 rounded-xl border text-left transition-all flex flex-col justify-between group min-h-[100px] " +
                (isActive
                  ? "border-primary ring-2 ring-primary shadow-lg text-white"
                  : "border-border text-white hover:border-primary/50")
              }
            >
              {/* Background Image Layer */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105" 
                style={{ backgroundImage: `url(${b.bg})` }}
              />
              
              {/* Dark Overlay Layer - covers 100% edge-to-edge */}
              <div className={`absolute inset-0 transition-opacity duration-200 ${isActive ? 'bg-black/40' : 'bg-black/40 group-hover:bg-black/60'}`} />

              {/* Content Layer */}
              <div className="relative z-10 w-full">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${isActive ? b.activeIconBg : b.iconBg}`}>
                  {b.icon}
                </div>
              </div>
              <div className="relative z-10 w-full mt-2">
                <p className="text-xs font-bold leading-tight text-white drop-shadow-xs">{b.title}</p>
                <p className="text-[10px] mt-0.5 line-clamp-1 text-gray-200">{b.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* ────────────────── BAB 1: GEOGRAFI & IKLIM ────────────────── */}
      {activeBab === 1 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Tabel 1.1.1 */}
            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-xs">
              <div className="p-4 border-b border-border bg-muted/20">
                <h3 className="text-sm font-semibold text-foreground">Luas Daerah Menurut Desa/Kelurahan</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="border-b border-border bg-muted/40">
                    <tr>
                      <th className="px-4 py-3 text-center font-semibold text-muted-foreground w-12">No</th>
                      <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Desa/Kelurahan</th>
                      <th className="px-4 py-3 text-center font-semibold text-muted-foreground">Luas (km²)</th>
                      <th className="px-4 py-3 text-center font-semibold text-muted-foreground">% Wilayah</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40">
                    {geografiData.map((r, i) => (
                      <tr key={r.id} className="hover:bg-secondary/40 transition-colors">
                        <td className="px-4 py-2.5 text-center font-sans text-muted-foreground">{i + 1}</td>
                        <td className="px-4 py-2.5 text-left font-medium text-foreground">{r.name}</td>
                        <td className="px-4 py-2.5 text-center font-sans">{r.area.toFixed(2)}</td>
                        <td className="px-4 py-2.5 text-center font-sans font-medium text-emerald-600 dark:text-emerald-400">{r.pct.toFixed(2)}%</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-muted/60 font-semibold border-t border-border">
                    <tr>
                      <td colSpan={2} className="px-4 py-2.5 text-left text-foreground">Kecamatan Labuhan Haji</td>
                      <td className="px-4 py-2.5 text-center font-sans">{totalArea > 0 ? totalArea.toFixed(2).replace('.', ',') + ' km²' : '0 km²'}</td>
                      <td className="px-4 py-2.5 text-center font-sans text-emerald-600 dark:text-emerald-400">{Math.round(totalAreaPct)}%</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Tabel 1.1.2 */}
            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-xs">
              <div className="p-4 border-b border-border bg-muted/20">
                <h3 className="text-sm font-semibold text-foreground">Jarak ke Ibukota Kecamatan & Kabupaten (km)</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="border-b border-border bg-muted/40">
                    <tr>
                      <th className="px-4 py-3 text-center font-semibold text-muted-foreground w-12">No</th>
                      <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Desa/Kelurahan</th>
                      <th className="px-4 py-3 text-center font-semibold text-muted-foreground">Ke Kec (km)</th>
                      <th className="px-4 py-3 text-center font-semibold text-muted-foreground">Ke Kab (km)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40">
                    {geografiData.map((r, i) => (
                      <tr key={r.id} className="hover:bg-secondary/40 transition-colors">
                        <td className="px-4 py-2.5 text-center font-sans text-muted-foreground">{i + 1}</td>
                        <td className="px-4 py-2.5 text-left font-medium text-foreground">{r.name}</td>
                        <td className="px-4 py-2.5 text-center font-sans">{r.distKec} km</td>
                        <td className="px-4 py-2.5 text-center font-sans">{r.distKab} km</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Tabel 1.2.1 Grafik & Tabel Iklim */}
          <div className="bg-card border border-border rounded-xl p-4 shadow-xs">
            <h3 className="text-sm font-semibold text-foreground mb-1">Pengamatan Curah Hujan Bulanan</h3>
            <p className="text-xs text-muted-foreground mb-4">Stasiun Pengamatan Labuhan Haji</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={iklimData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#888" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#888" }} axisLine={false} tickLine={false} unit=" mm" />
                <Tooltip formatter={(v: number) => [v + " mm", "Curah Hujan"]} />
                <Bar dataKey="rain" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* ────────────────── BAB 2: PEMERINTAHAN ────────────────── */}
      {activeBab === 2 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Tabel 2.1.1 */}
            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-xs">
              <div className="p-4 border-b border-border bg-muted/20">
                <h3 className="text-sm font-semibold text-foreground">Jumlah Dusun & RT Menurut Desa</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="border-b border-border bg-muted/40">
                    <tr>
                      <th className="px-4 py-3 text-center font-semibold text-muted-foreground w-12">No</th>
                      <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Desa / Kelurahan</th>
                      <th className="px-4 py-3 text-center font-semibold text-muted-foreground">Jumlah Dusun</th>
                      <th className="px-4 py-3 text-center font-semibold text-muted-foreground">Jumlah RT</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40">
                    {dusunData.map((r, i) => (
                      <tr key={r.id} className="hover:bg-secondary/40 transition-colors">
                        <td className="px-4 py-2.5 text-center font-sans text-muted-foreground">{i + 1}</td>
                        <td className="px-4 py-2.5 text-left font-medium text-foreground">{r.name}</td>
                        <td className="px-4 py-2.5 text-center font-sans">{r.dusun}</td>
                        <td className="px-4 py-2.5 text-center font-sans">{r.rt}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-muted/60 font-semibold border-t border-border">
                    <tr>
                      <td colSpan={2} className="px-4 py-2.5 text-left text-foreground">Kecamatan Labuhan Haji</td>
                      <td className="px-4 py-2.5 text-center font-sans">{totalDusun} Dusun</td>
                      <td className="px-4 py-2.5 text-center font-sans">{totalRt} RT</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Tabel 2.2.1, 2.2.2 & 2.2.3 SDM */}
            <div className="space-y-5">
              <div className="bg-card border border-border rounded-xl overflow-hidden shadow-xs">
                <div className="p-4 border-b border-border bg-muted/20">
                  <h3 className="text-sm font-semibold text-foreground">Profil Kades & Sekdes</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead className="border-b border-border bg-muted/40">
                      <tr>
                        <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Jabatan</th>
                        <th className="px-4 py-3 text-center font-semibold text-muted-foreground">Total</th>
                        <th className="px-4 py-3 text-center font-semibold text-muted-foreground">Laki-Laki</th>
                        <th className="px-4 py-3 text-center font-semibold text-muted-foreground">Perempuan</th>
                        <th className="px-4 py-3 text-center font-semibold text-muted-foreground">SMA</th>
                        <th className="px-4 py-3 text-center font-semibold text-muted-foreground">S1</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/40">
                      {sdmPerangkat.map((r, i) => (
                        <tr key={i} className="hover:bg-secondary/40 transition-colors">
                          <td className="px-4 py-2.5 text-left font-medium text-foreground">{r.jab}</td>
                          <td className="px-4 py-2.5 text-center font-sans font-semibold">{r.total}</td>
                          <td className="px-4 py-2.5 text-center font-sans text-blue-600 dark:text-blue-400">{r.male}</td>
                          <td className="px-4 py-2.5 text-center font-sans text-rose-500 dark:text-rose-400">{r.female}</td>
                          <td className="px-4 py-2.5 text-center font-sans">{r.sma}</td>
                          <td className="px-4 py-2.5 text-center font-sans">{r.s1}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-muted/60 font-semibold border-t border-border">
                      <tr>
                        <td className="px-4 py-2.5 text-left text-foreground">Total Perangkat</td>
                        <td className="px-4 py-2.5 text-center font-sans font-bold">{totalSdm.total}</td>
                        <td className="px-4 py-2.5 text-center font-sans text-blue-600 dark:text-blue-400 font-bold">{totalSdm.male}</td>
                        <td className="px-4 py-2.5 text-center font-sans text-rose-500 dark:text-rose-400 font-bold">{totalSdm.female}</td>
                        <td className="px-4 py-2.5 text-center font-sans font-bold">{totalSdm.sma}</td>
                        <td className="px-4 py-2.5 text-center font-sans font-bold">{totalSdm.s1}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              <div className="bg-card border border-border rounded-xl overflow-hidden shadow-xs">
                <div className="p-4 border-b border-border bg-muted/20">
                  <h3 className="text-sm font-semibold text-foreground">PNS Kantor Kecamatan</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead className="border-b border-border bg-muted/40">
                      <tr>
                        <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Pendidikan</th>
                        <th className="px-4 py-3 text-center font-semibold text-muted-foreground">Laki-Laki</th>
                        <th className="px-4 py-3 text-center font-semibold text-muted-foreground">Perempuan</th>
                        <th className="px-4 py-3 text-center font-semibold text-muted-foreground">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/40">
                      {pnsData.map((r, i) => (
                        <tr key={i} className="hover:bg-secondary/40 transition-colors">
                          <td className="px-4 py-2.5 text-left font-medium text-foreground">{r.edu}</td>
                          <td className="px-4 py-2.5 text-center font-sans text-blue-600 dark:text-blue-400">{r.male}</td>
                          <td className="px-4 py-2.5 text-center font-sans text-rose-500 dark:text-rose-400">{r.female}</td>
                          <td className="px-4 py-2.5 text-center font-sans font-bold">{r.total}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-muted/60 font-semibold border-t border-border">
                      <tr>
                        <td className="px-4 py-2.5 text-left text-foreground">Total PNS</td>
                        <td className="px-4 py-2.5 text-center font-sans text-blue-600 dark:text-blue-400 font-bold">{totalPns.male}</td>
                        <td className="px-4 py-2.5 text-center font-sans text-rose-500 dark:text-rose-400 font-bold">{totalPns.female}</td>
                        <td className="px-4 py-2.5 text-center font-sans font-bold">{totalPns.total}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ────────────────── BAB 3: PENDUDUK ────────────────── */}
      {activeBab === 3 && (
        <div className="bg-card border border-border rounded-xl overflow-hidden shadow-xs">
          <div className="p-4 border-b border-border bg-muted/20">
            <h3 className="text-sm font-semibold text-foreground">Penduduk, Kepadatan & Rasio Jenis Kelamin</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="border-b border-border bg-muted/40">
                <tr>
                  <th className="px-3 py-3 text-center font-semibold text-muted-foreground w-10">No</th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Desa/Kelurahan</th>
                  <th className="px-3 py-3 text-center font-semibold text-muted-foreground">Laki-Laki</th>
                  <th className="px-3 py-3 text-center font-semibold text-muted-foreground">Perempuan</th>
                  <th className="px-3 py-3 text-center font-semibold text-muted-foreground">Total Jiwa</th>
                  <th className="px-3 py-3 text-center font-semibold text-muted-foreground">% Total</th>
                  <th className="px-3 py-3 text-center font-semibold text-muted-foreground">Kepadatan/km²</th>
                  <th className="px-3 py-3 text-center font-semibold text-muted-foreground">Sex Ratio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {pendudukData.map((r, i) => (
                  <tr key={r.id} className="hover:bg-secondary/40 transition-colors">
                    <td className="px-3 py-2.5 text-center font-sans text-muted-foreground">{i + 1}</td>
                    <td className="px-4 py-2.5 text-left font-medium text-foreground">{r.name}</td>
                    <td className="px-3 py-2.5 text-center font-sans">{r.male.toLocaleString()}</td>
                    <td className="px-3 py-2.5 text-center font-sans">{r.female.toLocaleString()}</td>
                    <td className="px-3 py-2.5 text-center font-sans font-bold text-primary">{r.total.toLocaleString()}</td>
                    <td className="px-3 py-2.5 text-center font-sans">{r.pct.toFixed(2)}%</td>
                    <td className="px-3 py-2.5 text-center font-sans">{r.density.toLocaleString()}</td>
                    <td className="px-3 py-2.5 text-center font-sans">{r.sexRatio}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-muted/60 font-semibold border-t border-border">
                <tr>
                  <td colSpan={2} className="px-4 py-2.5 text-left text-foreground">Kecamatan Labuhan Haji</td>
                  <td className="px-3 py-2.5 text-center font-sans">{totalPendudukMale.toLocaleString('id-ID')}</td>
                  <td className="px-3 py-2.5 text-center font-sans">{totalPendudukFemale.toLocaleString('id-ID')}</td>
                  <td className="px-3 py-2.5 text-center font-sans font-bold">{totalPendudukTotal.toLocaleString('id-ID')}</td>
                  <td className="px-3 py-2.5 text-center font-sans">{Math.round(totalPendudukPct)}%</td>
                  <td className="px-3 py-2.5 text-center font-sans">{avgDensity.toLocaleString('id-ID')}</td>
                  <td className="px-3 py-2.5 text-center font-sans">{overallSexRatio}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}

      {/* ────────────────── BAB 4: SOSIAL & KESEJAHTERAAN RAKYAT ────────────────── */}
      {activeBab === 4 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Tabel 4.1.2 - 4.1.4 Pendidikan */}
            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-xs">
              <div className="p-4 border-b border-border bg-muted/20">
                <h3 className="text-sm font-semibold text-foreground">Rekap Pendidikan</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="border-b border-border bg-muted/40">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Tingkat</th>
                      <th className="px-4 py-3 text-center font-semibold text-muted-foreground">Jumlah Sekolah</th>
                      <th className="px-4 py-3 text-center font-semibold text-muted-foreground">Jumlah Guru</th>
                      <th className="px-4 py-3 text-center font-semibold text-muted-foreground">Jumlah Murid</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40">
                    {pendidikanData.map((r, i) => (
                      <tr key={i} className="hover:bg-secondary/40 transition-colors">
                        <td className="px-4 py-2.5 text-left font-medium text-foreground">{r.level}</td>
                        <td className="px-4 py-2.5 text-center font-sans font-semibold text-sky-600 dark:text-sky-400">{r.sekolah}</td>
                        <td className="px-4 py-2.5 text-center font-sans text-purple-600 dark:text-purple-400">{r.guru.toLocaleString()}</td>
                        <td className="px-4 py-2.5 text-center font-sans font-bold text-emerald-600 dark:text-emerald-400">{r.murid.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-muted/60 font-semibold border-t border-border">
                    <tr>
                      <td className="px-4 py-2.5 text-left text-foreground">Total Kecamatan</td>
                      <td className="px-4 py-2.5 text-center font-sans font-bold text-sky-600 dark:text-sky-400">{totalPendidikan.sekolah}</td>
                      <td className="px-4 py-2.5 text-center font-sans font-bold text-purple-600 dark:text-purple-400">{totalPendidikan.guru.toLocaleString('id-ID')}</td>
                      <td className="px-4 py-2.5 text-center font-sans font-bold text-emerald-600 dark:text-emerald-400">{totalPendidikan.murid.toLocaleString('id-ID')}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Tabel 4.4.1 Peribadatan */}
            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-xs">
              <div className="p-4 border-b border-border bg-muted/20">
                <h3 className="text-sm font-semibold text-foreground">Tempat Peribadatan Menurut Desa</h3>
              </div>
              <div className="overflow-y-auto max-h-[280px]">
                <table className="w-full text-xs border-collapse">
                  <thead className="sticky top-0 bg-card z-10 border-b border-border shadow-xs">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold text-muted-foreground bg-card">Desa/Kelurahan</th>
                      <th className="px-4 py-3 text-center font-semibold text-muted-foreground bg-card">Masjid</th>
                      <th className="px-4 py-3 text-center font-semibold text-muted-foreground bg-card">Musala</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40">
                    {ibadahData.map((r, i) => (
                      <tr key={i} className="hover:bg-secondary/40 transition-colors">
                        <td className="px-4 py-2.5 text-left font-medium text-foreground">{r.name}</td>
                        <td className="px-4 py-2.5 text-center font-sans font-semibold text-amber-600 dark:text-amber-400">{r.masjid}</td>
                        <td className="px-4 py-2.5 text-center font-sans font-semibold text-orange-500 dark:text-orange-400">{r.musala}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="sticky bottom-0 bg-card z-10 border-t border-border shadow-xs font-semibold">
                    <tr>
                      <td className="px-4 py-2.5 text-left text-foreground bg-card">Total Kecamatan</td>
                      <td className="px-4 py-2.5 text-center font-sans font-bold text-amber-600 dark:text-amber-400 bg-card">{totalIbadah.masjid}</td>
                      <td className="px-4 py-2.5 text-center font-sans font-bold text-orange-500 dark:text-orange-400 bg-card">{totalIbadah.musala}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ────────────────── BAB 5: PERTANIAN ────────────────── */}
      {activeBab === 5 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Tabel 5.1 & 5.2 */}
            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-xs">
              <div className="p-4 border-b border-border bg-muted/20">
                <h3 className="text-sm font-semibold text-foreground">Sayuran & Buah Semusim</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="border-b border-border bg-muted/40">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Jenis Tanaman</th>
                      <th className="px-4 py-3 text-center font-semibold text-muted-foreground">Luas Panen</th>
                      <th className="px-4 py-3 text-center font-semibold text-muted-foreground">Produksi (Kuintal)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40">
                    {pertanianSemusim.map((r, i) => (
                      <tr key={i} className="hover:bg-secondary/40 transition-colors">
                        <td className="px-4 py-2.5 text-left font-medium text-foreground">{r.crop}</td>
                        <td className="px-4 py-2.5 text-center font-sans">{r.panen}</td>
                        <td className="px-4 py-2.5 text-center font-sans font-bold text-emerald-600 dark:text-emerald-400">{r.prod}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-muted/60 font-semibold border-t border-border">
                    <tr>
                      <td className="px-4 py-2.5 text-left text-foreground">Total Produksi</td>
                      <td className="px-4 py-2.5 text-center font-sans font-bold">{totalPertanianSemusim.panen.toLocaleString('id-ID')}</td>
                      <td className="px-4 py-2.5 text-center font-sans font-bold text-emerald-600 dark:text-emerald-400">{totalPertanianSemusim.prod.toLocaleString('id-ID')}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Tabel 5.7 Tahunan */}
            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-xs">
              <div className="p-4 border-b border-border bg-muted/20">
                <h3 className="text-sm font-semibold text-foreground">Produksi Buah & Sayuran</h3>
              </div>
              <div className="overflow-y-auto max-h-[280px]">
                <table className="w-full text-xs border-collapse">
                  <thead className="sticky top-0 bg-card z-10 border-b border-border shadow-xs">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold text-muted-foreground bg-card">Jenis Tanaman</th>
                      <th className="px-4 py-3 text-center font-semibold text-muted-foreground bg-card">Produksi 2024</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40">
                    {pertanianTahunan.map((r, i) => (
                      <tr key={i} className="hover:bg-secondary/40 transition-colors">
                        <td className="px-4 py-2.5 text-left font-medium text-foreground">{r.crop}</td>
                        <td className="px-4 py-2.5 text-center font-sans font-bold text-amber-600 dark:text-amber-400">{r.prod}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="sticky bottom-0 bg-card z-10 border-t border-border shadow-xs font-semibold">
                    <tr>
                      <td className="px-4 py-2.5 text-left text-foreground bg-card">Total Produksi 2024</td>
                      <td className="px-4 py-2.5 text-center font-sans font-bold text-amber-600 dark:text-amber-400 bg-card">{totalPertanianTahunan.prod.toLocaleString('id-ID')}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ────────────────── BAB 6: TRANSPORTASI & SINYAL ────────────────── */}
      {activeBab === 6 && (
        <div className="bg-card border border-border rounded-xl p-5 space-y-4 shadow-xs">
          <h3 className="text-sm font-semibold text-foreground">Pariwisata, Transportasi & Komunikasi</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {komunikasiInfo.map((item, idx) => (
              <div key={idx} className="bg-secondary/40 border border-border rounded-xl p-4 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <PhoneCall size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ────────────────── BAB 7: PERBANKAN & KOPERASI ────────────────── */}
      {activeBab === 7 && (
        <div className="bg-card border border-border rounded-xl overflow-hidden shadow-xs">
          <div className="p-4 border-b border-border bg-muted/20">
            <h3 className="text-sm font-semibold text-foreground">Lembaga Keuangan & Koperasi Menurut Desa</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="border-b border-border bg-muted/40">
                <tr>
                  <th className="px-4 py-3 text-center font-semibold text-muted-foreground w-12">No</th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Desa/Kelurahan</th>
                  <th className="px-4 py-3 text-center font-semibold text-muted-foreground">Bank Umum</th>
                  <th className="px-4 py-3 text-center font-semibold text-muted-foreground">BPR</th>
                  <th className="px-4 py-3 text-center font-semibold text-muted-foreground">Koperasi Simpan Pinjam</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {perbankanData.map((r, i) => (
                  <tr key={r.id} className="hover:bg-secondary/40 transition-colors">
                    <td className="px-4 py-2.5 text-center font-sans text-muted-foreground">{i + 1}</td>
                    <td className="px-4 py-2.5 text-left font-medium text-foreground">{r.name}</td>
                    <td className="px-4 py-2.5 text-center font-sans">{r.bankUmum}</td>
                    <td className="px-4 py-2.5 text-center font-sans">{r.bpr}</td>
                    <td className="px-4 py-2.5 text-center font-sans">{r.kospin}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-muted/60 font-semibold border-t border-border">
                <tr>
                  <td colSpan={2} className="px-4 py-2.5 text-left text-foreground">Kecamatan Labuhan Haji</td>
                  <td className="px-4 py-2.5 text-center font-sans font-bold">{totalPerbankan.bankUmum}</td>
                  <td className="px-4 py-2.5 text-center font-sans font-bold">{totalPerbankan.bpr}</td>
                  <td className="px-4 py-2.5 text-center font-sans font-bold">{totalPerbankan.kospin}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
