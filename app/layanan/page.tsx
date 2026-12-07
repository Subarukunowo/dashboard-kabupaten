import { Navbar } from "@/src/components/Navbar";
import { SiteFooter } from "@/src/components/SiteFooter";
import { LayananSection } from "@/src/features/landing/LayananSection";

export default function LayananPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)]">
      <Navbar />
      <main className="flex-1">
        <LayananSection />
      </main>
      <SiteFooter />
    </div>
  );
}
