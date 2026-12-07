import { POTENSI_SEKTOR } from "@/src/data/bengkalis";
import { PopReveal } from "@/src/components/PopReveal";

export function PotensiSection() {
  return (
    <section
      id="potensi"
      className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PopReveal>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--color-ink)] sm:text-3xl">
            Potensi Sektor Utama Daerah
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm text-[var(--color-ink-muted)]">
            Sebaran sektor ekonomi dan sumber daya wilayah di daratan maupun
            kepulauan Kabupaten Bengkalis.
          </p>
        </PopReveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {POTENSI_SEKTOR.map((sektor, index) => (
            <PopReveal key={sektor.id} delayMs={index * 60}>
              <article className="h-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-6">
                <h3 className="text-lg font-bold text-[var(--color-ink)]">
                  {sektor.judul}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[var(--color-primary)]">
                  Wilayah: {sektor.lokasi}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {sektor.ringkasan}
                </p>
              </article>
            </PopReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
