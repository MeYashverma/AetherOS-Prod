// AetherOS — application identity artwork.
// "Aether Squircle": an original generated icon set. A Lucide glyph (rendered at
// boot by createIcons) sits on a procedural squircle with a two-stop vertical
// gradient, a top specular inset and a hairline rim. No third-party brand artwork
// is used for our own apps, and no font/stroke tricks pretend to be another OS.
(() => {
  // Hue + gradient anchors per app. Low saturation, two-stop vertical gradients:
  // the dock reads as one family rather than a sticker sheet.
  const themes = {
    finder:        { h: 213, s: 74, l: [64, 42], glyph: 'folder' },
    launchpad:     { h: 220, s: 8,  l: [46, 30], glyph: 'layout-grid' },
    about:         { h: 222, s: 64, l: [62, 40], glyph: 'user-round' },
    projects:      { h: 268, s: 58, l: [63, 41], glyph: 'folder-kanban' },
    github:        { h: 226, s: 10, l: [40, 26], glyph: 'github' },
    pulse:         { h: 158, s: 52, l: [52, 33], glyph: 'activity' },
    journey:       { h: 32,  s: 74, l: [62, 42], glyph: 'milestone' },
    skills:        { h: 194, s: 62, l: [56, 35], glyph: 'braces' },
    gallery:       { h: 340, s: 62, l: [62, 41], glyph: 'images' },
    contact:       { h: 146, s: 46, l: [50, 32], glyph: 'mail' },
    notes:         { h: 44,  s: 82, l: [64, 44], glyph: 'notebook-pen' },
    safari:        { h: 205, s: 78, l: [56, 35], glyph: 'compass' },
    terminal:      { h: 228, s: 14, l: [36, 22], glyph: 'code-xml' },
    settings:      { h: 220, s: 8,  l: [50, 33], glyph: 'settings-2' },
    filemanager:   { h: 40,  s: 72, l: [64, 44], glyph: 'folder-open' },
    library:       { h: 258, s: 40, l: [58, 38], glyph: 'boxes' },
    sysmon:        { h: 4,   s: 62, l: [58, 38], glyph: 'cpu' },
    taskmanager:   { h: 200, s: 34, l: [52, 34], glyph: 'list-checks' },
    focus:         { h: 16,  s: 66, l: [58, 38], glyph: 'timer' },
    media:         { h: 330, s: 58, l: [58, 38], glyph: 'music' },
    radiobrowser:  { h: 184, s: 52, l: [54, 34], glyph: 'radio-tower' },
    winamp:        { h: 288, s: 40, l: [54, 35], glyph: 'disc-3' },
    stickers:      { h: 300, s: 52, l: [60, 40], glyph: 'smile' },
    photobooth:    { h: 260, s: 36, l: [56, 37], glyph: 'aperture' },
    synthstudio:   { h: 316, s: 46, l: [56, 36], glyph: 'audio-lines' },
    chiptune:      { h: 24,  s: 70, l: [60, 40], glyph: 'grid-3x3' },
    devpad:        { h: 208, s: 54, l: [54, 35], glyph: 'file-code-2' },
    kanban:        { h: 216, s: 46, l: [56, 37], glyph: 'square-kanban' },
    codeplay:      { h: 188, s: 50, l: [52, 33], glyph: 'play' },
    shadertoy:     { h: 12,  s: 66, l: [58, 37], glyph: 'flame' },
    ossradar:      { h: 252, s: 12, l: [42, 28], glyph: 'git-branch' },
    wikiboard:     { h: 174, s: 44, l: [50, 32], glyph: 'network' },
    photopea:      { h: 234, s: 46, l: [53, 34], glyph: 'layers' },
    whiteboard:    { h: 168, s: 36, l: [50, 32], glyph: 'pen-tool' },
    browser:       { h: 210, s: 60, l: [55, 35], glyph: 'globe' },
    feed:          { h: 28,  s: 72, l: [60, 40], glyph: 'rss' },
    aetherbridge:  { h: 262, s: 40, l: [55, 36], glyph: 'share-2' },
    aetherlink:    { h: 300, s: 42, l: [58, 38], glyph: 'link-2' },
    presence:      { h: 240, s: 38, l: [56, 37], glyph: 'user-check' },
    weather:       { h: 202, s: 58, l: [56, 36], glyph: 'cloud-sun' },
    earthpulse:    { h: 188, s: 48, l: [50, 32], glyph: 'earth' },
    spacexhub:     { h: 344, s: 44, l: [56, 36], glyph: 'rocket' },
    stellarium:    { h: 238, s: 42, l: [50, 32], glyph: 'orbit' },
    georadar:      { h: 152, s: 40, l: [46, 30], glyph: 'compass' },
    worldfactbook: { h: 206, s: 50, l: [52, 34], glyph: 'flag' },
    worldmuseums:  { h: 36,  s: 56, l: [56, 37], glyph: 'landmark' },
    gutendex:      { h: 212, s: 32, l: [48, 31], glyph: 'book-open' },
    wayback:       { h: 268, s: 22, l: [46, 30], glyph: 'history' },
    iss:           { h: 246, s: 26, l: [44, 29], glyph: 'satellite' },
    nasa:          { h: 220, s: 34, l: [46, 30], glyph: 'telescope' },
    globe:         { h: 196, s: 34, l: [48, 31], glyph: 'plane' },
    market:        { h: 142, s: 38, l: [46, 30], glyph: 'trending-up' },
    games:         { h: 280, s: 40, l: [54, 35], glyph: 'gamepad-2' },
    ytchtv:        { h: 350, s: 40, l: [52, 33], glyph: 'tv' },
    memes:         { h: 46,  s: 50, l: [54, 35], glyph: 'image' },
    anime:         { h: 328, s: 44, l: [56, 36], glyph: 'sparkles' },
    manga:         { h: 306, s: 38, l: [54, 35], glyph: 'book-open-text' },
    entityscanner: { h: 166, s: 34, l: [48, 31], glyph: 'scan' },
    floor796:      { h: 216, s: 26, l: [46, 30], glyph: 'building-2' },
    wplace:        { h: 70,  s: 46, l: [50, 33], glyph: 'paintbrush' },
    launchpad:     { h: 220, s: 8,  l: [46, 30], glyph: 'layout-grid' },
    // Non-window shell surfaces.
    apps:          { h: 220, s: 8,  l: [46, 30], glyph: 'layout-grid' },
    trash:         { h: 214, s: 6,  l: [40, 26], glyph: 'trash-2' }
  };

  function hashHue(id) {
    return [...String(id)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 0);
  }
  function themeFor(id) {
    const key = id === 'music' ? 'media' : id;
    if (themes[key]) return themes[key];
    return { h: hashHue(id), s: 34, l: [50, 32], glyph: 'app-window' };
  }
  const hueFor = (id) => themeFor(id).h;
  const iconStyle = (id) => `--app-hue:${themeFor(id).h}`;

  // The tile is a SVG squircle; the glyph is a Lucide placeholder centred on it.
  // `data-aether-icon` lets the shell re-hydrate placeholders after re-render.
  function markup(id, options = {}) {
    if (!id) return '';
    const theme = themeFor(id);
    const [l0, l1] = theme.l;
    const size = options.size || 0; // 0 = fill the container
    const style = size ? ` style="--aether-icon-size:${size}px"` : '';
    return `<span class="aether-icon" data-aether-icon="${String(id).replace(/[^a-z0-9-]/gi, '')}"${style} aria-hidden="true">
      <span class="aether-icon-tile" style="--tile-h:${theme.h};--tile-s:${theme.s}%;--tile-l0:${l0}%;--tile-l1:${l1}%"></span>
      <i data-lucide="${theme.glyph}" class="aether-icon-glyph"></i>
    </span>`;
  }

  // A plain icon (no tile) for inline text/identity use: e.g. window titles.
  function plain(id, size = 16) {
    const theme = themeFor(id);
    return `<i data-lucide="${theme.glyph}" class="aether-plain-icon" style="width:${size}px;height:${size}px" aria-hidden="true"></i>`;
  }

  function refresh(root = document) {
    if (!window.lucide) return;
    try { lucide.createIcons({ root }); } catch (_) {}
  }

  // createIcons() is synchronous and idempotent for placeholders.
  window.AetherIcons = {
    themes,
    has: (id) => Boolean(themes[id]) || id === 'music',
    glyphFor: (id) => themeFor(id).glyph,
    hueFor,
    iconStyle,
    themeFor,
    markup,
    plain,
    refresh,
    isGenerated: (id) => Boolean(themes[id === 'music' ? 'media' : id])
  };
})();
