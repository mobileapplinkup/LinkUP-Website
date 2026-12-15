import { useState } from 'react';
import {
  Check,
  ChevronLeft,
  Captions,
  Eye,
  Gamepad2,
  Globe,
  Hand,
  KeyRound,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Monitor,
  MoreVertical,
  Scissors,
  Sparkles,
  Store,
  Trophy,
  Users,
  Gem,
  MessageSquareHeart,
} from 'lucide-react';
import { ENHANCED_BROADCAST } from '../data/linkupData.js';
import { Avatar, SectionHeader } from './ui.jsx';

const BENEFIT_ICONS = [Globe, Gem, Scissors, MessageSquareHeart];

export default function EnhancedBroadcastSection() {
  const [orientationId, setOrientationId] = useState('landscape');
  const [landscapeTheater, setLandscapeTheater] = useState(false);
  const [ccEnabled, setCcEnabled] = useState(true);

  const orientation =
    ENHANCED_BROADCAST.orientations.find((o) => o.id === orientationId) ||
    ENHANCED_BROADCAST.orientations[0];
  const isPortrait = orientation.id === 'portrait';

  const selectOrientation = (id) => {
    setOrientationId(id);
    if (id === 'portrait') setLandscapeTheater(false);
  };

  return (
    <section id="broadcast" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <SectionHeader
        eyebrow="Enhanced broadcasting · Creators"
        title={
          <>
            Built for <span className="brand-text">Gamers &amp; VTubers</span> Going Live.
          </>
        }
        subtitle="Go live from PC into LinkUp Live Stream Rooms — stream 16:9 widescreen gameplay or full-screen 9:16 VTuber avatars, interact across 19 languages, and grow a global community."
      />

      <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        {/* Left: Authentic LinkUp In-App Live Stream Room Preview */}
        <div className="flex flex-col items-center">
          {/* Mode Switcher */}
          <div
            className="mb-5 flex flex-wrap justify-center gap-2"
            role="tablist"
            aria-label="Live stream room layout"
          >
            {ENHANCED_BROADCAST.orientations.map((o) => {
              const active = o.id === orientation.id;
              const Icon = o.id === 'landscape' ? Gamepad2 : Sparkles;
              return (
                <button
                  key={o.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectOrientation(o.id)}
                  className={`tab flex items-center gap-2 text-xs sm:text-sm ${
                    active ? 'tab-active' : ''
                  }`}
                >
                  <Icon size={15} />
                  <span>
                    {o.label} · {o.id === 'landscape' ? 'PC Gaming' : 'VTuber'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Live Stream Room Phone Frame */}
          {landscapeTheater && !isPortrait ? (
            <LandscapeTheaterPhone
              room={orientation}
              ccEnabled={ccEnabled}
              onToggleCC={() => setCcEnabled((v) => !v)}
              onExitTheater={() => setLandscapeTheater(false)}
            />
          ) : (
            <PortraitRoomPhone
              room={orientation}
              isPortrait={isPortrait}
              ccEnabled={ccEnabled}
              onToggleCC={() => setCcEnabled((v) => !v)}
              onEnterTheater={() => setLandscapeTheater(true)}
            />
          )}

          {/* Interactive hint caption */}
          <div className="mt-4 flex max-w-md flex-col items-center gap-2 text-center">
            <p className="text-xs leading-relaxed text-linkup-muted">{orientation.summary}</p>
            <div className="flex flex-wrap justify-center gap-2">
              {!isPortrait && (
                <button
                  type="button"
                  onClick={() => setLandscapeTheater((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-linkup-cyan/35 bg-linkup-cyan/10 px-3 py-1 text-[11px] font-semibold text-linkup-cyan transition hover:bg-linkup-cyan/20"
                >
                  {landscapeTheater ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
                  {landscapeTheater ? 'Back to Portrait Room' : 'Preview Landscape Theater'}
                </button>
              )}
              <button
                type="button"
                onClick={() => setCcEnabled((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-white/80 transition hover:bg-white/10"
              >
                <Captions size={12} className={ccEnabled ? 'text-linkup-success' : 'text-white/50'} />
                AI Captions: {ccEnabled ? 'On' : 'Off'}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Meaningful Creator Guide for Gamers & VTubers */}
        <div className="flex flex-col gap-5">
          {ENHANCED_BROADCAST.creatorPaths.map((path) => {
            const isGamer = path.id === 'gamers';
            const targetOrientation = isGamer ? 'landscape' : 'portrait';
            const selected = orientationId === targetOrientation;
            const Icon = isGamer ? Gamepad2 : Sparkles;

            return (
              <div
                key={path.id}
                onClick={() => selectOrientation(targetOrientation)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectOrientation(targetOrientation);
                  }
                }}
                className={`card cursor-pointer p-6 transition ${
                  selected
                    ? 'border-linkup-purple/70 bg-linkup-surface/95 shadow-lg shadow-linkup-purple/15'
                    : 'hover:border-white/25'
                }`}
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`pill text-xs font-semibold ${
                      isGamer
                        ? 'border-linkup-cyan/35 bg-linkup-cyan/10 text-linkup-cyan'
                        : 'border-linkup-magenta/35 bg-linkup-magenta/10 text-linkup-magenta'
                    }`}
                  >
                    <Icon size={13} />
                    {path.tag}
                  </span>
                  {selected && (
                    <span className="text-[11px] font-semibold text-linkup-purple-light">
                      Showing in preview
                    </span>
                  )}
                </div>

                <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                  {path.title}
                </h3>

                <ul className="mt-3.5 space-y-2.5">
                  {path.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm leading-relaxed text-linkup-muted">
                      <span
                        className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                          isGamer
                            ? 'bg-linkup-cyan/15 text-linkup-cyan'
                            : 'bg-linkup-magenta/15 text-linkup-magenta'
                        }`}
                      >
                        <Check size={11} />
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom 4-column Platform Benefits for Gamers & VTubers */}
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ENHANCED_BROADCAST.platformBenefits.map((item, i) => {
          const Icon = BENEFIT_ICONS[i % BENEFIT_ICONS.length];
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

/**
 * Mirrors lib/screens/voiceroom/voiceroom_screen.dart + room_controls.dart + chat_overlay.dart:
 * - 16:9 Landscape: Dark theater backdrop, 2-row header, crisp 16:9 widescreen viewport above chat
 *   with LIVE + OBS · 16:9 + OBS Setup + Fullscreen Landscape Theater button, divider, AI captions,
 *   chat overlay + right-side floating stack, and RoomControls bar.
 * - 9:16 Portrait: Full-bleed vertical stream behind top/bottom readability scrims, 2-row header,
 *   Host name chip + LIVE + OBS + OBS Setup row, open avatar center, lower-third chat + floating
 *   stack, and RoomControls bar.
 */
function PortraitRoomPhone({ room, isPortrait, ccEnabled, onToggleCC, onEnterTheater }) {
  return (
    <div className="relative mx-auto w-[294px] rounded-[2.75rem] border border-white/15 bg-black p-2.5 shadow-2xl shadow-linkup-purple/30 sm:w-[308px]">
      {/* Notch */}
      <div className="pointer-events-none absolute left-1/2 top-2.5 z-30 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-black" />

      <div
        className="relative flex h-[592px] flex-col overflow-hidden rounded-[2.25rem]"
        style={{
          background: isPortrait
            ? '#080814'
            : 'linear-gradient(180deg, #1A1A3E 0%, #0A0A1A 52%, #08081A 100%)',
        }}
      >
        {/* 9:16 Portrait full-bleed VTuber stream background + readability scrim */}
        {isPortrait && (
          <>
            <img
              src={room.image}
              alt={`${room.hostName} vertical VTuber live stream`}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.06) 20%, rgba(0,0,0,0.02) 48%, rgba(0,0,0,0.78) 100%)',
              }}
            />
          </>
        )}

        {/* Room Content Column */}
        <div className="relative z-10 flex h-full flex-col pt-6">
          {/* ─── 2-Row Room Header (voiceroom_screen.dart L1336-1575) ─── */}
          <div className="px-2.5 pb-1 pt-1">
            {/* Row 1: Back, Title pill, Fanclub, Top gifters, Trophy, Menu */}
            <div className="flex items-center gap-1">
              <ChevronLeft size={14} className="shrink-0 text-white" />
              <div className="flex min-w-0 flex-1 items-center gap-1">
                <div className="max-w-[116px] truncate rounded-full bg-white/10 px-2 py-0.5 font-display text-[10px] font-semibold text-white backdrop-blur-sm">
                  {room.roomTitle}
                </div>
                <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-gradient-to-r from-[#FF3CAC] to-[#FF6B8B] px-1.5 py-0.5 text-[8.5px] font-bold text-white shadow">
                  💕 +
                </span>
              </div>
              {/* Top gifters + Trophy + ⋮ */}
              <div className="flex shrink-0 items-center gap-1">
                <div className="flex -space-x-1.5">
                  <Avatar seed={1} size="h-4 w-4" ring="ring-1 ring-linkup-gold" />
                  <Avatar seed={4} size="h-4 w-4" ring="ring-1 ring-white/50" />
                </div>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-linkup-gold">
                  <Trophy size={10} />
                </span>
                <MoreVertical size={13} className="text-white" />
              </div>
            </div>

            {/* Row 2: Room level, Language chip, Viewer count */}
            <div className="mt-1 flex items-center gap-1.5 pl-4">
              <span className="inline-flex items-center rounded-full bg-gradient-to-r from-linkup-purple to-linkup-magenta px-1.5 py-0.5 text-[8px] font-extrabold text-white">
                Lv.{room.roomLevel}
              </span>
              <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[8px] font-bold text-white/80">
                {room.language}
              </span>
              <span className="ml-auto inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[9px] font-semibold text-white/85">
                <Eye size={9} className="text-white/70" />
                {room.viewers}
              </span>
            </div>
          </div>

          {/* ─── Video Area: 16:9 Widescreen Box OR 9:16 Overlay Chips ─── */}
          {!isPortrait ? (
            <div className="px-2.5 pb-1.5 pt-1">
              <div className="relative aspect-video w-full overflow-hidden rounded-[12px] border border-white/15 bg-black shadow-lg">
                <img
                  src={room.image}
                  alt={`${room.hostName} 16:9 PC gaming live stream`}
                  className="h-full w-full object-cover"
                />
                {/* Top-left: LIVE + OBS · 16:9 */}
                <div className="absolute left-2 top-2 flex items-center gap-1">
                  <span className="rounded bg-red-600 px-1.5 py-0.5 text-[8px] font-extrabold tracking-wide text-white shadow">
                    LIVE
                  </span>
                  <span className="inline-flex items-center gap-0.5 rounded bg-[#7C3AED]/90 px-1.5 py-0.5 text-[8px] font-bold text-white">
                    <Monitor size={8} />
                    {room.obsBadge}
                  </span>
                </div>
                {/* Top-right: Host OBS Setup pill */}
                <div className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md border border-linkup-purple/70 bg-black/65 px-1.5 py-0.5 text-[8px] font-bold text-white backdrop-blur-sm">
                  <KeyRound size={8} className="text-linkup-purple-light" />
                  OBS Setup
                </div>
                {/* Bottom-right: Fullscreen Landscape Theater toggle */}
                <button
                  type="button"
                  onClick={onEnterTheater}
                  title="Enter Landscape Theater"
                  aria-label="Enter Landscape Theater"
                  className="absolute bottom-2 right-2 flex h-6 w-6 items-center justify-center rounded-md border border-white/25 bg-black/65 text-white transition hover:scale-105 hover:bg-linkup-purple/80"
                >
                  <Maximize2 size={11} />
                </button>
              </div>
            </div>
          ) : (
            /* 9:16 Portrait: Host chip + LIVE + OBS (top-left) & OBS Setup (top-right) over open video */
            <div className="flex flex-1 flex-col">
              <div className="flex items-center justify-between px-2.5 pt-0.5">
                <div className="flex items-center gap-1">
                  <div className="flex items-center gap-1 rounded-lg bg-black/55 py-0.5 pl-1 pr-2 backdrop-blur-sm">
                    <Avatar seed={5} size="h-4 w-4" ring="ring-1 ring-linkup-magenta/80" />
                    <span className="text-[9px] font-semibold text-white">{room.hostName}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded bg-red-600 px-1.5 py-0.5 text-[8px] font-extrabold text-white shadow shadow-red-600/50">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    LIVE
                  </span>
                  <span className="inline-flex items-center gap-0.5 rounded bg-[#7C3AED]/90 px-1.5 py-0.5 text-[8px] font-extrabold text-white">
                    <Monitor size={8} />
                    {room.obsBadge}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-md border border-linkup-purple/70 bg-black/60 px-1.5 py-0.5 text-[8px] font-bold text-white backdrop-blur-sm">
                  <KeyRound size={8} className="text-linkup-purple-light" />
                  OBS Setup
                </span>
              </div>
            </div>
          )}

          {/* ─── Divider between Stage/Video & Chat ─── */}
          <div className="mx-3 h-px bg-white/15" />

          {/* ─── AI Live Captions Banner (toggleable via CC button) ─── */}
          {ccEnabled && (
            <div className="mx-2.5 mt-1.5 flex items-start gap-1.5 rounded-lg border border-linkup-success/30 bg-black/55 px-2 py-1 backdrop-blur-md">
              <span className="mt-0.5 shrink-0 rounded bg-linkup-success px-1 py-0.5 text-[7px] font-extrabold text-white">
                CC · EN
              </span>
              <p className="line-clamp-2 text-[9px] leading-snug text-white/90">
                {room.caption}
              </p>
            </div>
          )}

          {/* ─── Live Chat Overlay + Right-Side Floating Action Stack ─── */}
          <div
            className={`relative min-h-0 ${
              isPortrait ? 'h-[172px]' : 'flex-1'
            } pt-1.5`}
          >
            {/* Subtle vertical barrier before floating action column (chat_overlay.dart L114) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 right-[52px] top-1.5 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent"
            />

            {/* Chat messages (left of barrier) */}
            <div className="flex h-full flex-col justify-end gap-1.5 overflow-hidden pb-1.5 pl-2.5 pr-[56px]">
              {/* Room announcement card */}
              <div className="rounded-lg border border-linkup-purple/35 bg-linkup-purple/20 px-2 py-1 text-[8.5px] leading-snug text-white/85 backdrop-blur-sm">
                <span className="font-bold text-linkup-cyan">📢 Room:</span> Tap 💕 to join the
                Fanclub for Priority Stage &amp; Badges!
              </div>

              {/* Viewer message with Fan Tag */}
              <div className="flex items-start gap-1 text-[9px] leading-snug">
                <div className="rounded-xl bg-black/45 px-2 py-1 text-white/90 backdrop-blur-sm">
                  <span className="mr-1 inline-block rounded bg-gradient-to-r from-[#FF3CAC] to-[#7C3AED] px-1 py-px text-[7.5px] font-extrabold text-white">
                    {room.fanTag} Lv.4
                  </span>
                  <span className="font-bold text-linkup-cyan">Mika:</span>{' '}
                  {isPortrait ? 'Your Live2D rig looks so crisp!' : 'Insane clutch on B site 🔥'}
                </div>
              </div>

              {/* Gift notification chat bubble */}
              <div className="flex items-center gap-1.5 rounded-xl border border-linkup-gold/35 bg-gradient-to-r from-linkup-magenta/30 to-linkup-purple/30 px-2 py-1 text-[9px] text-white backdrop-blur-sm">
                <img
                  src="/assets/links/couple/rose-castle.webp"
                  alt=""
                  className="h-4 w-4 shrink-0 rounded object-cover"
                />
                <span className="truncate">
                  <strong className="text-linkup-gold">Sana</strong> sent{' '}
                  <strong>Rose Castle</strong> 🏰
                </span>
              </div>

              {/* Viewer reply */}
              <div className="flex items-start gap-1 text-[9px] leading-snug">
                <div className="rounded-xl bg-black/45 px-2 py-1 text-white/90 backdrop-blur-sm">
                  <span className="font-bold text-linkup-magenta">Kenji:</span>{' '}
                  {isPortrait ? 'Love watching with AI captions from Tokyo!' : 'Full HUD is so clean in 16:9!'}
                </div>
              </div>
            </div>

            {/* Right-side Floating Action Stack (voiceroom_screen.dart L2271-2400) */}
            <div className="absolute bottom-2 right-2 flex flex-col gap-1.5">
              <div className="flex h-10 w-10 flex-col items-center justify-center rounded-xl border border-white/15 bg-black/55 text-white/80 backdrop-blur-sm">
                <Users size={12} />
                <span className="text-[7.5px] font-bold">{room.viewers}</span>
              </div>
              <div
                title="Treasure Chest"
                className="flex h-10 w-10 flex-col items-center justify-center rounded-xl border border-linkup-gold/45 bg-linkup-gold/15 text-[13px] backdrop-blur-sm"
              >
                <span>🧰</span>
              </div>
              <div
                title="Raise Hand"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] text-white shadow-md shadow-linkup-purple/40"
              >
                <Hand size={14} />
              </div>
            </div>
          </div>

          {/* ─── Bottom RoomControls Bar (room_controls.dart L144-350) ─── */}
          <div className="flex items-center gap-1.5 rounded-t-[16px] bg-[#1A1040]/95 px-2 py-2">
            <div className="flex-1 rounded-full bg-[#1A1A3E] px-2.5 py-1.5 text-[9.5px] text-white/40">
              Comment...
            </div>
            {/* AI CC toggle button */}
            <button
              type="button"
              onClick={onToggleCC}
              title="Toggle AI Live Captions"
              aria-label="Toggle AI Live Captions"
              className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1A1A3E]"
            >
              <Captions size={13} className={ccEnabled ? 'text-linkup-success' : 'text-white/55'} />
              {ccEnabled && (
                <span className="absolute -right-0.5 -top-0.5 rounded bg-linkup-success px-1 text-[6px] font-extrabold text-white">
                  EN
                </span>
              )}
            </button>
            {/* Shop */}
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1A1A3E] text-[#FF9F43]">
              <Store size={13} />
            </span>
            {/* Menu */}
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1A1A3E] text-white">
              <LayoutGrid size={13} />
            </span>
            {/* Gift button */}
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF6B6B] to-[#FF8E53] text-xs shadow shadow-[#FF6B6B]/40">
              🎁
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Mirrors _landscapeTheater == true in voiceroom_screen.dart:
 * Full-screen 16:9 widescreen gameplay inside a rotated phone frame with Exit button and translucent overlays.
 */
function LandscapeTheaterPhone({ room, ccEnabled, onToggleCC, onExitTheater }) {
  return (
    <div className="relative mx-auto w-full max-w-[540px] rounded-[2.2rem] border border-white/15 bg-black p-2.5 shadow-2xl shadow-linkup-purple/30">
      <div className="relative aspect-video w-full overflow-hidden rounded-[1.75rem] bg-black">
        <img
          src={room.image}
          alt={`${room.hostName} landscape theater full-screen live stream`}
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.58) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.72) 100%)',
          }}
        />

        {/* Top overlay bar */}
        <div className="absolute inset-x-3 top-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-1 rounded-lg bg-black/55 py-0.5 pl-1 pr-2 backdrop-blur-sm">
              <Avatar seed={0} size="h-4 w-4" />
              <span className="text-[10px] font-semibold text-white">{room.hostName}</span>
            </div>
            <span className="inline-flex items-center gap-1 rounded bg-red-600 px-1.5 py-0.5 text-[8.5px] font-extrabold text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              LIVE
            </span>
            <span className="inline-flex items-center gap-0.5 rounded bg-[#7C3AED]/90 px-1.5 py-0.5 text-[8.5px] font-bold text-white">
              <Monitor size={9} />
              OBS · 16:9
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-md bg-black/55 px-2 py-0.5 text-[9.5px] font-semibold text-white/90">
              <Eye size={10} /> {room.viewers}
            </span>
            <button
              type="button"
              onClick={onExitTheater}
              className="inline-flex items-center gap-1 rounded-md border border-white/25 bg-black/70 px-2 py-0.5 text-[9.5px] font-bold text-white transition hover:bg-linkup-purple/80"
            >
              <Minimize2 size={10} />
              Exit
            </button>
          </div>
        </div>

        {/* Bottom-left translucent chat + captions */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-3">
          <div className="max-w-[68%] space-y-1">
            {ccEnabled && (
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-linkup-success/35 bg-black/65 px-2 py-1 text-[9px] text-white backdrop-blur-md">
                <span className="rounded bg-linkup-success px-1 text-[7px] font-extrabold">CC</span>
                <span className="truncate">{room.caption}</span>
              </div>
            )}
            <div className="flex flex-wrap gap-1.5">
              <span className="rounded-lg bg-black/55 px-2 py-0.5 text-[9px] text-white/90 backdrop-blur-sm">
                <strong className="text-linkup-cyan">Mika:</strong> Insane clutch 🔥
              </span>
              <span className="rounded-lg border border-linkup-gold/35 bg-black/60 px-2 py-0.5 text-[9px] text-white backdrop-blur-sm">
                <strong className="text-linkup-gold">Sana</strong> sent Rose Castle 🏰
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleCC}
              aria-label="Toggle AI Live Captions"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-black/65 backdrop-blur-sm"
            >
              <Captions size={13} className={ccEnabled ? 'text-linkup-success' : 'text-white/60'} />
            </button>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#FF6B6B] to-[#FF8E53] text-xs shadow">
              🎁
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
