import { useState } from 'react';
import {
  Gamepad2,
  Gift,
  Globe,
  Layers,
  Monitor,
  Radio,
  ShieldCheck,
  Sliders,
  Smartphone,
  Sparkles,
  Zap,
} from 'lucide-react';
import { ENHANCED_BROADCAST } from '../data/linkupData.js';
import { Avatar, SectionHeader, Soundwave } from './ui.jsx';

const HIGHLIGHT_ICONS = [Zap, Layers, Smartphone, Gamepad2];

const OVERLAY_KEYS = ['combined', 'chat', 'gifts'];

export default function EnhancedBroadcastSection() {
  const [orientationId, setOrientationId] = useState('landscape');
  const [protocolId, setProtocolId] = useState('whip');
  const [overlayIdx, setOverlayIdx] = useState(0);
  const [region, setRegion] = useState(ENHANCED_BROADCAST.regions[0]);

  const orientation =
    ENHANCED_BROADCAST.orientations.find((o) => o.id === orientationId) ||
    ENHANCED_BROADCAST.orientations[0];
  const protocol =
    ENHANCED_BROADCAST.protocols.find((p) => p.id === protocolId) ||
    ENHANCED_BROADCAST.protocols[0];

  const overlayKey = OVERLAY_KEYS[overlayIdx] || 'combined';
  const showChat = overlayKey === 'combined' || overlayKey === 'chat';
  const showGifts = overlayKey === 'combined' || overlayKey === 'gifts';
  const isPortrait = orientation.id === 'portrait';

  return (
    <section id="broadcast" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <SectionHeader
        eyebrow="Enhanced broadcasting · Creators"
        title={
          <>
            Go live from OBS. Built for <span className="brand-text">Gamers &amp; VTubers</span>.
          </>
        }
        subtitle="Stream PC gameplay in 16:9 widescreen or vertical 9:16 VTuber avatars straight from OBS Studio into LinkUp — with sub-second WHIP or universal RTMP, transparent chat & gift overlays, and Mobile Companion Mode."
      />

      <div className="grid items-start gap-8 lg:grid-cols-[1.18fr_0.82fr]">
        {/* Left: Interactive OBS Broadcast Preview */}
        <div className="card p-5 sm:p-6">
          {/* Controls bar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Broadcast orientation"
            >
              {ENHANCED_BROADCAST.orientations.map((o) => {
                const active = o.id === orientation.id;
                const Icon = o.id === 'landscape' ? Gamepad2 : Sparkles;
                return (
                  <button
                    key={o.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setOrientationId(o.id)}
                    className={`tab flex items-center gap-2 text-xs sm:text-sm ${
                      active ? 'tab-active' : ''
                    }`}
                  >
                    <Icon size={15} />
                    <span>{o.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2">
              <span className="pill border-linkup-success/30 bg-linkup-success/10 text-xs font-semibold text-linkup-success">
                <span className="h-2 w-2 animate-pulse rounded-full bg-linkup-success" />
                OBS Live
              </span>
              <span className="pill text-xs text-linkup-muted">
                Solo Live · {ENHANCED_BROADCAST.eligibility}
              </span>
            </div>
          </div>

          {/* Stage wrapper */}
          <div className="flex min-h-[340px] items-center justify-center rounded-2xl border border-white/10 bg-[#070713] p-3 sm:min-h-[390px] sm:p-5">
            <div
              className={`relative overflow-hidden rounded-2xl border border-white/15 shadow-2xl shadow-linkup-purple/25 transition-all duration-300 ${
                isPortrait
                  ? 'aspect-[9/16] w-[240px] sm:w-[265px]'
                  : 'aspect-video w-full'
              }`}
              style={{
                background: isPortrait
                  ? 'radial-gradient(circle at 50% 24%, rgba(255,60,172,0.34), rgba(124,58,237,0.22) 48%, #09091A 88%)'
                  : 'radial-gradient(circle at 70% 25%, rgba(0,212,255,0.24), rgba(124,58,237,0.22) 48%, #09091A 90%)',
              }}
            >
              {/* Subtle broadcast grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />

              {/* Top OBS HUD bar */}
              <div className="relative z-10 flex items-center justify-between gap-2 p-2.5 sm:p-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/65 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-md">
                    <Radio size={10} className="text-linkup-success" />
                    {protocol.id === 'whip' ? 'WHIP · <1s' : 'RTMP'}
                  </span>
                  <span className="rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-semibold text-linkup-cyan backdrop-blur-md">
                    {orientation.ratio}
                  </span>
                </div>
                <span className="rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white/80 backdrop-blur-md">
                  {region}
                </span>
              </div>

              {/* Transparent OBS Gift Alert Overlay (top-center) */}
              {showGifts && (
                <div className="relative z-10 mx-auto mt-1 flex w-fit max-w-[92%] items-center gap-2 rounded-full border border-linkup-magenta/50 bg-black/75 px-3 py-1.5 shadow-lg shadow-linkup-magenta/20 backdrop-blur-md">
                  <img
                    src="/assets/links/couple/rose-castle.webp"
                    alt=""
                    className="h-6 w-6 shrink-0 rounded-md object-cover"
                  />
                  <div className="min-w-0 text-[10px] leading-tight">
                    <p className="truncate font-bold text-white">
                      Sana sent <span className="text-linkup-gold">Rose Castle</span>!
                    </p>
                    <p className="text-[9px] text-white/65">OBS Gift Overlay · +9,000</p>
                  </div>
                </div>
              )}

              {/* Center scene visual: PC Gaming vs Vertical VTuber */}
              {isPortrait ? (
                <div className="relative z-10 mt-6 flex flex-col items-center px-3 text-center">
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-linkup-magenta/70 bg-gradient-to-br from-linkup-magenta/30 via-linkup-purple/30 to-linkup-cyan/30 shadow-xl shadow-linkup-magenta/25">
                    <Sparkles size={34} className="text-white" />
                    <span className="absolute -bottom-2 rounded-full bg-linkup-magenta px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white">
                      VTuber Rig
                    </span>
                  </div>
                  <p className="mt-4 font-display text-sm font-bold text-white">
                    {orientation.sceneTitle}
                  </p>
                  <p className="mt-1 text-[10px] text-white/70">
                    Live2D / 3D · 1080×1920
                  </p>
                  <Soundwave
                    bars={7}
                    className="mt-3 h-5 justify-center"
                    barClass="w-1 bg-linkup-cyan"
                  />
                </div>
              ) : (
                <div className="relative z-10 mt-2 flex flex-col justify-between px-4 pb-2 sm:mt-4 sm:px-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="rounded-xl border border-white/10 bg-black/45 px-3 py-2 backdrop-blur-sm">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-linkup-cyan">
                        {orientation.badge}
                      </p>
                      <p className="font-display text-sm font-bold text-white sm:text-base">
                        {orientation.sceneTitle}
                      </p>
                      <p className="text-[11px] text-white/65">{orientation.sceneSub}</p>
                    </div>
                    <div className="hidden rounded-xl border border-linkup-cyan/30 bg-black/55 px-3 py-2 text-right font-mono text-[10px] text-linkup-cyan backdrop-blur-sm sm:block">
                      <p className="font-bold">1080p30 / 720p60</p>
                      <p className="text-white/70">CBR 4500 Kbps · NVENC</p>
                      <p className="text-linkup-success">0 dropped frames</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Transparent OBS Live Chat Overlay (bottom-left) */}
              {showChat && (
                <div
                  className={`absolute bottom-2.5 left-2.5 z-10 space-y-1 rounded-xl border border-white/10 bg-black/60 p-2 backdrop-blur-md ${
                    isPortrait ? 'right-2.5' : 'max-w-[260px]'
                  }`}
                >
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-linkup-cyan">
                    OBS Chat Overlay
                  </p>
                  <div className="flex items-center gap-1.5 text-[10px] text-white/90">
                    <Avatar seed={1} size="h-4 w-4" />
                    <span className="truncate">
                      <strong className="text-linkup-cyan">Mika:</strong>{' '}
                      {isPortrait ? 'new avatar looks so clean!' : 'insane clutch!!'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-white/90">
                    <Avatar seed={3} size="h-4 w-4" />
                    <span className="truncate">
                      <strong className="text-linkup-magenta">Kenji:</strong>{' '}
                      {protocol.id === 'whip' ? 'sub-second WHIP is instant' : 'stream looks crisp 60fps'}
                    </span>
                  </div>
                </div>
              )}

              {/* Resolution tag (bottom-right on landscape) */}
              {!isPortrait && (
                <div className="absolute bottom-2.5 right-2.5 z-10 hidden items-center gap-1.5 rounded-lg border border-white/10 bg-black/60 px-2.5 py-1 text-[10px] text-white/80 backdrop-blur-md sm:flex">
                  <Monitor size={11} className="text-linkup-purple-light" />
                  <span>{orientation.resolution}</span>
                </div>
              )}
            </div>
          </div>

          {/* Companion Mode Footer Strip */}
          <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-linkup-cyan/20 bg-linkup-cyan/[0.06] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linkup-cyan/15 text-linkup-cyan">
                <Smartphone size={18} />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-white">
                  Mobile Phone Companion Mode
                </p>
                <p className="text-xs text-linkup-muted">
                  Your phone joins echo-free (no camera or mic clash) so you can moderate, read live chat, drop Goodie Bags, and run AI Live Captions while OBS streams video &amp; audio.
                </p>
              </div>
            </div>
            <span className="pill shrink-0 border-linkup-cyan/30 bg-linkup-cyan/10 text-[11px] font-semibold text-linkup-cyan">
              No Mic Echo
            </span>
          </div>
        </div>

        {/* Right: Protocol, Overlays & Zero-Lag OBS Settings */}
        <div className="flex flex-col gap-5">
          {/* Card 1: Protocol + Regions */}
          <div className="card p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 font-display text-base font-bold">
                <Radio size={17} className="text-linkup-cyan" />
                Ingest Protocol &amp; Regions
              </h3>
              <span className="pill text-[11px] text-linkup-muted">OBS Studio</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {ENHANCED_BROADCAST.protocols.map((p) => {
                const active = p.id === protocol.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setProtocolId(p.id)}
                    className={`rounded-xl border p-3 text-left transition ${
                      active
                        ? 'border-linkup-purple bg-linkup-purple/15 text-white'
                        : 'border-white/10 bg-white/[0.03] text-white/75 hover:border-white/25'
                    }`}
                  >
                    <p className="font-display text-xs font-bold sm:text-sm">{p.label}</p>
                    <p
                      className={`mt-0.5 text-[11px] font-medium ${
                        active ? 'text-linkup-cyan' : 'text-linkup-muted'
                      }`}
                    >
                      {p.tag}
                    </p>
                  </button>
                );
              })}
            </div>

            <p className="mt-3 text-xs leading-relaxed text-linkup-muted">{protocol.detail}</p>

            {/* Key management chips */}
            <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
              <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-white/80">
                {protocol.id === 'whip' ? 'WHIP URL + Bearer Token' : 'RTMP URL + Stream Key'}
              </span>
              <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-white/80">
                One-tap Copy Full Setup
              </span>
              <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-white/80">
                Reset Key &amp; Auto-Revoke
              </span>
            </div>

            {/* Regions */}
            <div className="mt-4 border-t border-white/10 pt-3">
              <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-linkup-muted">
                <Globe size={12} className="text-linkup-cyan" /> Global Ingest Regions
              </p>
              <div className="flex flex-wrap gap-1.5">
                {ENHANCED_BROADCAST.regions.map((r) => (
                  <button
                    key={r}
                    onClick={() => setRegion(r)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                      region === r
                        ? 'border-linkup-cyan/50 bg-linkup-cyan/15 text-linkup-cyan'
                        : 'border-white/10 bg-white/5 text-white/70 hover:text-white'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Interactive Transparent OBS Overlays */}
          <div className="card p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 font-display text-base font-bold">
                <Layers size={17} className="text-linkup-magenta" />
                OBS Browser Source Overlays
              </h3>
              <span className="text-[11px] text-linkup-cyan">Click to preview</span>
            </div>
            <div className="space-y-2">
              {ENHANCED_BROADCAST.overlays.map((ov, idx) => {
                const active = idx === overlayIdx;
                return (
                  <button
                    key={ov.name}
                    onClick={() => setOverlayIdx(idx)}
                    className={`flex w-full items-start justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition ${
                      active
                        ? 'border-linkup-magenta/60 bg-linkup-magenta/10'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-semibold text-white">{ov.name}</p>
                      <p className="mt-0.5 text-[11px] text-linkup-muted">{ov.detail}</p>
                    </div>
                    <Gift
                      size={14}
                      className={`mt-0.5 shrink-0 ${
                        active ? 'text-linkup-magenta' : 'text-white/35'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-[11px] text-linkup-muted">
              <ShieldCheck size={13} className="shrink-0 text-linkup-success" />
              Protected by a private per-room 256-bit token — private whispers are never exposed.
            </p>
          </div>

          {/* Card 3: Recommended Zero-Lag OBS Settings */}
          <div className="card p-5">
            <h3 className="mb-3 flex items-center gap-2 font-display text-base font-bold">
              <Sliders size={16} className="text-linkup-gold" />
              Recommended Zero-Lag OBS Settings
            </h3>
            <dl className="space-y-2 text-xs">
              {ENHANCED_BROADCAST.recommendedObs.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-3 rounded-lg bg-white/[0.04] px-3 py-2"
                >
                  <dt className="text-linkup-muted">{row.label}</dt>
                  <dd className="text-right font-mono text-[11px] font-semibold text-white">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Bottom 4-column Highlights */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ENHANCED_BROADCAST.highlights.map((item, i) => {
          const Icon = HIGHLIGHT_ICONS[i % HIGHLIGHT_ICONS.length];
          return (
            <div key={item.title} className="card p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-linkup-purple/15 text-linkup-purple-light">
                <Icon size={20} />
              </div>
              <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-linkup-muted">{item.detail}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
