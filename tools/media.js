/* Render designed media from js/config.js:
     assets/images/poster-{save,tilak,haldi,mehendi,sangeet,wedding}.jpg  (1080×1350)
     assets/images/status-save-the-date.jpg                              (1080×1920, WhatsApp status)
     assets/videos/invitation.mp4 + assets/images/invitation-video-poster.jpg  (1080×1920, ~29 s, H.264 + AAC)
   Needs: Playwright (chromium) and an ffmpeg binary (`pip install imageio-ffmpeg`, or set FFMPEG=path).
   Run from project root:  node tools/media.js   [--posters | --video | --audio-only]
   Video music: config.music.videoSrc (the song, from videoStart); --audio-only swaps just the soundtrack of the existing video. */
const path = require("path"), http = require("http"), fs = require("fs"), os = require("os");
const { execFileSync } = require("child_process");
const { chromium } = require("playwright");
const ROOT = path.resolve(__dirname, "..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".jpg": "image/jpeg", ".webp": "image/webp", ".png": "image/png" };
const FPS = 30;
const only = process.argv[2];

function ffmpegPath() {
  if (process.env.FFMPEG) return process.env.FFMPEG;
  try { return execFileSync("python", ["-c", "import imageio_ffmpeg as f;print(f.get_ffmpeg_exe())"]).toString().trim(); } catch { return "ffmpeg"; }
}

(async () => {
  const server = http.createServer((req, res) => {
    const file = path.join(ROOT, decodeURIComponent(req.url.split("?")[0]));
    if (!file.startsWith(ROOT) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  }).listen(0);
  const base = `http://localhost:${server.address().port}`;
  const browser = await chromium.launch();
  fs.mkdirSync(path.join(ROOT, "assets/images"), { recursive: true });
  fs.mkdirSync(path.join(ROOT, "assets/videos"), { recursive: true });

  if (only !== "--video" && only !== "--audio-only") {
    const jobs = ["save", "tilak", "haldi", "mehendi", "sangeet", "wedding"].map((id) => [id, `assets/images/poster-${id}.jpg`, 720, 900, 1.5]);
    jobs.push(["story", "assets/images/status-save-the-date.jpg", 540, 960, 2]);
    for (const [id, out, w, h, s] of jobs) {
      const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: s });
      await page.goto(`${base}/tools/posters.html?id=${id}`, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(400);
      const over = await page.evaluate(() => { const i = document.querySelector(".in"), last = i.lastElementChild.getBoundingClientRect(), box = document.querySelector(".frame").getBoundingClientRect(); return last.bottom > box.bottom - 12 ? Math.round(last.bottom - box.bottom + 12) : 0; });
      if (over) throw new Error(`${id}: content overflows the frame by ${over}px`);
      await page.screenshot({ path: path.join(ROOT, out), type: "jpeg", quality: 90 });
      console.log("wrote", out); await page.close();
    }
  }

  // Video soundtrack: the song file from config.music.videoSrc (cut from videoStart, faded in/out), else the site's own synth
  const songArgs = (M, DUR) => ["-ss", String(M.videoStart || 0), "-t", String(DUR), "-i", path.join(ROOT, M.videoSrc)];
  const songFilter = (DUR) => `afade=t=in:d=1.5,afade=t=out:st=${DUR - 3}:d=3`;

  // --audio-only: keep the existing video frames, just replace the soundtrack with the configured song
  if (only === "--audio-only") {
    const page = await browser.newPage(); await page.goto(`${base}/tools/video.html`, { waitUntil: "networkidle" });
    const [DUR, M] = await page.evaluate(() => [window.VIDEO_DURATION, window.weddingConfig.music]); await page.close();
    if (!M || !M.videoSrc) throw new Error("config.music.videoSrc is not set");
    const out = path.join(ROOT, "assets/videos/invitation.mp4"), tmpOut = out.replace(/\.mp4$/, ".tmp.mp4");
    execFileSync(ffmpegPath(), ["-y", "-loglevel", "error", "-i", out, ...songArgs(M, DUR), "-map", "0:v", "-map", "1:a", "-c:v", "copy",
      "-af", songFilter(DUR), "-c:a", "aac", "-b:a", "160k", "-ac", "2", "-ar", "44100", "-t", String(DUR), "-movflags", "+faststart", tmpOut], { stdio: "inherit" });
    fs.renameSync(tmpOut, out);
    console.log("replaced soundtrack →", M.videoSrc, "from", (M.videoStart || 0) + "s", (fs.statSync(out).size / 1048576).toFixed(1) + " MB");
  }

  if (only !== "--posters" && only !== "--audio-only") {
    const page = await browser.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 });
    await page.goto(`${base}/tools/video.html`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(400);
    const DUR = await page.evaluate(() => window.VIDEO_DURATION);
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "invite-video-"));

    const M = await page.evaluate(() => window.weddingConfig.music) || {};
    // 1) audio — the configured song, or the site's own Raag Bhupali synth rendered offline
    const wavB64 = M.videoSrc ? null : await page.evaluate(async (DUR) => {
      await new Promise((r) => { const s = document.createElement("script"); s.src = "../js/music.js"; s.onload = r; document.head.appendChild(s); });
      const SR = 44100; let fake = 0, tick = null, made = null;
      window.AudioContext = function () {
        const c = new OfflineAudioContext(2, SR * DUR, SR);
        Object.defineProperty(c, "currentTime", { get: () => fake });
        c.resume = () => Promise.resolve(); c.suspend = () => Promise.resolve(); made = c; return c;
      };
      const realSI = window.setInterval; window.setInterval = (fn) => { tick = fn; return 1; };
      const m = window.createWeddingMusic(); m.play();
      for (fake = 0.25; fake < DUR; fake += 0.25) tick();
      window.setInterval = realSI;
      const buf = await made.startRendering();
      const n = buf.length, L = buf.getChannelData(0), R = buf.getChannelData(1);
      const out = new DataView(new ArrayBuffer(44 + n * 4)); const ws = (o, s) => [...s].forEach((ch, i) => out.setUint8(o + i, ch.charCodeAt(0)));
      ws(0, "RIFF"); out.setUint32(4, 36 + n * 4, true); ws(8, "WAVEfmt "); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 2, true);
      out.setUint32(24, SR, true); out.setUint32(28, SR * 4, true); out.setUint16(32, 4, true); out.setUint16(34, 16, true); ws(36, "data"); out.setUint32(40, n * 4, true);
      for (let i = 0; i < n; i++) { out.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i])) * 32767, true); out.setInt16(46 + i * 4, Math.max(-1, Math.min(1, R[i])) * 32767, true); }
      let bin = ""; const u8 = new Uint8Array(out.buffer); for (let i = 0; i < u8.length; i += 0x8000) bin += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
      return btoa(bin);
    }, DUR);
    if (wavB64) { fs.writeFileSync(path.join(tmp, "music.wav"), Buffer.from(wavB64, "base64")); console.log("audio rendered (synth)"); }
    else console.log("audio: using", M.videoSrc);

    // 2) frames — every CSS animation paused and seeked to the exact frame time
    const total = Math.round(DUR * FPS);
    for (let f = 0; f < total; f++) {
      await page.evaluate((ms) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = ms; }), (f / FPS) * 1000);
      await page.screenshot({ path: path.join(tmp, `f${String(f).padStart(5, "0")}.jpg`), type: "jpeg", quality: 92 });
      if (f === Math.round(7.8 * FPS)) fs.copyFileSync(path.join(tmp, `f${String(f).padStart(5, "0")}.jpg`), path.join(ROOT, "assets/images/invitation-video-poster.jpg"));
      if (f % 150 === 0) console.log(`frame ${f}/${total}`);
    }
    await page.close();

    // 3) encode H.264 + AAC (WhatsApp / iPhone friendly)
    const out = path.join(ROOT, "assets/videos/invitation.mp4");
    execFileSync(ffmpegPath(), ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", path.join(tmp, "f%05d.jpg"), ...(wavB64 ? ["-i", path.join(tmp, "music.wav")] : songArgs(M, DUR)),
      "-af", songFilter(DUR), "-vf", "scale=in_range=pc:out_range=tv,format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-threads", "4", "-crf", "23", "-profile:v", "high", "-color_range", "tv",
      "-c:a", "aac", "-b:a", "128k", "-shortest", "-movflags", "+faststart", out], { stdio: "inherit" });
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log("wrote assets/videos/invitation.mp4", (fs.statSync(out).size / 1048576).toFixed(1) + " MB");
  }
  await browser.close(); server.close();
})().catch((e) => { console.error(e); process.exit(1); });
