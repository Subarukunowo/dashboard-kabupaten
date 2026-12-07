"use client";

import Link from "next/link";
import { AlertIcon } from "@/src/components/Icons";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function RouteErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--color-bg)] px-4 py-16">
      <div className="w-full max-w-md rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-700">
          <AlertIcon className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-[var(--color-ink)]">
          Terjadi Kendala Memuat Halaman
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
          {error.message || "Permintaan tidak dapat diproses saat ini."}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-md bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--color-primary-strong)]"
          >
            Muat Ulang
          </button>
          <Link
            href="/"
            className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-semibold text-[var(--color-ink)] hover:border-[var(--color-primary)]"
          >
            Ke Beranda
          </Link>
        </div>
      </div>
    </main>
  );
}
