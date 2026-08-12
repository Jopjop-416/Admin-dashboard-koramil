import { useCallback, useState } from "react";
import { RegionalDataProvider, useRegionalData } from "./data/RegionalDataContext";
import type { DesaRow, KecamatanRow, Page } from "./data/types";
import { PAGE_META, Sidebar, TopBar } from "./components/layout/AppLayout";
import DistrictModal from "./components/layout/DistrictModal";
import DashboardPage from "./features/dashboard/DashboardPage";
import MapsPage from "./features/maps/MapsPage";
import DataLaporanPage from "./features/reports/DataLaporanPage";
import Populasi from "./menu/populasi";
import Geographic from "./menu/geographic";
import Ekonomi from "./menu/ekonomi";
import Sosial from "./menu/sosial";
import Labuhan from "./menu/labuhan";

function AppShell() {
  const [page, setPage] = useState<Page>("dashboard");
  const [modal, setModal] = useState<KecamatanRow | null>(null);
  const { dataLoaded, loadError } = useRegionalData();

  const handleDistrict = useCallback(
    (k: KecamatanRow | DesaRow) => setModal(k as KecamatanRow),
    [],
  );

  if (!dataLoaded) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  if (loadError) console.warn("[App] Data load warning:", loadError);

  return (
    <div
      className="flex h-screen bg-background text-foreground overflow-hidden"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <Sidebar page={page} onNavigate={setPage} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar {...PAGE_META[page]} />

        <main className="flex-1 overflow-auto min-h-0">
          {page === "dashboard" && <DashboardPage onDistrict={handleDistrict} />}
          {page === "maps" && <MapsPage />}
          {page === "labuhan_haji" && <Labuhan />}
          {page === "laporan" && <DataLaporanPage />}
          {page === "populasi" && <Populasi />}
          {page === "geographic" && <Geographic />}
          {page === "ekonomi" && <Ekonomi />}
          {page === "sosial" && <Sosial />}
        </main>
      </div>

      {modal && <DistrictModal k={modal} onClose={() => setModal(null)} />}
    </div>
  );
}

export default function App() {
  return (
    <RegionalDataProvider>
      <AppShell />
    </RegionalDataProvider>
  );
}
