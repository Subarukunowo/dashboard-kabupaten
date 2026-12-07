import { Navbar } from "@/src/components/Navbar";
import { SiteFooter } from "@/src/components/SiteFooter";
import { HeroSection } from "@/src/features/landing/HeroSection";
import { LayananSection } from "@/src/features/landing/LayananSection";
import { PapanInformasiSection } from "@/src/features/landing/PapanInformasiSection";
import { ProfilSection } from "@/src/features/landing/ProfilSection";
import { PetaWilayahSection } from "@/src/features/landing/PetaWilayahSection";
import { KecamatanSection } from "@/src/features/landing/KecamatanSection";
import { PerangkatDaerahSection } from "@/src/features/landing/PerangkatDaerahSection";
import { PotensiSection } from "@/src/features/landing/PotensiSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <LayananSection />
        <PapanInformasiSection />
        <ProfilSection />
        <PetaWilayahSection />
        <KecamatanSection />
        <PerangkatDaerahSection />
        <PotensiSection />
      </main>
      <SiteFooter />
    </div>
  );
}
