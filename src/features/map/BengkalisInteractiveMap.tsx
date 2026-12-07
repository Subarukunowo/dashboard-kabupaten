"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef, useState } from "react";
import { KECAMATAN_LIST } from "@/src/data/bengkalis";
import detailedData from "@/src/data/bengkalis-detailed.json";
import { filterKecamatan } from "@/src/lib/kecamatan";
import { xyToLngLat } from "@/src/features/map/mapGeoJson";
import {
  DEFAULT_LIBRE_CENTER,
  DEFAULT_LIBRE_ZOOM,
  LibreMapEngine,
} from "@/src/features/map/LibreMapEngine";
import { MapSidebar } from "@/src/features/map/MapSidebar";
import {
  MapOverlayControls,
  type SelectedDesaInfo,
} from "@/src/features/map/MapOverlayControls";

interface BengkalisInteractiveMapProps {
  embedded?: boolean;
}

export default function BengkalisInteractiveMap({
  embedded = false,
}: BengkalisInteractiveMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const libreRef = useRef<LibreMapEngine | null>(null);

  const [search, setSearch] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [selectedDesa, setSelectedDesa] = useState<SelectedDesaInfo | null>(null);
  const [isTilt, setIsTilt] = useState(false);

  const filteredKecamatan = filterKecamatan(KECAMATAN_LIST, search);
  const activeKec = KECAMATAN_LIST.find((k) => k.slug === selectedSlug) ?? null;

  const getLibreZoom = (span?: number): number =>
    Math.max(9.8, Math.min(12.2, 11.4 - Math.log2(Math.max(1.2, span ?? 2.4))));

  const resetAllView = () => {
    setSelectedSlug(null);
    setSelectedDesa(null);
    libreRef.current?.flyTo(DEFAULT_LIBRE_CENTER, DEFAULT_LIBRE_ZOOM, isTilt ? 50 : 0);
  };

  const handleSelectKecamatan = (slug: string) => {
    setSelectedSlug(slug);
    setSelectedDesa(null);
    const kData = detailedData.kecamatans.find((k) => k.slug === slug);
    if (kData) {
      libreRef.current?.flyTo(xyToLngLat(kData.center), getLibreZoom(kData.span), isTilt ? 50 : 0);
    }
  };

  const toggleTilt = () => {
    const next = !isTilt;
    setIsTilt(next);
    libreRef.current?.setPitch(next ? 50 : 0);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const libre = new LibreMapEngine(container, {
      onSelectKecamatan: handleSelectKecamatan,
      onSelectDesa: (info) => setSelectedDesa(info),
    });
    libreRef.current = libre;

    return () => {
      libre.destroy();
      libreRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    libreRef.current?.setSelection(selectedSlug, selectedDesa?.name ?? null);
  }, [selectedSlug, selectedDesa]);

  const outerHeight = embedded ? "h-[580px] sm:h-[640px]" : "h-screen";

  return (
    <div
      className={`flex w-full flex-col overflow-hidden rounded-lg border border-[var(--color-border)] bg-white shadow-sm lg:flex-row ${outerHeight}`}
    >
      <MapSidebar
        search={search}
        onSearchChange={setSearch}
        selectedSlug={selectedSlug}
        onResetAll={resetAllView}
        onSelectKecamatan={handleSelectKecamatan}
        kecamatanList={filteredKecamatan}
      />

      <div className="relative flex-1 bg-[#63a6d0]">
        <div ref={containerRef} className="h-full w-full" />
        <MapOverlayControls
          isTilt={isTilt}
          onZoomIn={() => libreRef.current?.zoomIn()}
          onZoomOut={() => libreRef.current?.zoomOut()}
          onReset={resetAllView}
          onToggleTilt={toggleTilt}
          activeKec={activeKec}
          selectedDesa={selectedDesa}
        />
      </div>
    </div>
  );
}
