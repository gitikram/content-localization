/* 
 * REDESIGNED HERO SECTION - LIGHT THEME ONLY
 * 
 * Design Philosophy:
 * - Clean, modern aesthetic with soft gradients
 * - Purple brand color (#732CED) as primary accent
 * - Fully responsive (mobile-first approach)
 * - Smooth animations and micro-interactions
 * - High contrast for accessibility
 */

'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Globe, Zap, BarChart3, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
  return (
    // Main container with gradient background
    // Using subtle purple-to-blue gradient for visual interest
    <div className="relative min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 overflow-hidden">

      {/* Decorative background elements */}
      {/* These create depth and visual interest without overwhelming */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Top right gradient blob */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl animate-pulse"></div>
        {/* Bottom left gradient blob */}
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        {/* Center accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-purple-100/20 to-blue-100/20 rounded-full blur-3xl"></div>
      </div>

      {/* Content container */}
      <div className="relative z-10 container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-28 lg:py-32">

        {/* Centered content wrapper */}
        <div className="flex flex-col items-center text-center space-y-8 sm:space-y-10 md:space-y-12">

          {/* Badge - Shows key feature */}
          {/* Animated pulse effect draws attention */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 border border-purple-200 rounded-full shadow-sm hover:shadow-md transition-shadow duration-300">
            <Sparkles className="w-4 h-4 text-purple-600 animate-pulse" />
            <span className="text-sm font-medium text-purple-900">Now supporting 90+ languages</span>
          </div>

          {/* Main Headline */}
          {/* Large, bold, with gradient accent on key word */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight max-w-5xl">
            <span className="text-gray-900">Localize Your Content in </span>
            {/* Gradient text for emphasis */}
            <span className="bg-gradient-to-r from-purple-600 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              Seconds
            </span>
          </h1>

          {/* Subheadline */}
          {/* Explains value proposition clearly */}
          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 leading-relaxed max-w-3xl">
            AI-powered localization for e-commerce. Adapt your product descriptions and marketing copy to 90+ languages and cultures automatically.
          </p>

          {/* Key Benefits Grid */}
          {/* Responsive grid: stacks on mobile, 3 columns on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 pt-4 w-full max-w-4xl">

            {/* Benefit 1 */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-white/60 backdrop-blur-sm border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center shadow-lg">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900 mb-1">90+ Languages</p>
                <p className="text-sm text-gray-600">
                  Cover virtually every market worldwide
                </p>
              </div>
            </div>

            {/* Benefit 2 */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-white/60 backdrop-blur-sm border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900 mb-1">Instant Results</p>
                <p className="text-sm text-gray-600">
                  Get culturally-adapted variations in seconds
                </p>
              </div>
            </div>

            {/* Benefit 3 */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-white/60 backdrop-blur-sm border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 sm:col-span-2 lg:col-span-1">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center shadow-lg">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900 mb-1">Boost Conversions</p>
                <p className="text-sm text-gray-600">
                  Increase sales with culturally relevant copy
                </p>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          {/* Primary and secondary actions */}
          {/* Stack on mobile, side-by-side on larger screens */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4 w-full sm:w-auto">
            <Link href="/register" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/pricing" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto"
              >
                View Pricing
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          {/* Social proof section */}
          <div className="pt-12 border-t border-gray-200 w-full max-w-4xl">
            <p className="text-sm text-gray-500 mb-6">Trusted by e-commerce businesses worldwide</p>

            {/* Stats grid - responsive */}
            <div className="grid grid-cols-3 gap-6 md:gap-12">
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">10K+</p>
                <p className="text-sm text-gray-600">Localizations</p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">50+</p>
                <p className="text-sm text-gray-600">Countries</p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">99.9%</p>
                <p className="text-sm text-gray-600">Uptime</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
