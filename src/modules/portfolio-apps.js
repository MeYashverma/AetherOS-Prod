// AetherOS — Portfolio applications: About Me, Projects, GitHub, Developer Pulse,
// Journey, Skills, Gallery, Contact and Notes. Personal data comes from
// window.AetherProfile (source: the yashverma-dev portfolio + GitHub API).
(() => {
  window.WindowContents = window.WindowContents || {};
  const P = window.AetherProfile;
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const link = (url, text, cls = '') => `<a class="pf-link ${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)}<i data-lucide="arrow-up-right" aria-hidden="true"></i></a>`;
  const icon = (name, size = 16) => `<i data-lucide="${name}" class="pf-glyph" style="width:${size}px;height:${size}px" aria-hidden="true"></i>`;

  /* ───────────────────────── About Me ───────────────────────── */
  WindowContents.about = `
    <div class="pf-app pf-about" id="pf-about-root">
      <div class="pf-about-hero">
        <div class="pf-about-copy">
          <p class="pf-eyebrow">${esc(P.identity.location)} · ${esc(P.identity.availability)}</p>
          <h1 class="pf-display">${esc(P.identity.name)}</h1>
          <p class="pf-title">${esc(P.identity.role)}<span class="pf-dot">·</span>${esc(P.identity.study)}</p>
          <p class="pf-story">${esc(P.identity.tagline)}</p>
          <p class="pf-story pf-story-soft">${esc(P.identity.summary)}</p>
          <div class="pf-actions">
            <button type="button" class="pf-btn pf-btn-primary" onclick="os.openWindow('projects')">${icon('folder-kanban',15)} See the work</button>
            <button type="button" class="pf-btn" onclick="os.openWindow('contact')">${icon('mail',15)} Get in touch</button>
          </div>
          <dl class="pf-facts">
            <div><dt>From</dt><dd>${esc(P.identity.origin)}</dd></div>
            <div><dt>Now</dt><dd>Delhi, India — IST</dd></div>
            <div><dt>Local time</dt><dd id="pf-local-time">--:--</dd></div>
            <div><dt>Building</dt><dd>AetherOS, this desktop</dd></div>
          </dl>
        </div>
        <figure class="pf-portrait">
          <img src="${esc(P.identity.portrait)}" alt="Portrait of Yash Verma" width="720" height="720" decoding="async">
          <figcaption><span>${esc(P.identity.handle)}</span><span>ENGINEERING × DESIGN</span></figcaption>
        </figure>
      </div>

      <div class="pf-section-head"><h2>The short version</h2><span>03 notes</span></div>
      <div class="pf-about-grid">
        <article class="pf-card pf-card-tall">
          <h3>How I work</h3>
          <p>Constraints are part of the design, not something to hide behind a loading animation. Most of what I build has to run on free infrastructure: scheduled workflows instead of servers, fallbacks instead of failure states, storage that lives in the browser instead of a database.</p>
          <p>Apple, Stripe, Linear and Vercel influence how I think about software: simple on the surface, powerful underneath, designed with intention.</p>
        </article>
        <article class="pf-card">
          <h3>What I'm into</h3>
          <ul class="pf-list">
            ${P.interests.slice(0, 5).map((i) => `<li><strong>${esc(i.title)}</strong><span>${esc(i.meta)}</span></li>`).join('')}
          </ul>
        </article>
        <article class="pf-card">
          <h3>Right now</h3>
          <ul class="pf-list pf-list-quiet">
            <li><span>Slowly redrawing an old sketch</span></li>
            <li><span>Falling down a rabbit hole about a space mission or an obscure API</span></li>
            <li><span>Making a browser tab behave like an operating system</span></li>
            <li><span>Teaching a small LLM to live in a sidebar</span></li>
          </ul>
        </article>
        <article class="pf-card pf-card-wide">
          <div class="pf-card-row">
            <div>
              <h3>Google Cloud Skills</h3>
              <p>${esc(P.cloud.league)} · ${esc(P.cloud.points)} · ${esc(P.cloud.badges)}</p>
              <p class="pf-meta">${esc(P.cloud.focus)}</p>
            </div>
            ${link(P.cloud.profile, 'Verified profile', 'pf-link-strong')}
          </div>
        </article>
      </div>

      <div class="pf-section-head"><h2>Elsewhere</h2><span>${P.contact.length} links</span></div>
      <div class="pf-linkrow">${P.contact.slice(0, 8).map((c) => link(c.url, c.label)).join('')}</div>
    </div>`;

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

    initPortfolio() {
      // About: live local time in IST
      const clock = document.getElementById('pf-local-time');
      if (clock) {
        const tick = () => {
          if (!document.body.contains(clock)) return;
          try {
            clock.textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()) + ' IST';
          } catch (_) { clock.textContent = 'Unavailable'; }
        };
        tick();
        if (this._pfClock) clearInterval(this._pfClock);
        this._pfClock = setInterval(tick, 20 * 1000);
      }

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
})();
