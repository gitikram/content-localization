/*
 * HOME PAGE - MAIN LANDING PAGE
 * 
 * Structure:
 * - Header (sticky navigation)
 * - Hero Section
 * - Features Section (with ID for navigation)
 * - How It Works Section (with ID for navigation)
 * - Testimonials Section (with ID for navigation)
 * - CTA Section
 * - FAQ Section (with ID for navigation)
 */

import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import CTASection from '@/components/CTASection';
import FAQSection from '@/components/FAQSection';

export const metadata = {
  title: 'LocalizeAI | AI-Powered Content Localization for E-commerce',
  description:
    'Localize your product descriptions and marketing copy to 90+ languages instantly with AI. Boost conversions in new markets.',
  keywords:
    'localization, translation, e-commerce, AI, Shopify, WooCommerce, marketing',
};

export default function Home() {
  return (
    <>
      {/* Sticky Header Navigation */}
      <Header />

      {/* Main Content */}
      <main className="min-h-screen">
        <HeroSection />

        {/* Section IDs for smooth scroll navigation */}
        <div id="features">
          <FeaturesSection />
        </div>

        <div id="how-it-works">
          <HowItWorksSection />
        </div>

        <div id="testimonials">
          <TestimonialsSection />
        </div>

        <CTASection />

        {/* FAQ already has id="faq" in the component */}
        <FAQSection />
      </main>
    </>
  );
}
