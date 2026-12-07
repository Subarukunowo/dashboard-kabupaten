export interface WilayahDesaItem {
  nama: string;
  jenis: "kelurahan" | "desa";
  website?: string;
}

export interface KecamatanRecord {
  no: number;
  slug: string;
  nama: string;
  ibuKota: string;
  kelurahan: number;
  desa: number;
  alamat?: string;
  telepon?: string;
  website?: string;
}

export interface KecamatanDetail extends KecamatanRecord {
  daftarKelurahan: readonly string[];
  daftarDesa: readonly string[];
  daftarItem: readonly WilayahDesaItem[];
}

export interface PotensiSektor {
  id: string;
  judul: string;
  lokasi: string;
  ringkasan: string;
}

export type LayananKategori = "masyarakat" | "pemerintah" | "informasi";

export interface LayananItem {
  id: string;
  kategori: LayananKategori;
  nama: string;
  deskripsi: string;
  url: string;
  logoSrc: string;
  telepon?: string;
}

export interface NavChildItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  children?: readonly NavChildItem[];
}

export interface BillboardItem {
  id: string;
  kategori: string;
  judul: string;
  ringkasan: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  ctaLabel: string;
  external?: boolean;
}

export interface BeritaItem {
  id: string;
  judul: string;
  tanggal: string;
  imageSrc: string;
  url: string;
}

export type OpdKategori = "sekretariat" | "badan" | "dinas" | "rsud";

export interface PerangkatDaerahItem {
  id: string;
  nama: string;
  kategori: OpdKategori;
  alamat: string;
  website: string;
  profilUrl: string;
}

export interface WilayahTotals {
  kecamatan: number;
  kelurahan: number;
  desa: number;
}
