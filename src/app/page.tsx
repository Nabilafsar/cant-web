import { Suspense } from "react";
import HeroSection from "@/components/sections/HeroSection";
import TrioFusionSection from "@/components/sections/TrioFusionSection";
import InsideStorySection from "@/components/sections/InsideStorySection";
import PackSelectorSection from "@/components/sections/PackSelectorSection";
import ReviewsAndFooter from "@/components/sections/ReviewsAndFooter";

export const instant = false;

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[#FAFAFA] text-[#111827]">
      <Suspense fallback={null}>
        <HeroSection />
        <TrioFusionSection />
        <InsideStorySection />
        <PackSelectorSection />
        <ReviewsAndFooter />
      </Suspense>
    </main>
  );
}
