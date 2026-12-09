# Vikash & Payal — Wedding Invitation

A static, zero-dependency site (HTML + CSS + vanilla JS). You can host it anywhere: GitHub Pages, Netlify or Cloudflare Pages.

## Edit content
All names, dates, venues, contacts, gallery photos and music live in **`js/config.js`**. No other file holds wedding data.

| What | Where in `config.js` |
|---|---|
| RSVP phone / WhatsApp numbers | `rsvp.contacts` — digits with country code, e.g. `"919876543210"`. Contacts with an empty number are hidden. |
| Floating "send invitation" target | `whatsappShareNumber`. Leave empty so the guest picks a contact. |
| Background music | Off by default; it plays only when a guest taps 🎵. `music.generated: true` plays an original Raag Bhupali bansuri and tanpura piece, synthesised live in the browser (`js/music.js`), so there's no file and no copyright issue. To use your own licensed track, set `music.src` to e.g. `"assets/music/shehnai.mp3"`. |
| Gallery photos | `gallery[].src`, e.g. `"assets/gallery/couple.webp"`. WebP at about 1200px wide is recommended. |
| House photo | `house.photo`. This replaces the illustration. |
| Groom / bride portraits | `portraits.groom`, `portraits.bride`. They appear inside the gold arch frames. |

## Before sharing on WhatsApp
Live site: **https://vikapandeya.github.io/wedding-invitation/** (GitHub Pages, branch `main`). `og:image`, `twitter:image`, `og:url` and the canonical link in `index.html` are absolute URLs to this address — update them if the site ever moves to another domain (WhatsApp ignores relative image paths).

## Preview locally
```
python -m http.server 8765    # then open http://localhost:8765
```
`?preview` skips the opening screen. It is useful for screenshots.

## Invitation card
The tri-fold card (`tools/card.html`) is based on the family's sample design. Its illustrations are cropped from `assets/source/sample-card.png` into `assets/art/`, and all its text comes from `js/config.js`.

- `assets/invitation-card.jpg` (2400×1536) is the generic card, addressed to "सम्माननीय अतिथि".
- `assets/invitation-card-preview.jpg` is the small version shown on the site.
- `assets/card-base.jpg` + `card-meta.json` are the card with an empty name plate, plus the plate's position.

**Personal cards:** a guest taps "अपने नाम का निमंत्रण पत्र पाएं" (in the hero or the RSVP section) and types their name in Hindi or English. The browser prints the name under "आदरणीय" and offers Download, Share (the phone's share sheet, including WhatsApp), and Copy personal link. Nothing is uploaded anywhere.

**Personal links:** `https://your-site/?to=श्री रमेश शर्मा` greets that guest by name on the opening screen and pre-fills their card name. Use these when sending the invitation to each family.

## Share image
`assets/og-image.jpg` (1200×630) is the link preview, rendered from `tools/og.html`.

## Regenerate the images
After changing any names or dates, regenerate all the images:
```
npm i -D playwright && npx playwright install chromium
node tools/render.js
```

## Illustrations (no photos needed)
Until real photos are added, the site uses its own vector artwork (`js/figures.js`): the groom (safa with kalgi, sehra, varmala),
the bride (ghoonghat, maang-tikka, nath, rani-haar), the havan kund for the **Saptapadi** section, alta footprints and hanging lanterns.
Setting `portraits.groom` / `portraits.bride` or a gallery `src` in `js/config.js` swaps the artwork for a photo automatically.
The seven vows text lives in `saptapadi` in `js/config.js`.

## Adding your own photos / videos (Canva, Pixlr, phone camera)
1. Design or edit in Canva / Pixlr → **Download** as JPG/PNG (photos) or MP4 (videos).
2. Put the file in `assets/images/` (photos) or `assets/videos/` (videos).
3. In `js/config.js` set the path, e.g.
   - gallery tile: `{ src: "assets/videos/haldi.mp4", poster: "assets/images/haldi.jpg", caption: "Haldi", captionHi: "हल्दी" }`
   - couple: `portraits: { groom: "assets/images/vikash.jpg", bride: "assets/images/payal.jpg" }` (portrait 3:4)
   - house: `house: { photo: "assets/images/house.jpg" }`
Videos autoplay muted in the gallery and open with sound/controls in the lightbox.

## Designed posters & video invitation (made in-house, no Canva)
`node tools/media.js` renders, from `js/config.js`:
- `assets/images/poster-{save,tilak,haldi,mehendi,sangeet,wedding}.jpg` — 1080×1350 ceremony posters in traditional colours (haldi yellow, mehendi green, sangeet rose, maroon & gold)
- `assets/images/status-save-the-date.jpg` — 1080×1920 WhatsApp status image
- `assets/videos/invitation.mp4` — 29 s, 1080×1920 animated video invitation (H.264/AAC) with the site's original Raag Bhupali music
Templates: `tools/posters.html`, `tools/video.html`. Needs Playwright + ffmpeg (`pip install imageio-ffmpeg`).
Use `--posters` or `--video` to render only one part. Re-run after changing any name, date or venue.

## Visitor & card counts

- **Footer counter:** how many browsers have opened the link. Each browser is counted once.
- **Stats page:** open `https://vikapandeya.github.io/wedding-invitation/stats.html` to see **opened the link** and **made a card**.
- Local previews (`localhost`) never add to either count.
- To switch the counters off, set `visitorCounter.namespace: ""` in `js/config.js`.

## Guest log (Google Sheet): who made a card, with names

The log adds rows to a Google Sheet that only you can see. A row is added when:

- someone opens the link (first time from that phone);
- someone opens a personal `?to=Name` link;
- someone creates a card (the name typed);
- someone downloads a card, shares it, or copies their personal link.

One-time setup, about 5 minutes:

1. Go to <https://sheets.new> and name the sheet, for example "Wedding Guest Log".
2. Open **Extensions → Apps Script**. Delete what is there, paste the whole of `tools/guest-log.gs`, and click 💾 Save.
3. Click **Deploy → New deployment**. Click ⚙ next to "Select type" and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy** and allow access. Google may warn "unverified app"; click Advanced → Go to project.
4. Copy the **Web app URL** (it ends in `/exec`).
5. Paste the URL into `js/config.js` as `guestLog: { sheetUrl: "https://script.google.com/macros/s/…/exec" }`, then commit and push.

Set `sheetUrl: ""` to turn the log off.

**What each row shows:** time, visitor ID (random, per phone), visit number, what happened, name, device, browser, link, and at the end **Phone model, OS, Screen, Language**.

- Phone model is exact on Android, as brand plus model code, e.g. "Samsung SM-A155F" or "Vivo V2134". Search the code online to see the phone's name.
- On iPhone it is a best guess from the screen size, e.g. "iPhone 12 / 13 / 14 (incl. Pro)", because Apple hides the exact model.
- Websites cannot read the phone owner's name, phone number or location; the only name is the one the guest types.

**Updating the script later:** paste the new `tools/guest-log.gs` into Apps Script, click 💾 Save, then **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**. The URL stays the same. New columns are added at the end of the existing tabs, and old rows are not changed.

## Music (website + video)

- **Website:** the 🎵 button plays `music.src` (`assets/audio/shiv-stuti.mp3`, a light 96 kbps copy). It loops and starts only when a guest taps it. If the file can't load, the built-in tune plays instead.
- **Video invitation:** the soundtrack is cut from `music.videoSrc` (the full-quality original, `assets/audio/Shiv Stuti.mp3`), starting at `music.videoStart` seconds, with fades. The original is **not** pushed to GitHub (see `.gitignore`); it is only needed to remake the video.
- **To change the song or the start point:** replace the files or `videoStart`, then run `node tools/media.js --audio-only`. This swaps only the video's soundtrack and takes a few seconds. To make the web copy:

  ```
  ffmpeg -i "assets/audio/Shiv Stuti.mp3" -map_metadata -1 -b:a 96k assets/audio/shiv-stuti.mp3
  ```
- **Copyright:** the song is a copyrighted recording on a public site. If GitHub ever takes the site down, delete `music.src` and `music.videoSrc`, then run `node tools/media.js --video`. That remakes the video with the built-in tune and takes a few minutes.
