-- ====================================================================
-- TABEL TAMBAHAN: SEMUA DATA HARDCODE → SUPABASE
-- Jalankan di SQL Editor Supabase
-- ====================================================================

-- ─── 1. TREN PENDUDUK (App.tsx: populationTrend) ─────────────────────────────
CREATE TABLE IF NOT EXISTS public.tren_penduduk (
  id SERIAL PRIMARY KEY,
  year TEXT NOT NULL,
  penduduk INTEGER NOT NULL,
  laju NUMERIC NOT NULL
);
ALTER TABLE public.tren_penduduk ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON public.tren_penduduk;
CREATE POLICY "Allow public read access" ON public.tren_penduduk FOR SELECT USING (true);

TRUNCATE TABLE public.tren_penduduk RESTART IDENTITY;
INSERT INTO public.tren_penduduk (year, penduduk, laju) VALUES
('2019', 1183400, 1.8),
('2020', 1201700, 1.5),
('2021', 1224300, 1.9),
('2022', 1248600, 2.0),
('2023', 1270940, 1.8),
('2024', 1293040, 1.7);

-- ─── 2. KELOMPOK UMUR (App.tsx: ageGroups) ───────────────────────────────────
CREATE TABLE IF NOT EXISTS public.kelompok_umur (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  value INTEGER NOT NULL,
  color TEXT NOT NULL
);
ALTER TABLE public.kelompok_umur ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON public.kelompok_umur;
CREATE POLICY "Allow public read access" ON public.kelompok_umur FOR SELECT USING (true);

TRUNCATE TABLE public.kelompok_umur RESTART IDENTITY;
INSERT INTO public.kelompok_umur (name, value, color) VALUES
('0–14 Tahun', 312400, '#3b82f6'),
('15–64 Tahun', 852800, '#10b981'),
('65+ Tahun', 127840, '#f59e0b');

-- ─── 3. DATA BULANAN KELAHIRAN/KEMATIAN (App.tsx: monthlyData) ───────────────
CREATE TABLE IF NOT EXISTS public.data_bulanan (
  id SERIAL PRIMARY KEY,
  month TEXT NOT NULL,
  kelahiran INTEGER NOT NULL,
  kematian INTEGER NOT NULL
);
ALTER TABLE public.data_bulanan ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON public.data_bulanan;
CREATE POLICY "Allow public read access" ON public.data_bulanan FOR SELECT USING (true);

TRUNCATE TABLE public.data_bulanan RESTART IDENTITY;
INSERT INTO public.data_bulanan (month, kelahiran, kematian) VALUES
('Jan', 1840, 620),
('Feb', 1720, 590),
('Mar', 1890, 640),
('Apr', 1780, 580),
('Mei', 1950, 610),
('Jun', 1820, 570),
('Jul', 1940, 630),
('Agt', 1870, 590);

-- ─── 4. TREN PDRB 5 TAHUN (App.tsx: pdrbTrend5yr) ───────────────────────────
CREATE TABLE IF NOT EXISTS public.tren_pdrb (
  id SERIAL PRIMARY KEY,
  yr TEXT NOT NULL,
  rata_rata NUMERIC NOT NULL,
  selong NUMERIC NOT NULL,
  masbagik NUMERIC NOT NULL,
  suralaga NUMERIC NOT NULL
);
ALTER TABLE public.tren_pdrb ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON public.tren_pdrb;
CREATE POLICY "Allow public read access" ON public.tren_pdrb FOR SELECT USING (true);

TRUNCATE TABLE public.tren_pdrb RESTART IDENTITY;
INSERT INTO public.tren_pdrb (yr, rata_rata, selong, masbagik, suralaga) VALUES
('2019', 15800, 24200, 18600, 17200),
('2020', 15100, 23100, 17800, 16400),
('2021', 15600, 24000, 18200, 16800),
('2022', 16800, 25900, 19600, 17900),
('2023', 17600, 27200, 20400, 18600),
('2024', 16100, 28500, 21200, 19000);

-- ─── 5. TREN LITERASI (App.tsx: literacyTrend6yr) ────────────────────────────
CREATE TABLE IF NOT EXISTS public.tren_literasi (
  id SERIAL PRIMARY KEY,
  yr TEXT NOT NULL,
  rate NUMERIC NOT NULL
);
ALTER TABLE public.tren_literasi ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON public.tren_literasi;
CREATE POLICY "Allow public read access" ON public.tren_literasi FOR SELECT USING (true);

TRUNCATE TABLE public.tren_literasi RESTART IDENTITY;
INSERT INTO public.tren_literasi (yr, rate) VALUES
('2019', 83.2), ('2020', 83.8), ('2021', 84.2),
('2022', 84.6), ('2023', 85.1), ('2024', 85.6);

-- ─── 6. DATA IKLIM / CURAH HUJAN (labuhan.tsx: iklimData) ────────────────────
CREATE TABLE IF NOT EXISTS public.data_iklim (
  id SERIAL PRIMARY KEY,
  month TEXT NOT NULL,
  rain NUMERIC NOT NULL,
  days INTEGER NOT NULL
);
ALTER TABLE public.data_iklim ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON public.data_iklim;
CREATE POLICY "Allow public read access" ON public.data_iklim FOR SELECT USING (true);

TRUNCATE TABLE public.data_iklim RESTART IDENTITY;
INSERT INTO public.data_iklim (month, rain, days) VALUES
('Januari', 55, 13),
('Februari', 143, 13),
('Maret', 141, 18),
('April', 22, 10),
('Mei', 4, 3),
('Juni', 2, 3),
('Juli', 11, 3),
('Agustus', 28, 1),
('September', 2, 3),
('Oktober', 13, 6),
('November', 107, 8),
('Desember', 451, 26);

-- ─── 7. SDM PERANGKAT DESA (labuhan.tsx: sdmPerangkat) ───────────────────────
CREATE TABLE IF NOT EXISTS public.sdm_perangkat (
  id SERIAL PRIMARY KEY,
  jabatan TEXT NOT NULL,
  total INTEGER NOT NULL,
  male INTEGER NOT NULL,
  female INTEGER NOT NULL,
  sma INTEGER NOT NULL,
  s1 INTEGER NOT NULL,
  s2s3 INTEGER NOT NULL
);
ALTER TABLE public.sdm_perangkat ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON public.sdm_perangkat;
CREATE POLICY "Allow public read access" ON public.sdm_perangkat FOR SELECT USING (true);

TRUNCATE TABLE public.sdm_perangkat RESTART IDENTITY;
INSERT INTO public.sdm_perangkat (jabatan, total, male, female, sma, s1, s2s3) VALUES
('Kepala Desa / Lurah', 11, 11, 0, 4, 6, 1),
('Sekretaris Desa / Lurah', 11, 10, 1, 2, 9, 0);

-- ─── 8. DATA PNS (labuhan.tsx: pnsData) ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.data_pns (
  id SERIAL PRIMARY KEY,
  edu TEXT NOT NULL,
  male INTEGER NOT NULL,
  female INTEGER NOT NULL,
  total INTEGER NOT NULL
);
ALTER TABLE public.data_pns ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON public.data_pns;
CREATE POLICY "Allow public read access" ON public.data_pns FOR SELECT USING (true);

TRUNCATE TABLE public.data_pns RESTART IDENTITY;
INSERT INTO public.data_pns (edu, male, female, total) VALUES
('SMA / Sederajat', 15, 2, 17),
('S1 / Sarjana', 16, 4, 20);

-- ─── 9. DATA PENDIDIKAN (labuhan.tsx: pendidikanData) ────────────────────────
CREATE TABLE IF NOT EXISTS public.data_pendidikan (
  id SERIAL PRIMARY KEY,
  level TEXT NOT NULL,
  sekolah INTEGER NOT NULL,
  guru INTEGER NOT NULL,
  murid INTEGER NOT NULL
);
ALTER TABLE public.data_pendidikan ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON public.data_pendidikan;
CREATE POLICY "Allow public read access" ON public.data_pendidikan FOR SELECT USING (true);

TRUNCATE TABLE public.data_pendidikan RESTART IDENTITY;
INSERT INTO public.data_pendidikan (level, sekolah, guru, murid) VALUES
('TK / Kindergarten', 26, 138, 1421),
('SD / Primary School', 39, 491, 6060),
('SMP / Junior High', 9, 190, 1930),
('SMA / Senior High', 4, 93, 1164),
('SMK / Vocational High', 2, 28, 367);

-- ─── 10. PERTANIAN SEMUSIM (labuhan.tsx: pertanianSemusim) ───────────────────
CREATE TABLE IF NOT EXISTS public.pertanian_semusim (
  id SERIAL PRIMARY KEY,
  crop TEXT NOT NULL,
  panen TEXT NOT NULL,
  prod TEXT NOT NULL
);
ALTER TABLE public.pertanian_semusim ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON public.pertanian_semusim;
CREATE POLICY "Allow public read access" ON public.pertanian_semusim FOR SELECT USING (true);

TRUNCATE TABLE public.pertanian_semusim RESTART IDENTITY;
INSERT INTO public.pertanian_semusim (crop, panen, prod) VALUES
('Cabai Rawit', '821,5 ha', '35.069,00 kw'),
('Bawang Merah', '47 ha', '3.580,00 kw'),
('Terung', '15 ha', '1.798,00 kw'),
('Cabai Besar', '2 ha', '170 kw'),
('Mentimun', '0,5 ha', '8,5 kw');

-- ─── 11. PERTANIAN TAHUNAN (labuhan.tsx: pertanianTahunan) ───────────────────
CREATE TABLE IF NOT EXISTS public.pertanian_tahunan (
  id SERIAL PRIMARY KEY,
  crop TEXT NOT NULL,
  prod TEXT NOT NULL
);
ALTER TABLE public.pertanian_tahunan ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON public.pertanian_tahunan;
CREATE POLICY "Allow public read access" ON public.pertanian_tahunan FOR SELECT USING (true);

TRUNCATE TABLE public.pertanian_tahunan RESTART IDENTITY;
INSERT INTO public.pertanian_tahunan (crop, prod) VALUES
('Mangga', '18.000 kw'),
('Pisang', '17.306 kw'),
('Pepaya', '3.510 kw'),
('Jambu Air', '2.164 kw'),
('Rambutan', '1.063 kw'),
('Jambu Biji', '909 kw'),
('Alpukat', '480,5 kw'),
('Lengkeng', '424 kw'),
('Nangka/Cempedak', '380 kw'),
('Jeruk Siam', '272 kw'),
('Belimbing', '175 kw');

-- ─── 12. INFO KOMUNIKASI (labuhan.tsx: komunikasiInfo) ───────────────────────
CREATE TABLE IF NOT EXISTS public.info_komunikasi (
  id SERIAL PRIMARY KEY,
  label TEXT NOT NULL,
  detail TEXT NOT NULL
);
ALTER TABLE public.info_komunikasi ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON public.info_komunikasi;
CREATE POLICY "Allow public read access" ON public.info_komunikasi FOR SELECT USING (true);

TRUNCATE TABLE public.info_komunikasi RESTART IDENTITY;
INSERT INTO public.info_komunikasi (label, detail) VALUES
('Ketersediaan Sinyal 4G/LTE', 'Tersedia Sangat Kuat di 12 Desa/Kelurahan'),
('Akses Transportasi Darat', 'Seluruh Desa Dapat Dilalui Kendaraan Roda 4 atau Lebih'),
('Jenis Permukaan Jalan Utama', 'Sebagian Besar Aspal / Beton'),
('Layanan Komunikasi', 'Telkomsel, Indosat, XL Axiata Terjangkau Seluruh Wilayah');

-- ====================================================================
-- SELESAI! 12 tabel tambahan telah dibuat dan diisi.
-- ====================================================================
