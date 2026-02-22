import Hero from "@/components/sections/Hero";
import FeatureHighlights from "@/components/sections/FeatureHighlights";
import Science from "@/components/sections/Science";
import ProductSpecs from "@/components/sections/ProductSpecs";
import Benefits from "@/components/sections/Benefits";
import ContactCTA from "@/components/sections/ContactCTA";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureHighlights />
      <Science />
      <ProductSpecs />
      <Benefits />
      <ContactCTA />
      <Footer />
    </>
  );
}
