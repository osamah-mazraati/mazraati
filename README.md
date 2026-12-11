# مزرعتي (Mazraati) — installable standalone build

A farming and town-building game in Arabic, built as a single-page web app that
installs to the phone's home screen as an app (PWA). No backend, no external
requests, no CDN: everything the game needs is in this folder.

## Serve it locally

```bash
cd <this folder>
python3 -m http.server 8000
# then open http://localhost:8000/
```

Use a local server, not `file://`: the service worker and the app manifest need
an http or https origin.

## Deploy it

Copy every file and folder in this directory to the root of any static HTTPS
host (GitHub Pages, Netlify, Cloudflare Pages, an ordinary web server).
All paths inside are relative, so it also works from a sub-path such as
`https://<name>.github.io/<repo>/` — no base path to configure.
HTTPS is required for the install prompt and for the service worker.

For GitHub Pages: put these files at the repository root, then Settings > Pages >
Deploy from a branch > `main` / `/ (root)`. The game is then at
`https://<name>.github.io/<repo>/`.

## Files

| File | What it is |
| --- | --- |
| `index.html` | app shell, RTL Arabic, launch screen, registers the service worker |
| `app.js` | the whole game (React, bundled and minified) |
| `app.css` | styles |
| `manifest.webmanifest` | app name, icons, `display: standalone` |
| `sw.js` | offline cache of the app shell |
| `icons/` | `icon.svg` (vector), 192, 512, maskable 512, 180 (iOS), `splash.png` |
| `source/` | TypeScript source, the SVG art, and build/test scripts (not needed to serve) |

## Rebuild from source

```bash
cd source
npm install
npm run build     # writes app.js and app.css into the folder above
npm run icons     # re-renders icons/*.png from art/logo.svg (needs Chrome)
```

## The art

All illustrations are hand-drawn SVG in `source/src/art/`, bundled into
`app.js` — no image files, no icon font, no external requests.

| File | What it draws |
| --- | --- |
| `palette.ts` | the shared palette and outline settings |
| `crops.tsx` | the six crops at four growth stages each (sprout, young, unripe, ripe) |
| `buildings.tsx` | the six buildings, plus empty farm plot, empty town plot and locked plot |
| `icons.tsx` | coin, XP, level, the three tab icons, harvest, plant, collect, upgrade, lock, check, reward |
| `art/logo.svg` | the app icon and splash art, rasterised by `npm run icons` |

Everything is drawn in a 64x64 box standing on y=58, with one 2px brown
outline and light from the top left, so the whole set reads as one world.
The game UI contains no emoji: `Crop` and `BuildingDef` no longer carry an
`emoji` field at all.

## Install on Android

Open the deployed link in Chrome, then the ⋮ menu > **Install app**
(on some phones: **Add to Home screen**). It opens full screen with its own
icon and no address bar, and works offline after the first load.

## What was verified in a real Chrome (headless, 390 and 320 px wide)

- the game renders in Arabic RTL with its three tabs and no browser chrome
- tapping "ازرع قمحًا في الأراضي الفاضية" took coins from 120 to 96 and started
  four 20-second crop timers
- the save is written to `localStorage` under the key `farm-town.v1.app`
- after a reload the coins were still 96, the same four plots were still growing
  and their timers carried on from where they were
- the service worker registered and became active
- the same checks pass when the site is served from a sub-path
  (`http://localhost:8000/mazraati/index.html`), which is how GitHub Pages
  serves it

## Known limits

- It is a PWA, not a Play Store app: no APK, no store listing.
- The save lives in this browser only. Clearing site data, or opening the link
  in another browser, starts a new farm.
- First load needs a connection; after that the service worker serves it offline.
