import type {
  BeritaItem,
  BillboardItem,
  OpdKategori,
  PerangkatDaerahItem,
} from "@/src/types/bengkalis";

export const BILLBOARD_ITEMS: readonly BillboardItem[] = [
  {
    id: "skm-billboard",
    kategori: "Survei Pelayanan Publik",
    judul: "Survei Kepuasan Masyarakat (SKM) Online",
    ringkasan:
      "Sampaikan penilaian terhadap kualitas pelayanan perangkat daerah untuk peningkatan mutu layanan publik Kabupaten Bengkalis.",
    imageSrc: "/images/portal/skm-banner.webp",
    imageAlt: "Banner Survei Kepuasan Masyarakat Kabupaten Bengkalis",
    href: "https://bengkaliskab.go.id/layanan/survei-kepuasan-masyarakat",
    ctaLabel: "Isi Survei SKM",
    external: true,
  },
  {
    id: "agenda-poster",
    kategori: "Papan Informasi Daerah",
    judul: "Informasi Layanan dan Agenda Pemerintahan",
    ringkasan:
      "Pengumuman resmi kegiatan pemerintahan, pelayanan masyarakat, serta keterbukaan informasi publik melalui PPID Kabupaten Bengkalis.",
    imageSrc: "/images/portal/agenda-poster.webp",
    imageAlt: "Poster Informasi dan Agenda Pemerintah Kabupaten Bengkalis",
    href: "https://ppid.bengkaliskab.go.id",
    ctaLabel: "Buka Portal PPID",
    external: true,
  },
];

export const BERITA_TERKINI: readonly BeritaItem[] = [
  {
    id: "mtq-bengkalis",
    judul: "10 Kali Beruntun, Kecamatan Bengkalis Kembali Raih Juara Umum MTQ",
    tanggal: "Publikasi Daerah",
    imageSrc: "/images/portal/berita-mtq.webp",
    url: "https://bengkaliskab.go.id/berita/10-kali-beruntun-kecamatan-bengkalis-kembali-raih-juara-umum-mtq",
  },
  {
    id: "wisuda-duri",
    judul: "Bupati Bengkalis Hadiri Wisuda Ke-2 Sarjana STT Nusantara Mandiri Duri",
    tanggal: "Pendidikan & SDM",
    imageSrc: "/images/portal/berita-wisuda.webp",
    url: "https://bengkaliskab.go.id/berita/bupati-bengkalis-hadiri-wisuda-ke-2-sarjana-stt-nusantara-mandiri-duri",
  },
  {
    id: "mtq-bantan",
    judul: "Selaku Tuan Rumah, Kecamatan Bantan Sukses Gelar MTQ Ke-51 Tingkat Kabupaten",
    tanggal: "Pemerintahan Kecamatan",
    imageSrc: "/images/portal/berita-bantan.webp",
    url: "https://bengkaliskab.go.id/berita/selaku-tuan-rumah-kecamatan-bantan-sukses-gelar-mtq-ke-51-tingkat-kabupaten-bengkalis-camat-aulia-fikri-sampaikan-terima-kasih-kepada-semua-pihak",
  },
  {
    id: "ips-bps",
    judul: "Bupati Bengkalis Terima Penghargaan Indeks Pembangunan Statistik Predikat Baik",
    tanggal: "Tata Kelola Data",
    imageSrc: "/images/portal/berita-bps.webp",
    url: "https://bengkaliskab.go.id/berita/bupati-bengkalis-terima-penghargaan-indeks-pembangunan-statistik-predikat-baik-dari-bps-riau",
  },
];

export const OPD_TABS: readonly { id: OpdKategori | "semua"; label: string }[] = [
  { id: "semua", label: "Semua Unit" },
  { id: "sekretariat", label: "Sekretariat & Inspektorat" },
  { id: "badan", label: "Badan Daerah" },
  { id: "dinas", label: "Dinas Daerah" },
  { id: "rsud", label: "RSUD" },
];

export const PERANGKAT_DAERAH_LIST: readonly PerangkatDaerahItem[] = [
  {
    id: "setda",
    nama: "Sekretariat Daerah",
    kategori: "sekretariat",
    alamat: "Jl. Jenderal Ahmad Yani No. 070 Bengkalis 28712",
    website: "https://prokopim.bengkaliskab.go.id",
    profilUrl: "https://bengkaliskab.go.id/unit-kerja/sekretariat-daerah",
  },
  {
    id: "setwan",
    nama: "Sekretariat DPRD",
    kategori: "sekretariat",
    alamat: "Jl. Antara No. 10 Bengkalis 28712",
    website: "https://dprd.bengkaliskab.go.id",
    profilUrl: "https://bengkaliskab.go.id/unit-kerja/sekretariat-dprd",
  },
  {
    id: "inspektorat",
    nama: "Inspektorat Daerah",
    kategori: "sekretariat",
    alamat: "Jl. Antara, Senggoro, Kec. Bengkalis",
    website: "https://inspektorat.bengkaliskab.go.id",
    profilUrl: "https://bengkaliskab.go.id/unit-kerja/inspektorat",
  },
  {
    id: "bappeda",
    nama: "Badan Perencanaan Pembangunan Daerah",
    kategori: "badan",
    alamat: "Jl. Antara No. 451, Kabupaten Bengkalis",
    website: "https://bappeda.bengkaliskab.go.id",
    profilUrl: "https://bengkaliskab.go.id/unit-kerja/badan-perencanaan-pembangunan-daerah",
  },
  {
    id: "bapenda",
    nama: "Badan Pendapatan Daerah",
    kategori: "badan",
    alamat: "Kabupaten Bengkalis, Provinsi Riau",
    website: "https://bapenda.bengkaliskab.go.id",
    profilUrl: "https://bengkaliskab.go.id/unit-kerja/badan-pendapatan-daerah",
  },
  {
    id: "bpkad",
    nama: "Badan Pengelolaan Keuangan dan Aset Daerah",
    kategori: "badan",
    alamat: "Kabupaten Bengkalis, Provinsi Riau",
    website: "https://bpkad.bengkaliskab.go.id",
    profilUrl: "https://bengkaliskab.go.id/unit-kerja/badan-pengelolaan-keuangan-dan-aset-daerah",
  },
  {
    id: "diskominfotik",
    nama: "Dinas Komunikasi, Informatika dan Statistik",
    kategori: "dinas",
    alamat: "Jl. Kartini No. 012 Bengkalis",
    website: "https://diskominfotik.bengkaliskab.go.id",
    profilUrl: "https://bengkaliskab.go.id/unit-kerja/dinas-komunikasi-informatika-dan-statistik",
  },
  {
    id: "dpmptsp",
    nama: "Dinas Penanaman Modal dan PTSP",
    kategori: "dinas",
    alamat: "Jl. Antara, Kec. Bengkalis",
    website: "https://dpmptsp.bengkaliskab.go.id",
    profilUrl: "https://bengkaliskab.go.id/unit-kerja/dinas-penanaman-modal-dan-pelayanan-terpadu-satu-pintu",
  },
  {
    id: "disdukcapil",
    nama: "Dinas Kependudukan dan Pencatatan Sipil",
    kategori: "dinas",
    alamat: "Jl. Pertanian, Senggoro, Bengkalis",
    website: "https://disdukcapil.bengkaliskab.go.id",
    profilUrl: "https://bengkaliskab.go.id/unit-kerja/dinas-kependudukan-dan-pencatatan-sipil",
  },
  {
    id: "dishub",
    nama: "Dinas Perhubungan",
    kategori: "dinas",
    alamat: "Jl. Pramuka, Senggoro, Bengkalis 28711",
    website: "https://dishub.bengkaliskab.go.id",
    profilUrl: "https://bengkaliskab.go.id/unit-kerja/dinas-perhubungan",
  },
  {
    id: "rsud-bengkalis",
    nama: "RSUD Bengkalis",
    kategori: "rsud",
    alamat: "Jl. Kelapapati Tengah No. 90, Kec. Bengkalis",
    website: "https://rsudbengkalis.bengkaliskab.go.id",
    profilUrl: "https://bengkaliskab.go.id/unit-kerja/rsud-bengkalis",
  },
  {
    id: "rsud-mandau",
    nama: "RSUD Kecamatan Mandau",
    kategori: "rsud",
    alamat: "Jl. Stadion No. 10, Duri, Kec. Mandau",
    website: "https://bengkaliskab.go.id/unit-kerja/rsud-mandau",
    profilUrl: "https://bengkaliskab.go.id/unit-kerja/rsud-mandau",
  },
];
