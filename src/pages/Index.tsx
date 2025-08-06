import { HeroSection } from "@/components/sections/HeroSection"
import { FeaturesSection } from "@/components/sections/FeaturesSection"
import { DemoSection } from "@/components/sections/DemoSection"
import { PricingSection } from "@/components/sections/PricingSection"
import { PricingCalculator } from "@/components/ui/pricing-calculator"
import { TestimonialsSection } from "@/components/sections/TestimonialsSection"
import { BlogSection } from "@/components/sections/BlogSection"
import { FAQSection } from "@/components/sections/FAQSection"
import { Footer } from "@/components/sections/Footer"

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-inter">
      <HeroSection />
      <FeaturesSection />
      <DemoSection />
      <PricingSection />
      <PricingCalculator />
      <TestimonialsSection />
      <BlogSection />
      <FAQSection />
      <Footer />
    </div>
  );
};

export default Index;
