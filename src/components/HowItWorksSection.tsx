/*
 * HOW IT WORKS SECTION - LIGHT THEME REDESIGN
 * 
 * Design approach:
 * - Step-by-step visual flow
 * - Number badges for clear progression
 * - Connecting lines between steps (desktop only)
 * - Highlight badges for key features
 */

'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

// Steps data
const steps = [
  {
    number: '1',
    title: 'Enter Your Content',
    description:
      'Paste your product description, ad copy, email, or any marketing content you want to localize.',
    highlight: 'Supports any content type',
  },
  {
    number: '2',
    title: 'Select Target Languages',
    description:
      'Choose from 90+ languages and cultures. Our AI understands regional preferences and nuances.',
    highlight: 'Search from 90+ options',
  },
  {
    number: '3',
    title: 'Get AI-Powered Variations',
    description:
      'Receive 3 distinct variations for each language, each optimized for different approaches and audiences.',
    highlight: '3 variations per language',
  },
  {
    number: '4',
    title: 'Review & Publish',
    description:
      'Check SEO tips, cultural notes, and warnings. Copy to your store or marketing platform instantly.',
    highlight: 'Ready to publish',
  },
];

export default function HowItWorksSection() {
  return (
    // Section with white background
    <div className="py-16 sm:py-20 md:py-24 lg:py-32 bg-white">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
            How It Works
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Four simple steps to localize your content for any market in the world.
          </p>
        </div>

        {/* Steps Container */}
        <div className="max-w-5xl mx-auto space-y-8 md:space-y-12">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">

              {/* Connecting line (desktop only, not for last step) */}
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute left-8 top-20 w-0.5 h-full bg-gradient-to-b from-purple-300 to-purple-100"></div>
              )}

              {/* Step Card */}
              <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">

                {/* Step Number Circle */}
                <div className="flex-shrink-0 relative z-10">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-purple-700 text-white font-bold text-2xl flex items-center justify-center shadow-lg">
                    {step.number}
                  </div>
                </div>

                {/* Step Content */}
                <div className="flex-1 bg-gradient-to-br from-purple-50 to-white border border-purple-100 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Highlight Badge */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 border border-purple-200 rounded-full text-sm font-medium text-purple-900">
                    <CheckCircle2 className="w-4 h-4" />
                    {step.highlight}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12 md:mt-16">
          <Link href="/register">
            <Button size="lg">
              Try It Free Now
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
