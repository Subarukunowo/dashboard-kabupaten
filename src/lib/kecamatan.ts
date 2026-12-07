import type {
  KecamatanDetail,
  KecamatanRecord,
  LayananItem,
  LayananKategori,
  OpdKategori,
  PerangkatDaerahItem,
  WilayahTotals,
} from "@/src/types/bengkalis";
import { KECAMATAN_LIST } from "@/src/data/bengkalis";
import { KECAMATAN_WILAYAH } from "@/src/data/kecamatanDesa";

export function normalizeSearchQuery(raw: string): string {
  return raw.trim().toLowerCase().slice(0, 64);
}

export function filterKecamatan(
  items: readonly KecamatanRecord[],
  query: string
): KecamatanRecord[] {
  const clean = normalizeSearchQuery(query);
  if (!clean) {
    return [...items];
  }
  return items.filter((item) => {
    const namaMatch = item.nama.toLowerCase().includes(clean);
    const ibuKotaMatch = item.ibuKota.toLowerCase().includes(clean);
    return namaMatch || ibuKotaMatch;
  });
}

export function computeTotals(
  items: readonly KecamatanRecord[]
): WilayahTotals {
  return items.reduce<WilayahTotals>(
    (acc, item) => ({
      kecamatan: acc.kecamatan + 1,
      kelurahan: acc.kelurahan + item.kelurahan,
      desa: acc.desa + item.desa,
    }),
    { kecamatan: 0, kelurahan: 0, desa: 0 }
  );
}

export function formatCount(value: number): string {
  return value > 0 ? String(value) : "-";
}

export function isSafeInternalHref(href: string): boolean {
  const trimmed = href.trim();
  const isHash = trimmed.startsWith("#") && !trimmed.includes(":");
  const isRootHash =
    trimmed.startsWith("/#") && !trimmed.slice(1).includes(":");
  const isRelativePath =
    trimmed.startsWith("/") && !trimmed.startsWith("//") && !trimmed.includes(":");
  return isHash || isRootHash || isRelativePath;
}

export function getKecamatanBySlug(slug: string): KecamatanDetail | null {
  const base = KECAMATAN_LIST.find((item) => item.slug === slug);
  if (!base) {
    return null;
  }
  const wilayah = KECAMATAN_WILAYAH[base.slug] ?? {
    kelurahan: [],
    desa: [],
  };
  return {
    ...base,
    daftarKelurahan: wilayah.kelurahan,
    daftarDesa: wilayah.desa,
    daftarItem: wilayah.items,
  };
}

export function filterLayananByKategori(
  items: readonly LayananItem[],
  kategori: LayananKategori
): LayananItem[] {
  return items.filter((item) => item.kategori === kategori);
}

export function isAllowedPortalHref(href: string): boolean {
  if (isSafeInternalHref(href)) {
    return true;
  }
  try {
    const parsed = new URL(href);
    const validProtocol =
      parsed.protocol === "https:" || parsed.protocol === "http:";
    const host = parsed.hostname.toLowerCase();
    const validHost =
      host === "bengkaliskab.go.id" || host.endsWith(".bengkaliskab.go.id");
    return validProtocol && validHost;
  } catch {
    return false;
  }
}

export function isSafeExternalWebUrl(href: string): boolean {
  try {
    const parsed = new URL(href);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function filterPerangkatDaerah(
  items: readonly PerangkatDaerahItem[],
  kategori: OpdKategori | "semua",
  query = ""
): PerangkatDaerahItem[] {
  const clean = normalizeSearchQuery(query);
  return items.filter((item) => {
    const katOk = kategori === "semua" || item.kategori === kategori;
    const qOk =
      !clean ||
      item.nama.toLowerCase().includes(clean) ||
      item.alamat.toLowerCase().includes(clean);
    return katOk && qOk;
  });
}
