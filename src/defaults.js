'use strict';

const PLATFORMS = [
  { value: 'pc', label: 'PC', icon: 'monitor', hint: 'Windows / desktop download' },
  { value: 'android', label: 'Android', icon: 'smartphone', hint: 'Google Play or direct mobile build' },
  { value: 'ios', label: 'iOS', icon: 'smartphone', hint: 'App Store or TestFlight link' },
  { value: 'apk', label: 'APK', icon: 'package', hint: 'Android package file hosted elsewhere' },
  { value: 'zip', label: 'ZIP', icon: 'archive', hint: 'Zipped build or portable archive' },
  { value: 'mac', label: 'macOS', icon: 'monitor', hint: 'macOS build' },
  { value: 'linux', label: 'Linux', icon: 'terminal', hint: 'Linux build' },
  { value: 'other', label: 'Other', icon: 'gamepad', hint: 'Console, cloud or another platform' }
];

const PLATFORM_MAP = Object.fromEntries(PLATFORMS.map((platform) => [platform.value, platform]));

const CATEGORIES = [
  'Action',
  'Adventure',
  'RPG',
  'Racing',
  'Strategy',
  'Sports',
  'Horror',
  'Puzzle',
  'Simulation',
  'Indie',
  'Casual',
  'Fighting',
  'Shooter',
  'Platformer'
];

const CATEGORY_META = {
  Action: { icon: 'flame', blurb: 'Fast, loud and relentless' },
  Adventure: { icon: 'mountain', blurb: 'Worlds worth getting lost in' },
  RPG: { icon: 'shield', blurb: 'Builds, quests and long stories' },
  Racing: { icon: 'zap', blurb: 'Speed, drift and perfect lines' },
  Strategy: { icon: 'brain', blurb: 'Plan, outthink and outlast' },
  Sports: { icon: 'trophy', blurb: 'Season modes and rivalries' },
  Horror: { icon: 'eye', blurb: 'Keep the lights on' },
  Puzzle: { icon: 'puzzle', blurb: 'Clever ideas, one room at a time' },
  Simulation: { icon: 'layers', blurb: 'Build it, run it, grow it' },
  Indie: { icon: 'sparkles', blurb: 'Small teams, big ideas' },
  Casual: { icon: 'smile', blurb: 'Easy to pick up, hard to put down' },
  Fighting: { icon: 'swords', blurb: 'Combos, counters and rivalries' },
  Shooter: { icon: 'target', blurb: 'Aim, cover and clutch rounds' },
  Platformer: { icon: 'steps', blurb: 'Jump, dash and time it right' }
};

const DEFAULT_SETTINGS = {
  site_name: 'GameRift',
  site_tagline: 'Download the next game you cannot put down',
  site_description:
    'GameRift is a fast, hand-checked game download portal for PC, Android, APK and ZIP releases. Browse new indie gems and big adventures, then download in one click.',
  hero_title: 'Your next game is one click away.',
  hero_subtitle:
    'Hand-picked PC, mobile and APK releases with clear version details, honest file sizes and direct download links.',
  accent_color: '#c8ff3d',
  footer_note: 'Built for players who would rather be playing.',
  twitter_handle: ''
};

const SORTS = [
  { value: 'popular', label: 'Most downloaded' },
  { value: 'latest', label: 'Newest first' },
  { value: 'updated', label: 'Recently updated' },
  { value: 'title', label: 'A to Z' }
];

module.exports = {
  PLATFORMS,
  PLATFORM_MAP,
  CATEGORIES,
  CATEGORY_META,
  DEFAULT_SETTINGS,
  SORTS
};
