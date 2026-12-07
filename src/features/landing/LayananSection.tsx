"use client";

import Image from "next/image";
import { useState } from "react";
import { LAYANAN_LIST, LAYANAN_TABS } from "@/src/data/layanan";
import {
  filterLayananByKategori,
  isAllowedPortalHref,
} from "@/src/lib/kecamatan";
import type { LayananKategori } from "@/src/types/bengkalis";
import { PopReveal } from "@/src/components/PopReveal";
import { ExternalLinkIcon } from "@/src/components/Icons";

export function LayananSection() {
  const [activeTab, setActiveTab] = useState<LayananKategori>("masyarakat");
  const items = filterLayananByKategori(LAYANAN_LIST, activeTab);

  return (
    <section
      id="layanan"
      className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PopReveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--color-ink)] sm:text-3xl">
                Layanan Digital Pemerintah Daerah
              </h2>
              <p className="mt-2 max-w-[65ch] text-sm text-[var(--color-ink-muted)]">
                Pilih kategori untuk mengakses portal aplikasi layanan publik,
                administrasi aparatur, dan transparansi daerah Kabupaten Bengkalis.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Kategori layanan pemerintah"
              className="flex flex-wrap gap-2"
            >
              {LAYANAN_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                    activeTab === tab.id
                      ? "bg-[var(--color-primary)] text-white"
                      : "border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-ink)] hover:border-[var(--color-primary)]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </PopReveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const safeUrl = isAllowedPortalHref(item.url) ? item.url : "#layanan";
            return (
              <PopReveal key={item.id} delayMs={idx * 35}>
                <a
                  href={safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-5 transition-colors hover:border-[var(--color-primary)] hover:bg-white"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md border border-[var(--color-border)] bg-white p-1">
                          <Image
                            src={item.logoSrc}
                            alt={`Logo ${item.nama}`}
                            width={40}
                            height={40}
                            unoptimized
                            className="h-9 w-9 object-contain"
                          />
                        </div>
                        <h3 className="text-base font-bold text-[var(--color-ink)] group-hover:text-[var(--color-primary)]">
                          {item.nama}
                        </h3>
                      </div>
                      <ExternalLinkIcon className="mt-1 h-4 w-4 shrink-0 text-[var(--color-ink-muted)] group-hover:text-[var(--color-primary)]" />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {item.deskripsi}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--color-primary)]">
                      Buka Layanan Resmi
                    </span>
                    {item.telepon && (
                      <span className="rounded bg-red-50 px-2 py-0.5 font-mono text-[11px] font-bold text-red-700">
                        Telp: {item.telepon}
                      </span>
                    )}
                  </div>
                </a>
              </PopReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
