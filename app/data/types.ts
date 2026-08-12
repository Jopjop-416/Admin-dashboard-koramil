import type React from "react";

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
};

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

export type PopulationTrendRow = {
  year: string;
  penduduk: number;
  laju: number;
};

export type AgeGroupRow = {
  name: string;
  value: number;
  color: string;
};

export type MonthlyDataRow = {
  month: string;
  kelahiran: number;
  kematian: number;
};

export type PdrbTrendRow = Record<string, number | string>;

export type LiteracyTrendRow = {
  yr: string;
  rate: number;
};

export type RegionalData = {
  kecamatan: KecamatanRow[];
  desaLabuhanHaji: DesaRow[];
  populationTrend: PopulationTrendRow[];
  ageGroups: AgeGroupRow[];
  monthlyData: MonthlyDataRow[];
  pdrbTrend5yr: PdrbTrendRow[];
  literacyTrend6yr: LiteracyTrendRow[];
};

export type RegionalDataContextValue = RegionalData & {
  dataLoaded: boolean;
  loadError: string | null;
  updateKecamatanCoord: (id: number, lat: number, lng: number) => Promise<void>;
  updateDesaCoord: (id: number, lat: number, lng: number) => Promise<void>;
};

export type Page =
  | "dashboard"
  | "maps"
  | "labuhan_haji"
  | "laporan"
  | "populasi"
  | "geographic"
  | "ekonomi"
  | "sosial";

export type Category = "penduduk" | "geografis" | "ekonomi" | "sosial";

export type BasicColumn<Row> = {
  key: string;
  label: string;
  fmt: (row: Row) => React.ReactNode;
};
