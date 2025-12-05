/**
 * Lemon Squeezy Payment Integration
 * Handles subscription management and payment processing
 */

const LEMON_SQUEEZY_API_KEY = process.env.LEMON_SQUEEZY_API_KEY;
const LEMON_SQUEEZY_STORE_ID = process.env.LEMON_SQUEEZY_STORE_ID;
const LEMON_SQUEEZY_API_URL = 'https://api.lemonsqueezy.com/v1';

if (!LEMON_SQUEEZY_API_KEY) {
  console.warn('LEMON_SQUEEZY_API_KEY is not configured');
}

if (!LEMON_SQUEEZY_STORE_ID) {
  console.warn('LEMON_SQUEEZY_STORE_ID is not configured');
}

/**
 * Lemon Squeezy API request helper
 */
async function lemonSqueezyRequest(
  endpoint: string,
  options: RequestInit = {}
): Promise<any> {
  const url = `${LEMON_SQUEEZY_API_URL}${endpoint}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      'Accept': 'application/vnd.api+json',
      'Content-Type': 'application/vnd.api+json',
      'Authorization': `Bearer ${LEMON_SQUEEZY_API_KEY}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Lemon Squeezy API error: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Create a checkout URL for a subscription plan
 */
export async function createCheckoutUrl(
  planVariantId: string,
  customerEmail: string,
  customData?: Record<string, any>
): Promise<string> {
  try {
    const response = await lemonSqueezyRequest('/checkouts', {
      method: 'POST',
      body: JSON.stringify({
        data: {
          type: 'checkouts',
          attributes: {
            checkout_data: {
              email: customerEmail,
              custom: customData || {},
            },
          },
          relationships: {
            store: {
              data: {
                type: 'stores',
                id: LEMON_SQUEEZY_STORE_ID,
              },
            },
            variant: {
              data: {
                type: 'variants',
                id: planVariantId,
              },
            },
          },
        },
      }),
    });

    return response.data.attributes.url;
  } catch (error) {
    console.error('Error creating checkout URL:', error);
    throw error;
  }
}

/**
 * Get subscription details
 */
export async function getSubscription(subscriptionId: string): Promise<any> {
  try {
    const response = await lemonSqueezyRequest(
      `/subscriptions/${subscriptionId}`
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching subscription:', error);
    throw error;
  }
}

/**
 * Cancel a subscription
 */
export async function cancelSubscription(subscriptionId: string): Promise<void> {
  try {
    await lemonSqueezyRequest(`/subscriptions/${subscriptionId}`, {
      method: 'DELETE',
    });
  } catch (error) {
    console.error('Error canceling subscription:', error);
    throw error;
  }
}

/**
 * Get customer details
 */
export async function getCustomer(customerId: string): Promise<any> {
  try {
    const response = await lemonSqueezyRequest(`/customers/${customerId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching customer:', error);
    throw error;
  }
}

/**
 * Update subscription plan (upgrade/downgrade)
 */
export async function updateSubscriptionPlan(
  subscriptionId: string,
  variantId: string
): Promise<any> {
  try {
    const response = await lemonSqueezyRequest(
      `/subscriptions/${subscriptionId}`,
      {
        method: 'PATCH',
        body: JSON.stringify({
          data: {
            type: 'subscriptions',
            id: subscriptionId,
            attributes: {
              variant_id: variantId,
            },
          },
        }),
      }
    );
    return response.data;
  } catch (error) {
    console.error('Error updating subscription plan:', error);
    throw error;
  }
}

/**
 * Verify webhook signature
 */
export function verifyWebhookSignature(
  payload: string,
  signature: string,
  secret: string
): boolean {
  const crypto = require('crypto');
  const hash = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');
  return hash === signature;
}

/**
 * Lemon Squeezy webhook event types
 */
export type WebhookEventType =
  | 'subscription_created'
  | 'subscription_updated'
  | 'subscription_cancelled'
  | 'subscription_expired'
  | 'subscription_resumed'
  | 'subscription_paused'
  | 'order_created'
  | 'order_refunded'
  | 'license_key_created'
  | 'license_key_updated';

export interface WebhookPayload {
  meta: {
    event_name: WebhookEventType;
    webhook_id: string;
    custom_data: Record<string, any>;
  };
  data: {
    type: string;
    id: string;
    attributes: Record<string, any>;
    relationships?: Record<string, any>;
  };
}

/**
 * Plan variant IDs (these need to be configured in Lemon Squeezy)
 * Update these with your actual variant IDs from Lemon Squeezy
 */
export const PLAN_VARIANT_IDS = {
  starter_monthly: process.env.LEMON_SQUEEZY_STARTER_MONTHLY_ID || '',
  starter_yearly: process.env.LEMON_SQUEEZY_STARTER_YEARLY_ID || '',
  pro_monthly: process.env.LEMON_SQUEEZY_PRO_MONTHLY_ID || '',
  pro_yearly: process.env.LEMON_SQUEEZY_PRO_YEARLY_ID || '',
  enterprise: process.env.LEMON_SQUEEZY_ENTERPRISE_ID || '',
};
