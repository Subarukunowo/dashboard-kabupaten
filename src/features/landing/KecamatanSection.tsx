"use client";

import Link from "next/link";
import { useState } from "react";
import { KECAMATAN_LIST } from "@/src/data/bengkalis";
import {
  computeTotals,
  filterKecamatan,
  formatCount,
  isAllowedPortalHref,
} from "@/src/lib/kecamatan";
import { PopReveal } from "@/src/components/PopReveal";
import { ArrowRightIcon, SearchIcon } from "@/src/components/Icons";

export function KecamatanSection() {
  const [query, setQuery] = useState("");
  const filtered = filterKecamatan(KECAMATAN_LIST, query);
  const totals = computeTotals(filtered);

  return (
    <section
      id="kecamatan"
      className="border-b border-[var(--color-border)] bg-[var(--color-bg)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PopReveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--color-ink)] sm:text-3xl">
                Kecamatan dan Daftar Desa
              </h2>
              <p className="mt-2 max-w-[65ch] text-sm text-[var(--color-ink-muted)]">
                Pilih salah satu kecamatan untuk membuka halaman rincian
                kelurahan dan desa pada wilayah tersebut.
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <label htmlFor="cari-kecamatan" className="sr-only">
                Cari kecamatan atau ibu kota
              </label>
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]" />
              <input
                id="cari-kecamatan"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari kecamatan atau ibu kota..."
                className="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] py-2 pr-3 pl-9 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-primary)] focus:outline-none"
              />
            </div>
          </div>
        </PopReveal>

        <PopReveal delayMs={80} className="mt-6">
          {filtered.length === 0 ? (
            <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center">
              <p className="text-sm font-medium text-[var(--color-ink)]">
                Tidak ada kecamatan yang cocok dengan kata kunci tersebut.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-3 rounded-md border border-[var(--color-border)] bg-[var(--color-surface-alt)] px-4 py-1.5 text-xs font-semibold text-[var(--color-ink)] hover:border-[var(--color-primary)]"
              >
                Tampilkan Semua Kecamatan
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-[var(--color-border)] bg-[var(--color-surface-alt)] text-xs font-semibold uppercase tracking-wide text-[var(--color-ink)]">
                  <tr>
                    <th scope="col" className="px-4 py-3">
                      No.
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Nama Kecamatan
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Ibu Kota &amp; Kontak
                    </th>
                    <th scope="col" className="px-4 py-3 text-right">
                      Kelurahan
                    </th>
                    <th scope="col" className="px-4 py-3 text-right">
                      Desa
                    </th>
                    <th scope="col" className="px-4 py-3 text-right">
                      Rincian Wilayah
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)]">
                  {filtered.map((item) => (
                    <tr
                      key={item.no}
                      className="transition-colors hover:bg-[var(--color-surface-alt)]/60"
                    >
                      <td className="tabular-nums px-4 py-3 font-mono text-xs text-[var(--color-ink-muted)]">
                        {item.no}
                      </td>
                      <td className="px-4 py-3 font-semibold text-[var(--color-ink)]">
                        <div>{item.nama}</div>
                        {item.website && isAllowedPortalHref(item.website) && (
                          <a
                            href={item.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] font-medium text-[var(--color-primary)] hover:underline"
                          >
                            {item.website.replace(/^https?:\/\//, "")}
                          </a>
                        )}
                      </td>
                      <td className="px-4 py-3 text-[var(--color-ink-muted)]">
                        <div className="font-medium text-[var(--color-ink)]">
                          {item.ibuKota}
                        </div>
                        {item.telepon && (
                          <div className="font-mono text-[11px]">
                            Telp: {item.telepon}
                          </div>
                        )}
                      </td>
                      <td className="tabular-nums px-4 py-3 text-right font-mono text-[var(--color-ink)]">
                        {formatCount(item.kelurahan)}
                      </td>
                      <td className="tabular-nums px-4 py-3 text-right font-mono text-[var(--color-ink)]">
                        {formatCount(item.desa)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Link
                          href={`/kecamatan/${item.slug}`}
                          className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-strong)]"
                        >
                          <span>Daftar Desa</span>
                          <ArrowRightIcon className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t-2 border-[var(--color-border)] bg-[var(--color-surface-alt)] font-semibold text-[var(--color-ink)]">
                  <tr>
                    <td colSpan={3} className="px-4 py-3">
                      Total ({totals.kecamatan} Kecamatan)
                    </td>
                    <td className="tabular-nums px-4 py-3 text-right font-mono">
                      {totals.kelurahan}
                    </td>
                    <td className="tabular-nums px-4 py-3 text-right font-mono">
                      {totals.desa}
                    </td>
                    <td className="px-4 py-3 text-right text-xs text-[var(--color-ink-muted)]">
                      155 Wilayah
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </PopReveal>
      </div>
    </section>
  );
}
