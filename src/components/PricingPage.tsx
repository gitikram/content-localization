'use client';

import { useState } from 'react';
import { SUBSCRIPTION_PLANS, formatPrice, getYearlyDiscount } from '@/lib/subscriptions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    { key: 'free', name: 'Free' },
    { key: 'starter', name: 'Starter' },
    { key: 'pro', name: 'Pro' },
    { key: 'enterprise', name: 'Enterprise' },
  ] as const;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12 px-4">
      <div className="container max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Choose the perfect plan for your localization needs
          </p>

          {/* Billing Toggle */}
          <div className="flex justify-center gap-4 mb-12">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                billingCycle === 'monthly'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                billingCycle === 'yearly'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              Yearly <span className="text-xs ml-2">(Save 20%)</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {plans.map((plan) => {
            const planData = SUBSCRIPTION_PLANS[plan.key as keyof typeof SUBSCRIPTION_PLANS];
            const displayPrice =
              billingCycle === 'yearly' && planData.price > 0
                ? getYearlyDiscount(planData.price)
                : planData.price;

            const isPopular = plan.key === 'pro';

            return (
              <Card
                key={plan.key}
                className={`relative flex flex-col ${
                  isPopular ? 'ring-2 ring-primary md:scale-105' : ''
                }`}
              >
                {isPopular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <CardHeader>
                  <CardTitle>{planData.name}</CardTitle>
                  <CardDescription>{planData.description}</CardDescription>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col">
                  {/* Price */}
                  <div className="mb-6">
                    {planData.price === 0 ? (
                      <div className="text-3xl font-bold">Free</div>
                    ) : plan.key === 'enterprise' ? (
                      <div className="text-3xl font-bold">Custom</div>
                    ) : (
                      <>
                        <div className="text-3xl font-bold">${displayPrice}</div>
                        <p className="text-sm text-muted-foreground">
                          {billingCycle === 'yearly' ? 'per year' : 'per month'}
                        </p>
                      </>
                    )}
                  </div>

                  {/* CTA Button */}
                  <Button
                    className="w-full mb-6"
                    variant={isPopular ? 'default' : 'outline'}
                  >
                    {plan.key === 'free'
                      ? 'Get Started'
                      : plan.key === 'enterprise'
                      ? 'Contact Sales'
                      : 'Subscribe Now'}
                  </Button>

                  {/* Features */}
                  <div className="space-y-3 flex-1">
                    <p className="text-sm font-medium text-muted-foreground mb-4">
                      What's included:
                    </p>
                    {planData.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Limits */}
                  <div className="mt-6 pt-6 border-t space-y-2 text-xs text-muted-foreground">
                    {planData.limits.monthlyLocalizations === -1 ? (
                      <p>✓ Unlimited localizations</p>
                    ) : (
                      <p>
                        {planData.limits.monthlyLocalizations} localizations/month
                      </p>
                    )}
                    {planData.limits.monthlyTokens === -1 ? (
                      <p>✓ Unlimited tokens</p>
                    ) : (
                      <p>
                        {(planData.limits.monthlyTokens / 1000000).toFixed(1)}M tokens/month
                      </p>
                    )}
                    <p>
                      Up to {planData.limits.maxLanguagesPerRequest} languages per request
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              {
                q: 'Can I change my plan anytime?',
                a: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.',
              },
              {
                q: 'What happens if I exceed my token limit?',
                a: 'We will notify you when you are approaching your limit. You can upgrade your plan or purchase additional tokens.',
              },
              {
                q: 'Is there a free trial?',
                a: 'Yes! Start with our Free plan to explore all features. Upgrade whenever you are ready.',
              },
              {
                q: 'Do you offer refunds?',
                a: 'We offer a 30-day money-back guarantee if you are not satisfied with our service.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-card p-4 rounded-lg border">
                <h3 className="font-medium mb-2">{item.q}</h3>
                <p className="text-sm text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
