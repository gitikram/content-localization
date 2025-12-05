'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { useSubscription } from '@/hooks/useSubscription';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SUBSCRIPTION_PLANS } from '@/lib/subscriptions';
import { Check, AlertCircle } from 'lucide-react';

export default function SubscriptionPage() {
  const { subscription, loading } = useSubscription();

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center py-12">
          <p className="text-muted-foreground">Loading subscription details...</p>
        </div>
      </DashboardLayout>
    );
  }

  const currentPlan = (subscription?.plan || 'free') as 'free' | 'starter' | 'pro' | 'enterprise';
  const planDetails = SUBSCRIPTION_PLANS[currentPlan];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Subscription</h1>
          <p className="text-muted-foreground mt-2">
            Manage your subscription and billing
          </p>
        </div>

        {/* Current Plan */}
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl">{planDetails.name} Plan</CardTitle>
                <CardDescription className="mt-2">
                  {subscription?.status === 'active' ? (
                    <span className="flex items-center gap-2 text-green-600">
                      <Check className="h-4 w-4" />
                      Your subscription is active
                    </span>
                  ) : (
                    <span className="flex items-center gap-2 text-yellow-600">
                      <AlertCircle className="h-4 w-4" />
                      Status: {subscription?.status}
                    </span>
                  )}
                </CardDescription>
              </div>
              <Badge className="text-lg px-4 py-2">{planDetails.price === 0 ? 'Free' : `$${planDetails.price}/mo`}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-muted-foreground">Next Billing Date</p>
                <p className="text-lg font-semibold mt-2">
                  {subscription?.currentPeriodEnd
                    ? new Date(subscription.currentPeriodEnd).toLocaleDateString()
                    : 'N/A'}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Billing Cycle</p>
                <p className="text-lg font-semibold mt-2">Monthly</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Auto-renewal</p>
                <p className="text-lg font-semibold mt-2 text-green-600">Enabled</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Plan Features */}
        <Card>
          <CardHeader>
            <CardTitle>Plan Features</CardTitle>
            <CardDescription>What's included in your current plan</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-4">Features</h3>
                <ul className="space-y-2">
                  {planDetails.features.slice(0, 5).map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Usage Limits</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <span className="text-muted-foreground">Localizations:</span>{' '}
                    <span className="font-semibold">
                      {planDetails.limits.monthlyLocalizations === -1
                        ? 'Unlimited'
                        : planDetails.limits.monthlyLocalizations}
                    </span>
                  </li>
                  <li>
                    <span className="text-muted-foreground">Tokens/month:</span>{' '}
                    <span className="font-semibold">
                      {planDetails.limits.monthlyTokens === -1
                        ? 'Unlimited'
                        : `${(planDetails.limits.monthlyTokens / 1000000).toFixed(1)}M`}
                    </span>
                  </li>
                  <li>
                    <span className="text-muted-foreground">Max languages:</span>{' '}
                    <span className="font-semibold">
                      {planDetails.limits.maxLanguagesPerRequest}
                    </span>
                  </li>
                  <li>
                    <span className="text-muted-foreground">Storage:</span>{' '}
                    <span className="font-semibold">
                      {planDetails.limits.storageGB === -1
                        ? 'Unlimited'
                        : `${planDetails.limits.storageGB}GB`}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upgrade/Downgrade */}
        {currentPlan !== 'enterprise' && (
          <Card>
            <CardHeader>
              <CardTitle>Upgrade Your Plan</CardTitle>
              <CardDescription>
                Get more localizations and features with a higher tier
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {currentPlan !== 'starter' && (
                  <Button variant="outline" className="w-full">
                    Upgrade to Starter
                  </Button>
                )}
                {currentPlan !== 'pro' && (
                  <Button className="w-full">
                    Upgrade to Pro
                  </Button>
                )}
                <Button variant="outline" className="w-full">
                  Contact Sales (Enterprise)
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Billing History */}
        <Card>
          <CardHeader>
            <CardTitle>Billing History</CardTitle>
            <CardDescription>Your recent invoices and payments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { date: '2024-01-01', amount: '$29.00', status: 'Paid' },
                { date: '2023-12-01', amount: '$29.00', status: 'Paid' },
                { date: '2023-11-01', amount: '$29.00', status: 'Paid' },
              ].map((invoice, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-muted rounded-lg"
                >
                  <div>
                    <p className="font-medium">{invoice.date}</p>
                    <p className="text-sm text-muted-foreground">{invoice.amount}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{invoice.status}</Badge>
                    <Button variant="ghost" size="sm">
                      Download
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Cancel Subscription */}
        {currentPlan !== 'free' && (
          <Card className="border-red-200">
            <CardHeader>
              <CardTitle className="text-red-600">Danger Zone</CardTitle>
              <CardDescription>
                Cancel your subscription or delete your account
              </CardDescription>
            </CardHeader>
            <CardContent className="flex gap-3">
              <Button variant="outline">Cancel Subscription</Button>
              <Button variant="destructive">Delete Account</Button>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
