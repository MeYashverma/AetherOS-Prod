// AetherOS — Menu bar application menus.
// Each app publishes a small menu schema; the shell renders it under the menu
// bar title and dispatches to real OS actions. No decorative menu items: if a
// command has nothing to act on, it is disabled and says why.
(() => {
  const shell = window.extendOS({
    _menubarOpenId: null,

    _menuDefinitions() {
      const canClose = (id) => Boolean(SystemState.windows[id]?.isOpen);
      const currentId = () => this._menubarAppId || 'finder';
      const activate = (fn) => () => { this.closeAppMenus(); fn(); };
      const win = (id) => () => {
        const anchorEl = document.getElementById(`dock-item-${id}`) || document.getElementById('dock-finder-trigger');
        window.winManager?._captureDockAnchor?.(id, anchorEl);
        this.openWindow(id);
      };
      const closeCurrent = () => { const id = currentId(); if (SystemState.windows[id]?.isOpen) window.winManager?.closeWindow(id); };
      return {
        finder: [
          { label: 'New Window', kbd: '⌘N', action: activate(() => this.openWindow('projects')) },
          { sep: true },
          { label: 'About This Desktop', action: activate(() => this.openWindow('about')) },
          { label: 'Open App Library', kbd: '⌘⇧A', action: activate(() => this.toggleFinder()) },
          { sep: true },
          { label: 'System Settings…', kbd: '⌘,', action: activate(() => this.openWindow('settings')) },
        ],
        common: [
          { label: 'Close Window', kbd: '⌘W', enabled: () => canClose(currentId()), action: activate(closeCurrent) },
          { label: 'Minimize', kbd: '⌘M', enabled: () => canClose(currentId()), action: activate(() => window.winManager?.minimizeWindow(currentId())) },
          { label: 'Zoom', enabled: () => canClose(currentId()), action: activate(() => window.winManager?.toggleMaximizeWindow(currentId())) },
          { sep: true },
          { label: 'Mission Control', kbd: '⌃↑', action: activate(() => this.toggleMissionControl(true)) },
          { label: 'Command Palette', kbd: '⌘K', action: activate(() => window.CommandPalette?.open?.()) },
        ],
        about: [
          { label: 'See Projects', action: activate(win('projects')) },
          { label: 'Get in Touch', action: activate(win('contact')) },
          { sep: true },
          { label: 'Journey & Background', action: activate(win('journey')) },
        ],
        projects: [
          { label: 'Open GitHub', action: activate(win('github')) },
          { label: 'Developer Pulse', action: activate(win('pulse')) },
        ],
        github: [{ label: 'Developer Pulse', action: activate(win('pulse')) }],
        pulse: [{ label: 'GitHub Explorer', action: activate(win('github')) }],
        journey: [{ label: 'Skills', action: activate(win('skills')) }],
        skills: [{ label: 'Projects', action: activate(win('projects')) }],
        gallery: [{ label: 'About Me', action: activate(win('about')) }],
        contact: [{ label: 'Copy all links', action: activate(() => this.copyContactLinks()) }],
        notes: [
          { label: 'New Note', kbd: '⌘⇧N', action: activate(() => this.pfInitNotes?.()) },
        ],
        settings: [
          { label: 'Appearance', action: activate(() => this.openSettingsSection('appearance')) },
          { label: 'Wallpaper', action: activate(() => this.openSettingsSection('desktop')) },
          { label: 'Widgets & Modules', action: activate(() => this.openSettingsSection('modules')) },
        ],
        terminal: [{ label: 'Activity Monitor', action: activate(win('sysmon')) }],
        media: [{ label: 'World Radio', action: activate(win('radiobrowser')) }],
      };
    },

    renderAppMenus(appId) {
      const strip = document.getElementById('app-menu-strip');
      if (!strip) return;
      this._menubarAppId = appId || 'finder';
      const defs = this._menuDefinitions();
      // A small, honest set of app menus. Everything else lives in the app.
      const titles = ['File', 'View', 'Go', 'Window'];
      const hasOwn = Array.isArray(defs[this._menubarAppId]);
      const menus = [
        ...titles.map((title) => ({ title, rows: this._rowsFor(title, hasOwn) })),
      ];
      strip.innerHTML = '';
      menus.forEach((menu) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = menu.title;
        button.setAttribute('aria-haspopup', 'menu');
        button.setAttribute('aria-expanded', 'false');
        button.dataset.menuTitle = menu.title;
        button.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.openAppMenu(e, menu.title, menu.rows);
        });
        button.addEventListener('pointerenter', () => {
          // macOS behaviour: once a menu is open, hovering another title switches menus.
          if (this._menubarOpenId) this.openAppMenu({ clientX: button.getBoundingClientRect().left, clientY: button.getBoundingClientRect().bottom }, menu.title, menu.rows);
        });
        strip.appendChild(button);
      });
      document.getElementById('active-app-name')?.setAttribute('aria-expanded', String(Boolean(this._menubarOpenId === '__app__')));
    },

    _rowsFor(title, hasOwn) {
      const defs = this._menuDefinitions();
      const own = defs[this._menubarAppId] || [];
      const id = this._menubarAppId;
      if (title === 'File') {
        return [
          ...own.map((row) => ({ ...row, label: row.label })),
          ...(hasOwn && own.length ? [{ sep: true }] : []),
          { label: 'New Window', kbd: '⌘N', action: () => this.openWindow(id) },
          { label: 'Close Window', kbd: '⌘W', action: () => { if (SystemState.windows[id]?.isOpen) window.winManager?.closeWindow(id); } },
        ];
      }
      if (title === 'View') {
        return [
          { label: 'Appearance', action: () => this.openSettingsSection('appearance') },
          { label: 'Wallpaper', action: () => this.openSettingsSection('desktop') },
          { sep: true },
          { label: 'Enter Mission Control', kbd: '⌃↑', action: () => this.toggleMissionControl(true) },
          { label: 'App Library', kbd: '⌘⇧A', action: () => this.toggleFinder() },
        ];
      }
      if (title === 'Go') {
        return [
          { label: 'About Me', action: () => this.openWindow('about') },
          { label: 'Projects', action: () => this.openWindow('projects') },
          { label: 'GitHub', action: () => this.openWindow('github') },
          { label: 'Gallery', action: () => this.openWindow('gallery') },
          { sep: true },
          { label: 'Contact', action: () => this.openWindow('contact') },
          { label: 'Notes', action: () => this.openWindow('notes') },
        ];
      }
      return [
        { label: 'App Library', action: () => this.toggleFinder() },
        { label: 'Task Manager', action: () => this.openWindow('taskmanager') },
        { sep: true },
        { label: 'Lock Screen', kbd: '⌘⇧L', action: () => this.lockScreen?.() },
        { label: 'System Settings…', kbd: '⌘,', action: () => this.openWindow('settings') },
      ];
    },

    openAppMenu(event, title, rowsOverride) {
      if (event && event.stopPropagation) event.stopPropagation();
      const existing = document.getElementById('app-menu-popover');
      const rows = rowsOverride || this._rowsFor(title || 'File', true);
      const anchor = document.getElementById('app-menu-strip')?.querySelector(`[data-menu-title="${title}"]`);
      if (existing && existing.dataset.title === title && existing.classList.contains('is-open')) { this.closeAppMenus(); return; }
      this.closeAppMenus();
      const menu = document.createElement('div');
      menu.id = 'app-menu-popover';
      menu.setAttribute('role', 'menu');
      menu.setAttribute('aria-label', title || 'Application menu');
      menu.dataset.title = title || '';
      rows.forEach((row) => {
        if (row.sep) { const sep = document.createElement('div'); sep.className = 'menu-sep'; menu.appendChild(sep); return; }
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'menu-row';
        item.setAttribute('role', 'menuitem');
        const enabled = typeof row.enabled === 'function' ? row.enabled() : row.enabled !== false;
        item.disabled = !enabled;
        const label = document.createElement('span');
        label.textContent = row.label;
        item.appendChild(label);
        if (row.kbd) { const kbd = document.createElement('kbd'); kbd.textContent = row.kbd; item.appendChild(kbd); }
        if (enabled) item.addEventListener('click', () => { this.closeAppMenus(); row.action?.(); });
        menu.appendChild(item);
      });
      document.body.appendChild(menu);
      const rect = anchor ? anchor.getBoundingClientRect() : { left: event?.clientX || 8, bottom: 28 };
      const maxLeft = window.innerWidth - menu.offsetWidth - 8;
      menu.style.left = `${Math.max(8, Math.min(rect.left, maxLeft))}px`;
      menu.style.top = `${(rect.bottom || 28) + 1}px`;
      requestAnimationFrame(() => menu.classList.add('is-open'));
      this._menubarOpenId = '__app__';
      anchor?.setAttribute('aria-expanded', 'true');
      menu.querySelector('.menu-row:not(:disabled)')?.focus?.({ preventScroll: true });
    },

    closeAppMenus() {
      const menu = document.getElementById('app-menu-popover');
      if (menu) menu.remove();
      document.querySelectorAll('#app-menu-strip button[aria-expanded="true"], #active-app-name[aria-expanded="true"]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
      this._menubarOpenId = null;
    },

    copyContactLinks() {
      const links = (window.AetherProfile?.contact || []).map((c) => `${c.label}: ${c.href || c.handle}`).join('\n');
      navigator.clipboard?.writeText(links).then(
        () => window.Notifications?.push?.('Contact', 'All profile links copied.'),
        () => window.Notifications?.push?.('Contact', 'Clipboard was blocked by the browser.')
      );
    },

    // The menu bar's spaces cluster is a narrow pill group, not a toolbar.
    switchMenuBarSpace(space) {
      this.switchSpace(space);
      document.querySelectorAll('#app-menu-strip').forEach((el) => el.setAttribute('data-space', String(space)));
    },
  });
  window.AetherMenuBar = shell;

  document.addEventListener('pointerdown', (event) => {
    if (event.target.closest('#app-menu-popover, #app-menu-strip, #active-app-name, .menubar-brand')) return;
    shell.closeAppMenus();
  }, { passive: true });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && shell._menubarOpenId) { shell.closeAppMenus(); document.getElementById('active-app-name')?.focus?.(); }
  });
  window.addEventListener('resize', () => shell.closeAppMenus(), { passive: true });
})();
