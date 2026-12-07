import type {
  KecamatanRecord,
  NavItem,
  PotensiSektor,
} from "@/src/types/bengkalis";

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Beranda", href: "/" },
  {
    label: "Profil Daerah",
    href: "/#profil",
    children: [
      {
        label: "Sejarah Singkat",
        href: "https://bengkaliskab.go.id/sejarah-kabupaten-bengkalis",
        external: true,
      },
      {
        label: "Arti Lambang",
        href: "https://bengkaliskab.go.id/arti-lambang",
        external: true,
      },
      {
        label: "Visi dan Misi",
        href: "https://bengkaliskab.go.id/visi-dan-misi",
        external: true,
      },
      { label: "Peta Wilayah 3D", href: "/#peta-wilayah" },
    ],
  },
  {
    label: "Pemerintahan",
    href: "/#perangkat-daerah",
    children: [
      {
        label: "Sekretariat Daerah",
        href: "https://bengkaliskab.go.id/unit-kerja/sekretariat-daerah",
        external: true,
      },
      {
        label: "Sekretariat DPRD",
        href: "https://bengkaliskab.go.id/unit-kerja/sekretariat-dprd",
        external: true,
      },
      {
        label: "Inspektorat",
        href: "https://bengkaliskab.go.id/unit-kerja/inspektorat",
        external: true,
      },
      { label: "Badan, Dinas & RSUD", href: "/#perangkat-daerah" },
      { label: "Kecamatan & Desa", href: "/kecamatan" },
    ],
  },
  { label: "Layanan Publik", href: "/layanan" },
  {
    label: "Informasi Publik",
    href: "/#papan-informasi",
    children: [
      { label: "Berita Daerah", href: "/#papan-informasi" },
      {
        label: "PPID Utama",
        href: "https://ppid.bengkaliskab.go.id",
        external: true,
      },
      {
        label: "JDIH Hukum",
        href: "https://jdih.bengkaliskab.go.id/",
        external: true,
      },
      {
        label: "Peraturan Daerah",
        href: "https://bengkaliskab.go.id/download/category/peraturan-daerah",
        external: true,
      },
      {
        label: "Peraturan Bupati",
        href: "https://bengkaliskab.go.id/download/category/peraturan-bupati",
        external: true,
      },
      {
        label: "Unduhan Dokumen",
        href: "https://bengkaliskab.go.id/download",
        external: true,
      },
    ],
  },
  { label: "Peta Wilayah", href: "/peta" },
];

export const KECAMATAN_LIST: readonly KecamatanRecord[] = [
  {
    no: 1,
    slug: "bengkalis",
    nama: "Bengkalis",
    ibuKota: "Bengkalis",
    kelurahan: 3,
    desa: 28,
    alamat: "Jl. Panglima Minal, Desa Air Putih, Bengkalis",
    website: "https://camatbengkalis.bengkaliskab.go.id",
  },
  {
    no: 2,
    slug: "bantan",
    nama: "Bantan",
    ibuKota: "Selat Baru",
    kelurahan: 0,
    desa: 23,
    alamat: "Jl. Soekarno - Hatta Desa Selatbaru, Kec. Bantan 28711",
    website: "https://camatbantan.bengkaliskab.go.id",
  },
  {
    no: 3,
    slug: "bukit-batu",
    nama: "Bukit Batu",
    ibuKota: "Sungai Pakning",
    kelurahan: 1,
    desa: 9,
    alamat: "Jl. Jend. Sudirman, Sungai Selari, Kec. Bukit Batu",
    telepon: "0766 391925",
    website: "https://camatbukitbatu.bengkaliskab.go.id",
  },
  {
    no: 4,
    slug: "mandau",
    nama: "Mandau",
    ibuKota: "Duri",
    kelurahan: 9,
    desa: 2,
    alamat: "Jl. Jend. Sudirman No. 56, Kota Duri, Kec. Mandau",
    telepon: "(0765) 91344",
    website: "https://camatmandau.bengkaliskab.go.id",
  },
  {
    no: 5,
    slug: "rupat",
    nama: "Rupat",
    ibuKota: "Batu Panjang",
    kelurahan: 4,
    desa: 12,
    alamat: "Jl. Pelajar, Batu Panjang, Kec. Rupat",
    website: "https://camatrupat.bengkaliskab.go.id",
  },
  {
    no: 6,
    slug: "rupat-utara",
    nama: "Rupat Utara",
    ibuKota: "Tanjung Medang",
    kelurahan: 0,
    desa: 8,
    alamat: "Tanjung Medang, Kec. Rupat Utara",
    telepon: "0765-707147",
    website: "https://camatrupatutara.bengkaliskab.go.id",
  },
  {
    no: 7,
    slug: "siak-kecil",
    nama: "Siak Kecil",
    ibuKota: "Lubuk Muda",
    kelurahan: 0,
    desa: 17,
    alamat: "Jl. Ismail Yusuf, Desa Lubuk Muda, Kec. Siak Kecil",
    telepon: "08117501770",
    website: "https://camatsiakkecil.bengkaliskab.go.id",
  },
  {
    no: 8,
    slug: "pinggir",
    nama: "Pinggir",
    ibuKota: "Pinggir",
    kelurahan: 2,
    desa: 8,
    alamat: "Jl. Bathin Muajolelo, Kec. Pinggir",
    telepon: "0765-707147 / 0765-561050",
    website: "https://camatpinggir.bengkaliskab.go.id",
  },
  {
    no: 9,
    slug: "bandar-laksamana",
    nama: "Bandar Laksamana",
    ibuKota: "Tenggayun",
    kelurahan: 0,
    desa: 7,
    alamat: "Jl. Jend. Sudirman RT 11 RW 06, Desa Tenggayun",
    website: "https://camatbandarlaksamana.bengkaliskab.go.id",
  },
  {
    no: 10,
    slug: "talang-muandau",
    nama: "Talang Muandau",
    ibuKota: "Beringin",
    kelurahan: 0,
    desa: 9,
    alamat: "Beringin, Kec. Talang Muandau 28784",
    website: "https://camattalangmuandau.bengkaliskab.go.id",
  },
  {
    no: 11,
    slug: "bathin-solapan",
    nama: "Bathin Solapan",
    ibuKota: "Sebangar",
    kelurahan: 0,
    desa: 13,
    alamat: "Sebangar, Kec. Bathin Solapan 28983",
  },
];

export const POTENSI_SEKTOR: readonly PotensiSektor[] = [
  {
    id: "maritim",
    judul: "Koridor Maritim Selat Malaka",
    lokasi: "Bengkalis, Bantan, Bukit Batu",
    ringkasan:
      "Berada langsung di jalur pelayaran internasional Selat Malaka, mendukung aktivitas pelabuhan, perikanan tangkap, dan perdagangan lintas batas.",
  },
  {
    id: "energi",
    judul: "Industri Energi dan Pengolahan",
    lokasi: "Mandau (Duri), Bukit Batu (Sungai Pakning), Bathin Solapan",
    ringkasan:
      "Pusat operasi migas daratan dan fasilitas kilang serta logistik energi yang menopang perekonomian Provinsi Riau.",
  },
  {
    id: "perkebunan",
    judul: "Perkebunan dan Pertanian Pesisir",
    lokasi: "Siak Kecil, Pinggir, Talang Muandau, Bandar Laksamana",
    ringkasan:
      "Hamparan perkebunan kelapa sawit, karet, serta komoditas pangan lahan gambut yang dikelola di wilayah daratan.",
  },
  {
    id: "wisata",
    judul: "Wisata Bahari dan Budaya Melayu",
    lokasi: "Rupat, Rupat Utara, Bengkalis",
    ringkasan:
      "Pesisir berpasir putih di Pulau Rupat Utara, tradisi maritim Melayu Riau, serta kawasan konservasi pesisir.",
  },
];
