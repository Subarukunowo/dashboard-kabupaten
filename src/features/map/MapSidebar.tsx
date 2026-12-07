"use client";

import type { KecamatanRecord } from "@/src/types/bengkalis";
import { SearchIcon } from "@/src/components/Icons";

interface MapSidebarProps {
  search: string;
  onSearchChange: (value: string) => void;
  selectedSlug: string | null;
  onResetAll: () => void;
  onSelectKecamatan: (slug: string) => void;
  kecamatanList: readonly KecamatanRecord[];
}

export function MapSidebar({
  search,
  onSearchChange,
  selectedSlug,
  onResetAll,
  onSelectKecamatan,
  kecamatanList,
}: MapSidebarProps) {
  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-slate-200 bg-white p-3 lg:w-64 lg:border-r lg:border-b-0">
      <div className="relative">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari kecamatan..."
          aria-label="Cari kecamatan di peta"
          className="w-full rounded-md border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
        />
      </div>

      <div className="mt-3 flex flex-1 flex-col gap-1.5 overflow-y-auto pr-1">
        <button
          type="button"
          onClick={onResetAll}
          className={`flex items-center justify-between rounded-md px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
            selectedSlug === null
              ? "bg-blue-600 text-white"
              : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          <span>Semua Kecamatan</span>
          <span>&gt;</span>
        </button>

        {kecamatanList.map((item) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => onSelectKecamatan(item.slug)}
            className={`flex items-center justify-between rounded-md px-3 py-2 text-left text-xs font-medium transition-colors ${
              selectedSlug === item.slug
                ? "bg-blue-600 text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <span>{item.nama}</span>
            <span>&gt;</span>
          </button>
        ))}
      </div>
    </aside>
  );
}
