import { supabase } from "../../lib/supabaseClient";
import { populationColor } from "../lib/format";
import { DEFAULT_DESA, EMPTY_REGIONAL_DATA } from "./defaults";
import type { DesaRow, KecamatanRow, RegionalData } from "./types";

function toCamel(obj: any) {
  if (!obj || typeof obj !== "object") return obj;
  const newObj: any = {};
  for (const key in obj) {
    const camelKey = key.replace(/_([a-z])/g, (g) => g[1].toUpperCase());
    newObj[camelKey] = obj[key];
  }
  return newObj;
}

function readStoredCoords(storageKey: string): Record<string, { lat: number; lng: number }> {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : {};
  } catch (_e) {
    return {};
  }
}

function isLabuhanHajiCoord(lat: number, lng: number) {
  return lat >= -8.73 && lat <= -8.60 && lng >= 116.53 && lng <= 116.62;
}

function mapKecamatanRow(row: any): KecamatanRow {
  const k = toCamel(row);
  return {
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
  };
}

function mapDesaRow(row: any, idx: number): DesaRow {
  const d = toCamel(row);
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
  const known = desaCoordsMap[d.name];
  const genLat = -8.6605 + ((idx % 4) - 1.5) * 0.012;
  const genLng = 116.5806 + (Math.floor(idx / 4) - 1.5) * 0.015;
  const sourceLat = Number(d.lat);
  const sourceLng = Number(d.lng);
  const hasValidSourceCoord =
    Number.isFinite(sourceLat) &&
    Number.isFinite(sourceLng) &&
    isLabuhanHajiCoord(sourceLat, sourceLng);
  const fallbackCoord = known ?? { lat: genLat, lng: genLng };

  return {
    ...d,
    lat: hasValidSourceCoord ? sourceLat : fallbackCoord.lat,
    lng: hasValidSourceCoord ? sourceLng : fallbackCoord.lng,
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
}

export async function loadRegionalData(): Promise<RegionalData> {
  const [
    kecResult,
    desaResult,
    trenPendudukResult,
    ageResult,
    bulananResult,
    pdrbResult,
    litResult,
  ] = await Promise.all([
    supabase.from("kecamatan").select("*"),
    supabase.from("desa").select("*"),
    supabase.from("tren_penduduk").select("*").order("id"),
    supabase.from("kelompok_umur").select("*").order("id"),
    supabase.from("data_bulanan").select("*").order("id"),
    supabase.from("tren_pdrb").select("*").order("id"),
    supabase.from("tren_literasi").select("*").order("id"),
  ]);

  if (kecResult.error) throw kecResult.error;
  if (desaResult.error) throw desaResult.error;

  const kecCoords = readStoredCoords("kecamatan_coords");
  const desaCoords = readStoredCoords("desa_coords");

  const kecamatan = (kecResult.data && kecResult.data.length > 0 ? kecResult.data : [])
    .map(mapKecamatanRow)
    .map((row) => (kecCoords[row.id] ? { ...row, ...kecCoords[row.id] } : row));

  const desaRows = desaResult.data && desaResult.data.length > 0
    ? desaResult.data.map(mapDesaRow)
    : DEFAULT_DESA;

  const desaLabuhanHaji = desaRows.map((row) => {
    const stored = desaCoords[row.id];
    return stored && isLabuhanHajiCoord(Number(stored.lat), Number(stored.lng))
      ? { ...row, ...stored }
      : row;
  });

  return {
    ...EMPTY_REGIONAL_DATA,
    kecamatan,
    desaLabuhanHaji,
    populationTrend: (trenPendudukResult.data ?? []).map((r: any) => ({
      year: r.year,
      penduduk: Number(r.penduduk),
      laju: Number(r.laju),
    })),
    ageGroups: (ageResult.data ?? []).map((r: any) => ({
      name: r.name,
      value: Number(r.value),
      color: r.color,
    })),
    monthlyData: (bulananResult.data ?? []).map((r: any) => ({
      month: r.month,
      kelahiran: Number(r.kelahiran),
      kematian: Number(r.kematian),
    })),
    pdrbTrend5yr: (pdrbResult.data ?? []).map((r: any) => ({
      yr: r.yr,
      RataRata: Number(r.rata_rata),
      Selong: Number(r.selong),
      Masbagik: Number(r.masbagik),
      Suralaga: Number(r.suralaga),
    })),
    literacyTrend6yr: (litResult.data ?? []).map((r: any) => ({
      yr: r.yr,
      rate: Number(r.rate),
    })),
  };
}
