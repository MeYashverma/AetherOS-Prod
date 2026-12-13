// AetherOS — Portfolio applications: About Me, Projects, GitHub, Developer Pulse,
// Journey, Skills, Gallery, Contact and Notes. Personal data comes from
// window.AetherProfile (source: the yashverma-dev portfolio + GitHub API).
(() => {
  window.WindowContents = window.WindowContents || {};
  const P = window.AetherProfile;
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const link = (url, text, cls = '') => `<a class="pf-link ${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)}<i data-lucide="arrow-up-right" aria-hidden="true"></i></a>`;
  const setText = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
  const icon = (name, size = 16) => `<i data-lucide="${name}" class="pf-glyph" style="width:${size}px;height:${size}px" aria-hidden="true"></i>`;

  /* ───────────────────────── GitHub ───────────────────────── */
  const GH_USER = 'MeYashverma';
  const snapshotUrl = 'assets/profile/github-snapshot.json';
  let snapshotPromise = null;
  const loadSnapshot = () => snapshotPromise || (snapshotPromise = fetch(snapshotUrl, { cache: 'no-cache' })
    .then((r) => { if (!r.ok) throw new Error('Bundled snapshot unavailable'); return r.json(); }));
  const relativeTime = (iso) => {
    const then = Date.parse(iso);
    if (!Number.isFinite(then)) return 'date unavailable';
    const days = Math.round((Date.now() - then) / 86400000);
    if (days <= 0) return 'today';
    if (days === 1) return 'yesterday';
    if (days < 30) return days + ' days ago';
    const months = Math.round(days / 30);
    return months < 12 ? months + ' mo ago' : (months / 12).toFixed(1) + ' yr ago';
  };

  WindowContents.github = `
    <div class="pf-app pf-gh" id="pf-gh-root">
      <header class="pf-toolbar">
        <div class="pf-toolbar-title"><h2>@${GH_USER}</h2><p id="pf-gh-status" role="status">Reading GitHub…</p></div>
        <div class="pf-toolbar-actions">
          <button type="button" class="pf-btn" id="pf-gh-refresh">${icon('refresh-cw', 13)} Refresh</button>
          ${link('https://github.com/' + GH_USER, 'Open on GitHub', 'pf-link-strong')}
        </div>
      </header>
      <div class="pf-scroll">
        <section class="pf-gh-stats" id="pf-gh-stats" aria-label="GitHub profile facts"></section>
        <div class="pf-section-head"><h2>Repositories</h2><span id="pf-gh-count"></span></div>
        <div class="pf-gh-repos" id="pf-gh-repos"></div>
        <div class="pf-section-head"><h2>Recent public activity</h2><span id="pf-gh-events-status"></span></div>
        <ol class="pf-gh-events" id="pf-gh-events"></ol>
        <p class="pf-footnote" id="pf-gh-footnote"></p>
      </div>
    </div>`;

  /* ───────────────────────── Developer Pulse ───────────────────────── */
  WindowContents.pulse = `
    <div class="pf-app pf-pulse" id="pf-pulse-root">
      <header class="pf-toolbar">
        <div class="pf-toolbar-title"><h2>Developer Pulse</h2><p id="pf-pulse-status" role="status">Loading a year of contributions…</p></div>
        <div class="pf-toolbar-actions"><button type="button" class="pf-btn" id="pf-pulse-refresh">${icon('refresh-cw', 13)} Refresh</button></div>
      </header>
      <div class="pf-scroll">
        <section class="pf-pulse-hero">
          <div class="pf-pulse-number"><strong id="pf-pulse-total">—</strong><span>contributions in the last 12 months</span></div>
          <dl class="pf-pulse-facts" id="pf-pulse-facts"></dl>
        </section>
        <section class="pf-heat" aria-label="Contribution calendar">
          <div class="pf-heat-months" id="pf-heat-months" aria-hidden="true"></div>
          <div class="pf-heat-grid" id="pf-heat-grid" role="img"></div>
          <div class="pf-heat-legend" aria-hidden="true"><span>Less</span>${[0,1,2,3,4].map((l)=>`<i data-l="${l}"></i>`).join('')}<span>More</span></div>
        </section>
        <div class="pf-section-head"><h2>Language mix</h2><span>from public repository metadata</span></div>
        <div class="pf-langs" id="pf-pulse-langs"></div>
        <div class="pf-section-head"><h2>Recently pushed</h2><span id="pf-pulse-pushed"></span></div>
        <ul class="pf-pushed" id="pf-pulse-recent"></ul>
        <p class="pf-footnote" id="pf-pulse-footnote"></p>
      </div>
    </div>`;

  /* ───────────────────────── About Me ───────────────────────── */
  WindowContents.about = `
    <div class="pf-app pf-about" id="pf-about-root">
      <header class="pf-id-row">
        <img class="pf-id-avatar" src="${esc(P.identity.portrait)}" alt="Portrait of Yash Verma" width="96" height="96" decoding="async">
        <div class="pf-id-copy">
          <p class="pf-eyebrow">${esc(P.identity.location)} · ${esc(P.identity.availability)}</p>
          <h1 class="pf-id-name">${esc(P.identity.name)}</h1>
          <p class="pf-title">${esc(P.identity.role)}<span class="pf-dot">·</span>${esc(P.identity.study)}</p>
          <p class="pf-id-line"><span>${esc(P.identity.tagline)}</span><span class="pf-id-clock"><i data-lucide="clock-3" class="pf-glyph" style="width:13px;height:13px" aria-hidden="true"></i><b id="pf-local-time">--:--</b></span></p>
        </div>
        <div class="pf-id-actions">
          <button type="button" class="pf-btn pf-btn-primary" onclick="os.openWindow('projects')">${icon('folder-kanban',15)} See the work</button>
          <button type="button" class="pf-btn" onclick="os.openWindow('contact')">${icon('mail',15)} Get in touch</button>
        </div>
      </header>

      <section class="pf-strip" aria-labelledby="pf-about-gh-title">
        <div class="pf-strip-head">
          <h2 id="pf-about-gh-title">Latest from GitHub</h2>
          <span id="pf-about-gh-synced" class="pf-meta">Reading snapshot…</span>
          <button type="button" class="pf-btn pf-btn-quiet" onclick="os.openWindow('github')">${icon('github',13)} Open the app</button>
        </div>
        <div class="pf-strip-body" id="pf-about-gh">
          <p class="pf-empty">Loading the bundled GitHub snapshot…</p>
        </div>
      </section>

      <div class="pf-section-head"><h2>The short version</h2><span>02 notes</span></div>
      <div class="pf-about-grid">
        <article class="pf-card">
          <h3>How I work</h3>
          <p>Constraints are part of the design. Most of what I build runs on free infrastructure: scheduled workflows instead of servers, fallbacks instead of failure states, storage in the browser instead of a database. Apple, Stripe and Linear set the bar — simple on the surface, powerful underneath.</p>
        </article>
        <article class="pf-card">
          <h3>Right now</h3>
          <ul class="pf-list pf-list-quiet">
            <li><span>Making a browser tab behave like an operating system</span></li>
            <li><span>Teaching a small LLM to live in a sidebar</span></li>
            <li><span>Falling down a rabbit hole about a space mission or an obscure API</span></li>
            <li><span>${esc(P.cloud.league)} · ${esc(P.cloud.points)} · ${esc(P.cloud.badges)}</span></li>
          </ul>
        </article>
      </div>

      <div class="pf-section-head"><h2>Elsewhere</h2><span>${P.contact.length} links</span></div>
      <div class="pf-linkrow">${P.contact.slice(0, 8).map((c) => link(c.url, c.label)).join('')}</div>
    </div>`;

  // About → Latest from GitHub. Reads the same bundled snapshot the GitHub app
  // falls back to, so the numbers match and nothing is invented.
  os.pfRenderAboutGithub = async () => {
    // The About window is seeded open, so its DOM can mount after this is called.
    let host = document.getElementById('pf-about-gh');
    if (!host) {
      await new Promise((resolve) => {
        let tries = 0;
        const wait = setInterval(() => {
          host = document.getElementById('pf-about-gh');
          if (host || ++tries > 60) { clearInterval(wait); resolve(); }
        }, 250);
      });
      if (!host) return;
    }
    let snap;
    try { snap = await loadSnapshot(); } catch (_) { snap = null; }
    if (!document.body.contains(host)) return;
    if (!snap || !snap.radar) {
      host.innerHTML = '<p class="pf-empty">Snapshot not available offline. Open the GitHub app to retry.</p>';
      return;
    }
    const repos = (snap.radar.repos || []).slice().sort((a, b) => Date.parse(b.pushed_at || 0) - Date.parse(a.pushed_at || 0)).slice(0, 3);
    const total = (snap.pulse?.contributions || []).reduce((n, d) => n + (d.count || 0), 0);
    const synced = snap.pulse?.syncedAt || snap.radar.syncedAt;
    const since = snap.pulse?.syncedAt ? new Date(snap.pulse.syncedAt) : null;
    if (since) {
      const days = Math.max(1, Math.round((Date.now() - since.getTime()) / 86400000));
      const el = document.getElementById('pf-about-gh-synced');
      if (el) el.textContent = days <= 1 ? 'Synced today' : 'Synced ' + new Date(since).toLocaleDateString('en-GB');
    }
    host.innerHTML = `
      <div class="pf-strip-fact"><strong>${total.toLocaleString()}</strong><span>contributions in the last year</span></div>
      <div class="pf-strip-fact"><strong>${snap.radar.publicRepos ?? repos.length}</strong><span>public repositories</span></div>
      <ul class="pf-strip-repos">
        ${repos.map((r) => `<li>
          <a href="${esc(r.html_url)}" target="_blank" rel="noopener noreferrer">${esc(r.name)}</a>
          <span>${esc(r.language || 'no language')} · pushed ${esc(relativeTime(r.pushed_at))}</span>
        </li>`).join('')}
      </ul>`;
    if (window.lucide) lucide.createIcons({ root: host.parentElement || host });
  };

  /* ───────────────────────── Projects ───────────────────────── */
  const projectCard = (p, i) => `
    <article class="pf-project" data-project="${esc(p.id)}" tabindex="0" role="button" aria-label="Open ${esc(p.name)} details">
      <div class="pf-project-media">
        ${p.image
          ? `<img src="${esc(p.image)}" alt="" loading="lazy" decoding="async">`
          : `<div class="pf-project-art" data-seed="${esc(p.id)}"><span>${esc(p.name.slice(0, 2).toUpperCase())}</span></div>`}
        <span class="pf-project-status ${p.status === 'Active' || p.status === 'Live in prod' ? 'is-live' : ''}">${esc(p.status)}</span>
      </div>
      <div class="pf-project-body">
        <div class="pf-project-top"><h3>${esc(p.name)}</h3><span>${esc(p.year)}</span></div>
        <p>${esc(p.summary)}</p>
        <div class="pf-tags">${p.stack.map((s) => `<span>${esc(s)}</span>`).join('')}</div>
      </div>
      <footer class="pf-project-foot">
        <span>${esc(p.category)}</span>
        <span class="pf-project-links">
          ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">Live</a>` : ''}
          <a href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">Source</a>
        </span>
      </footer>
    </article>`;

  WindowContents.projects = `
    <div class="pf-app" id="pf-projects-root">
      <header class="pf-toolbar">
        <div class="pf-toolbar-title"><h2>Projects</h2><p>Selected work — every item links to a real repository.</p></div>
        <div class="pf-segmented" role="tablist" aria-label="Filter projects">
          ${['All', ...new Set(P.projects.map((p) => p.category))].map((c, i) => `<button type="button" role="tab" aria-selected="${i === 0}" class="pf-seg ${i === 0 ? 'is-active' : ''}" data-project-filter="${esc(c)}">${esc(c)}</button>`).join('')}
        </div>
      </header>
      <div class="pf-scroll">
        <div class="pf-grid" id="pf-project-grid">${P.projects.map(projectCard).join('')}</div>
        <div class="pf-section-head"><h2>The Lab</h2><span>experiments, not flagship work</span></div>
        <div class="pf-lab-grid">
          ${P.lab.map((l) => `<a class="pf-lab" href="${esc(l.repo)}" target="_blank" rel="noopener noreferrer">
            <span class="pf-meta">${esc(l.stack)} · ${esc(l.year)}</span>
            <strong>${esc(l.name)}</strong><p>${esc(l.note)}</p>${icon('arrow-up-right', 14)}</a>`).join('')}
        </div>
        <div class="pf-section-head"><h2>Principles</h2><span>the lab, in words</span></div>
        <div class="pf-principles">
          ${P.labPrinciples.map((x) => `<article class="pf-card pf-principle"><span class="pf-meta">${esc(x.id)} · ${esc(x.kind)}</span><h3>${esc(x.title)}</h3><p>${esc(x.detail)}</p></article>`).join('')}
        </div>
      </div>
      <div class="pf-drawer" id="pf-project-drawer" hidden aria-live="polite"></div>
    </div>`;

  /* ───────────────────────── Journey ───────────────────────── */
  WindowContents.journey = `
    <div class="pf-app pf-scroll" id="pf-journey-root">
      <header class="pf-toolbar pf-toolbar-inline"><div class="pf-toolbar-title"><h2>Journey</h2><p>Education, professional experience and the parallel systems lab.</p></div></header>
      <ol class="pf-timeline">
        ${P.journey.map((j, i) => `<li class="pf-timeline-item">
          <span class="pf-timeline-dot" aria-hidden="true"></span>
          <div class="pf-timeline-period">${esc(j.period)}<em>${esc(j.kind)}</em></div>
          <div class="pf-timeline-body">
            <h3>${esc(j.role)}</h3>
            <p class="pf-org">${esc(j.org)}</p>
            <p>${esc(j.detail)}</p>
            <div class="pf-tags">${j.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
          </div>
        </li>`).join('')}
      </ol>
      <div class="pf-section-head"><h2>Parallel track · zero-cost systems lab</h2><span>self-directed, not employment</span></div>
      <div class="pf-principles">
        ${P.labPrinciples.map((x) => `<article class="pf-card pf-principle"><span class="pf-meta">${esc(x.id)} · ${esc(x.kind)}</span><h3>${esc(x.title)}</h3><p>${esc(x.detail)}</p></article>`).join('')}
      </div>
    </div>`;

  /* ───────────────────────── Skills ───────────────────────── */
  WindowContents.skills = `
    <div class="pf-app pf-scroll" id="pf-skills-root">
      <header class="pf-toolbar pf-toolbar-inline"><div class="pf-toolbar-title"><h2>Skills</h2><p>Tools that appear in shipped work — not a claim of mastery.</p></div>
        <div class="pf-legend"><span><i class="pf-legend-dot lv-primary"></i>Daily</span><span><i class="pf-legend-dot lv-working"></i>Working</span><span><i class="pf-legend-dot lv-other"></i>Occasional</span></div>
      </header>
      <div class="pf-skill-groups">
        ${P.skills.map((g) => `<section class="pf-skill-card">
          <h3>${esc(g.group)}</h3>
          <ul class="pf-skill-list">
            ${g.items.map((s) => `<li><span class="pf-legend-dot lv-${s.level}"></span><strong>${esc(s.name)}</strong><em>${esc(s.note)}</em></li>`).join('')}
          </ul>
        </section>`).join('')}
      </div>
      <div class="pf-section-head"><h2>Use it here</h2><span>every utility app is a real implementation</span></div>
      <div class="pf-linkrow">
        <button type="button" class="pf-chip" onclick="os.openWindow('terminal')">${icon('square-terminal')} Terminal</button>
        <button type="button" class="pf-chip" onclick="os.openWindow('devpad')">${icon('file-code-2')} Dev Studio</button>
        <button type="button" class="pf-chip" onclick="os.openWindow('shadertoy')">${icon('flame')} Shader Studio</button>
        <button type="button" class="pf-chip" onclick="os.openWindow('github')">${icon('github')} GitHub</button>
        <button type="button" class="pf-chip" onclick="os.openWindow('ossradar')">${icon('git-branch')} Source explorer</button>
      </div>
    </div>`;

  /* ───────────────────────── Gallery ───────────────────────── */
  WindowContents.gallery = `
    <div class="pf-app pf-gallery" id="pf-gallery-root">
      <header class="pf-toolbar">
        <div class="pf-toolbar-title"><h2>Gallery</h2><p>Digital artwork, trips and real captures from shipped widgets.</p></div>
        <div class="pf-segmented" role="tablist" aria-label="Gallery filter">
          ${['Artwork', 'Photos', 'Builds', 'All'].map((c, i) => `<button type="button" role="tab" aria-selected="${i === 0}" class="pf-seg ${i === 0 ? 'is-active' : ''}" data-gallery-filter="${c}">${c}</button>`).join('')}
        </div>
      </header>
      <div class="pf-scroll">
        <p class="pf-meta">Artwork made in ibisPaint X. Fanart identifies the original work and is not commercial. Widget captures are from live builds.</p>
        <div class="pf-masonry" id="pf-gallery-grid"></div>
      </div>
      <div class="pf-lightbox" id="pf-gallery-lightbox" hidden>
        <button type="button" class="pf-lightbox-close" aria-label="Close image">${icon('x', 18)}</button>
        <img alt="" id="pf-lightbox-img">
        <p id="pf-lightbox-cap"></p>
      </div>
    </div>`;

  /* ───────────────────────── Contact ───────────────────────── */
  WindowContents.contact = `
    <div class="pf-app pf-contact pf-scroll" id="pf-contact-root">
      <header class="pf-contact-hero">
        <img class="pf-avatar" src="${esc(P.identity.avatar)}" alt="" width="72" height="72">
        <div>
          <h2>Let's build something weird.</h2>
          <p>${esc(P.identity.location)} · ${esc(P.identity.timezone)} — the fastest reply is Discord.</p>
        </div>
      </header>
      <div class="pf-contact-grid">
        ${P.contact.map((c) => `<a class="pf-contact-card ${c.primary ? 'is-primary' : ''}" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">
          ${icon(c.icon, 18)}
          <span><strong>${esc(c.label)}</strong><em>${esc(c.handle)}</em></span>
          <i data-lucide="arrow-up-right" class="pf-contact-go" aria-hidden="true"></i>
        </a>`).join('')}
      </div>
      <section class="pf-contact-note">
        <h3>About these links</h3>
        <p>All of these are real public profiles. Google Cloud Skills is a verified learning profile, not a certification claim. There is no contact form: this is a static site, so nothing is collected or stored on a server.</p>
        ${link(P.identity.site, 'Full portfolio')} ${link(P.identity.siteSource, 'Portfolio source')}
      </section>
    </div>`;

  /* ───────────────────────── Notes (local, persisted) ───────────────────────── */
  const NOTES_KEY = 'AetherOS_Notes_v2';
  const starterNotes = () => P.notes.map((n) => ({ ...n, local: true }));
  function loadNotes() {
    try {
      const raw = localStorage.getItem(NOTES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (_) {}
    return starterNotes();
  }
  function saveNotes(notes) {
    try { localStorage.setItem(NOTES_KEY, JSON.stringify(notes)); } catch (_) {}
  }

  WindowContents.notes = `
    <div class="pf-app pf-notes" id="pf-notes-root">
      <aside class="pf-notes-list">
        <header>
          <h2>Notes</h2>
          <button type="button" class="pf-icon-btn" id="pf-note-new" aria-label="New note" title="New note">${icon('plus', 15)}</button>
        </header>
        <ol id="pf-notes-items"></ol>
        <p class="pf-meta pf-notes-foot">Stored in this browser only. Export from the note menu.</p>
      </aside>
      <section class="pf-notes-editor">
        <input id="pf-note-title" aria-label="Note title" placeholder="Title" maxlength="120" autocomplete="off">
        <p class="pf-meta" id="pf-note-meta"></p>
        <textarea id="pf-note-body" aria-label="Note body" placeholder="Write something…" spellcheck="true"></textarea>
        <footer>
          <span id="pf-note-status" role="status"></span>
          <button type="button" class="pf-btn" id="pf-note-export">Export .md</button>
        </footer>
      </section>
    </div>`;

  window.extendOS({
    /* ── projects drawer ── */
    pfOpenProject(id) {
      const drawer = document.getElementById('pf-project-drawer');
      const project = P.projects.find((p) => p.id === id);
      if (!drawer || !project) return;
      const canDogfood = project.dogfood && window.SystemState?.windows?.[project.dogfood];
      drawer.innerHTML = `
        <div class="pf-drawer-head">
          <div><span class="pf-meta">${esc(project.category)} · ${esc(project.year)}</span><h2>${esc(project.name)}</h2></div>
          <button type="button" class="pf-icon-btn" aria-label="Close project details" onclick="os.pfCloseProject()">${icon('x', 16)}</button>
        </div>
        ${project.image ? `<img class="pf-drawer-image" src="${esc(project.image)}" alt="${esc(project.name)} capture">` : ''}
        <p class="pf-drawer-lead">${esc(project.long || project.summary)}</p>
        <div class="pf-tags">${project.stack.map((s) => `<span>${esc(s)}</span>`).join('')}</div>
        <div class="pf-drawer-links">
          ${link(project.repo, 'Repository')}
          ${project.demo ? link(project.demo, 'Live demo') : ''}
          ${canDogfood ? `<button type="button" class="pf-btn" onclick="os.pfOpenRelated('${esc(project.dogfood)}')">${icon('app-window', 14)} Related app</button>` : ''}
        </div>
        <p class="pf-drawer-note">Status: ${esc(project.status)}. Links open the real repository; nothing here is simulated.</p>`;
      drawer.hidden = false;
      requestAnimationFrame(() => drawer.classList.add('is-open'));
      if (window.lucide) lucide.createIcons({ root: drawer });
      drawer.querySelector('.pf-icon-btn')?.focus();
    },
    pfCloseProject() {
      const drawer = document.getElementById('pf-project-drawer');
      if (!drawer) return;
      drawer.classList.remove('is-open');
      setTimeout(() => { drawer.hidden = true; drawer.innerHTML = ''; }, 180);
    },
    pfOpenRelated(id) { window.winManager?.open(id); },

    // About clock, owned by the page instead of the open path: the About window is
    // seeded open at boot, so it never passes through os.openWindow('about').
    pfTickClock() {
      const clocks = document.querySelectorAll('#pf-local-time');
      if (!clocks.length) return false;
      let label;
      try {
        label = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()) + ' IST';
      } catch (_) { label = 'Unavailable'; }
      clocks.forEach((el) => { if (el.textContent !== label) el.textContent = label; });
      return true;
    },

    initPortfolio() {
      // About: GitHub strip from the bundled snapshot (safe to re-run).
      os.pfRenderAboutGithub && os.pfRenderAboutGithub();
      // About: live local time in IST. Seeded windows mount later than the DOM,
      // so poll quickly until the clock element exists, then settle to 20s.
      if (!this.pfTickClock() && !this._pfClockWait) {
        let tries = 0;
        this._pfClockWait = setInterval(() => {
          if (this.pfTickClock() || ++tries > 40) {
            clearInterval(this._pfClockWait);
            this._pfClockWait = null;
          }
        }, 250);
      }
      if (!this._pfClock) this._pfClock = setInterval(() => this.pfTickClock(), 20000);

      // Projects: filter + drawer
      const grid = document.getElementById('pf-project-grid');
      if (grid) {
        grid.addEventListener('click', (e) => {
          if (e.target.closest('a')) return;
          const card = e.target.closest('[data-project]');
          if (card) os.pfOpenProject(card.dataset.project);
        });
        grid.addEventListener('keydown', (e) => {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          const card = e.target.closest('[data-project]');
          if (card) { e.preventDefault(); os.pfOpenProject(card.dataset.project); }
        });
      }
      document.querySelectorAll('[data-project-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cat = btn.dataset.projectFilter;
          document.querySelectorAll('[data-project-filter]').forEach((b) => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-selected', String(b === btn)); });
          document.querySelectorAll('#pf-project-grid [data-project]').forEach((card) => {
            const p = P.projects.find((x) => x.id === card.dataset.project);
            const show = cat === 'All' || p?.category === cat;
            card.hidden = !show;
          });
        });
      });

      // Gallery
      this.pfRenderGallery('Artwork');

      // Contact: copy Discord handle
      document.querySelectorAll('[data-copy]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          try { await navigator.clipboard.writeText(btn.dataset.copy); btn.textContent = 'Copied'; }
          catch (_) { btn.textContent = 'Copy blocked'; }
        });
      });

      // Notes
      this.pfInitNotes();
    },

    pfRenderGallery(filter = 'Artwork') {
      const grid = document.getElementById('pf-gallery-grid');
      if (!grid) return;
      const items = filter === 'All'
        ? [...P.art.map((a) => ({ ...a, group: 'Artwork' })), ...P.gallery.map((g) => ({ ...g, group: 'Photos' }))]
        : filter === 'Artwork'
          ? P.art.map((a) => ({ ...a, group: 'Artwork', meta: a.medium }))
          : filter === 'Photos'
            ? P.gallery.filter((g) => g.category !== 'Builds').map((g) => ({ ...g, group: 'Photos', meta: g.meta }))
            : P.gallery.filter((g) => g.category === 'Builds').map((g) => ({ ...g, group: 'Builds', meta: g.meta }));
      grid.innerHTML = items.map((it) => `<figure class="pf-tile" data-full="${esc(it.file)}" data-caption="${esc(it.title)} — ${esc(it.meta || '')}">
        <img src="${esc(it.file)}" alt="${esc(it.title)}" loading="lazy" decoding="async">
        <figcaption><strong>${esc(it.title)}</strong><span>${esc(it.meta || '')}</span></figcaption>
      </figure>`).join('');
      document.querySelectorAll('[data-gallery-filter]').forEach((btn) => {
        btn.onclick = () => {
          document.querySelectorAll('[data-gallery-filter]').forEach((b) => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-selected', String(b === btn)); });
          os.pfRenderGallery(btn.dataset.galleryFilter);
        };
      });
      grid.querySelectorAll('.pf-tile').forEach((tile) => {
        tile.tabIndex = 0;
        tile.setAttribute('role', 'button');
        tile.setAttribute('aria-label', `View ${tile.dataset.caption}`);
        const open = () => os.pfOpenLightbox(tile.dataset.full, tile.dataset.caption);
        tile.addEventListener('click', open);
        tile.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
      });
    },

    pfOpenLightbox(src, caption) {
      const box = document.getElementById('pf-gallery-lightbox');
      if (!box) return;
      box.hidden = false;
      box.querySelector('img').src = src;
      box.querySelector('img').alt = caption || '';
      const cap = box.querySelector('#pf-lightbox-cap');
      if (cap) cap.textContent = caption || '';
      const close = () => { box.hidden = true; box.querySelector('img').src = ''; document.removeEventListener('keydown', onKey); };
      const onKey = (e) => { if (e.key === 'Escape') close(); };
      box.querySelector('.pf-lightbox-close').onclick = close;
      box.onclick = (e) => { if (e.target === box) close(); };
      document.addEventListener('keydown', onKey);
      box.querySelector('.pf-lightbox-close').focus();
    },

    /* ── GitHub: live public API, bundled snapshot as a labelled fallback ── */
    _pfGh: { repos: null, source: '', controller: null },

    async pfFetchGitHub(profile, repos, events) {
      os._pfGh.controller?.abort();
      const controller = new AbortController();
      os._pfGh.controller = controller;
      const timer = setTimeout(() => controller.abort(), 12000);
      const get = (path) => fetch('https://api.github.com/' + path, {
        signal: controller.signal, credentials: 'omit', headers: { Accept: 'application/vnd.github+json' },
      }).then((r) => {
        if (r.status === 403 || r.status === 429) {
          const reset = Number(r.headers.get('x-ratelimit-reset'));
          throw new Error('GitHub rate limit reached' + (reset ? ' · resets ' + new Date(reset * 1000).toLocaleTimeString() : ''));
        }
        if (!r.ok) throw new Error('GitHub request failed · HTTP ' + r.status);
        return r.json();
      });
      try {
        const [p, rs, ev] = await Promise.all([get('users/' + GH_USER), get('users/' + GH_USER + '/repos?per_page=100&sort=pushed'), get('users/' + GH_USER + '/events/public?per_page=20')]);
        clearTimeout(timer);
        if (!p || typeof p.public_repos !== 'number') throw new Error('Unexpected GitHub profile response');
        profile(p); repos(Array.isArray(rs) ? rs : []); events(Array.isArray(ev) ? ev : []);
        return 'live';
      } catch (error) {
        clearTimeout(timer);
        const snap = await loadSnapshot().catch(() => null);
        if (!snap) throw error;
        profile({ public_repos: snap.radar.publicRepos, followers: null, following: null, created_at: null, company: null, location: null });
        repos(snap.radar.repos);
        events([]);
        os._pfGh.snapshotNote = `GitHub could not be reached (${error.name === 'AbortError' ? 'request timed out' : error.message}). Showing the last snapshot synced ${new Date(snap.radar.syncedAt).toLocaleDateString()} from this site's own actions.`;
        return 'snapshot';
      }
    },

    pfRenderGitHub(state) {
      const host = document.getElementById('pf-gh-stats');
      const list = document.getElementById('pf-gh-repos');
      const status = document.getElementById('pf-gh-status');
      if (!host || !list) return;
      const p = state.profile || {};
      const facts = [
        ['Public repositories', Number.isFinite(p.public_repos) ? p.public_repos : 'unavailable'],
        ['Followers', Number.isFinite(p.followers) ? p.followers : 'unavailable'],
        ['Following', Number.isFinite(p.following) ? p.following : 'unavailable'],
        ['Account created', p.created_at ? new Date(p.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short' }) : 'unavailable'],
        ['Company', p.company || 'not public'],
        ['Location', p.location || 'not public'],
      ];
      host.innerHTML = facts.map(([k, v]) => `<div><span>${esc(k)}</span><strong>${esc(String(v))}</strong></div>`).join('');
      const repos = (state.repos || []).filter((r) => r && r.name);
      const own = repos.filter((r) => !r.fork);
      document.getElementById('pf-gh-count').textContent = repos.length ? `${own.length} original · ${repos.length - own.length} forks` : '';
      if (!repos.length) {
        list.innerHTML = `<p class="pf-empty">No repository data available. ${state.live ? 'GitHub returned an empty list.' : 'Open GitHub directly for the current list.'}</p>`;
      } else {
        list.innerHTML = repos.map((r) => `
          <article class="pf-gh-repo">
            <div class="pf-gh-repo-top">
              <a href="${esc(r.html_url || 'https://github.com/' + GH_USER + '/' + r.name)}" target="_blank" rel="noopener noreferrer">${esc(r.name)}</a>
              ${r.fork ? '<span class="pf-gh-tag">fork</span>' : ''}${r.archived ? '<span class="pf-gh-tag">archived</span>' : ''}
            </div>
            <p>${esc(r.description || 'No description provided.')}</p>
            <div class="pf-gh-repo-meta">
              ${r.language ? `<span><i class="pf-lang-dot" data-lang="${esc(r.language)}" aria-hidden="true"></i>${esc(r.language)}</span>` : ''}
              ${Number.isFinite(r.stargazers_count) ? `<span>${icon('star', 12)}${r.stargazers_count}</span>` : ''}
              ${Number.isFinite(r.forks_count) ? `<span>${icon('git-fork', 12)}${r.forks_count}</span>` : ''}
              ${r.pushed_at ? `<span>pushed ${esc(relativeTime(r.pushed_at))}</span>` : ''}
              ${r.homepage ? `<a class="pf-gh-home" href="${esc(r.homepage)}" target="_blank" rel="noopener noreferrer">site ↗</a>` : ''}
            </div>
          </article>`).join('');
      }
      if (status) {
        status.textContent = state.live
          ? `Live from the public GitHub API · ${new Date().toLocaleTimeString()}`
          : os._pfGh.snapshotNote || 'Showing the repository snapshot bundled with this site.';
      }
      const foot = document.getElementById('pf-gh-footnote');
      if (foot) foot.textContent = 'Public, unauthenticated GitHub data. Stars and push dates are reported as GitHub returns them; nothing is estimated. Private repositories are never visible here.';
      if (window.lucide) lucide.createIcons({ root: document.getElementById('pf-gh-root') || list });
    },

    pfRenderEvents(events) {
      const el = document.getElementById('pf-gh-events');
      const status = document.getElementById('pf-gh-events-status');
      if (!el) return;
      const kinds = { PushEvent: 'pushed to', WatchEvent: 'starred', CreateEvent: 'created', PullRequestEvent: 'pull request in', IssuesEvent: 'issue in', ForkEvent: 'forked', ReleaseEvent: 'released', PublicEvent: 'opened source for', IssueCommentEvent: 'commented in' };
      const rows = events.slice(0, 12).map((e) => {
        const repo = e.repo?.name || '';
        const label = kinds[e.type] || e.type.replace(/Event$/, '').toLowerCase();
        const extra = e.type === 'PushEvent' ? `${e.payload?.commits?.length || 0} commit${(e.payload?.commits?.length || 0) === 1 ? '' : 's'}` : '';
        return `<li><span class="pf-gh-event-kind">${esc(label)}</span><a href="https://github.com/${esc(repo)}" target="_blank" rel="noopener noreferrer">${esc(repo.replace(GH_USER + '/', ''))}</a><span class="pf-gh-event-meta">${esc(extra)}${extra && e.created_at ? ' · ' : ''}${e.created_at ? esc(relativeTime(e.created_at)) : ''}</span></li>`;
      });
      el.innerHTML = rows.length ? rows.join('') : '<li class="pf-empty">Public event stream unavailable. GitHub exposes roughly 90 days of events, and not every profile has any.</li>';
      if (status) status.textContent = rows.length ? 'public events only' : '';
    },

    async initGitHubApp() {
      const root = document.getElementById('pf-gh-root');
      if (!root) return;
      root.querySelector('#pf-gh-refresh').onclick = () => os.initGitHubApp();
      const state = { profile: null, repos: null, live: false };
      try {
        state.live = (await os.pfFetchGitHub(
          (p) => { state.profile = p; },
          (repos) => { state.repos = repos; },
          (events) => { state.events = events; },
        )) === 'live';
      } catch (error) {
        const status = document.getElementById('pf-gh-status');
        if (status) status.textContent = error.message + ' · open GitHub directly for current data.';
        return;
      }
      os.pfRenderGitHub(state);
      os.pfRenderEvents(state.events || []);
    },

    /* ── Developer Pulse ── */
    async initPulseApp() {
      const root = document.getElementById('pf-pulse-root');
      if (!root) return;
      root.querySelector('#pf-pulse-refresh').onclick = () => os.initPulseApp();
      const status = document.getElementById('pf-pulse-status');
      let snap = null;
      try { snap = await loadSnapshot(); } catch (_) {}
      if (!snap?.pulse?.contributions?.length) {
        if (status) status.textContent = 'Contribution data is unavailable in this build. Open GitHub for the live profile.';
        return;
      }
      const days = snap.pulse.contributions;
      const total = days.reduce((sum, d) => sum + d.count, 0);
      const best = days.reduce((a, b) => (b.count > a.count ? b : a), days[0]);
      const active = days.filter((d) => d.count > 0).length;
      const streak = (() => {
        let run = 0, max = 0;
        days.forEach((d) => { if (d.count > 0) { run++; max = Math.max(max, run); } else run = 0; });
        return max;
      })();
      setText('pf-pulse-total', total.toLocaleString());
      const facts = document.getElementById('pf-pulse-facts');
      if (facts) facts.innerHTML = [
        ['Best day', `${best.count} contributions · ${new Date(best.date + 'T12:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`],
        ['Active days', `${active} of ${days.length}`],
        ['Longest streak', `${streak} day${streak === 1 ? '' : 's'}`],
        ['Window', `${new Date(days[0].date + 'T12:00').toLocaleDateString(undefined, { year: 'numeric', month: 'short' })} → ${new Date(days.at(-1).date + 'T12:00').toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}`],
      ].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
      // Calendar: 53 week columns, Sunday-first, matching GitHub's grid.
      const grid = document.getElementById('pf-heat-grid');
      const first = new Date(days[0].date + 'T12:00');
      const pad = first.getDay();
      const cells = [...Array(pad).fill(null), ...days];
      if (grid) {
        grid.style.gridTemplateColumns = `repeat(${Math.ceil(cells.length / 7)}, 1fr)`;
        grid.innerHTML = cells.map((d) => d ? `<span class="pf-heat-cell" data-l="${d.level}" title="${d.count} contribution${d.count === 1 ? '' : 's'} on ${d.date}"></span>` : '<span class="pf-heat-cell is-pad"></span>').join('');
        grid.setAttribute('aria-label', `${total} public contributions between ${days[0].date} and ${days.at(-1).date}. Peak day ${best.count}.`);
      }
      const months = document.getElementById('pf-heat-months');
      if (months) {
        let last = '';
        months.innerHTML = cells.map((d) => {
          if (!d) return '<span></span>';
          const m = new Date(d.date + 'T12:00').toLocaleDateString(undefined, { month: 'short' });
          if (m !== last) { last = m; return `<span>${m}</span>`; }
          return '<span></span>';
        }).join('');
      }
      // Languages from repository metadata, not from guessed bytes.
      const langs = {};
      (snap.radar.repos || []).forEach((r) => { if (r.language) langs[r.language] = (langs[r.language] || 0) + 1; });
      const top = Object.entries(langs).sort((a, b) => b[1] - a[1]).slice(0, 6);
      const max = top[0]?.[1] || 1;
      const langHost = document.getElementById('pf-pulse-langs');
      if (langHost) langHost.innerHTML = top.length ? top.map(([name, n]) => `
        <div class="pf-lang-row"><span>${esc(name)}</span><div class="pf-lang-bar"><i style="width:${Math.round((n / max) * 100)}%" data-lang="${esc(name)}"></i></div><em>${n} repo${n === 1 ? '' : 's'}</em></div>`).join('')
        : '<p class="pf-empty">Language metadata is unavailable.</p>';
      const recent = (snap.radar.repos || []).filter((r) => !r.fork).sort((a, b) => (Date.parse(b.pushed_at) || 0) - (Date.parse(a.pushed_at) || 0)).slice(0, 6);
      const pushed = document.getElementById('pf-pulse-recent');
      if (pushed) pushed.innerHTML = recent.map((r) => `<li><a href="${esc(r.html_url)}" target="_blank" rel="noopener noreferrer">${esc(r.name)}</a><span>${esc(r.language || 'language unknown')} · pushed ${esc(relativeTime(r.pushed_at))}</span></li>`).join('');
      const foot = document.getElementById('pf-pulse-footnote');
      const syncedAt = new Date(snap.pulse.syncedAt);
      if (foot) foot.textContent = `Calendar and repository facts are a snapshot synced ${syncedAt.toLocaleDateString()} ${syncedAt.toLocaleTimeString()} by this site's GitHub Actions, from public data only. Open a repository for current numbers.`;
      if (status) status.textContent = `Snapshot from ${syncedAt.toLocaleDateString()} · public contributions only`;
      if (window.lucide) lucide.createIcons({ root });
    },

    /* ── Notes ── */
    _pfNotes: null,
    _pfNoteId: null,
    pfInitNotes() {
      const list = document.getElementById('pf-notes-items');
      if (!list) return;
      os._pfNotes = loadNotes();
      if (!os._pfNoteId || !os._pfNotes.some((n) => n.id === os._pfNoteId)) os._pfNoteId = os._pfNotes[0]?.id || null;
      os.pfRenderNotes();
      document.getElementById('pf-note-new').onclick = () => {
        const id = 'note-' + Date.now().toString(36);
        os._pfNotes.unshift({ id, title: 'Untitled note', body: '', updated: new Date().toISOString().slice(0, 10), local: true });
        os._pfNoteId = id;
        saveNotes(os._pfNotes);
        os.pfRenderNotes();
        document.getElementById('pf-note-title')?.focus();
      };
      const title = document.getElementById('pf-note-title');
      const body = document.getElementById('pf-note-body');
      const persist = () => {
        const note = os._pfNotes.find((n) => n.id === os._pfNoteId);
        if (!note) return;
        note.title = title.value.trim() || 'Untitled note';
        note.body = body.value;
        note.updated = new Date().toISOString().slice(0, 10);
        saveNotes(os._pfNotes);
        const status = document.getElementById('pf-note-status');
        if (status) status.textContent = 'Saved locally · ' + new Date().toLocaleTimeString();
        os.pfRenderNotes(true);
      };
      let debounce;
      const queue = () => { clearTimeout(debounce); debounce = setTimeout(persist, 320); };
      title.addEventListener('input', queue);
      body.addEventListener('input', queue);
      document.getElementById('pf-note-export').onclick = () => {
        const note = os._pfNotes.find((n) => n.id === os._pfNoteId);
        if (!note) return;
        const blob = new Blob([`# ${note.title}\n\n${note.body}\n`], { type: 'text/markdown' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${note.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase() || 'note'}.md`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      };
    },
    pfRenderNotes(keepScroll) {
      const list = document.getElementById('pf-notes-items');
      if (!list) return;
      const scroll = keepScroll ? list.scrollTop : 0;
      list.innerHTML = os._pfNotes.map((n) => `<li><button type="button" class="${n.id === os._pfNoteId ? 'is-active' : ''}" data-note="${esc(n.id)}">
        <strong>${esc(n.title)}</strong><span>${esc((n.body || '').slice(0, 64))}</span><em>${esc(n.updated)}</em></button></li>`).join('');
      list.querySelectorAll('[data-note]').forEach((btn) => {
        btn.onclick = () => { os._pfNoteId = btn.dataset.note; os.pfRenderNotes(); };
      });
      list.scrollTop = scroll;
      const note = os._pfNotes.find((n) => n.id === os._pfNoteId);
      const title = document.getElementById('pf-note-title');
      const body = document.getElementById('pf-note-body');
      const meta = document.getElementById('pf-note-meta');
      if (note && title && body) {
        if (document.activeElement !== title) title.value = note.title;
        if (document.activeElement !== body) body.value = note.body;
        if (meta) meta.textContent = `Edited ${note.updated} · stored in this browser`;
      }
      if (window.lucide) lucide.createIcons({ root: list.closest('#pf-notes-root') || list });
    }
  });

  // Windows seeded open at boot (About) skip the openWindow path, so start their
  // clock once the document exists instead of waiting for a click.
  const startAboutClock = () => {
    // initPortfolio() itself waits for the seeded window to mount.
    if (typeof window.os?.initPortfolio === 'function') window.os.initPortfolio();
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startAboutClock, { once: true });
  } else {
    setTimeout(startAboutClock, 0);
  }
})();
