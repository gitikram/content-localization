/*
 * FEATURES SECTION - LIGHT THEME REDESIGN
 * 
 * Design approach:
 * - Card-based layout with hover effects
 * - Icon-first design for quick scanning
 * - Responsive grid (1 col mobile, 2 col tablet, 4 col desktop)
 * - Soft shadows and subtle animations
 */

'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Globe,
  Zap,
  Brain,
  BarChart3,
  Lock,
  Smartphone,
  Gauge,
  Shield,
} from 'lucide-react';

// Feature data array for easy maintenance
const features = [
  {
    icon: Globe,
    title: '90+ Languages',
    description:
      'Support every major market worldwide with comprehensive language and cultural coverage.',
    gradient: 'from-purple-500 to-purple-600', // Purple gradient
  },
  {
    icon: Brain,
    title: 'AI-Powered',
    description:
      'Advanced AI understands cultural nuances, not just translating words but adapting meaning.',
    gradient: 'from-blue-500 to-blue-600', // Blue gradient
  },
  {
    icon: Zap,
    title: 'Instant Results',
    description:
      'Get multiple variations of your content localized in seconds, ready to publish.',
    gradient: 'from-pink-500 to-pink-600', // Pink gradient
  },
  {
    icon: BarChart3,
    title: 'SEO Optimized',
    description:
      'Automatic keyword research and optimization for each target market and language.',
    gradient: 'from-indigo-500 to-indigo-600', // Indigo gradient
  },
  {
    icon: Shield,
    title: 'Cultural Adaptation',
    description:
      'Respects local preferences, sensitivities, and communication styles for each region.',
    gradient: 'from-green-500 to-green-600', // Green gradient
  },
  {
    icon: Lock,
    title: 'Enterprise Security',
    description:
      'Bank-level encryption, SOC 2 compliance, and data privacy for your peace of mind.',
    gradient: 'from-red-500 to-red-600', // Red gradient
  },
  {
    icon: Smartphone,
    title: 'Mobile First',
    description:
      'Fully responsive design works perfectly on desktop, tablet, and mobile devices.',
    gradient: 'from-cyan-500 to-cyan-600', // Cyan gradient
  },
  {
    icon: Gauge,
    title: 'Lightning Fast',
    description:
      'Optimized performance with global CDN ensures your content loads instantly everywhere.',
    gradient: 'from-orange-500 to-orange-600', // Orange gradient
  },
];

export default function FeaturesSection() {
  return (
    // Section container with subtle background
    <div className="py-16 sm:py-20 md:py-24 lg:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
            Everything You Need to Go Global
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Powerful features designed to help e-commerce businesses expand internationally
            with confidence.
          </p>
        </div>

        {/* Features Grid */}
        {/* Responsive: 1 col (mobile), 2 cols (tablet), 4 cols (desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <Card
                key={idx}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-gray-200 bg-white"
              >
                <CardHeader>
                  {/* Icon container with gradient background */}
                  <div className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-gray-900">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
