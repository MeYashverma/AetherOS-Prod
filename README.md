<!-- readme-design:custom -->
<div align="center">

<img src="assets/aether-mark.svg" alt="AetherOS" width="64" height="64">

# AetherOS

### Your tools. Your rhythm. One browser tab.

A personal workspace for writing, planning, focusing and exploring.<br>
Built for the web, with a Liquid Glass identity.

[**Open the workspace**](https://yashardcore.devs.surf/) &nbsp; / &nbsp; [Take the tour](docs/demo.md) &nbsp; / &nbsp; [Read the docs](docs/README.md)

</div>

[![Editorial composition of real Dev Studio and Focus captures, with AetherOS’s bundled wallpaper and Fluent app icons](docs/images/workspace-showcase.jpg)](docs/demo.md)

<p align="center"><sub>Real interface captures, composed for this page. Example content is illustrative.<br>The local working tree may differ from the deployed site.</sub></p>

<p align="center">
<a href="#a-place-for-your-next-idea">Explore</a> &nbsp; · &nbsp;
<a href="#make-yourself-at-home">Appearance</a> &nbsp; · &nbsp;
<a href="#run-it-locally">Quick start</a> &nbsp; · &nbsp;
<a href="#built-in-the-open">Project status</a>
</p>

## A place for your next idea

### <img src="assets/app-icons/devpad.svg" width="30" height="30" alt=""> Get it down.

Write a local document, preview Markdown and keep an exported copy.
[Explore Dev Studio →](docs/demo.md#2-draft-a-note-in-dev-studio)

### <img src="assets/app-icons/kanban.svg" width="30" height="30" alt=""> Move it forward.

Plan a board, move a card without dragging, and undo a deletion.
[Explore Kanban →](docs/demo.md#3-put-the-next-actions-on-a-board)

### <img src="assets/app-icons/focus.svg" width="30" height="30" alt=""> Find your focus.

Set a session, choose an objective and adjust local sound channels.
[Explore Focus →](docs/demo.md#4-start-a-focused-session)


### Follow your curiosity

<p>
<img src="assets/app-icons/gutendex.svg" width="40" height="40" alt="Bookshelf">
<img src="assets/app-icons/worldmuseums.svg" width="40" height="40" alt="Museum">
<img src="assets/app-icons/worldfactbook.svg" width="40" height="40" alt="Factbook">
<img src="assets/app-icons/ossradar.svg" width="40" height="40" alt="GitHub Explorer">
<img src="assets/app-icons/media.svg" width="40" height="40" alt="Music">
<img src="assets/app-icons/synthstudio.svg" width="40" height="40" alt="Synth Studio">
</p>

Browse books, art, countries and source code. Listen, experiment and create.
**48 registered apps** share the desktop; **15 are opt-in**. Local tools, remote
services and embedded editors have different requirements—not every app works
offline or owns the interface it displays.

[Browse the app reference →](docs/apps.md)

## Make yourself at home

<img src="assets/app-icons/settings.svg" width="40" height="40" alt="">

**Day, Night or Auto. Clear, Balanced or Solid.** The wallpaper supplies the
expression; the window supplies the glass; actual reading surfaces keep a stable
background. Reduced-motion and transparency preferences have explicit fallbacks.

[![Real Settings window showing grouped controls and glass materials](docs/images/settings.jpg)](docs/demo.md#1-make-the-desktop-yours)

[See the design contract →](DESIGN.md) &nbsp; · &nbsp; [Desktop and narrow-screen tour →](docs/demo.md)

## Run it locally

The core is static **HTML, CSS and vanilla JavaScript**. Git and Python 3 are
enough for a basic preview:

```sh
git clone https://github.com/MeYashverma/AetherOS-Prod.git
cd AetherOS-Prod
python3 -m http.server 4174 --bind 0.0.0.0
```

Open **http://localhost:4174**. Use HTTP rather than `file://`.

<details>
<summary><strong>Develop, rebuild and test</strong></summary>

Node.js and npm are needed for the pinned build tools and JavaScript tests.

```sh
npm ci
npm run build:ui
npm run dev
```

`build:ui` copies local boot libraries and compiles Tailwind utilities. The Python
development server adds restricted wallpaper-adapter routes; GitHub Pages does
not run those routes. The core desktop needs no mandatory application backend.

```sh
npm test
npm run test:server
node scripts/check-docs-facts.mjs
python3 scripts/check-docs.py
```

[Complete setup guide](docs/getting-started.md) · [Testing and browser runners](docs/testing.md)

</details>

## Built in the open

<img src="assets/app-icons/terminal.svg" width="40" height="40" alt="">

**In active development—not a finished operating system.** The current dedicated
app-rebuild pass is **3 of 48 complete**. Earlier shared improvements are a
separate scope. The latest recorded review passed **331 Node tests**, **9 Python
tests** and four controlled browser suites; these do not certify every app,
external provider or physical device.

| Understand the system | Follow the work |
| :--- | :--- |
| [Architecture & data flow](docs/architecture.md) | [Current status & fact-check ledger](docs/current-status.md) |
| [App capabilities & boundaries](docs/apps.md) | [Dedicated rebuild tracker](docs/app-redesign-tracker.md) |
| [Design system](DESIGN.md) | [Verification guide](docs/testing.md) |

### A few honest boundaries

- **Your work stays in this browser where supported.** Storage can fail or be cleared. Export important documents, boards and files.
- **Connected apps depend on their providers.** API limits, permissions, media rights and framing policies still apply. A cached shell is not an offline internet.
- **This is a browser workspace.** The console cannot run host commands; the privacy curtain is not device authentication or file encryption.

[Setup and troubleshooting →](docs/getting-started.md#troubleshooting)

## Credits & reuse

Created by **Yash Verma**. The colorful icons above are the **same bundled
Microsoft Fluent UI System Icons — Color** used by the launcher, not emoji or a
new icon family. Shared in-app controls use Lucide.

[App icon source & MIT notice](assets/app-icons/LICENSE.txt) · [Runtime dependency notices](assets/vendor/README.md) · [Manrope OFL](assets/fonts/Manrope-LICENSE.txt) · [Image provenance](docs/images/README.md)

Artwork, libraries, fonts and external media retain their own terms. A
repository-wide license file is not present: **do not infer a blanket MIT grant**
for the project from dependency licenses. Design references are credited in
[the research record](docs/design-intelligence.md).
