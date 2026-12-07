import { Navbar } from "@/src/components/Navbar";
import { SiteFooter } from "@/src/components/SiteFooter";
import { KecamatanSection } from "@/src/features/landing/KecamatanSection";

export default function KecamatanIndexPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)]">
      <Navbar />
      <main className="flex-1">
        <KecamatanSection />
      </main>
      <SiteFooter />
    </div>
  );
}
