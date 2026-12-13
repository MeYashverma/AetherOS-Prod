// AetherOS — "Aether Squircle" v2 application artwork.
//
// Original, generated SVG icons drawn in the macOS visual language: a continuous
// curvature squircle, layered artwork that can overhang the tile edge, a top
// specular gloss, an inner rim light and a soft drop shadow. No Apple artwork,
// no traced brand marks, no third-party icon sets. The glyph-in-a-rounded-square
// look of v1 is deliberately gone: these are illustrations, not line symbols.
//
// Everything is generated at runtime as an inline <svg>, so an icon scales from a
// 14px window-title chip to a 96px launcher tile with no raster assets and no
// network requests.
(() => {
  // ── continuous-curvature squircle (the macOS silhouette) ──────────────────
  // A superellipse-ish path: straighter sides than a rounded rectangle, no
  // visible corner seam. Fits the 0 0 100 100 box.
  const SQUIRCLE = 'M50 0 C7 0 0 7 0 50 C0 93 7 100 50 100 C93 100 100 93 100 50 C100 7 93 0 50 0 Z';

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const uid = (() => { let n = 0; return () => `ai${(++n).toString(36)}`; })();

  // ── per-app definitions ──────────────────────────────────────────────────
  // body:  [lightStop, darkStop] painted top-to-bottom behind the artwork.
  // art:   a callback receiving a tiny helper object, returning SVG markup that
  //        is drawn inside the squircle (clip is optional per app).
  // over:  optional markup drawn ABOVE the tile, unclipped — the macOS trick of
  //        artwork breaking the silhouette (Mail's tail, Calendar's bar, etc.).
  const r = (x, y, w, h, rx = 0, fill = '#fff', extra = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
  const c = (cx, cy, rad, fill, extra = '') =>
    `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${fill}" ${extra}/>`;
  const ell = (cx, cy, rx, ry, fill, extra = '') =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
  const p = (d, fill = 'none', extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;

  const ICONS = {
    // ── Finder: two-tone blue face with the smile ──────────────────────────
    finder: {
      body: ['#8ec5f8', '#1a6fd4'],
      art: () => `
        ${p('M0 0 H100 V100 H0 Z', 'url(#findergrad-${clipId})')}
        ${p('M0 0 H34 V100 H0 Z', '#ffffff', 'opacity=".34"')}
        ${p('M38 30 v11', 'none', 'stroke="#0d2c52" stroke-width="3.6" stroke-linecap="round"')}
        ${p('M62 30 v11', 'none', 'stroke="#0d2c52" stroke-width="3.6" stroke-linecap="round"')}
        ${p('M30 60 q20 15 40 0', 'none', 'stroke="#0d2c52" stroke-width="3.8" stroke-linecap="round"')}
      `,
    },

    // ── Apps / Launchpad: a grid of gloss tiles ────────────────────────────
    launchpad: {
      body: ['#5d6673', '#333a45'],
      art: () => {
        const cols = [26, 43, 60, 77], rows = [26, 43, 60, 77];
        return cols.map((x) => rows.map((y) =>
          r(x - 5, y - 5, 10, 10, 2.6, ['#8fd3ff', '#ffd166', '#8ef0b8', '#ff9ecd'][(x + y) % 4])
        ).join('')).join('');
      },
    },

    // ── Safari: compass with tick marks ────────────────────────────────────
    browser: {
      body: ['#5cc4fb', '#0a63c4'],
      art: () => `
        ${c(50, 50, 33, '#ffffff')}
        ${c(50, 50, 30, '#f4fbff')}
        ${[0, 30, 60, 90, 120, 150].map((a) =>
          `<rect x="49.3" y="21" width="1.4" height="5" fill="#b9d8ec" transform="rotate(${a} 50 50)"/>`
        ).join('')}
        ${p('M50 26 L58 50 L50 74 L42 50 Z', '#f04a40')}
        ${p('M50 26 L58 50 L50 50 Z', '#c9382f')}
        ${p('M50 74 L42 50 L50 50 Z', '#ffffff')}
        ${c(50, 50, 2.6, '#0a3a63')}
      `,
    },

    // ── Chrome: three-blade pinwheel ───────────────────────────────────────
    chrome: {
      body: ['#ffffff', '#e8ecef'],
      art: () => `
        ${p('M50 20 A30 30 0 0 1 76 35 L63 57 Z', '#ea4335')}
        ${p('M76 35 A30 30 0 0 1 63 80 L37 80 L63 57 Z', '#fbbc05')}
        ${p('M63 80 A30 30 0 0 1 20 35 L37 57 Z', '#34a853')}
        ${p('M20 35 A30 30 0 0 1 50 20 L37 57 Z', '#ea4335')}
        ${c(50, 50, 14.5, '#fff')}
        ${c(50, 50, 11.5, '#4285f4')}
      `,
    },

    // ── Messages: green rounded bubble with a tail ─────────────────────────
    messages: {
      body: ['#5ce46b', '#14ac33'],
      art: () => `${p('M50 34 c-16 0 -27 10 -27 23 0 8 5 15 12 19 l-3 11 12 -6 c2 .4 4 .6 6 .6 16 0 27 -10 27 -23 0 -13 -11 -23 -27 -23 Z', '#fff')}`,
    },

    // ── Mail: envelope with a fold ─────────────────────────────────────────
    mail: {
      body: ['#4ab6ff', '#0a6fd1'],
      art: () => `
        ${r(20, 34, 60, 34, 5, '#fff')}
        ${p('M22 37 L50 56 L78 37', 'none', 'stroke="#d8e8f5" stroke-width="3" stroke-linejoin="round"')}
        ${c(74, 32, 7, '#ff453a')}
      `,
    },

    // ── Maps: folded map with a route and pin ──────────────────────────────
    maps: {
      body: ['#f4f7f0', '#dfe7d6'],
      art: () => `
        ${p('M14 24 L38 18 V80 L14 86 Z', '#b6e08a')}
        ${p('M38 18 L62 24 V86 L38 80 Z', '#f7f4e3')}
        ${p('M62 24 L86 18 V80 L62 86 Z', '#9ed4f0')}
        ${p('M24 74 C34 60 44 66 54 50 S70 34 78 30', 'none', 'stroke="#2f8fff" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="1 0"')}
        ${p('M78 18 c-6 0 -10 4 -10 10 0 7 10 16 10 16 s10 -9 10 -16 c0 -6 -4 -10 -10 -10 Z', '#ff3b30')}
        ${c(78, 28, 3.6, '#fff')}
      `,
    },

    // ── Photos: eight-petal pinwheel ───────────────────────────────────────
    gallery: {
      body: ['#fdfdfd', '#e9e9ee'],
      over: () => c(50, 50, 30, '#fff', 'opacity=".9"'),
      art: () => `${[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) =>
        ell(50, 32, 11, 17, ['#ff5f5f', '#ff9f43', '#ffd93d', '#63d471', '#3fc9c1', '#4aa3ff', '#7b6cff', '#e46bff'][i],
          `transform="rotate(${a} 50 50)"`)
      ).join('')}${c(50, 50, 9, '#fff')}`,
    },

    // ── WhatsApp: handset on a green disc ──────────────────────────────────
    whatsapp: {
      body: ['#4ee06f', '#0f9d3e'],
      art: () => `
        ${p('M50 24 a26 26 0 0 1 22 40 l5 12 -13 -5 A26 26 0 1 1 50 24 Z', 'none', 'stroke="#fff" stroke-width="4" stroke-linejoin="round"')}
        ${p('M42 40 c-2 0 -4 2 -4 5 0 8 11 19 19 19 3 0 5 -2 5 -4 l-6 -5 -4 2 -7 -8 2 -4 Z', '#fff')}
      `,
    },

    // ── Phone: handset on a white disc ─────────────────────────────────────
    phone: {
      body: ['#6ef08a', '#12b447'],
      art: () => `
        ${c(50, 50, 30, '#fff')}
        ${p('M39 36 l-5 5 c-2 2 -2 5 0 9 5 9 12 16 21 21 4 2 7 2 9 0 l5 -5 -9 -8 -4 4 c-5 -2 -10 -7 -12 -12 l4 -4 Z', '#12b447')}
      `,
    },

    // ── Instagram: rounded frame with a lens ───────────────────────────────
    instagram: {
      body: ['#f9ce34', '#ee2a7b'],
      art: () => `
        ${r(24, 24, 52, 52, 15, 'none', 'stroke="#fff" stroke-width="4"')}
        ${c(50, 50, 13, 'none', 'stroke="#fff" stroke-width="4"')}
        ${c(67, 33, 3.2, '#fff')}
      `,
    },

    // ── Calendar: a torn-off header with the real date ─────────────────────
    calendar: {
      body: ['#ffffff', '#f2f2f5'],
      art: () => `
        ${p('M0 0 H100 V27 C74 36 26 36 0 27 Z', '#ff4438')}
        ${p('M0 27 C26 36 74 36 100 27 V31 C74 40 26 40 0 31 Z', '#e63a2e')}
        ${r(30, 12, 3, 18, 1.5, '#f7f7f9')}
        ${r(67, 12, 3, 18, 1.5, '#f7f7f9')}
        <text x="50" y="76" font-family="-apple-system, Manrope, system-ui, sans-serif" font-size="46" font-weight="400" fill="#3a3a3c" text-anchor="middle"
          data-icon-date="1">1</text>
      `,
    },

    // ── Notes: ruled paper with a yellow binder ────────────────────────────
    notes: {
      body: ['#fffdf2', '#f7efc9'],
      art: () => `
        ${r(0, 0, 100, 22, 0, '#f7d774', 'clip-path="url(#clip)"')}
        ${r(0, 22, 100, 2, 0, '#e8c45a', 'clip-path="url(#clip)"')}
        ${[40, 54, 68, 82].map((y) => r(16, y, 68, 1.6, 0.8, '#d9d3b8')).join('')}
      `,
    },

    // ── Spotify: three arcs on a dark disc ─────────────────────────────────
    media: {
      body: ['#37d05a', '#12933f'],
      art: () => `
        ${c(50, 50, 30, '#101410')}
        ${p('M35 42 q17 -6 32 2', 'none', 'stroke="#2ee06a" stroke-width="4" stroke-linecap="round"')}
        ${p('M37 53 q14 -4 26 2', 'none', 'stroke="#2ee06a" stroke-width="3.4" stroke-linecap="round"')}
        ${p('M39 63 q11 -3 21 1', 'none', 'stroke="#2ee06a" stroke-width="2.8" stroke-linecap="round"')}
      `,
    },

    // ── Terminal: a dark screen with a prompt ──────────────────────────────
    terminal: {
      body: ['#3a3f47', '#15181d'],
      art: () => `
        ${r(18, 22, 64, 46, 5, '#0b0d10', 'stroke="#5a636e" stroke-width="1.2"')}
        ${c(24, 28, 1.6, '#ff5f56')}${c(30, 28, 1.6, '#ffbd2e')}${c(36, 28, 1.6, '#27c93f')}
        ${p('M27 42 l7 6 -7 6', 'none', 'stroke="#7ee787" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"')}
        ${r(38, 54, 18, 3, 1.5, '#c9d1d9')}
      `,
    },

    // ── Settings: precision gear ───────────────────────────────────────────
    settings: {
      body: ['#8e97a3', '#565e68'],
      art: () => `
        ${Array.from({ length: 8 }, (_, i) =>
          r(44.5, 8, 11, 16, 3, '#eef2f7', `transform="rotate(${i * 45} 50 50)"`)
        ).join('')}
        ${c(50, 50, 26, '#dfe4ea')}
        ${c(50, 50, 19, '#6d7681')}
        ${c(50, 50, 10, '#eef2f6')}
      `,
    },

    // ── VS Code: the ribbon mark ───────────────────────────────────────────
    devpad: {
      body: ['#3f8fe0', '#1667b8'],
      art: () => `
        ${p('M62 22 L84 34 V66 L62 78 L36 58 L24 66 L16 60 V40 L24 34 L36 42 Z', '#fff', 'opacity=".96"')}
        ${p('M62 34 L74 41 V59 L62 66 L44 50 Z', '#1667b8')}
      `,
    },

    // ── Weather: sun behind a cloud ────────────────────────────────────────
    weather: {
      body: ['#5bb8f5', '#1d6ec9'],
      art: () => `
        ${c(36, 36, 13, '#ffd166')}
        ${Array.from({ length: 8 }, (_, i) =>
          r(34.6, 16, 2.8, 7, 1.4, '#ffd166', `transform="rotate(${i * 45} 36 36)"`)
        ).join('')}
        ${p('M30 66 a12 12 0 0 1 -1 -23 a16 16 0 0 1 30 -3 a12 12 0 0 1 3 26 Z', '#ffffff')}
        ${p('M30 66 a12 12 0 0 1 -1 -23 a16 16 0 0 1 12 -7 Z', '#e8f4ff')}
      `,
    },

    // ── Games: a controller ────────────────────────────────────────────────
    games: {
      body: ['#ff6b9d', '#c62f8b'],
      art: () => `
        ${p('M28 36 h44 a14 14 0 0 1 14 14 v6 a12 12 0 0 1 -21 8 l-4 -5 h-22 l-4 5 a12 12 0 0 1 -21 -8 v-6 a14 14 0 0 1 14 -14 Z', '#fff', 'opacity=".95"')}
        ${r(30, 46, 12, 3.4, 1.7, '#c62f8b')}${r(34.3, 41.7, 3.4, 12, 1.7, '#c62f8b')}
        ${c(64, 44, 3, '#c62f8b')}${c(70, 50, 3, '#c62f8b')}
      `,
    },

    // ── Bin: a wire basket ─────────────────────────────────────────────────
    bin: {
      body: ['#c9ced6', '#8b939e'],
      art: () => `
        ${p('M34 30 H66 L62 82 H38 Z', 'url(#binmesh)', 'stroke="#6c7580" stroke-width="2" stroke-linejoin="round"')}
        ${r(30, 24, 40, 6, 3, '#6c7580')}
        ${c(50, 21, 3, '#6c7580')}
      `,
    },

    // ── About Me: portrait card ────────────────────────────────────────────
    about: {
      body: ['#7f8ea3', '#49566b'],
      art: () => `
        ${c(50, 42, 15, '#f1f5f9')}
        ${p('M26 80 c0 -14 11 -22 24 -22 s24 8 24 22 Z', '#f1f5f9')}
      `,
    },

    // ── Portfolio apps keep the family look but stay distinguishable ───────
    projects: {
      body: ['#9b7bff', '#6a4ed6'],
      art: () => `
        ${r(24, 30, 52, 40, 5, '#fff', 'opacity=".95"')}
        ${r(24, 30, 52, 8, 5, '#e4dcff')}
        ${r(33, 46, 14, 14, 2, '#8a6cf0')}${r(53, 46, 14, 6, 2, '#c9bcf5')}${r(53, 56, 14, 4, 2, '#d9d0f7')}
      `,
    },
    github: {
      body: ['#4a5058', '#22262b'],
      art: () => `${p('M50 22 c-15 0 -27 12 -27 27 0 12 8 22 19 25 1 .2 2 -.4 2 -1 v-4 c-8 2 -10 -4 -10 -4 -1 -3 -3 -4 -3 -4 -3 -2 0 -2 0 -2 3 0 5 3 5 3 3 5 8 4 10 3 .3 -2 1 -4 2 -5 -7 -1 -14 -3 -14 -14 0 -3 1 -6 3 -8 -.3 -1 -1 -4 .3 -8 0 0 3 -1 9 3 a25 25 0 0 1 13 0 c6 -4 9 -3 9 -3 1.4 4 .4 7 .2 8 2 2 3 5 3 8 0 11 -7 13 -14 14 1 1 2 3 2 6 v7 c0 .6 1 1.2 2 1 a27 27 0 0 0 19 -25 c0 -15 -12 -27 -27 -27 Z', '#fff')}`,
    },
    pulse: {
      body: ['#2fd6a0', '#149b74'],
      art: () => `${p('M20 56 h13 l7 -18 10 34 8 -22 5 8 h17', 'none', 'stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"')}`,
    },
    journey: {
      body: ['#ffb95c', '#e07b1e'],
      art: () => `${p('M28 74 C28 56 40 54 46 46 S56 28 70 26', 'none', 'stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="0.1 9"')}${c(28, 74, 6, '#fff')}${c(70, 26, 8, '#fff')}${c(70, 26, 3.6, '#e07b1e')}`,
    },
    skills: {
      body: ['#4fc3f7', '#1673c4'],
      art: () => `<text x="50" y="66" font-family="ui-monospace, SFMono-Regular, monospace" font-size="38" font-weight="600" fill="#fff" text-anchor="middle">&lt;/&gt;</text>`,
    },
    contact: {
      body: ['#6ee7a8', '#199a5f'],
      art: () => `${r(22, 34, 56, 32, 6, '#fff')}${p('M23 37 L50 55 L77 37', 'none', 'stroke="#199a5f" stroke-width="3" stroke-linejoin="round"')}`,
    },
    filemanager: {
      body: ['#4aa8f7', '#1a66c9'],
      art: () => `${p('M18 78 V26 h20 l6 8 h38 v44 a4 4 0 0 1 -4 4 H22 a4 4 0 0 1 -4 -4 Z', '#fff', 'opacity=".95"')}${p('M18 44 h64 v30 a4 4 0 0 1 -4 4 H22 a4 4 0 0 1 -4 -4 Z', '#cfe6fb')}`,
    },
  };

  // Fallback for the long tail of apps that keep their existing Fluent artwork.
  const has = (id) => Object.hasOwn(ICONS, id === 'safari' ? 'browser' : id === 'photos' ? 'gallery' : id === 'apps' ? 'launchpad' : id);
  const keyOf = (id) => (id === 'safari' ? 'browser' : id === 'photos' ? 'gallery' : id === 'apps' ? 'launchpad' : id);

  // ── composition ───────────────────────────────────────────────────────────
  function markup(id, options = {}) {
    if (!id || typeof id !== 'string') return '';
    const key = keyOf(id);
    if (!Object.hasOwn(ICONS, key)) return '';
    const def = ICONS[key];
    const size = options.size
      ? ` width="${options.size}" height="${options.size}" style="width:${options.size}px;height:${options.size}px;flex:none"`
      : ' width="100%" height="100%"';
    const clipId = uid();
    const parts = [`<svg class="mac-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"${size}>`];
    parts.push(`<defs>
      <clipPath id="clip-${clipId}"><path d="${SQUIRCLE}"/></clipPath>
      <linearGradient id="body-${clipId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${def.body[0]}"/><stop offset="1" stop-color="${def.body[1]}"/>
      </linearGradient>
      <linearGradient id="gloss-${clipId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".30"/>
        <stop offset=".46" stop-color="#fff" stop-opacity=".06"/>
        <stop offset=".62" stop-color="#fff" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="findergrad-${clipId}" x1="0" y1="0" x2=".35" y2="1">
        <stop offset="0" stop-color="#cfe8fd"/><stop offset=".45" stop-color="#5cb0f2"/><stop offset="1" stop-color="#1a6fd4"/>
      </linearGradient>
      <radialGradient id="binmesh-${clipId}" cx=".5" cy=".2" r=".9">
        <stop offset="0" stop-color="#e8edf3"/><stop offset="1" stop-color="#aab3be"/>
      </radialGradient>
    </defs>`);

    // The body, clipped to the squircle.
    parts.push(`<path d="${SQUIRCLE}" fill="url(#body-${clipId})"/>`);
    const ctx = { clip: `clip-${clipId}` };
    parts.push(`<g clip-path="url(#clip-${clipId})">${def.art ? def.art(ctx) : ''}</g>`);

    // Unclipped overhang artwork (tile-breaking detail).
    if (def.over) parts.push(`<g>${def.over(ctx)}</g>`);

    // Gloss + rim, on top of everything.
    parts.push(`<g clip-path="url(#clip-${clipId})">
        <path d="M0 0 H100 V62 C74 74 26 74 0 62 Z" fill="url(#gloss-${clipId})"/>
      </g>`);
    parts.push(`<path d="${SQUIRCLE}" fill="none" stroke="#fff" stroke-opacity=".26" stroke-width="1"/>
      <path d="${SQUIRCLE}" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="1" transform="translate(0 .6)"/>`);
    parts.push('</svg>');
    return parts.join('');
  }

  function refresh(root = document) {
    // The calendar tile carries today's number; keep it honest without a re-render.
    const today = new Date().getDate();
    root.querySelectorAll?.('text[data-icon-date]').forEach((t) => {
      if (t.textContent !== String(today)) t.textContent = String(today);
    });
  }

  window.AetherMacIcons = {
    markup,
    has,
    refresh,
    ids: Object.keys(ICONS),
    squircle: SQUIRCLE,
  };
  document.addEventListener('DOMContentLoaded', () => refresh(document), { once: true });
})();
