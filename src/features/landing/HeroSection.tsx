"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { KECAMATAN_LIST } from "@/src/data/bengkalis";
import { LAYANAN_LIST } from "@/src/data/layanan";
import {
  computeTotals,
  filterKecamatan,
  isAllowedPortalHref,
  normalizeSearchQuery,
} from "@/src/lib/kecamatan";
import { PopReveal } from "@/src/components/PopReveal";
import {
  ArrowRightIcon,
  ExternalLinkIcon,
  SearchIcon,
} from "@/src/components/Icons";

export function HeroSection() {
  const [quickQuery, setQuickQuery] = useState("");
  const totals = computeTotals(KECAMATAN_LIST);
  const clean = normalizeSearchQuery(quickQuery);

  const matchedServices = clean
    ? LAYANAN_LIST.filter(
        (s) =>
          s.nama.toLowerCase().includes(clean) ||
          s.deskripsi.toLowerCase().includes(clean)
      ).slice(0, 3)
    : [];
  const matchedKec = clean
    ? filterKecamatan(KECAMATAN_LIST, clean).slice(0, 3)
    : [];

  return (
    <section
      id="beranda"
      className="border-b border-[var(--color-border)] bg-[var(--color-primary-strong)] py-12 text-white sm:py-16"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <PopReveal>
            <div className="mb-5 flex items-center gap-4">
              <div className="rounded-lg bg-white/95 p-2 shadow-sm">
                <Image
                  src="/images/lambang-bengkalis.png"
                  alt="Lambang Kabupaten Bengkalis"
                  width={44}
                  height={52}
                  className="h-12 w-auto object-contain"
                  priority
                />
              </div>
              <div className="rounded-lg bg-white/95 p-2 shadow-sm">
                <Image
                  src="/images/lambang-riau.png"
                  alt="Lambang Provinsi Riau"
                  width={38}
                  height={52}
                  className="h-12 w-auto object-contain"
                  priority
                />
              </div>
            </div>
          </PopReveal>

          <PopReveal delayMs={40}>
            <h1 className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Selamat Datang di Portal Resmi Pemerintah Kabupaten Bengkalis
            </h1>
          </PopReveal>

          <PopReveal delayMs={80}>
            <p className="mt-4 max-w-[64ch] text-sm leading-relaxed text-emerald-100 sm:text-base">
              Akses terpadu layanan masyarakat, administrasi pemerintahan,
              keterbukaan informasi publik PPID, direktori sebelas kecamatan,
              serta peta wilayah 3D Kabupaten Bengkalis.
            </p>
          </PopReveal>

          <PopReveal delayMs={110}>
            <div className="relative mt-6 max-w-xl">
              <label htmlFor="cari-portal" className="sr-only">
                Cari layanan atau kecamatan
              </label>
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                id="cari-portal"
                type="search"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder="Cari layanan (SKM, Roro, EPINTER) atau kecamatan..."
                className="w-full rounded-md border border-white/25 bg-white py-3 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-500 shadow-sm focus:outline-2 focus:outline-offset-2 focus:outline-amber-400"
              />

              {clean && (matchedServices.length > 0 || matchedKec.length > 0) && (
                <div className="mt-2 rounded-md border border-slate-200 bg-white p-2 text-slate-900 shadow-lg">
                  {matchedServices.map((srv) => (
                    <a
                      key={srv.id}
                      href={isAllowedPortalHref(srv.url) ? srv.url : "/layanan"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded px-3 py-2 text-xs font-medium hover:bg-slate-100"
                    >
                      <span>Layanan: {srv.nama}</span>
                      <ExternalLinkIcon className="h-3.5 w-3.5 text-slate-500" />
                    </a>
                  ))}
                  {matchedKec.map((kec) => (
                    <Link
                      key={kec.slug}
                      href={`/kecamatan/${kec.slug}`}
                      className="flex items-center justify-between rounded px-3 py-2 text-xs font-medium hover:bg-slate-100"
                    >
                      <span>
                        Kecamatan {kec.nama} (Ibu Kota: {kec.ibuKota})
                      </span>
                      <ArrowRightIcon className="h-3.5 w-3.5 text-emerald-700" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </PopReveal>

          <PopReveal delayMs={140}>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/#peta-wilayah"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-amber-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-400 sm:text-sm"
              >
                <span>Jelajahi Peta Wilayah 3D</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href="https://ppid.bengkaliskab.go.id"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 sm:text-sm"
              >
                <span>Portal PPID</span>
                <ExternalLinkIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </PopReveal>
        </div>

        <div className="lg:col-span-5">
          <PopReveal delayMs={90}>
            <aside className="overflow-hidden rounded-lg border border-white/15 bg-white text-[var(--color-ink)] shadow-md">
              <figure className="relative aspect-[1000/365] w-full border-b border-[var(--color-border)] bg-[#7f1d1d]">
                <Image
                  src="/images/portal/headerred.webp"
                  alt="Bupati dan Wakil Bupati Bengkalis - Terwujudnya Kabupaten Bengkalis yang Bermarwah, Maju dan Sejahtera"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  priority
                />
              </figure>
              <div className="p-5">
                <div className="border-b border-[var(--color-border)] pb-3">
                  <h2 className="text-base font-bold text-[var(--color-ink)]">
                    Cakupan Pemerintahan Wilayah
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
                    Jl. Jenderal Ahmad Yani No. 070 Bengkalis 28712, Riau
                  </p>
                </div>

                <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-md bg-[var(--color-surface-alt)] p-3">
                    <dt className="text-xs font-medium text-[var(--color-ink-muted)]">
                      Kecamatan
                    </dt>
                    <dd className="tabular-nums mt-1 text-2xl font-bold text-[var(--color-primary)]">
                      {totals.kecamatan}
                    </dd>
                  </div>
                  <div className="rounded-md bg-[var(--color-surface-alt)] p-3">
                    <dt className="text-xs font-medium text-[var(--color-ink-muted)]">
                      Kelurahan
                    </dt>
                    <dd className="tabular-nums mt-1 text-2xl font-bold text-[var(--color-ink)]">
                      {totals.kelurahan}
                    </dd>
                  </div>
                  <div className="rounded-md bg-[var(--color-surface-alt)] p-3">
                    <dt className="text-xs font-medium text-[var(--color-ink-muted)]">
                      Desa
                    </dt>
                    <dd className="tabular-nums mt-1 text-2xl font-bold text-[var(--color-ink)]">
                      {totals.desa}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 flex flex-col gap-2 border-t border-[var(--color-border)] pt-3 text-xs">
                  <a
                    href="https://bengkaliskab.go.id/layanan/panggilan-darurat-112"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md bg-red-50 px-3 py-2 font-semibold text-red-800 hover:bg-red-100"
                  >
                    <span>Layanan Darurat Terpadu 112</span>
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://bengkaliskab.go.id/layanan/cctv-bengkalis"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md bg-[var(--color-surface-alt)] px-3 py-2 font-semibold text-[var(--color-ink)] hover:bg-emerald-100/60"
                  >
                    <span>Pantau Antrean Penyeberangan Roro (CCTV)</span>
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </aside>
          </PopReveal>
        </div>
      </div>
    </section>
  );
}
