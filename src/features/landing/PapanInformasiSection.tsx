"use client";

import Image from "next/image";
import { useState } from "react";
import { BERITA_TERKINI, BILLBOARD_ITEMS } from "@/src/data/portalContent";
import { isAllowedPortalHref } from "@/src/lib/kecamatan";
import { PopReveal } from "@/src/components/PopReveal";
import { ExternalLinkIcon } from "@/src/components/Icons";

export function PapanInformasiSection() {
  const [slideIdx, setSlideIdx] = useState(0);
  const currentBanner = BILLBOARD_ITEMS[slideIdx] ?? BILLBOARD_ITEMS[0];
  const leadNews = BERITA_TERKINI[0];
  const sideNews = BERITA_TERKINI.slice(1);

  const stepSlide = (delta: number) => {
    setSlideIdx(
      (prev) => (prev + delta + BILLBOARD_ITEMS.length) % BILLBOARD_ITEMS.length
    );
  };

  return (
    <section
      id="papan-informasi"
      className="border-b border-[var(--color-border)] bg-[var(--color-bg)] py-14 sm:py-16"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <PopReveal>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--color-ink)]">
                Papan Informasi Daerah
              </h2>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepSlide(-1)}
                  aria-label="Banner sebelumnya"
                  className="rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 text-xs font-bold text-[var(--color-ink)] hover:border-[var(--color-primary)]"
                >
                  &lt;
                </button>
                <span className="tabular-nums text-xs font-medium text-[var(--color-ink-muted)]">
                  {slideIdx + 1} / {BILLBOARD_ITEMS.length}
                </span>
                <button
                  type="button"
                  onClick={() => stepSlide(1)}
                  aria-label="Banner berikutnya"
                  className="rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 text-xs font-bold text-[var(--color-ink)] hover:border-[var(--color-primary)]"
                >
                  &gt;
                </button>
              </div>
            </div>
          </PopReveal>

          {currentBanner && (
            <PopReveal delayMs={50} className="mt-4">
              <article className="overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm">
                <div className="relative aspect-[16/10] w-full bg-slate-100">
                  <Image
                    src={currentBanner.imageSrc}
                    alt={currentBanner.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold text-[var(--color-primary)]">
                    {currentBanner.kategori}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[var(--color-ink)]">
                    {currentBanner.judul}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {currentBanner.ringkasan}
                  </p>
                  <a
                    href={
                      isAllowedPortalHref(currentBanner.href)
                        ? currentBanner.href
                        : "/"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[var(--color-primary)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-primary-strong)]"
                  >
                    <span>{currentBanner.ctaLabel}</span>
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            </PopReveal>
          )}
        </div>

        <div className="lg:col-span-7">
          <PopReveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[var(--color-ink)]">
                  Berita Daerah Terkini
                </h2>
                <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                  Laporan kegiatan pemerintahan dan pembangunan Kabupaten Bengkalis.
                </p>
              </div>
              <a
                href="https://bengkaliskab.go.id/berita"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-strong)]"
              >
                <span>Semua Berita</span>
                <ExternalLinkIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </PopReveal>

          {leadNews && (
            <PopReveal delayMs={60} className="mt-4">
              <a
                href={isAllowedPortalHref(leadNews.url) ? leadNews.url : "/"}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm sm:grid-cols-12"
              >
                <div className="relative aspect-[16/10] sm:col-span-5 sm:aspect-auto">
                  <Image
                    src={leadNews.imageSrc}
                    alt={leadNews.judul}
                    fill
                    sizes="(max-width: 640px) 100vw, 28vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-5 sm:col-span-7">
                  <span className="text-xs font-semibold text-[var(--color-primary)]">
                    {leadNews.tanggal}
                  </span>
                  <h3 className="mt-1.5 text-base font-bold leading-snug text-[var(--color-ink)] group-hover:text-[var(--color-primary)]">
                    {leadNews.judul}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-ink-muted)]">
                    <span>Baca selengkapnya</span>
                    <ExternalLinkIcon className="h-3 w-3" />
                  </span>
                </div>
              </a>
            </PopReveal>
          )}

          <div className="mt-4 grid grid-cols-1 gap-3">
            {sideNews.map((news, idx) => (
              <PopReveal key={news.id} delayMs={90 + idx * 40}>
                <a
                  href={isAllowedPortalHref(news.url) ? news.url : "/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3 transition-colors hover:border-[var(--color-primary)]"
                >
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded bg-slate-100">
                    <Image
                      src={news.imageSrc}
                      alt={news.judul}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-semibold text-[var(--color-primary)]">
                      {news.tanggal}
                    </span>
                    <h4 className="mt-0.5 line-clamp-2 text-sm font-bold text-[var(--color-ink)] group-hover:text-[var(--color-primary)]">
                      {news.judul}
                    </h4>
                  </div>
                </a>
              </PopReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
