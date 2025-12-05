import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { createUserClient } from '@/lib/supabaseServer';

/**
 * GET /api/subscription
 * Fetch current user's subscription details
 */
export async function GET(request: NextRequest) {
  try {
    // Get the authorization header
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Unauthorized: Missing or invalid authorization header' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);

    // Verify the token with Supabase
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized: Invalid token' },
        { status: 401 }
      );
    }

    // Use user-bound client for RLS-aware queries
    const db = createUserClient(token);

    // Fetch subscription from database
    const { data: subscription, error: subscriptionError } = await db
      .from('subscriptions')
      .select('*')
      .eq('user_id', user.id)
      .single();

    if (subscriptionError && subscriptionError.code !== 'PGRST116') {
      console.error('Error fetching subscription:', subscriptionError);
      return NextResponse.json(
        { error: 'Failed to fetch subscription' },
        { status: 500 }
      );
    }

    // If no subscription, return free plan
    if (!subscription) {
      return NextResponse.json({
        subscription: {
          plan: 'free',
          status: 'active',
          currentPeriodStart: new Date().toISOString(),
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          lemonSqueezyId: null,
        },
      });
    }

    return NextResponse.json({
      subscription: {
        plan: subscription.plan_name || 'free',
        status: subscription.status,
        currentPeriodStart: subscription.started_at,
        currentPeriodEnd: subscription.expires_at,
        lemonSqueezyId: subscription.lemon_squeezy_subscription_id,
      },
    });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Mark this route as dynamic due to usage of request headers for auth
export const dynamic = 'force-dynamic';
