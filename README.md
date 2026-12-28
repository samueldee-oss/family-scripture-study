# Family Scripture Study

Our family's Come, Follow Me games (Old Testament 2026), packaged as one
**Home Screen app** called *Scripture Trail*. The app opens on the trail; tap a
week's friend to play that week's game.

| Page | File | Original claude.ai artifact |
|---|---|---|
| 🏞️ Scripture Trail (hub, app start page) | [`index.html`](index.html) | https://claude.ai/artifact/5hWMgs2fzqj2LWWxBo3Xoc |
| 🦉 Pip the Watchman — Ezekiel (Nov 2–8, 2026) | [`weeks/2026-11-02-pip-the-watchman/index.html`](weeks/2026-11-02-pip-the-watchman/index.html) | https://claude.ai/artifact/9qm8LcCZUq8rWqyZLm6Wcm |
| 🦁 Sunny the Lion — Daniel 1–6 (Nov 9–15, 2026) | [`weeks/2026-11-09-sunny-the-lion/index.html`](weeks/2026-11-09-sunny-the-lion/index.html) | (repo only) |
| 🕊️ Coo Comes Home — Hosea & Joel (Nov 16–22, 2026) | [`weeks/2026-11-16-coo-comes-home/index.html`](weeks/2026-11-16-coo-comes-home/index.html) | (live) |
| 🐋 Wally the Whale — Amos, Obadiah, Jonah (Nov 23–29, 2026) | [`weeks/2026-11-23-wally-the-whale/index.html`](weeks/2026-11-23-wally-the-whale/index.html) | (live) |
| 🦉 Mika the Owl — Micah, Nahum, Habakkuk, Zephaniah (Nov 30–Dec 6, 2026) | [`weeks/2026-11-30-mika-the-dove/index.html`](weeks/2026-11-30-mika-the-dove/index.html) | (live) |
| 🫏 Dusty the Colt — Haggai & Zechariah (Dec 7–13, 2026) | [`weeks/2026-12-07-dusty-the-colt/index.html`](weeks/2026-12-07-dusty-the-colt/index.html) | https://claude.ai/artifact/4vQwgixsJ9pb42q3pVxf3W |
| 🐄 Clover the Calf — Malachi (Dec 14–20, 2026) | [`weeks/2026-12-14-clover-the-calf/index.html`](weeks/2026-12-14-clover-the-calf/index.html) | (live) |
| 🐑 Lumi the Lamb — Christmas (Dec 21–27, 2026) | [`weeks/2026-12-21-lumi-the-lamb/index.html`](weeks/2026-12-21-lumi-the-lamb/index.html) | (live) |
| 🐦 Wren the Songbird — Matthew 1; Luke 1 (Dec 28, 2026–Jan 3, 2027; first New Testament week) | [`weeks/2026-12-28-wren-the-songbird/index.html`](weeks/2026-12-28-wren-the-songbird/index.html) | (preview) |

## Home Screen app
- `manifest.webmanifest`: app name, colours, icons.
- `icons/`: Pip-on-the-trail icon, drawn in `tools/icon.svg`. Rebuild the PNGs with `node tools/make-icons.js`.
- `sw.js`: offline support. Pages come from the network when online and from the saved copy when offline.
- The pages link to each other with relative paths, so everything stays inside the app.

To install on an iPhone or iPad: open the site in **Safari**, tap **Share → Add to Home Screen**, then launch it from the new icon.
Progress in the app is saved separately from progress in Safari.

## Adding a week
1. Put the new game in `weeks/<start-date>-<slug>/index.html`, with the same Home Screen `<head>` tags and service worker snippet as Pip, and its "All weeks" button pointing to `../../`.
2. Add an entry to the `WEEKS` array in `index.html` with `url:'weeks/<folder>/'` (and a scene in `SCENES` for custom scenery).
3. Add the folder to `PAGES` in `sw.js` and bump `VERSION`.

Memory and plans from the original chat are still to come.

## Double-check before going live
`node tools/check-week.js weeks/<folder>/index.html` compares every verse in `TEXT` word-for-word
with the KJV (fetched from GitHub), flags non-English characters anywhere in the week's data, and
prints the week's dates/weekday to compare against the manual. It must say ✅ before a week goes live.
