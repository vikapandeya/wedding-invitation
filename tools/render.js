/* Re-render the share image and invitation cards from js/config.js.
   Needs Playwright:  npm i -D playwright && npx playwright install chromium
   Run from the project root:  node tools/render.js */
const path = require("path");
const http = require("http");
const fs = require("fs");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".jpg": "image/jpeg", ".webp": "image/webp", ".png": "image/png" };
const CARD_SCALE = 1.5; // 1600×1024 → 2400×1536

(async () => {
  const server = http.createServer((req, res) => {
    const file = path.join(ROOT, decodeURIComponent(req.url.split("?")[0]));
    if (!file.startsWith(ROOT) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  }).listen(0);
  const base = `http://localhost:${server.address().port}`;
  const browser = await chromium.launch();

  async function shot(url, out, w, h, scale, after) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
    await page.goto(base + url, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(ROOT, out), type: "jpeg", quality: 88 });
    console.log("wrote", out);
    if (after) await after(page);
    await page.close();
  }

  await shot("/tools/og.html", "assets/og-image.jpg", 1200, 630, 1);
  await shot("/tools/card.html", "assets/invitation-card.jpg", 1600, 1024, CARD_SCALE);
  await shot("/tools/card.html", "assets/invitation-card-preview.jpg", 1600, 1024, 0.75);
  await shot("/tools/card.html?blank", "assets/card-base.jpg", 1600, 1024, CARD_SCALE, async (page) => {
    const r = await page.evaluate(() => { const b = document.getElementById("guest-slot").getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; });
    const s = (v) => Math.round(v * CARD_SCALE);
    const meta = { width: s(1600), height: s(1024), slot: { x: s(r.x), y: s(r.y), w: s(r.w), h: s(r.h) }, color: "#5B0F18" };
    fs.writeFileSync(path.join(ROOT, "assets/card-meta.json"), JSON.stringify(meta, null, 2));
    console.log("wrote assets/card-meta.json", JSON.stringify(meta.slot));
  });
  await browser.close();
  server.close();
})().catch((e) => { console.error(e); process.exit(1); });
