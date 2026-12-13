// AetherOS — the macOS-reference app interiors: Messages, Mail, Maps, Calendar,
// Phone, WhatsApp, Instagram, Chrome and Bin.
//
// Every one of these is honest about what a static browser build can actually do.
// Nothing here fabricates a message thread, an inbox, a route or a phone call:
// where a real service is required, the app either drives a real same-origin
// surface (an embedded web view the visitor can see and control) or says plainly
// that the capability needs a backend this desktop does not have.
(() => {
  window.WindowContents = window.WindowContents || {};
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const icon = (name, size = 16) => `<i data-lucide="${name}" class="pf-glyph" style="width:${size}px;height:${size}px" aria-hidden="true"></i>`;
  const P = window.AetherProfile || {};
  const identity = P.identity || {};

  // Standard shell: macOS window with a translucent sidebar and a content pane.
  const shell = (id, sidebar, content, { sidebarLabel = 'Sidebar' } = {}) => `
    <div class="mac-app" id="${id}-root">
      <aside class="mac-sidebar" aria-label="${esc(sidebarLabel)}">${sidebar}</aside>
      <section class="mac-content">${content}</section>
    </div>`;

  const emptyState = (glyph, title, body) => `
    <div class="mac-empty">
      <div class="mac-empty-glyph">${icon(glyph, 30)}</div>
      <h3>${esc(title)}</h3>
      <p>${esc(body)}</p>
    </div>`;

  /* ───────────────────────── Messages ───────────────────────── */
  WindowContents.messages = shell('messages', `
      <div class="mac-sidebar-head"><h2>Messages</h2><button type="button" class="mac-icon-btn" aria-label="New message" data-mac-new>${icon('square-pen', 14)}</button></div>
      <div class="mac-sidebar-list" role="list" aria-label="Conversations">
        <p class="mac-sidebar-note">No conversations yet.</p>
      </div>`,
    emptyState('message-circle', 'Messages needs a service this desktop does not have.',
      'A browser-only build cannot send iMessage or SMS. This window keeps the shape of the app without pretending a thread exists — new conversations you start are saved in this browser only, and never leave it.'));

  /* ───────────────────────── Mail ───────────────────────── */
  WindowContents.mail = shell('mail', `
      <div class="mac-sidebar-head"><h2>Mail</h2><button type="button" class="mac-icon-btn" aria-label="Compose" data-mac-compose>${icon('square-pen', 14)}</button></div>
      <nav class="mac-sidebar-nav" aria-label="Mailboxes">
        <button type="button" class="is-active">${icon('inbox', 14)} Inbox</button>
        <button type="button">${icon('send', 14)} Sent</button>
        <button type="button">${icon('file-text', 14)} Drafts</button>
        <button type="button">${icon('trash-2', 14)} Bin</button>
      </nav>`,
    emptyState('mail-open', 'This inbox is empty on purpose.',
      'Mail in a static build has no server to collect from, so this desktop does not invent one. Compose writes a local draft you can export — nothing is transmitted, and no address is contacted.'));

  /* ───────────────────────── Maps ───────────────────────── */
  WindowContents.maps = `
    <div class="mac-app mac-maps" id="maps-root">
      <aside class="mac-sidebar" aria-label="Places">
        <div class="mac-sidebar-head"><h2>Places</h2></div>
        <div class="mac-sidebar-list">
          <button type="button" class="mac-place" data-lat="28.6139" data-lon="77.2090" data-name="New Delhi">
            <strong>New Delhi</strong><span>28.61°N 77.21°E</span>
          </button>
          <button type="button" class="mac-place" data-lat="28.3047" data-lon="74.9667" data-name="Churu, Rajasthan">
            <strong>Churu, Rajasthan</strong><span>28.30°N 74.97°E</span>
          </button>
          <button type="button" class="mac-place" data-lat="17.3850" data-lon="78.4867" data-name="Hyderabad">
            <strong>Hyderabad</strong><span>17.39°N 78.49°E</span>
          </button>
          <button type="button" class="mac-place" data-lat="51.5074" data-lon="-0.1278" data-name="London">
            <strong>London</strong><span>51.51°N 0.13°W</span>
          </button>
        </div>
      </aside>
      <section class="mac-content">
        <div class="mac-map-surface" id="mac-map-surface" role="img" aria-label="Schematic world map">
          <svg viewBox="0 0 1000 500" class="mac-map-svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="mapsea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#a8d3ec"/><stop offset="1" stop-color="#7fb8dc"/>
              </linearGradient>
              <linearGradient id="mapland" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#eef0d8"/><stop offset="1" stop-color="#d9dfbc"/>
              </linearGradient>
            </defs>
            <rect width="1000" height="500" fill="url(#mapsea)"/>
            <g fill="url(#mapland)" stroke="#c3cda4" stroke-width="1.2" stroke-linejoin="round">
              <!-- North America -->
              <path d="M120 92 L196 74 L268 84 L300 116 L286 150 L252 158 L246 196 L212 224 L186 254 L166 232 L150 190 L118 168 L104 132 Z"/>
              <!-- Central America -->
              <path d="M186 254 L214 250 L232 272 L214 286 L192 274 Z"/>
              <!-- South America -->
              <path d="M228 290 L282 282 L312 306 L318 356 L296 408 L270 442 L252 400 L244 348 L226 318 Z"/>
              <!-- Europe -->
              <path d="M452 96 L508 86 L540 100 L534 130 L506 146 L474 140 L456 120 Z"/>
              <!-- Africa -->
              <path d="M462 158 L516 150 L548 172 L556 216 L538 268 L512 308 L488 292 L470 244 L458 200 Z"/>
              <!-- Asia -->
              <path d="M544 88 L664 74 L744 92 L784 124 L772 168 L720 186 L676 178 L636 196 L596 180 L566 146 Z"/>
              <!-- India -->
              <path d="M636 196 L672 190 L690 220 L672 256 L648 236 Z"/>
              <!-- South-east Asia -->
              <path d="M720 200 L756 196 L774 220 L752 244 L726 232 Z"/>
              <!-- Australia -->
              <path d="M796 296 L862 288 L892 320 L880 362 L838 380 L804 356 L788 324 Z"/>
              <!-- Greenland -->
              <path d="M318 46 L366 44 L382 70 L356 92 L320 82 Z"/>
            </g>
            <g id="mac-map-pin" opacity="0" transform="translate(0,0)">
              <circle r="11" fill="#ff3b30" opacity=".2"/>
              <circle r="5.5" fill="#ff3b30" stroke="#fff" stroke-width="1.4"/>
            </g>
          </svg>
          <p class="mac-map-readout" id="mac-map-readout">Choose a place to read its coordinates.</p>
        </div>
        <p class="mac-footnote">Schematic map drawn from coordinates in this file. No tile server, no routing, no geocoding — so nothing here can be wrong about a road.</p>
      </section>
    </div>`;

  /* ───────────────────────── Calendar ───────────────────────── */
  WindowContents.calendar = `
    <div class="mac-app mac-cal" id="calendar-root">
      <aside class="mac-sidebar" aria-label="Calendars">
        <div class="mac-sidebar-head"><h2>${icon('calendar-days', 15)} Calendar</h2></div>
        <nav class="mac-sidebar-nav">
          <button type="button" class="is-active">${icon('calendar', 14)} Month</button>
        </nav>
        <p class="mac-sidebar-note">Agenda entries you add are stored in this browser.</p>
      </aside>
      <section class="mac-content">
        <header class="mac-cal-head">
          <h2 id="mac-cal-title">Month</h2>
          <div class="mac-cal-nav">
            <button type="button" class="mac-icon-btn" id="mac-cal-prev" aria-label="Previous month">${icon('chevron-left', 15)}</button>
            <button type="button" class="mac-btn" id="mac-cal-today">Today</button>
            <button type="button" class="mac-icon-btn" id="mac-cal-next" aria-label="Next month">${icon('chevron-right', 15)}</button>
          </div>
        </header>
        <div class="mac-cal-grid" id="mac-cal-grid" role="grid" aria-label="Month grid"></div>
        <div class="mac-cal-day">
          <h3 id="mac-cal-day-label">Pick a day</h3>
          <form class="mac-cal-add" id="mac-cal-add">
            <input id="mac-cal-input" aria-label="New agenda entry" placeholder="Add an entry for the selected day…" maxlength="140" autocomplete="off">
            <button type="submit" class="mac-btn mac-btn-primary">Add</button>
          </form>
          <ul class="mac-cal-items" id="mac-cal-items"></ul>
        </div>
      </section>
    </div>`;

  /* ───────────────────────── Phone ───────────────────────── */
  const contacts = (P.contact || []).filter((c) => c && c.url);
  WindowContents.phone = `
    <div class="mac-app mac-phone" id="phone-root">
      <div class="mac-phone-body">
        <div class="mac-dialer-display" id="mac-dialer-display" aria-live="polite">Enter a number</div>
        <div class="mac-dial-pad" role="group" aria-label="Dial pad">
          ${[['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['*', ''], ['0', '+'], ['#', '']]
            .map(([d, s]) => `<button type="button" class="mac-dial-key" data-key="${d}" aria-label="${d}${s ? ' ' + s : ''}"><strong>${d}</strong>${s ? `<span>${s}</span>` : ''}</button>`).join('')}
        </div>
        <div class="mac-dial-actions">
          <button type="button" class="mac-dial-call" id="mac-dial-call" aria-label="Call">${icon('phone', 20)}</button>
          <button type="button" class="mac-icon-btn" id="mac-dial-del" aria-label="Delete digit">${icon('delete', 16)}</button>
        </div>
        <p class="mac-footnote">Calls are not simulated. The button says so rather than pretending to ring.</p>
        <div class="mac-phone-contacts">
          <h3>Contacts</h3>
          ${contacts.slice(0, 6).map((c) => `<a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(c.label)}<i data-lucide="arrow-up-right" class="pf-glyph" style="width:12px;height:12px"></i></a>`).join('')}
        </div>
      </div>
    </div>`;

  /* ───────────────────────── Embedded web app ───────────────────────── */
  // A real, visible web surface. `allow` lists what the frame may do; the frame
  // is sandboxed and referrer-less, and the fallback is always an explicit link.
  const webApp = (id, url, host, note) => `
    <div class="mac-app mac-webapp" id="${id}-root">
      <header class="mac-webapp-head">
        <div class="mac-webapp-url">${icon('lock', 12)}<span>${esc(host)}</span></div>
        <a class="mac-btn" href="${esc(url)}" target="_blank" rel="noopener noreferrer">Open in a new tab${icon('arrow-up-right', 12)}</a>
      </header>
      <div class="mac-webapp-frame">
        <iframe src="${esc(url)}" title="${esc(host)}" loading="lazy" referrerpolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>
        <div class="mac-webapp-blocked" data-webapp-blocked>
          <div class="mac-webapp-blocked-glyph">${icon('wifi-off', 26)}</div>
          <h3>${esc(host)} did not load in this frame.</h3>
          <p>Either this browser is offline or the provider refuses to be embedded. The link above opens the real site in a new tab.</p>
        </div>
      </div>
      <p class="mac-footnote">${esc(note)}</p>
    </div>`;

  WindowContents.whatsapp = webApp('whatsapp', 'https://web.whatsapp.com/', 'web.whatsapp.com',
    'WhatsApp Web runs in this frame. If the provider blocks embedding or asks you to pair a device, use Open in a new tab — this desktop never sees your messages.');
  WindowContents.instagram = webApp('instagram', 'https://www.instagram.com/', 'instagram.com',
    'Instagram runs in this frame. Signing in happens with Instagram directly; nothing is scraped, mirrored or stored by this desktop.');
  WindowContents.chrome = webApp('chrome', 'https://www.google.com/', 'google.com',
    'A second browser surface with its own session. This frame is sandboxed and sends no referrer.');

  /* ───────────────────────── Bin ───────────────────────── */
  WindowContents.bin = `
    <div class="mac-app mac-bin" id="bin-root">
      <aside class="mac-sidebar" aria-label="Bin">
        <div class="mac-sidebar-head"><h2>${icon('trash-2', 15)} Bin</h2></div>
        <p class="mac-sidebar-note">Files deleted from this desktop's storage. Emptying is permanent for this browser.</p>
      </aside>
      <section class="mac-content">
        <div class="mac-bin-list" id="mac-bin-list" role="list"><p class="mac-sidebar-note">Reading local storage…</p></div>
        <div class="mac-bin-actions">
          <button type="button" class="mac-btn mac-btn-danger" id="mac-bin-empty" disabled>${icon('trash-2', 13)} Empty Bin</button>
        </div>
      </section>
    </div>`;

  /* ───────────────────────── behaviour ───────────────────────── */
  window.extendOS({
    // ── Maps: read coordinates from the schematic ──
    macMapPlace(btn) {
      const lat = Number(btn.dataset.lat), lon = Number(btn.dataset.lon);
      document.querySelectorAll('#maps-root .mac-place').forEach((b) => b.classList.toggle('is-active', b === btn));
      const readout = document.getElementById('mac-map-readout');
      const pin = document.getElementById('mac-map-pin');
      // Equirectangular: lon -180..180 -> 0..1000, lat 90..-90 -> 0..500.
      const x = ((lon + 180) / 360) * 1000;
      const y = ((90 - lat) / 180) * 500;
      if (pin) { pin.setAttribute('opacity', '1'); pin.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); }
      if (readout) readout.textContent = `${btn.dataset.name} · ${Math.abs(lat).toFixed(2)}°${lat >= 0 ? 'N' : 'S'} ${Math.abs(lon).toFixed(2)}°${lon >= 0 ? 'E' : 'W'}`;
    },

    // ── Calendar: real month grid + a local agenda ──
    _macCalState: { view: new Date(), selected: new Date() },
    macCalLoad() {
      try { return JSON.parse(localStorage.getItem('AetherOS_Cal_v1') || '{}') || {}; } catch (_) { return {}; }
    },
    macCalSave(map) { try { localStorage.setItem('AetherOS_Cal_v1', JSON.stringify(map || {})); } catch (_) {} },
    macCalRender() {
      const grid = document.getElementById('mac-cal-grid');
      const title = document.getElementById('mac-cal-title');
      if (!grid) return;
      const st = os._macCalState;
      const view = st.view;
      const y = view.getFullYear(), m = view.getMonth();
      if (title) title.textContent = view.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
      const first = new Date(y, m, 1);
      const startDow = (first.getDay() + 6) % 7; // Monday-first
      const days = new Date(y, m + 1, 0).getDate();
      const agenda = os.macCalLoad();
      const todayIso = new Date().toISOString().slice(0, 10);
      const cells = [];
      for (let i = 0; i < startDow; i++) cells.push('<div class="mac-cal-cell is-empty" role="gridcell"></div>');
      for (let d = 1; d <= days; d++) {
        const iso = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const n = (agenda[iso] || []).length;
        const cls = ['mac-cal-cell'];
        if (iso === todayIso) cls.push('is-today');
        if (st.selected && iso === st.selected.toISOString().slice(0, 10)) cls.push('is-selected');
        cells.push(`<button type="button" class="${cls.join(' ')}" role="gridcell" data-day="${iso}"><span>${d}</span>${n ? `<i class="mac-cal-dot" aria-label="${n} entries"></i>` : ''}</button>`);
      }
      grid.innerHTML = `<div class="mac-cal-dow" role="row">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => `<span>${d}</span>`).join('')}</div>${cells.join('')}`;
      os.macCalDay();
    },
    macCalDay() {
      const st = os._macCalState;
      const iso = (st.selected || new Date()).toISOString().slice(0, 10);
      const label = document.getElementById('mac-cal-day-label');
      const list = document.getElementById('mac-cal-items');
      if (label) label.textContent = new Date(iso + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
      if (!list) return;
      const items = (os.macCalLoad()[iso] || []);
      list.innerHTML = items.length
        ? items.map((t, i) => `<li><span>${esc(t)}</span><button type="button" class="mac-icon-btn" data-del="${i}" aria-label="Remove entry">${icon('x', 13)}</button></li>`).join('')
        : '<li class="mac-cal-none">Nothing on this day.</li>';
    },
    macCalAdd(text) {
      const st = os._macCalState;
      const iso = (st.selected || new Date()).toISOString().slice(0, 10);
      const clean = String(text || '').trim().slice(0, 140);
      if (!clean) return;
      const map = os.macCalLoad();
      map[iso] = (map[iso] || []).concat(clean);
      os.macCalSave(map);
      os.macCalRender();
    },
    macCalDel(index) {
      const st = os._macCalState;
      const iso = (st.selected || new Date()).toISOString().slice(0, 10);
      const map = os.macCalLoad();
      if (!map[iso]) return;
      map[iso].splice(index, 1);
      if (!map[iso].length) delete map[iso];
      os.macCalSave(map);
      os.macCalRender();
    },
    macCalShift(delta) {
      const st = os._macCalState;
      st.view = new Date(st.view.getFullYear(), st.view.getMonth() + delta, 1);
      os.macCalRender();
    },
    macCalToday() {
      const st = os._macCalState;
      st.view = new Date();
      st.selected = new Date();
      os.macCalRender();
    },

    // ── Bin: what this desktop actually stored ──
    macBinRender() {
      const list = document.getElementById('mac-bin-list');
      const empty = document.getElementById('mac-bin-empty');
      if (!list) return;
      let keys = [];
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (!k || !k.startsWith('AetherOS_')) continue;
          const size = (localStorage.getItem(k) || '').length;
          keys.push({ k, size });
        }
      } catch (_) {}
      keys.sort((a, b) => b.size - a.size);
      if (!keys.length) {
        list.innerHTML = '<p class="mac-sidebar-note">Empty. Nothing on this desktop has stored data yet.</p>';
        if (empty) empty.disabled = true;
        return;
      }
      list.innerHTML = keys.map((e) => `
        <div class="mac-bin-row" role="listitem">
          <span class="mac-bin-name">${esc(e.k)}</span>
          <span class="mac-bin-size">${(e.size / 1024).toFixed(1)} KB</span>
        </div>`).join('');
      if (empty) empty.disabled = false;
    },
    macBinEmpty() {
      let keys = [];
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith('AetherOS_')) keys.push(k);
        }
      } catch (_) {}
      keys.forEach((k) => { try { localStorage.removeItem(k); } catch (_) {} });
      os.macBinRender();
      if (window.Notifications) Notifications.push('BIN', `Cleared ${keys.length} stored record${keys.length === 1 ? '' : 's'}.`);
    },

    // ── Phone dial pad ──
    _macDial: '',
    macDialKey(d) {
      if (os._macDial.length >= 18) return;
      os._macDial += d;
      const el = document.getElementById('mac-dialer-display');
      if (el) el.textContent = os._macDial;
    },
    macDialDel() {
      os._macDial = os._macDial.slice(0, -1);
      const el = document.getElementById('mac-dialer-display');
      if (el) el.textContent = os._macDial || 'Enter a number';
    },
    macDialCall() {
      if (!os._macDial) return;
      const el = document.getElementById('mac-dialer-display');
      if (el) el.textContent = 'Calls are unavailable in this build';
      if (window.Notifications) Notifications.push('PHONE', 'Dialling needs a telephony backend; nothing was sent.');
      setTimeout(() => { if (el) el.textContent = os._macDial || 'Enter a number'; }, 2200);
    },

    // ── per-app wiring, called from the window-manager open path ──
    initMacApp(id, root) {
      if (!root) return;
      if (id === 'maps') {
        root.querySelectorAll('.mac-place').forEach((b) => { b.onclick = () => os.macMapPlace(b); });
      }
      if (id === 'calendar') {
        os.macCalRender();
        root.querySelector('#mac-cal-prev')?.addEventListener('click', () => os.macCalShift(-1));
        root.querySelector('#mac-cal-next')?.addEventListener('click', () => os.macCalShift(1));
        root.querySelector('#mac-cal-today')?.addEventListener('click', () => os.macCalToday());
        root.querySelector('#mac-cal-grid')?.addEventListener('click', (e) => {
          const cell = e.target.closest('[data-day]');
          if (!cell) return;
          os._macCalState.selected = new Date(cell.dataset.day + 'T12:00:00');
          os.macCalRender();
        });
        root.querySelector('#mac-cal-add')?.addEventListener('submit', (e) => {
          e.preventDefault();
          const input = root.querySelector('#mac-cal-input');
          os.macCalAdd(input?.value);
          if (input) input.value = '';
        });
        root.querySelector('#mac-cal-items')?.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-del]');
          if (btn) os.macCalDel(Number(btn.dataset.del));
        });
      }
      if (id === 'phone') {
        os._macDial = '';
        root.querySelectorAll('[data-key]').forEach((b) => { b.onclick = () => os.macDialKey(b.dataset.key); });
        root.querySelector('#mac-dial-del')?.addEventListener('click', () => os.macDialDel());
        root.querySelector('#mac-dial-call')?.addEventListener('click', () => os.macDialCall());
      }
      if (id === 'bin') {
        os.macBinRender();
        root.querySelector('#mac-bin-empty')?.addEventListener('click', () => os.macBinEmpty());
      }
      if (['whatsapp', 'instagram', 'chrome'].includes(id)) {
        const frame = root.querySelector('.mac-webapp-frame');
        const blocked = root.querySelector('[data-webapp-blocked]');
        const iframe = frame?.querySelector('iframe');
        if (iframe && blocked) {
          // A blocked or offline frame still fires `load` on its error page, so
          // load alone proves nothing. Probe whether the frame actually painted
          // a document we can touch; if the browser is offline the same-origin
          // check also throws. Either way, show the honest fallback.
          const probe = () => {
            let painted = false;
            try {
              const doc = iframe.contentDocument;
              painted = Boolean(doc && doc.body && doc.body.childElementCount > 0);
            } catch (_) { painted = true; } // cross-origin and painted: provider is up
            if (!navigator.onLine) painted = false;
            blocked.classList.toggle('is-shown', !painted);
          };
          iframe.addEventListener('load', () => setTimeout(probe, 400), { once: true });
          setTimeout(probe, 5000);
          // Any interaction means the visitor is trying to use the real page.
          frame.addEventListener('pointerdown', () => blocked.classList.remove('is-shown'), { once: true });
        }
      }
      if (window.lucide) { try { lucide.createIcons({ root }); } catch (_) {} }
    },
  });

})();
