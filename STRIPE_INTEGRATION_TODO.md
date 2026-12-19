# Stripe Embedded Checkout Integration TODO

This file is the single source of truth for remaining setup steps to activate **Stripe Embedded Checkout Form** (`ui_mode: "form"`, API version `2026-03-25.dahlia`) across the LinkUp website and Firebase Cloud Functions backend.

---

## Values to Replace

The following values are placeholders and must be updated before going live.

**Files containing placeholders:**
- [.env](.env) (gitignored local file — also add `VITE_STRIPE_PUBLISHABLE_KEY` to your GitHub Actions / hosting build environment variables)

| Field | Current Value | What to Set |
|-------|--------------|-------------|
| `VITE_STRIPE_PUBLISHABLE_KEY` | `pk_test_...` | Your real Stripe Publishable Key from [Stripe Dashboard → API Keys](https://dashboard.stripe.com/apikeys) (`pk_test_...` for test mode or `pk_live_...` for production). Must keep the `VITE_` prefix for Vite client builds. |

> **Note on `sample_only` Checkout Session parameters (`mode`, `return_url`, `line_items`):**
> All three server-side session builders in `voiceroom/functions/src/purchases/web_checkout.js` (`createWebTokenCheckout`, `createWebDiamondCheckout`, `createWebVipCheckout`) already use real, server-authoritative values from `functions/src/catalog/products.js` (`mode: "payment"` / `"subscription"`, dynamic `price_data` `line_items`, and `return_url` pointing back to `https://linkupmobile.xyz/?topup=success...#topup` or `https://linkupmobile.xyz/?vip=success...#pricing`). No placeholder `price_...` IDs were inserted.

---

## Configured Parameters

These parameters were configured in Checkout Studio and are already set correctly on every Checkout Session creation call (`buildCheckoutSessionParams`, `buildDiamondCheckoutSessionParams`, `buildVipCheckoutSessionParams`).

**Files containing these parameters:**
- `../voiceroom/functions/src/purchases/web_checkout.js`
- [src/components/StripeEmbeddedCheckoutModal.jsx](src/components/StripeEmbeddedCheckoutModal.jsx)
- [index.html](index.html)

| Parameter | Value |
|-----------|-------|
| `ui_mode` | `"form"` |
| `billing_address_collection` | `"auto"` |
| `phone_number_collection` | `{ enabled: false }` |
| `automatic_tax` | `{ enabled: true }` |
| `payment_method_collection` | `"always"` *(subscription sessions only, per Stripe API rule)* |
| `submit_type` | `"auto"` |
| `saved_payment_method_options` | `{ payment_method_save: "enabled" }` |
| `integration_identifier` | `"custom_embedded_web_0001"` |
| Stripe API Version (server) | `"2026-03-25.dahlia"` |
| Stripe.js CDN (client) | `https://js.stripe.com/dahlia/stripe.js` |

---

## Setup and Next Steps

### 1. Environment Variables & Secrets
- **Website (Vite — client-side, `VITE_` prefix required):**
  - Local: set `VITE_STRIPE_PUBLISHABLE_KEY` in `.env` (already gitignored).
  - Production CI (`.github/workflows/deploy.yml` / GitHub Repository Secrets): add `VITE_STRIPE_PUBLISHABLE_KEY` so Vite embeds it during `npm run build`.
- **Firebase Cloud Functions (server-side, NO `VITE_` prefix):**
  - Configure secrets in Firebase Functions (`firebase functions:secrets:set`):
    - `STRIPE_SECRET_KEY` (`sk_test_...` or `sk_live_...`)
    - `STRIPE_WEB_CHECKOUT_WEBHOOK_SECRET` (`whsec_...` from [Stripe Workbench → Webhooks](https://dashboard.stripe.com/workbench/webhooks))
  - Verify `WEB_APP_ORIGIN` points to `https://linkupmobile.xyz`.
  - When ready to deploy web checkout live, re-export `createWebTokenCheckout`, `createWebDiamondCheckout`, `createWebVipCheckout`, `createWebBillingPortalSession`, and `stripeWebCheckoutWebhook` in `voiceroom/functions/index.js` and run `firebase deploy --only functions`.

### 2. Dependencies
- **Server (`voiceroom/functions`)**: `stripe@23.0.1` is already installed and supports API version `2026-03-25.dahlia`.
- **Client (`linkup website`)**: Stripe.js is loaded directly from `https://js.stripe.com/dahlia/stripe.js` in [index.html](index.html) (never bundled or self-hosted, per PCI compliance).

### 3. Project Structure of New / Updated Files
- [index.html](index.html) — Loads `https://js.stripe.com/dahlia/stripe.js` in `<head>`.
- [src/components/StripeEmbeddedCheckoutModal.jsx](src/components/StripeEmbeddedCheckoutModal.jsx) — New modal hosting `#checkout-form`, `stripe.initCheckoutFormSdk({ clientSecret, appearance })`, `checkout.createForm({ layout: 'expanded' })`, and `loadActions().actions.confirm({ formConfirmEvent })`.
- [src/components/TokenStoreSection.jsx](src/components/TokenStoreSection.jsx) — Opens the embedded checkout modal with `client_secret` from `createWebTokenCheckout` and `createWebDiamondCheckout`.
- [src/components/PricingSection.jsx](src/components/PricingSection.jsx) — Opens the embedded checkout modal with `client_secret` from `createWebVipCheckout`.
- `../voiceroom/functions/src/purchases/web_checkout.js` — Updated all 3 Checkout Session builders to `ui_mode: "form"` with all Checkout Studio `fixed_by_ui` parameters and returning `{ ok: true, client_secret: session.client_secret, ... }`.

### 4. How the Integration Works (Flow Overview)
1. A signed-in LinkUp user clicks **Buy Now** (LT Tokens or Paid Diamonds) in `#topup` or **Get VIP / Get VIP-X** in `#pricing`.
2. The website calls the Firebase Callable Function (`createWebTokenCheckout`, `createWebDiamondCheckout`, or `createWebVipCheckout`).
3. Cloud Functions verifies the product in `functions/src/catalog/products.js`, creates a Stripe Checkout Session with `ui_mode: "form"` and all Checkout Studio parameters, and returns `{ client_secret }`.
4. [StripeEmbeddedCheckoutModal.jsx](src/components/StripeEmbeddedCheckoutModal.jsx) mounts the Stripe-hosted embedded payment form into `#checkout-form` using `stripe.initCheckoutFormSdk(...)`.
5. When the user submits payment, `form.on('confirm', ...)` calls `actions.confirm({ formConfirmEvent: event })`, Stripe processes payment, redirects to `return_url`, and `stripeWebCheckoutWebhook` fulfills LT Tokens, Paid Diamonds, or VIP/VIP-X directly into Firestore (`wallets/{uid}` / `users/{uid}`).

### 5. Testing Credit Card Numbers & Test Mode
Use Stripe test keys (`pk_test_...` / `sk_test_...`) and set `STRIPE_ALLOW_TEST_WEBHOOKS=true` in non-production environments to test webhook fulfillment.

| Scenario | Card Number | Exp | CVC |
|----------|-------------|-----|-----|
| Visa (Success) | `4242 4242 4242 4242` | Any future date | Any 3 digits |
| Mastercard (Success) | `5555 5555 5555 4444` | Any future date | Any 3 digits |
| 3D Secure Authentication | `4000 0025 0000 3155` | Any future date | Any 3 digits |
| Card Declined | `4000 0000 0000 0002` | Any future date | Any 3 digits |
| Insufficient Funds | `4000 0000 0000 9995` | Any future date | Any 3 digits |

### 6. Next Steps
- Enable **Stripe Tax** in your Stripe Dashboard (required because `automatic_tax: { enabled: true }` is active on every Checkout Session).
- Register your `stripeWebCheckoutWebhook` HTTPS endpoint in Stripe Dashboard for events:
  - `checkout.session.completed`
  - `checkout.session.async_payment_succeeded`
  - `invoice.paid`
  - `invoice.payment_failed`
  - `customer.subscription.updated`
  - `customer.subscription.deleted`
  - `charge.refunded`
  - `charge.dispute.created`
- Verify fulfillment & order tracking in Firestore (`purchases/`, `wallets/{uid}/ledger/`, and `users/{uid}`).

### Resources
- Stripe Support: https://support.stripe.com
- Stripe MCP & Developer Docs: https://docs.stripe.com/mcp
