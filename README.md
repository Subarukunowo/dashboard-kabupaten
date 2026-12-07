# Portal Unofficial Pemerintah Kabupaten Bengkalis

Portal informasi dan layanan publik Pemerintah Kabupaten Bengkalis berbasis **Next.js App Router** dengan peta wilayah interaktif berbasis **MapLibre GL**.

*(Untuk versi peta 3D standalone berbasis Three.js tersedia di repositori terpisah: [Bengkalis-Map-3D](https://github.com/Subarukunowo/Bengkalis-Map-3D)).*

## Preview

![Portal dan Peta Wilayah Kabupaten Bengkalis](public/screenshots/portal-overview.jpg)

![Peta Detail Wilayah Berbasis MapLibre GL](public/screenshots/maplibre-overview.jpg)

## Fitur Utama

- **Portal Informasi & Layanan Publik**: Beranda (`/`) dengan pencarian cepat, berita daerah, layanan unggulan, direktori OPD, dan akses ke `/layanan`.
- **Direktori 11 Kecamatan & 155 Desa/Kelurahan**: Halaman daftar (`/kecamatan`) dan profil detail (`/kecamatan/[slug]`) lengkap dengan situs resmi desa.
- **Peta Wilayah Interaktif MapLibre GL (`/peta`)**: Peta wilayah Kabupaten Bengkalis menggunakan MapLibre GL dengan batas 11 kecamatan, 155 desa, zoom hingga level jalan, serta kontrol 2D/3D.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.
