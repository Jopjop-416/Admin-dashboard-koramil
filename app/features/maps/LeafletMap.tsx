import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useRegionalData } from "../../data/RegionalDataContext";
import { escapeHtml, fmt, populationColor } from "../../lib/format";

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
  const {
    kecamatan,
    desaLabuhanHaji,
    updateKecamatanCoord,
    updateDesaCoord,
  } = useRegionalData();
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileGroupRef = useRef<L.LayerGroup | null>(null);
  const markersRef = useRef<Map<number, L.Marker>>(new globalThis.Map());
  const lastViewLevelRef = useRef<"kecamatan" | "desa">(viewLevel);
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

    if (lastViewLevelRef.current !== viewLevel) {
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current.clear();
      lastViewLevelRef.current = viewLevel;
    }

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
      const safeName = escapeHtml(k.name);
      
      const pinColor = isSel ? '#f59e0b' : populationColor(k.population);
      const pinHtml = `<div style="color: ${pinColor}; filter: drop-shadow(0px 2px 5px rgba(0,0,0,0.4)); transform: scale(${isSel ? '1.25' : '1.0'}); transition: transform 0.2s;" aria-label="Marker for ${safeName}">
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
          <strong style="font-size:13px;color:#111">${safeName}</strong>
          <div style="font-size:11px;margin-top:4px;color:#666">
            <div>Penduduk: <strong style="color:#111">${fmt(k.population)}</strong> jiwa</div>
            <div>Luas: ${k.area} km²</div>
            <div>Kepadatan: ${fmt(k.density)}/km²</div>
            <div>Melek huruf: ${k.literacy}%</div>
          </div>
        </div>`,
      );

      marker.bindTooltip(
        `<strong>${safeName}</strong><br/>${fmt(k.population)} jiwa`,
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
      map.flyToBounds(bounds.pad(0.18), { animate: true, duration: 0.75, maxZoom: viewLevel === "desa" ? 14 : undefined });
      if (viewLevel === "desa") {
        map.once("moveend", () => {
          if (map.getZoom() < 12) {
            map.flyTo(bounds.getCenter(), 12, { animate: true, duration: 0.45 });
          }
        });
      }
    }
  }, [filter, selectedId, onSelect, viewLevel, mapStyle, kecamatan, desaLabuhanHaji, updateKecamatanCoord, updateDesaCoord]);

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
