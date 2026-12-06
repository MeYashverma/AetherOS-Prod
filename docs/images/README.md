# Documentation image provenance

<!-- docs-visual:start -->
![Documentation image provenance — assets & attribution](covers/docs-images-readme.svg)

[Documentation](../README.md) · [Project overview](../../README.md)
<sub>[Interface captures](#interface-captures) · [Editorial cover](#editorial-cover) · [Diagrams](#diagrams) · [Refreshing captures](#refreshing-captures) · [Documentation-wide visual system](#documentation-wide-visual-system)</sub>
<!-- docs-visual:end -->

## Interface captures

`desktop.jpg`, `focus.jpg`, `focus-mobile.jpg`, `kanban.jpg`, `devpad.jpg` and
`settings.jpg` are real Chromium captures of the local working tree, not
AI-generated product mockups. Desktop viewport: 1440×960; narrow Focus viewport:
390×844. Individual desktop apps are cropped to their actual window bounds.

Conditions: remote traffic blocked, WebGL unavailable, reduced motion requested,
Night appearance, Balanced glass. The shell remains functional without WebGL.
The wallpaper uses the app’s bundled selection. A separate ephemeral browser
context was used; no real credentials or user documents were imported.

The task titles and Markdown document were entered through actual app fields
for illustration. They are demonstration content, not default seeded tasks,
customer data, performance evidence or completed user work. Transient status
messages in the desktop capture are genuine UI state.

The images show this working tree, not necessarily the production deployment.
They do not certify remote playback, physical-device behavior or all-app
accessibility. Screenshots are JPEGs for a small GitHub-friendly documentation
footprint; use descriptive alt text and adjacent captions in Markdown.

## Editorial cover

`readme-cover.svg` is original, authored vector artwork for the README. It uses
no borrowed project branding, external fonts or generated product mockups.
It is maintained directly rather than overwritten by the diagram generator.

## Diagrams

- `architecture.svg`: conceptual subsystem ownership, based on the repository.
- `data-lifecycle.svg`: browser storage/export and provider boundaries.
- `material-anatomy.svg`: schematic of wallpaper, glass frame and reading planes.
- `media-ownership.svg`: metadata, local playback clock and lyric synchronization.
- `verification-scope.svg`: repository, controlled browser and live-device evidence.
- `app-landscape.svg`: exact app-mode counts from `assets/app-audit.json`:
  18 network, 11 local, 10 hybrid and 9 embedded apps (48 total).

The diagrams use selectable SVG text, accessible titles/descriptions, explicit
labels and a restrained neutral/blue palette. They do not encode meaning only
through color. There are no invented revenue, performance, reliability or
completion figures.

Regenerate deterministically:

```sh
python3 scripts/generate-docs-diagrams.py
python3 scripts/check-docs.py
```

## Refreshing captures

Serve the current tree, use a fresh browser context, set a documented appearance
and viewport, and operate real controls. Capture a stable state after transitions.
Do not replace failed provider content with unlabeled sample results. Never
include keys, webhook URLs, private messages or personal data. Keep source app
artwork/library attribution and the repository’s license boundaries intact.

A reusable capture runner is available at `scripts/capture-docs-browser.mjs`:

```sh
AETHER_URL=http://localhost:4174 \
PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs \
node scripts/capture-docs-browser.mjs
```

Install a Playwright-supported Chromium first, or set `CHROMIUM_EXECUTABLE` and
`CHROMIUM_ARGS` as described in the testing guide. The runner overwrites only
the six documentation JPEGs and uses an isolated browser context. It never
changes the app’s shipped default data.

## Documentation-wide visual system

Every project-authored guide, design record, source note and runtime README has
an original compact category-specific SVG header and native documentation navigation and section jumps. The header is 140px tall
instead of the earlier repeated 232px billboard.
The root README retains its editorial cover. Dependency license documents are
excluded to preserve their exact text.

Covers use original stroke-based vector icons, not emoji, icon fonts or remote
badge services. The categories distinguish guides, design, engineering,
verification, product, media and asset provenance. Headings, instructions and
commands remain native searchable Markdown below the artwork.

Regenerate the covers and verify all authored pages:

```sh
python3 scripts/style-documentation.py
python3 scripts/check-docs.py
```

The generator replaces only its marked visual block and the covers it owns.
It does not regenerate real interface captures or overwrite architecture/data
diagrams. Cover text follows the page's first-level heading.
