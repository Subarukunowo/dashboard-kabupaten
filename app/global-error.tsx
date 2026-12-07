"use client";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalErrorPage({ error, reset }: GlobalErrorProps) {
  return (
    <html lang="id">
      <body className="flex min-h-screen items-center justify-center bg-[#f7f5f0] px-4 py-16 text-[#0f172a]">
        <main className="w-full max-w-md rounded-lg border border-[#cbd5e1] bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold">Gangguan Sistem Aplikasi</h1>
          <p className="mt-3 text-sm leading-relaxed text-[#334155]">
            {error.message || "Aplikasi mengalami gangguan sementara."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 rounded-md bg-[#166534] px-4 py-2 text-sm font-semibold text-white hover:bg-[#14532d]"
          >
            Coba Lagi
          </button>
        </main>
      </body>
    </html>
  );
}
