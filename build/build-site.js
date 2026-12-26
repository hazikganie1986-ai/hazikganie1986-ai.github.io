'use strict';

/**
 * Builds the complete static site into dist/ for GitHub Pages.
 * Source of truth: data/games.json + data/settings.json
 */
const fs = require('fs');
const path = require('path');
const ejs = require('ejs');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const VIEWS = path.join(ROOT, 'src', 'views');
const PUBLIC = path.join(ROOT, 'src', 'public');
const SITE_URL = (process.env.SITE_URL || 'https://hazikganie1986-ai.github.io').replace(/\/+$/, '');
const BUILD_TIME = process.env.BUILD_TIME || new Date().toISOString();
const pkg = require(path.join(ROOT, 'package.json'));
const helpers = require('../src/helpers');
const { DEFAULT_SETTINGS, CATEGORIES, SORTS, PLATFORMS } = require('../src/defaults');

function readJson(file) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'));
}

function write(rel, contents) {
  const file = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, contents);
}

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    const dest = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(src, dest);
    else fs.copyFileSync(src, dest);
  }
}

function xmlEscape(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function byDate(field, direction = 'desc') {
  return (a, b) => {
    const result = String(a[field] || '').localeCompare(String(b[field] || ''));
    return direction === 'desc' ? -result : result;
  };
}

function normaliseGames(raw) {
  return (raw.games || [])
    .map((game, index) => {
      const links = (game.links || []).map((link, linkIndex) => ({
        id: Number(link.id) || linkIndex + 1,
        platform: PLATFORMS.some((item) => item.value === link.platform) ? link.platform : 'other',
        label: String(link.label || 'Download'),
        url: String(link.url || '#'),
        size: String(link.size || ''),
        version: String(link.version || ''),
        is_primary: Boolean(link.is_primary),
        downloads: Number(link.downloads) || 0
      }));
      const primaryLink = links.find((link) => link.is_primary) || links[0] || null;
      if (primaryLink) primaryLink.is_primary = true;
      return {
        id: Number(game.id) || index + 1,
        title: String(game.title || 'Untitled'),
        slug: String(game.slug || `game-${index + 1}`),
        summary: String(game.summary || ''),
        description: String(game.description || ''),
        category: String(game.category || 'Action'),
        tags: Array.isArray(game.tags) ? game.tags : [],
        version: String(game.version || '1.0.0'),
        size: String(game.size || ''),
        cover_image: String(game.cover_image || ''),
        banner_image: String(game.banner_image || ''),
        screenshots: Array.isArray(game.screenshots) ? game.screenshots : [],
        changelog: String(game.changelog || ''),
        developer: String(game.developer || ''),
        publisher: String(game.publisher || ''),
        release_date: String(game.release_date || ''),
        featured: Boolean(game.featured),
        status: game.status === 'draft' ? 'draft' : 'published',
        views: Number(game.views) || 0,
        downloads: Number(game.downloads) || 0,
        created_at: game.created_at || new Date().toISOString(),
        updated_at: game.updated_at || game.created_at || new Date().toISOString(),
        links,
        primaryLink,
        platforms: [...new Set(links.map((link) => link.platform))]
      };
    })
    .filter((game, index, list) => list.findIndex((item) => item.slug === game.slug) === index);
}

function breadcrumbLd(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: helpers.absoluteUrl(SITE_URL, item.path)
    }))
  };
}

async function main() {
  const settings = { ...DEFAULT_SETTINGS, ...readJson('data/settings.json') };
  if (!helpers.isHexColor(settings.accent_color)) settings.accent_color = DEFAULT_SETTINGS.accent_color;
  const allGames = normaliseGames(readJson('data/games.json'));
  const published = allGames.filter((game) => game.status === 'published');
  const popular = published.slice().sort((a, b) => b.downloads - a.downloads || b.views - a.views || String(b.created_at).localeCompare(String(a.created_at)));
  const latest = published.slice().sort(byDate('created_at', 'desc'));
  const featured = published.filter((game) => game.featured).sort(byDate('updated_at', 'desc'));
  const build = {
    version: pkg.version,
    time: BUILD_TIME,
    label: `${pkg.version} · ${helpers.formatDateTime(BUILD_TIME)}`
  };

  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });
  copyDir(PUBLIC, path.join(DIST, 'static'));
  copyDir(path.join(ROOT, 'admin'), path.join(DIST, 'admin'));
  copyDir(path.join(ROOT, 'data'), path.join(DIST, 'data'));
  write('.nojekyll', '');
  write(
    'theme.css',
    `:root{--accent:${settings.accent_color};--accent-rgb:${helpers.hexToRgb(settings.accent_color)};}\n`
  );

  const baseLocals = {
    ...helpers,
    CATEGORIES,
    SORTS,
    PLATFORMS,
    site: settings,
    build,
    query: {},
    cspNonce: ''
  };

  async function render(view, locals) {
    return ejs.renderFile(path.join(VIEWS, view), { ...baseLocals, ...locals }, { async: false });
  }

  // ---------- Home ----------
  const hero = featured[0] || latest[0] || null;
  const featuredRest = featured.filter((game) => !hero || game.id !== hero.id).slice(0, 3);
  const trending = popular.filter((game) => !hero || game.id !== hero.id).slice(0, 4);
  const latestList = latest.filter((game) => !hero || game.id !== hero.id).slice(0, 8);

  const categoryCounts = new Map();
  const tagCounts = new Map();
  const platformCountsMap = new Map();
  published.forEach((game) => {
    categoryCounts.set(game.category, (categoryCounts.get(game.category) || 0) + 1);
    game.tags.forEach((tag) => tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1));
    game.platforms.forEach((platform) => platformCountsMap.set(platform, (platformCountsMap.get(platform) || 0) + 1));
  });
  const categories = [...categoryCounts.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  const tags = [...tagCounts.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  const platformCounts = [...platformCountsMap.entries()].map(([platform, count]) => ({ platform, count })).sort((a, b) => b.count - a.count || a.platform.localeCompare(b.platform));
  const stats = {
    published: published.length,
    drafts: allGames.filter((game) => game.status === 'draft').length,
    totalGames: allGames.length,
    links: published.reduce((sum, game) => sum + game.links.length, 0),
    downloads: published.reduce((sum, game) => sum + game.downloads, 0),
    views: published.reduce((sum, game) => sum + game.views, 0)
  };
  const categoryTiles = categories.slice(0, 8).map((category) => ({ ...category, ...helpers.categoryMeta(category.name) }));

  const homeMeta = {
    title: `${settings.site_name} — ${settings.site_tagline}`,
    description: settings.site_description,
    canonical: `${SITE_URL}/`,
    image: hero && hero.cover_image ? helpers.absoluteUrl(SITE_URL, hero.cover_image) : '',
    jsonLd: helpers.safeJsonLd({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: settings.site_name,
      url: `${SITE_URL}/`,
      description: settings.site_description,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_URL}/games/?q={search_term_string}`,
        'query-input': 'required name=search_term_string'
      }
    })
  };
  write(
    'index.html',
    await render('public/home.ejs', {
      meta: homeMeta,
      bodyClass: 'page-home',
      currentPath: '/',
      hero,
      featuredRest,
      trending,
      latestList,
      categoryTiles,
      platformCounts,
      stats,
      tags
    })
  );

  // ---------- Games catalogue (all published games; JS filters client-side) ----------
  const gamesMeta = {
    title: `Browse games — Download PC, Android & APK games | ${settings.site_name}`,
    description: `Browse every game on ${settings.site_name} with clear versions, file sizes and direct download links for PC, Android, APK and ZIP. ${published.length} ${published.length === 1 ? 'game' : 'games'} available.`,
    canonical: `${SITE_URL}/games/`,
    jsonLd: helpers.safeJsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: 'Browse all games',
          url: `${SITE_URL}/games/`,
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: published.length,
            itemListElement: popular.map((game, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              url: `${SITE_URL}/games/${game.slug}/`,
              name: game.title
            }))
          }
        },
        breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Games', path: '/games' }
        ])
      ]
    })
  };
  write(
    'games/index.html',
    await render('public/games.ejs', {
      meta: gamesMeta,
      bodyClass: 'page-browse',
      currentPath: '/games',
      games: popular,
      categories,
      tags,
      platformCounts
    })
  );

  // ---------- Game detail pages ----------
  for (const game of published) {
    const related = published
      .filter((item) => item.id !== game.id && item.category === game.category)
      .sort((a, b) => b.downloads - a.downloads)
      .slice(0, 4);
    if (related.length < 4) {
      for (const item of latest) {
        if (related.length >= 4) break;
        if (item.id !== game.id && !related.some((existing) => existing.id === item.id)) related.push(item);
      }
    }
    const canonical = `${SITE_URL}/games/${game.slug}/`;
    const platformLabels = game.platforms.map((platform) => helpers.platformMeta(platform).label);
    const imageUrls = [game.cover_image, ...game.screenshots].filter(Boolean).map((image) => helpers.absoluteUrl(SITE_URL, image));
    const meta = {
      title: `${game.title} ${game.version} — Download for ${platformLabels.join(', ') || 'PC & mobile'} | ${settings.site_name}`,
      description: helpers.truncate(game.summary, 160),
      canonical,
      image: imageUrls[0] || '',
      type: 'article',
      jsonLd: helpers.safeJsonLd({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'VideoGame',
            name: game.title,
            url: canonical,
            description: game.summary,
            image: imageUrls,
            genre: game.category,
            gamePlatform: platformLabels,
            operatingSystem: platformLabels.join(', '),
            softwareVersion: game.version,
            fileSize: game.size || undefined,
            datePublished: game.release_date || undefined,
            author: game.developer ? { '@type': 'Organization', name: game.developer } : undefined,
            publisher: game.publisher ? { '@type': 'Organization', name: game.publisher } : undefined,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: canonical }
          },
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Games', path: '/games' },
            { name: game.category, path: `/games?category=${encodeURIComponent(game.category)}` },
            { name: game.title, path: `/games/${game.slug}` }
          ])
        ]
      })
    };
    write(
      `games/${game.slug}/index.html`,
      await render('public/game.ejs', {
        meta,
        bodyClass: 'page-game',
        currentPath: `/games/${game.slug}`,
        game,
        related,
        descriptionParagraphs: helpers.toParagraphs(game.description),
        changelogParagraphs: helpers.toParagraphs(game.changelog),
        platformLabels,
        shareUrl: canonical
      })
    );
  }

  // ---------- Categories ----------
  const categoriesMeta = {
    title: `Game genres, platforms and tags — ${settings.site_name}`,
    description: `Explore every game genre, platform and tag on ${settings.site_name}. ${published.length} published games across PC, Android, APK and ZIP downloads.`,
    canonical: `${SITE_URL}/categories/`,
    jsonLd: helpers.safeJsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: 'Game genres and platforms',
          url: `${SITE_URL}/categories/`,
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: categories.map((category, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: category.name,
              url: `${SITE_URL}/games/?category=${encodeURIComponent(category.name)}`
            }))
          }
        },
        breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Genres', path: '/categories' }
        ])
      ]
    })
  };
  write(
    'categories/index.html',
    await render('public/categories.ejs', {
      meta: categoriesMeta,
      bodyClass: 'page-categories',
      currentPath: '/categories',
      categoryTiles: categories.map((category) => ({ ...category, ...helpers.categoryMeta(category.name) })),
      platformCounts,
      tags,
      stats
    })
  );

  // ---------- 404 ----------
  write(
    '404.html',
    await render('public/404.ejs', {
      meta: {
        title: `Page not found — ${settings.site_name}`,
        description: 'The page you were looking for could not be found.',
        canonical: `${SITE_URL}/404.html`,
        robots: 'noindex,follow'
      },
      bodyClass: 'page-error',
      currentPath: '/404'
    })
  );

  // ---------- Sitemap, robots ----------
  const now = new Date().toISOString().slice(0, 10);
  const latestUpdate = latest[0] ? String(latest[0].updated_at).slice(0, 10) : now;
  const urls = [
    { loc: `${SITE_URL}/`, lastmod: latestUpdate, changefreq: 'daily', priority: '1.0' },
    { loc: `${SITE_URL}/games/`, lastmod: latestUpdate, changefreq: 'daily', priority: '0.9' },
    { loc: `${SITE_URL}/categories/`, lastmod: latestUpdate, changefreq: 'weekly', priority: '0.7' },
    ...categories.map((category) => ({
      loc: `${SITE_URL}/games/?category=${encodeURIComponent(category.name)}`,
      lastmod: latestUpdate,
      changefreq: 'weekly',
      priority: '0.6'
    })),
    ...published.map((game) => ({
      loc: `${SITE_URL}/games/${game.slug}/`,
      lastmod: String(game.updated_at || now).slice(0, 10),
      changefreq: 'weekly',
      priority: '0.8'
    }))
  ];
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((url) => `  <url><loc>${xmlEscape(url.loc)}</loc><lastmod>${xmlEscape(url.lastmod)}</lastmod><changefreq>${url.changefreq}</changefreq><priority>${url.priority}</priority></url>`),
    '</urlset>',
    ''
  ].join('\n');
  write('sitemap.xml', sitemap);
  write(
    'robots.txt',
    ['User-agent: *', 'Allow: /', 'Disallow: /admin/', '', `Sitemap: ${SITE_URL}/sitemap.xml`, ''].join('\n')
  );

  console.log(`Built ${published.length} published games (${allGames.length} total) into ${DIST}`);
  console.log(`Site URL: ${SITE_URL}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
