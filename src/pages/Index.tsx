import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { ProblemSection } from "@/components/landing/ProblemSection";
import { SolutionSection } from "@/components/landing/SolutionSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { BenefitsSection } from "@/components/landing/BenefitsSection";
import { DemoSection } from "@/components/landing/DemoSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { FAQSection } from "@/components/landing/FAQSection";
import { CTASection } from "@/components/landing/CTASection";
import { Footer } from "@/components/landing/Footer";
import { BookingModalProvider } from "@/contexts/BookingModalContext";
import { BookingModal } from "@/components/landing/BookingModal";
import { SlideshowProvider } from "@/contexts/SlideshowContext";
import { SlideshowModal } from "@/components/landing/SlideshowModal";

const Index = () => {
  return (
    <BookingModalProvider>
      <SlideshowProvider>
        <div className="min-h-screen bg-background">
          <Navbar />
          <main>
            <HeroSection />
            <ProblemSection />
            <SolutionSection />
            <HowItWorksSection />
            <BenefitsSection />
            <DemoSection />
            <PricingSection />
            <FAQSection />
            <CTASection />
          </main>
          <Footer />
          <BookingModal />
          <SlideshowModal />
        </div>
      </SlideshowProvider>
    </BookingModalProvider>
  );
};

export default Index;
