"use client"

import DarkVeil from "@/src/components/DarkVeil"
import HeroContent from "@/src/components/HeroContent"
import { NavigationMenuDemo } from "@/src/components/Navbar"
import FeaturesSection from "@/src/components/FeaturesSection"
import HowItWorksSection from "./HowItWorksSection"
import UseCasesSection from "./UseCasesSection"
import StatisticsSection from "./StatisticsSection"
import BenefitsSection from './BenefitsSection';
import TestimonialsSection from "./TestimonialsSection"
import FAQSection from './FAQSection';
import FinalCTASection from "./FinalCTASection"
import Footer from "./Footer"

export default function Hero() {
  return (
    <section className="relative h-175 w-full">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <DarkVeil />
      </div>

      {/* Navbar */}
      <header className="absolute top-0 left-0 right-0 z-20">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <NavigationMenuDemo />
        </div>
      </header>

      {/* Hero Text */}
      <HeroContent />

      <FeaturesSection />

      <HowItWorksSection />

      <UseCasesSection />

      <StatisticsSection />

      <BenefitsSection />

      <TestimonialsSection />

      <FAQSection />

      <FinalCTASection />

      <Footer />
    </section>
  )
}
