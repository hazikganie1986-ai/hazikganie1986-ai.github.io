'use strict';

const path = require('path');
const fs = require('fs');

const DEMO_GAMES = [
  {
    title: 'Shadow Protocol',
    slug: 'shadow-protocol',
    summary: 'A taut stealth thriller about a burned agent, one night and a conspiracy with nowhere left to hide.',
    description:
      'You are Mara Voss, an intelligence officer erased by the agency she served. One encrypted drive lands in your hands with enough evidence to bring the whole operation down — if you can carry it across a locked-down city before sunrise.\n\nShadow Protocol blends systemic stealth with close-quarters takedowns. Study patrol routes, cut cameras, hide in plain sight and decide who to trust. Every approach is viable, but the city remembers what you leave behind.',
    category: 'Action',
    tags: ['stealth', 'espionage', 'story-rich', 'single-player'],
    version: '1.8.2',
    size: '14.2 GB',
    cover_image: '/static/images/demo/shadow-protocol-cover.jpg',
    banner_image: '/static/images/demo/shadow-protocol-cover.jpg',
    screenshots: ['/static/images/demo/shadow-protocol-1.jpg', '/static/images/demo/shadow-protocol-2.jpg'],
    changelog:
      'Version 1.8.2 — 28 Nov 2026\n• Reworked the dockside patrol timing for smoother ghost runs.\n• Fixed a rare crash when quick-loading during a takedown.\n• Added ultrawide HUD scaling and three new photo-mode filters.',
    developer: 'Null Signal Studio',
    publisher: 'GameRift Originals',
    release_date: '2026-09-18',
    featured: true,
    links: [
      { platform: 'pc', label: 'Download for PC (64-bit)', url: '/static/demo-files/shadow-protocol-pc.zip', size: '14.2 GB', version: '1.8.2' },
      { platform: 'zip', label: 'Portable ZIP build', url: '/static/demo-files/shadow-protocol-portable.zip', size: '13.8 GB', version: '1.8.2' }
    ]
  },
  {
    title: 'Mythic Realms: Ember Crown',
    slug: 'mythic-realms-ember-crown',
    summary: 'A hand-built open world of floating ruins, warring houses and a crown that should have stayed buried.',
    description:
      'The Ember Crown has surfaced again, and every house in Veyra wants it. Choose a lineage, gather a small band of unlikely allies and cross a painterly open world packed with vertical ruins, storm-lit coasts and dungeons that reward curiosity over checklist clearing.\n\nMythic Realms: Ember Crown is a full-length action RPG with class-free builds, faction choices that reshape entire regions and a soundtrack recorded with a live strings ensemble. Play solo or take the whole campaign into two-player online co-op.',
    category: 'RPG',
    tags: ['fantasy', 'open-world', 'rpg', 'story', 'co-op'],
    version: '1.2.0',
    size: '22.6 GB',
    cover_image: '/static/images/demo/mythic-realms-cover.jpg',
    banner_image: '/static/images/demo/mythic-realms-cover.jpg',
    screenshots: ['/static/images/demo/mythic-realms-1.jpg', '/static/images/demo/mythic-realms-2.jpg'],
    changelog:
      'Version 1.2.0 — 19 Dec 2026\n• Added the free "Tidebound Isles" region with six new dungeons.\n• Two-player co-op now supports shared progression.\n• Improved mount handling on steep terrain.\n• Reduced shader compilation stutter on first launch.',
    developer: 'Lantern Fox Games',
    publisher: 'Lantern Fox Games',
    release_date: '2026-10-09',
    featured: true,
    links: [
      { platform: 'pc', label: 'Download for PC', url: '/static/demo-files/mythic-realms-pc.zip', size: '22.6 GB', version: '1.2.0' },
      { platform: 'apk', label: 'Download Android APK', url: '/static/demo-files/mythic-realms-android.zip', size: '3.9 GB', version: '1.2.0' },
      { platform: 'zip', label: 'Offline installer ZIP', url: '/static/demo-files/mythic-realms-offline.zip', size: '21.9 GB', version: '1.2.0' }
    ]
  },
  {
    title: 'Pixel Pursuit',
    slug: 'pixel-pursuit',
    summary: 'A neon platformer built for speed — wall-run, zip and dash through 60 handcrafted rooftop stages.',
    description:
      'The city is a blur and the clock is always ticking. Pixel Pursuit takes the best parts of classic precision platformers and adds a momentum system that rewards clean lines over cautious play. Each stage hides three shards, a shortcut and a ghost to beat.\n\nWith 60 story stages, a daily challenge, full controller remapping and a built-in level editor, there is always one more run in it. Runs are short, restarts are instant and the soundtrack refuses to leave your head.',
    category: 'Platformer',
    tags: ['pixel-art', 'platformer', 'retro', 'speedrun', 'indie'],
    version: '3.0.4',
    size: '860 MB',
    cover_image: '/static/images/demo/pixel-pursuit-cover.jpg',
    banner_image: '/static/images/demo/pixel-pursuit-cover.jpg',
    screenshots: ['/static/images/demo/pixel-pursuit-1.jpg', '/static/images/demo/pixel-pursuit-2.jpg'],
    changelog:
      'Version 3.0.4 — 02 Dec 2026\n• New "Sunset Loop" stage pack with 10 stages.\n• Added ghost replays for every stage.\n• Fixed a wall-jump input drop at high refresh rates.\n• Level editor now supports shareable seed codes.',
    developer: 'Two Button Works',
    publisher: 'Two Button Works',
    release_date: '2026-08-21',
    featured: false,
    links: [
      { platform: 'pc', label: 'Download for PC', url: '/static/demo-files/pixel-pursuit-pc.zip', size: '860 MB', version: '3.0.4' },
      { platform: 'android', label: 'Download for Android', url: '/static/demo-files/pixel-pursuit-android.zip', size: '410 MB', version: '3.0.4' },
      { platform: 'zip', label: 'Browser build ZIP', url: '/static/demo-files/pixel-pursuit-web.zip', size: '96 MB', version: '3.0.4' }
    ]
  },
  {
    title: 'Starfall Tactics',
    slug: 'starfall-tactics',
    summary: 'Turn-based fleet warfare where every ship, every lane and every retreat matters.',
    description:
      'Command a ragtag fleet against an empire that has never lost a war. Starfall Tactics is a turn-based strategy game played on compact tactical grids, with modular ships you refit between battles and a campaign map that shifts every time you jump.\n\nThere is no filler: each encounter is a tight puzzle of positioning, targeting and risk. Twenty-four ship classes, 80 modules and a roguelike admiral mode make every campaign a fresh set of difficult choices.',
    category: 'Strategy',
    tags: ['sci-fi', 'turn-based', 'strategy', 'single-player', 'roguelike'],
    version: '1.5.1',
    size: '4.3 GB',
    cover_image: '/static/images/demo/starfall-tactics-cover.jpg',
    banner_image: '/static/images/demo/starfall-tactics-cover.jpg',
    screenshots: ['/static/images/demo/starfall-tactics-1.jpg', '/static/images/demo/starfall-tactics-2.jpg'],
    changelog:
      'Version 1.5.1 — 11 Dec 2026\n• New carrier class and eight carrier modules.\n• Added a full run-history screen to Admiral mode.\n• Improved enemy intent previews.\n• Balance pass on point-defence costs.',
    developer: 'Orbital Ink',
    publisher: 'Orbital Ink',
    release_date: '2026-07-10',
    featured: false,
    links: [
      { platform: 'pc', label: 'Download for PC', url: '/static/demo-files/starfall-tactics-pc.zip', size: '4.3 GB', version: '1.5.1' },
      { platform: 'linux', label: 'Download for Linux', url: '/static/demo-files/starfall-tactics-linux.zip', size: '4.1 GB', version: '1.5.1' }
    ]
  },
  {
    title: 'Echoes of the Void',
    slug: 'echoes-of-the-void',
    summary: 'A slow-burn deep-space horror game about a signal that knows your name.',
    description:
      'A research station has gone quiet at the edge of the Kuiper Belt. You arrive alone, with a failing suit light and a recorder that keeps picking up a voice from the other side of the airlock. Echoes of the Void is a first-person horror adventure built around sound, patience and the things you convince yourself you did not see.\n\nThere are no cheap jumpscares here. The dread comes from the station itself: a living map of locked doors, half-remembered messages and a presence that learns how you move. Play with headphones, ideally with the lights low.',
    category: 'Horror',
    tags: ['atmospheric', 'horror', 'puzzle', 'exploration', 'story-rich'],
    version: '1.0.6',
    size: '9.8 GB',
    cover_image: '/static/images/demo/echoes-void-cover.jpg',
    banner_image: '/static/images/demo/echoes-void-cover.jpg',
    screenshots: ['/static/images/demo/echoes-void-1.jpg', '/static/images/demo/echoes-void-2.jpg'],
    changelog:
      'Version 1.0.6 — 05 Dec 2026\n• Added spatial audio support for 7.1 headsets.\n• Fixed a soft lock in the hydroponics sequence.\n• Reduced the intensity of the reactor alarm.\n• New accessibility options for motion and flashing lights.',
    developer: 'Quiet Room Interactive',
    publisher: 'Quiet Room Interactive',
    release_date: '2026-10-30',
    featured: false,
    links: [
      { platform: 'pc', label: 'Download for PC', url: '/static/demo-files/echoes-void-pc.zip', size: '9.8 GB', version: '1.0.6' },
      { platform: 'apk', label: 'Download Android APK', url: '/static/demo-files/echoes-void-android.zip', size: '2.4 GB', version: '1.0.6' }
    ]
  },
  {
    title: 'Brawl Circuit',
    slug: 'brawl-circuit',
    summary: 'A lightning-fast arcade fighter with rollback netcode, 18 fighters and a roster of rowdy arenas.',
    description:
      'Brawl Circuit is a love letter to the arcade fighting games that ate entire weekends. Pick from 18 fighters, each with a compact move list and one reality-warping special, then settle it in 90-second rounds across arenas that change the rules mid-fight.\n\nOnline play uses rollback netcode with cross-platform lobbies, and the single-player Circuit mode turns every run into a escalating gauntlet of modifiers. Grab a friend on the couch or find a rival online in seconds.',
    category: 'Fighting',
    tags: ['arcade', 'fighting', 'multiplayer', 'local-co-op', 'esports'],
    version: '2.1.3',
    size: '6.7 GB',
    cover_image: '/static/images/demo/brawl-circuit-cover.jpg',
    banner_image: '/static/images/demo/brawl-circuit-cover.jpg',
    screenshots: ['/static/images/demo/brawl-circuit-1.jpg', '/static/images/demo/brawl-circuit-2.jpg'],
    changelog:
      'Version 2.1.3 — 20 Dec 2026\n• Added fighter "Juno" and her stage, Neon Foundry.\n• Rollback frames reduced to 2 on stable connections.\n• New tutorial trials for every fighter.\n• Fixed corner pushback after a blocked super.',
    developer: 'Roundhouse Electric',
    publisher: 'Roundhouse Electric',
    release_date: '2026-06-12',
    featured: false,
    links: [
      { platform: 'pc', label: 'Download for PC', url: '/static/demo-files/brawl-circuit-pc.zip', size: '6.7 GB', version: '2.1.3' },
      { platform: 'android', label: 'Download for Android', url: '/static/demo-files/brawl-circuit-android.zip', size: '2.1 GB', version: '2.1.3' }
    ]
  },
  {
    title: 'Cozy Cove',
    slug: 'cozy-cove',
    summary: 'Build a little seaside town, befriend its oddball residents and take the afternoon off.',
    description:
      'A tiny fishing boat, a stretch of empty beach and a town full of people who need a hand. Cozy Cove is a low-pressure life sim about restoring a forgotten cove one garden bed, one workshop and one shared meal at a time.\n\nThere are no timers and no fail states. Fish in the morning, decorate the pier in the afternoon, then join a neighbour for a sunset cookout. New visitors arrive as your town grows, each with a short story and a recipe worth learning.',
    category: 'Simulation',
    tags: ['cozy', 'life-sim', 'casual', 'crafting', 'wholesome'],
    version: '1.4.0',
    size: '1.2 GB',
    cover_image: '/static/images/demo/cozy-cove-cover.jpg',
    banner_image: '/static/images/demo/cozy-cove-cover.jpg',
    screenshots: ['/static/images/demo/cozy-cove-1.jpg', '/static/images/demo/cozy-cove-2.jpg'],
    changelog:
      'Version 1.4.0 — 14 Dec 2026\n• Added the winter festival and twelve seasonal recipes.\n• New housing plots and 30 decoration pieces.\n• You can now pet every animal. Yes, every one.\n• Improved save reliability on mobile.',
    developer: 'Harbour Light',
    publisher: 'Harbour Light',
    release_date: '2026-11-06',
    featured: true,
    links: [
      { platform: 'pc', label: 'Download for PC', url: '/static/demo-files/cozy-cove-pc.zip', size: '1.2 GB', version: '1.4.0' },
      { platform: 'android', label: 'Download for Android', url: '/static/demo-files/cozy-cove-android.zip', size: '640 MB', version: '1.4.0' },
      { platform: 'apk', label: 'Download APK', url: '/static/demo-files/cozy-cove-apk.zip', size: '640 MB', version: '1.4.0' }
    ]
  },
  {
    title: 'Neon Drift',
    slug: 'neon-drift',
    summary: 'Slide through rain-slick megacity streets in the arcade racer built for impossible lines.',
    description:
      'Neon Drift is a pure arcade racer: no car tuning spreadsheets, no filler, just 32 licensed-feeling machines, 24 tracks and a drift system that turns every corner into a risk-reward gamble. Chain drifts to charge boost, then spend it on the straight — or save it for the final lap.\n\nThe 12-hour story mode follows a street crew climbing the underground circuit, while online play supports 12-player lobbies, weekly time attacks and private rooms. Split-screen for two is included, because some rivalries belong on the same couch.',
    category: 'Racing',
    tags: ['racing', 'cyberpunk', 'arcade', 'multiplayer', 'split-screen'],
    version: '2.4.1',
    size: '8.6 GB',
    cover_image: '/static/images/demo/neon-drift-cover.jpg',
    banner_image: '/static/images/demo/neon-drift-cover.jpg',
    screenshots: ['/static/images/demo/neon-drift-1.jpg', '/static/images/demo/neon-drift-2.jpg'],
    changelog:
      'Version 2.4.1 — 22 Dec 2026\n• Added the "Kowloon After Rain" night track and three new events.\n• Reworked drift scoring to reward cleaner exits.\n• 12-player lobbies now refill empty seats automatically.\n• Fixed frame pacing on 120 Hz displays.\n• Photo mode now supports custom liveries.',
    developer: 'Afterglow Arcade',
    publisher: 'GameRift Originals',
    release_date: '2026-11-27',
    featured: true,
    links: [
      { platform: 'pc', label: 'Download for PC (Steam-ready)', url: '/static/demo-files/neon-drift-pc.zip', size: '8.6 GB', version: '2.4.1' },
      { platform: 'apk', label: 'Download Android APK', url: '/static/demo-files/neon-drift-android.zip', size: '1.8 GB', version: '2.4.1' },
      { platform: 'zip', label: 'Soundtrack + art book ZIP', url: '/static/demo-files/neon-drift-extras.zip', size: '240 MB', version: '2.4.1' }
    ]
  }
];

const DEMO_STATS = {
  'neon-drift': { downloads: 18420, views: 48210 },
  'pixel-pursuit': { downloads: 12100, views: 36900 },
  'cozy-cove': { downloads: 11250, views: 33100 },
  'brawl-circuit': { downloads: 9800, views: 28700 },
  'mythic-realms-ember-crown': { downloads: 9680, views: 29800 },
  'shadow-protocol': { downloads: 7940, views: 22100 },
  'starfall-tactics': { downloads: 4180, views: 12700 },
  'echoes-of-the-void': { downloads: 3090, views: 10100 }
};

async function seedDemo(store, options = {}) {
  const alreadySeeded = await store.getSetting('demo_seeded');
  if (alreadySeeded === '1' && !options.force) return { seeded: false, count: 0 };

  const stats = await store.getStats();
  if (stats.totalGames > 0) {
    await store.setSetting('demo_seeded', '1');
    return { seeded: false, count: 0 };
  }

  let count = 0;
  for (const demo of DEMO_GAMES) {
    const links = demo.links.map((link, index) => ({ ...link, is_primary: index === 0 }));
    let created;
    try {
      created = await store.createGame({ ...demo, status: 'published', links });
    } catch (error) {
      // Two serverless instances can race on the first cold start. If another
      // instance already inserted this demo game, treat the catalogue as seeded.
      if (/unique/i.test(String(error && error.message))) {
        await store.setSetting('demo_seeded', '1');
        return { seeded: false, count };
      }
      throw error;
    }
    const demoStats = DEMO_STATS[demo.slug];
    if (demoStats && created) {
      await store.db.run('UPDATE games SET views = ?, downloads = ? WHERE id = ?', [demoStats.views, demoStats.downloads, created.id]);
      await store.db.run('UPDATE download_links SET downloads = ? WHERE game_id = ? AND is_primary = 1', [demoStats.downloads, created.id]);
    }
    count += 1;
  }
  await store.setSetting('demo_seeded', '1');
  return { seeded: true, count };
}

function demoFiles() {
  const dir = path.resolve(__dirname, '..', 'src', 'public', 'demo-files');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((file) => file.endsWith('.zip'));
}

module.exports = { DEMO_GAMES, seedDemo, demoFiles };
