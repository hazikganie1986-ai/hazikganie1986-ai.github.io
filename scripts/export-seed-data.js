'use strict';
const fs = require('fs');
const path = require('path');
const { DEMO_GAMES } = require('../src/seed');
const { DEFAULT_SETTINGS } = require('../src/defaults');

const STATS = {
  'neon-drift': { downloads: 18420, views: 48210 },
  'pixel-pursuit': { downloads: 12100, views: 36900 },
  'cozy-cove': { downloads: 11250, views: 33100 },
  'brawl-circuit': { downloads: 9800, views: 28700 },
  'mythic-realms-ember-crown': { downloads: 9680, views: 29800 },
  'shadow-protocol': { downloads: 7940, views: 22100 },
  'starfall-tactics': { downloads: 4180, views: 12700 },
  'echoes-of-the-void': { downloads: 3090, views: 10100 }
};
const UPDATED = {
  'neon-drift': '2026-12-22T18:30:00.000Z',
  'brawl-circuit': '2026-12-20T12:00:00.000Z',
  'mythic-realms-ember-crown': '2026-12-19T10:15:00.000Z',
  'cozy-cove': '2026-12-14T09:00:00.000Z',
  'starfall-tactics': '2026-12-11T16:40:00.000Z',
  'shadow-protocol': '2026-12-10T11:20:00.000Z',
  'echoes-of-the-void': '2026-12-05T14:05:00.000Z',
  'pixel-pursuit': '2026-12-02T08:45:00.000Z'
};

let linkId = 1;
const games = DEMO_GAMES.map((game, index) => {
  const id = index + 1;
  const stats = STATS[game.slug] || { downloads: 0, views: 0 };
  return {
    id,
    title: game.title,
    slug: game.slug,
    summary: game.summary,
    description: game.description,
    category: game.category,
    tags: game.tags,
    version: game.version,
    size: game.size,
    cover_image: game.cover_image,
    banner_image: game.banner_image,
    screenshots: game.screenshots,
    changelog: game.changelog,
    developer: game.developer,
    publisher: game.publisher,
    release_date: game.release_date,
    featured: Boolean(game.featured),
    status: 'published',
    views: stats.views,
    downloads: stats.downloads,
    created_at: `2026-10-${String(id).padStart(2, '0')}T10:00:00.000Z`,
    updated_at: UPDATED[game.slug] || `2026-12-${String(20 - index).padStart(2, '0')}T10:00:00.000Z`,
    links: game.links.map((link, linkIndex) => ({
      id: linkId++,
      platform: link.platform,
      label: link.label,
      url: link.url,
      size: link.size || '',
      version: link.version || '',
      is_primary: linkIndex === 0,
      downloads: linkIndex === 0 ? stats.downloads : 0
    }))
  };
});

fs.writeFileSync(path.join(__dirname, '..', 'data', 'games.json'), JSON.stringify({ version: 1, games }, null, 2) + '\n');
fs.writeFileSync(path.join(__dirname, '..', 'data', 'settings.json'), JSON.stringify(DEFAULT_SETTINGS, null, 2) + '\n');
console.log('wrote', games.length, 'games and settings');
