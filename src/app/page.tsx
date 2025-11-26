import CafeMenuSection from "@/components/CafeMenuSection";
import HeroSection from "@/components/HeroSection";
import { Philosophy } from "@/components/Philosophy";

export default function Home() {
  return (
    <div className="">
      <main>
        <HeroSection />
        <Philosophy />
        <CafeMenuSection />
      </main>
    </div>
  );
}
