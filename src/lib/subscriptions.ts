/**
 * Subscription Plans Configuration
 * Define all available subscription tiers with their features and limits
 */

export type SubscriptionPlan = 'free' | 'starter' | 'pro' | 'enterprise';

export interface PlanFeatures {
  name: string;
  description: string;
  price: number; // in USD per month
  billingCycle: 'monthly' | 'yearly';
  features: string[];
  limits: {
    monthlyLocalizations: number; // -1 for unlimited
    monthlyTokens: number; // -1 for unlimited
    maxLanguagesPerRequest: number;
    storageGB: number;
    apiCallsPerMinute: number;
  };
  support: 'email' | 'email_priority' | '24/7_priority';
  customization: boolean;
  webhooks: boolean;
  apiAccess: boolean;
}

export const SUBSCRIPTION_PLANS: Record<SubscriptionPlan, PlanFeatures> = {
  free: {
    name: 'Free',
    description: 'Perfect for getting started',
    price: 0,
    billingCycle: 'monthly',
    features: [
      '5 localizations per month',
      'Up to 5 languages per request',
      '10,000 tokens per month',
      '1 GB storage',
      'Email support',
      'Community access',
    ],
    limits: {
      monthlyLocalizations: 5,
      monthlyTokens: 10000,
      maxLanguagesPerRequest: 5,
      storageGB: 1,
      apiCallsPerMinute: 10,
    },
    support: 'email',
    customization: false,
    webhooks: false,
    apiAccess: false,
  },
  starter: {
    name: 'Starter',
    description: 'For small businesses and freelancers',
    price: 29,
    billingCycle: 'monthly',
    features: [
      '100 localizations per month',
      'Up to 20 languages per request',
      '500,000 tokens per month',
      '10 GB storage',
      'Priority email support',
      'Localization history',
      'Project management',
      'Basic analytics',
    ],
    limits: {
      monthlyLocalizations: 100,
      monthlyTokens: 500000,
      maxLanguagesPerRequest: 20,
      storageGB: 10,
      apiCallsPerMinute: 30,
    },
    support: 'email_priority',
    customization: false,
    webhooks: false,
    apiAccess: true,
  },
  pro: {
    name: 'Pro',
    description: 'For growing e-commerce businesses',
    price: 99,
    billingCycle: 'monthly',
    features: [
      'Unlimited localizations',
      'All 90+ languages',
      '5,000,000 tokens per month',
      '100 GB storage',
      '24/7 priority support',
      'Advanced analytics',
      'Team collaboration (up to 5 users)',
      'Custom branding',
      'Webhooks & API access',
      'Shopify integration',
      'WooCommerce integration',
    ],
    limits: {
      monthlyLocalizations: -1,
      monthlyTokens: 5000000,
      maxLanguagesPerRequest: 90,
      storageGB: 100,
      apiCallsPerMinute: 100,
    },
    support: '24/7_priority',
    customization: true,
    webhooks: true,
    apiAccess: true,
  },
  enterprise: {
    name: 'Enterprise',
    description: 'For large-scale operations',
    price: 0, // Custom pricing
    billingCycle: 'yearly',
    features: [
      'Unlimited everything',
      'All 90+ languages',
      'Unlimited tokens',
      'Unlimited storage',
      '24/7 dedicated support',
      'Dedicated account manager',
      'Custom integrations',
      'White-label solution',
      'Advanced security features',
      'SLA guarantee',
      'Priority feature requests',
      'Unlimited team members',
    ],
    limits: {
      monthlyLocalizations: -1,
      monthlyTokens: -1,
      maxLanguagesPerRequest: 90,
      storageGB: -1,
      apiCallsPerMinute: -1,
    },
    support: '24/7_priority',
    customization: true,
    webhooks: true,
    apiAccess: true,
  },
};

/**
 * Get plan by name
 */
export function getPlan(planName: SubscriptionPlan): PlanFeatures {
  return SUBSCRIPTION_PLANS[planName];
}

/**
 * Check if user has exceeded limits
 */
export function checkUsageLimits(
  plan: SubscriptionPlan,
  currentUsage: {
    monthlyLocalizations: number;
    monthlyTokens: number;
    languagesRequested: number;
  }
): { allowed: boolean; reason?: string } {
  const planLimits = SUBSCRIPTION_PLANS[plan].limits;

  // Check monthly localizations
  if (
    planLimits.monthlyLocalizations !== -1 &&
    currentUsage.monthlyLocalizations >= planLimits.monthlyLocalizations
  ) {
    return {
      allowed: false,
      reason: `You have reached your monthly localization limit of ${planLimits.monthlyLocalizations}. Upgrade your plan to continue.`,
    };
  }

  // Check monthly tokens
  if (
    planLimits.monthlyTokens !== -1 &&
    currentUsage.monthlyTokens >= planLimits.monthlyTokens
  ) {
    return {
      allowed: false,
      reason: `You have reached your monthly token limit of ${planLimits.monthlyTokens}. Upgrade your plan to continue.`,
    };
  }

  // Check max languages per request
  if (
    planLimits.maxLanguagesPerRequest !== -1 &&
    currentUsage.languagesRequested > planLimits.maxLanguagesPerRequest
  ) {
    return {
      allowed: false,
      reason: `Your plan allows up to ${planLimits.maxLanguagesPerRequest} languages per request. You requested ${currentUsage.languagesRequested}.`,
    };
  }

  return { allowed: true };
}

/**
 * Format price for display
 */
export function formatPrice(price: number, plan: SubscriptionPlan): string {
  if (price === 0) {
    return 'Free';
  }
  if (plan === 'enterprise') {
    return 'Custom Pricing';
  }
  return `$${price}/month`;
}

/**
 * Get yearly discount
 */
export function getYearlyDiscount(monthlyPrice: number): number {
  // 20% discount for yearly billing
  return Math.round(monthlyPrice * 12 * 0.8);
}
