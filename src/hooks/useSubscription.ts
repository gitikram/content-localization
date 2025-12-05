'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { SubscriptionPlan } from '@/lib/subscriptions';

interface SubscriptionData {
  plan: SubscriptionPlan;
  status: 'active' | 'cancelled' | 'expired' | 'pending';
  currentPeriodStart: string;
  currentPeriodEnd: string;
  lemonSqueezyId: string;
}

export function useSubscription() {
  const { session } = useAuth();
  const [subscription, setSubscription] = useState<SubscriptionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!session?.access_token) {
      setLoading(false);
      return;
    }

    const fetchSubscription = async () => {
      try {
        const response = await fetch('/api/subscription', {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch subscription');
        }

        const data = await response.json();
        setSubscription(data.subscription || null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        // Default to free plan if no subscription found
        setSubscription({
          plan: 'free',
          status: 'active',
          currentPeriodStart: new Date().toISOString(),
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          lemonSqueezyId: '',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchSubscription();
  }, [session?.access_token]);

  return {
    subscription,
    loading,
    error,
    isActive: subscription?.status === 'active',
    isPro: subscription?.plan === 'pro',
    isEnterprise: subscription?.plan === 'enterprise',
  };
}
