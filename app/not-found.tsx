import Link from "next/link";
import { AlertIcon } from "@/src/components/Icons";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--color-bg)] px-4 py-16">
      <div className="w-full max-w-md rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-surface-alt)] text-[var(--color-primary)]">
          <AlertIcon className="h-6 w-6" />
        </div>
        <p className="mt-4 font-mono text-sm font-semibold text-[var(--color-primary)]">
          404
        </p>
        <h1 className="mt-1 text-2xl font-bold text-[var(--color-ink)]">
          Halaman Tidak Ditemukan
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
          Alamat halaman yang Anda buka tidak tersedia atau telah dipindahkan.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/"
            className="rounded-md bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--color-primary-strong)]"
          >
            Kembali ke Beranda
          </Link>
          <Link
            href="/peta"
            className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-semibold text-[var(--color-ink)] hover:border-[var(--color-primary)]"
          >
            Buka Peta 3D
          </Link>
        </div>
      </div>
    </main>
  );
}
