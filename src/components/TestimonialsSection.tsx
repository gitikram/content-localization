/*
 * TESTIMONIALS SECTION - LIGHT THEME REDESIGN
 * 
 * Design approach:
 * - Card-based testimonial layout
 * - Star ratings for credibility
 * - Emoji avatars for personality
 * - Responsive grid layout
 */

'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

// Testimonials data
const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'E-commerce Manager',
    company: 'Global Fashion Co.',
    content:
      'We went from spending weeks on localization to doing it in hours. The cultural insights are invaluable for our Asian markets.',
    rating: 5,
    image: '👩‍💼',
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Marketing Director',
    company: 'Tech Gadgets Inc.',
    content:
      'The SEO optimization for each language is a game-changer. Our conversion rates increased by 35% in new markets.',
    rating: 5,
    image: '👨‍💼',
  },
  {
    name: 'Amira Hassan',
    role: 'Store Owner',
    company: 'Artisan Crafts',
    content:
      'Finally, a tool that understands that translation is not localization. The AI really gets cultural nuances.',
    rating: 5,
    image: '👩‍🎨',
  },
  {
    name: 'James Wilson',
    role: 'Operations Manager',
    company: 'Beauty & Wellness',
    content:
      'Saved us thousands in translation costs while improving quality. Best investment for our international expansion.',
    rating: 5,
    image: '👨‍💼',
  },
];

export default function TestimonialsSection() {
  return (
    // Section with gradient background
    <div className="py-16 sm:py-20 md:py-24 lg:py-32 bg-gradient-to-b from-gray-50 to-white">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
            Loved by E-commerce Businesses
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of businesses expanding globally with confidence.
          </p>
        </div>

        {/* Testimonials Grid */}
        {/* Responsive: 1 col (mobile), 2 cols (tablet), 4 cols (desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {testimonials.map((testimonial, idx) => (
            <Card
              key={idx}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-gray-200 bg-white relative overflow-hidden"
            >
              {/* Quote icon decoration */}
              <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-12 h-12 text-purple-600" />
              </div>

              <CardContent className="pt-6 space-y-4 relative z-10">

                {/* Star Rating */}
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Testimonial Content */}
                <p className="text-sm text-gray-700 leading-relaxed italic">
                  "{testimonial.content}"
                </p>

                {/* Author Info */}
                <div className="pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-3">
                    {/* Avatar */}
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center text-2xl">
                      {testimonial.image}
                    </div>
                    {/* Name and role */}
                    <div className="text-left">
                      <p className="font-semibold text-sm text-gray-900">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-gray-600">
                        {testimonial.role}
                      </p>
                      <p className="text-xs text-gray-500">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
