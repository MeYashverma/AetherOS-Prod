<div align="center">

<img src="assets/aether-mark.svg" alt="AetherOS mark" width="56" height="56">

# AetherOS

### A personal workspace, inside your browser.

Local tools. Open information. Music and creative space.<br>
A multi-window desktop with a Liquid Glass identity.

[Open the live site](https://yashardcore.devs.surf/) · [Take the tour](docs/demo.md) · [Run locally](docs/getting-started.md) · [Explore the docs](docs/README.md)

</div>

![AetherOS desktop with translucent top bar, companion, wallpaper and application dock](docs/images/desktop.jpg)

*A real capture of the local working tree. The deployed site may be on a different revision.*

---

## A desktop for doing things

AetherOS brings **48 registered apps** into a browser-native workspace: write a document, plan a board, set a focus session, browse a public archive, or open a creative tool without leaving the desktop.

It is built with **vanilla JavaScript, HTML and CSS**. The core can be served as static files; it does not require an account, database server or mandatory backend. Individual integrations still depend on their providers, browser permissions and configuration.

| Work | Explore | Create & listen |
| :--- | :--- | :--- |
| Documents and developer utilities | Books, art and country references | Music, podcasts and world radio |
| Session timer and sound mixer | News, public APIs and source code | Camera effects and synthesis |
| Kanban, Files and research canvas | Maps, space and observation tools | Shaders, code and embedded editors |

**This is a browser workspace, not an operating system.** Its console cannot execute host commands; its activity tools do not measure whole-device processes; its lock screen is not device security.

## See it in use

### Focus on the next step

A session timer, local checklist and independently controlled sound mixer. The window frame stays glass; controls and text keep a clear hierarchy.

![Focus app showing a 25-minute session, sound controls and an example task](docs/images/focus.jpg)

### Turn notes into a working document

Dev Studio combines local documents, Markdown preview and developer utilities. Export important work: browser storage is useful, but it is not a backup.

![Dev Studio with a demonstration Markdown document and its rendered preview](docs/images/devpad.jpg)

### Keep work moving

Kanban supports editable cards, move buttons as an alternative to dragging, deletion undo and Markdown handoff.

![Kanban board with three explicitly created documentation demonstration tasks](docs/images/kanban.jpg)

[Follow the complete walkthrough →](docs/demo.md)

## Start in under a minute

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

## A coherent system, not 48 identical cards

- **Liquid Glass where it belongs:** windows and floating chrome own the backdrop; actual reading/editing content gets stable backgrounds.
- **Task-specific layouts:** readers, maps, editors, instruments and catalogs need different compositions.
- **Input beyond the mouse:** named controls, visible keyboard focus, move alternatives and responsive pane navigation.
- **User-controlled appearance:** Day / Night / Auto, Clear / Balanced / Solid, reduced-motion and reduced-transparency handling.
- **Truthful state:** loading, empty, unavailable and session-only states are distinct. Provider failures do not become fabricated live data.

![Settings showing the window material, grouped preferences and compact navigation](docs/images/settings.jpg)

Design decisions and research: [DESIGN.md](DESIGN.md) · [Unslop application](docs/unslop-refinement.md) · [UI Skills follow-up](docs/ui-skills-refinement.md)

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

## Quality and current status

The current working tree has prior recorded results of **331 passing Node tests and 9 passing Python tests**. Browser evidence includes controlled workflows and 48 app frames at two widths. These results are scoped checks—not certification of every app, external service or device.

The full from-scratch redesign is **in progress**: **3 of 48 interfaces** are recorded as rebuilt in the current dedicated pass. Earlier shared workspace/craft improvements are tracked separately and are not counted as bespoke rebuilds.

| Check | Run it |
| :--- | :--- |
| JavaScript regression suite | `npm test` |
| Python wallpaper-server suite | `npm run test:server` |
| Shared UI build | `npm run build:ui` |
| Workspace browser checks | `npm run test:browser` |
| Reader, material, design & catalog checks | See [testing guide](docs/testing.md) |
| Regenerate documentation diagrams | `python3 scripts/generate-docs-diagrams.py` |

[Redesign tracker](docs/app-redesign-tracker.md) · [Validation boundaries](docs/refinement-validation.md) · [Testing guide](docs/testing.md)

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
