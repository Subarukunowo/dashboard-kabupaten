import Link from "next/link";
import GreenMap3D from "@/app/components/GreenMap3D";

export default function PetaPage() {
  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <div className="pointer-events-auto absolute right-3 bottom-3 z-20">
        <Link
          href="/"
          className="inline-flex items-center rounded-md border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-md transition-colors hover:bg-slate-50"
        >
          Kembali ke Beranda
        </Link>
      </div>
      <GreenMap3D />
    </div>
  );
}
