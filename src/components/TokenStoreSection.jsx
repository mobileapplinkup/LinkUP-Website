import { useEffect, useState } from 'react';
import { httpsCallable } from 'firebase/functions';
import { CheckCircle2, CreditCard, Info, Loader2, LogIn, ShieldCheck, Sparkles } from 'lucide-react';
import { WEB_DIAMOND_PACKAGES, WEB_TOKEN_PACKAGES } from '../data/linkupData.js';
import { functions, isFirebaseConfigured } from '../lib/firebase.js';
import { useAuth } from '../context/AuthContext.jsx';
import { DiamondIcon, LinkTokenIcon, SectionHeader, fmt, fmtDiamonds } from './ui.jsx';
import StripeEmbeddedCheckoutModal from './StripeEmbeddedCheckoutModal.jsx';

export default function TokenStoreSection({ onOpenAuth }) {
  const { user, profile, tokens, diamonds, earnedDiamonds, paidDiamonds } = useAuth();
  const [currencyTab, setCurrencyTab] = useState(() =>
    window.location.hash === '#topup-diamonds' ? 'diamonds' : 'tokens',
  );
  const [busyId, setBusyId] = useState('');
  const [error, setError] = useState('');
  const [statusNotice, setStatusNotice] = useState(null);
  const [checkoutSession, setCheckoutSession] = useState(null);

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#topup-diamonds') {
        setCurrencyTab('diamonds');
        document.getElementById('topup')?.scrollIntoView({ behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const status = params.get('topup');
    if (status === 'success') {
      const addedDiamonds = Number(params.get('diamonds')) || 0;
      const addedTokens = Number(params.get('tokens')) || 0;
      if (addedDiamonds > 0) {
        setCurrencyTab('diamonds');
        setStatusNotice({
          type: 'success',
          text: `Payment received! ${fmt(addedDiamonds)} Diamonds are being credited to your wallet.`,
        });
      } else {
        setStatusNotice({
          type: 'success',
          text: addedTokens > 0
            ? `Payment received! ${fmt(addedTokens)} LT Tokens are being credited to your wallet.`
            : 'Payment received! Your purchase is being credited to your wallet.',
        });
      }
      window.history.replaceState(null, '', `${window.location.pathname}#topup`);
    } else if (status === 'cancel') {
      setStatusNotice({ type: 'cancel', text: 'Checkout was canceled. No charge was made.' });
      window.history.replaceState(null, '', `${window.location.pathname}#topup`);
    }
  }, []);

  const handleBuyTokens = async (pack) => {
    setError('');
    if (!user) {
      onOpenAuth?.();
      return;
    }
    if (!isFirebaseConfigured || !functions) {
      setError('Web checkout is finishing setup. Please try again shortly.');
      return;
    }
    setBusyId(pack.id);
    try {
      const createCheckout = httpsCallable(functions, 'createWebTokenCheckout');
      const res = await createCheckout({ productId: pack.id, quantity: 1 });
      const clientSecret = res?.data?.client_secret;
      if (!clientSecret) throw new Error('Could not start Stripe Embedded Checkout.');
      setCheckoutSession({
        clientSecret,
        title: `${fmt(pack.tokens)} LT Tokens — $${pack.usd}`,
        subtitle: `Includes +10% Web Bonus (+${fmt(pack.tokens - pack.inAppTokens)} extra LT Tokens) credited instantly to your LinkUp wallet.`,
      });
    } catch (err) {
      setError(err?.message || 'Could not start checkout. Please try again.');
    } finally {
      setBusyId('');
    }
  };

  const handleBuyDiamonds = async (pack) => {
    setError('');
    if (!user) {
      onOpenAuth?.();
      return;
    }
    if (!isFirebaseConfigured || !functions) {
      setError('Web checkout is finishing setup. Please try again shortly.');
      return;
    }
    setBusyId(pack.id);
    try {
      const createCheckout = httpsCallable(functions, 'createWebDiamondCheckout');
      const res = await createCheckout({ productId: pack.id, quantity: 1 });
      const clientSecret = res?.data?.client_secret;
      if (!clientSecret) throw new Error('Could not start Stripe Embedded Checkout.');
      setCheckoutSession({
        clientSecret,
        title: `${fmt(pack.diamonds)} Diamonds — $${pack.usd}`,
        subtitle: `Includes +10% Web Bonus (+${fmt(pack.diamonds - pack.inAppDiamonds)} extra Paid Diamonds) credited instantly to your LinkUp wallet.`,
      });
    } catch (err) {
      setError(err?.message || 'Could not start Diamond checkout. Please try again.');
    } finally {
      setBusyId('');
    }
  };

  const isDiamonds = currencyTab === 'diamonds';

  return (
    <section id="topup" className="relative py-24">
      <div id="topup-diamonds" className="pointer-events-none absolute top-0" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Web wallet top-up"
          title={
            <>
              Get <span className="brand-text">+10% more Tokens &amp; Diamonds</span> on the web.
            </>
          }
          subtitle="Sign in with your LinkUp account and top up LT Tokens or Paid Diamonds globally using Debit Cards, Apple Pay, Google Pay, WeChat, Alipay, or Crypto. Balances credit directly to your app wallet."
        />

        {statusNotice && (
          <div
            role="status"
            className={`mb-6 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm ${
              statusNotice.type === 'success'
                ? 'border-linkup-success/40 bg-linkup-success/10 text-green-200'
                : 'border-white/15 bg-white/5 text-white/80'
            }`}
          >
            {statusNotice.type === 'success' && <CheckCircle2 size={18} className="shrink-0 text-linkup-success" />}
            <span>{statusNotice.text}</span>
          </div>
        )}

        {/* Signed-out gate: do not show Token or Diamond items until the user signs in */}
        {!user ? (
          <div className="card mx-auto mb-8 flex max-w-2xl flex-col items-center p-8 text-center sm:p-10">
            <div className="flex -space-x-2">
              <LinkTokenIcon size={44} className="ring-2 ring-linkup-surface" />
              <DiamondIcon size={44} className="ring-2 ring-linkup-surface" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold">Sign in to access Web Wallet Top-Up</h3>
            <p className="mt-2 max-w-md text-sm text-linkup-muted">
              Sign in with your LinkUp account (Apple, Google, or Email) to view your balance and unlock +10% web bonus LT Token &amp; Paid Diamond packs.
            </p>
            <button onClick={onOpenAuth} className="btn-primary mt-6 px-7 py-3 text-sm">
              <LogIn size={16} /> Sign In to View Packs
            </button>
          </div>
        ) : (
          <>
            {/* Account / balance bar showing BOTH LT Tokens & Diamonds */}
            <div className="card mb-8 flex flex-col items-start justify-between gap-4 p-5 lg:flex-row lg:items-center">
              <div className="flex items-center gap-3">
                {profile?.avatarUrl ? (
                  <img src={profile.avatarUrl} alt="" className="h-11 w-11 rounded-full object-cover ring-2 ring-linkup-purple" />
                ) : (
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-linkup-purple font-display text-sm font-bold">
                    {(profile?.name || user.email || 'U').slice(0, 2).toUpperCase()}
                  </span>
                )}
                <div>
                  <p className="font-display text-base font-bold">
                    {profile?.name || user.displayName || user.email}
                    {profile?.username && <span className="ml-2 text-xs font-normal text-linkup-muted">@{profile.username}</span>}
                  </p>
                  <p className="text-xs text-linkup-muted">
                    LT Tokens &amp; Diamonds purchased here credit straight to this account in the LinkUp app.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setCurrencyTab('tokens')}
                  className={`flex items-center gap-2.5 rounded-2xl border px-4 py-2.5 transition ${
                    !isDiamonds
                      ? 'border-linkup-gold/60 bg-linkup-gold/10'
                      : 'border-linkup-gold/30 bg-linkup-surface-light hover:border-linkup-gold/55 hover:bg-white/10'
                  }`}
                >
                  <LinkTokenIcon size={22} />
                  <div className="text-left">
                    <p className="text-[10px] leading-none text-linkup-muted">LT Tokens</p>
                    <p className="mt-0.5 font-display text-lg font-extrabold leading-none text-linkup-gold">
                      {fmt(tokens)}
                    </p>
                  </div>
                  <span className="rounded-lg bg-linkup-gold px-2 py-0.5 text-[11px] font-bold text-black">+ Top Up</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCurrencyTab('diamonds')}
                  title={
                    earnedDiamonds > 0 || paidDiamonds > 0
                      ? `Earned: ${fmtDiamonds(earnedDiamonds)} · Paid: ${fmtDiamonds(paidDiamonds)}`
                      : 'Total Diamond balance'
                  }
                  className={`flex items-center gap-2.5 rounded-2xl border px-4 py-2.5 transition ${
                    isDiamonds
                      ? 'border-linkup-diamond/65 bg-linkup-diamond/10'
                      : 'border-linkup-diamond/30 bg-linkup-surface-light hover:border-linkup-diamond/55 hover:bg-white/10'
                  }`}
                >
                  <DiamondIcon size={22} />
                  <div className="text-left">
                    <p className="text-[10px] leading-none text-linkup-muted">Diamonds</p>
                    <p className="mt-0.5 font-display text-lg font-extrabold leading-none text-linkup-diamond">
                      {fmtDiamonds(diamonds)}
                    </p>
                  </div>
                  <span className="rounded-lg bg-linkup-diamond px-2 py-0.5 text-[11px] font-bold text-black">+ Top Up</span>
                </button>
              </div>
            </div>

            {/* Currency Switcher Tabs: LT Tokens (+10%) | Diamonds (+10%) */}
            <div
              role="tablist"
              aria-label="Choose currency to top up"
              className="mx-auto mb-8 flex w-fit flex-wrap justify-center gap-2 rounded-2xl bg-linkup-surface p-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={!isDiamonds}
                onClick={() => {
                  setCurrencyTab('tokens');
                  setError('');
                }}
                className={`tab flex items-center gap-2 ${!isDiamonds ? 'tab-active' : ''}`}
              >
                <LinkTokenIcon size={18} />
                <span>LT Tokens</span>
                <span className="rounded-full bg-linkup-gold/20 px-2 py-0.5 text-[10px] font-bold text-linkup-gold">
                  +10%
                </span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isDiamonds}
                onClick={() => {
                  setCurrencyTab('diamonds');
                  setError('');
                }}
                className={`tab flex items-center gap-2 ${isDiamonds ? 'tab-active' : ''}`}
              >
                <DiamondIcon size={18} />
                <span>Diamonds</span>
                <span className="rounded-full bg-linkup-diamond/20 px-2 py-0.5 text-[10px] font-bold text-linkup-diamond">
                  +10%
                </span>
              </button>
            </div>

            {error && (
              <div role="alert" className="mb-6 rounded-2xl border border-linkup-error/40 bg-linkup-error/10 px-4 py-3 text-sm text-red-300">
                {error}
              </div>
            )}

            {/* 6 Web Token Packs OR 6 Web Diamond Packs (+10% bonus over in-app) */}
            {!isDiamonds ? (
              <div id="topup-packs" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {WEB_TOKEN_PACKAGES.map((p) => {
                  const extra = p.tokens - p.inAppTokens;
                  const isBusy = busyId === p.id;
                  return (
                    <div
                      key={p.id}
                      className="card relative flex flex-col justify-between p-6 transition hover:-translate-y-1 hover:border-linkup-gold/40"
                    >
                      <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-linkup-gold/15 px-2.5 py-1 text-[11px] font-bold text-linkup-gold">
                        <Sparkles size={11} /> +10% Web Bonus (+{fmt(extra)})
                      </span>
                      <div>
                        <LinkTokenIcon size={42} />
                        <p className="mt-3 font-display text-3xl font-extrabold">
                          {fmt(p.tokens)} <span className="text-base font-semibold text-linkup-muted">LT tokens</span>
                        </p>
                        <p className="mt-1 text-xs text-linkup-muted">In-app pack: {fmt(p.inAppTokens)} LT tokens</p>
                      </div>
                      <div className="mt-6 flex items-center justify-between gap-3">
                        <span className="font-display text-2xl font-bold">${p.usd}</span>
                        <button
                          type="button"
                          disabled={Boolean(busyId)}
                          onClick={() => handleBuyTokens(p)}
                          className="btn-primary px-5 py-2.5 text-sm disabled:opacity-60"
                        >
                          {isBusy ? <Loader2 size={15} className="animate-spin" /> : 'Buy Now'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div id="topup-packs">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {WEB_DIAMOND_PACKAGES.map((p) => {
                    const extra = p.diamonds - p.inAppDiamonds;
                    const isBusy = busyId === p.id;
                    return (
                      <div
                        key={p.id}
                        className={`card relative flex flex-col justify-between p-6 transition hover:-translate-y-1 hover:border-linkup-diamond/45 ${
                          p.popular ? 'border-linkup-diamond/35' : ''
                        }`}
                      >
                        <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-linkup-diamond/15 px-2.5 py-1 text-[11px] font-bold text-linkup-diamond">
                          <Sparkles size={11} /> +10% Web Bonus (+{fmt(extra)})
                        </span>
                        <div>
                          <DiamondIcon size={42} />
                          <p className="mt-3 font-display text-3xl font-extrabold">
                            {fmt(p.diamonds)} <span className="text-base font-semibold text-linkup-muted">diamonds</span>
                          </p>
                          <p className="mt-1 text-xs text-linkup-muted">In-app pack: {fmt(p.inAppDiamonds)} diamonds</p>
                        </div>
                        <div className="mt-6 flex items-center justify-between gap-3">
                          <span className="font-display text-2xl font-bold">${p.usd}</span>
                          <button
                            type="button"
                            disabled={Boolean(busyId)}
                            onClick={() => handleBuyDiamonds(p)}
                            className="btn-primary px-5 py-2.5 text-sm disabled:opacity-60"
                          >
                            {isBusy ? <Loader2 size={15} className="animate-spin" /> : 'Buy Now'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-linkup-muted">
                  <Info size={13} className="shrink-0 text-linkup-diamond" />
                  Paid Diamonds unlock Pay-to-Unlock content and Subscriptions. They cannot be exchanged for LT Tokens or withdrawn.
                </p>
              </div>
            )}
          </>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-linkup-muted">
          <span className="inline-flex items-center gap-1.5">
            <CreditCard size={14} className="text-linkup-cyan" /> Accepts Debit Cards, Apple Pay, Google Pay, WeChat, Alipay &amp; Crypto
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-linkup-success" /> Instant sync to your LinkUp app wallet
          </span>
        </div>
      </div>

      <StripeEmbeddedCheckoutModal
        session={checkoutSession}
        onClose={() => setCheckoutSession(null)}
      />
    </section>
  );
}
