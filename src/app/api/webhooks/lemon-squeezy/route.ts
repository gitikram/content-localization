import { NextRequest, NextResponse } from 'next/server';
import { verifyWebhookSignature, WebhookPayload } from '@/lib/lemon-squeezy';
import { createAdminClient } from '@/lib/supabaseServer';

export const runtime = 'nodejs';

const admin = createAdminClient();

const WEBHOOK_SECRET = process.env.LEMON_SQUEEZY_WEBHOOK_SECRET || '';

/**
 * POST /api/webhooks/lemon-squeezy
 * Handle Lemon Squeezy webhook events
 */
export async function POST(request: NextRequest) {
  try {
    // Get the raw body for signature verification
    const body = await request.text();
    const signature = request.headers.get('X-Signature') || '';

    // Verify webhook signature
    if (!verifyWebhookSignature(body, signature, WEBHOOK_SECRET)) {
      console.warn('Invalid webhook signature');
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 401 }
      );
    }

    // Parse the payload
    const payload: WebhookPayload = JSON.parse(body);
    const eventType = payload.meta.event_name;
    const customData = payload.meta.custom_data || {};
    const userId = customData.user_id;

    console.log(`Processing webhook event: ${eventType}`);

    // Handle different event types
    switch (eventType) {
      case 'subscription_created':
        await handleSubscriptionCreated(payload, userId);
        break;

      case 'subscription_updated':
        await handleSubscriptionUpdated(payload, userId);
        break;

      case 'subscription_cancelled':
        await handleSubscriptionCancelled(payload, userId);
        break;

      case 'subscription_expired':
        await handleSubscriptionExpired(payload, userId);
        break;

      case 'subscription_resumed':
        await handleSubscriptionResumed(payload, userId);
        break;

      default:
        console.log(`Unhandled event type: ${eventType}`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Webhook processing error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * Handle subscription created event
 */
async function handleSubscriptionCreated(
  payload: WebhookPayload,
  userId: string
) {
  const attributes = payload.data.attributes;
  const lemonSqueezySubscriptionId = payload.data.id;

  // Determine plan from variant
  const plan = determinePlanFromVariant(attributes.variant_id);

  // Update user subscription in database (aligned with schema)
  const { error } = await admin
    .from('subscriptions')
    .upsert(
      {
        user_id: userId,
        lemon_squeezy_subscription_id: lemonSqueezySubscriptionId,
        lemon_squeezy_customer_id: attributes.customer_id || null,
        lemon_squeezy_order_id: attributes.first_order_id || null,
        plan_name: plan,
        plan_price: attributes.price || null,
        billing_cycle: attributes.billing_interval || null,
        status: 'active',
        started_at: attributes.starts_at ? new Date(attributes.starts_at).toISOString() : null,
        expires_at: attributes.renews_at ? new Date(attributes.renews_at).toISOString() : null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id' }
    );

  if (error) {
    console.error('Error updating subscription:', error);
    throw error;
  }

  console.log(`Subscription created for user ${userId} with plan ${plan}`);
}

/**
 * Handle subscription updated event
 */
async function handleSubscriptionUpdated(
  payload: WebhookPayload,
  userId: string
) {
  const attributes = payload.data.attributes;
  const plan = determinePlanFromVariant(attributes.variant_id);

  const { error } = await admin
    .from('subscriptions')
    .update({
      plan_name: plan,
      plan_price: attributes.price || null,
      billing_cycle: attributes.billing_interval || null,
      status: attributes.status || 'active',
      started_at: attributes.starts_at ? new Date(attributes.starts_at).toISOString() : null,
      expires_at: attributes.renews_at ? new Date(attributes.renews_at).toISOString() : null,
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId);

  if (error) {
    console.error('Error updating subscription:', error);
    throw error;
  }

  console.log(`Subscription updated for user ${userId}`);
}

/**
 * Handle subscription cancelled event
 */
async function handleSubscriptionCancelled(
  payload: WebhookPayload,
  userId: string
) {
  const { error } = await admin
    .from('subscriptions')
    .update({
      status: 'cancelled',
      cancelled_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId);

  if (error) {
    console.error('Error cancelling subscription:', error);
    throw error;
  }

  console.log(`Subscription cancelled for user ${userId}`);
}

/**
 * Handle subscription expired event
 */
async function handleSubscriptionExpired(
  payload: WebhookPayload,
  userId: string
) {
  const { error } = await admin
    .from('subscriptions')
    .update({
      status: 'expired',
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId);

  if (error) {
    console.error('Error expiring subscription:', error);
    throw error;
  }

  console.log(`Subscription expired for user ${userId}`);
}

/**
 * Handle subscription resumed event
 */
async function handleSubscriptionResumed(
  payload: WebhookPayload,
  userId: string
) {
  const attributes = payload.data.attributes;

  const { error } = await admin
    .from('subscriptions')
    .update({
      status: 'active',
      expires_at: attributes.renews_at ? new Date(attributes.renews_at).toISOString() : null,
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId);

  if (error) {
    console.error('Error resuming subscription:', error);
    throw error;
  }

  console.log(`Subscription resumed for user ${userId}`);
}

// Note: order events are ignored here because no 'orders' table exists in schema

/**
 * Determine plan from Lemon Squeezy variant ID
 */
function determinePlanFromVariant(variantId: string): string {
  // This mapping should match your Lemon Squeezy variant IDs
  const variantToPlan: Record<string, string> = {
    [process.env.LEMON_SQUEEZY_STARTER_MONTHLY_ID || '']: 'starter',
    [process.env.LEMON_SQUEEZY_STARTER_YEARLY_ID || '']: 'starter',
    [process.env.LEMON_SQUEEZY_PRO_MONTHLY_ID || '']: 'pro',
    [process.env.LEMON_SQUEEZY_PRO_YEARLY_ID || '']: 'pro',
    [process.env.LEMON_SQUEEZY_ENTERPRISE_ID || '']: 'enterprise',
  };

  return variantToPlan[variantId] || 'free';
}
