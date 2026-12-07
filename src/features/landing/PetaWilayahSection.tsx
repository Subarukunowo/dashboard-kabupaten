"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { PopReveal } from "@/src/components/PopReveal";
import { ArrowRightIcon } from "@/src/components/Icons";

const GreenMap3D = dynamic(() => import("@/app/components/GreenMap3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[460px] w-full items-center justify-center rounded-lg border border-[var(--color-border)] bg-[#1e78b4] text-sm font-medium text-white sm:h-[560px]">
      Memuat peta 3D wilayah Kabupaten Bengkalis...
    </div>
  ),
});

export function PetaWilayahSection() {
  return (
    <section
      id="peta-wilayah"
      className="border-b border-[var(--color-border)] bg-[var(--color-bg)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PopReveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--color-ink)] sm:text-3xl">
                Peta Wilayah
              </h2>
              <p className="mt-2 max-w-[65ch] text-sm text-[var(--color-ink-muted)]">
                Visualisasi 3D wilayah daratan dan kepulauan Kabupaten Bengkalis
                menggunakan Three.js. Pilih versi tampilan atau ubah sudut
                kamera langsung pada peta.
              </p>
            </div>

            <Link
              href="/peta"
              className="inline-flex items-center gap-2 self-start whitespace-nowrap rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-xs font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              <span>Buka Layar Penuh</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </PopReveal>

        <PopReveal delayMs={70} className="mt-6">
          <GreenMap3D embedded />
        </PopReveal>
      </div>
    </section>
  );
}
