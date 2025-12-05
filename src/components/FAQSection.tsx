/*
 * FAQ SECTION - LIGHT THEME REDESIGN
 * 
 * Design approach:
 * - Accordion-style collapsible questions
 * - Smooth expand/collapse animations
 * - Clear visual hierarchy
 * - Contact CTA at bottom
 */

'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronDown, Mail } from 'lucide-react';

// FAQ data
const faqs = [
  {
    question: 'How does the AI localization work?',
    answer:
      'Our AI uses advanced language models to understand not just words, but cultural context. It adapts your content for each target market, considering local preferences, sensitivities, and communication styles. You get 3 distinct variations for each language, each optimized for different approaches.',
  },
  {
    question: 'Can I use this for Shopify and WooCommerce?',
    answer:
      'Yes! Our Pro and Enterprise plans include direct integrations with Shopify and WooCommerce. You can localize content and publish directly to your store. Free and Starter plans allow manual copy-paste.',
  },
  {
    question: 'What languages are supported?',
    answer:
      'We support 90+ languages covering virtually every major market worldwide, including regional variants (e.g., en-gb, es-mx, pt-br, zh-tw). This includes European, Asian, African, Middle Eastern, and Central Asian languages.',
  },
  {
    question: 'How accurate is the localization?',
    answer:
      'Our AI is trained on millions of localization examples and cultural data. It understands nuances that simple translation tools miss. However, we recommend reviewing the variations and providing feedback to improve results over time.',
  },
  {
    question: 'What if I exceed my plan limits?',
    answer:
      'We notify you when you are approaching your limit. You can upgrade your plan anytime, and changes take effect immediately. We also offer pay-as-you-go options for additional usage.',
  },
  {
    question: 'Is my data secure?',
    answer:
      'Yes. We use bank-level encryption (AES-256), comply with GDPR and SOC 2, and never share your data. All data is stored securely in encrypted databases with regular backups.',
  },
  {
    question: 'Can I cancel anytime?',
    answer:
      'Absolutely. You can cancel your subscription anytime with no penalty. Your data remains accessible for 30 days after cancellation.',
  },
  {
    question: 'Do you offer a free trial?',
    answer:
      'Yes! Start with our Free plan to explore all features. You get 5 localizations per month with up to 5 languages per request. Upgrade whenever you are ready.',
  },
];

export default function FAQSection() {
  // State to track which FAQ is open
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    // Section with white background
    <div id="faq" className="py-16 sm:py-20 md:py-24 lg:py-32 bg-white">
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>
          <p className="text-lg sm:text-xl text-gray-600">
            Everything you need to know about our localization service.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <Card
              key={idx}
              className="cursor-pointer hover:shadow-md transition-all duration-300 border-gray-200 overflow-hidden"
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                  <CardTitle className="text-base sm:text-lg text-left text-gray-900 font-semibold">
                    {faq.question}
                  </CardTitle>
                  {/* Chevron icon - rotates when open */}
                  <ChevronDown
                    className={`w-5 h-5 flex-shrink-0 text-purple-600 transition-transform duration-300 ${openIndex === idx ? 'transform rotate-180' : ''
                      }`}
                  />
                </div>
              </CardHeader>

              {/* Answer - slides down when open */}
              {openIndex === idx && (
                <CardContent className="pt-0 animate-in slide-in-from-top-2 duration-300">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12 p-8 bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl border border-purple-100">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
              <Mail className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <p className="text-gray-700 mb-3 font-medium">Still have questions?</p>
          <a
            href="mailto:support@example.com"
            className="text-purple-600 font-semibold hover:text-purple-700 transition-colors underline"
          >
            Contact our support team
          </a>
        </div>
      </div>
    </div>
  );
}
