/* Traditional illustrated figures (vector, crisp at any size).
   Folk-art style: the groom's face is veiled by the sehra and the bride is framed by her ghoonghat. */
(function () {
  "use strict";
  const r1 = (n) => Math.round(n * 10) / 10;

  // Point on a quadratic bezier
  const qp = (p0, c, p1, t) => [
    (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0],
    (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1]
  ];

  // Flower garland (varmala) of roses, marigolds and jasmine along a curve
  function varmala(p0, c, p1, n) {
    const cols = ["#C8102E", "#F59E0B", "#FFF7E6", "#F59E0B"];
    let leaves = "", flowers = "";
    for (let i = 0; i <= n; i++) {
      const [x, y] = qp(p0, c, p1, i / n);
      if (i % 3 === 1) leaves += `<ellipse cx="${r1(x - 5)}" cy="${r1(y + 4)}" rx="5" ry="2.2" fill="#2F6B2F" transform="rotate(-30 ${r1(x - 5)} ${r1(y + 4)})"/>`;
      const col = cols[i % cols.length];
      flowers += `<circle cx="${r1(x)}" cy="${r1(y)}" r="5.4" fill="${col}"/><circle cx="${r1(x)}" cy="${r1(y)}" r="5.4" fill="none" stroke="rgba(90,10,20,.35)" stroke-width=".8" stroke-dasharray="2 1.6"/><circle cx="${r1(x)}" cy="${r1(y)}" r="1.6" fill="${col === "#FFF7E6" ? "#E9B949" : "#7A0F1E"}" opacity=".8"/>`;
    }
    // hanging tassel of flowers at the bottom
    const [bx, by] = qp(p0, c, p1, 0.5);
    let tassel = "";
    for (let k = 1; k <= 3; k++) tassel += `<circle cx="${r1(bx)}" cy="${r1(by + k * 7)}" r="${4 - k * .6}" fill="${cols[k % 3]}"/>`;
    return `<g class="varmala">${leaves}${flowers}${tassel}</g>`;
  }

  const halo = (id) => `
    <radialGradient id="${id}-halo" cx="50%" cy="42%" r="55%"><stop offset="0" stop-color="#F7D98B" stop-opacity=".55"/><stop offset=".55" stop-color="#C9A24A" stop-opacity=".16"/><stop offset="1" stop-color="#C9A24A" stop-opacity="0"/></radialGradient>`;

  const backdrop = (id) => {
    let rays = "";
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      rays += `<line x1="${r1(105 + Math.cos(a) * 50)}" y1="${r1(118 + Math.sin(a) * 50)}" x2="${r1(105 + Math.cos(a) * 92)}" y2="${r1(118 + Math.sin(a) * 92)}"/>`;
    }
    let petals = "";
    for (let i = 0; i < 12; i++) petals += `<path transform="rotate(${i * 30} 105 118)" d="M105 52 C98 62 98 70 105 76 C112 70 112 62 105 52Z"/>`;
    return `<rect width="210" height="280" fill="url(#${id}-halo)"/>
      <g stroke="#E8C56A" stroke-opacity=".22" stroke-width="1">${rays}</g>
      <g fill="none" stroke="#E8C56A" stroke-opacity=".38" stroke-width="1">${petals}<circle cx="105" cy="118" r="76" stroke-dasharray="2 4"/></g>`;
  };

  // Marigold strings hanging from the top of the arch
  const topStrings = () => {
    let s = "";
    [[28, 40], [52, 24], [158, 24], [182, 40]].forEach(([x, len]) => {
      s += `<line x1="${x}" y1="0" x2="${x}" y2="${len}" stroke="#E8C56A" stroke-width=".8"/>`;
      for (let y = 5; y <= len; y += 6) s += `<circle cx="${x}" cy="${y}" r="2.6" fill="${y % 12 ? "#F59E0B" : "#E2571E"}"/>`;
      s += `<path d="M${x - 3} ${len + 3} L${x} ${len + 9} L${x + 3} ${len + 3}Z" fill="#E8C56A"/>`;
    });
    return s;
  };

  function groom(cls) {
    const id = "fg";
    let sehra = "";
    for (let x = 79, j = 0; x <= 131; x += 3.25, j++) {
      const len = 50 - ((x - 105) * (x - 105)) / 26;
      const off = j % 2 ? 3 : 0, sway = (j % 3 - 1) * 1.2;
      sehra += `<path d="M${r1(x)} 119 Q${r1(x + sway)} ${r1(119 + len / 2)} ${r1(x + sway * 1.5)} ${r1(119 + len)}" fill="none" stroke="#FFF1CF" stroke-width=".5" opacity=".85"/>`;
      for (let y = 123 + off, k = 0; y <= 117 + len; y += 6, k++) {
        const t = (y - 119) / len, xx = x + sway * 1.5 * t * t;
        sehra += k % 3 === 2 ? `<circle cx="${r1(xx)}" cy="${y}" r="1.9" fill="#F59E0B"/>` : `<circle cx="${r1(xx)}" cy="${y}" r="1.25" fill="#FFFDF5"/>`;
      }
      if (j % 2 === 0) sehra += `<circle cx="${r1(x + sway * 1.5)}" cy="${r1(121 + len)}" r="1.8" fill="#C8102E"/>`;
    }
    sehra = `<path d="M74 118 Q105 126 136 118" fill="none" stroke="#E8C56A" stroke-width="2.4"/>` + sehra;
    return `<svg class="${cls || ""}" viewBox="0 0 210 280" role="img" aria-label="Illustration of the groom in sherwani, safa and sehra" preserveAspectRatio="xMidYMid slice">
      <defs>${halo(id)}
        <linearGradient id="${id}-sher" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1CF"/><stop offset=".5" stop-color="#F1D08C"/><stop offset="1" stop-color="#D4A64E"/></linearGradient>
        <linearGradient id="${id}-safa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E23A4E"/><stop offset="1" stop-color="#9E1028"/></linearGradient>
        <pattern id="${id}-buti" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M7 3 L9 7 L7 11 L5 7Z" fill="#B8862F" opacity=".45"/><circle cx="0" cy="0" r="1" fill="#B8862F" opacity=".5"/><circle cx="14" cy="14" r="1" fill="#B8862F" opacity=".5"/></pattern>
      </defs>
      ${backdrop(id)}${topStrings()}
      <!-- sherwani -->
      <path d="M14 280 C18 232 38 212 80 200 L130 200 C172 212 192 232 196 280Z" fill="url(#${id}-sher)"/>
      <path d="M14 280 C18 232 38 212 80 200 L130 200 C172 212 192 232 196 280Z" fill="url(#${id}-buti)"/>
      <path d="M58 206 C70 232 80 256 84 280 L104 280 C96 250 86 222 76 201Z" fill="#8E1A2A"/>
      <path d="M58 206 C70 232 80 256 84 280 M76 201 C86 222 96 250 104 280" fill="none" stroke="#E8C56A" stroke-width="2"/>
      <line x1="105" y1="206" x2="105" y2="280" stroke="#B8862F" stroke-width="1.4"/>
      ${[220, 236, 252, 268].map((y) => `<circle cx="105" cy="${y}" r="2.8" fill="#E8C56A" stroke="#8A5A1C" stroke-width=".6"/>`).join("")}
      <!-- neck, collar -->
      <rect x="93" y="148" width="24" height="58" rx="9" fill="#B97A4E"/>
      <path d="M84 198 C92 211 118 211 126 198 L124 189 C116 200 94 200 86 189Z" fill="#FBE9C0" stroke="#C9A24A" stroke-width="1.2"/>
      <!-- face and ears -->
      <ellipse cx="80" cy="130" rx="5" ry="8" fill="#B97A4E"/><ellipse cx="130" cy="130" rx="5" ry="8" fill="#B97A4E"/>
      <ellipse cx="105" cy="128" rx="25" ry="31" fill="#C98A5B"/>
      <!-- safa (turban) -->
      <path d="M134 84 C146 76 152 66 151 54 C147 64 142 68 132 72Z" fill="url(#${id}-safa)" stroke="#F2C14E" stroke-width="1"/>
      <path d="M134 84 C146 78 155 74 160 80 C152 80 146 84 138 90Z" fill="#E0B44C" opacity=".9"/>
      <path d="M71 116 C64 86 80 63 105 62 C132 62 147 84 139 116 C128 106 82 106 71 116Z" fill="url(#${id}-safa)"/>
      <g fill="none" stroke="#F2C14E" stroke-width="1.6" opacity=".85" stroke-linecap="round">
        <path d="M75 104 C92 86 120 78 137 92"/><path d="M73 92 C92 76 116 70 133 78"/><path d="M82 74 C97 67 112 65 125 68"/></g>
      <g fill="#FFE7A3" opacity=".7">${[[86, 96], [98, 88], [112, 84], [126, 88], [92, 80], [118, 74]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3"/>`).join("")}</g>
      <path d="M69 116 C84 103 126 103 141 116 L139 123 C124 112 86 112 71 123Z" fill="#E0B44C" stroke="#8A5A1C" stroke-width=".6"/>
      <!-- kalgi (plume) and brooch -->
      <path d="M105 78 C99 58 103 40 117 25 C113 42 113 60 109 78Z" fill="#FFF7E6" stroke="#C9A24A" stroke-width="1"/>
      <path d="M117 25 C122 22 125 26 121 29" fill="none" stroke="#C9A24A" stroke-width="1.2"/>
      <circle cx="105" cy="84" r="8" fill="#E8C56A" stroke="#8A5A1C" stroke-width=".8"/>
      <circle cx="105" cy="84" r="3.8" fill="#1E7A55"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * Math.PI / 4; return `<circle cx="${r1(105 + Math.cos(a) * 6)}" cy="${r1(84 + Math.sin(a) * 6)}" r="1.1" fill="#FFFDF5"/>`; }).join("")}
      <path d="M101 92 L105 100 L109 92Z" fill="#C8102E"/>
      <!-- sehra -->
      <g class="sehra">${sehra}</g>
      ${varmala([70, 196], [105, 286], [140, 196], 16)}
    </svg>`;
  }

  function bride(cls) {
    const id = "fb";
    let haar = "";
    [[208, 2.6], [218, 3], [230, 3.4]].forEach(([y, w], i) => {
      haar += `<path d="M${84 - i * 3} ${196 + i} Q105 ${y + 10} ${126 + i * 3} ${196 + i}" fill="none" stroke="#E8C56A" stroke-width="${w}"/>`;
      for (let t = 0.15; t <= 0.86; t += 0.14) {
        const [x, yy] = qp([84 - i * 3, 196 + i], [105, y + 10], [126 + i * 3, 196 + i], t);
        haar += `<circle cx="${r1(x)}" cy="${r1(yy + 1)}" r="${1.6 + i * .3}" fill="${i === 1 ? "#1E7A55" : "#C8102E"}"/>`;
      }
    });
    haar += `<path d="M99 ${236} L105 248 L111 236 Q105 232 99 236Z" fill="#E8C56A" stroke="#8A5A1C" stroke-width=".6"/><circle cx="105" cy="240" r="2.4" fill="#C8102E"/>`;
    const jhumka = (x) => `<g><line x1="${x}" y1="128" x2="${x}" y2="134" stroke="#E8C56A" stroke-width="1.2"/>
      <path d="M${x - 6} 142 Q${x} 130 ${x + 6} 142Z" fill="#E8C56A" stroke="#8A5A1C" stroke-width=".5"/>
      ${[-4, 0, 4].map((d) => `<circle cx="${x + d}" cy="144.5" r="1.4" fill="#FFFDF5"/>`).join("")}</g>`;
    let veilButi = "";
    [[66, 120], [62, 160], [54, 200], [46, 240], [144, 120], [148, 160], [156, 200], [164, 240], [80, 76], [130, 76], [105, 70]].forEach(([x, y]) => {
      veilButi += `<path d="M${x} ${y - 3} L${x + 2.5} ${y} L${x} ${y + 3} L${x - 2.5} ${y}Z" fill="#F2C14E" opacity=".85"/>`;
    });
    return `<svg class="${cls || ""}" viewBox="0 0 210 280" role="img" aria-label="Illustration of the bride in red lehenga with ghoonghat and jewellery" preserveAspectRatio="xMidYMid slice">
      <defs>${halo(id)}
        <linearGradient id="${id}-red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E0263F"/><stop offset=".6" stop-color="#B5122B"/><stop offset="1" stop-color="#7E0C1E"/></linearGradient>
        <linearGradient id="${id}-veil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D81F3A"/><stop offset="1" stop-color="#A30F27"/></linearGradient>
        <pattern id="${id}-zari" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="1.2" fill="#F2C14E" opacity=".7"/><circle cx="0" cy="0" r=".8" fill="#F2C14E" opacity=".5"/></pattern>
      </defs>
      ${backdrop(id)}${topStrings()}
      <!-- choli -->
      <path d="M20 280 C24 234 44 214 80 204 L130 204 C166 214 186 234 190 280Z" fill="url(#${id}-red)"/>
      <path d="M20 280 C24 234 44 214 80 204 L130 204 C166 214 186 234 190 280Z" fill="url(#${id}-zari)"/>
      <!-- neck, hair, face -->
      <rect x="94" y="146" width="22" height="60" rx="9" fill="#C68B5E"/>
      <path d="M78 122 C76 96 90 84 105 84 C120 84 134 96 132 122 C126 104 116 97 105 97 C94 97 84 104 78 122Z" fill="#2A1410"/>
      <ellipse cx="105" cy="124" rx="23" ry="29" fill="#D49A6A"/>
      <path d="M82 112 C86 100 96 96 105 97 C114 96 124 100 128 112 C122 104 114 101 105 101 C96 101 88 104 82 112Z" fill="#2A1410"/>
      <line x1="105" y1="85" x2="105" y2="99" stroke="#E11D2E" stroke-width="2.2" stroke-linecap="round"/>
      <!-- maang tikka, bindi -->
      <line x1="105" y1="84" x2="105" y2="99" stroke="#E8C56A" stroke-width=".9"/>
      <circle cx="105" cy="102" r="4.2" fill="#E8C56A" stroke="#8A5A1C" stroke-width=".5"/><circle cx="105" cy="102" r="2" fill="#C8102E"/>
      <circle cx="105" cy="108.5" r="1.3" fill="#FFFDF5"/>
      <circle cx="105" cy="114" r="2" fill="#C8102E"/>
      <!-- nath with chain -->
      <circle cx="111" cy="132" r="6.5" fill="none" stroke="#E8C56A" stroke-width="1.5"/>
      <circle cx="111" cy="138.5" r="1.5" fill="#C8102E"/><circle cx="106" cy="136" r="1" fill="#FFFDF5"/><circle cx="116" cy="136" r="1" fill="#FFFDF5"/>
      <path d="M116 128 Q124 122 127 116" fill="none" stroke="#E8C56A" stroke-width=".8" stroke-dasharray="1.2 1.2"/>
      <!-- choker and rani haar -->
      <path d="M93 182 Q105 192 117 182" fill="none" stroke="#E8C56A" stroke-width="4"/>
      ${[95, 100, 105, 110, 115].map((x, i) => `<circle cx="${x}" cy="${i === 2 ? 188 : 186.5}" r="1.5" fill="#C8102E"/>`).join("")}
      ${haar}
      <!-- ghoonghat / dupatta -->
      <path d="M105 62 C68 62 54 96 56 132 C58 170 40 206 24 280 L52 280 C66 222 78 182 80 142 C80 106 90 86 105 86 C120 86 130 106 130 142 C132 182 144 222 158 280 L186 280 C170 206 152 170 154 132 C156 96 142 62 105 62Z" fill="url(#${id}-veil)" opacity=".97"/>
      <path d="M52 280 C66 222 78 182 80 142 C80 106 90 86 105 86 C120 86 130 106 130 142 C132 182 144 222 158 280" fill="none" stroke="#F2C14E" stroke-width="3.2"/>
      <path d="M52 280 C66 222 78 182 80 142 C80 106 90 86 105 86 C120 86 130 106 130 142 C132 182 144 222 158 280" fill="none" stroke="#FFF1CF" stroke-width=".8" stroke-dasharray="1.5 3" transform="translate(0 -3)"/>
      <path d="M24 280 C40 206 58 170 56 132 C54 96 68 62 105 62 C142 62 156 96 154 132 C152 170 170 206 186 280" fill="none" stroke="#F2C14E" stroke-width="1.4" stroke-dasharray="3 3"/>
      ${veilButi}
      ${jhumka(83)}${jhumka(127)}
      ${varmala([72, 200], [105, 288], [138, 200], 16)}
    </svg>`;
  }

  // Havan kund with sacred fire (agni)
  function agniKund(cls) {
    return `<svg class="${cls || ""}" viewBox="0 0 160 130" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ak-fl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#C8102E"/><stop offset=".45" stop-color="#F97316"/><stop offset="1" stop-color="#FDE68A"/></linearGradient>
        <radialGradient id="ak-glow" cx="50%" cy="60%" r="50%"><stop offset="0" stop-color="#FDBA4D" stop-opacity=".55"/><stop offset="1" stop-color="#FDBA4D" stop-opacity="0"/></radialGradient>
        <linearGradient id="ak-cu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8C56A"/><stop offset="1" stop-color="#9A6A24"/></linearGradient>
      </defs>
      <ellipse cx="80" cy="70" rx="70" ry="56" fill="url(#ak-glow)"/>
      <g class="ak-flames">
        <path class="ak-f1" d="M80 14 C92 34 104 46 100 68 C98 82 88 90 80 90 C72 90 62 82 60 68 C56 46 70 36 80 14Z" fill="url(#ak-fl)"/>
        <path class="ak-f2" d="M58 40 C66 52 74 62 72 76 C70 86 64 90 58 90 C52 90 46 84 46 76 C46 62 54 54 58 40Z" fill="url(#ak-fl)" opacity=".9"/>
        <path class="ak-f3" d="M102 40 C106 54 114 62 114 76 C114 84 108 90 102 90 C96 90 90 86 88 76 C86 62 94 52 102 40Z" fill="url(#ak-fl)" opacity=".9"/>
        <path d="M80 50 C86 60 90 68 88 78 C87 84 84 88 80 88 C76 88 73 84 72 78 C70 68 74 60 80 50Z" fill="#FFF7CC" opacity=".85"/>
      </g>
      <g fill="#FDE68A"><circle class="ak-sp" cx="70" cy="20" r="1.4"/><circle class="ak-sp" cx="94" cy="12" r="1.2"/><circle class="ak-sp" cx="86" cy="26" r="1"/></g>
      <!-- stepped kund -->
      <path d="M40 88 H120 L114 100 H46Z" fill="url(#ak-cu)" stroke="#7A4A14" stroke-width=".8"/>
      <path d="M32 100 H128 L122 112 H38Z" fill="url(#ak-cu)" stroke="#7A4A14" stroke-width=".8"/>
      <path d="M24 112 H136 L130 124 H30Z" fill="url(#ak-cu)" stroke="#7A4A14" stroke-width=".8"/>
      <g fill="#C8102E">${[60, 80, 100].map((x) => `<circle cx="${x}" cy="118" r="2"/>`).join("")}</g>
      <g fill="#F59E0B">${[50, 70, 90, 110].map((x) => `<circle cx="${x}" cy="106" r="1.8"/>`).join("")}</g>
      <path d="M68 118 l3 -3 l3 3 l-3 3Z M86 118 l3 -3 l3 3 l-3 3Z" fill="#FFFDF5" opacity=".7"/>
    </svg>`;
  }

  // Red alta footprint (left); mirror it for the right foot
  function footprint(cls, right) {
    return `<svg class="${cls || ""}" viewBox="0 0 30 62" aria-hidden="true" focusable="false"${right ? ' style="transform:scaleX(-1)"' : ""}>
      <path d="M15 60 C7 60 5 52 6 44 C7 36 4 30 5 24 C6 16 11 14 16 15 C22 16 25 21 24 28 C23 35 25 42 24 49 C23 56 20 60 15 60Z" fill="#C8102E"/>
      <circle cx="21.5" cy="8" r="3.6" fill="#C8102E"/><circle cx="15.8" cy="6.2" r="2.5" fill="#C8102E"/><circle cx="11.2" cy="7" r="2.2" fill="#C8102E"/><circle cx="7.6" cy="9.6" r="1.9" fill="#C8102E"/><circle cx="5" cy="13.2" r="1.6" fill="#C8102E"/>
      <circle cx="15" cy="34" r="3.4" fill="none" stroke="#FFE7A3" stroke-width="1"/><circle cx="15" cy="34" r="1" fill="#FFE7A3"/>
    </svg>`;
  }

  // Hanging brass lantern with warm glow
  let lanternN = 0;
  function lantern(cls) {
    const n = ++lanternN;
    return `<svg class="${cls || ""}" viewBox="0 0 40 110" aria-hidden="true" focusable="false">
      <defs><radialGradient id="ln-g${n}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFE9A8"/><stop offset=".6" stop-color="#F6B13A"/><stop offset="1" stop-color="#C46A12"/></radialGradient>
      <linearGradient id="ln-b${n}" x1="0" x2="1"><stop offset="0" stop-color="#9A6A24"/><stop offset=".5" stop-color="#F2D27A"/><stop offset="1" stop-color="#9A6A24"/></linearGradient></defs>
      <line x1="20" y1="0" x2="20" y2="26" stroke="#E8C56A" stroke-width="1.2"/>
      ${[6, 12, 18].map((y) => `<circle cx="20" cy="${y}" r="2.4" fill="#F59E0B"/>`).join("")}
      <path d="M12 34 Q20 22 28 34Z" fill="url(#ln-b${n})"/><circle cx="20" cy="27" r="2.4" fill="url(#ln-b${n})"/>
      <rect x="10" y="34" width="20" height="4" rx="1" fill="url(#ln-b${n})"/>
      <path d="M11 38 H29 L31 66 H9Z" fill="url(#ln-g${n})"/>
      <path d="M11 38 H29 L31 66 H9Z M16 38 L15 66 M24 38 L25 66" fill="none" stroke="#9A6A24" stroke-width="1.2"/>
      <path d="M20 44 C23 49 24 53 20 58 C16 53 17 49 20 44Z" fill="#FFF7CC" opacity=".9"/>
      <rect x="8" y="66" width="24" height="4" rx="1" fill="url(#ln-b${n})"/>
      <path d="M12 70 Q20 80 28 70Z" fill="url(#ln-b${n})"/>
      <line x1="20" y1="78" x2="20" y2="92" stroke="#E8C56A" stroke-width="1"/>
      <path d="M16 92 Q20 106 24 92Z" fill="#C8102E"/><circle cx="20" cy="92" r="2" fill="#E8C56A"/>
    </svg>`;
  }

  Object.assign(window.ART, { groom, bride, agniKund, footprint, lantern });
})();
