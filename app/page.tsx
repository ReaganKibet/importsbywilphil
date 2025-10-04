import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { CountriesSection } from "@/components/countries-section"
import { TrustSection } from "@/components/trust-section"
import { ProcessSection } from "@/components/process-section"
import { CarsSection } from "@/components/cars-section"
import { PricingSection } from "@/components/pricing-section"
import { FAQSection } from "@/components/faq-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { GlobalMapSection } from "@/components/global-map-section"
import { CTASection } from "@/components/cta-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <CountriesSection />
      <TrustSection />
      <ProcessSection />
      <CarsSection />
      <PricingSection />
      <FAQSection />
      <TestimonialsSection />
      <GlobalMapSection />
      <CTASection />
      <ContactSection />
      <Footer />
    </main>
  )
}
