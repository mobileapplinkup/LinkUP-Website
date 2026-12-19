import { useEffect, useState } from 'react';
import { Loader2, ShieldCheck } from 'lucide-react';
import Modal from './Modal.jsx';

const STRIPE_PUBLISHABLE_KEY = (import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '').trim();

const APPEARANCE = {
  theme: 'night',
  labels: 'auto',
  inputs: 'spaced',
  variables: {
    borderRadius: '4px',
    colorBackground: '#ffffff',
    colorDanger: '#df1b41',
    colorPrimary: '#0570de',
    colorSuccess: '#6300c7',
    colorText: '#30313d',
    fontFamily: 'default',
    fontSizeBase: '16px',
    spacingUnit: '4px',
  },
};

export default function StripeEmbeddedCheckoutModal({ session, onClose }) {
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!session?.clientSecret) return undefined;

    let cancelled = false;
    let formInstance = null;

    setFormError('');
    setLoading(true);

    if (!STRIPE_PUBLISHABLE_KEY || STRIPE_PUBLISHABLE_KEY === 'pk_test_...') {
      setLoading(false);
      setFormError('Stripe publishable key is not configured yet. Set VITE_STRIPE_PUBLISHABLE_KEY in .env.');
      return undefined;
    }

    if (typeof window === 'undefined' || typeof window.Stripe !== 'function') {
      setLoading(false);
      setFormError('Stripe.js failed to load. Please refresh the page and try again.');
      return undefined;
    }

    (async () => {
      try {
        const stripe = window.Stripe(STRIPE_PUBLISHABLE_KEY);
        const clientSecret = Promise.resolve(session.clientSecret);
        const checkout = stripe.initCheckoutFormSdk({
          clientSecret,
          appearance: APPEARANCE,
        });

        const form = checkout.createForm({ layout: 'expanded' });
        formInstance = form;
        form.mount('#checkout-form');

        const loadActionsResult = await checkout.loadActions();
        if (cancelled) return;

        setLoading(false);
        if (loadActionsResult.type === 'success') {
          form.on('confirm', async (event) => {
            setFormError('');
            try {
              const result = await loadActionsResult.actions.confirm({ formConfirmEvent: event });
              if (!cancelled && result?.type === 'error') {
                setFormError(result.error?.message || 'Payment confirmation failed. Please check your details.');
              }
            } catch (error) {
              console.error('Payment confirmation error:', error);
              if (!cancelled) {
                setFormError(error?.message || 'Payment confirmation error. Please try again.');
              }
            }
          });
        } else if (loadActionsResult.type === 'error') {
          setFormError(loadActionsResult.error?.message || 'Could not initialize payment form.');
        }
      } catch (err) {
        console.error('Stripe Embedded Checkout init error:', err);
        if (!cancelled) {
          setLoading(false);
          setFormError(err?.message || 'Could not load Stripe payment form. Please try again.');
        }
      }
    })();

    return () => {
      cancelled = true;
      if (formInstance) {
        try {
          if (typeof formInstance.unmount === 'function') formInstance.unmount();
          if (typeof formInstance.destroy === 'function') formInstance.destroy();
        } catch {
          // ignore cleanup error on unmount
        }
      }
    };
  }, [session?.clientSecret]);

  return (
    <Modal
      open={Boolean(session)}
      onClose={onClose}
      title={session?.title || 'Complete Checkout'}
      wide
    >
      <div className="space-y-4">
        {session?.subtitle && (
          <p className="text-sm text-linkup-muted">{session.subtitle}</p>
        )}

        {formError && (
          <div
            role="alert"
            className="rounded-2xl border border-linkup-error/40 bg-linkup-error/10 px-4 py-3 text-sm text-red-300"
          >
            {formError}
          </div>
        )}

        <div className="relative min-h-[260px] rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          {loading && (
            <div className="flex items-center justify-center gap-2 py-12 text-sm text-linkup-muted">
              <Loader2 size={18} className="animate-spin text-linkup-cyan" />
              <span>Loading secure Stripe checkout form…</span>
            </div>
          )}
          <div id="checkout-form" />
        </div>

        <p className="flex items-center justify-center gap-1.5 text-center text-xs text-linkup-muted">
          <ShieldCheck size={14} className="shrink-0 text-linkup-success" />
          Secured by Stripe Embedded Checkout · Credits instantly to your LinkUp account
        </p>
      </div>
    </Modal>
  );
}
