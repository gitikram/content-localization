/*
 * CTA SECTION - LIGHT THEME REDESIGN
 * 
 * Design approach:
 * - Bold gradient background for attention
 * - Clear value proposition
 * - Prominent CTA buttons
 * - Trust indicators (checkmarks)
 */

'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function CTASection() {
  return (
    // Section with vibrant gradient background
    <div className="relative py-16 sm:py-20 md:py-24 lg:py-32 bg-gradient-to-r from-purple-600 via-purple-700 to-blue-600 text-white overflow-hidden">

      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">

        {/* Icon */}
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
          Ready to Go Global?
        </h2>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl md:text-2xl text-purple-100 max-w-3xl mx-auto">
          Join thousands of e-commerce businesses expanding to new markets with confidence.
        </p>

        {/* Benefits List */}
        {/* Responsive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 max-w-3xl mx-auto">
          {[
            'Free plan available',
            'No credit card required',
            'Start localizing in minutes',
          ].map((benefit, idx) => (
            <div key={idx} className="flex items-center justify-center gap-2 text-sm sm:text-base">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link href="/register">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-white text-purple-700 hover:bg-gray-100"
            >
              Start Free Trial
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="/pricing">
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-2 border-white text-white hover:bg-white/10"
            >
              View Pricing
            </Button>
          </Link>
        </div>

        {/* Footer note */}
        <p className="text-sm text-purple-100 pt-6">
          Questions? Check out our{' '}
          <Link href="#faq" className="underline hover:text-white font-medium transition-colors">
            FAQ
          </Link>
          {' '}or{' '}
          <Link href="mailto:support@example.com" className="underline hover:text-white font-medium transition-colors">
            contact us
          </Link>
        </p>
      </div>
    </div>
  );
}
