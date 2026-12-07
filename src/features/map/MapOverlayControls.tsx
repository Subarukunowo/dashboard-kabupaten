"use client";

import Image from "next/image";
import { useState } from "react";
import trafficData from "@/src/data/map-traffic-and-pois.json";
import { isSafeExternalWebUrl } from "@/src/lib/kecamatan";
import type { KecamatanRecord } from "@/src/types/bengkalis";

export interface SelectedDesaInfo {
  name: string;
  kind: string;
  kecamatanSlug: string;
  website?: string;
}

interface MapOverlayControlsProps {
  isTilt: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  onToggleTilt: () => void;
  activeKec: KecamatanRecord | null;
  selectedDesa: SelectedDesaInfo | null;
}

export function MapOverlayControls({
  isTilt,
  onZoomIn,
  onZoomOut,
  onReset,
  onToggleTilt,
  activeKec,
  selectedDesa,
}: MapOverlayControlsProps) {
  const [showRoutes, setShowRoutes] = useState(false);

  return (
    <>
      <div className="absolute top-3 left-3 flex flex-col overflow-hidden rounded-md border border-slate-200 bg-white shadow-md">
        <button
          type="button"
          onClick={onZoomIn}
          aria-label="Perbesar peta"
          className="flex h-8 w-8 items-center justify-center border-b border-slate-200 text-base font-bold text-slate-700 hover:bg-slate-100"
        >
          +
        </button>
        <button
          type="button"
          onClick={onZoomOut}
          aria-label="Perkecil peta"
          className="flex h-8 w-8 items-center justify-center border-b border-slate-200 text-base font-bold text-slate-700 hover:bg-slate-100"
        >
          -
        </button>
        <button
          type="button"
          onClick={onReset}
          title="Reset ke Semua Kecamatan"
          className="flex h-8 w-8 items-center justify-center p-1 hover:bg-slate-100"
        >
          <Image
            src="/images/lambang-bengkalis.png"
            alt="Reset Peta"
            width={20}
            height={24}
            className="h-5 w-auto object-contain"
          />
        </button>
      </div>

      <div className="absolute top-3 right-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setShowRoutes((prev) => !prev)}
          className={`rounded-md border px-3 py-1.5 text-xs font-semibold shadow-md transition-colors ${
            showRoutes
              ? "border-blue-600 bg-blue-600 text-white"
              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          Jadwal Rute Kapal
        </button>
        <button
          type="button"
          onClick={onToggleTilt}
          className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-md hover:bg-slate-50"
        >
          {isTilt ? "Tampilan Top-Down" : "Tampilan 3D"}
        </button>
      </div>

      {showRoutes && (
        <div className="absolute top-12 right-3 z-20 max-h-72 w-80 overflow-y-auto rounded-md border border-slate-200 bg-white/95 p-3 text-xs text-slate-800 shadow-lg backdrop-blur-sm">
          <p className="font-bold text-slate-900">
            Rute Pelayaran &amp; Roro Bengkalis
          </p>
          <ul className="mt-2 space-y-2">
            {trafficData.shipRoutes.map((route) => (
              <li
                key={route.name}
                className="border-b border-slate-100 pb-1.5 last:border-b-0"
              >
                <p className="font-semibold text-blue-700">{route.name}</p>
                <p className="text-[11px] text-slate-600">{route.schedule}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {(activeKec || selectedDesa) && (
        <div className="absolute bottom-3 left-3 rounded-md border border-slate-200 bg-white/95 px-3.5 py-2 text-xs text-slate-800 shadow-md backdrop-blur-sm">
          {selectedDesa ? (
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-semibold text-blue-700">
                {selectedDesa.kind === "kelurahan" ? "Kelurahan" : "Desa"}{" "}
                {selectedDesa.name}
                {activeKec ? ` (Kec. ${activeKec.nama})` : ""}
              </p>
              {selectedDesa.website &&
                isSafeExternalWebUrl(selectedDesa.website) && (
                  <a
                    href={selectedDesa.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded bg-blue-600 px-2 py-0.5 text-[11px] font-semibold text-white hover:bg-blue-700"
                  >
                    Website Desa
                  </a>
                )}
            </div>
          ) : (
            activeKec && (
              <div className="space-y-0.5">
                <p className="font-semibold">
                  Kecamatan {activeKec.nama} | Ibu Kota: {activeKec.ibuKota} (
                  {activeKec.kelurahan} Kel, {activeKec.desa} Desa)
                </p>
                {(activeKec.telepon || activeKec.website) && (
                  <p className="text-[11px] text-slate-600">
                    {activeKec.telepon ? `Telp: ${activeKec.telepon}` : ""}
                    {activeKec.telepon && activeKec.website ? " | " : ""}
                    {activeKec.website ? activeKec.website : ""}
                  </p>
                )}
              </div>
            )
          )}
        </div>
      )}
    </>
  );
}
