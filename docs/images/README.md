<!-- readme-design:custom -->
<p><a href="../../README.md">AetherOS</a> / <a href="../README.md">Documentation</a> / Image library</p>

<img src="../../assets/app-icons/photobooth.svg" alt="" width="56" height="56">

# The real interface, thoughtfully presented.

Actual app captures. Editorial compositions. Diagrams with a source.

![Labeled image-library overview containing the six original desktop and app captures](capture-atlas.jpg)

<sub>Thumbnail reference sheet—not a single desktop state. Open an original below for detail.</sub>

## Original captures

| View | Original | Content |
| :--- | :--- | :--- |
| Desktop | [desktop.jpg](desktop.jpg) | Shell, wallpaper and application dock |
| Focus | [focus.jpg](focus.jpg) | Timer, local objective and sound controls |
| Narrow Focus | [focus-mobile.jpg](focus-mobile.jpg) | 390 × 844 viewport layout |
| Dev Studio | [devpad.jpg](devpad.jpg) | Demonstration Markdown source and preview |
| Kanban | [kanban.jpg](kanban.jpg) | Three tasks entered for the walkthrough |
| Settings | [settings.jpg](settings.jpg) | Grouped preferences in the glass window |

**Capture conditions:** Chromium; remote traffic blocked; WebGL unavailable;
reduced motion requested; Night appearance; Balanced glass. The desktop viewport
was **1440 × 960**. Desktop app images are cropped to their real window bounds.
A fresh browser context isolated the example content from user data.

The document and tasks were entered through actual controls. They are not
shipped defaults, customer content or proof of completed work. The captures show
the local working tree, not necessarily the production revision. Narrow viewport
emulation is not physical-device or Safari verification.

## Compositions, not invented UI

| Asset | Ingredients | Purpose |
| :--- | :--- | :--- |
| [workspace-showcase.jpg](workspace-showcase.jpg) | Real Dev Studio/Focus captures, bundled Iris wallpaper, project mark and actual Fluent icons | Product introduction |
| [docs-showcase.jpg](docs-showcase.jpg) | Real desktop/narrow Focus captures and the bundled Bookshelf icon | Guide orientation and layout comparison |
| [capture-atlas.jpg](capture-atlas.jpg) | The six original captures | Visual asset index |

These are deliberately arranged editorial images, **not single screenshots**.
They do not add fictional interface controls, provider data or performance
figures. Original captures remain available above. The compositions use bundled
Manrope; the project’s existing artwork and icon terms still apply.

## Diagrams that explain something

<p>
<img src="../../assets/app-icons/wikiboard.svg" width="40" height="40" alt="">
<img src="../../assets/app-icons/media.svg" width="40" height="40" alt="">
<img src="../../assets/app-icons/terminal.svg" width="40" height="40" alt="">
</p>

| Diagram | Source / meaning |
| :--- | :--- |
| [Architecture](architecture.svg) | Conceptual subsystem ownership, based on repository structure |
| [App profiles](app-landscape.svg) | Curated `assets/app-audit.json`: 18 network, 11 local, 10 hybrid, 9 embedded |
| [Data lifecycle](data-lifecycle.svg) | Browser persistence and separate exported copies |
| [Material anatomy](material-anatomy.svg) | Schematic of wallpaper, glass chrome and reading planes |
| [Media ownership](media-ownership.svg) | Metadata, active local playback clock and lyric synchronization |
| [Verification scope](verification-scope.svg) | Repository, controlled-browser and live-device evidence |
| [Runtime pipeline](runtime-pipeline.svg) | Pinned dependencies, UI build and same-origin outputs |

SVGs include accessible titles and descriptions. Labels carry meaning without
relying only on color. These are explanatory models—not runtime traces,
performance benchmarks, uptime charts or all-app completion scores.

## Use the actual project icons

READMEs use **Microsoft Fluent UI System Icons — Color**, the same assets as the
app launcher. Supporting guide headers embed that same artwork. Lucide remains
the app’s shared-control icon set. No emoji, icon-font service or third icon family
is needed.

[Icon source manifest](../../assets/app-icons/SOURCES.json) · [Icon license](../../assets/app-icons/LICENSE.txt) · [Font license](../../assets/fonts/Manrope-LICENSE.txt)

## Reproduce the library

Run from the repository root. Browser scripts use the optional Playwright
configuration described in the [testing guide](../testing.md).

```sh
# Refresh the six original UI captures (requires a running local app)
node scripts/capture-docs-browser.mjs

# Compose the README images from those captures
node scripts/build-readme-visuals.mjs

# Rebuild diagrams and supporting guide headers
python3 scripts/generate-docs-diagrams.py
python3 scripts/style-documentation.py

# Check links, contracts and rendered SVG text bounds
python3 scripts/check-docs.py
node scripts/check-docs-facts.mjs
node scripts/check-docs-visuals.mjs
```

Set `PLAYWRIGHT_MODULE` for an external install, and `CHROMIUM_EXECUTABLE` /
`CHROMIUM_ARGS` only when the environment needs them. Use `AETHER_URL` to change
the app address for capture. The composition script reads local files and never
changes app defaults or saved user data.

### Before replacing an image

- Use a fresh browser context and record viewport, appearance and capabilities.
- Wait for a stable state. Never replace a failed service with unlabeled sample results.
- Exclude credentials, webhook URLs, private messages and personal documents.
- Keep alt text, source notes and asset names aligned.
- Inspect the GitHub-rendered result. Local geometry checks are not full visual certification.

[Back to the guides](../README.md) · [README design record](../readme-design.md)
