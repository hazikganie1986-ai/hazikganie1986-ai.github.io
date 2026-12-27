# GameRift — GitHub Pages edition

Live site: **https://hazikganie1986-ai.github.io/**

A responsive game download portal for PC, Android, iOS, APK and ZIP releases, built as a **static site for GitHub Pages** with a **GitHub-backed admin**. No server or external database is required.

## How it works

| Part | Where it lives |
| --- | --- |
| Game catalogue | `data/games.json` |
| Site name, hero copy, accent colour, SEO | `data/settings.json` |
| Static site generator | `build/build-site.js` (EJS templates in `src/views`) |
| Public CSS / JS / images / demo files | `src/public/` |
| Admin single-page app | `admin/index.html` + `admin/admin.js` |
| Build workflow | `.github/workflows/build.yml` |

Every push to `main` that changes `data/`, `src/`, `admin/` or `build/` runs `npm run build`, copies the generated site into the repository root and commits it. GitHub Pages is set to **main / (root)** and publishes those files. The generated site includes:

- Home page with featured hero, editors' picks, trending, latest releases, genres, platforms and tags.
- Catalogue at `/games/` with client-side search, genre, platform, tag, sort and active-filter pills.
- One SEO page per published game at `/games/<slug>/` with canonical URL, OpenGraph/Twitter tags, JSON-LD `VideoGame` + breadcrumbs, screenshots and direct download buttons.
- Genres page at `/categories/`, dynamic `sitemap.xml`, `robots.txt` and a custom `404.html`.
- Read-only JSON at `/data/games.json` and `/data/settings.json`.

Drafts in `data/games.json` are ignored by the build: they get no page, no sitemap entry and are not in the public JSON.

## Admin

Open **https://hazikganie1986-ai.github.io/admin/** and connect with a GitHub **fine-grained personal access token**:

1. Open <https://github.com/settings/personal-access-tokens/new>.
2. Token name: anything, e.g. `GameRift admin`.
3. Resource owner: `hazikganie1986-ai`.
4. Repository access: **Only select repositories → `hazikganie1986-ai.github.io`**.
5. Permissions: **Contents → Read and write**, **Metadata → Read-only**.
6. Generate and paste the token into the admin login.

The token is kept in `sessionStorage` for that browser tab only and is sent only to `api.github.com`. It is never written into the repository. Sign out clears it.

From the admin you can:

- Add, edit, publish, draft or delete games.
- Add/remove download links with platform, button label, URL, size and version; pick the primary button.
- Edit cover, banner and screenshot URLs, tags, changelog, featured status and displayed download/view totals.
- Change site name, tagline, meta description, hero headline/subtitle, footer note, X handle and accent colour.
- Search and filter the catalogue by status.

Each save is a commit to `main` in `hazikganie1986-ai.github.io`:

- `data/games.json` — catalogue changes
- `data/settings.json` — site settings

The commit triggers the **Build static site for GitHub Pages** workflow. It rebuilds the pages and commits them; GitHub Pages then republishes the site (usually 1–2 minutes in total). Check the **Actions** tab if a change does not appear immediately.

### Demo content

The eight seeded games are fictional demo entries. The ZIP files under `src/public/demo-files/` are tiny placeholder archives, not playable games. Replace each download URL in the admin with your real PC/Android/APK/ZIP file hosted on a CDN, object store, cloud drive or file host.

## Local preview

```bash
npm install
npm run build
npm run serve
# open http://127.0.0.1:3400
```

`SITE_URL` defaults to `https://hazikganie1986-ai.github.io`; override it when building for another domain:

```bash
SITE_URL=https://games.example.com npm run build
npm run publish:root   # optional: copy generated files to repo root
```

## Differences from the Node edition

GitHub Pages is static hosting, so a few server-side features are intentionally not present:

- **No server-side download counter.** Download buttons link directly to the URL saved in the admin. The download/view numbers shown on cards are display values you can edit in the admin.
- **Saves are commits, not instant writes.** A save is live after the Pages workflow finishes (usually 1–2 minutes), not in the same second.
- **Admin needs a GitHub token.** There are no usernames or passwords stored in the site.
- **Catalogue filtering happens in the browser.** The `/games/` page ships all published cards and filters them client-side; query parameters such as `/games/?category=Racing` work and are shareable.
- **No `robots.txt` server rules beyond static content.** `/admin/` is excluded in `robots.txt` and uses `noindex,nofollow`.

If you later need instant saves, server-side download counts, or a password-only admin, deploy the Node/Express edition to a Node host (Render, Railway, Docker, VPS) with a persistent database.

## Adding games without the admin

Edit `data/games.json` or `data/settings.json` and push to `main`; the workflow rebuilds and deploys. Keep the JSON shape intact. Each game needs a unique numeric `id`, a unique `slug`, and `links` with `platform`, `label`, `url`, `is_primary`, etc.

## Repository layout

```text
.
├── .github/workflows/build.yml    # rebuild + commit generated site
├── admin/                         # admin SPA (index.html + admin.js)
├── build/
│   ├── build-site.js              # static generator -> dist/
│   └── serve.js                   # local preview server
├── scripts/publish-root.js        # copies dist/ into repo root for Pages
├── data/
│   ├── games.json                 # catalogue source of truth
│   └── settings.json              # site settings source of truth
├── scripts/export-seed-data.js    # one-off demo data exporter
├── src/
│   ├── defaults.js, helpers.js, seed.js
│   ├── public/                    # css, js, fonts, images, demo zips, favicon
│   └── views/                     # EJS templates for public pages
└── package.json
```

## License

MIT. Game titles, artwork and download links you add are your responsibility; only distribute content you have the right to share.
