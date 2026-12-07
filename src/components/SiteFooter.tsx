import Image from "next/image";
import Link from "next/link";
import { PopReveal } from "@/src/components/PopReveal";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-ink)] text-slate-200">
      <PopReveal className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <div className="rounded bg-white p-1.5">
              <Image
                src="/images/lambang-bengkalis.png"
                alt="Lambang Kabupaten Bengkalis"
                width={32}
                height={38}
                className="h-9 w-auto object-contain"
              />
            </div>
            <div>
              <p className="text-sm font-bold text-white">
                Pemerintah Kabupaten Bengkalis
              </p>
              <p className="text-xs text-slate-400">
                Dinas Komunikasi, Informatika dan Statistik
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-300">
            Jl. Jenderal Ahmad Yani No. 070 Bengkalis 28712, Provinsi Riau.
            Pusat informasi resmi pemerintahan, pelayanan masyarakat, dan data
            kewilayahan Negeri Junjungan.
          </p>
        </div>

        <div className="md:col-span-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">
            Menu Cepat Portal Resmi
          </h3>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-300">
            <li>
              <a
                href="https://bengkaliskab.go.id/sejarah-kabupaten-bengkalis"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Sejarah Daerah
              </a>
            </li>
            <li>
              <a
                href="https://bengkaliskab.go.id/visi-dan-misi"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Visi dan Misi
              </a>
            </li>
            <li>
              <a
                href="https://ppid.bengkaliskab.go.id"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                PPID Bengkalis
              </a>
            </li>
            <li>
              <a
                href="https://jdih.bengkaliskab.go.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                JDIH Hukum
              </a>
            </li>
            <li>
              <a
                href="https://dpmptsp.bengkaliskab.go.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Potensi &amp; Investasi
              </a>
            </li>
            <li>
              <a
                href="https://bengkaliskab.go.id/download"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Unduhan Dokumen
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">
            Navigasi Wilayah
          </h3>
          <ul className="mt-3 flex flex-col gap-2 text-xs text-slate-300">
            <li>
              <Link href="/layanan" className="hover:text-white">
                Direktori Layanan Publik
              </Link>
            </li>
            <li>
              <Link href="/kecamatan" className="hover:text-white">
                11 Kecamatan &amp; 155 Desa
              </Link>
            </li>
            <li>
              <Link
                href="/peta"
                className="font-semibold text-emerald-400 hover:text-emerald-300"
              >
                Peta Wilayah 3D Penuh
              </Link>
            </li>
          </ul>
        </div>
      </PopReveal>
    </footer>
  );
}
