import { useCallback } from 'react';
import { initStripe, initPaymentSheet, presentPaymentSheet } from '@stripe/stripe-react-native';

export type CheckoutResult =
  | { status: 'paid' }
  | { status: 'cancelled' }
  | { status: 'failed'; message: string };

/**
 * Shows Stripe's payment sheet for a PaymentIntent created by our backend.
 * Card details go straight from the sheet to Stripe; this app and our server
 * never see them. The server confirms the result with Stripe afterwards.
 */
export function useStripeCheckout() {
  return useCallback(
    async (p: { clientSecret: string; publishableKey: string }): Promise<CheckoutResult> => {
      await initStripe({
        publishableKey: p.publishableKey,
        urlScheme: 'houseops',
      });
      const init = await initPaymentSheet({
        paymentIntentClientSecret: p.clientSecret,
        merchantDisplayName: 'HouseOps',
        returnURL: 'houseops://stripe-redirect',
      });
      if (init.error) return { status: 'failed', message: init.error.message };

      const result = await presentPaymentSheet();
      if (!result.error) return { status: 'paid' };
      if (result.error.code === 'Canceled') return { status: 'cancelled' };
      return { status: 'failed', message: result.error.message };
    },
    [],
  );
}
