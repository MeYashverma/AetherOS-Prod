<div align="center">

<img src="assets/aether-mark.svg" alt="" width="48" height="48">

# AetherOS

**A personal desktop. One browser tab.**

Write, plan, focus and explore in a multi-window workspace with a Liquid Glass identity.

[**Open AetherOS ↗**](https://yashardcore.devs.surf/) &nbsp; · &nbsp; [Take the tour](docs/demo.md) &nbsp; · &nbsp; [Documentation](docs/README.md)

</div>

![A little space for everything you do. Work, explore, create.](docs/images/readme-cover.svg)

<p align="center">
  <a href="#the-workspace">The workspace</a> ·
  <a href="#a-closer-look">A closer look</a> ·
  <a href="#run-locally">Quick start</a> ·
  <a href="#quality-and-current-status">Project status</a> ·
  <a href="#documentation">Docs</a>
</p>

## The workspace

AetherOS brings **48 registered apps** into one browser desktop. Draft a note,
move a task forward, start a focus session or browse an open archive—without
switching away from your workspace.

[![Actual AetherOS desktop with wallpaper, glass chrome and application dock](docs/images/desktop.jpg)](docs/demo.md)

<p align="center"><sub>Real local interface · Night appearance · Balanced glass<br>Local captures may differ from the deployed site. Demo tasks are illustrative, not shipped data.</sub></p>

| Make room for work | Follow your curiosity | Find your rhythm |
| :--- | :--- | :--- |
| Documents, developer utilities, Kanban and Files | Books, news, art, countries and source code | Focus sessions, local soundscapes, music and creative tools |
| [Write & plan →](docs/demo.md#2-draft-a-note-in-dev-studio) | [Explore the catalog →](docs/apps.md) | [Try a focus session →](docs/demo.md#4-start-a-focused-session) |

**Built for the web, not pretending to be your computer.** The shell is static
HTML, CSS and vanilla JavaScript. Its console cannot run host commands, its
activity tools do not inspect whole-device processes and its privacy curtain
is not device security.

## A closer look

### From a first thought to a finished next step

<table>
<tr>
<td width="50%" valign="top">
<h4>01 / Make time</h4>
<p>A session timer, a local checklist and independently controlled sound channels.</p>
<a href="docs/demo.md#4-start-a-focused-session"><img src="docs/images/focus.jpg" alt="Focus timer and sound mixer, with one demonstration objective" width="100%"></a>
</td>
<td width="50%" valign="top">
<h4>02 / Get it down</h4>
<p>Local documents, Markdown preview and developer utilities. Export a separate copy.</p>
<a href="docs/demo.md#2-draft-a-note-in-dev-studio"><img src="docs/images/devpad.jpg" alt="Dev Studio showing Markdown source and a rendered demonstration document" width="100%"></a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<h4>03 / Keep it moving</h4>
<p>Editable Kanban cards, keyboard-friendly move actions and deletion undo.</p>
<a href="docs/demo.md#3-put-the-next-actions-on-a-board"><img src="docs/images/kanban.jpg" alt="Kanban board with three demonstration documentation tasks" width="100%"></a>
</td>
<td width="50%" valign="top">
<h4>04 / Make it yours</h4>
<p>Day, Night or Auto. Clear, Balanced or Solid. Glass is a choice, not an obstacle.</p>
<a href="docs/demo.md#1-make-the-desktop-yours"><img src="docs/images/settings.jpg" alt="Settings window with grouped preferences and material controls" width="100%"></a>
</td>
</tr>
</table>

[**Walk through the complete demonstration →**](docs/demo.md)

### Glass on the outside. Clarity where it matters.

Windows and floating chrome carry the backdrop; reading and editing surfaces
keep a stable background. Readers, maps, instruments and catalogs get layouts
suited to their tasks—not 48 copies of a dashboard.

- **Your input:** named controls, visible focus, move alternatives and responsive panes.
- **Your preferences:** appearance modes, motion and transparency fallbacks.
- **Honest state:** loading, empty, unavailable and session-only are different states.
- **Your data:** browser-local storage where supported, with exports for independent copies.

[Design system](DESIGN.md) · [Material refinement](docs/ui-skills-refinement.md) · [Small-screen tour](docs/demo.md#on-a-narrow-screen)

## Run locally

**Requires:** Git and Python 3 for a basic static preview. Node.js and npm are needed to rebuild UI assets or run JavaScript tests.

```sh
git clone https://github.com/MeYashverma/AetherOS-Prod.git
cd AetherOS-Prod
python3 -m http.server 4174 --bind 0.0.0.0
```

Open **http://localhost:4174**. Use HTTP, not `file://`, for module loading and browser APIs.

For development, including the optional local wallpaper adapter:

```sh
npm ci
npm run build:ui
npm run dev
```

The production core remains static. `build:ui` refreshes the pinned local runtime libraries and precompiled Tailwind CSS; it is **not** an application-server requirement. Optional wallpaper adapter routes are supplied by the Python development server, not GitHub Pages.

[Setup, deployment and troubleshooting →](docs/getting-started.md)

## Under the surface

A static web core, modular vanilla JavaScript and browser-native storage. No
mandatory backend for the desktop; individual apps can require remote providers.

<details>
<summary><strong>Architecture, app dependency graph and data boundaries</strong></summary>

## How it fits together

![Architecture diagram: static delivery feeds the shell, which opens apps and uses browser storage and external providers](docs/images/architecture.svg)

| Layer | Where to look | Responsibility |
| :--- | :--- | :--- |
| Entry & delivery | `index.html`, `sw.js`, `manifest.json` | Static boot, installation metadata, cached assets |
| Desktop engines | `src/engines/` | Windows, interaction, rendering and canvases |
| App behavior | `src/modules/` | Task-specific tools and provider workflows |
| Interface | `src/ui/`, `styles/` | Templates, shell components, materials and layouts |
| Services & data | `src/services/`, `src/core/` | Persistence, shared state and integrations |

[Architecture and data lifecycle →](docs/architecture.md)

## Know what is local—and what is not

![Horizontal bar chart of app capability modes: 18 network, 11 local, 10 hybrid and 9 embedded](docs/images/app-landscape.svg)

*Classification source: [`assets/app-audit.json`](assets/app-audit.json). These are dependency modes, not performance scores, uptime measurements or redesign-completion counts.*

- **Local:** browser-local tools and capabilities; some still require permissions.
- **Hybrid:** local workflows with external content or services.
- **Network:** remote data, streams or connectivity are central to the feature.
- **Embedded:** AetherOS hosts another provider’s interface; that provider controls its content and framing policy.

[All 48 apps and their boundaries →](docs/apps.md)

## Data, privacy and capability limits

![Data lifecycle: create or edit, persist in browser storage, export an independent copy](docs/images/data-lifecycle.svg)

Preferences use browser storage, and Files uses IndexedDB where available. Storage may be denied, evicted or session-only. Keep separate exported copies of important material.

Remote features contact external services when used. Browser-stored integration keys are not a secret vault. Camera, microphone, speech, clipboard, audio playback, WebRTC and graphics support vary by browser and permission. Embedded sites may refuse to load. Initial service-worker caching does not make remote content available offline.

[Practical limits and troubleshooting →](docs/getting-started.md#troubleshooting)


</details>

## Quality and current status

The latest local review reran **331 Node tests and 9 Python tests**, all passing. Browser evidence includes controlled workflows and 48 app frames at two widths. These results are scoped checks—not certification of every app, external service or device.

The full from-scratch redesign is **in progress**: **3 of 48 interfaces** are recorded as rebuilt in the current dedicated pass. Earlier shared workspace/craft improvements are tracked separately and are not counted as bespoke rebuilds.

| Check | Run it |
| :--- | :--- |
| JavaScript regression suite | `npm test` |
| Python wallpaper-server suite | `npm run test:server` |
| Shared UI build | `npm run build:ui` |
| Workspace browser checks | `npm run test:browser` |
| Reader, material, design & catalog checks | See [testing guide](docs/testing.md) |
| Regenerate documentation diagrams | `python3 scripts/generate-docs-diagrams.py` |

[Current fact-check ledger](docs/current-status.md) · [Redesign tracker](docs/app-redesign-tracker.md) · [Validation boundaries](docs/refinement-validation.md) · [Testing guide](docs/testing.md)

## Documentation

| Start here | Go deeper |
| :--- | :--- |
| [Getting started](docs/getting-started.md) | [Architecture](docs/architecture.md) |
| [Guided demonstration](docs/demo.md) | [48-app reference](docs/apps.md) |
| [Documentation index](docs/README.md) | [Design system](DESIGN.md) |
| [Testing](docs/testing.md) | [Music integration](docs/music-and-verci.md) |

## Credits & reuse

Created by **Yash Verma**. Built with open web technologies and third-party projects including GSAP, Three.js, Lucide, Tailwind CSS and the providers documented in the app reference. App artwork, fonts, bundled libraries and external media retain their own licenses and attribution requirements; see [`assets/app-icons/LICENSE.txt`](assets/app-icons/LICENSE.txt), [`assets/vendor/`](assets/vendor/) and [`assets/fonts/Manrope-LICENSE.txt`](assets/fonts/Manrope-LICENSE.txt).

The documentation’s design methodology draws on the references credited in [design intelligence](docs/design-intelligence.md), [Unslop](docs/unslop-refinement.md) and [UI Skills](docs/ui-skills-refinement.md). A repository-wide license file is not currently present; do not infer a blanket MIT grant for the entire project from dependency licenses.
