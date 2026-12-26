// Product data mirrored from the LinkUp Flutter app (C:\Users\casas\OneDrive\Desktop\voiceroom).
// Source files are noted per section — keep these in sync when the app changes.
// The server (functions/src/catalog) is authoritative; these values are for display.

// lib/config/constants.dart
export const APP = {
  name: 'LinkUp',
  tagline: 'Talk. Stream. Meet. Belong.',
  androidPackage: 'com.linkup.linkup',
  websiteUrl: 'https://linkupmobile.xyz',
  // TODO: replace with the real store listing URLs once published.
  appStoreUrl: '#download',
  playStoreUrl: '#download',
  // Upload C:\Users\casas\OneDrive\Desktop\voiceroom\build\app\outputs\flutter-apk\app-release.apk
  // to Firebase Storage (bucket: linkup-8394d.firebasestorage.app) at releases/linkup-latest.apk
  // and ensure public read access (or append the Firebase Console download &token=...).
  apkUrl:
    'https://firebasestorage.googleapis.com/v0/b/linkup-8394d.firebasestorage.app/o/releases%2Flinkup-latest.apk?alt=media',
  apkFilename: 'LinkUp-latest.apk',
  supportEmail: 'support@linkupmobile.xyz',
};

export const STATS = [
  { value: '19', label: 'Profile languages' },
  { value: '10', label: 'Seats per room stage' },
];

// lib/config/constants.dart → roomTopics
export const ROOM_TOPICS = [
  'Language Exchange', 'Music', 'Gaming', 'Education', 'Culture',
  'Casual Chat', 'Reading Plan', 'Debate', 'Storytelling', 'Trivia',
];

// lib/config/constants.dart → datingLanguages
export const LANGUAGES = [
  'English', 'Japanese', 'Spanish', 'French', 'German', 'Korean',
  'Chinese (Simplified)', 'Chinese (Traditional)', 'Portuguese', 'Arabic',
  'Russian', 'Italian', 'Hindi', 'Thai', 'Vietnamese', 'Turkish',
  'Indonesian', 'Dutch', 'Swedish',
];

// lib/screens/main_shell.dart + bottom_nav_bar.dart — exact 5 bottom-nav tabs in order:
// Messages → Rooms → Moments → LINK → Profile
export const APP_TABS = [
  {
    id: 'messages',
    title: 'Messages & AI Translation',
    short: 'Messages',
    blurb: 'Chat with anyone in any language. Messages translate right in the chat, with collapsible Public & Private group chats and full control over who can reach you.',
    points: [
      'AI translation in your chats',
      'Collapsible Public & Private Group Chats bar',
      'Following Live feed & room invites in chat',
      'Named Status & My Turn reply indicators',
      'Self-destructing messages (VIP)',
      'Block Unknown Chat: strangers send a gift first',
    ],
  },
  {
    id: 'rooms',
    title: 'Voice & Live Rooms',
    short: 'Rooms',
    blurb: 'Host or join live voice and video rooms with 2 host seats and 8 guest seats, or go live from PC via Enhanced OBS Broadcasting for Gamers & VTubers.',
    points: [
      '2 host + 8 guest seats on every stage',
      'Voice, Mobile Live & Enhanced OBS Desktop Streaming',
      '16:9 PC Gaming & 9:16 Vertical VTuber modes',
      'AI live captions while people speak',
      'Room Boosts & floating mini-window on Android',
      'Moderator tools, room levels, and room menus',
    ],
  },
  {
    id: 'moments',
    title: 'Moments, Stories & Shorts',
    short: 'Moments',
    blurb: 'Share 24-hour Stories, permanent profile Storyboards, photo/text Moments, and vertical Shorts. Scroll For You, Following, and Subscribed feeds and send gifts on posts.',
    points: [
      'Collapsible 24-hour Stories ring strip & Storyboards',
      'For You, Following & Subscribed feeds',
      'Full-screen vertical Shorts video player',
      'Long posts up to 20,000 chars & Pay-to-Unlock (VIP)',
      'Gifts, comments & clip highlights from Saved Streams',
      'Boost Center & Moments/Shorts leaderboards',
    ],
  },
  {
    id: 'connect',
    title: 'LINK Connections',
    short: 'LINK',
    blurb: 'Explore Blue-Purple-Pink gradient LINK cards to meet language partners and new friends globally, locally, or across up to 5 chosen countries. Exclusive to VIP-X members with completed profiles.',
    points: [
      'Blue-Purple-Pink gradient LINK cards with up to 6 photos',
      'Global, Local (km range) & LINK Country Filter (up to 5 countries)',
      '19 languages with 1–5 fluency levels & country flag pills',
      'Inline expandable About Me (MBTI, zodiac, hobbies & more)',
      'Segmented Gender filters, Profile Boosts & Pass / Expand / Heart dock',
      'VIP-X exclusive · Real people only (strict anti-bot & anti-AI policy)',
    ],
  },
  {
    id: 'profile',
    title: 'Profile & Effects',
    short: 'Profile',
    blurb: 'Make your profile stand out with Storyboards, GIF avatars, animated avatar frames, entrance effects, chat bubbles, and a gift wall.',
    points: [
      'Permanent Storyboards (1 Free · 5 VIP · 10 VIP-X)',
      'Animated GIF Profile Picture (VIP-X) & avatar frames',
      'Custom chat bubbles & Gradient Profile Name (VIP-X Lifetime)',
      'Backpack inventory, Shop & gift wall',
      'Saved Live Streams — watch, clip & download (VIP-X)',
      'Profile visitors (VIP) & LINKed Hearts (VIP-X)',
    ],
  },
];

// lib/models/currency.dart
export const DIAMOND_RATES = {
  free: 0.10,
  vip: 0.15,
  moderatorBonus: 0.025,
  spendBonus: 0.10,
  spendBonusThresholdUsd: 500,
};

// lib/models/store_products.dart → tokenPackages
export const TOKEN_PACKAGES = [
  { usd: 1, tokens: 50 },
  { usd: 5, tokens: 250 },
  { usd: 10, tokens: 505 },
  { usd: 25, tokens: 1300 },
  { usd: 50, tokens: 2750 },
  { usd: 100, tokens: 6000 },
];

// functions/src/catalog/products.js → WEB_TOKEN_PACKAGES (+10% web bonus via Stripe Checkout)
export const WEB_TOKEN_PACKAGES = [
  { id: 'linkup_web_tokens_55', usd: 1, tokens: 55, inAppTokens: 50 },
  { id: 'linkup_web_tokens_275', usd: 5, tokens: 275, inAppTokens: 250 },
  { id: 'linkup_web_tokens_556', usd: 10, tokens: 556, inAppTokens: 505, popular: true },
  { id: 'linkup_web_tokens_1430', usd: 25, tokens: 1430, inAppTokens: 1300 },
  { id: 'linkup_web_tokens_3025', usd: 50, tokens: 3025, inAppTokens: 2750 },
  { id: 'linkup_web_tokens_6600', usd: 100, tokens: 6600, inAppTokens: 6000 },
];

// functions/src/catalog/products.js → DIAMOND_PACKAGES (in-app Paid Diamonds)
export const DIAMOND_PACKAGES = [
  { usd: 5, diamonds: 40 },
  { usd: 25, diamonds: 200 },
  { usd: 50, diamonds: 400 },
  { usd: 125, diamonds: 1100 },
  { usd: 250, diamonds: 2200 },
  { usd: 500, diamonds: 4500 },
];

// Web Paid Diamond packages sold via Stripe Checkout (+10% extra Diamonds vs. in-app)
export const WEB_DIAMOND_PACKAGES = [
  { id: 'linkup_web_diamonds_44', usd: 5, diamonds: 44, inAppDiamonds: 40 },
  { id: 'linkup_web_diamonds_220', usd: 25, diamonds: 220, inAppDiamonds: 200 },
  { id: 'linkup_web_diamonds_440', usd: 50, diamonds: 440, inAppDiamonds: 400, popular: true },
  { id: 'linkup_web_diamonds_1210', usd: 125, diamonds: 1210, inAppDiamonds: 1100 },
  { id: 'linkup_web_diamonds_2420', usd: 250, diamonds: 2420, inAppDiamonds: 2200 },
  { id: 'linkup_web_diamonds_4950', usd: 500, diamonds: 4950, inAppDiamonds: 4500 },
];

// lib/models/gift_subscription.dart → GiftPassData._planMeta
export const GIFT_PASSES = [
  { name: '7-Day Gift Pass', tier: 'Basic', days: 7, usd: 1, value: '150%+ Value' },
  { name: '7-Day Gift Pass', tier: 'Premium', days: 7, usd: 10, value: '300%+ Value' },
  { name: '30-Day Gift Pass', tier: 'Basic', days: 30, usd: 25, value: '200%+ Value' },
  { name: '30-Day Gift Pass', tier: 'Premium', days: 30, usd: 50, value: '400%+ Value' },
];

// functions/src/catalog/rewards.js + lib/models/goodie_bag.dart (150 / 750 / 1550 tokens)
export const GOODIE_BAGS = [
  {
    season: 'Goodie Bag',
    image: null,
    tiers: [
      { emoji: '🎁', name: 'Tier 1 Goodie Bag', tokens: 150, people: 4 },
      { emoji: '🎁', name: 'Tier 2 Goodie Bag', tokens: 750, people: 12 },
      { emoji: '🎁', name: 'Tier 3 Goodie Bag', tokens: 1550, people: 25 },
    ],
  },
  {
    season: 'Champagne',
    tiers: [
      { emoji: '🥂', name: 'Tier 1 Champagne', tokens: 150, people: 4 },
      { emoji: '🥂', name: 'Tier 2 Champagne', tokens: 750, people: 12 },
      { emoji: '🥂', name: 'Tier 3 Champagne', tokens: 1550, people: 25 },
    ],
  },
  {
    season: 'Jewelry',
    tiers: [
      { emoji: '💎', name: 'Tier 1 Jewelry', tokens: 150, people: 4 },
      { emoji: '💎', name: 'Tier 2 Jewelry', tokens: 750, people: 12 },
      { emoji: '💎', name: 'Tier 3 Jewelry', tokens: 1550, people: 25 },
    ],
  },
];

// functions/src/catalog/rewards.js + lib/models/treasure_chest.dart
export const TREASURE_CHESTS = [
  { key: 'bronze', name: 'Bronze Chest', tokens: 3750, color: '#E0995A', rewards: ['🎁 Crystal Rose', '🎁 Desert Rose', '🎁 Penguin Gift', '🎁 Princess Ring', '🎁 Qilin'] },
  { key: 'silver', name: 'Silver Chest', tokens: 8000, color: '#DDE3EA', rewards: ['💎 Crystal Rose', '💎 Crystal Swan Heart', '💎 Egyptian Pyramid', '💎 Emerald Butterfly', '💎 Romantic Perfume'] },
  { key: 'gold', name: 'Gold Chest', tokens: 15500, color: '#FFD86B', rewards: ['🏆 Crystal Rose', '🏆 Black Gold VIP', '🏆 Bonfire Couple', '🏆 Couples Tea', '🏆 Starry Rose'] },
];

// lib/models/levels.dart → GiftLevels
export const GIFT_LEVEL_TIERS = [
  { range: '1–9', name: 'Brown', file: 'gift_lv_1-9.png', colors: ['#9A6B4F', '#5E3A26'] },
  { range: '10–19', name: 'Bronze', file: 'gift_lv_10-19.png', colors: ['#E0995A', '#9C5B2A'] },
  { range: '20–29', name: 'Silver', file: 'gift_lv_20-29.png', colors: ['#DDE3EA', '#8B96A5'] },
  { range: '30–39', name: 'Gold', file: 'gift_lv_30-39.png', colors: ['#FFD86B', '#C98E1E'] },
  { range: '40–49', name: 'Platinum', file: 'gift_lv_40-49.png', colors: ['#E9F1F7', '#97B3C8'] },
  { range: '50–59', name: 'Purple', file: 'gift_lv_50-59.png', colors: ['#C084FC', '#7C3AED'] },
  { range: '60–69', name: 'Blue', file: 'gift_lv_60-69.png', colors: ['#60A5FA', '#1D4ED8'] },
  { range: '70–79', name: 'Green', file: 'gift_lv_70-79.png', colors: ['#4ADE80', '#15803D'] },
  { range: '80–89', name: 'Red', file: 'gift_lv_80-89.png', colors: ['#F87171', '#B91C1C'] },
  { range: '90–100', name: 'White', file: 'gift_lv_90-100.png', colors: ['#FFFFFF', '#D9DEE6'] },
];

// lib/models/levels.dart → RoomLevels (L30 = 13,000 hosting hours, exponent 2.5)
export const roomHoursForLevel = (level) => {
  if (level <= 1) return 0;
  const l = Math.min(level, 30);
  return Math.max(1, Math.round(13000 * Math.pow((l - 1) / 29, 2.5)));
};

// lib/models/connection.dart + functions/src/catalog/connections.js
export const LINK_TYPES = [
  {
    id: 'couple', label: 'Couple', emoji: '💕', color: '#FF3CAC', slots: 1,
    rewards: { 0: 'Love', 2: 'Love', 4: 'Love', 6: 'Couple Special Gift' },
    gifts: [
      { emoji: '🧸', name: 'Crystal Bear', tokens: 1000, image: '/assets/links/couple/crystal-bear.webp' },
      { emoji: '💍', name: 'Rose Ring', tokens: 3000, image: '/assets/links/couple/rose-ring.webp' },
      { emoji: '🏰', name: 'Rose Castle', tokens: 9000, image: '/assets/links/couple/rose-castle.webp' },
    ],
  },
  {
    id: 'bestie', label: 'Bestie', emoji: '💎', color: '#3B82F6', slots: 5,
    rewards: { 0: 'Blue Glow', 2: 'The Best', 4: 'Chill Day', 6: 'Bestie Special Gift' },
    gifts: [
      { emoji: '✨', name: 'Sweet Encounter', tokens: 500, image: '/assets/links/bestie/sweet-encounter.webp' },
      { emoji: '🏎️', name: 'Night Drive', tokens: 2000, image: '/assets/links/bestie/night-drive.webp' },
      { emoji: '🛥️', name: 'Golden Yacht', tokens: 6000, image: '/assets/links/bestie/golden-yacht.webp' },
    ],
  },
  {
    id: 'family', label: 'Family', emoji: '⭐', color: '#EAB308', slots: 6,
    rewards: { 0: 'Stars', 2: 'In The Clouds', 4: 'Yellow Petals', 6: 'Family Special Gift' },
    gifts: [
      { emoji: '🌳', name: 'Coded Tree', tokens: 500, image: '/assets/links/family/coded-tree.webp' },
      { emoji: '👼', name: 'Guardian Angel', tokens: 2000, image: '/assets/links/family/guardian-angel.webp' },
      { emoji: '👑', name: "King's Heritage", tokens: 6000, image: '/assets/links/family/kings-heritage.webp' },
    ],
  },
];

export const LINK_LEVELS = [
  { level: 0, xp: 0, reward: 'Avatar Effect', typePrefixed: true, detail: 'Unlocked when your LINK is created' },
  { level: 1, xp: 2000, reward: 'LINK EXP Boost +0.25×', typePrefixed: false, detail: '1.25× LINK EXP for this connection' },
  { level: 2, xp: 8000, reward: 'Chat Bubble', typePrefixed: true, detail: 'Matching chat bubble unlocked' },
  { level: 3, xp: 22000, reward: 'LINK EXP Boost +0.25×', typePrefixed: false, detail: '1.50× LINK EXP for this connection' },
  { level: 4, xp: 50000, reward: 'Entry Effect', typePrefixed: true, detail: 'Custom room entrance effect unlocked' },
  { level: 5, xp: 105000, reward: 'LINK EXP Boost +0.25×', typePrefixed: false, detail: '1.75× LINK EXP for this connection' },
  { level: 6, xp: 200000, reward: 'Special Gift', typePrefixed: true, detail: 'Unlock Special Gift in Gift Shop' },
];

export const LINK_EXP_RULES = [
  { label: 'No daily XP cap', detail: 'Earn unlimited LINK EXP every day' },
  { label: 'Rooms together', detail: '1 base EXP per 10 min in Voice or Live rooms' },
  { label: 'Gifting partners', detail: '1 base EXP per 10 tokens gifted' },
  { label: 'Connection boosts', detail: '+0.25× at Lv. 1, 3 & 5 (up to 1.75×)' },
];

// lib/models/fanclub.dart
export const FANCLUB = {
  monthly: 50,
  yearly: 500,
  minRoomLevel: 5,
  levels: [
    { level: 1, xp: 0 },
    { level: 2, xp: 3000 },
    { level: 3, xp: 9000 },
    { level: 4, xp: 18000 },
    { level: 5, xp: 30000 },
  ],
  perks: [
    { emoji: '👼', name: 'Exclusive gift rewards' },
    { emoji: '🎤', name: 'Priority Stage Access' },
    { emoji: '🏅', name: 'Exclusive Fan Badge' },
  ],
  tasks: [
    { emoji: '🎬', name: 'Stay 30 minutes in Room', xp: '+5 XP' },
    { emoji: '⏱️', name: 'Stay 1 hour in Room', xp: '+10 XP' },
    { emoji: '💬', name: 'Share Room as a Moments post', xp: '+5 XP' },
    { emoji: '👥', name: 'Successfully on stage', xp: '+15 XP' },
    { emoji: '🎁', name: 'Send an exclusive gift', xp: '+5 XP ∞' },
  ],
};

// lib/models/store_products.dart → vipPlans (in-app vs. 10% off web prices)
export const VIP_PRICES = {
  vip: {
    monthly: { inApp: 9.99, web: 8.99, webProductId: 'linkup_web_vip_monthly' },
    yearly: { inApp: 100, web: 90, webProductId: 'linkup_web_vip_yearly' },
    lifetime: { inApp: 250, web: 225, webProductId: 'linkup_web_vip_lifetime' },
  },
  vipX: {
    monthly: { inApp: 20, web: 18, webProductId: 'linkup_web_vipx_monthly' },
    yearly: { inApp: 200, web: 180, webProductId: 'linkup_web_vipx_yearly' },
    lifetime: { inApp: 500, web: 450, webProductId: 'linkup_web_vipx_lifetime' },
  },
};

// lib/screens/profile/profile_screen.dart (_VipUpgradeSection._buildBenefitRows) + vip_feature_service.dart
// Ordered strictly: Included in Free → VIP & VIP-X → VIP-X Exclusive.
// Cell values: true | false | string
export const FEATURE_SECTIONS = [
  {
    id: 'free',
    title: 'Included in Free',
    rows: [
      { feature: 'Storyboard', free: '1', vip: '5', vipx: '10' },
      { feature: 'AI Translations', free: '5 / day', vip: 'Unlimited', vipx: 'Unlimited' },
      { feature: 'Language Interest', free: '1', vip: '3', vipx: '3' },
      { feature: 'Voice Room', free: '2 hrs / day', vip: 'Unlimited', vipx: 'Unlimited' },
      { feature: 'Live Stream', free: '2 hrs / day', vip: 'Unlimited', vipx: 'Unlimited' },
      { feature: 'Diamonds earned on gifts', free: '10%', vip: 'Up to 60%', vipx: 'Up to 60%' },
      { feature: 'Diamond → Token exchange', free: '1 : 1', vip: '1 : 1.3', vipx: '1 : 1.3' },
      { feature: 'Long Moments posts', free: '250 chars', vip: '20,000 chars', vipx: '20,000 chars' },
      { feature: 'Ads', free: 'Yes', vip: 'No ads', vipx: 'No ads' },
    ],
  },
  {
    id: 'vip',
    title: 'VIP & VIP-X',
    rows: [
      { feature: 'Room Exposure', free: false, vip: '5×', vipx: '10×' },
      { feature: 'Boost Discount', free: false, vip: '25% Off', vipx: '25% Off' },
      { feature: 'Enhanced Broadcasting', free: false, vip: true, vipx: true },
      { feature: 'View Visitors', free: false, vip: true, vipx: true },
      { feature: 'Hide Your Visits', free: false, vip: true, vipx: true },
      { feature: 'Double Points Days (1st & 15th)', free: false, vip: true, vipx: true },
      { feature: 'Filter by Gender', free: false, vip: true, vipx: true },
      { feature: 'Filter by Location', free: false, vip: true, vipx: true },
      { feature: 'Pay-to-Unlock Posting', free: false, vip: true, vipx: true },
      { feature: 'Destructive Messages', free: false, vip: true, vipx: true },
      { feature: 'Monetization (Creator Payouts)', free: false, vip: true, vipx: true },
      { feature: 'Premium Gifts', free: false, vip: true, vipx: true },
      { feature: 'Gift to Message', free: false, vip: true, vipx: true },
      { feature: 'Custom Chat Backgrounds', free: false, vip: true, vipx: true },
      { feature: 'Block Unknown Chat', free: false, vip: true, vipx: true },
      { feature: 'Private Rooms & Live Streams', free: false, vip: 'Lv. 20+ Gift', vipx: 'Lv. 20+ Gift' },
    ],
  },
  {
    id: 'vipx',
    title: 'VIP-X Exclusive',
    rows: [
      { feature: 'LINK Connections', free: false, vip: false, vipx: true },
      { feature: 'LINK Country Filter', free: false, vip: false, vipx: 'Up to 5' },
      { feature: 'GIF Profile Picture', free: false, vip: false, vipx: true },
      { feature: 'AI Live Captions', free: false, vip: false, vipx: 'Unlimited' },
      { feature: 'Save Live Streams (watch, clip & download)', free: false, vip: false, vipx: true },
      { feature: 'Messages Memory', free: false, vip: false, vipx: true },
      { feature: 'See Who Liked Your Profile (Hearts)', free: false, vip: false, vipx: true },
      { feature: 'Gradient Profile Name', free: false, vip: false, vipx: 'Lifetime' },
    ],
  },
];

export const FEATURE_MATRIX = FEATURE_SECTIONS.flatMap((section) => section.rows);

// lib/screens/connect/widgets/vip_x_upgrade_sheet.dart + profile_screen.dart + vip_feature_service.dart
export const VIPX_EXTRAS = [
  '10 Storyboards & GIF Profile Picture',
  'LINK Connections & LINK Country Filter (up to 5 countries)',
  'Unlimited AI Live Captions in Voice & Live rooms',
  'Save Live Streams — watch, clip to Moments/Shorts & download',
  'See who liked your profile (Hearts tab)',
  'Messages Memory & chat sync',
  'Gradient Profile Name (VIP-X Lifetime)',
  'Priority support',
];

// lib/screens/voiceroom/create_room_screen.dart + voiceroom_screen.dart + desktop_broadcast_sheet.dart
export const ENHANCED_BROADCAST = {
  eligibility: 'LinkUP Creators',
  orientations: [
    {
      id: 'landscape',
      ratio: '16:9',
      label: '16:9 Landscape',
      badge: 'PC Gaming · Full HUD',
      image: '/assets/broadcast/gaming-16x9.jpg',
      roomTitle: 'Ranked Arena Grind 🎮',
      hostName: 'KaiFPS',
      roomLevel: 12,
      language: 'EN',
      viewers: 342,
      fanTag: 'ACE',
      caption: 'Nice push! Rotating to mid right now — watch the flank!',
      obsBadge: 'OBS · 16:9',
      summary:
        'Your 16:9 widescreen gameplay sits cleanly above live chat in portrait mode, and viewers can tap Fullscreen anytime for Landscape Theater.',
    },
    {
      id: 'portrait',
      ratio: '9:16',
      label: '9:16 Portrait',
      badge: 'Vertical VTuber',
      image: '/assets/broadcast/vtuber-9x16.jpg',
      roomTitle: 'Late-Night VTuber Chat ✨',
      hostName: 'SoraVT',
      roomLevel: 18,
      language: 'EN · JP',
      viewers: 518,
      fanTag: 'SORA',
      caption: 'Thank you so much for the Rose Castle, Sana! Welcome to the stream!',
      obsBadge: 'OBS',
      summary:
        'Your Live2D or 3D VTuber rig fills the entire mobile screen edge-to-edge with live chat, AI captions, and gift alerts layered cleanly around you.',
    },
  ],
  creatorPaths: [
    {
      id: 'gamers',
      tag: 'For PC Gamers · 16:9 Landscape',
      title: 'Full-HUD Gameplay Without Cropping or Alt-Tabbing',
      points: [
        'Broadcast widescreen 16:9 gameplay straight from OBS Studio so viewers never miss your scoreboard, minimap, or clutch plays — with one-tap Fullscreen Landscape Theater.',
        'Keep your phone beside your keyboard in echo-free Mobile Companion Mode to read chat, moderate, drop Goodie Bags, and hype your community without leaving your match.',
        'Host post-match chill sessions or squad watch parties in 10-seat Voice Rooms right after your stream ends.',
      ],
    },
    {
      id: 'vtubers',
      tag: 'For VTubers · 9:16 Portrait',
      title: 'Full-Screen Vertical Stage Built for Live2D & 3D Avatars',
      points: [
        'Stream your VTuber avatar edge-to-edge in vertical 9:16 from OBS Studio — designed natively for mobile discovery and high-engagement live rooms.',
        'Bring LinkUp live chat and animated Gift & Goodie Bag alerts straight onto your OBS canvas using transparent browser overlays.',
        'Stay in character while your phone acts as a quiet studio controller for chat replies, room moderation, and Fanclub shoutouts.',
      ],
    },
  ],
  platformBenefits: [
    {
      title: 'Reach Fans Across 19 Languages',
      detail:
        'Stream naturally in your own language while international viewers follow every callout and joke via real-time AI Live Captions and translated room chat.',
    },
    {
      title: 'Up to 60% Creator Diamonds & Fanclubs',
      detail:
        'Monetize from day one with animated virtual gifts, Goodie Bags, Treasure Chests, and recurring Host Fanclubs featuring Exclusive Fan Badges & Priority Stage Access.',
    },
    {
      title: 'Clip Highlights Into Moments & Shorts',
      detail:
        'With VIP-X Saved Live Streams, revisit your broadcasts and clip top gaming clutches or funniest VTuber moments straight into vertical Shorts to grow offline.',
    },
    {
      title: 'Built-In Community Between Streams',
      detail:
        'Keep your audience active even when OBS is offline with Public & Private Group Chats, LINK Relationships, and direct room invites.',
    },
  ],
};
