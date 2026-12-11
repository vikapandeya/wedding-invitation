/* Inline SVG artwork — no image requests, crisp at any size.
   Gold gradients (#g-gold, #g-gold-h, #g-glow) are defined once in index.html. */
(function () {
  const G = "url(#g-gold)";

  /* ---------- Ganesha emblem ---------- */
  const ganesha = (cls = "") => `
<svg class="ganesha ${cls}" viewBox="0 0 200 200" role="img" aria-label="Lord Ganesha">
  <g fill="none" stroke="${G}" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="100" cy="100" r="94" stroke-width="1.2" opacity=".55"/>
    <circle cx="100" cy="100" r="88" stroke-width=".8" stroke-dasharray="2 5" opacity=".7"/>
    ${Array.from({ length: 24 }, (_, i) => `<path transform="rotate(${i * 15} 100 100)" d="M100 6 Q97 12 100 18 Q103 12 100 6Z" stroke-width=".9" opacity=".55"/>`).join("")}
    <!-- crown -->
    <path d="M77 66 Q79 44 100 18 Q121 44 123 66 Z" fill="${G}" fill-opacity=".18" stroke-width="2.2"/>
    <path d="M84 56 Q100 46 116 56 M88 44 Q100 38 112 44" stroke-width="1.4"/>
    <circle cx="100" cy="30" r="3" fill="${G}" stroke="none"/>
    <path d="M74 66 H126" stroke-width="3"/>
    ${[80, 88, 96, 104, 112, 120].map(x => `<circle cx="${x}" cy="66" r="1.6" fill="#FFF8E8" stroke="none"/>`).join("")}
    <!-- ears -->
    <path d="M78 72 C58 56 32 64 34 88 C36 110 56 120 80 101" fill="${G}" fill-opacity=".14" stroke-width="2.2"/>
    <path d="M122 72 C142 56 168 64 166 88 C164 110 144 120 120 101" fill="${G}" fill-opacity=".14" stroke-width="2.2"/>
    <path d="M73 79 C60 72 47 78 49 90 C51 101 61 106 75 97" stroke-width="1.2" opacity=".8"/>
    <path d="M127 79 C140 72 153 78 151 90 C149 101 139 106 125 97" stroke-width="1.2" opacity=".8"/>
    <!-- face -->
    <path d="M77 69 C75 88 82 102 92 108 M123 69 C125 88 118 102 108 108" stroke-width="2.2"/>
    <path d="M89 75 Q100 70 111 75 M90 79 Q100 74 110 79" stroke-width="1.2"/>
    <path d="M100 71 L97.5 79 Q100 83 102.5 79 Z" fill="#B3243A" stroke="none"/>
    <path d="M85 88 Q89.5 84 94 88 M106 88 Q110.5 84 115 88" stroke-width="2"/>
    <circle cx="89.5" cy="88.5" r="1.4" fill="${G}" stroke="none"/><circle cx="110.5" cy="88.5" r="1.4" fill="${G}" stroke="none"/>
    <!-- tusks -->
    <path d="M110 110 Q120 115 119 125" stroke-width="2.4"/>
    <path d="M90 110 Q85 113 86 117" stroke-width="2.4"/>
    <!-- trunk -->
    <path d="M92 107 C89 128 96 147 115 153 C128 157 136 146 127 138 C123 134 118 137 119 141 C110 137 106 125 108 107"
          fill="${G}" fill-opacity=".2" stroke-width="2.2"/>
    <path d="M92 116 Q100 119 108 116 M93 125 Q100 128 107 124 M96 134 Q102 136 108 132" stroke-width="1.1" opacity=".85"/>
    <!-- modak & lotus base -->
    <path d="M58 176 Q100 150 142 176" stroke-width="1.6"/>
    <path d="M66 178 Q80 160 92 176 M108 176 Q120 160 134 178 M88 178 Q100 154 112 178" stroke-width="1.6" fill="${G}" fill-opacity=".12"/>
    <path d="M70 182 H130" stroke-width="1.4"/>
  </g>
</svg>`;

  /* ---------- Generated ornaments ---------- */
  const mandala = (cls = "") => {
    let s = "";
    for (let i = 0; i < 16; i++) s += `<path transform="rotate(${i * 22.5} 100 100)" d="M100 100 C92 80 92 52 100 32 C108 52 108 80 100 100Z"/>`;
    for (let i = 0; i < 32; i++) s += `<path transform="rotate(${i * 11.25} 100 100)" d="M100 24 C95 18 95 11 100 5 C105 11 105 18 100 24Z"/>`;
    for (let i = 0; i < 48; i++) s += `<circle transform="rotate(${i * 7.5} 100 100)" cx="100" cy="28" r="1"/>`;
    return `<svg class="mandala ${cls}" viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="${G}" stroke-width=".7">
      <circle cx="100" cy="100" r="96"/><circle cx="100" cy="100" r="30"/><circle cx="100" cy="100" r="18"/><circle cx="100" cy="100" r="70" stroke-dasharray="1 3"/>${s}</g></svg>`;
  };

  const laurel = (cls = "") => {
    const cx = 100, cy = 100, r = 78;
    const leaf = (deg, side) => {
      const t = deg * Math.PI / 180, x = cx + r * Math.cos(t), y = cy + r * Math.sin(t);
      const rot = deg + 90 + (side * 28);
      return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="8.5" ry="3.2" transform="rotate(${rot.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    };
    let s = "";
    for (let d = 125; d <= 245; d += 12) { s += leaf(d, -1) + leaf(d + 6, 1); }
    for (let d = 55; d >= -65; d -= 12) { s += leaf(d, 1) + leaf(d - 6, -1); }
    return `<svg class="laurel ${cls}" viewBox="0 0 200 200" aria-hidden="true">
      <g fill="${G}" fill-opacity=".85">${s}</g>
      <g fill="none" stroke="${G}" stroke-width="1.2"><path d="M60 168 A78 78 0 0 1 40 50"/><path d="M140 168 A78 78 0 0 0 160 50"/>
      <path d="M88 178 Q100 168 112 178 M100 172 V186"/></g></svg>`;
  };

  const divider = (cls = "") => `
<svg class="divider ${cls}" viewBox="0 0 320 28" aria-hidden="true"><g fill="none" stroke="${G}" stroke-width="1.2" stroke-linecap="round">
  <path d="M8 14 H120 M200 14 H312"/><path d="M120 14 Q132 4 144 14 Q132 24 120 14Z M200 14 Q188 4 176 14 Q188 24 200 14Z"/>
  <path d="M160 2 L172 14 L160 26 L148 14 Z" fill="${G}" fill-opacity=".25"/><circle cx="160" cy="14" r="3" fill="${G}"/>
  <circle cx="4" cy="14" r="2" fill="${G}"/><circle cx="316" cy="14" r="2" fill="${G}"/></g></svg>`;

  const corner = (pos) => `
<svg class="corner corner--${pos}" viewBox="0 0 60 60" aria-hidden="true"><g fill="none" stroke="${G}" stroke-width="1.3" stroke-linecap="round">
  <path d="M3 57 V22 Q3 3 22 3 H57"/><path d="M9 57 V26 Q9 9 26 9 H57" opacity=".6"/>
  <path d="M16 16 Q24 10 30 16 Q24 22 16 16Z" fill="${G}" fill-opacity=".35"/><circle cx="16" cy="16" r="2.2" fill="${G}"/>
  <path d="M3 40 Q12 36 9 28 M40 3 Q36 12 28 9"/></g></svg>`;
  const corners = () => ["tl", "tr", "bl", "br"].map(corner).join("");

  const lotus = (cls = "") => `
<svg class="lotus ${cls}" viewBox="0 0 120 70" aria-hidden="true"><g fill="${G}" fill-opacity=".18" stroke="${G}" stroke-width="1.3" stroke-linejoin="round">
  <path d="M60 8 C48 24 48 44 60 60 C72 44 72 24 60 8Z"/>
  <path d="M60 60 C44 52 34 36 34 22 C46 28 56 42 60 60Z"/><path d="M60 60 C76 52 86 36 86 22 C74 28 64 42 60 60Z"/>
  <path d="M60 60 C40 60 22 50 12 38 C30 38 48 46 60 60Z"/><path d="M60 60 C80 60 98 50 108 38 C90 38 72 46 60 60Z"/>
  <path d="M20 64 H100" fill="none"/></g></svg>`;

  const diya = (cls = "") => `
<svg class="diya ${cls}" viewBox="0 0 60 60" aria-hidden="true">
  <ellipse class="diya__glow" cx="30" cy="26" rx="16" ry="18" fill="url(#g-glow)"/>
  <path class="diya__flame" d="M30 12 C25 20 26 27 30 30 C34 27 35 20 30 12Z" fill="#F7C35A"/>
  <path d="M30 18 C28 23 28.5 26 30 28 C31.5 26 32 23 30 18Z" fill="#FFF3C4"/>
  <path d="M8 34 H52 C50 46 41 52 30 52 C19 52 10 46 8 34Z" fill="${G}"/>
  <path d="M12 38 H48" stroke="#5B0F18" stroke-width="1" opacity=".5"/></svg>`;

  const kalash = (cls = "") => `
<svg class="kalash ${cls}" viewBox="0 0 80 100" aria-hidden="true"><g stroke="${G}" stroke-width="1.4" stroke-linejoin="round">
  <path d="M40 4 C34 10 34 18 40 22 C46 18 46 10 40 4Z" fill="#B56A2A"/>
  <path d="M40 24 L22 18 Q28 28 36 28Z M40 24 L58 18 Q52 28 44 28Z M40 24 L14 26 Q24 34 34 30Z M40 24 L66 26 Q56 34 46 30Z" fill="#4F633F"/>
  <path d="M28 30 H52 L50 38 H30Z" fill="${G}"/>
  <path d="M30 38 C10 46 10 78 26 90 H54 C70 78 70 46 50 38Z" fill="${G}" fill-opacity=".9"/>
  <path d="M18 60 H62" stroke="#5B0F18" stroke-width="1.2"/><path d="M36 58 L40 52 L44 58 L40 66Z" fill="#B3243A" stroke="none"/>
  <path d="M24 90 H56 L58 96 H22Z" fill="${G}"/></g></svg>`;

  /* ---------- Ceremony icons (line, currentColor) ---------- */
  const ev = {
    tilak: `<ellipse cx="24" cy="32" rx="19" ry="6"/><ellipse cx="24" cy="31" rx="14" ry="3.6" opacity=".6"/>
      <path d="M17 27 Q24 32 31 27 Z"/><path d="M24 15 C21.5 19 22 23 24 25 C26 23 26.5 19 24 15Z" fill="currentColor"/>
      <circle cx="12" cy="30" r="2.6"/><circle cx="36" cy="30" r="2.6"/><circle cx="12" cy="30" r=".8" fill="currentColor"/><circle cx="36" cy="30" r=".8" fill="currentColor"/>`,
    haldi: `<path d="M7 24 H41 Q39 38 24 38 Q9 38 7 24Z"/><path d="M12 24 Q18 15 24 18 Q30 13 36 24"/><path d="M17 42 H31"/>
      <path d="M38 8 Q32 12 30 20" /><path d="M38 8 Q44 10 42 16 Q38 18 36 14"/>`,
    mehendi: `<path d="M16 42 C13 35 12 29 12 25 V19 a2 2 0 0 1 4 0 V25 V12 a2 2 0 0 1 4 0 V24 V10 a2 2 0 0 1 4 0 V24 V12 a2 2 0 0 1 4 0 V26 l3.4 -4.4 a2 2 0 0 1 3.3 2.2 L32 33 C30 37 28 40 28 42 Z"/>
      <circle cx="22" cy="31" r="3.2"/><circle cx="22" cy="31" r=".9" fill="currentColor"/><path d="M22 24.5 v2 M22 35.5 v2 M15.5 31 h2 M26.5 31 h2" />`,
    sangeet: `<path d="M10 24 m-4 0 a4 10 0 1 0 8 0 a4 10 0 1 0 -8 0"/><path d="M38 24 m-4 0 a4 10 0 1 0 8 0 a4 10 0 1 0 -8 0"/>
      <path d="M10 14 H38 M10 34 H38"/><path d="M12 15 L18 33 L24 15 L30 33 L36 15"/><path d="M8 13 Q24 0 40 13" opacity=".7"/>`,
    wedding: `<path d="M8 16 Q24 3 40 16"/><path d="M6 16 H42"/><path d="M11 16 V40 M37 16 V40"/><path d="M5 40 H43"/>
      <path d="M16 39 H32 L30 35 H18Z"/><path d="M24 34 C19 31 20 26 24 22 C24 25 26 26 27 24 C30 28 29 32 24 34Z" fill="currentColor"/>
      <path d="M14 16 Q16 21 18 16 M22 16 Q24 21 26 16 M30 16 Q32 21 34 16" opacity=".7"/>`
  };
  const eventIcon = (k) => `<svg class="ev-icon" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ev[k]}</svg>`;

  /* ---------- UI icons (24px line) ---------- */
  const ui = {
    home: `<path d="M3 11 L12 4 L21 11"/><path d="M5 10 V20 H19 V10"/><path d="M10 20 V14 Q12 12 14 14 V20"/>`,
    couple: `<path d="M12 20 C5 15 3 11 3 8 a4 4 0 0 1 9 -1 a4 4 0 0 1 9 1 c0 3 -2 7 -9 12Z"/>`,
    events: `<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10 H20.5 M8 3 V7 M16 3 V7"/><circle cx="12" cy="15" r="1.4" fill="currentColor"/>`,
    venue: `<path d="M12 21 C7 15.5 5 12 5 9 a7 7 0 0 1 14 0 c0 3 -2 6.5 -7 12Z"/><circle cx="12" cy="9" r="2.5"/>`,
    rsvp: `<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3.5 7 L12 13.5 L20.5 7"/>`,
    card: `<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M8.5 15.5 H15.5 M9.5 18 H14.5"/><path d="M12 6.2 L12.9 8.6 L15.3 9.5 L12.9 10.4 L12 12.8 L11.1 10.4 L8.7 9.5 L11.1 8.6Z" fill="currentColor"/>`,
    gallery: `<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.8"/><path d="M3 17 L9 12 L14 16 L17 13 L21 17"/>`,
    phone: `<path d="M5 3.5 H9 L10.5 8 L8.2 9.6 C9.3 12 11.9 14.7 14.4 15.8 L16 13.5 L20.5 15 V19 C20.5 20 19.6 20.6 18.6 20.5 C10.8 19.7 4.3 13.2 3.5 5.4 C3.4 4.4 4 3.5 5 3.5Z"/>`,
    calendar: `<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10 H20.5 M8 3 V7 M16 3 V7 M12 13 V17 M10 15 H14"/>`,
    download: `<path d="M12 4 V15 M7 10.5 L12 15.5 L17 10.5 M5 20 H19"/>`,
    bell: `<path d="M6 16.5 V11 a6 6 0 0 1 12 0 V16.5 L19.5 18 H4.5 Z"/><path d="M10 20.5 a2 2 0 0 0 4 0"/><path d="M12 3.2 V5"/>`,
    music: `<path d="M9 18 V6 L20 4 V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>`,
    musicOff: `<path d="M9 18 V6 L20 4 V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/><path d="M3 3 L21 21"/>`,
    close: `<path d="M6 6 L18 18 M18 6 L6 18"/>`,
    left: `<path d="M15 5 L8 12 L15 19"/>`,
    right: `<path d="M9 5 L16 12 L9 19"/>`,
    clock: `<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5 V12 L15 14"/>`,
    pin: `<path d="M12 21 C7 15.5 5 12 5 9 a7 7 0 0 1 14 0 c0 3 -2 6.5 -7 12Z"/><circle cx="12" cy="9" r="2.5"/>`
  };
  const icon = (k, cls = "") => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ui[k]}</svg>`;

  const whatsapp = (cls = "") => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2.2A9.7 9.7 0 0 0 3.6 16.8L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.2Z"/></svg>`;

  /* ---------- Venue line illustrations ---------- */
  const venueArt = {
    tilak: `<svg class="venue-art" viewBox="0 0 120 80" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">
      <path d="M14 36 L60 10 L106 36"/><path d="M22 34 V72 H98 V34"/><path d="M50 72 V52 Q60 42 70 52 V72"/>
      <path d="M30 44 h12 v10 h-12z M78 44 h12 v10 h-12z"/><path d="M44 34 Q60 44 76 34" stroke-dasharray="1 3.2" stroke-width="2.6"/>
      <path d="M6 72 H114"/><path d="M57 63 q3 -5 6 0z" fill="currentColor"/></g></svg>`,
    wedding: `<svg class="venue-art" viewBox="0 0 120 80" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">
      <path d="M18 30 H102 V72 H18Z"/><path d="M14 30 H106"/><path d="M24 30 Q30 18 36 30 M54 30 Q60 12 66 30 M84 30 Q90 18 96 30"/>
      <path d="M60 12 V6 M60 6 L66 8 L60 10"/><path d="M50 72 V54 Q60 42 70 54 V72"/>
      <path d="M28 42 Q33 36 38 42 V52 H28Z M82 42 Q87 36 92 42 V52 H82Z"/>
      <path d="M22 34 Q60 52 98 34" stroke-dasharray="1 3.4" stroke-width="2.8"/><path d="M6 72 H114"/>
      <path d="M40 72 q2.5 -5 5 0z M75 72 q2.5 -5 5 0z" fill="currentColor"/></g></svg>`
  };

  /* ---------- Helpers for garlands ---------- */
  const garland = (x1, y1, cx, cy, x2, y2, n, r, colors) => {
    let s = "";
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
      const x = a * x1 + b * cx + c * x2, y = a * y1 + b * cy + c * y2;
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${colors[i % colors.length]}"/>`;
    }
    return s;
  };
  const strand = (x, y1, y2, r, colors) => {
    let s = ""; let i = 0;
    for (let y = y1; y <= y2; y += r * 1.8) s += `<circle cx="${x}" cy="${y.toFixed(1)}" r="${r}" fill="${colors[i++ % colors.length]}"/>`;
    return s;
  };
  const MARIGOLD = ["#E0962F", "#C9762A", "#E7A93C"];

  /* ---------- Hero mandap illustration ---------- */
  const mandap = () => {
    let fringe = ""; for (let x = 44; x < 276; x += 14.5) fringe += `Q${x + 7.25} 96 ${x + 14.5} 86 `;
    let strands = ""; [76, 98, 222, 244].forEach(x => strands += strand(x, 92, 128, 2.6, MARIGOLD));
    return `<svg class="mandap" viewBox="0 0 320 260" role="img" aria-label="Decorated wedding mandap with sacred fire">
  <circle cx="160" cy="176" r="70" fill="url(#g-glow)" class="glow-pulse"/>
  <g stroke="url(#g-gold)" stroke-width="1.4" stroke-linejoin="round">
    <path d="M40 86 Q160 -14 280 86 Z" fill="#741522"/>
    <path d="M60 78 Q160 6 260 78" fill="none" opacity=".6"/>
    <path d="M44 86 ${fringe}" fill="#5B0F18"/>
    <path d="M38 86 H282" stroke-width="3"/>
    <rect x="58" y="88" width="14" height="138" fill="#5B0F18"/><rect x="248" y="88" width="14" height="138" fill="#5B0F18"/>
    <rect x="54" y="88" width="22" height="8" fill="url(#g-gold)"/><rect x="244" y="88" width="22" height="8" fill="url(#g-gold)"/>
    <rect x="52" y="218" width="26" height="8" fill="url(#g-gold)"/><rect x="242" y="218" width="26" height="8" fill="url(#g-gold)"/>
    <path d="M65 104 V210 M255 104 V210" stroke-dasharray="2 6" opacity=".8"/>
    <rect x="30" y="226" width="260" height="10" fill="#741522"/><rect x="20" y="236" width="280" height="10" fill="#5B0F18"/>
    <path d="M132 224 H188 L180 206 H140Z" fill="url(#g-gold)"/>
    <path d="M140 206 H180" stroke="#5B0F18"/>
  </g>
  <path d="M72 98 Q160 140 248 98" fill="none" stroke="#4F633F" stroke-width="1"/>
  ${garland(72, 98, 160, 140, 248, 98, 34, 3.4, MARIGOLD)}
  ${garland(72, 98, 160, 122, 248, 98, 30, 2.4, ["#A8323E", "#FFF8E8"])}
  ${strands}
  <g class="fire">
    <path class="flame f1" d="M160 206 C142 196 144 178 156 164 C156 174 162 176 164 170 C176 182 178 198 160 206Z" fill="#E0962F"/>
    <path class="flame f2" d="M160 206 C150 200 151 188 159 180 C159 186 163 188 165 184 C171 192 170 202 160 206Z" fill="#F7C35A"/>
    <path class="flame f3" d="M160 206 C155 203 156 196 160 191 C164 196 165 203 160 206Z" fill="#FFF3C4"/>
  </g>
  <g transform="translate(14 170) scale(.6)">${kalashInner()}</g>
  <g transform="translate(258 170) scale(.6)">${kalashInner()}</g>
  <g transform="translate(150 18) scale(.25)">${kalashInner()}</g>
  ${[96, 120, 200, 224].map(x => diyaSmall(x, 222)).join("")}
</svg>`;
  };
  function kalashInner() { return kalash().replace(/<svg[^>]*>/, "").replace("</svg>", ""); }
  function diyaSmall(x, y) {
    return `<g transform="translate(${x - 9} ${y - 18}) scale(.3)"><ellipse class="diya__glow" cx="30" cy="26" rx="16" ry="18" fill="url(#g-glow)"/>
      <path class="diya__flame" d="M30 12 C25 20 26 27 30 30 C34 27 35 20 30 12Z" fill="#F7C35A"/>
      <path d="M8 34 H52 C50 46 41 52 30 52 C19 52 10 46 8 34Z" fill="url(#g-gold)"/></g>`;
  }

  /* ---------- Decorated wedding haveli at night ---------- */
  const house = () => {
    let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const W = 400, GY = 262, X0 = 80, X1 = 320, CX = 200;
    const f = (n) => n.toFixed(1);

    /* sky: stars, moon, soft fireworks */
    let stars = "";
    for (let i = 0; i < 70; i++) {
      const x = rnd() * W, y = rnd() * 130, r = 0.3 + rnd() * 0.9;
      stars += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#FFF3D6" opacity="${f(0.35 + rnd() * 0.6)}"${i % 5 === 0 ? ` class="twinkle" style="animation-delay:${f(rnd() * 3)}s"` : ""}/>`;
    }
    const burst = (bx, by, r, col, d) => {
      let s = `<g class="burst" style="animation-delay:${d}s;transform-origin:${bx}px ${by}px">`;
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2, x1 = bx + Math.cos(a) * r * 0.35, y1 = by + Math.sin(a) * r * 0.35, x2 = bx + Math.cos(a) * r, y2 = by + Math.sin(a) * r;
        s += `<path d="M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}" stroke="${col}" stroke-width=".7" stroke-linecap="round" opacity=".75"/><circle cx="${f(x2)}" cy="${f(y2)}" r=".9" fill="${col}"/>`;
      }
      return s + "</g>";
    };

    /* trees wrapped in lights */
    const tree = (tx, flip) => {
      let s = `<path d="M${tx} ${GY} L${tx + 3 * flip} 196" stroke="#1a0b09" stroke-width="5"/>`;
      const blobs = [[0, 0, 26], [-16 * flip, 12, 18], [16 * flip, 10, 20], [-6 * flip, -18, 18], [12 * flip, -12, 16], [-20 * flip, -6, 14]];
      blobs.forEach(([dx, dy, r]) => { s += `<circle cx="${tx + dx}" cy="${180 + dy}" r="${r}" fill="#1d0e0c"/>`; });
      for (let i = 0; i < 46; i++) {
        const [dx, dy, r] = blobs[i % blobs.length], a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * r * 0.9;
        s += `<circle cx="${f(tx + dx + Math.cos(a) * rr)}" cy="${f(180 + dy + Math.sin(a) * rr)}" r="1.1" fill="${i % 3 ? "#FFD98A" : "#FFF1C9"}"/>`;
      }
      return s;
    };

    /* architecture helpers */
    const archWin = (cx, top, w, h) => {
      const x = cx - w / 2, sh = w * 0.5;
      return `<ellipse cx="${cx}" cy="${top + h * 0.55}" rx="${w * 0.95}" ry="${h * 0.7}" fill="url(#hs-winglow)"/>
        <path d="M${x} ${top + h} V${top + sh} Q${x} ${top} ${cx} ${top} Q${x + w} ${top} ${x + w} ${top + sh} V${top + h}Z" fill="url(#hs-win)" stroke="#B8902F" stroke-width="1.6"/>
        <path d="M${cx} ${top + 1} V${top + h} M${x} ${top + h * 0.58} H${x + w}" stroke="#7a4a1f" stroke-width=".8"/>
        <path d="M${x + 3} ${top + h} V${top + sh + 2} Q${x + 3} ${top + 4} ${cx} ${top + 4}" fill="none" stroke="#FFF3D0" stroke-width=".6" opacity=".6"/>
        <rect x="${x - 4}" y="${top + h}" width="${w + 8}" height="3.5" fill="url(#g-gold)"/>
        <path d="M${x - 2} ${top + h + 3.5} h${w + 4} l-2 3 h-${w}z" fill="#9c7a3c"/>`;
    };
    const pillar = (x, y1, y2) => `<rect x="${x - 2.4}" y="${y1}" width="4.8" height="${y2 - y1}" fill="url(#hs-pillar)"/>
        <rect x="${x - 4}" y="${y1 - 3}" width="8" height="3" fill="url(#g-gold)"/><rect x="${x - 4}" y="${y2}" width="8" height="3" fill="#b89a6a"/>`;
    const chhatri = (cx, base) => `<rect x="${cx - 11}" y="${base - 22}" width="2.6" height="22" fill="#e9d6ad"/><rect x="${cx + 8.4}" y="${base - 22}" width="2.6" height="22" fill="#cdb489"/>
        <rect x="${cx - 2}" y="${base - 22}" width="4" height="22" fill="#dcc59a" opacity=".55"/>
        <path d="M${cx - 15} ${base - 22} h30 l-3 -4 h-24z" fill="#7a1a26" stroke="#C9A24A" stroke-width=".8"/>
        <path d="M${cx - 13} ${base - 26} Q${cx - 13} ${base - 46} ${cx} ${base - 50} Q${cx + 13} ${base - 46} ${cx + 13} ${base - 26}Z" fill="url(#hs-dome)" stroke="#C9A24A" stroke-width=".8"/>
        <path d="M${cx} ${base - 50} V${base - 58}" stroke="#C9A24A" stroke-width="1.2"/><circle cx="${cx}" cy="${base - 59}" r="1.8" fill="url(#g-gold)"/>
        <rect x="${cx - 13}" y="${base}" width="26" height="3" fill="#7a1a26"/>`;
    const eave = (x1, x2, y, d) => {
      let s = `<path d="M${x1 - d} ${y} H${x2 + d} L${x2 + d - 5} ${y + 7} H${x1 - d + 5}Z" fill="url(#hs-eave)"/><path d="M${x1 - d} ${y} H${x2 + d}" stroke="#C9A24A" stroke-width="1"/>`;
      for (let x = x1; x <= x2; x += 14) s += `<path d="M${x - 2} ${y + 7} h4 l-2 5z" fill="#a8895a"/>`;
      return s;
    };

    /* fairy-light curtains */
    let lights = [[], [], []];
    const curtain = (xa, xb, y0, len, skip) => {
      for (let x = xa; x <= xb; x += 6.5) {
        if (skip && x > skip[0] && x < skip[1]) continue;
        const L = len * (0.72 + 0.28 * Math.sin((x - xa) / 9)) + rnd() * 6;
        for (let y = y0 + 3; y < y0 + L; y += 5.2) lights[Math.floor(rnd() * 3)].push(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(0.9 + rnd() * 0.5)}"/>`);
      }
    };
    curtain(X0 + 14, X1 - 14, 94, 52, null);
    curtain(X0 + 4, X1 - 4, 168, 70, [CX - 32, CX + 32]);
    const lightGroups = lights.map((g, i) => `<g class="twinkle" style="animation-delay:${i * 0.9}s" fill="${["#FFE7A6", "#FFD27A", "#FFF4D6"][i]}">${g.join("")}</g>`).join("");

    /* banana plant */
    const banana = (x, flip) => {
      let s = `<path d="M${x} ${GY - 14} L${x} ${GY - 40}" stroke="#4d6b35" stroke-width="2"/>`;
      [[-17, -50], [-11, -60], [3, -63], [13, -54], [17, -44]].forEach(([dx, dy], i) => {
        const ex = x + dx * flip, ey = GY + dy;
        s += `<path d="M${x} ${GY - 38 + i * 2} Q${(x + ex) / 2 - 5 * flip} ${(GY - 38 + ey) / 2 - 7} ${ex} ${ey} Q${(x + ex) / 2 + 5 * flip} ${(GY - 38 + ey) / 2 + 3} ${x} ${GY - 35 + i * 2}Z" fill="${i % 2 ? "#5d7d43" : "#4F633F"}"/>`;
        s += `<path d="M${x} ${GY - 37 + i * 2} Q${(x + ex) / 2} ${(GY - 38 + ey) / 2 - 2} ${ex} ${ey}" fill="none" stroke="#8fae6a" stroke-width=".5"/>`;
      });
      return s;
    };

    /* rangoli */
    let rang = `<circle r="46" fill="none" stroke="#FFF8E8" stroke-width="1.5" stroke-dasharray="1 3"/><circle r="40" fill="#5B0F18" opacity=".55"/>`;
    for (let i = 0; i < 16; i++) rang += `<path transform="rotate(${i * 22.5})" d="M0 -10 C-7 -20 -6 -32 0 -40 C6 -32 7 -20 0 -10Z" fill="${["#E0962F", "#B3243A", "#C9A24A", "#4F633F"][i % 4]}"/>`;
    for (let i = 0; i < 16; i++) rang += `<circle transform="rotate(${i * 22.5 + 11.25})" cy="-34" r="2.6" fill="#FFF8E8"/>`;
    for (let i = 0; i < 8; i++) rang += `<path transform="rotate(${i * 45})" d="M0 -3 C-4 -8 -3 -14 0 -18 C3 -14 4 -8 0 -3Z" fill="#FFF8E8"/>`;
    rang += `<circle r="4" fill="#E0962F"/><circle r="1.6" fill="#FFF8E8"/>`;

    /* toran above the gate */
    let toran = "";
    for (let i = 0; i < 9; i++) { const x = CX - 26 + i * 6.5; toran += `<path d="M${x - 3} 186 L${x} 196 L${x + 3} 186Z" fill="${i % 2 ? "#5d7d43" : "#4F633F"}"/>`; }

    return `<svg class="house-art" viewBox="0 0 400 300" role="img" aria-label="Our family haveli lit up at night for the wedding — fairy-light curtains, marigold garlands, toran, banana plants, kalash, diyas and rangoli">
  <defs>
    <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12070d"/><stop offset=".55" stop-color="#2d0d17"/><stop offset="1" stop-color="#5a1a22"/></linearGradient>
    <radialGradient id="hs-moonglow"><stop offset="0" stop-color="#FFF1C9" stop-opacity=".45"/><stop offset="1" stop-color="#FFF1C9" stop-opacity="0"/></radialGradient>
    <linearGradient id="hs-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4E6C6"/><stop offset="1" stop-color="#D8BE8E"/></linearGradient>
    <linearGradient id="hs-shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
    <linearGradient id="hs-eave" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9D6AD"/><stop offset="1" stop-color="#B89A6A"/></linearGradient>
    <linearGradient id="hs-pillar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FBF0D6"/><stop offset="1" stop-color="#C8AE80"/></linearGradient>
    <linearGradient id="hs-dome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF6DF"/><stop offset=".6" stop-color="#E2CB9C"/><stop offset="1" stop-color="#B89A6A"/></linearGradient>
    <linearGradient id="hs-win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF0B8"/><stop offset=".55" stop-color="#FFC861"/><stop offset="1" stop-color="#E0862A"/></linearGradient>
    <radialGradient id="hs-winglow"><stop offset="0" stop-color="#FFC861" stop-opacity=".55"/><stop offset="1" stop-color="#FFC861" stop-opacity="0"/></radialGradient>
    <linearGradient id="hs-door" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d1826"/><stop offset="1" stop-color="#3d0a10"/></linearGradient>
    <linearGradient id="hs-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1a10"/><stop offset="1" stop-color="#160806"/></linearGradient>
    <radialGradient id="hs-houseglow" cx=".5" cy=".7"><stop offset="0" stop-color="#FFB547" stop-opacity=".38"/><stop offset="1" stop-color="#FFB547" stop-opacity="0"/></radialGradient>
    <filter id="hs-glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.4"/></filter>
    <mask id="hs-moon"><rect width="400" height="300" fill="#fff"/><circle cx="349" cy="90" r="12.5" fill="#000"/></mask>
  </defs>

  <rect width="400" height="300" fill="url(#hs-sky)"/>
  ${stars}
  <circle cx="342" cy="96" r="34" fill="url(#hs-moonglow)"/>
  <circle cx="342" cy="96" r="14" fill="#FFF1C9" mask="url(#hs-moon)"/>
  ${burst(58, 100, 18, "#F3E2A9", 0)}${burst(262, 30, 15, "#F7C35A", 1.6)}${burst(130, 34, 11, "#E7A3A0", 3)}

  <ellipse cx="200" cy="200" rx="230" ry="120" fill="url(#hs-houseglow)"/>
  ${tree(36, 1)}${tree(366, -1)}

  <!-- roofline: chhatris + central dome -->
  ${chhatri(X0 + 16, 68)}${chhatri(X1 - 16, 68)}
  <rect x="${CX - 30}" y="52" width="60" height="16" fill="url(#hs-wall)"/>
  ${[CX - 22, CX - 8, CX + 8, CX + 22].map((x) => `<path d="M${x - 4} 68 V58 Q${x} 53 ${x + 4} 58 V68Z" fill="#7a1a26" opacity=".55"/>`).join("")}
  <path d="M${CX - 34} 52 Q${CX - 34} 18 ${CX} 12 Q${CX + 34} 18 ${CX + 34} 52Z" fill="url(#hs-dome)" stroke="#C9A24A" stroke-width="1"/>
  <path d="M${CX - 34} 52 H${CX + 34}" stroke="#7a1a26" stroke-width="3"/>
  <path d="M${CX} 12 V2" stroke="#C9A24A" stroke-width="1.4"/><circle cx="${CX}" cy="4" r="2.4" fill="url(#g-gold)"/>

  <!-- parapet with merlons -->
  <rect x="${X0 + 4}" y="68" width="${X1 - X0 - 8}" height="12" fill="url(#hs-wall)"/>
  ${Array.from({ length: 19 }, (_, i) => `<path d="M${X0 + 8 + i * 12.5} 68 v-5 q3 -3 6 0 v5z" fill="#E9D6AD"/>`).join("")}
  <rect x="${X0 + 4}" y="74" width="${X1 - X0 - 8}" height="2" fill="#7a1a26" opacity=".6"/>

  <!-- upper storey -->
  ${eave(X0 + 6, X1 - 6, 80, 6)}
  <rect x="${X0 + 10}" y="87" width="${X1 - X0 - 20}" height="65" fill="url(#hs-wall)"/>
  ${[112, 150, 250, 288].map((x) => archWin(x, 100, 22, 36)).join("")}
  <!-- jharokha -->
  <path d="M${CX - 38} 104 Q${CX} 82 ${CX + 38} 104 L${CX + 34} 108 Q${CX} 90 ${CX - 34} 108Z" fill="#7a1a26" stroke="#C9A24A" stroke-width=".9"/>
  ${archWin(CX - 18, 108, 14, 24)}${archWin(CX, 106, 16, 26)}${archWin(CX + 18, 108, 14, 24)}
  <rect x="${CX - 36}" y="134" width="72" height="13" fill="#E9D6AD" stroke="#C9A24A" stroke-width=".8"/>
  ${Array.from({ length: 11 }, (_, i) => `<rect x="${CX - 32 + i * 6.3}" y="136" width="2.2" height="9" fill="#B89A6A"/>`).join("")}
  <path d="M${CX - 40} 147 H${CX + 40} L${CX + 30} 154 H${CX - 30}Z" fill="url(#hs-eave)"/>

  <!-- floor band -->
  ${eave(X0, X1, 152, 10)}

  <!-- ground storey -->
  <rect x="${X0}" y="164" width="${X1 - X0}" height="84" fill="url(#hs-wall)"/>
  ${[108, 151, 249, 292].map((x) => archWin(x, 186, 24, 40)).join("")}
  ${[86, 130, 172, 228, 270, 314].map((x) => pillar(x, 170, 245)).join("")}
  <!-- gateway -->
  <path d="M${CX - 26} 248 V204 Q${CX - 26} 178 ${CX} 174 Q${CX + 26} 178 ${CX + 26} 204 V248Z" fill="#C9A24A"/>
  <path d="M${CX - 21} 248 V205 Q${CX - 21} 183 ${CX} 180 Q${CX + 21} 183 ${CX + 21} 205 V248Z" fill="url(#hs-door)"/>
  <path d="M${CX} 181 V248" stroke="#C9A24A" stroke-width=".8"/>
  ${Array.from({ length: 4 }, (_, r) => [CX - 13, CX - 6, CX + 6, CX + 13].map((x) => `<circle cx="${x}" cy="${206 + r * 10}" r="1" fill="#E2C77A"/>`).join("")).join("")}
  <rect x="${X0}" y="164" width="${X1 - X0}" height="84" fill="url(#hs-shade)"/>
  <rect x="${X0 + 10}" y="87" width="${X1 - X0 - 20}" height="65" fill="url(#hs-shade)"/>

  <!-- marigolds, toran -->
  ${garland(X0 + 10, 90, CX - 40, 112, CX - 38, 90, 18, 2.7, MARIGOLD)}${garland(CX + 38, 90, CX + 40, 112, X1 - 10, 90, 18, 2.7, MARIGOLD)}
  ${garland(X0 - 4, 166, (X0 + CX) / 2, 182, CX - 30, 166, 24, 2.8, MARIGOLD)}${garland(CX + 30, 166, (X1 + CX) / 2, 182, X1 + 4, 166, 24, 2.8, MARIGOLD)}
  <path d="M${CX - 30} 185 H${CX + 30}" stroke="#3a1f14" stroke-width=".8"/>
  ${garland(CX - 30, 184, CX, 196, CX + 30, 184, 16, 2.6, MARIGOLD)}${toran}
  ${strand(CX - 30, 186, 244, 2.6, MARIGOLD)}${strand(CX + 30, 186, 244, 2.6, MARIGOLD)}
  ${strand(X0 + 2, 168, 236, 2.4, MARIGOLD)}${strand(X1 - 2, 168, 236, 2.4, MARIGOLD)}

  <!-- fairy-light curtains (glow + sharp) -->
  <g filter="url(#hs-glow)" opacity=".9">${lightGroups}</g>
  ${lightGroups}

  <!-- plinth, steps, plants, kalash, diyas -->
  <rect x="${X0 - 8}" y="248" width="${X1 - X0 + 16}" height="14" fill="#C8AE80"/><rect x="${X0 - 8}" y="248" width="${X1 - X0 + 16}" height="2" fill="url(#g-gold)"/>
  <rect x="${CX - 34}" y="250" width="68" height="5" fill="#E9D6AD"/><rect x="${CX - 42}" y="255" width="84" height="7" fill="#D8BE8E"/>
  ${banana(CX - 34, 1)}${banana(CX + 34, -1)}
  <g transform="translate(${CX - 56} 220) scale(.34)">${kalashInner()}</g><g transform="translate(${CX + 29} 220) scale(.34)">${kalashInner()}</g>
  <rect x="0" y="${GY}" width="400" height="${300 - GY}" fill="url(#hs-ground)"/>
  <ellipse cx="200" cy="${GY + 4}" rx="150" ry="8" fill="#FFB547" opacity=".18"/>
  ${[92, 112, 132, 268, 288, 308].map((x) => diyaSmall(x, GY + 1)).join("")}
  ${[CX - 30, CX - 18, CX + 18, CX + 30].map((x) => diyaSmall(x, 254)).join("")}
  <g transform="translate(200 283) scale(1 .3)">${rang}</g>
  ${[40, 64, 336, 360].map((x) => diyaSmall(x, GY + 6)).join("")}
</svg>`;
  };

  /* ---------- Toran tile (marigold swag + mango leaf + temple bell) as a data-URI for repeat-x ---------- */
  const toranTile = () => {
    const W = 96;
    let s = `<path d="M0 5 H${W}" stroke="#8a6a1f" stroke-width="1.4"/>`;
    // bell strings + bells at tile edges (halves join when tiled)
    [0, W].forEach((cx) => {
      s += `<path d="M${cx} 5 V44" stroke="#8a6a1f" stroke-width="1"/>`;
      for (let y = 10; y < 40; y += 6.5) s += `<circle cx="${cx}" cy="${y}" r="2.6" fill="${y % 13 < 6.5 ? "#E0962F" : "#A8323E"}"/>`;
      s += `<path d="M${cx - 8} 58 Q${cx - 8} 45 ${cx} 43 Q${cx + 8} 45 ${cx + 8} 58 Z" fill="#C9A24A" stroke="#8a6a1f" stroke-width="1"/>`;
      s += `<path d="M${cx - 9} 58 H${cx + 9}" stroke="#8a6a1f" stroke-width="1.6"/><circle cx="${cx}" cy="61.5" r="2.4" fill="#C9A24A" stroke="#8a6a1f" stroke-width=".8"/>`;
      s += `<path d="M${cx - 4} 50 Q${cx} 47 ${cx + 4} 50" stroke="#F3E2A9" stroke-width=".9" fill="none"/>`;
    });
    // marigold swag
    for (let i = 1; i < 16; i++) {
      const t = i / 16, x = W * t, y = 6 + 4 * 24 * t * (1 - t);
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.7" fill="${["#E0962F", "#C9762A", "#E7A93C"][i % 3]}"/>`;
    }
    // mango leaves
    [[34, 22, -12], [48, 30, 0], [62, 22, 12]].forEach(([x, y, r]) => {
      s += `<g transform="rotate(${r} ${x} ${y})"><path d="M${x} ${y} C${x - 6} ${y + 9} ${x - 4} ${y + 18} ${x} ${y + 25} C${x + 4} ${y + 18} ${x + 6} ${y + 9} ${x} ${y}Z" fill="#4F633F"/><path d="M${x} ${y + 2} V${y + 22}" stroke="#7f9466" stroke-width=".7"/></g>`;
    });
    s += `<circle cx="48" cy="57" r="3" fill="#A8323E"/>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="66" viewBox="0 0 ${W} 66">${s}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  };

  /* ---------- Paisley ornament (for portrait placeholders) ---------- */
  const paisley = (cls = "") => `
<svg class="paisley ${cls}" viewBox="0 0 120 60" aria-hidden="true"><g fill="none" stroke="${G}" stroke-width="1.3" stroke-linecap="round">
  <path d="M60 52 C40 52 30 38 38 28 C44 20 56 24 54 32 C52 38 44 36 46 31"/><path d="M60 52 C80 52 90 38 82 28 C76 20 64 24 66 32 C68 38 76 36 74 31"/>
  <path d="M10 30 H30 M90 30 H110"/><circle cx="60" cy="16" r="4" fill="${G}"/><path d="M52 10 Q60 0 68 10" /><circle cx="6" cy="30" r="2" fill="${G}"/><circle cx="114" cy="30" r="2" fill="${G}"/></g></svg>`;

  /* ---------- Gallery illustration per tile type ---------- */
  const galleryArt = (k) => {
    if (ev[k]) return eventIcon(k);
    if (k === "couple") return `<svg class="ev-icon" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="18" cy="28" r="9"/><circle cx="30" cy="28" r="9"/><path d="M15 18 L18 13 L21 18 M27 18 L30 13 L33 18"/><path d="M24 9 c-2 -3 -6 -1 -4 2 l4 3 l4 -3 c2 -3 -2 -5 -4 -2z" fill="currentColor"/></svg>`;
    if (k === "family") return kalash("ev-icon ev-icon--color");
    if (k === "home") return venueArt.tilak.replace('class="venue-art"', 'class="ev-icon ev-icon--wide"');
    if (k === "diya") return diya("ev-icon ev-icon--color");
    return lotus("ev-icon");
  };

  window.ART = { toranTile, paisley, galleryArt, ganesha, mandala, laurel, divider, corners, lotus, diya, kalash, eventIcon, icon, whatsapp, venueArt, mandap, house };
})();
