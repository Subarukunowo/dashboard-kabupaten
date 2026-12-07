import { describe, expect, it } from "vitest";
import { KECAMATAN_LIST } from "@/src/data/bengkalis";
import { LAYANAN_LIST } from "@/src/data/layanan";
import { PERANGKAT_DAERAH_LIST } from "@/src/data/portalContent";
import {
  computeTotals,
  filterKecamatan,
  filterLayananByKategori,
  filterPerangkatDaerah,
  formatCount,
  getKecamatanBySlug,
  isAllowedPortalHref,
  isSafeExternalWebUrl,
  isSafeInternalHref,
  normalizeSearchQuery,
} from "@/src/lib/kecamatan";

describe("kecamatan and portal utilities", () => {
  it("normalizes and caps search query length", () => {
    expect(normalizeSearchQuery("  Duri  ")).toBe("duri");
    expect(normalizeSearchQuery("a".repeat(100)).length).toBe(64);
  });

  it("filters kecamatan by nama or ibuKota", () => {
    expect(filterKecamatan(KECAMATAN_LIST, "")).toHaveLength(11);
    const duri = filterKecamatan(KECAMATAN_LIST, "Duri");
    expect(duri).toHaveLength(1);
    expect(duri[0]?.nama).toBe("Mandau");

    const rupat = filterKecamatan(KECAMATAN_LIST, "rupat");
    expect(rupat).toHaveLength(2);
  });

  it("computes accurate totals for all 11 kecamatan", () => {
    const totals = computeTotals(KECAMATAN_LIST);
    expect(totals).toEqual({
      kecamatan: 11,
      kelurahan: 19,
      desa: 136,
    });
  });

  it("formats zero counts as hyphen", () => {
    expect(formatCount(0)).toBe("-");
    expect(formatCount(12)).toBe("12");
  });

  it("validates internal and official bengkaliskab.go.id hrefs", () => {
    expect(isSafeInternalHref("#kecamatan")).toBe(true);
    expect(isSafeInternalHref("/#peta-wilayah")).toBe(true);
    expect(isSafeInternalHref("/peta")).toBe(true);
    expect(isSafeInternalHref("javascript:alert(1)")).toBe(false);
    expect(isSafeInternalHref("//evil.example/path")).toBe(false);

    expect(isAllowedPortalHref("/layanan")).toBe(true);
    expect(
      isAllowedPortalHref("https://bengkaliskab.go.id/layanan/epinter")
    ).toBe(true);
    expect(isAllowedPortalHref("https://ppid.bengkaliskab.go.id")).toBe(true);
    expect(isAllowedPortalHref("https://evil-bengkaliskab.go.id.com")).toBe(
      false
    );
    expect(isAllowedPortalHref("javascript:alert(1)")).toBe(false);
    expect(isSafeExternalWebUrl("https://kelapapatidesa.id")).toBe(true);
    expect(isSafeExternalWebUrl("javascript:alert(1)")).toBe(false);
  });

  it("resolves kecamatan detail and village counts accurately", () => {
    for (const kec of KECAMATAN_LIST) {
      const detail = getKecamatanBySlug(kec.slug);
      expect(detail).not.toBeNull();
      expect(detail?.daftarKelurahan).toHaveLength(kec.kelurahan);
      expect(detail?.daftarDesa).toHaveLength(kec.desa);
    }
    expect(getKecamatanBySlug("tidak-ada")).toBeNull();
  });

  it("filters government services and perangkat daerah by category", () => {
    expect(filterLayananByKategori(LAYANAN_LIST, "masyarakat")).toHaveLength(6);
    expect(filterLayananByKategori(LAYANAN_LIST, "pemerintah")).toHaveLength(6);
    expect(filterLayananByKategori(LAYANAN_LIST, "informasi")).toHaveLength(4);

    expect(filterPerangkatDaerah(PERANGKAT_DAERAH_LIST, "semua")).toHaveLength(
      PERANGKAT_DAERAH_LIST.length
    );
    expect(filterPerangkatDaerah(PERANGKAT_DAERAH_LIST, "rsud")).toHaveLength(2);
    expect(
      filterPerangkatDaerah(PERANGKAT_DAERAH_LIST, "dinas", "Kartini")
    ).toHaveLength(1);
  });
});
