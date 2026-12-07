import Link from "next/link";
import { notFound } from "next/navigation";
import { KECAMATAN_LIST } from "@/src/data/bengkalis";
import {
  getKecamatanBySlug,
  isAllowedPortalHref,
  isSafeExternalWebUrl,
} from "@/src/lib/kecamatan";
import { Navbar } from "@/src/components/Navbar";
import { SiteFooter } from "@/src/components/SiteFooter";
import { PopReveal } from "@/src/components/PopReveal";
import { ExternalLinkIcon } from "@/src/components/Icons";

interface KecamatanDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return KECAMATAN_LIST.map((item) => ({ slug: item.slug }));
}

export default async function KecamatanDetailPage({
  params,
}: KecamatanDetailPageProps) {
  const { slug } = await params;
  const detail = getKecamatanBySlug(slug);

  if (!detail) {
    notFound();
  }

  const kelurahanItems = detail.daftarItem.filter((i) => i.jenis === "kelurahan");
  const desaItems = detail.daftarItem.filter((i) => i.jenis === "desa");

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)]">
      <Navbar />
      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <PopReveal>
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--color-border)] pb-6">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-[var(--color-ink)] sm:text-4xl">
                  Kecamatan {detail.nama}
                </h1>
                <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
                  Ibu Kota: {detail.ibuKota} | {detail.kelurahan} Kelurahan |{" "}
                  {detail.desa} Desa
                </p>
                {(detail.alamat || detail.telepon || detail.website) && (
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[var(--color-ink-muted)]">
                    {detail.alamat && <span>Alamat: {detail.alamat}</span>}
                    {detail.telepon && (
                      <span className="font-mono font-semibold text-[var(--color-ink)]">
                        Telp: {detail.telepon}
                      </span>
                    )}
                    {detail.website && isAllowedPortalHref(detail.website) && (
                      <a
                        href={detail.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[var(--color-primary)] hover:underline"
                      >
                        <span>Situs Resmi Kecamatan</span>
                        <ExternalLinkIcon className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                )}
              </div>
              <Link
                href="/kecamatan"
                className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-xs font-semibold text-[var(--color-ink)] hover:border-[var(--color-primary)]"
              >
                Semua Kecamatan
              </Link>
            </div>
          </PopReveal>

          {kelurahanItems.length > 0 && (
            <section className="mt-8">
              <PopReveal>
                <h2 className="text-xl font-bold text-[var(--color-ink)]">
                  Daftar Kelurahan ({kelurahanItems.length})
                </h2>
              </PopReveal>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                {kelurahanItems.map((item, idx) => (
                  <PopReveal key={item.nama} delayMs={idx * 25}>
                    <div className="flex h-full flex-col justify-between rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm">
                      <span className="font-semibold text-[var(--color-ink)]">
                        Kelurahan {item.nama}
                      </span>
                      {item.website && isSafeExternalWebUrl(item.website) && (
                        <a
                          href={item.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)] hover:underline"
                        >
                          <span>Website Kelurahan</span>
                          <ExternalLinkIcon className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </PopReveal>
                ))}
              </div>
            </section>
          )}

          <section className="mt-10">
            <PopReveal>
              <h2 className="text-xl font-bold text-[var(--color-ink)]">
                Daftar Desa ({desaItems.length})
              </h2>
            </PopReveal>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {desaItems.map((item, idx) => (
                <PopReveal key={item.nama} delayMs={idx * 18}>
                  <div className="flex h-full flex-col justify-between rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm">
                    <span className="font-semibold text-[var(--color-ink)]">
                      Desa {item.nama}
                    </span>
                    {item.website && isSafeExternalWebUrl(item.website) ? (
                      <a
                        href={item.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)] hover:underline"
                      >
                        <span>Website Desa</span>
                        <ExternalLinkIcon className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="mt-2 text-[11px] text-[var(--color-ink-muted)]">
                        Portal desa belum tertaut
                      </span>
                    )}
                  </div>
                </PopReveal>
              ))}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
