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

  const babs = [
    { id: 1, title: "Bab 1: Geografi & Iklim", icon: <Map size={16} />, desc: "Luas Wilayah, Jarak & Curah Hujan" },
    { id: 2, title: "Bab 2: Pemerintahan", icon: <Building2 size={16} />, desc: "Dusun, RT, Kades & PNS Kecamatan" },
    { id: 3, title: "Bab 3: Penduduk", icon: <Users size={16} />, desc: "Jumlah Penduduk, Kepadatan & Sex Ratio" },
    { id: 4, title: "Bab 4: Sosial & Kesejahteraan", icon: <Heart size={16} />, desc: "Pendidikan, Kesehatan, Agama & Air" },
    { id: 5, title: "Bab 5: Pertanian", icon: <Sprout size={16} />, desc: "Panen Sayuran, Buah & Biofarmaka" },
    { id: 6, title: "Bab 6: Transportasi & Sinyal", icon: <PhoneCall size={16} />, desc: "Jalan, Menara Seluler & Sinyal 4G" },
    { id: 7, title: "Bab 7: Perbankan & Koperasi", icon: <Store size={16} />, desc: "Bank Umum, BPR & Koperasi" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Top Banner Info */}
      <div className="bg-card border border-border rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-primary/10 text-primary uppercase tracking-wide">Data Resmi BPS 2024</span>
            <h2 className="text-lg font-bold text-foreground">Kecamatan Labuhan Haji Dalam Angka 2024</h2>
          </div>
          <p className="text-xs text-muted-foreground mt-1">Rekapitulasi Data Statistik Lengkap Bab 1 s/d Bab 7 Kabupaten Lombok Timur</p>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium">
          <div className="bg-secondary px-3 py-2 rounded-lg border border-border">
            <span className="text-muted-foreground block text-[10px]">Total Desa/Kel.</span>
            <span className="font-bold text-foreground">12 Wilayah</span>
          </div>
          <div className="bg-secondary px-3 py-2 rounded-lg border border-border">
            <span className="text-muted-foreground block text-[10px]">Total Penduduk</span>
            <span className="font-bold text-foreground">69.587 Jiwa</span>
          </div>
        </div>
      </div>

      {/* Bab Navigation Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {babs.map((b) => (
          <button
            key={b.id}
            onClick={() => setActiveBab(b.id)}
            className={"p-3 rounded-xl border text-left transition-all flex flex-col justify-between space-y-2 " + (activeBab === b.id ? "bg-black text-white border-black shadow-md" : "bg-card border-border hover:bg-secondary/60 text-foreground")}
          >
            <div className={"w-7 h-7 rounded-lg flex items-center justify-center " + (activeBab === b.id ? "bg-white/20 text-white" : "bg-primary/10 text-primary")}>
              {b.icon}
            </div>
            <div>
              <p className="text-xs font-bold leading-tight">{b.title}</p>
              <p className={"text-[10px] mt-0.5 line-clamp-1 " + (activeBab === b.id ? "text-gray-300" : "text-muted-foreground")}>{b.desc}</p>
            </div>
          </button>
        ))}
      </div>

      {/* ────────────────── BAB 1: GEOGRAFI & IKLIM ────────────────── */}
      {activeBab === 1 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Tabel 1.1.1 */}
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="p-4 border-b border-border bg-secondary/30">
                <h3 className="text-sm font-semibold text-foreground">Tabel 1.1.1 — Luas Daerah Menurut Desa/Kelurahan (2024)</h3>
                <p className="text-[11px] text-muted-foreground">Halaman PDF 31</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-secondary/50 border-b border-border">
                    <tr>
                      <th className="px-3 py-2 text-left font-semibold text-muted-foreground w-8">No</th>
                      <th className="px-3 py-2 text-left font-semibold text-muted-foreground">Desa/Kelurahan</th>
                      <th className="px-3 py-2 text-right font-semibold text-muted-foreground">Luas (km²)</th>
                      <th className="px-3 py-2 text-right font-semibold text-muted-foreground">% Wilayah</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {geografiData.map((r, i) => (
                      <tr key={r.id} className="hover:bg-secondary/30">
                        <td className="px-3 py-2 font-sans text-muted-foreground">{i + 1}</td>
                        <td className="px-3 py-2 font-medium">{r.name}</td>
                        <td className="px-3 py-2 text-right font-sans">{r.area.toFixed(2)}</td>
                        <td className="px-3 py-2 text-right font-sans">{r.pct.toFixed(2)}%</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-secondary/70 font-semibold border-t border-border">
                    <tr>
                      <td colSpan={2} className="px-3 py-2">Kecamatan Labuhan Haji</td>
                      <td className="px-3 py-2 text-right font-sans">49,57 km²</td>
                      <td className="px-3 py-2 text-right font-sans">100%</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Tabel 1.1.2 */}
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="p-4 border-b border-border bg-secondary/30">
                <h3 className="text-sm font-semibold text-foreground">Tabel 1.1.2 — Jarak ke Ibukota Kecamatan & Kabupaten (km)</h3>
                <p className="text-[11px] text-muted-foreground">Halaman PDF 32</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-secondary/50 border-b border-border">
                    <tr>
                      <th className="px-3 py-2 text-left font-semibold text-muted-foreground w-8">No</th>
                      <th className="px-3 py-2 text-left font-semibold text-muted-foreground">Desa/Kelurahan</th>
                      <th className="px-3 py-2 text-right font-semibold text-muted-foreground">Ke Kec (km)</th>
                      <th className="px-3 py-2 text-right font-semibold text-muted-foreground">Ke Kab (km)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {geografiData.map((r, i) => (
                      <tr key={r.id} className="hover:bg-secondary/30">
                        <td className="px-3 py-2 font-sans text-muted-foreground">{i + 1}</td>
                        <td className="px-3 py-2 font-medium">{r.name}</td>
                        <td className="px-3 py-2 text-right font-sans">{r.distKec} km</td>
                        <td className="px-3 py-2 text-right font-sans">{r.distKab} km</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Tabel 1.2.1 Grafik & Tabel Iklim */}
          <div className="bg-card border border-border rounded-xl p-4">
            <h3 className="text-sm font-semibold text-foreground mb-1">Tabel 1.2.1 — Pengamatan Curah Hujan Bulanan (2024)</h3>
            <p className="text-xs text-muted-foreground mb-4">Stasiun Pengamatan Labuhan Haji — Halaman PDF 33</p>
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
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="p-4 border-b border-border bg-secondary/30">
                <h3 className="text-sm font-semibold text-foreground">Tabel 2.1.1 — Jumlah Dusun & RT Menurut Desa (2024)</h3>
                <p className="text-[11px] text-muted-foreground">Halaman PDF 37</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-secondary/50 border-b border-border">
                    <tr>
                      <th className="px-4 py-2.5 text-left font-semibold text-muted-foreground w-12">No</th>
                      <th className="px-4 py-2.5 text-left font-semibold text-muted-foreground">Desa / Kelurahan</th>
                      <th className="px-4 py-2.5 text-right font-semibold text-muted-foreground">Jumlah Dusun</th>
                      <th className="px-4 py-2.5 text-right font-semibold text-muted-foreground">Jumlah RT</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {dusunData.map((r, i) => (
                      <tr key={r.id} className="hover:bg-secondary/30">
                        <td className="px-4 py-2.5 font-sans text-muted-foreground">{i + 1}</td>
                        <td className="px-4 py-2.5 font-medium text-foreground">{r.name}</td>
                        <td className="px-4 py-2.5 text-right font-sans font-semibold text-sky-600">{r.dusun}</td>
                        <td className="px-4 py-2.5 text-right font-sans font-semibold text-purple-600">{r.rt}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-secondary/70 font-semibold border-t border-border">
                    <tr>
                      <td colSpan={2} className="px-4 py-2.5">Kecamatan Labuhan Haji</td>
                      <td className="px-4 py-2.5 text-right font-sans text-sky-600">91 Dusun</td>
                      <td className="px-4 py-2.5 text-right font-sans text-purple-600">285 RT</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Tabel 2.2.1, 2.2.2 & 2.2.3 SDM */}
            <div className="space-y-5">
              <div className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="p-4 border-b border-border bg-secondary/30">
                  <h3 className="text-sm font-semibold text-foreground">Tabel 2.2.1 & 2.2.2 — Profil Kades & Sekdes (2024)</h3>
                  <p className="text-[11px] text-muted-foreground">Halaman PDF 38-39</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead className="bg-secondary/50 border-b border-border">
                      <tr>
                        <th className="px-3 py-2 text-left font-semibold text-muted-foreground">Jabatan</th>
                        <th className="px-3 py-2 text-center font-semibold text-muted-foreground">Total</th>
                        <th className="px-3 py-2 text-center font-semibold text-muted-foreground">Laki-Laki</th>
                        <th className="px-3 py-2 text-center font-semibold text-muted-foreground">Perempuan</th>
                        <th className="px-3 py-2 text-center font-semibold text-muted-foreground">SMA</th>
                        <th className="px-3 py-2 text-center font-semibold text-muted-foreground">S1</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                      {sdmPerangkat.map((r, i) => (
                        <tr key={i} className="hover:bg-secondary/30">
                          <td className="px-3 py-2 font-medium">{r.jab}</td>
                          <td className="px-3 py-2 text-center font-sans font-semibold">{r.total}</td>
                          <td className="px-3 py-2 text-center font-sans text-blue-600">{r.male}</td>
                          <td className="px-3 py-2 text-center font-sans text-rose-500">{r.female}</td>
                          <td className="px-3 py-2 text-center font-sans">{r.sma}</td>
                          <td className="px-3 py-2 text-center font-sans">{r.s1}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="p-4 border-b border-border bg-secondary/30">
                  <h3 className="text-sm font-semibold text-foreground">Tabel 2.2.3 — PNS Kantor Kecamatan (37 Pegawai)</h3>
                  <p className="text-[11px] text-muted-foreground">Halaman PDF 40</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead className="bg-secondary/50 border-b border-border">
                      <tr>
                        <th className="px-3 py-2 text-left font-semibold text-muted-foreground">Pendidikan</th>
                        <th className="px-3 py-2 text-center font-semibold text-muted-foreground">Laki-Laki</th>
                        <th className="px-3 py-2 text-center font-semibold text-muted-foreground">Perempuan</th>
                        <th className="px-3 py-2 text-center font-semibold text-muted-foreground">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                      {pnsData.map((r, i) => (
                        <tr key={i} className="hover:bg-secondary/30">
                          <td className="px-3 py-2 font-medium">{r.edu}</td>
                          <td className="px-3 py-2 text-center font-sans text-blue-600">{r.male}</td>
                          <td className="px-3 py-2 text-center font-sans text-rose-500">{r.female}</td>
                          <td className="px-3 py-2 text-center font-sans font-bold">{r.total}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ────────────────── BAB 3: PENDUDUK ────────────────── */}
      {activeBab === 3 && (
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="p-4 border-b border-border bg-secondary/30">
            <h3 className="text-sm font-semibold text-foreground">Tabel 3.1 & 3.1_lanjutan — Penduduk, Kepadatan & Rasio Jenis Kelamin (2024)</h3>
            <p className="text-[11px] text-muted-foreground">Halaman PDF 43-44</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-secondary/50 border-b border-border">
                <tr>
                  <th className="px-3 py-2 text-left font-semibold text-muted-foreground w-8">No</th>
                  <th className="px-3 py-2 text-left font-semibold text-muted-foreground">Desa/Kelurahan</th>
                  <th className="px-3 py-2 text-right font-semibold text-muted-foreground">Laki-Laki</th>
                  <th className="px-3 py-2 text-right font-semibold text-muted-foreground">Perempuan</th>
                  <th className="px-3 py-2 text-right font-semibold text-muted-foreground">Total Jiwa</th>
                  <th className="px-3 py-2 text-right font-semibold text-muted-foreground">% Total</th>
                  <th className="px-3 py-2 text-right font-semibold text-muted-foreground">Kepadatan/km²</th>
                  <th className="px-3 py-2 text-right font-semibold text-muted-foreground">Sex Ratio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {pendudukData.map((r, i) => (
                  <tr key={r.id} className="hover:bg-secondary/30">
                    <td className="px-3 py-2 font-sans text-muted-foreground">{i + 1}</td>
                    <td className="px-3 py-2 font-semibold text-foreground">{r.name}</td>
                    <td className="px-3 py-2 text-right font-sans">{r.male.toLocaleString()}</td>
                    <td className="px-3 py-2 text-right font-sans">{r.female.toLocaleString()}</td>
                    <td className="px-3 py-2 text-right font-sans font-bold text-primary">{r.total.toLocaleString()}</td>
                    <td className="px-3 py-2 text-right font-sans">{r.pct.toFixed(2)}%</td>
                    <td className="px-3 py-2 text-right font-sans">{r.density.toLocaleString()}</td>
                    <td className="px-3 py-2 text-right font-sans">{r.sexRatio}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-secondary/70 font-semibold border-t border-border">
                <tr>
                  <td colSpan={2} className="px-3 py-2">Kecamatan Labuhan Haji</td>
                  <td className="px-3 py-2 text-right font-sans text-blue-600">34.534</td>
                  <td className="px-3 py-2 text-right font-sans text-rose-500">35.053</td>
                  <td className="px-3 py-2 text-right font-sans font-bold">69.587</td>
                  <td className="px-3 py-2 text-right font-sans">100%</td>
                  <td className="px-3 py-2 text-right font-sans">1.404</td>
                  <td className="px-3 py-2 text-right font-sans">99</td>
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
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="p-4 border-b border-border bg-secondary/30">
                <h3 className="text-sm font-semibold text-foreground">Tabel 4.1.2–4.1.4 — Rekap Pendidikan (2024/2025)</h3>
                <p className="text-[11px] text-muted-foreground">Halaman PDF 48-50</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-secondary/50 border-b border-border">
                    <tr>
                      <th className="px-3 py-2 text-left font-semibold text-muted-foreground">Tingkat</th>
                      <th className="px-3 py-2 text-center font-semibold text-muted-foreground">Jumlah Sekolah</th>
                      <th className="px-3 py-2 text-center font-semibold text-muted-foreground">Jumlah Guru</th>
                      <th className="px-3 py-2 text-center font-semibold text-muted-foreground">Jumlah Murid</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {pendidikanData.map((r, i) => (
                      <tr key={i} className="hover:bg-secondary/30">
                        <td className="px-3 py-2 font-medium">{r.level}</td>
                        <td className="px-3 py-2 text-center font-sans font-semibold text-sky-600">{r.sekolah}</td>
                        <td className="px-3 py-2 text-center font-sans text-purple-600">{r.guru.toLocaleString()}</td>
                        <td className="px-3 py-2 text-center font-sans font-bold text-emerald-600">{r.murid.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Tabel 4.4.1 Peribadatan */}
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="p-4 border-b border-border bg-secondary/30">
                <h3 className="text-sm font-semibold text-foreground">Tabel 4.4.1 — Tempat Peribadatan Menurut Desa (2024)</h3>
                <p className="text-[11px] text-muted-foreground">Halaman PDF 58 (48 Masjid, 139 Musala)</p>
              </div>
              <div className="overflow-x-auto max-h-[260px]">
                <table className="w-full text-xs">
                  <thead className="bg-secondary/50 border-b border-border sticky top-0">
                    <tr>
                      <th className="px-3 py-2 text-left font-semibold text-muted-foreground">Desa/Kelurahan</th>
                      <th className="px-3 py-2 text-right font-semibold text-muted-foreground">Masjid</th>
                      <th className="px-3 py-2 text-right font-semibold text-muted-foreground">Musala</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {ibadahData.map((r, i) => (
                      <tr key={i} className="hover:bg-secondary/30">
                        <td className="px-3 py-2 font-medium">{r.name}</td>
                        <td className="px-3 py-2 text-right font-sans font-semibold text-amber-600">{r.masjid}</td>
                        <td className="px-3 py-2 text-right font-sans font-semibold text-orange-500">{r.musala}</td>
                      </tr>
                    ))}
                  </tbody>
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
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="p-4 border-b border-border bg-secondary/30">
                <h3 className="text-sm font-semibold text-foreground">Tabel 5.1 & 5.2 — Sayuran & Buah Semusim (2024)</h3>
                <p className="text-[11px] text-muted-foreground">Halaman PDF 71-72</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-secondary/50 border-b border-border">
                    <tr>
                      <th className="px-3 py-2 text-left font-semibold text-muted-foreground">Jenis Tanaman</th>
                      <th className="px-3 py-2 text-right font-semibold text-muted-foreground">Luas Panen</th>
                      <th className="px-3 py-2 text-right font-semibold text-muted-foreground">Produksi (Kuintal)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {pertanianSemusim.map((r, i) => (
                      <tr key={i} className="hover:bg-secondary/30">
                        <td className="px-3 py-2 font-semibold text-foreground">{r.crop}</td>
                        <td className="px-3 py-2 text-right font-sans">{r.panen}</td>
                        <td className="px-3 py-2 text-right font-sans font-bold text-emerald-600">{r.prod}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Tabel 5.7 Tahunan */}
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="p-4 border-b border-border bg-secondary/30">
                <h3 className="text-sm font-semibold text-foreground">Tabel 5.7 — Produksi Buah & Sayuran Tahunan (2024)</h3>
                <p className="text-[11px] text-muted-foreground">Halaman PDF 77</p>
              </div>
              <div className="overflow-x-auto max-h-[250px]">
                <table className="w-full text-xs">
                  <thead className="bg-secondary/50 border-b border-border sticky top-0">
                    <tr>
                      <th className="px-3 py-2 text-left font-semibold text-muted-foreground">Jenis Tanaman</th>
                      <th className="px-3 py-2 text-right font-semibold text-muted-foreground">Produksi 2024</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {pertanianTahunan.map((r, i) => (
                      <tr key={i} className="hover:bg-secondary/30">
                        <td className="px-3 py-2 font-semibold text-foreground">{r.crop}</td>
                        <td className="px-3 py-2 text-right font-sans font-bold text-amber-600">{r.prod}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ────────────────── BAB 6: TRANSPORTASI & SINYAL ────────────────── */}
      {activeBab === 6 && (
        <div className="bg-card border border-border rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold text-foreground">Bab 6 — Pariwisata, Transportasi & Komunikasi 2024</h3>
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
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="p-4 border-b border-border bg-secondary/30">
            <h3 className="text-sm font-semibold text-foreground">Tabel 7.1–7.3 — Lembaga Keuangan & Koperasi Menurut Desa (2024)</h3>
            <p className="text-[11px] text-muted-foreground">Halaman PDF 89-91</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-secondary/50 border-b border-border">
                <tr>
                  <th className="px-3 py-2 text-left font-semibold text-muted-foreground w-8">No</th>
                  <th className="px-3 py-2 text-left font-semibold text-muted-foreground">Desa/Kelurahan</th>
                  <th className="px-3 py-2 text-center font-semibold text-muted-foreground">Bank Umum</th>
                  <th className="px-3 py-2 text-center font-semibold text-muted-foreground">BPR</th>
                  <th className="px-3 py-2 text-center font-semibold text-muted-foreground">Koperasi Simpan Pinjam</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {perbankanData.map((r, i) => (
                  <tr key={r.id} className="hover:bg-secondary/30">
                    <td className="px-3 py-2 font-sans text-muted-foreground">{i + 1}</td>
                    <td className="px-3 py-2 font-semibold text-foreground">{r.name}</td>
                    <td className="px-3 py-2 text-center font-sans font-semibold text-blue-600">{r.bankUmum}</td>
                    <td className="px-3 py-2 text-center font-sans font-semibold text-emerald-600">{r.bpr}</td>
                    <td className="px-3 py-2 text-center font-sans font-semibold text-purple-600">{r.kospin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
