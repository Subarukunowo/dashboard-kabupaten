"use client";

import { useState } from "react";
import { OPD_TABS, PERANGKAT_DAERAH_LIST } from "@/src/data/portalContent";
import {
  filterPerangkatDaerah,
  isAllowedPortalHref,
} from "@/src/lib/kecamatan";
import type { OpdKategori } from "@/src/types/bengkalis";
import { PopReveal } from "@/src/components/PopReveal";
import { ExternalLinkIcon } from "@/src/components/Icons";

export function PerangkatDaerahSection() {
  const [kategori, setKategori] = useState<OpdKategori | "semua">("semua");
  const items = filterPerangkatDaerah(PERANGKAT_DAERAH_LIST, kategori);

  return (
    <section
      id="perangkat-daerah"
      className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PopReveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--color-ink)] sm:text-3xl">
                Perangkat Daerah dan Unit Kerja
              </h2>
              <p className="mt-2 max-w-[65ch] text-sm text-[var(--color-ink-muted)]">
                Tautan langsung menuju situs resmi sekretariat, inspektorat,
                badan, dinas daerah, serta rumah sakit umum daerah Kabupaten Bengkalis.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {OPD_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setKategori(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    kategori === tab.id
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
          {items.map((opd, idx) => (
            <PopReveal key={opd.id} delayMs={idx * 30}>
              <article className="flex h-full flex-col justify-between rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-5">
                <div>
                  <h3 className="text-sm font-bold text-[var(--color-ink)]">
                    {opd.nama}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                    {opd.alamat}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-4 border-t border-[var(--color-border)] pt-3 text-xs font-semibold">
                  <a
                    href={isAllowedPortalHref(opd.website) ? opd.website : "/"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--color-primary)] hover:text-[var(--color-primary-strong)]"
                  >
                    <span>Situs Web</span>
                    <ExternalLinkIcon className="h-3 w-3" />
                  </a>
                  <a
                    href={
                      isAllowedPortalHref(opd.profilUrl) ? opd.profilUrl : "/"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  >
                    <span>Profil Unit</span>
                    <ExternalLinkIcon className="h-3 w-3" />
                  </a>
                </div>
              </article>
            </PopReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
