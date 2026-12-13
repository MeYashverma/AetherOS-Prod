<!-- docs-visual:start -->
![Redesign audit — research and decisions](images/covers/docs-redesign-audit.svg)

[Documentation](README.md) · [Project overview](../README.md)
<sub>[What I inspected](#1-what-i-inspected) · [What works](#2-what-currently-works) · [Broken or misleading](#3-what-is-broken-incomplete-or-misleading) · [Keep / redesign / add](#4-keep--redesign--remove--add) · [Design direction](#5-design-direction-design-tokens-summary) · [Personal data](#6-personal-data-source-of-truth)</sub>
<!-- docs-visual:end -->

# AetherOS → personal macOS-style desktop — audit and design direction

Review date: **2026-12-13**. Scope: this repository's source at the branch base,
the live GitHub Pages build, the personal portfolio (site + source), and the
`getapple.app` reference. Verification used a controlled headless Chromium;
external hosts other than GitHub were unreachable from this environment, so
third-party provider behaviour is described from source, not re-checked live.

## 1. What I inspected

| Source | What it established |
|---|---|
| `index.html`, `styles/*.css`, `src/**/*.js` | Shell markup, 26 stylesheets, 48 registered modules, window manager, Dock, palette, PWA |
| `npm test` (331 tests), `npm run test:server` (9) | Current regression baseline passes once `npm ci` is run |
| Live build (headless 1440×900 and 390×844) | Real first impression: Settings open on boot, auto Day theme, Dock with 10 pinned third-party-style apps, Dynamic Island above the menu bar |
| `MeYashverma/yashverma-dev` source + rendered page | Authoritative personal identity, work, journey, skills, art, equipment, contact links |
| GitHub API (`/users/MeYashverma`) | 25 public repos, live metadata, languages, stars |
| `getapple.app` | Menu bar + app menus, desktop icons, Dock magnification, per-app windows, Control Center panel, Mission-Control-like layering |
| `.claude/napkin.md`, `DESIGN.md`, `PRODUCT.md`, `docs/*` | Existing material rules, hazards (owner-based window close, appearance owner, icon name pinning, service-worker cache bump) |

### Skills

No agent-skill directory exists in this environment (`~/.claude`, `/opt`,
`SKILL.md` searches, and configured sources were empty). The named skills
(SaifCodes 2026, Founder, Napkin, Ponytail, Claude-Mem, Awesome Design MD) and
the UI-skills catalogue are therefore **unavailable**. Closest available
equivalents were used instead:

- `DESIGN.md` (tokens, material hierarchy, interaction contract) → design-system skill.
- `.claude/napkin.md` (curated hazards/runbook) → Claude-Mem equivalent.
- `docs/unslop-refinement.md`, `docs/ui-skills-refinement.md` → craft/UI-quality skills.
- `docs/design-intelligence.md` → research record.
- The repository's own 331-test suite → SaifCodes testing/QC workflow.

These were read before editing and are followed below.

## 2. What currently works

- Window manager: drag (GSAP Draggable), 5-direction resize, focus/z-index,
  close/minimize/restore via `winManager.*`, pinned always-on-top, snapping,
  virtual spaces, Mission Control, app switcher.
- Dock: pinned/running/minimized states, spring magnification, tooltips,
  thumbnails, context menus, keyboard focus.
- Shell: top bar with clock/weather/network/battery, Control Center, notification
  centre, calendar popover, desktop context menu, ⌘K palette (apps, files,
  calculator), lock screen with PBKDF2 verifier, theme/day-night/solid modes.
- Persistence: localStorage settings/windows, IndexedDB VFS + backup, network-first
  service worker with offline fallback (48-app shell).
- 57 modules are registered and mount real providers; tests cover many of them.

## 3. What is broken, incomplete or misleading

| Finding | Evidence | Decision |
|---|---|---|
| **Not a portfolio.** Boot opens *System Settings*; no About Me, Projects, GitHub or Contact app exists. | Live screenshot; registry has no profile apps | Add first-class portfolio apps; make the desktop the entry point |
| **Dynamic Island sits over the menu bar**, styled as a separate product, contradicting the macOS reference. | `#aether-island` absolute top; screenshot | Re-home as Apple-style **notch/Dynamic Island slot in the menu bar** |
| **Menu bar has no app menus.** It shows space pills, window count, focus pill, weather, WPM telemetry. | `index.html` header | Rebuild: app name + File/Edit/View/Window/Help per app, right-side status items |
| **Control shelf / right utility panel** duplicates Control Center and Notification Center, shrinks the desktop. | `#right-utility-panel` | Remove; fold media into Control Center |
| **Themes are neon gradient palettes** (`midnight → aurora → synthwave → ice → solar`, mesh wallpapers) — generic glassmorphism the brief forbids. | `applyTheme()` 20 gradient presets | Replace with a restrained wallpaper collection and neutral materials; keep day/night/clarity |
| **Icons are Microsoft Fluent Color tiles** with a dark rounded wrapper; third-party utility icons (Stellarium, Photopea, Winamp) dominate the Dock. | `assets/app-icons/*` | Own icon system (see §5); dock becomes portfolio-first |
| Third-party service modules (48) are presented as this product's features. | README/registry | Keep them, but subordinate to a **Library** — portfolio apps lead |
| Fake agenda item ("Review Workspace Sprint board") seeds the calendar. | `desktop-shell-extras.js` | **Done:** first run starts with an empty agenda; the list only ever holds entries the visitor typed |
| `cursor: none` + custom cursor engine everywhere; "sakura petals" | `core.css` | Keep as opt-in extra, not default; restore native cursor for text inputs |
| Boot splash shows a letterform mimicking Apple's mark. | `#apple-boot-splash` | Replace with the AetherOS mark and a real boot sequence |
| 26 stylesheets loaded serially, two of which are newer "design system" patches cascading over legacy sheets. | `index.html` | Keep files (60+ modules depend on classes) but layer a new token sheet + shell sheet last |
| Docs advertise "3 of 48 app rebuilds complete" and no portfolio scope. | README | Update to describe the portfolio desktop and the new apps |

## 4. Keep / redesign / remove / add

**Keep:** window engine + GSAP ownership rules, Dock physics, launcher, palette,
Control Center/Notification Center/calendar, lock, VFS, backup, service worker,
all 48 utility modules, tests, static GitHub Pages delivery, CNAME.

**Redesign:** menu bar (app menus, notch island, status cluster), desktop entry
experience (portfolio, not Settings), icon + wallpaper systems, material tokens
(neutral, matte, one glass backdrop), boot sequence, dock contents/order,
system settings (fewer, truthful controls), typography scale.

**Remove:** right utility panel, gradient themes + mesh wallpaper presets,
sakura/cursor default theatre, seeded agenda (done — empty first run),
duplicate island satellite button.

**Add:** Finder (desktop, in-window, plus desktop icon grid), About Me, Projects,
GitHub workspace, Pulse, Journey, Skills, Gallery, Contact, Notes, Safari-style
Browser entry, Terminal commands for the portfolio, Spotlight (⌘Space) overview.

## 5. Design direction (design tokens summary)

- **Materials:** one neutral matte-black glass per window frame
  (`--aether-material`), titlebar tint divorced from content; reading planes stay
  opaque. Day mode is warm neutral white, not a blue wash.
- **Motion:** one easing (`cubic-bezier(.22,1,.36,1)`); 150–260 ms; Dock uses a
  real cosine falloff; reduced-motion honoured everywhere.
- **Type:** Manrope (self-hosted) for UI, system `-apple-system` stack before
  Inter for platform familiarity, JetBrains Mono retained for code.
- **Icons:** generated **Aether Squircle** set — one 24px Lucide glyph on a
  procedural squircle with a two-stop vertical gradient per app hue, top
  specular inset, 1px inner stroke. Honest (own artwork), consistent, and
  independent of third-party brands. Fluent assets remain available via the
  existing icon appearance setting.
- **Wallpaper:** four original premium stills (Aurora, Dune, Tide, Iris) redrawn
  as calm, low-contrast gradients; gallery still available, no meshes.
- **Hierarchy:** desktop → menu bar + dock + icons are the product; utility
  modules live behind Library/Finder, not the boot screen.

## 6. Personal data source of truth

Used verbatim from `MeYashverma/yashverma-dev` (site + repo) and the GitHub API:
name, roles (GRC Analyst @ HCLTech; B.Sc. Design & Computing @ BITS Pilani,
expected 2029), origins (Churu, Rajasthan → Delhi NCR), selected work
(AetherOS, Lyrically, Vinyl.fm, Waifu Widget, Genshin Stats, LaunchPad, TwinTake),
lab experiments, skills groups, journey entries, Google Cloud Skills profile,
artwork (11 pieces), contact handles. No invented metrics: repo counts and stars
come from the live API with caching and an explicit unavailable state.
