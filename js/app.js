/* Vikash & Payal — wedding invitation. Vanilla JS, no dependencies.
   Every component reads from window.weddingConfig (js/config.js). */
(function () {
  "use strict";
  const C = window.weddingConfig, A = window.ART;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const digits = (s) => String(s || "").replace(/\D/g, "");
  const store = { get(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const cleanName = (v) => String(v || "").replace(/<[^>]*>/g, " ").replace(/[<>{}\[\]\\]/g, "").replace(/\s+/g, " ").trim();
  const trimName = (v) => { const s = cleanName(v); if (s.length <= 80) return s; const cut = s.slice(0, 80); return cut.slice(0, Math.max(cut.lastIndexOf(" "), 1)).trim(); };
  const linkGuest = trimName(new URLSearchParams(location.search).get("to"));
  if (linkGuest) store.set("vp-guest", linkGuest);
  // Local previews / test runs never count or log anything
  const isLocal = /^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname) || location.protocol === "file:";
  const browser = () => { const u = navigator.userAgent; return /FBAN|FBAV/.test(u) ? "Facebook app" : /Instagram/.test(u) ? "Instagram app" : /WhatsApp/.test(u) ? "WhatsApp" : /SamsungBrowser/.test(u) ? "Samsung Internet" : /EdgA?\/|EdgiOS/.test(u) ? "Edge" : /OPR\/|Opera/.test(u) ? "Opera" : /Firefox|FxiOS/.test(u) ? "Firefox" : /CriOS|Chrome\//.test(u) ? "Chrome" : /Safari/.test(u) ? "Safari" : "Other"; };
  // Anonymous ID for this phone/computer (random, stored only in this browser) so repeat visits can be grouped
  const visitorId = () => {
    let v = store.get("vp-vid");
    if (!/^[A-Z0-9]{4,12}$/.test(v)) {
      const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", n = new Uint8Array(6);
      if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(n); else n.forEach((_, i) => { n[i] = Math.random() * 256; });
      v = Array.from(n, (x) => abc[x % 32]).join(""); store.set("vp-vid", v);
    }
    return v;
  };
  const device = () => { const u = navigator.userAgent; return /iPhone|iPad|iPod/.test(u) ? "iPhone/iPad" : /Android/.test(u) ? "Android" : /Windows/.test(u) ? "Windows" : /Mac/.test(u) ? "Mac" : "Other"; };
  // Phone details for the guest log: model (exact on Android Chrome, best guess on iPhone), OS version, screen, language.
  // Nothing here asks the guest for permission and nothing personal (name, number, location) is readable by a website.
  const IPHONES = {
    "320x568": "iPhone 5s / SE (1st gen)", "375x667": "iPhone 6/7/8 / SE (2nd–3rd gen)", "414x736": "iPhone 6/7/8 Plus",
    "375x812": "iPhone X / XS / 11 Pro / 12–13 mini", "414x896@2": "iPhone XR / 11", "414x896@3": "iPhone XS Max / 11 Pro Max",
    "390x844": "iPhone 12 / 13 / 14 (incl. Pro)", "428x926": "iPhone 12–13 Pro Max / 14 Plus", "393x852": "iPhone 14 Pro / 15 / 15 Pro / 16",
    "430x932": "iPhone 14 Pro Max / 15 Plus / 15 Pro Max / 16 Plus", "402x874": "iPhone 16 Pro / 17 / 17 Pro",
    "440x956": "iPhone 16 Pro Max / 17 Pro Max", "420x912": "iPhone Air"
  };
  const BRANDS = [[/^SM-|^Galaxy|^GT-/i, "Samsung"], [/^(RMX)/i, "Realme"], [/^(CPH|PH[A-Z]M)/i, "Oppo/OnePlus"], [/^V\d{4}|^vivo/i, "Vivo"],
    [/^(Redmi|POCO|Mi |M\d{4}|2\d{3}[A-Z0-9]{3,})/i, "Xiaomi/Redmi/POCO"], [/^Pixel/i, "Google"], [/^moto|^XT\d/i, "Motorola"],
    [/^(IN\d|AC\d|NE\d|LE\d|KB\d|GM\d|HD\d|EB\d|DN\d)/, "OnePlus"], [/^(Infinix|X6\d{2})/i, "Infinix"], [/^(TECNO|[A-Z]{2}\d[a-z]?$)/, "Tecno"],
    [/^(Nokia|TA-)/i, "Nokia"], [/^(A\d{3}|Nothing)/i, "Nothing"], [/^(LAVA|LXX)/i, "Lava"], [/^(iQOO|I2\d{3})/i, "iQOO"], [/^(Lenovo|TB-)/i, "Lenovo"]];
  const androidName = (m) => { m = String(m || "").trim(); if (!m || m === "K") return ""; const b = BRANDS.find(([re]) => re.test(m)); return b && !m.toLowerCase().startsWith(b[1].toLowerCase().split("/")[0]) ? `${b[1]} ${m}` : m; };
  let phoneInfoP = null;
  const phoneInfo = () => phoneInfoP || (phoneInfoP = (async () => {
    const u = navigator.userAgent, sw = Math.min(screen.width, screen.height), sh = Math.max(screen.width, screen.height), dpr = Math.round(window.devicePixelRatio || 1);
    const info = { model: "", os: "", screen: `${screen.width}×${screen.height}`, lang: (navigator.language || "").slice(0, 12) };
    const uaModel = (u.match(/Android [\d.]+; (?:[a-z]{2}[-_][a-z]{2}; )?([^;)]+?)(?: Build|\))/i) || [])[1];
    let hi = {};
    try { if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) hi = await Promise.race([navigator.userAgentData.getHighEntropyValues(["model", "platformVersion"]), new Promise((r) => setTimeout(() => r({}), 800))]); } catch (e) {}
    if (/Android/.test(u)) {
      info.model = androidName(hi.model) || androidName(uaModel) || "Android phone";
      const v = hi.platformVersion ? hi.platformVersion.split(".")[0] : (u.match(/Android ([\d.]+)/) || [])[1];
      info.os = v ? "Android " + v : "Android";
    } else if (/iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) {
      info.model = "iPad"; info.os = "iPadOS " + ((u.match(/OS (\d+)[_\d]*/) || [])[1] || "");
    } else if (/iPhone|iPod/.test(u)) {
      info.model = IPHONES[`${sw}x${sh}@${dpr}`] || IPHONES[`${sw}x${sh}`] || "iPhone";
      info.os = "iOS " + ((u.match(/OS (\d+(?:_\d+)?)/) || [])[1] || "").replace("_", ".");
    } else {
      info.model = /Windows/.test(u) ? "Windows computer" : /Mac/.test(u) ? "Mac computer" : /Linux/.test(u) ? "Linux computer" : "Other";
      info.os = /Windows NT 10/.test(u) ? "Windows 10/11" : /Mac OS X/.test(u) ? "macOS" : "";
    }
    info.os = info.os.trim();
    return info;
  })());
  // Send one row to the family's private Google Sheet (fire-and-forget; never blocks the guest)
  const guestLog = (event, name) => {
    const G = C.guestLog;
    if (isLocal || !G || !G.sheetUrl || !window.fetch) return;
    const visit = +store.get("vp-visits") || 1, link = location.search.slice(0, 200);
    phoneInfo().catch(() => ({})).then((p) => {
      try {
        fetch(G.sheetUrl, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ event, name: name || "", vid: visitorId(), visit, device: device(), browser: browser(), link,
            model: p.model || "", os: p.os || "", screen: p.screen || "", lang: p.lang || "" }) }).catch(() => {});
      } catch (e) {}
    });
  };
  // Count something once per browser on the Abacus counter
  const countHit = (key, flag) => {
    const VC = C.visitorCounter;
    if (isLocal || !VC || !VC.namespace || !key || !window.fetch || store.get(flag) === "1") return Promise.resolve(null);
    return fetch(`${VC.api}/hit/${encodeURIComponent(VC.namespace)}/${encodeURIComponent(key)}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then((d) => { store.set(flag, "1"); return d; }).catch(() => null);
  };

  let cardMaker = null; // set by the personal-card block: { render(name) → JPEG Blob }
  const safeFile = (name) => "Wedding-Invitation-" + name.replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
  // Wrap one JPEG in a single-page PDF (no library needed: the PDF embeds the JPEG bytes as-is)
  async function jpegToPdf(jpeg, w, h, title) {
    const img = new Uint8Array(await jpeg.arrayBuffer());
    const pw = 842, ph = Math.round((842 * h / w) * 100) / 100; // A4-width landscape page, card's own proportions
    const enc = new TextEncoder(), parts = [], offs = []; let len = 0;
    const add = (x) => { const b = typeof x === "string" ? enc.encode(x) : x; parts.push(b); len += b.length; };
    const obj = (n, body) => { offs[n] = len; add(`${n} 0 obj\n${body}\nendobj\n`); };
    const t = String(title || "").replace(/[^\x20-\x7E]/g, "").replace(/[()\\]/g, "");
    add("%PDF-1.4\n");
    add(new Uint8Array([37, 226, 227, 207, 211, 10])); // binary marker line: %âãÏÓ
    obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
    obj(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
    obj(3, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>`);
    const cs = `q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;
    obj(4, `<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`);
    offs[5] = len;
    add(`5 0 obj\n<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n`);
    add(img);
    add("\nendstream\nendobj\n");
    obj(6, `<< /Title (${t}) /Producer (Shubh Vivah invitation) >>`);
    const xref = len;
    const rows = offs.slice(1).map((o) => String(o).padStart(10, "0") + " 00000 n \n").join("");
    add(`xref\n0 7\n0000000000 65535 f \n${rows}trailer\n<< /Size 7 /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
    return new Blob(parts, { type: "application/pdf" });
  }
  const saveBlob = (blob, name) => {
    const u = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = u; a.download = name; a.rel = "noopener"; a.style.display = "none";
    document.body.appendChild(a); a.click(); a.parentNode.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(u), 60000);
  };
  const toast = (msg, ms) => {
    let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("is-in"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("is-in"), ms || 4500);
  };
  // After a first-visit name: build the personal card and download it as a PDF in the background
  async function autoCardPdf(name) {
    const inApp = /FBAN|FBAV|Instagram|Line\//.test(navigator.userAgent); // these in-app browsers cannot save files
    if (C.autoDownloadCardPdf === false || inApp || !("download" in HTMLAnchorElement.prototype) || !window.TextEncoder) return;
    try {
      const t0 = Date.now(); while (!cardMaker && Date.now() - t0 < 3000) await new Promise((r) => setTimeout(r, 100));
      if (!cardMaker) return;
      toast("आपका निमंत्रण पत्र तैयार हो रहा है… · Preparing your card…", 8000);
      const jpg = await cardMaker.render(name), m = cardMaker.size();
      const pdf = await jpegToPdf(jpg, m.width, m.height, `Wedding Invitation - ${C.groom.name} & ${C.bride.name}`);
      saveBlob(pdf, safeFile(name) + ".pdf");
      toast("आपका कार्ड (PDF) डाउनलोड हो गया 🙏 · Your card PDF is downloaded");
      guestLog("Card PDF auto-downloaded", name);
      countHit(C.visitorCounter && C.visitorCounter.cardsKey, "vp-card-counted");
    } catch (e) { toast("", 1); }
  }

  const heading = (hi, en, light) => `
    <header class="sec-head reveal${light ? " sec-head--light" : ""}">
      <h2><span class="hi">${hi}</span><span class="en">${en}</span></h2>
      ${A.divider()}
    </header>`;

  const evById = (id) => C.events.find((e) => e.id === id);
  const isVideo = (src) => /\.(mp4|webm|mov|m4v)(\?|$)/i.test(src || "");
  const FLOWERS = `<img class="flora flora--l" src="assets/art/flowers-a.webp" alt="" aria-hidden="true" width="132" height="122" loading="lazy" decoding="async"><img class="flora flora--r" src="assets/art/flowers-b.webp" alt="" aria-hidden="true" width="132" height="122" loading="lazy" decoding="async">`;
  // Auspicious right-facing swastik (सातिया) with four bindu — as on traditional Hindu wedding cards
  const SWASTIK = `<svg class="swastik" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 4v16M4 12h16M12 4h8M20 12v8M12 20H4M4 12V4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><g fill="currentColor"><circle cx="16" cy="8" r="1.4"/><circle cx="16" cy="16" r="1.4"/><circle cx="8" cy="16" r="1.4"/><circle cx="8" cy="8" r="1.4"/></g></svg>`;
  // Gallery placeholders use the hand-painted art until real photos are added
  const GAL_IMG = { couple: ["assets/art/couple.webp", "arch"], home: ["assets/art/house-wedding.webp", "wide"],
    family_pandey: ["assets/art/house-tilak.webp", "wide"], family_dubey: ["assets/art/house-wedding.webp", "wide"], diya: ["assets/art/icon-tilak.webp", ""],
    haldi: ["assets/art/icon-haldi.webp", ""], mehendi: ["assets/art/icon-mehendi.webp", ""], wedding: ["assets/art/icon-wedding.webp", ""] };
  const galArt = (g) => {
    if (g.art === "home") return `<span class="gal__art gal__art--img gal__art--wide gal__art--svg">${A.house()}</span>`;
    const m = GAL_IMG[g.art === "family" ? "family_" + (/dubey/i.test(g.caption) ? "dubey" : "pandey") : g.art];
    return m ? `<span class="gal__art gal__art--img${m[1] ? " gal__art--" + m[1] : ""}"><img src="${m[0]}" alt="" loading="lazy" decoding="async"></span>`
             : `<span class="gal__art">${A.galleryArt(g.art)}</span>`; };
  const venueById = (id) => C.venues.find((v) => v.id === id);
  const mapsUrl = (q) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);

  /* ---------- Calendar ---------- */
  const ymd = (d) => d.replace(/-/g, "");
  const nextDay = (d) => { const t = new Date(d + "T00:00:00Z"); t.setUTCDate(t.getUTCDate() + 1); return t.toISOString().slice(0, 10).replace(/-/g, ""); };
  const calTitle = (ev) => `${C.groom.name} & ${C.bride.name} — ${ev.nameEn} (${ev.nameHi})`;
  const calDetails = (ev) => (ev.showTime ? C.generalTime.en + " · " : "") + "You are cordially invited. — " + C.rsvp.familyEn;
  const calLocation = (ev) => { const v = venueById(ev.id); return v ? v.mapsQuery : ev.venueEn || ""; };
  // Timed events (Tilak & Wedding, showTime: true) start at the muhurat time from weddingDateTime ("T19:00:00+05:30");
  // all other ceremonies stay all-day because their times are not fixed.
  const evStart = (ev) => ev.showTime ? new Date(ev.date + C.weddingDateTime.slice(10)) : null;
  const utc = (d) => d.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const calRange = (ev) => { const s = evStart(ev); return s ? [utc(s), utc(new Date(s.getTime() + 4 * 3600e3))] : null; };
  const googleCal = (ev) => { const r = calRange(ev);
    return "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent(calTitle(ev)) + "&dates=" + (r ? r.join("/") : ymd(ev.date) + "/" + nextDay(ev.date)) +
      "&ctz=Asia/Kolkata&details=" + encodeURIComponent(calDetails(ev)) + "&location=" + encodeURIComponent(calLocation(ev)); };
  const icsEsc = (s) => s.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1");
  // Phone-calendar file; timed events carry two alerts: 1 day before and 3 hours before
  const icsHref = (events) => {
    const stamp = utc(new Date());
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//VP Wedding//Invitation//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
    const alarm = (trig, ev, when) => ["BEGIN:VALARM", "ACTION:DISPLAY", `TRIGGER:${trig}`, `DESCRIPTION:${icsEsc(`${when}: ${ev.nameHi} · ${ev.nameEn} — ${ev.venueEn || ""} · 7 PM`)}`, "END:VALARM"];
    events.forEach((ev) => { const r = calRange(ev);
      lines.push("BEGIN:VEVENT", `UID:${ev.id}-${ymd(ev.date)}@vikash-payal-wedding`, `DTSTAMP:${stamp}`,
        ...(r ? [`DTSTART:${r[0]}`, `DTEND:${r[1]}`] : [`DTSTART;VALUE=DATE:${ymd(ev.date)}`, `DTEND;VALUE=DATE:${nextDay(ev.date)}`]),
        `SUMMARY:${icsEsc(calTitle(ev))}`, `DESCRIPTION:${icsEsc(calDetails(ev))}`, `LOCATION:${icsEsc(calLocation(ev))}`,
        ...(r ? [...alarm("-P1D", ev, "Tomorrow · कल"), ...alarm("-PT3H", ev, "Today · आज")] : []), "END:VEVENT"); });
    lines.push("END:VCALENDAR");
    return "data:text/calendar;charset=utf-8," + encodeURIComponent(lines.join("\r\n"));
  };
  const isAndroid = /Android/i.test(navigator.userAgent);
  const calButtons = (ev) => {
    const ics = `<a class="btn ${isAndroid ? "btn--ghost" : "btn--maroon btn--remind"}" href="${icsHref([ev])}" download="${ev.id}-vikash-payal.ics" data-remind="${ev.id}">${A.icon(isAndroid ? "download" : "bell")}` +
      (isAndroid ? `<span>Phone calendar (.ics)</span></a>` : `<span class="btn__2l"><span class="hi">याद दिलाएँ · Remind me</span><small>1 day &amp; 3 hours before</small></span></a>`);
    const g = `<a class="btn ${isAndroid ? "btn--maroon btn--remind" : "btn--ghost"}" href="${googleCal(ev)}" target="_blank" rel="noopener" data-remind-g="${ev.id}">${A.icon(isAndroid ? "bell" : "calendar")}` +
      (isAndroid ? `<span class="btn__2l"><span class="hi">याद दिलाएँ · Remind me</span><small>Google Calendar</small></span></a>` : `<span>Google Calendar</span></a>`);
    return `<div class="cal-btns">${isAndroid ? g + ics : ics + g}</div>`;
  };
  // Upcoming timed events (Tilak & Wedding) that have not started yet
  const remindEvents = () => C.events.filter((e) => e.showTime && evStart(e).getTime() > Date.now());

  /* ---------- WhatsApp ---------- */
  const pageUrl = () => /^https?:/.test(location.protocol) ? location.href.split("#")[0] : "";
  const shareUrl = () => {
    const text = C.whatsappMessage + (pageUrl() ? "\n\n" + pageUrl() : "");
    return "https://wa.me/" + digits(C.whatsappShareNumber) + "?text=" + encodeURIComponent(text);
  };

  /* ================= COMPONENTS ================= */
  // Animated VP logo (menu + footer): built from 3 layers — gold P + swoosh, red V, red top arc — plus sparkles.
  // Each cycle the gold ring draws itself around, the V drops in, the arc sweeps over, a shine + sparkles play, then it repeats.
  const vpAnim = () => `<span class="vpa" aria-hidden="true">` +
    ["gold", "v", "arc"].map((k) => `<img class="vpa__l vpa__${k}" src="assets/art/logo-vp-${k}.webp" alt="" width="640" height="471" decoding="async">`).join("") +
    `<i class="vpa__spark vpa__spark--1"></i><i class="vpa__spark vpa__spark--2"></i><i class="vpa__spark vpa__spark--3"></i><i class="vpa__spark vpa__spark--4"></i></span>`;
  // VP logo (red V, gold P + swoosh — assets/art/logo-vp.webp); opening screen, footer, couple section
  const monogramLogo = (cls) => `
        <div class="monogram monogram--logo ${cls}" role="img" aria-label="${C.groom.name} &amp; ${C.bride.name} — VP logo">
          ${/vp-anim/.test(cls) ? vpAnim() : '<img src="assets/art/logo-vp.webp" alt="" width="640" height="471" decoding="async">'}
        </div>`;
  const coupleNav = C.showCouple === false ? ["family", "Family"] : ["couple", "Couple"];

  function OpeningScreen() {
    return `
      <button class="opening__skip" type="button" data-skip>Skip ›</button>
      <div class="opening__inner${linkGuest ? " opening__inner--guest" : ""}">
        ${A.ganesha("opening__ganesha")}
        <p class="invocation">${C.invocation}</p>
        <h1 class="opening__names" id="opening-title">
          <span class="script">${C.groom.name}</span><span class="amp">&amp;</span><span class="script">${C.bride.name}</span>
        </h1>
        <p class="opening__date">${evById("wedding").dateEn}</p>
        ${monogramLogo("monogram--opening vp-anim")}
        ${linkGuest ? `<p class="opening__guest">आदरणीय <b>${esc(linkGuest)}</b><span>सपरिवार सादर आमंत्रित · You &amp; family are cordially invited</span></p>` : ""}
        <button class="open-btn" type="button" data-open>
          <span class="hi">आमंत्रण खोलें</span><span class="en">Open Invitation</span>
        </button>
      </div>`;
  }

  function TopNav() {
    const items = [["home", "Home"], coupleNav, ["events", "Events"], ["venue", "Venue"], ...(C.showGallery === false ? [] : [["gallery", "Gallery"]]), ["rsvp", "RSVP"]];
    return `<a class="topnav__brand vp-anim" href="#home" aria-label="Home — ${C.groom.name} &amp; ${C.bride.name}">${vpAnim()}</a>
      <ul>${items.map(([id, l]) => `<li><a href="#${id}" data-nav="${id}">${l}</a></li>`).join("")}
        <li><button class="topnav__card gloss" type="button" data-pc-open aria-label="Make your personal invitation card">${A.icon("card")}<span>My Card</span></button></li></ul>`;
  }

  function BottomNavigation() {
    const items = [["home", "Home", "home"], [...coupleNav, "couple"], ["events", "Events", "events"], ["venue", "Venue", "venue"], ["rsvp", "RSVP", "rsvp"]];
    return items.map(([id, l, ic]) => `<a href="#${id}" data-nav="${id}">${A.icon(ic)}<span>${l}</span></a>`).join("")
      + `<button class="bottomnav__card" type="button" data-pc-open aria-label="Make your personal invitation card">${A.icon("card")}<span>My Card</span></button>`;
  }

  function HeroSection() {
    const w = evById("wedding");
    return `
    <section class="hero" id="home" aria-label="Wedding of ${C.groom.name} and ${C.bride.name}">
      <div class="toran" aria-hidden="true" style='background-image:${A.toranTile()}'></div>
      <div class="hero__mandala" aria-hidden="true">${A.mandala("spin")}</div>
      ${A.lantern("lantern lantern--l")}${A.lantern("lantern lantern--r")}
      <div class="hero__inner">
        ${A.ganesha("hero__ganesha")}
        <p class="invocation">${C.invocation}</p>
        <div class="hero__names">
          <p class="name"><span class="script foil">${C.groom.name}</span><span class="nick">(${C.groom.nickname})</span><span class="name__hi" lang="hi">${C.groom.nameHi} (${C.groom.nicknameHi})</span></p>
          <p class="heart" aria-label="and">♡</p>
          <p class="name"><span class="script foil">${C.bride.name}</span><span class="nick">(${C.bride.nickname})</span><span class="name__hi" lang="hi">${C.bride.nameHi} (${C.bride.nicknameHi})</span></p>
        </div>
        <p class="hero__title"><span class="hi">${SWASTIK}<span>शुभ विवाह</span>${SWASTIK}</span><span class="en">The Wedding</span></p>
        <div class="date-frame">
          ${A.corners()}
          <p class="date-frame__hi">${w.dateHi}</p>
          <p class="date-frame__en foil">${w.dateEn}</p>
          <p class="date-frame__day">${w.dayEn} <span>·</span> ${w.dayHi}</p>
        </div>
        <button class="hero__card-btn gloss" type="button" data-pc-open>${A.icon("rsvp")}<span><span class="hi">अपने नाम का निमंत्रण पत्र पाएं</span><small>Get the invitation card with your name</small></span></button>
        <div class="hero__art"><div class="hero-couple gloss"><img src="assets/art/couple.webp" alt="Illustration of the bride and groom in traditional wedding attire" width="212" height="218" decoding="async"></div></div>
        <a class="scroll-cue" href="#invite" aria-label="Scroll to invitation message"><span></span></a>
      </div>
    </section>`;
  }

  function InvitationMessage() {
    return `
    <section class="sec sec--ivory" id="invite" aria-label="Invitation">
      <div class="message card-frame reveal">
        ${A.corners()}${FLOWERS}
        ${A.kalash("message__kalash")}
        <p class="message__hi">${C.message.hi}</p>
        ${A.divider("message__div")}
        <p class="message__en">${C.message.en}</p>
      </div>
    </section>`;
  }

  function CoupleSection() {
    if (C.showCouple === false) return "";
    const portrait = (p, photo) => `
      <div class="portrait">
        ${photo ? `<img src="${esc(photo)}" alt="${esc(p.name)} (${esc(p.nickname)})" loading="lazy" decoding="async" width="600" height="800">`
                : `<div class="portrait__ph portrait__ph--art">${p === C.groom ? A.groom("portrait__fig") : A.bride("portrait__fig")}</div>`}
      </div>`;
    const person = (p, roleHi, roleEn, photo) => `
      <article class="person reveal">
        ${portrait(p, photo)}
        <p class="person__role"><span>${roleHi}</span> · ${roleEn}</p>
        <h3 class="person__hi">${p.nameHi} <span>(${p.nicknameHi})</span></h3>
        <p class="person__en"><span class="script">${p.name}</span><span class="nick">(${p.nickname})</span></p>
      </article>`;
    return `
    <section class="sec sec--cream" id="couple" aria-labelledby="couple-h">
      ${heading("वर-वधू", "The Couple").replace("<h2>", '<h2 id="couple-h">')}
      <div class="couple">
        ${person(C.groom, "वर", "The Groom", C.portraits.groom)}
        ${monogramLogo("monogram--couple reveal")}
        ${person(C.bride, "वधू", "The Bride", C.portraits.bride)}
      </div>
    </section>`;
  }

  function FamilySection() {
    const fam = (f) => `
      <article class="family card-frame card-frame--ivory reveal">
        ${A.corners()}
        <h3 class="family__title"><span class="hi">${f.titleHi}</span><span class="en">${f.titleEn}</span></h3>
        ${f.generations.map((g) => `
          <div class="family__gen">
            <p class="chip">${g.labelEn} / ${g.labelHi}</p>
            <p class="family__hi">${g.hi}</p>
            <p class="family__en">${g.en}</p>
          </div>`).join("")}
        <div class="family__addr">
          ${A.icon("pin", "family__pin")}
          <div><p lang="hi">${f.addressHi[0].split(",")[0]}</p><p class="family__addr-en" lang="en">${f.addressEn[0].split(",")[0]}</p></div>
        </div>
      </article>`;
    return `
    <section class="sec sec--maroon" id="family" aria-labelledby="family-h">
      ${heading("परिवार", "Our Families", true).replace("<h2>", '<h2 id="family-h">')}
      <div class="grid-2">${fam(C.families.groom)}${fam(C.families.bride)}</div>
    </section>`;
  }

  function Countdown() {
    const unit = (k, hi, en) => `<div class="cd__unit"><span class="cd__num" data-cdr="${k}"><b data-cd="${k}">00</b></span><span class="cd__lbl">${hi}<br>${en}</span></div>`;
    return `
    <section class="sec sec--ivory" id="countdown" aria-labelledby="cd-h">
      <header class="sec-head reveal"><h2 id="cd-h"><span class="hi hi--sm">शुभ विवाह में अब कुछ ही समय शेष...</span><span class="en">Countdown to the Wedding</span></h2>${A.divider()}</header>
      <div class="cd reveal" role="timer" aria-live="off">
        ${unit("d", "दिन", "Days")}${unit("h", "घंटे", "Hours")}${unit("m", "मिनट", "Minutes")}${unit("s", "सेकंड", "Seconds")}
      </div>
      <p class="cd__done" hidden>आज हमारा शुभ विवाह है ॥ शुभ मंगल ॥</p>
      <p class="cd__date reveal">${evById("wedding").dateEn} · ${evById("wedding").dayEn} · ${evById("wedding").dayHi}</p>
      ${RemindBox()}
    </section>`;
  }

  // One tap adds every upcoming timed ceremony (Tilak & Wedding) with its alerts.
  // Android's Google Calendar app cannot open .ics files, so Android gets the Google link first.
  function RemindBox() {
    const evs = remindEvents();
    if (!evs.length) return "";
    const names = evs.map((e) => e.nameHi).join(" और "), namesEn = evs.map((e) => e.nameEn.replace(" Ceremony", "")).join(" & ");
    const ics = `<a class="btn ${isAndroid ? "btn--ghost" : "btn--maroon"} btn--remind" href="${icsHref(evs)}" download="vikash-payal-reminders.ics" data-remind="all">${A.icon("bell")}<span class="btn__2l"><span class="hi">याद दिलाएँ · Remind me</span><small>${isAndroid ? "Phone calendar (.ics) · both events" : "1 day &amp; 3 hours before"}</small></span></a>`;
    const g = isAndroid ? `<a class="btn btn--maroon btn--remind" href="${googleCal(evs[0])}" target="_blank" rel="noopener" data-remind-g="${evs[0].id}">${A.icon("bell")}<span class="btn__2l"><span class="hi">याद दिलाएँ · Remind me</span><small>Google Calendar · ${evs[0].nameEn}</small></span></a>` : "";
    return `
      <div class="remind reveal">
        <p class="remind__txt"><span class="hi">${names} की याद दिलाने के लिए एक टैप करें</span><span class="en">Get a reminder on your phone for the ${namesEn}</span></p>
        <div class="remind__btns">${g}${ics}</div>
      </div>`;
  }

  function CeremonyCard(e, upcomingId) {
    const [d, , ] = e.dateEn.split(" ");
    return `
      <li class="tl__item reveal${e.highlight ? " tl__item--main" : ""}">
        <div class="tl__node"><img src="assets/art/icon-${e.id}.webp" alt="" width="100" height="80" loading="lazy" decoding="async"></div>
        <article class="tl__card">
          ${e.id === upcomingId ? '<span class="badge">Next · अगला</span>' : ""}
          <p class="tl__date"><span class="tl__day-num">${d}</span><span>February 2027<br><small>${e.dateHi}</small></span></p>
          <h3 class="tl__name"><span class="hi">${e.nameHi}</span><span class="en">${e.nameEn}</span></h3>
          <p class="tl__meta">${e.dayEn} / ${e.dayHi}</p>
          ${e.venueEn ? `<p class="tl__meta tl__venue">${A.icon("pin")} <span>${e.venueHi} · ${e.venueEn}</span></p>` : ""}
          ${e.showTime ? `<p class="tl__meta">${A.icon("clock")} <span>${C.generalTime.hi}<br><small>${C.generalTime.en}</small></span></p>` : ""}
          ${e.showTime ? calButtons(e) : ""}
        </article>
      </li>`;
  }

  function EventTimeline() {
    const today = new Date().toISOString().slice(0, 10);
    const up = (C.events.find((e) => e.date >= today) || {}).id;
    return `
    <section class="sec sec--cream" id="events" aria-labelledby="ev-h">
      ${heading("कार्यक्रम विवरण", "Programme Schedule").replace("<h2>", '<h2 id="ev-h">')}
      <div class="tl"><span class="tl__line" aria-hidden="true"><span class="tl__fill"></span></span>
        <ol class="tl__list">${C.events.map((e) => CeremonyCard(e, up)).join("")}</ol>
      </div>
    </section>`;
  }

  function HighlightCards() {
    if (C.showDates === false) return "";
    const card = (e, kicker) => `
      <article class="hl${e.highlight ? " hl--main" : ""} reveal">
        ${A.corners()}
        <div class="hl__inner">
          <p class="hl__kicker">${kicker}</p>
          <h3 class="hl__name">${e.nameHi}</h3>
          <p class="hl__day foil">${e.dateEn.split(" ")[0]}</p>
          <p class="hl__month">${e.dateHi.replace(/^\d+\s/, "")}</p>
          <p class="hl__en">${e.dateEn}</p>
          <p class="hl__week">${e.dayHi} · ${e.dayEn}</p>
          <p class="hl__venue">${A.icon("pin")} ${e.venueHi} · ${e.venueEn}</p>
          <p class="hl__time">${C.generalTime.hi}<br><span>${C.generalTime.en}</span></p>
          ${calButtons(e)}
        </div>
      </article>`;
    return `
    <section class="sec sec--maroon sec--pattern" id="dates" aria-labelledby="hl-h">
      ${heading("शुभ तिथियाँ", "Important Dates", true).replace("<h2>", '<h2 id="hl-h">')}
      <div class="hl-grid">${card(evById("tilak"), "Tilak")}${card(evById("wedding"), "Vivah")}</div>
    </section>`;
  }

  function VenueSection() {
    const card = (v) => `
      <article class="venue card-frame${v.primary ? " venue--main" : ""} reveal">
        ${A.corners()}
        <div class="venue__art"><img src="assets/art/house-${v.id}.webp" alt="Decorated family house at ${v.nameEn}" width="250" height="95" loading="lazy" decoding="async"></div>
        <p class="venue__event">${v.eventHi} · ${v.eventEn}</p>
        <h3 class="venue__name"><span class="hi">${v.nameHi}</span><span class="en">${v.nameEn}</span></h3>
        <p class="venue__date">${v.dateEn} · <span lang="hi">${v.dateHi}</span><br>${evById(v.id).dayEn} · <span lang="hi">${evById(v.id).dayHi}</span></p>
        <address class="venue__addr"><span lang="hi">${v.addressHi.join("<br>")}</span><span lang="en">${v.addressEn.join("<br>")}</span></address>
        <div class="map-card">
          <div class="map-card__map" aria-hidden="true"><span class="map-card__pin">${A.icon("pin")}</span></div>
          <p class="map-card__q">${esc(v.mapsQuery)}</p>
          <a class="btn btn--maroon" href="${mapsUrl(v.mapsQuery)}" target="_blank" rel="noopener" aria-label="Get directions to ${v.nameEn} on Google Maps">
            ${A.icon("pin")}<span><span class="hi">रास्ता देखें</span> · Get Directions</span></a>
        </div>
      </article>`;
    return `
    <section class="sec sec--ivory" id="venue" aria-labelledby="venue-h">
      ${heading("स्थान", "The Venues").replace("<h2>", '<h2 id="venue-h">')}
      <div class="grid-2">${C.venues.map(card).join("")}</div>
    </section>`;
  }

  function HouseSection() {
    const visual = C.house.photo
      ? `<div class="house__zoom"><img src="${esc(C.house.photo)}" alt="${esc(C.house.photoAlt)}" loading="lazy" decoding="async" width="1195" height="1316">` +
        // fairy-light twinkles placed on the light strings in the photo (x%, y%)
        [[10, 17], [25, 13], [40, 9], [55, 6], [68, 3], [82, 11], [91, 26], [12, 47], [31, 45], [50, 44], [70, 44], [86, 51], [5, 31], [96, 46], [27, 66], [45, 64], [68, 60]]
          .map(([x, y], i) => `<i class="house__tw" style="left:${x}%;top:${y}%;--tw:${((i * 0.37) % 2.6).toFixed(2)}s"></i>`).join("") + `</div>`
      : A.house();
    return `
    <section class="sec sec--night" id="house" aria-labelledby="house-h">
      ${heading("मंगल गृह", "Our Wedding Home", true).replace("<h2>", '<h2 id="house-h">')}
      <figure class="house reveal">
        <div class="house__frame">${visual}</div>
        <figcaption>
          <p class="hi">जगमगाती रोशनी, फूलों के तोरण और मालाओं से सजा हमारा घर-आँगन आपके स्वागत की प्रतीक्षा में है।</p>
          <p class="en">Glowing with fairy lights, flower arches and garlands — our home awaits your arrival.</p>
        </figcaption>
      </figure>
    </section>`;
  }

  function Gallery() {
    if (C.showGallery === false) return "";
    const tile = (g, i) => `
      <li class="gal__item${g.tall ? " gal__item--tall" : ""}${g.shape ? " gal__item--" + g.shape : ""} reveal">
        <button type="button" class="gal__btn" data-gal="${i}" aria-label="Open photo: ${esc(g.caption)}">
          ${g.src ? (isVideo(g.src) ? (g.poster ? `<img src="${esc(g.poster)}" alt="${esc(g.caption)}" loading="lazy" decoding="async">` : `<video src="${esc(g.src)}" muted playsinline preload="metadata" aria-hidden="true"></video>`) + `<span class="gal__play" aria-hidden="true">▶</span>`
                         : `<img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy" decoding="async">`)
                  : `<span class="gal__ph">${galArt(g)}<span class="gal__ph-hi">${g.captionHi}</span><span class="gal__ph-en">${g.caption}</span></span>`}
        </button>
      </li>`;
    return `
    <section class="sec sec--ivory" id="gallery" aria-labelledby="gal-h">
      ${heading("हमारी यादें", "Our Memories").replace("<h2>", '<h2 id="gal-h">')}
      <ul class="gal">${C.gallery.map(tile).join("")}</ul>
    </section>`;
  }

  function Saptapadi() {
    const nums = "१२३४५६७";
    const step = (v, i) => `
      <li class="sp__step reveal" style="--d:${i * 70}ms">
        <span class="sp__foot">${A.footprint("", i % 2 === 1)}<b>${nums[i]}</b></span>
        <span class="sp__txt"><span class="sp__hi">${v.hi}</span><span class="sp__en">${v.en}</span></span>
      </li>`;
    return `
    <section class="sec sec--cream" id="saptapadi" aria-labelledby="sp-h">
      ${heading("सप्तपदी · सात फेरे", "The Seven Sacred Vows").replace("<h2>", '<h2 id="sp-h">')}
      <div class="sp reveal">
        ${A.agniKund("sp__agni")}
        <p class="sp__intro">अग्नि देव को साक्षी मानकर, सात फेरों में सात जन्मों का बंधन<br><em>Around the sacred fire, seven steps — a bond for seven lifetimes</em></p>
      </div>
      <ol class="sp__list">${C.saptapadi.map(step).join("")}</ol>
    </section>`;
  }

  function Blessings() {
    return `
    <section class="sec sec--maroon sec--pattern" id="blessings" aria-labelledby="bl-h">
      ${heading("आशीर्वाद", "Blessings", true).replace("<h2>", '<h2 id="bl-h">')}
      <div class="blessing reveal">
        <p class="blessing__shloka" lang="sa">मङ्गलम् भगवान विष्णुः मङ्गलम् गरुडध्वजः ।<br>मङ्गलम् पुण्डरीकाक्षः मङ्गलाय तनो हरिः ॥</p>
        <p class="blessing__en">May Lord Vishnu — the lotus-eyed one, whose banner bears Garuda — bless this union with every auspiciousness.</p>
        <div class="blessing__diyas">${A.diya()}${A.kalash()}${A.diya()}</div>
      </div>
    </section>`;
  }

  function RSVP() {
    const fmtPhone = (p) => { const d = digits(p); return d.length === 12 && d.startsWith("91") ? `+91 ${d.slice(2, 7)} ${d.slice(7)}` : "+" + d; };
    const contacts = C.rsvp.contacts.filter((c) => digits(c.phone) || digits(c.whatsapp));
    const contactBtns = contacts.map((c) => `
      <div class="rsvp__contact">
        ${c.name && c.name !== C.rsvp.familyEn ? `<p>${esc(c.name)}</p>` : ""}
        ${digits(c.phone) ? `<p class="rsvp__phone"><a href="tel:+${digits(c.phone)}">${fmtPhone(c.phone)}</a></p>` : ""}
        <div class="rsvp__btns">
          ${digits(c.phone) ? `<a class="btn btn--maroon" href="tel:+${digits(c.phone)}">${A.icon("phone")}<span class="btn__2l"><span class="hi">कॉल करें</span><small>Call</small></span></a>` : ""}
          ${digits(c.whatsapp || c.phone) ? `<a class="btn btn--green" href="https://wa.me/${digits(c.whatsapp || c.phone)}" target="_blank" rel="noopener">${A.whatsapp()}<span class="btn__2l"><span class="hi">WhatsApp संदेश</span><small>Message us</small></span></a>` : ""}
        </div>
      </div>`).join("");
    return `
    <section class="sec sec--ivory" id="rsvp" aria-labelledby="rsvp-h">
      ${heading("सादर आमंत्रण", "You Are Cordially Invited").replace("<h2>", '<h2 id="rsvp-h">')}
      <div class="rsvp card-frame reveal">${FLOWERS}
        ${A.corners()}
        <p class="rsvp__msg">“आपकी गरिमामयी उपस्थिति हमारे इस शुभ अवसर की शोभा बढ़ाएगी।”</p>
        <p class="rsvp__label">RSVP</p>
        <p class="rsvp__family"><span class="hi">${C.rsvp.familyHi}</span><span class="en">${C.rsvp.familyEn}</span></p>
        ${contactBtns}
        <a class="btn btn--green btn--wide" href="${shareUrl()}" target="_blank" rel="noopener" data-share>${A.whatsapp()}<span>WhatsApp पर निमंत्रण भेजें</span></a>
      </div>
      ${C.card && C.card.src ? `
      <figure class="invite-card reveal">
        <p class="invite-card__h"><span class="hi">निमंत्रण पत्र</span><span class="en">Invitation Card</span></p>
        <a class="invite-card__img gloss" href="${esc(C.card.src)}" target="_blank" rel="noopener" aria-label="Open the full-size invitation card">
          <img src="${esc(C.card.preview)}" alt="Tri-fold wedding invitation card of ${C.groom.name} (${C.groom.nickname}) and ${C.bride.name} (${C.bride.nickname}), 25 February 2027" loading="lazy" decoding="async" width="1200" height="768">
        </a>
        <figcaption>
          <button class="btn btn--maroon btn--wide gloss" type="button" data-pc-open>${A.icon("rsvp")}<span class="btn__2l"><span class="hi">अपने नाम का कार्ड पाएं</span><small>Card with your name</small></span></button>
          <a class="btn btn--ghost btn--wide" href="${esc(C.card.src)}" download="${esc(C.card.file)}">${A.icon("download")}<span><span class="hi">कार्ड डाउनलोड करें</span> · Download Card</span></a>
        </figcaption>
      </figure>` : ""}
      ${C.media && C.media.video ? `
      <figure class="vinvite reveal">
        <p class="invite-card__h"><span class="hi">वीडियो निमंत्रण</span><span class="en">Video Invitation</span></p>
        <div class="vinvite__frame gloss"><video src="${esc(C.media.video)}" poster="${esc(C.media.videoPoster)}" controls playsinline preload="none" aria-label="Video invitation of ${C.groom.name} and ${C.bride.name}"></video></div>
        <figcaption>
          <button class="btn btn--green btn--wide" type="button" data-share-video>${A.whatsapp()}<span class="btn__2l"><span class="hi">वीडियो WhatsApp पर भेजें</span><small>Share video on WhatsApp</small></span></button>
          <div class="vinvite__dl">
            <a class="btn btn--ghost" href="${esc(C.media.video)}" download="${esc(C.media.videoFile)}">${A.icon("download")}<span>Video (MP4)</span></a>
            <a class="btn btn--ghost" href="${esc(C.media.status)}" download="${esc(C.media.statusFile)}">${A.icon("download")}<span>Status Image</span></a>
          </div>
          <p class="pc__status vinvite__status" role="status" aria-live="polite"></p>
        </figcaption>
      </figure>` : ""}
    </section>`;
  }

  function Footer() {
    return `
      <div class="footer__mandala" aria-hidden="true">${A.mandala("spin spin--slow")}</div>
      <div class="footer__inner">
        <img class="footer__elephants" src="assets/art/elephants.webp" alt="" width="424" height="136" loading="lazy" decoding="async">
        ${monogramLogo("monogram--footer vp-anim")}
        <p class="invocation">${C.invocation}</p>
        <p class="footer__names"><span class="script foil">${C.groom.name}</span> <span class="footer__heart" aria-label="and">♥</span> <span class="script foil">${C.bride.name}</span></p>
        <p class="footer__date">${evById("wedding").dateEn}</p>
        <p class="footer__tag">“${C.footer.tagline}”</p>
        ${A.divider()}
        <p class="footer__fam"><span class="hi">${C.footer.familyHi}</span><span class="en">${C.footer.familyEn}</span></p>
        <p class="footer__visits" hidden><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><span><b></b> <span lang="hi">आगंतुक</span> · visitors</span></p>
      </div>`;
  }

  function Fabs() {
    const music = C.music && (C.music.src || C.music.generated) ? `
      <button class="fab fab--music" type="button" data-music aria-pressed="false" aria-label="Play music — संगीत चलाएँ">
        ${A.icon("musicOff", "ico-off")}${A.icon("music", "ico-on")}<span class="fab__lbl"><b lang="hi">संगीत चलाएँ</b> · Play Music</span>
      </button>` : "";
    return `
      <a class="fab fab--wa" href="${shareUrl()}" target="_blank" rel="noopener" data-share aria-label="WhatsApp पर निमंत्रण भेजें — share invitation on WhatsApp">
        ${A.whatsapp()}<span class="fab__lbl">WhatsApp पर निमंत्रण भेजें</span></a>${music}`;
  }

  /* ================= MOUNT ================= */
  $("#opening-content").innerHTML = OpeningScreen();
  $("#topnav").innerHTML = TopNav();
  $("#bottomnav").innerHTML = BottomNavigation();
  $("#main").innerHTML = HeroSection() + InvitationMessage() + CoupleSection() + FamilySection() + Countdown() +
    EventTimeline() + HighlightCards() + VenueSection() + HouseSection() + Gallery() + Saptapadi() + Blessings() + RSVP();
  $("#footer").innerHTML = Footer();
  $("#fabs").innerHTML = Fabs();

  /* ---------- Opening behaviour ---------- */
  const opening = $("#opening");
  let opened = false;
  function openInvitation(instant) {
    if (opened) return; opened = true;
    const done = () => {
      opening.remove();
      document.body.classList.remove("is-locked");
      document.body.classList.add("is-open");
      startPetals();
      setTimeout(soonNotice, 1200);
      $("#main").focus({ preventScroll: true });
      if (location.hash && location.hash.length > 1) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
    };
    if (instant || reduceMotion) return done();
    opening.classList.add("is-opening");
    setTimeout(done, 1300);
  }
  /* ---------- Name prompt (required for new visitors): shown after "Open Invitation" (or "Skip ›") is tapped, over the blurred card ---------- */
  function namePromptOpen() { const np = $(".np"); return !!(np && !np.hidden); }
  // Asked on every visit until a name is given; "Skip" only hides it for this visit (a reload in the same tab won't ask again)
  const skippedThisVisit = () => { try { return sessionStorage.getItem("vp-name-skipped") === "1"; } catch (e) { return false; } };
  const shouldAskName = () => !opened && !linkGuest && !store.get("vp-guest") && !skippedThisVisit() && C.askGuestName !== false;
  function enterInvitation(instant) {
    if (opened || namePromptOpen()) return;
    if (!shouldAskName()) return openInvitation(instant);
    const content = $("#opening-content");
    const np = document.createElement("div");
    np.className = "np"; np.setAttribute("role", "dialog"); np.setAttribute("aria-modal", "true"); np.setAttribute("aria-labelledby", "np-h");
    np.innerHTML = `
      <form class="np__box" novalidate>
        ${A.divider("np__orn")}
        <h2 class="np__h" id="np-h"><span class="hi">आपका शुभ नाम?</span><span class="en">May we know your name?</span></h2>
        <p class="np__sub">निमंत्रण पत्र पर आपका नाम लिखा जाएगा · Your invitation will be addressed to you</p>
        <label class="sr-only" for="np-name">आपका नाम · Your name</label>
        <input id="np-name" type="text" maxlength="80" autocomplete="name" enterkeyhint="done" placeholder="अपना शुभ नाम लिखें · Your name">
        <p class="np__err" role="alert" hidden>कृपया अपना नाम लिखें · Please enter your name</p>
        <button class="btn btn--maroon btn--wide gloss" type="submit"><span><span class="hi">आगे बढ़ें</span> · Continue</span></button>
      </form>`;
    opening.appendChild(np);
    content.classList.add("is-blurred"); content.setAttribute("aria-hidden", "true");
    const input = $("#np-name", np), err = $(".np__err", np);
    // Close the prompt, then open the invitation (doors animation unless the guest used the quick "Skip ›")
    const proceed = () => {
      try { sessionStorage.setItem("vp-name-skipped", "1"); } catch (e) {}
      np.classList.add("is-out"); content.classList.remove("is-blurred"); content.removeAttribute("aria-hidden");
      setTimeout(() => { np.hidden = true; if (np.parentNode) np.parentNode.removeChild(np); openInvitation(instant); }, reduceMotion ? 0 : 300);
    };
    $("form", np).addEventListener("submit", (e) => {
      e.preventDefault();
      const name = trimName(input.value);
      if (!name) { err.hidden = false; input.focus(); return; }
      store.set("vp-guest", name);
      guestLog("Entered name", name);
      proceed();
      autoCardPdf(name);
    });
    // Name is required for new visitors: no Skip, and Escape does not close the prompt
    np.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); input.focus(); } });
    setTimeout(() => input.focus({ preventScroll: true }), 120);
  }
  $("[data-open]").addEventListener("click", () => enterInvitation(false));
  $("[data-skip]").addEventListener("click", () => enterInvitation(true));
  document.addEventListener("keydown", (e) => { if (!opened && e.key === "Escape" && !namePromptOpen()) enterInvitation(true); });
  $("[data-open]").focus({ preventScroll: true });
  if (/[?&]preview\b/.test(location.search)) openInvitation(true); // QA / screenshot helper

  /* ---------- Scroll reveal ---------- */
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    $$(".reveal").forEach((el) => {
      const sib = Array.from(el.parentElement.children).filter((c) => c.classList.contains("reveal"));
      el.style.setProperty("--d", (Math.min(sib.indexOf(el), 5) * 0.09).toFixed(2) + "s");
      io.observe(el);
    });
  } else $$(".reveal").forEach((el) => el.classList.add("in"));

  /* ---------- Active nav + top-nav background ---------- */
  const navIds = ["home", coupleNav[0], "events", "venue", "gallery", "rsvp"];
  const navMap = { family: coupleNav[0], countdown: coupleNav[0], invite: "home", dates: "events", house: "venue", blessings: "gallery", saptapadi: "gallery" };
  if ("IntersectionObserver" in window) {
    const so = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      const id = navMap[en.target.id] || en.target.id;
      if (!navIds.includes(id)) return;
      $$("[data-nav]").forEach((a) => { const on = a.dataset.nav === id || (id === "gallery" && a.dataset.nav === "venue" && a.closest(".bottomnav")); a.classList.toggle("is-active", on); on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
    }), { rootMargin: "-45% 0px -50% 0px" });
    $$("#main > section").forEach((s) => so.observe(s));
  }

  /* ---------- Scroll-driven bits (single rAF-throttled listener) ---------- */
  const heroMandala = $(".hero__mandala");
  const topnav = $("#topnav"), waFab = $(".fab--wa"), tl = $(".tl"), tlFill = $(".tl__fill");
  let lastY = window.scrollY, ticking = false;
  function onScroll() {
    const y = window.scrollY;
    topnav.classList.toggle("is-solid", y > 40);
    if (waFab) { waFab.classList.toggle("is-compact", y > lastY && y > 300); waFab.classList.toggle("is-away", y < 160); }
    document.body.classList.toggle("at-top", y < 160);
    lastY = y;
    if (tl && tlFill) {
      const r = tl.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
      tlFill.style.transform = `scaleY(${p})`;
    }
    if (heroMandala && !reduceMotion && y < 1400) {
      heroMandala.style.transform = `translate3d(0, ${(y * 0.18).toFixed(1)}px, 0)`;
    }
    ticking = false;
  }
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------- Countdown ---------- */
  const target = new Date(C.weddingDateTime).getTime();
  const cdEls = { d: $('[data-cd="d"]'), h: $('[data-cd="h"]'), m: $('[data-cd="m"]'), s: $('[data-cd="s"]') };
  const pad = (n) => String(n).padStart(2, "0");
  let cdTimer;
  // Each number flips softly when it changes; a thin gold ring around it shows progress
  // (seconds/minutes fill every minute/hour, hours fill over the day, days fill over the final 100 days)
  function setCd(k, val, p) {
    const el = cdEls[k];
    if (el.textContent !== val) {
      el.textContent = val;
      if (!reduceMotion) { el.classList.remove("flip"); void el.offsetWidth; el.classList.add("flip"); }
    }
    el.parentElement.style.setProperty("--cdp", p.toFixed(4));
  }
  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      clearInterval(cdTimer);
      $(".cd").hidden = true; $(".cd__done").hidden = false;
      // Wedding-day surprise: within 36 hours of the muhurat, celebrate once per visit
      if (diff > -36 * 3600e3) celebrateWhenSeen();
      return;
    }
    const s = Math.floor(diff / 1000), d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    setCd("d", String(d), Math.max(0, 1 - d / 100));
    setCd("h", pad(h), 1 - h / 24);
    setCd("m", pad(m), 1 - m / 60);
    setCd("s", pad(sec), 1 - sec / 60);
  }

  /* ---------- "Tilak is tomorrow / today" notice on the day before and the day of each timed ceremony (India time) ---------- */
  function soonNotice() {
    const istDay = (ms) => new Date(ms + 5.5 * 3600e3).toISOString().slice(0, 10);
    const now = Date.now(), today = istDay(now), tomorrow = istDay(now + 86400e3);
    const ev = C.events.find((e) => e.showTime && (e.date === today || e.date === tomorrow) && evStart(e).getTime() + 4 * 3600e3 > now);
    if (!ev) return;
    const isToday = ev.date === today;
    toast(`🔔 ${isToday ? "आज" : "कल"} ${ev.nameHi} है — शाम 7 बजे, ${ev.venueHi} · ${ev.nameEn} is ${isToday ? "today" : "tomorrow"}, 7 PM at ${ev.venueEn}`, 9000);
  }

  /* ---------- Wedding-day celebration: marigold petals + gold sparkles (also previewable with ?celebrate) ---------- */
  let celebrated = false;
  function celebrate() {
    if (celebrated || reduceMotion) return;
    celebrated = true;
    const box = document.createElement("div");
    box.className = "celebrate"; box.setAttribute("aria-hidden", "true");
    const cols = ["#F59E0B", "#FBBF24", "#F97316", "#FFD166", "#E8731A", "#C8344A"];
    const n = window.innerWidth < 600 ? 46 : 80;
    for (let i = 0; i < n; i++) {
      const e = document.createElement("i");
      const spark = i % 4 === 0;
      e.className = spark ? "celebrate__spark" : "celebrate__petal";
      e.style.cssText = `left:${(Math.random() * 100).toFixed(1)}%;--c:${cols[i % cols.length]};--t:${(2.6 + Math.random() * 2.4).toFixed(2)}s;--w:${(Math.random() * 1.2).toFixed(2)}s;--x:${(Math.random() * 120 - 60).toFixed(0)}px;--r:${(Math.random() * 720 - 360).toFixed(0)}deg;--s:${(0.7 + Math.random() * 0.7).toFixed(2)}`;
      box.appendChild(e);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 7000);
  }
  function celebrateWhenSeen() {
    const sec = $("#countdown");
    if (!sec || !("IntersectionObserver" in window)) return celebrate();
    const co = new IntersectionObserver((ents) => { if (ents.some((en) => en.isIntersecting) && !$(".opening:not([hidden])")) { co.disconnect(); celebrate(); } }, { threshold: 0.35 });
    co.observe(sec);
  }
  tick(); cdTimer = setInterval(tick, 1000);
  if (/[?&]celebrate\b/.test(location.search)) setTimeout(celebrate, 900);

  /* ---------- Petals (few, slow, CSS-driven) ---------- */
  function startPetals() {
    if (reduceMotion) return;
    // Marigold (genda) petals in saffron & yellow, with an occasional rose petal
    const box = $("#petals"), colors = ["#F59E0B", "#FBBF24", "#F97316", "#C8344A", "#FFC94A", "#E8731A"];
    const n = window.innerWidth < 600 ? 8 : 12;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("span");
      p.className = "petal" + (i % 6 === 3 ? " petal--rose" : i % 3 === 0 ? " petal--flower" : "");
      p.style.cssText = `left:${(Math.random() * 100).toFixed(1)}%;--c:${colors[i % colors.length]};--dur:${(14 + Math.random() * 10).toFixed(1)}s;--delay:${(-Math.random() * 20).toFixed(1)}s;--sway:${(20 + Math.random() * 40).toFixed(0)}px;--s:${(0.7 + Math.random() * 0.6).toFixed(2)}`;
      box.appendChild(p);
    }
  }

  /* ---------- Music (off by default; plays only on tap) ---------- */
  const musicBtn = $("[data-music]");
  if (musicBtn) {
    let player;
    musicBtn.addEventListener("click", () => {
      if (!player) {
        if (C.music.src) {
          // Song file; if it can't load, fall back to the built-in tune (or hide the button if that's unavailable too)
          const a = new Audio(C.music.src); a.loop = true; a.volume = 0.6; a.preload = "auto";
          let fb = null, failed = false;
          a.addEventListener("error", () => {
            failed = true; fb = C.music.generated && window.createWeddingMusic && window.createWeddingMusic();
            if (!fb) { musicBtn.remove(); return; }
            if (musicBtn.getAttribute("aria-pressed") === "true") fb.play();
          });
          player = { play: () => (failed ? fb && fb.play() : a.play().catch(() => {})), pause: () => (failed ? fb && fb.pause() : a.pause()) };
        } else player = window.createWeddingMusic && window.createWeddingMusic();
        if (!player) { musicBtn.remove(); return; }
      }
      const on = musicBtn.getAttribute("aria-pressed") !== "true";
      if (on) player.play(); else player.pause();
      musicBtn.setAttribute("aria-pressed", String(on));
      musicBtn.setAttribute("aria-label", on ? "Music on — tap to stop" : "Play music — संगीत चलाएँ");
      $(".fab__lbl", musicBtn).innerHTML = on ? '<b lang="hi">संगीत चालू</b> · Music On' : '<b lang="hi">संगीत चलाएँ</b> · Play Music';
    });
  }

  /* ---------- Lightbox with swipe ---------- */
  const lb = $("#lightbox");
  let lbIndex = 0, lastFocus = null;
  lb.innerHTML = `
    <button class="lb__close" type="button" aria-label="Close">${A.icon("close")}</button>
    <button class="lb__nav lb__prev" type="button" aria-label="Previous photo">${A.icon("left")}</button>
    <figure class="lb__fig"><div class="lb__media"></div><figcaption class="lb__cap"></figcaption></figure>
    <button class="lb__nav lb__next" type="button" aria-label="Next photo">${A.icon("right")}</button>`;
  function lbShow(i) {
    const n = C.gallery.length; lbIndex = (i + n) % n; const g = C.gallery[lbIndex];
    $(".lb__media", lb).innerHTML = g.src ? (isVideo(g.src) ? `<video src="${esc(g.src)}"${g.poster ? ` poster="${esc(g.poster)}"` : ""} controls autoplay playsinline aria-label="${esc(g.caption)}"></video>` : `<img src="${esc(g.src)}" alt="${esc(g.caption)}">`)
      : `<span class="gal__ph gal__ph--lg">${galArt(g)}<span class="gal__ph-hi">${g.captionHi}</span><span class="gal__ph-en">${g.caption}</span><span class="gal__ph-soon">Photo coming soon</span></span>`;
    $(".lb__cap", lb).textContent = `${g.captionHi} · ${g.caption}  —  ${lbIndex + 1} / ${n}`;
  }
  function lbOpen(i) { lastFocus = document.activeElement; lbShow(i); lb.hidden = false; document.body.classList.add("is-locked"); $(".lb__close", lb).focus(); }
  function lbClose() { $(".lb__media", lb).innerHTML = ""; lb.hidden = true; document.body.classList.remove("is-locked"); if (lastFocus) lastFocus.focus(); }
  $$("[data-gal]").forEach((b) => b.addEventListener("click", () => lbOpen(+b.dataset.gal)));
  $(".lb__close", lb).addEventListener("click", lbClose);
  $(".lb__prev", lb).addEventListener("click", () => lbShow(lbIndex - 1));
  $(".lb__next", lb).addEventListener("click", () => lbShow(lbIndex + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) lbClose(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") lbClose();
    else if (e.key === "ArrowLeft") lbShow(lbIndex - 1);
    else if (e.key === "ArrowRight") lbShow(lbIndex + 1);
    else if (e.key === "Tab") { const f = $$("button", lb); const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
  });
  let tx = 0, ty = 0;
  lb.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) lbShow(lbIndex + (dx < 0 ? 1 : -1));
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) lbClose();
  }, { passive: true });

  /* ---------- Personalised invitation card (guest name drawn onto the card) ---------- */
  const pc = $("#pcard");
  if (pc && C.card && C.card.base) {
    pc.innerHTML = `
      <div class="pc__sheet" role="document">
        <button class="pc__x" type="button" aria-label="Close">${A.icon("close")}</button>
        ${A.divider("pc__orn")}
        <h2 class="pc__h" id="pc-h"><span class="hi">आपके नाम का निमंत्रण पत्र</span><span class="en">Your Personal Invitation Card</span></h2>
        <form class="pc__form" novalidate>
          <label for="pc-name"><span class="hi">आपका नाम</span> · Your name</label>
          <input id="pc-name" type="text" maxlength="80" autocomplete="name" enterkeyhint="done" placeholder="अपना शुभ नाम लिखें · Your name">
          <p class="pc__hint">हिंदी या English — किसी में भी लिखें। कार्ड पर “आदरणीय” के नीचे आपका नाम छपेगा।</p>
          <p class="pc__err" role="alert" hidden>कृपया अपना नाम लिखें · Please enter your name</p>
          <button class="btn btn--maroon btn--wide gloss" type="submit">${A.icon("rsvp")}<span><span class="hi">कार्ड बनाएं</span> · Create my card</span></button>
        </form>
        <div class="pc__result" hidden>
          <div class="pc__preview"><img alt=""></div>
          <div class="pc__actions">
            <a class="btn btn--maroon gloss" data-pc-dl href="#">${A.icon("download")}<span>Download</span></a>
            <button class="btn btn--green gloss" type="button" data-pc-share>${A.whatsapp()}<span>Share</span></button>
            <button class="btn btn--ghost" type="button" data-pc-link>${A.icon("rsvp")}<span>Copy personal link</span></button>
            <button class="btn btn--ghost" type="button" data-pc-edit><span>नाम बदलें · Change name</span></button>
          </div>
          <p class="pc__status" role="status" aria-live="polite"></p>
        </div>
      </div>`;
    const form = $(".pc__form", pc), input = $("#pc-name", pc), result = $(".pc__result", pc), status = $(".pc__status", pc), err = $(".pc__err", pc);
    let meta, baseImg, blob, url, current = "", pcLastFocus = null;
    const loadBase = () => Promise.all([
      meta ? meta : fetch(C.card.meta).then((r) => r.json()).then((m) => (meta = m)),
      baseImg ? baseImg : new Promise((res, rej) => { const i = new Image(); i.onload = () => res((baseImg = i)); i.onerror = rej; i.src = C.card.base; })
    ]);
    async function render(name) {
      await loadBase();
      const sl = meta.slot, maxW = sl.w * 0.92, hi = /[ऀ-ॿ]/.test(name);
      // Font choices in order of preference. `min` = smallest acceptable size (fraction of slot height) for one line.
      const FONTS = hi
        ? [{ f: '"Noto Serif Devanagari", serif', w: "700 ", base: 0.56, min: 0.4, dy: 0.06 }]
        : [{ f: '"Great Vibes", cursive', w: "", base: 0.7, min: 0.56, dy: -0.02 },
           { f: '"Cormorant Garamond", Georgia, serif', w: "italic 700 ", base: 0.56, min: 0.4, dy: 0.04 }];
      await Promise.all(FONTS.map((o) => document.fonts.load(`${o.w}40px ${o.f}`, name).catch(() => {})));
      const cv = document.createElement("canvas"); cv.width = meta.width; cv.height = meta.height;
      const x = cv.getContext("2d");
      x.drawImage(baseImg, 0, 0, cv.width, cv.height);
      const fit = (o, text, start) => { let s = Math.round(start); do { x.font = `${o.w}${s}px ${o.f}`; if (x.measureText(text).width <= maxW) return s; s -= 1; } while (s > 10); return s; };
      // 1) single line in the first font that stays readable
      let lines = null, font = FONTS[FONTS.length - 1], size = 0;
      for (const o of FONTS) { const s = fit(o, name, sl.h * o.base); if (s >= sl.h * o.min) { lines = [name]; font = o; size = s; break; } }
      // 2) otherwise two balanced lines (split at the space nearest the middle)
      if (!lines) {
        const words = name.split(" ");
        let best = [name, ""], diff = Infinity;
        for (let i = 1; i < words.length; i++) { const a = words.slice(0, i).join(" "), b = words.slice(i).join(" "); const d = Math.abs(a.length - b.length); if (d < diff) { diff = d; best = [a, b]; } }
        lines = best[1] ? best : [name];
        font = FONTS[FONTS.length - 1];
        size = Math.min(...lines.map((l) => fit(font, l, sl.h * 0.37)));
      }
      x.font = `${font.w}${size}px ${font.f}`;
      x.textAlign = "center"; x.textBaseline = "middle";
      x.shadowColor = "rgba(201,162,74,.55)"; x.shadowBlur = 3; x.shadowOffsetY = 1;
      x.fillStyle = meta.color || "#5B0F18";
      const two = lines.length > 1;
      const cx = sl.x + sl.w / 2, cy = sl.y + sl.h / 2 + sl.h * (two ? -0.04 : font.dy), lh = size * 1.1;
      lines.forEach((l, i) => x.fillText(l, cx, cy + (i - (lines.length - 1) / 2) * lh));
      return new Promise((r) => cv.toBlob(r, "image/jpeg", 0.92));
    }
    const fileName = () => safeFile(current) + ".jpg";
    cardMaker = { render, size: () => ({ width: meta.width, height: meta.height }) };
    const personalLink = () => location.origin + location.pathname + "?to=" + encodeURIComponent(current);
    function openPc() {
      pcLastFocus = document.activeElement;
      input.value = input.value || store.get("vp-guest");
      pc.hidden = false; document.body.classList.add("is-locked");
      requestAnimationFrame(() => requestAnimationFrame(() => pc.classList.add("is-in")));
      setTimeout(() => input.focus({ preventScroll: true }), 250);
      loadBase().catch(() => {});
    }
    function closePc() {
      pc.classList.remove("is-in"); document.body.classList.remove("is-locked");
      setTimeout(() => { pc.hidden = true; }, reduceMotion ? 0 : 300);
      if (pcLastFocus) pcLastFocus.focus({ preventScroll: true });
    }
    $$("[data-pc-open]").forEach((b) => b.addEventListener("click", openPc));

    // Visitor counter — counts each browser once; never counts local test runs
    const VC = C.visitorCounter, vcEl = $(".footer__visits");
    // Guest log: one row per visit (reloading the same tab is not a new visit), with the name this browser last used
    let newVisit = true;
    try { newVisit = !sessionStorage.getItem("vp-session"); sessionStorage.setItem("vp-session", "1"); } catch (e) {}
    if (!isLocal && newVisit) {
      store.set("vp-visits", String((+store.get("vp-visits") || 0) + 1));
      guestLog(linkGuest ? "Opened personal link" : "Opened link", linkGuest || store.get("vp-guest"));
    }
    if (VC && VC.namespace && vcEl && window.fetch) {
      const counted = store.get("vp-visit-counted") === "1";
      // Count up from 0 the first time the number scrolls into view
      const countUp = (b, to) => {
        if (reduceMotion || !("IntersectionObserver" in window) || to < 2) { b.textContent = to.toLocaleString("en-IN"); return; }
        b.textContent = "0";
        const vo = new IntersectionObserver((ents) => {
          if (!ents.some((en) => en.isIntersecting)) return;
          vo.disconnect();
          const t0 = performance.now(), dur = Math.min(1800, 700 + to * 25);
          const step = (t) => {
            const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
            b.textContent = Math.round(to * e).toLocaleString("en-IN");
            if (k < 1) requestAnimationFrame(step); else vcEl.classList.add("is-done");
          };
          requestAnimationFrame(step);
        }, { threshold: 0.6 });
        vo.observe(vcEl);
      };
      const op = isLocal || counted ? "get" : "hit";
      fetch(`${VC.api}/${op}/${encodeURIComponent(VC.namespace)}/${encodeURIComponent(VC.key)}`, { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        .then((d) => {
          if (op === "hit") store.set("vp-visit-counted", "1");
          if (typeof d.value !== "number" || d.value < 1) return;
          vcEl.hidden = false;
          countUp($("b", vcEl), d.value);
        })
        .catch(() => {}); // counter is optional — stay hidden if the service is unreachable
    }
    // Share the video file itself where the phone supports it, otherwise download it
    const sv = $("[data-share-video]");
    if (sv) sv.addEventListener("click", async () => {
      const st = $(".vinvite__status"), M = C.media;
      const saveFile = () => { const a = document.createElement("a"); a.href = M.video; a.download = M.videoFile; document.body.appendChild(a); a.click(); a.parentNode.removeChild(a); };
      try {
        st.textContent = "वीडियो तैयार हो रहा है… · Preparing video…";
        const blob = await (await fetch(M.video)).blob();
        const file = new File([blob], M.videoFile, { type: "video/mp4" });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], text: `शुभ विवाह · ${C.groom.name} & ${C.bride.name} · ${evById("wedding").dateEn}` });
          st.textContent = "";
        } else { saveFile(); st.textContent = "वीडियो डाउनलोड हो गया — WhatsApp में भेजें · Video downloaded — attach it in WhatsApp"; }
      } catch (e) { if (e && e.name === "AbortError") { st.textContent = ""; return; } saveFile(); st.textContent = "वीडियो डाउनलोड हो गया · Video downloaded"; }
    });
    $(".pc__x", pc).addEventListener("click", closePc);
    pc.addEventListener("click", (e) => { if (e.target === pc) closePc(); });
    document.addEventListener("keydown", (e) => { if (!pc.hidden && e.key === "Escape") closePc(); });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = trimName(input.value);
      if (!name) { err.hidden = false; input.focus(); return; }
      err.hidden = true; current = name; store.set("vp-guest", name);
      const btn = $("button[type=submit]", form); btn.disabled = true; btn.classList.add("is-busy");
      try {
        blob = await render(name);
        if (url) URL.revokeObjectURL(url);
        url = URL.createObjectURL(blob);
        const img = $(".pc__preview img", pc); img.src = url; img.alt = `Invitation card personalised for ${name}`;
        const dl = $("[data-pc-dl]", pc); dl.href = url; dl.download = fileName();
        form.hidden = true; result.hidden = false; status.textContent = "आपका कार्ड तैयार है ✨ · Your card is ready";
        countHit(C.visitorCounter && C.visitorCounter.cardsKey, "vp-card-counted");
        guestLog("Created card", name);
      } catch (ex) {
        status.textContent = "कार्ड नहीं बन सका, कृपया दोबारा कोशिश करें · Could not create the card, please try again.";
        result.hidden = false;
      } finally { btn.disabled = false; btn.classList.remove("is-busy"); }
    });
    $("[data-pc-dl]", pc).addEventListener("click", () => guestLog("Downloaded card", current));
    $("[data-pc-edit]", pc).addEventListener("click", () => { result.hidden = true; form.hidden = false; status.textContent = ""; input.select(); });
    $("[data-pc-share]", pc).addEventListener("click", async () => {
      const file = blob && new File([blob], fileName(), { type: "image/jpeg" });
      guestLog("Shared card", current);
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: "Wedding Invitation — Vikash & Payal", text: C.whatsappMessage }); } catch (e) {}
      } else window.open(shareUrl(), "_blank", "noopener");
    });
    $("[data-pc-link]", pc).addEventListener("click", async () => {
      const link = personalLink();
      guestLog("Copied personal link", current);
      try { await navigator.clipboard.writeText(link); status.textContent = "लिंक कॉपी हो गया · Personal link copied"; }
      catch (e) { status.textContent = link; }
    });
  }
})();
