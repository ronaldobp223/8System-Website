import { HeroSection } from "@/sections/HeroSection";
import { ProductShowcase } from "@/sections/ProductShowcase";
import { BentoFeatures } from "@/sections/BentoFeatures";
import { SecuritySection } from "@/sections/SecuritySection";
import { RolesAndGettingStarted } from "@/sections/RolesAndGettingStarted";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductShowcase />
      <BentoFeatures />
      <SecuritySection />
      <RolesAndGettingStarted />
    </>
  );
}
