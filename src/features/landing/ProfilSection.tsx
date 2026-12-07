import { PopReveal } from "@/src/components/PopReveal";

export function ProfilSection() {
  return (
    <section
      id="profil"
      className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <PopReveal>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--color-ink)] sm:text-3xl">
                Letak Geografis dan Karakter Wilayah
              </h2>
            </PopReveal>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <PopReveal delayMs={50}>
              <p className="max-w-[68ch] text-base leading-relaxed text-[var(--color-ink-muted)]">
                Kabupaten Bengkalis mencakup daratan pesisir timur Sumatra
                serta gugusan pulau utama di Selat Malaka, yaitu Pulau
                Bengkalis dan Pulau Rupat. Posisi geografis ini menempatkan
                Bengkalis pada koridor pelayaran niaga dan energi yang strategis.
              </p>
            </PopReveal>
            <PopReveal delayMs={100}>
              <p className="max-w-[68ch] text-base leading-relaxed text-[var(--color-ink-muted)]">
                Di sebelah utara, wilayah ini berhadapan langsung dengan Selat
                Malaka. Di sebelah barat berbatasan dengan Kota Dumai dan
                Kabupaten Rokan Hilir, sedangkan di sisi selatan berbatasan
                dengan Kabupaten Siak dan Kabupaten Kepulauan Meranti.
              </p>
            </PopReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
