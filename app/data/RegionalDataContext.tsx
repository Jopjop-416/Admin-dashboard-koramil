import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { supabase } from "../../lib/supabaseClient";
import { EMPTY_REGIONAL_DATA } from "./defaults";
import { loadRegionalData } from "./loaders";
import type { DesaRow, KecamatanRow, RegionalData, RegionalDataContextValue } from "./types";

const RegionalDataContext = createContext<RegionalDataContextValue | null>(null);

function saveCoord(storageKey: string, id: number, lat: number, lng: number) {
  try {
    const saved = localStorage.getItem(storageKey);
    const parsed = saved ? JSON.parse(saved) : {};
    parsed[id] = { lat, lng };
    localStorage.setItem(storageKey, JSON.stringify(parsed));
  } catch (_e) {}
}

export function RegionalDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<RegionalData>(EMPTY_REGIONAL_DATA);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      try {
        const loaded = await loadRegionalData();
        if (!cancelled) {
          setData(loaded);
          setDataLoaded(true);
        }
      } catch (err: any) {
        console.error("Failed to load data from Supabase:", err);
        if (!cancelled) {
          setLoadError(err?.message ?? "Gagal memuat data. Periksa koneksi internet Anda.");
          setDataLoaded(true);
        }
      }
    }

    loadData();
    return () => {
      cancelled = true;
    };
  }, []);

  const updateKecamatanCoord = useCallback(async (id: number, lat: number, lng: number) => {
    setData((current) => ({
      ...current,
      kecamatan: current.kecamatan.map((row: KecamatanRow) =>
        row.id === id ? { ...row, lat, lng } : row,
      ),
    }));
    saveCoord("kecamatan_coords", id, lat, lng);

    try {
      await supabase.from("kecamatan").update({ lat, lng }).eq("id", id);
    } catch (err) {
      console.warn("Gagal update koordinat kecamatan ke Supabase:", err);
    }
  }, []);

  const updateDesaCoord = useCallback(async (id: number, lat: number, lng: number) => {
    setData((current) => ({
      ...current,
      desaLabuhanHaji: current.desaLabuhanHaji.map((row: DesaRow) =>
        row.id === id ? { ...row, lat, lng } : row,
      ),
    }));
    saveCoord("desa_coords", id, lat, lng);

    try {
      await supabase.from("desa").update({ lat, lng }).eq("id", id);
    } catch (err) {
      console.warn("Gagal update koordinat desa ke Supabase:", err);
    }
  }, []);

  const value = useMemo<RegionalDataContextValue>(
    () => ({
      ...data,
      dataLoaded,
      loadError,
      updateKecamatanCoord,
      updateDesaCoord,
    }),
    [data, dataLoaded, loadError, updateDesaCoord, updateKecamatanCoord],
  );

  return <RegionalDataContext.Provider value={value}>{children}</RegionalDataContext.Provider>;
}

export function useRegionalData() {
  const value = useContext(RegionalDataContext);
  if (!value) {
    throw new Error("useRegionalData must be used inside RegionalDataProvider");
  }
  return value;
}
