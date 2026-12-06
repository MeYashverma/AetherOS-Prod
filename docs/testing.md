# Testing & evidence

<!-- docs-visual:start -->
![Testing & evidence — evidence & delivery](images/covers/docs-testing.svg)

[Documentation](README.md) · [Project overview](../README.md)
<!-- docs-visual:end -->

[Documentation](README.md) / Verification

Good screenshots show the interface. They do not prove persistence, keyboard access, provider availability or performance. Keep those checks separate.

## Fast checks

```sh
npm ci
npm run build:ui
npm test
npm run test:server
git diff --check
```

| Command | Scope |
|---|---|
| `npm test` | Node regression tests under `tests/verci/*.test.mjs`, including DOM tests via jsdom |
| `npm run test:server` | Python wallpaper-server tests |
| `npm run build:ui` | Local runtime distributions and compiled utility CSS |
| `python3 scripts/generate-docs-diagrams.py` | Regenerate SVG architecture, data-lifecycle and app-mode figures |
| `python3 scripts/check-docs.py` | Check documentation relative links, image formats and graph-source totals |

## Optional browser checks

Start the app with `npm run dev`. Install Playwright separately from the app runtime if necessary. The repository’s runners support an externally installed module:

```sh
AETHER_URL=http://localhost:4174 \
PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs \
npm run test:browser
```

Optional sandbox configuration: `CHROMIUM_EXECUTABLE` specifies a browser binary; `CHROMIUM_ARGS` is a JSON array of arguments. Supply these only when your execution environment needs them. Do not copy sandbox-only browser flags into production code.

| Runner | What it exercises |
|---|---|
| `test:browser` | Editor preview, Focus completion, Kanban move/delete/undo, reload persistence and app-frame bounds |
| `test:browser:readers` | Bookshelf/local import, News saving/focus and GitHub source navigation |
| `test:browser:design` | Shared control sizing, timer/slider interactions, day/night and accessibility smoke checks |
| `test:browser:materials` | Settings appearance controls, clarity paint, persistence, reading planes and system fallbacks |
| `test:browser:catalogs` | Anime, Manga and Factbook using controlled provider fixtures at narrow/wide viewports |

Read each runner’s header and fixtures before interpreting its output. Network-blocked or controlled-fixture success is not live-provider certification. A test that opens 48 frames checks bounds and rendering—not every internal workflow.

## Recorded baseline

Before this documentation-only pass, the recorded application baseline was **331/331 Node tests**, **9/9 Python tests**, catalog workflows at 390px/1280px and 48 app frames at 390px/1024px. See [redesign tracker](app-redesign-tracker.md) and [validation record](refinement-validation.md).

This documentation pass captured the real local interface in Chromium with remote traffic blocked and WebGL unavailable. Example document/tasks were entered via actual controls. Screenshot capture does not refresh the application test baseline or establish deployment parity.

## What is still not certified

- Every internal state and workflow across all 48 apps
- Live APIs, streams, framing policy and authenticated integrations
- Actual camera/audio/device hardware and permission flows
- Physical touch devices, Safari/Firefox and screen-reader operation
- Complete contrast compliance over arbitrary user wallpapers
- End-user graphics/performance scores or universal frame-rate claims

## Updating evidence

Record the command, app/action, viewport, browser, network/GPU conditions and result. Keep failures visible until resolved. Use real measurements for performance charts; never infer speed, reliability or accessibility percentages from test counts.

When capturing new documentation images, follow [image provenance](images/README.md). Keep originals small, avoid credentials/personal data, and label demonstration fixtures explicitly.

### Documentation refresh verification

After restoring pinned dependencies with `npm ci`, this pass reran `npm test`:
**331/331 passed**. `npm run test:server`: **9/9 passed**. The documentation
checker passed all eight new entry-point pages, 88 local references, JPEG
signatures/size budgets, SVG accessibility metadata and all 48 app records.
`git diff --check` passed. The screenshot runner passes `node --check`; browser
captures were produced before promoting that runner to its reusable script.
No new full browser-regression or live-provider certification is claimed here.
