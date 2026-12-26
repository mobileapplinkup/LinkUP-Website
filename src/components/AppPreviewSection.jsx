import { useState } from 'react';
import {
  AudioLines, Backpack, BarChart2, Bell, Bookmark, BookOpen, Check, ChevronDown, ChevronRight, ChevronUp, Copy, Eye, Flag, Gift,
  Globe, Heart, Lock, MapPin, MessageCircle, Mic, Minus, MoreHorizontal, Navigation, Pause, Play, Plus, Radio, Repeat2,
  Rocket, Search, Send, Settings, Share2, SlidersHorizontal, Sparkles, SquarePen, Star, Trophy, User, UserPlus, Users, Video, X, Zap,
} from 'lucide-react';
import { APP_TABS, LANGUAGES, ROOM_TOPICS } from '../data/linkupData.js';
import { Avatar, LinkTokenIcon, Phone, SectionHeader } from './ui.jsx';

const TAB_ICONS = { rooms: Mic, connect: Users, moments: Sparkles, messages: MessageCircle, profile: User };
const NAV_LABELS = { messages: 'Messages', connect: 'LINK', moments: 'Moments', rooms: 'Rooms', profile: 'Profile' };

function ScreenShell({ children }) {
  return (
    <div className="flex h-full flex-col bg-[#0A0A1A] pb-14 pt-8 text-white">
      <div className="flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

/** Compact circular NamedStatusPill mirroring lib/widgets/named_status_pill.dart */
function NamedStatusDot({ type = 'online' }) {
  if (type === 'studying') {
    return (
      <span
        title="Studying"
        className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-[#38BDF8]/60 bg-[#38BDF8]/20 text-[#38BDF8]"
      >
        <BookOpen size={7.5} />
      </span>
    );
  }
  if (type === 'socializing') {
    return (
      <span
        title="Socializing"
        className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-[#EC4899]/60 bg-[#EC4899]/20 text-[#EC4899]"
      >
        <Users size={7.5} />
      </span>
    );
  }
  return (
    <span
      title="Online"
      className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-[#22C55E]/60 bg-[#22C55E]/20"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
    </span>
  );
}

/** Mirrors voiceroom_list_screen.dart + room_card.dart */
function RoomsScreen() {
  const [roomTab, setRoomTab] = useState('Voice');
  const rooms = [
    {
      boosted: true,
      lang: 'EN',
      tags: ['Language Exchange', 'Japan'],
      title: 'Tokyo ⇄ LA Language Café',
      host: 'Mika',
      hostSeed: 0,
      creator: true,
      n: 248,
      seats: [2, 4, 5],
    },
    {
      lang: 'KR',
      tags: ['Music', 'Lo-Fi'],
      title: 'Late Night Lo-Fi & Chill 🎧',
      host: 'Jiho',
      hostSeed: 2,
      entryFee: 50,
      n: 131,
      seats: [3, 6],
    },
    {
      lang: 'ES',
      tags: ['Debate', 'Culture'],
      title: 'Debate Club: Travel vs Work',
      host: 'Lucía',
      hostSeed: 3,
      n: 87,
      seats: [1, 7],
    },
  ];
  return (
    <ScreenShell>
      {/* Top bar: Voice | Live ... Trophy + Create Room Mic (AppConstants.roomTypes) */}
      <div className="flex items-center justify-between px-3 pb-1.5 pt-1">
        <div className="flex items-center gap-3">
          {['Voice', 'Live'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setRoomTab(t)}
              className={`font-display text-[13px] transition ${
                roomTab === t ? 'font-bold text-white' : 'text-linkup-muted hover:text-white/80'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-xl border border-linkup-gold/40 bg-white/[0.08]">
            <Trophy size={11} className="text-linkup-gold" />
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-xl bg-gradient-to-br from-linkup-purple to-linkup-purple-light shadow shadow-linkup-purple/40">
            <Mic size={11} className="text-white" />
          </span>
        </div>
      </div>

      {/* Filter chips: All, Goodie Bag, English, Creators, Friends, Following */}
      <div className="flex gap-1 overflow-hidden px-3 pb-2 text-[9px]">
        {['All', 'Goodie Bag', 'English', 'Creators', 'Friends', 'Following'].map((f, i) => (
          <span
            key={f}
            className={`shrink-0 rounded-2xl px-2 py-1 ${i === 0 ? 'bg-linkup-surface font-semibold text-white' : 'text-linkup-muted'}`}
          >
            {f}
          </span>
        ))}
      </div>

      {/* Unified purple-gradient RoomCards (room_card.dart) */}
      <div className="space-y-2 px-3">
        {rooms.map((r) => (
          <div key={r.title}>
            {r.boosted && (
              <span className="mb-1 inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-[#E040FB] to-[#AB47BC] px-2 py-0.5 text-[7.5px] font-bold">
                <Rocket size={8} /> Boosted
              </span>
            )}
            <div className="relative overflow-hidden rounded-xl border border-[#C4B5FD]/35 bg-gradient-to-br from-[#4C3582] to-[#6B4BB5] px-2.5 py-2">
              <AudioLines
                size={46}
                className="pointer-events-none absolute -bottom-2 -right-2 text-white/[0.06]"
              />
              {/* Top row: language badge + #hashtag pills + optional Pay-to-Enter */}
              <div className="flex items-center gap-1">
                <span className="rounded bg-black/35 px-1.5 py-0.5 text-[7.5px] font-bold tracking-wide">{r.lang}</span>
                {r.tags.map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-1 rounded bg-black/30 px-1.5 py-0.5 text-[7.5px] font-semibold text-[#818CF8]">
                    <span className="flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#6366F1] text-[6.5px] font-bold text-white">#</span>
                    {tag}
                  </span>
                ))}
                {r.entryFee && (
                  <span className="ml-auto inline-flex items-center gap-1 rounded bg-gradient-to-r from-[#FF9800] to-[#FF5722] px-1.5 py-0.5 text-[7.5px] font-bold text-white">
                    <LinkTokenIcon size={10} /> {r.entryFee}
                  </span>
                )}
              </div>
              {/* Middle row: equalizer icon + room title */}
              <div className="mt-1.5 flex items-center gap-1">
                <AudioLines size={11} className="shrink-0 text-[#93C5FD]" />
                <p className="truncate font-display text-[11px] font-bold leading-tight">{r.title}</p>
              </div>
              {/* Bottom row: host avatar + name/Creator pill | spaced guest avatars + listener pill */}
              <div className="mt-2 flex items-center justify-between gap-1.5">
                <div className="flex min-w-0 items-center gap-1.5">
                  <div className="relative shrink-0">
                    <Avatar seed={r.hostSeed} size="h-6 w-6" />
                    <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-linkup-success ring-1 ring-[#4C3582]" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[8.5px] font-medium text-white/90 leading-tight">{r.host}</p>
                    {r.creator && (
                      <span className="mt-0.5 inline-flex items-center gap-0.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#F43F5E] px-1.5 py-[1px] text-[6.5px] font-bold text-white">
                        <Star size={6.5} className="fill-white" /> Creator
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {r.seats.map((s) => (
                    <Avatar key={s} seed={s} size="h-5 w-5" />
                  ))}
                  <span className="flex h-5 min-w-[22px] items-center justify-center rounded-full bg-black/35 px-1.5 font-display text-[8.5px] font-bold text-white">
                    {r.n}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </ScreenShell>
  );
}

/** Mirrors redesigned connect_screen.dart + date_card_widget.dart + bio_preview_widget.dart */
function ConnectScreen() {
  const [rangeMode, setRangeMode] = useState('global'); // 'global' | 'local' | 'countries'
  const [gender, setGender] = useState('All');
  const [photoIdx, setPhotoIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const cycleRange = () =>
    setRangeMode((m) => (m === 'global' ? 'local' : m === 'local' ? 'countries' : 'global'));

  const photoGradients = [
    'radial-gradient(circle at 50% 34%, rgba(255,60,172,0.58), rgba(124,58,237,0.48) 52%, #1A1038 95%)',
    'radial-gradient(circle at 38% 36%, rgba(0,212,255,0.58), rgba(30,144,255,0.45) 52%, #1A1038 95%)',
    'radial-gradient(circle at 64% 32%, rgba(255,140,66,0.54), rgba(255,60,172,0.44) 52%, #1A1038 95%)',
  ];

  return (
    <ScreenShell>
      <div className="flex h-full flex-col px-3 pt-0.5">
        {/* Top Row: Bold LINK title + Profile Boost bolt + LINK Settings tune */}
        <div className="flex items-center justify-between pb-1.5">
          <span className="font-display text-lg font-extrabold tracking-[0.12em] text-white">LINK</span>
          <div className="flex items-center gap-1.5">
            <span
              title="Profile Boost"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E040FB]/40 bg-[#E040FB]/15 text-[#E040FB]"
            >
              <Zap size={13} />
            </span>
            <span
              title="LINK Settings"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white"
            >
              <SlidersHorizontal size={12} />
            </span>
          </div>
        </div>

        {/* Filter Row: Range Pill (Global / 50 km / Multi Countries) + Segmented Gender Capsule */}
        <div className="mb-2 flex items-center gap-1.5 text-[8.5px]">
          <button
            type="button"
            onClick={cycleRange}
            title="Cycle Global / Local / Multi-Country filter"
            className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 font-semibold transition ${
              rangeMode === 'local'
                ? 'border-[#10B981]/50 bg-[#10B981]/20 text-[#34D399]'
                : rangeMode === 'countries'
                  ? 'border-linkup-purple/55 bg-linkup-purple/20 text-linkup-purple-light'
                  : 'border-white/10 bg-white/[0.06] text-white'
            }`}
          >
            {rangeMode === 'local' ? (
              <Navigation size={10} />
            ) : rangeMode === 'countries' ? (
              <Flag size={10} />
            ) : (
              <Globe size={10} className="text-white/75" />
            )}
            <span>{rangeMode === 'local' ? '50 km' : rangeMode === 'countries' ? 'Multi' : 'Global'}</span>
            <ChevronDown size={9} className="text-white/60" />
          </button>

          <div className="flex flex-1 items-center justify-between rounded-full border border-white/10 bg-white/[0.06] p-0.5">
            {['All', 'Male', 'Female'].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGender(g)}
                className={`flex-1 rounded-full py-0.5 text-center transition ${
                  gender === g ? 'bg-linkup-purple font-bold text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* LINK Blue-Purple-Pink Gradient Framed DateCardWidget */}
        <div className="mb-1.5 flex-1 rounded-[22px] bg-gradient-to-br from-linkup-blue via-linkup-purple to-linkup-magenta p-[2px] shadow-lg shadow-linkup-purple/30">
          <div className="flex h-full flex-col overflow-hidden rounded-[20px] bg-gradient-to-b from-[#1A1038] via-[#0E0D20] to-[#0A0A18]">
            {/* 1. Top Photo Carousel Section */}
            <div
              className={`relative shrink-0 overflow-hidden transition-all ${expanded ? 'h-[36%]' : 'h-[47%]'}`}
              style={{ background: photoGradients[photoIdx] }}
            >
              {/* Tap-left / tap-right photo stepping zones */}
              <div className="absolute inset-0 z-10 grid grid-cols-2">
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() => setPhotoIdx((i) => Math.max(0, i - 1))}
                  className="h-full w-full"
                />
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => setPhotoIdx((i) => Math.min(photoGradients.length - 1, i + 1))}
                  className="h-full w-full"
                />
              </div>

              {/* Story-style segmented photo progress bar */}
              <div className="pointer-events-none absolute inset-x-3 top-2 z-20 flex gap-1">
                {photoGradients.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-[2.5px] flex-1 rounded-full transition ${
                      idx === photoIdx ? 'bg-white' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>

              {/* Top-left Boosted pill */}
              <div className="pointer-events-none absolute left-2.5 top-4 z-20">
                <span className="inline-flex items-center gap-0.5 rounded-full border border-linkup-magenta/60 bg-black/50 px-1.5 py-0.5 text-[7.5px] font-bold text-white backdrop-blur-sm">
                  <Zap size={8} className="text-[#E040FB]" /> Boosted
                </span>
              </div>

              {/* Top-right Online + Veriff badge */}
              <div className="pointer-events-none absolute right-2.5 top-4 z-20 flex items-center gap-1">
                <span className="inline-flex items-center gap-1 rounded-full border border-linkup-success/55 bg-black/50 px-1.5 py-0.5 text-[7.5px] font-semibold text-white backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-linkup-success" />
                  Online
                </span>
                <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-linkup-blue text-white shadow shadow-linkup-blue/40">
                  <Check size={9} strokeWidth={3} />
                </span>
              </div>

              {/* Center portrait */}
              <div className="pointer-events-none flex h-full items-center justify-center pt-2">
                <Avatar seed={5} size={expanded ? 'h-16 w-16' : 'h-20 w-20'} ring="ring-4 ring-white/25" />
              </div>

              {/* Bottom transition scrim melting into dark profile body */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-12"
                style={{
                  background: 'linear-gradient(180deg, rgba(14,13,32,0) 0%, rgba(14,13,32,0.75) 60%, #0E0D20 100%)',
                }}
              />
            </div>

            {/* 2. Middle Identity, Location, Languages & Bio Section (BioPreviewWidget) */}
            <div className="flex flex-1 flex-col justify-between px-3 pb-2.5 pt-1">
              <div>
                {/* Name + Color-coded Gender/Age Pill + VIP-X badge */}
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-[15px] font-extrabold leading-none text-white">Sana</span>
                  <span className="inline-flex items-center gap-0.5 rounded-full border border-[#FF5CA8]/45 bg-[#FF5CA8]/20 px-1.5 py-0.5 text-[7.5px] font-bold text-white">
                    <span className="text-[#FF5CA8]">♀</span> 24
                  </span>
                  <span className="rounded-full bg-gradient-to-r from-linkup-blue via-linkup-magenta to-linkup-orange px-1.5 py-[1px] text-[6.5px] font-bold italic text-white">
                    VIP-X
                  </span>
                </div>

                {/* Frosted Country Flag Pill + Occupation Pill */}
                <div className="mt-1.5 flex flex-wrap items-center gap-1 text-[7.5px]">
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2 py-0.5 font-semibold text-white">
                    🇯🇵 Osaka, Japan
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/[0.08] px-2 py-0.5 text-white/90">
                    Product Designer
                  </span>
                </div>

                {/* Spoken & Learning Languages (EnhancedLanguageBadge style) */}
                <div className="mt-1.5 flex items-center gap-1.5 text-[7.5px] text-white/90">
                  <span className="inline-flex items-center gap-1 rounded-md bg-white/[0.06] px-1.5 py-0.5 font-semibold">
                    JP <span className="h-1 w-3.5 rounded-full bg-linkup-success" />
                  </span>
                  <span className="text-white/40">→</span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-white/[0.06] px-1.5 py-0.5 font-semibold">
                    EN
                    <span className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <span key={n} className={`h-1 w-1 rounded-full ${n <= 3 ? 'bg-linkup-purple-light' : 'bg-white/20'}`} />
                      ))}
                    </span>
                  </span>
                </div>

                {/* Readable Bio */}
                <p className="mt-1.5 line-clamp-2 text-[8.5px] leading-snug text-white/85">
                  Product designer in Osaka looking for language partners, travel stories &amp; genuine connections.
                </p>

                {/* Inline Expandable About Me breakdown */}
                {expanded && (
                  <div className="mt-1.5 flex flex-wrap gap-1 border-t border-white/10 pt-1.5 text-[7px] text-white/80">
                    <span className="rounded-full bg-white/10 px-1.5 py-0.5">✨ ENFP</span>
                    <span className="rounded-full bg-white/10 px-1.5 py-0.5">♓ Pisces · Dragon</span>
                    <span className="rounded-full bg-white/10 px-1.5 py-0.5">🎨 Design &amp; Ramen</span>
                  </div>
                )}
              </div>

              {/* 3. Sculpted Bottom Action Dock: Pass (✕) · Expand (⌃) · Heart (♥) */}
              <div className="mt-2 flex items-center justify-center gap-3.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-[#FF6B81]">
                  <X size={16} strokeWidth={2.5} />
                </span>
                <button
                  type="button"
                  onClick={() => setExpanded((e) => !e)}
                  aria-label={expanded ? 'Collapse About Me' : 'Expand About Me'}
                  className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                    expanded
                      ? 'border-linkup-purple-light/55 bg-linkup-purple/25 text-white'
                      : 'border-white/15 bg-white/10 text-white/90 hover:bg-white/15'
                  }`}
                >
                  <ChevronUp size={15} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
                </button>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#FF3CAC] to-[#7C3AED] text-white shadow-lg shadow-[#FF3CAC]/40">
                  <Heart size={15} className="fill-white text-white" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ScreenShell>
  );
}

/** Mirrors moments_screen.dart + story_strip.dart + post_card.dart + shorts_screen.dart + short_card.dart */
function MomentsScreen() {
  const [feedTab, setFeedTab] = useState('For You');
  const [mode, setMode] = useState('moments');
  const [storiesExpanded, setStoriesExpanded] = useState(true);
  const [shortPaused, setShortPaused] = useState(false);
  const [shortLiked, setShortLiked] = useState(true);
  const [shortBookmarked, setShortBookmarked] = useState(false);

  const feedTabs = ['For You', 'Following', 'Subscribed'];
  const stories = [
    { seed: 0, name: 'My Story', own: true, unseen: false },
    { seed: 5, name: 'Sana', unseen: true },
    { seed: 2, name: 'Jiho', unseen: true },
    { seed: 3, name: 'Lucía', unseen: true },
    { seed: 4, name: 'Ravi', unseen: false },
  ];

  return (
    <ScreenShell>
      <div className="flex h-full flex-col">
        {/* Top bar: bar_chart | search pill | orange bolt | bell with badge | edit_note */}
        <div className="flex shrink-0 items-center gap-1.5 px-3 pb-1.5 pt-1">
          <BarChart2 size={15} className="shrink-0 text-linkup-purple" />
          <div className="flex h-7 min-w-0 flex-1 items-center gap-1.5 rounded-full bg-linkup-surface px-2.5 text-[9px] text-linkup-muted">
            <Search size={11} className="shrink-0" />
            <span className="truncate">Search @user, #hashtag</span>
          </div>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-linkup-orange/15">
            <Zap size={13} className="text-linkup-orange" />
          </span>
          <span className="relative shrink-0">
            <Bell size={15} className="text-white/90" />
            <span className="absolute -right-1 -top-1 flex h-3 min-w-[12px] items-center justify-center rounded-full bg-[#EC4899] px-0.5 text-[7px] font-bold">
              3
            </span>
          </span>
          <SquarePen size={15} className="shrink-0 text-white/90" />
        </div>

        {/* Collapsible Story Ring Strip (story_strip.dart — hidden in Shorts mode) */}
        {mode === 'moments' && (
          <div className="shrink-0 px-3 pb-1">
            <div className="flex items-center pb-1">
              <button
                type="button"
                onClick={() => setStoriesExpanded((e) => !e)}
                aria-label={storiesExpanded ? 'Collapse Stories' : 'Expand Stories'}
                className="flex h-5 w-5 items-center justify-center rounded-md border border-linkup-purple/45 bg-linkup-purple/20 text-white transition hover:bg-linkup-purple/35"
              >
                {storiesExpanded ? <Minus size={11} /> : <Plus size={11} />}
              </button>
              <span className="ml-2 font-display text-[11px] font-bold text-white/90">Stories</span>
              {!storiesExpanded && (
                <span className="brand-gradient ml-2 rounded-full px-1.5 py-[1px] text-[7.5px] font-bold text-white">
                  3 new
                </span>
              )}
            </div>

            {storiesExpanded && (
              <div className="flex items-start gap-2 overflow-hidden pb-0.5">
                {stories.map((s) => (
                  <div key={s.name} className="flex w-[46px] shrink-0 flex-col items-center">
                    <div className="relative">
                      <div
                        className={`rounded-full p-[1.5px] ${
                          s.unseen
                            ? 'brand-gradient'
                            : s.own
                              ? 'border border-white/15'
                              : 'border border-white/25'
                        }`}
                      >
                        <div className="rounded-full bg-[#0A0A1A] p-[1.5px]">
                          <Avatar seed={s.seed} size="h-9 w-9" />
                        </div>
                      </div>
                      {s.own && (
                        <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-gradient-to-br from-linkup-purple to-linkup-purple-light text-white ring-2 ring-[#0A0A1A]">
                          <Plus size={8} strokeWidth={3} />
                        </span>
                      )}
                    </div>
                    <span
                      className={`mt-1 w-full truncate text-center text-[7.5px] leading-tight ${
                        s.unseen ? 'font-semibold text-white/90' : s.own ? 'text-white/85' : 'text-white/50'
                      }`}
                    >
                      {s.name}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab row: Side-scrollable For You / Following / Subscribed + clickable Moments/Shorts pill */}
        <div className="flex shrink-0 items-center gap-1.5 border-b border-white/10 px-3 pb-1.5">
          <div className="relative min-w-0 flex-1">
            <div className="flex items-center gap-3 overflow-x-auto whitespace-nowrap pr-4 text-[10px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {feedTabs.map((t) => {
                const selected = feedTab === t;
                const isSub = t === 'Subscribed';
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFeedTab(t)}
                    className={`shrink-0 whitespace-nowrap pb-1 font-display transition ${
                      selected
                        ? isSub
                          ? 'border-b-2 border-[#EC4899] font-bold text-[#EC4899]'
                          : 'border-b-2 border-white font-bold text-white'
                        : isSub
                          ? 'text-[#EC4899]/75 hover:text-[#EC4899]'
                          : 'text-linkup-muted hover:text-white/80'
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
            {/* Right fade hint showing Subscribed is horizontally scrollable */}
            <div className="pointer-events-none absolute inset-y-0 right-0 w-5 bg-gradient-to-l from-[#0A0A1A] to-transparent" />
          </div>

          <div className="flex shrink-0 rounded-full bg-linkup-surface p-0.5 text-[8px]">
            <button
              type="button"
              onClick={() => setMode('moments')}
              className={`rounded-full px-2 py-0.5 transition ${
                mode === 'moments' ? 'bg-linkup-purple font-semibold text-white' : 'text-linkup-muted hover:text-white'
              }`}
            >
              Moments
            </button>
            <button
              type="button"
              onClick={() => setMode('shorts')}
              className={`rounded-full px-2 py-0.5 transition ${
                mode === 'shorts' ? 'bg-linkup-purple font-semibold text-white' : 'text-linkup-muted hover:text-white'
              }`}
            >
              Shorts
            </button>
          </div>
        </div>

        {/* Feed body: Moments (post_card.dart) OR Shorts (shorts_screen.dart + short_card.dart) */}
        {mode === 'moments' ? (
          <div className="flex-1 divide-y divide-white/10 overflow-hidden">
            <div className="px-3 py-2.5">
              <span className="mb-1.5 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#E040FB] to-[#AB47BC] px-2 py-0.5 text-[7.5px] font-bold">
                <Rocket size={8} /> Boosted post
              </span>
              <div className="mb-1.5 flex items-center gap-2">
                <div className="relative shrink-0">
                  <Avatar seed={3} size="h-7 w-7" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-linkup-success ring-1 ring-[#0A0A1A]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1">
                    <span className="truncate text-[10px] font-semibold">Lucía</span>
                    <span className="rounded bg-linkup-orange px-1 text-[6.5px] font-bold text-white">VIP</span>
                    <img src="/assets/levels/gift/gift_lv_30-39.png" alt="" className="h-2.5" />
                  </div>
                  <p className="text-[8px] text-linkup-muted">🇪🇸 ES → 🇯🇵 JP · 2h</p>
                </div>
                <span className="rounded-full bg-linkup-purple/20 px-2 py-0.5 text-[8px] font-semibold text-linkup-purple-light">Follow</span>
                <MoreHorizontal size={12} className="text-linkup-muted" />
              </div>
              <p className="mb-2 text-[9.5px] leading-snug text-white/90">
                Finally ordered ramen in Japanese without switching to English! 🍜✨ <span className="text-linkup-cyan">#ramen</span>
              </p>
              <div className="h-20 rounded-xl bg-gradient-to-br from-linkup-orange via-linkup-magenta to-linkup-purple" />
              <div className="mt-2 flex items-center justify-between text-[9px] text-linkup-muted">
                <div className="flex items-center gap-3">
                  <span>❤️ 214</span>
                  <span>💬 38</span>
                  <span className="inline-flex items-center gap-0.5"><Repeat2 size={10} /> 12</span>
                  <span>🎁 12</span>
                </div>
                <Bookmark size={11} />
              </div>
            </div>

            <div className="px-3 py-2.5">
              <div className="mb-1.5 flex items-center gap-2">
                <Avatar seed={6} size="h-7 w-7" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1">
                    <span className="truncate text-[10px] font-semibold">Dmitri</span>
                    <span className="rounded-full bg-gradient-to-r from-linkup-blue via-linkup-magenta to-linkup-orange px-1 text-[6.5px] font-bold italic">
                      VIP-X
                    </span>
                    <span className="rounded-full bg-[#EC4899]/20 px-1.5 text-[7px] font-semibold text-[#EC4899]">
                      Subscribers
                    </span>
                  </div>
                  <p className="text-[8px] text-linkup-muted">🇷🇺 RU → 🇺🇸 EN · 5h</p>
                </div>
                <MoreHorizontal size={12} className="text-linkup-muted" />
              </div>
              <div className="flex h-14 flex-col items-center justify-center rounded-xl border border-linkup-gold/25 bg-linkup-surface text-[9px]">
                <Lock size={13} className="mb-0.5 text-linkup-gold" />
                <span className="inline-flex items-center gap-1">
                  Unlock exclusive post · <LinkTokenIcon size={11} /> 20
                </span>
              </div>
            </div>
          </div>
        ) : (
          /* Interactive Vertical Shorts preview (shorts_screen.dart + short_card.dart) */
          <div className="relative flex-1 overflow-hidden bg-black">
            {/* Full-bleed vertical video canvas — tap to pause/play */}
            <button
              type="button"
              onClick={() => setShortPaused((p) => !p)}
              aria-label={shortPaused ? 'Play Short' : 'Pause Short'}
              className="absolute inset-0 h-full w-full bg-gradient-to-b from-[#1E1B4B] via-[#581C87] to-[#0F172A] text-left"
            >
              {/* Atmospheric ambient glow */}
              <span className="pointer-events-none absolute left-1/2 top-1/3 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-linkup-magenta/35 blur-3xl" />
              <span className="pointer-events-none absolute bottom-1/4 left-1/4 h-32 w-32 rounded-full bg-linkup-cyan/25 blur-3xl" />

              {/* Center Play/Pause indicator */}
              <span
                className={`pointer-events-none absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition ${
                  shortPaused ? 'scale-100 opacity-100' : 'scale-90 opacity-45'
                }`}
              >
                {shortPaused ? <Play size={22} className="ml-0.5 fill-white" /> : <Pause size={18} className="fill-white" />}
              </span>
            </button>

            {/* Top & bottom readability gradients */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/70 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 to-transparent" />

            {/* Top-left creator profile + Clip/Location chips */}
            <div className="absolute left-2.5 right-16 top-2.5">
              <div className="flex items-center gap-1.5">
                <div className="rounded-full bg-white p-[1.5px]">
                  <Avatar seed={0} size="h-7 w-7" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="truncate font-display text-[10.5px] font-bold text-white drop-shadow">Mika</span>
                    <span className="shrink-0 rounded-full bg-gradient-to-r from-linkup-blue via-linkup-magenta to-linkup-orange px-1 text-[6px] font-bold italic">
                      VIP-X
                    </span>
                    <img src="/assets/levels/gift/gift_lv_50-59.png" alt="" className="h-2.5 shrink-0" />
                  </div>
                  <p className="truncate text-[8px] text-white/75 drop-shadow">@mika.voice</p>
                </div>
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1">
                <span className="inline-flex items-center gap-0.5 rounded-full bg-[#6366F1]/85 px-1.5 py-0.5 text-[7px] font-bold text-white">
                  <Video size={8} /> Clip · Live
                </span>
                <span className="inline-flex items-center gap-0.5 rounded-full bg-black/55 px-1.5 py-0.5 text-[7px] font-semibold text-white">
                  <MapPin size={8} className="text-[#38BDF8]" /> Tokyo, JP
                </span>
              </div>
            </div>

            {/* Top-right prominent Follow button */}
            <span className="absolute right-2.5 top-3 rounded-full bg-linkup-purple px-2.5 py-1 text-[8px] font-bold text-white shadow">
              Follow
            </span>

            {/* Right action rail: Like, Comment, Repost, Gift, Share, Bookmark */}
            <div className="absolute bottom-14 right-2 flex flex-col items-center gap-2 text-white">
              <button
                type="button"
                onClick={() => setShortLiked((l) => !l)}
                className="flex flex-col items-center gap-0.5"
                aria-label="Like Short"
              >
                <Heart size={16} className={shortLiked ? 'fill-red-500 text-red-500' : 'text-white'} />
                <span className="text-[7.5px] font-semibold drop-shadow">{shortLiked ? '1.4K' : '1.3K'}</span>
              </button>
              <span className="flex flex-col items-center gap-0.5">
                <MessageCircle size={15} />
                <span className="text-[7.5px] font-semibold drop-shadow">128</span>
              </span>
              <span className="flex flex-col items-center gap-0.5">
                <Repeat2 size={15} />
                <span className="text-[7.5px] font-semibold drop-shadow">42</span>
              </span>
              <span className="flex flex-col items-center gap-0.5">
                <Gift size={15} className="text-[#FF6B9D]" />
                <span className="text-[7.5px] font-semibold drop-shadow">64</span>
              </span>
              <span className="flex flex-col items-center gap-0.5">
                <Send size={14} />
                <span className="text-[7px] font-semibold drop-shadow">Share</span>
              </span>
              <button
                type="button"
                onClick={() => setShortBookmarked((b) => !b)}
                className="flex flex-col items-center gap-0.5"
                aria-label="Bookmark Short"
              >
                <Bookmark size={14} className={shortBookmarked ? 'fill-linkup-gold text-linkup-gold' : 'text-white'} />
              </button>
            </div>

            {/* Bottom-left caption & remaining time badge */}
            <div className="absolute bottom-3 left-2.5 right-14">
              <p className="line-clamp-2 text-[9px] leading-snug text-white drop-shadow">
                Late-night street ramen &amp; Japanese tongue twisters from tonight&apos;s live stream! 🍜🎙️{' '}
                <span className="text-linkup-cyan">#tokyo #languageexchange</span>
              </p>
              <span className="mt-1 inline-block rounded-full bg-black/55 px-1.5 py-0.5 text-[7.5px] font-semibold tabular-nums text-white">
                -0:18
              </span>
            </div>

            {/* Bottom-right Create a Short button (_CreateShortButton) */}
            <span
              title="Create a Short"
              className="absolute bottom-3 right-2.5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-linkup-purple to-linkup-purple-light shadow-lg"
            >
              <Plus size={16} className="text-white" />
            </span>

            {/* Bottom edge progress bar */}
            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-white/25">
              <div className="h-full w-2/5 bg-white" />
            </div>
          </div>
        )}
      </div>
    </ScreenShell>
  );
}

/** Mirrors messages_screen.dart + following_live_tile.dart + conversation_tile.dart */
function MessagesScreen() {
  const [groupsExpanded, setGroupsExpanded] = useState(true);
  const [showPublicGroups, setShowPublicGroups] = useState(true);

  const publicGroups = [
    { name: 'JP Study Club', msg: 'Sana: Practice at 8?', unread: 5, seeds: [5, 0], extra: 14 },
    { name: 'Global Music', msg: 'Jiho: Dropping lo-fi', unread: 2, seeds: [2, 3], extra: 9 },
  ];
  const privateGroups = [
    { name: 'Tokyo Trip Squad', msg: 'Mika: Flight booked!', unread: 3, seeds: [0, 4], extra: 4 },
    { name: 'Host Mods', msg: 'Alex: Room ready', unread: 0, seeds: [1, 6], extra: 2 },
  ];
  const activeGroups = showPublicGroups ? publicGroups : privateGroups;

  const convos = [
    {
      seed: 0,
      name: 'Mika',
      gradientName: true,
      vip: 'VIP-X',
      giftBadge: 'gift_lv_50-59.png',
      status: 'studying',
      time: '12/12 20:14',
      msg: '🎙️ Invited you to Tokyo ⇄ LA Café',
      unread: 1,
      myTurn: true,
      pinned: true,
      online: true,
      inRoom: true,
    },
    {
      seed: 2,
      name: 'Jiho',
      vip: 'VIP',
      giftBadge: 'gift_lv_20-29.png',
      status: 'online',
      time: '12/12 20:10',
      msg: '내일 같이 영어 연습할래요?',
      unread: 2,
      myTurn: true,
      online: true,
    },
    {
      seed: 3,
      name: 'Lucía',
      status: 'socializing',
      time: '12/12 19:45',
      msg: '🎁 Sent you a Rose',
      unread: 0,
    },
    {
      seed: 4,
      name: 'Ravi',
      status: 'online',
      time: '12/12 18:20',
      msg: 'Thanks for the practice session!',
      unread: 0,
      online: true,
    },
    {
      seed: 5,
      name: 'Sana',
      vip: 'VIP-X',
      status: 'studying',
      time: '12/12 17:05',
      msg: 'See you in the study room!',
      unread: 0,
      online: true,
    },
  ];

  const visibleConvos = groupsExpanded ? convos.slice(0, 4) : convos;

  return (
    <ScreenShell>
      <div className="relative flex h-full flex-col">
        {/* Search bar + purple + New DM button */}
        <div className="flex items-center gap-1.5 px-3 pb-1.5 pt-1">
          <div className="flex h-7 flex-1 items-center gap-1.5 rounded-full bg-linkup-surface px-2.5 text-[9.5px] text-linkup-muted">
            <Search size={11} /> Search
          </div>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-linkup-purple text-white shadow">
            <Plus size={14} />
          </span>
        </div>

        {/* Compact bordered filter chips: All, Online, Unread, My turn */}
        <div className="flex gap-1 px-3 pb-1.5 text-[8.5px]">
          {['All', 'Online', 'Unread', 'My turn'].map((f, i) => (
            <span
              key={f}
              className={`rounded-xl border px-2 py-0.5 ${
                i === 0
                  ? 'border-linkup-purple/60 bg-linkup-purple/20 font-semibold text-linkup-orange'
                  : 'border-white/10 bg-white/[0.04] text-linkup-muted'
              }`}
            >
              {f}
            </span>
          ))}
        </div>

        {/* Collapsible Groups section (messages_screen.dart _buildGroupChatsSection) */}
        <div className="border-b border-white/[0.06] pb-1.5 pt-0.5">
          <div className="flex items-center px-3 pb-1.5">
            <button
              type="button"
              onClick={() => setGroupsExpanded((e) => !e)}
              aria-label={groupsExpanded ? 'Collapse Groups' : 'Expand Groups'}
              className="flex h-5 w-5 items-center justify-center rounded-md border border-linkup-purple/50 bg-linkup-purple/20 text-white transition hover:bg-linkup-purple/35"
            >
              {groupsExpanded ? <Minus size={11} /> : <Plus size={11} />}
            </button>
            <span className="ml-2 font-display text-[11px] font-bold text-white">Groups</span>
            <div className="ml-auto flex rounded-full border border-white/10 bg-[#1A1A3E] p-0.5 text-[8px]">
              <button
                type="button"
                onClick={() => {
                  setShowPublicGroups(true);
                  setGroupsExpanded(true);
                }}
                className={`rounded-full px-2 py-0.5 transition ${
                  showPublicGroups ? 'bg-linkup-purple font-bold text-white' : 'text-white/55 hover:text-white'
                }`}
              >
                Public
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowPublicGroups(false);
                  setGroupsExpanded(true);
                }}
                className={`rounded-full px-2 py-0.5 transition ${
                  !showPublicGroups ? 'bg-linkup-purple font-bold text-white' : 'text-white/55 hover:text-white'
                }`}
              >
                Private
              </button>
            </div>
          </div>

          {groupsExpanded && (
            <div className="grid grid-cols-2 gap-1.5 px-3">
              {activeGroups.map((g) => {
                const accentBg = showPublicGroups ? 'bg-[#10B981]' : 'bg-linkup-purple';
                const cardStyle = showPublicGroups
                  ? 'border-[#10B981]/60 bg-gradient-to-br from-[#11352B] to-[#102424]'
                  : 'border-linkup-purple/60 bg-gradient-to-br from-[#2B1B54] to-[#1A163A]';
                return (
                  <div key={g.name} className={`rounded-xl border px-2 py-1.5 ${cardStyle}`}>
                    <div className="flex items-center gap-1">
                      <div className="flex shrink-0 items-center -space-x-1.5">
                        {g.seeds.map((s) => (
                          <Avatar key={s} seed={s} size="h-4 w-4" ring="ring-1 ring-[#121228]" />
                        ))}
                        <span className={`flex h-4 w-4 items-center justify-center rounded-full text-[6.5px] font-extrabold text-white ring-1 ring-[#121228] ${accentBg}`}>
                          +{g.extra}
                        </span>
                      </div>
                      <p className="min-w-0 flex-1 truncate font-display text-[9px] font-bold text-white">{g.name}</p>
                      {g.unread > 0 && (
                        <span className="shrink-0 rounded-full bg-linkup-error px-1 text-[7px] font-bold text-white">
                          {g.unread}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 truncate text-[8px] text-white/60">{g.msg}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Pinned Following Live tile (following_live_tile.dart) */}
        <div className="flex items-center gap-2 border-b border-white/[0.06] bg-linkup-purple/10 px-3 py-1.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#EF4444] to-linkup-purple">
            <Radio size={14} className="text-white" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-[10px] font-semibold leading-tight">Following Live</p>
            <p className="mt-0.5 truncate text-[8.5px] font-medium text-white/90">Mika • Tokyo ⇄ LA Café (Join)</p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-0.5">
            <span className="text-[7.5px] text-linkup-muted">20:12</span>
            <span className="flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-[#EF4444] px-1 text-[7.5px] font-bold text-white">
              3
            </span>
          </div>
        </div>

        {/* 3-Tier DM ConversationTiles (conversation_tile.dart) */}
        <div className="flex-1 divide-y divide-white/[0.06] overflow-hidden">
          {visibleConvos.map((c) => (
            <div
              key={c.name}
              className={`flex items-center gap-2 px-3 py-1.5 ${c.pinned ? 'bg-linkup-purple/10' : ''}`}
            >
              <div className="relative shrink-0">
                <Avatar
                  seed={c.seed}
                  size="h-8 w-8"
                  ring={c.inRoom ? 'ring-2 ring-linkup-cyan ring-offset-1 ring-offset-[#0A0A1A]' : ''}
                />
                {c.online && (
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-linkup-success ring-2 ring-[#0A0A1A]" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                {/* Tier 1 (Top Right): Named status icon + timestamp */}
                <div className="flex items-center justify-end gap-1">
                  {c.status && <NamedStatusDot type={c.status} />}
                  <span className="text-[7.5px] text-linkup-muted">{c.time}</span>
                </div>
                {/* Tier 2 (Middle): Name + VIP + Gift Level badges */}
                <div className="flex items-center gap-1">
                  <span className={`truncate text-[10px] font-semibold leading-tight ${c.gradientName ? 'brand-text font-bold' : 'text-white'}`}>
                    {c.name}
                  </span>
                  {c.vip && (
                    <span
                      className={`shrink-0 rounded px-1 py-[0.5px] text-[6.5px] font-bold ${
                        c.vip === 'VIP-X'
                          ? 'bg-gradient-to-r from-linkup-blue via-linkup-magenta to-linkup-orange italic text-white'
                          : 'bg-linkup-orange text-white'
                      }`}
                    >
                      {c.vip}
                    </span>
                  )}
                  {c.giftBadge && <img src={`/assets/levels/gift/${c.giftBadge}`} alt="" className="h-2.5 shrink-0" />}
                </div>
                {/* Tier 3 (Bottom): Preview + My Turn pill + purple unread circle */}
                <div className="mt-0.5 flex items-center gap-1">
                  <p className="min-w-0 flex-1 truncate text-[8.5px] text-linkup-muted">{c.msg}</p>
                  {c.myTurn && (
                    <span className="shrink-0 rounded-md bg-linkup-success/15 px-1.5 py-[1px] text-[7px] font-semibold text-linkup-success">
                      My Turn
                    </span>
                  )}
                  {c.unread > 0 && (
                    <span className="flex h-3.5 min-w-[14px] shrink-0 items-center justify-center rounded-full bg-linkup-purple px-1 text-[7.5px] font-bold text-white">
                      {c.unread}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Floating Create Group FAB */}
        <span className="absolute bottom-2 right-3 flex h-8 w-8 items-center justify-center rounded-2xl bg-linkup-purple shadow-lg shadow-linkup-purple/40">
          <UserPlus size={14} className="text-white" />
        </span>
      </div>
    </ScreenShell>
  );
}

/** Mirrors profile_screen.dart + BookmarksCard + EngagementCard + Saved Streams */
function ProfileScreen() {
  return (
    <ScreenShell>
      <div className="space-y-2 px-3 pt-1">
        {/* Top bar: LT Token pill | Diamond pill | Backpack ··· Share | Settings */}
        <div className="flex items-center gap-1">
          <span className="inline-flex items-center gap-1 rounded-full border border-[#444444] bg-[#2A2A2A] py-0.5 pl-1 pr-2 text-[9px] font-bold text-white">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-br from-[#FF8C42] to-[#FFAA00] font-display text-[6px] font-black text-white">
              LT
            </span>
            1,450
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#444444] bg-[#2A2A2A] py-0.5 pl-1 pr-2 text-[9px] font-bold text-white">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-br from-[#60A5FA] to-[#818CF8] text-[8px]">
              💎
            </span>
            620
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#444444] bg-[#2A2A2A] text-white">
            <Backpack size={11} />
          </span>
          <span className="ml-auto flex h-6 w-6 items-center justify-center rounded-full border border-[#444444] bg-[#2A2A2A] text-white">
            <Share2 size={11} />
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#444444] bg-[#2A2A2A] text-white">
            <Settings size={11} />
          </span>
        </div>

        {/* Profile header directly on dark canvas (_ProfileHeader) */}
        <div className="flex items-center gap-2.5 py-0.5">
          <div className="relative h-12 w-12 shrink-0">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#00BCD4] via-[#2196F3] to-[#18FFFF] p-[2px] shadow-[0_0_12px_rgba(0,188,212,0.45)]">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0A0A1A]">
                <Avatar seed={0} size="h-10 w-10" />
              </div>
            </div>
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-linkup-success ring-2 ring-[#0A0A1A]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1">
              <span className="brand-text truncate font-display text-xs font-extrabold">Mika</span>
              <NamedStatusDot type="studying" />
              <span className="shrink-0 rounded-full bg-gradient-to-r from-linkup-blue via-linkup-magenta to-linkup-orange px-1.5 py-[0.5px] text-[6.5px] font-bold italic">
                VIP-X
              </span>
              <img src="/assets/levels/gift/gift_lv_50-59.png" alt="Gift level 52" className="h-2.5 shrink-0" />
            </div>
            <div className="mt-0.5 flex items-center gap-1 text-[8.5px] text-linkup-muted">
              <span>@mika.voice</span>
              <Copy size={8} />
            </div>
            <div className="mt-1 flex items-center gap-2.5 text-[8.5px]">
              <span><b className="font-display text-[10px] text-white">142</b> <span className="text-linkup-muted">Following</span></span>
              <span><b className="font-display text-[10px] text-linkup-success">1.2k</b> <span className="text-linkup-muted">Followers</span></span>
            </div>
          </div>
          <ChevronRight size={15} className="shrink-0 text-white/50" />
        </div>

        {/* Stats Row: Day Streak | Visitors | LINKed (_StatsRow, 3 equal #2A2A2A cards) */}
        <div className="grid grid-cols-3 gap-1.5">
          <div className="flex flex-col justify-center rounded-xl bg-[#2A2A2A] px-2 py-2">
            <div className="flex items-center gap-1">
              <span className="text-[11px] leading-none">🔥</span>
              <span className="font-display text-xs font-extrabold leading-none text-white">14</span>
            </div>
            <p className="mt-1 truncate text-[7.5px] font-medium text-linkup-muted">Day Streak</p>
          </div>
          <div className="flex flex-col justify-center rounded-xl bg-[#2A2A2A] px-2 py-2">
            <div className="flex items-center gap-1">
              <Eye size={11} className="shrink-0 text-white/75" />
              <span className="font-display text-xs font-extrabold leading-none text-white">96</span>
              <span className="rounded-full border border-linkup-error/70 bg-linkup-error/20 px-1 py-[0.5px] text-[6.5px] font-bold leading-none text-linkup-error">
                +4
              </span>
            </div>
            <p className="mt-1 truncate text-[7.5px] font-medium text-linkup-muted">Visitors</p>
          </div>
          <div className="flex flex-col justify-center rounded-xl bg-[#2A2A2A] px-2 py-2">
            <div className="flex items-center gap-1">
              <Heart size={11} className="shrink-0 fill-linkup-magenta text-linkup-magenta" />
              <span className="font-display text-xs font-extrabold leading-none text-white">12</span>
              <span className="rounded-full border border-linkup-magenta/70 bg-linkup-magenta/20 px-1 py-[0.5px] text-[6.5px] font-bold leading-none text-linkup-magenta">
                +3
              </span>
            </div>
            <p className="mt-1 truncate text-[7.5px] font-medium text-linkup-muted">LINKed</p>
          </div>
        </div>

        {/* Real neon-mascot Profile .webp banner cards */}
        <div className="space-y-1.5">
          <div className="relative flex items-center overflow-hidden rounded-full">
            <img src="/assets/profile/profile_moments_shorts.webp" alt="Moments & Shorts" className="w-full object-contain" />
            <span className="absolute right-2.5 flex items-center gap-0.5 font-display text-[11px] font-bold text-white">
              32 <ChevronRight size={12} className="text-white/55" />
            </span>
          </div>
          <div className="relative flex items-center overflow-hidden rounded-full">
            <img src="/assets/profile/profile_bookmarks.webp" alt="Bookmarks" className="w-full object-contain" />
            <span className="absolute right-2.5 flex items-center gap-0.5 font-display text-[11px] font-bold text-white">
              18 <ChevronRight size={12} className="text-white/55" />
            </span>
          </div>
          <div className="relative flex items-center overflow-hidden rounded-full">
            <img src="/assets/profile/profile_engagement.webp" alt="Engagement" className="w-full object-contain" />
            <span className="absolute right-2.5 flex items-center">
              <ChevronRight size={12} className="text-white/55" />
            </span>
          </div>
        </div>

        {/* Full-width Shop Banner (shop_banner.jpg) */}
        <div className="overflow-hidden rounded-2xl shadow-md shadow-blue-600/25">
          <img src="/assets/profile/shop_banner.jpg" alt="LinkUp Shop" className="h-[64px] w-full object-cover" />
        </div>

        {/* VIP-X Saved Streams .webp banner card */}
        <div className="relative flex items-center overflow-hidden rounded-full">
          <img src="/assets/profile/profile_saved_streams.webp" alt="Saved Streams" className="w-full object-contain" />
          <span className="absolute right-2.5 flex items-center gap-0.5 font-display text-[11px] font-bold text-white">
            4 <ChevronRight size={12} className="text-white/55" />
          </span>
        </div>
      </div>
    </ScreenShell>
  );
}

const SCREENS = { messages: MessagesScreen, rooms: RoomsScreen, moments: MomentsScreen, connect: ConnectScreen, profile: ProfileScreen };
// Mirrors lib/screens/main_shell.dart & lib/widgets/bottom_nav_bar.dart exact order
const NAV_ORDER = ['messages', 'rooms', 'moments', 'connect', 'profile'];

export default function AppPreviewSection() {
  const [active, setActive] = useState('messages');
  const tab = APP_TABS.find((t) => t.id === active);
  const Screen = SCREENS[active];

  return (
    <section id="features" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Inside the app"
          title={<>Five spaces. <span className="brand-text">One community.</span></>}
          subtitle="Tap through the same five tabs you'll find in LinkUp."
        />

        <div role="tablist" aria-label="App sections" className="mx-auto mb-12 flex max-w-3xl flex-wrap justify-center gap-2 rounded-2xl bg-linkup-surface p-1.5">
          {APP_TABS.map((t) => {
            const Icon = TAB_ICONS[t.id];
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={active === t.id}
                onClick={() => setActive(t.id)}
                className={`tab flex items-center gap-2 ${active === t.id ? 'tab-active' : ''}`}
              >
                <Icon size={16} /> {t.short}
              </button>
            );
          })}
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div key={active} className="animate-fadeup">
            <h3 className="text-3xl font-bold">{tab.title}</h3>
            <p className="mt-3 text-lg text-linkup-muted">{tab.blurb}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {tab.points.map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-linkup-purple/20">
                    <Check size={12} className="text-linkup-purple-light" />
                  </span>
                  <span className="text-sm text-white/85">{p}</span>
                </li>
              ))}
            </ul>

            {active === 'rooms' && (
              <div className="mt-8">
                <p className="mb-3 text-sm font-semibold text-linkup-muted">Room topics</p>
                <div className="flex flex-wrap gap-2">
                  {ROOM_TOPICS.map((t) => <span key={t} className="pill">{t}</span>)}
                </div>
              </div>
            )}
            {active === 'connect' && (
              <div className="mt-8">
                <p className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-linkup-muted">
                  <MapPin size={14} /> {LANGUAGES.length} languages for your profile
                </p>
                <div className="flex flex-wrap gap-2">
                  {LANGUAGES.map((l) => <span key={l} className="pill">{l}</span>)}
                </div>
              </div>
            )}
            {active === 'moments' && (
              <div className="card mt-8 flex items-center gap-4 p-4">
                <Play className="shrink-0 text-linkup-magenta" />
                <p className="text-sm text-white/80">Post 24-hour <b>Stories</b> right above your feed, save highlights to permanent profile <b>Storyboards</b>, or swipe through full-screen vertical <b>Shorts</b>.</p>
              </div>
            )}
            {active === 'messages' && (
              <div className="card mt-8 flex items-center gap-4 p-4">
                <Gift className="text-linkup-orange" />
                <p className="text-sm text-white/80">With <b>Block Unknown Chat</b> on, people you don&apos;t know have to send one of your chosen gifts before they can message you.</p>
              </div>
            )}
          </div>

          <div className="relative">
            <div className="brand-gradient absolute inset-0 m-auto h-72 w-72 rounded-full opacity-25 blur-[90px]" />
            <Phone>
              <div key={active} className="animate-fadeup h-full">
                <Screen />
              </div>
              {/* Bottom nav — mirrors LinkUpBottomNav (bottom_nav_bar.dart) */}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-around border-t border-white/10 bg-linkup-surface px-1 py-1.5">
                {NAV_ORDER.map((id) => {
                  const Icon = TAB_ICONS[id];
                  const isSelected = active === id;
                  return (
                    <button
                      key={id}
                      onClick={() => setActive(id)}
                      aria-label={APP_TABS.find((t) => t.id === id).title}
                      className="flex w-12 flex-col items-center gap-0.5"
                    >
                      <span
                        className={`relative flex h-6 w-8 items-center justify-center rounded-xl transition ${
                          isSelected ? 'bg-linkup-purple/20 text-linkup-purple' : 'text-linkup-muted'
                        }`}
                      >
                        <Icon size={15} />
                        {id === 'messages' && (
                          <span className="absolute -right-1 -top-1 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-linkup-error px-1 text-[7px] font-bold text-white ring-1 ring-linkup-surface">
                            8
                          </span>
                        )}
                      </span>
                      <span className={`text-[7.5px] leading-none ${isSelected ? 'font-semibold text-linkup-purple' : 'text-linkup-muted'}`}>
                        {NAV_LABELS[id]}
                      </span>
                      <span className={`h-1 w-1 rounded-full transition ${isSelected ? 'bg-linkup-purple' : 'bg-transparent'}`} />
                    </button>
                  );
                })}
              </div>
            </Phone>
          </div>
        </div>
      </div>
    </section>
  );
}
