'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useSubscription } from '@/hooks/useSubscription';
import DashboardLayout from '@/components/DashboardLayout';
import LocalizationForm from '@/components/LocalizationForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart3, Zap, Globe, TrendingUp, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { isAuthenticated, loading, user } = useAuth();
  const { subscription, loading: subLoading } = useSubscription();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  // Mock stats - in production, fetch from API
  const stats = [
    {
      label: 'Total Localizations',
      value: '24',
      icon: Globe,
      color: 'bg-blue-500/20',
      iconColor: 'text-blue-600',
    },
    {
      label: 'This Month',
      value: '8',
      icon: BarChart3,
      color: 'bg-purple-500/20',
      iconColor: 'text-purple-600',
    },
    {
      label: 'Languages Used',
      value: '12',
      icon: Zap,
      color: 'bg-green-500/20',
      iconColor: 'text-green-600',
    },
    {
      label: 'Tokens Used',
      value: '45.2K',
      icon: TrendingUp,
      color: 'bg-orange-500/20',
      iconColor: 'text-orange-600',
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">
            {(() => {
              const email = user?.email;
              const display = email ? email.split('@')[0] : 'User';
              return `Welcome back, ${display}`;
            })()}
          </h1>
          <p className="text-muted-foreground mt-2">
            Localize your content for global markets instantly
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Card key={idx}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold mt-2">{stat.value}</p>
                    </div>
                    <div className={`${stat.color} p-3 rounded-lg`}>
                      <Icon className={`w-6 h-6 ${stat.iconColor}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Plan Status */}
        {subscription && !subLoading && (
          <Card className="border-blue-200 bg-blue-50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Current Plan: {subscription.plan.toUpperCase()}</CardTitle>
                  <CardDescription>
                    {subscription.status === 'active'
                      ? 'Your subscription is active'
                      : `Status: ${subscription.status}`}
                  </CardDescription>
                </div>
                <Link href="/dashboard/subscription">
                  <Button variant="outline">Manage Plan</Button>
                </Link>
              </div>
            </CardHeader>
          </Card>
        )}

        {/* Localization Form */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Localize New Content</h2>
          <LocalizationForm />
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="text-lg">View History</CardTitle>
              <CardDescription>See all your past localizations</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/dashboard/history">
                <Button variant="outline" className="w-full">
                  View All
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="text-lg">Manage Projects</CardTitle>
              <CardDescription>Organize your localizations by project</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/dashboard/projects">
                <Button variant="outline" className="w-full">
                  Go to Projects
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="text-lg">Account Settings</CardTitle>
              <CardDescription>Manage your account and preferences</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/dashboard/settings">
                <Button variant="outline" className="w-full">
                  Settings
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
