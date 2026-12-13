# Testing & evidence

<!-- docs-visual:start -->
![Testing & evidence — evidence & delivery](images/covers/docs-testing.svg)

[Documentation](README.md) · [Project overview](../README.md)
<sub>[Fast checks](#fast-checks) · [Optional browser checks](#optional-browser-checks) · [Recorded baseline](#recorded-baseline) · [What is still not certified](#what-is-still-not-certified) · [Updating evidence](#updating-evidence) · [README presentation checks](#readme-presentation-checks)</sub>
<!-- docs-visual:end -->

[Documentation](README.md) / Verification

Good screenshots show the interface. They do not prove persistence, keyboard access, provider availability or performance. Keep those checks separate.

![Repository checks, controlled browser workflows and live-device tests have distinct scopes](images/verification-scope.svg)

[Current rerun results and fact-check ledger](current-status.md).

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
| `python3 scripts/sync-app-docs.py` | Synchronize both app references from the curated capability audit |
| `node scripts/check-docs-facts.mjs` | Check 16 repository contracts behind documented counts, versions, commands and boundaries |
| `python3 scripts/generate-docs-diagrams.py` | Regenerate six explanatory diagrams and data figures |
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

`scripts/check-docs-visuals.mjs` uses the same optional Playwright environment
variables to check every SVG text node against its viewBox. It catches clipped
labels, not contrast, overlapping shapes or GitHub sanitizer differences.

## What is still not certified

- Every internal state and workflow across the registered apps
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
**331/331 passed**. `npm run test:server`: **9/9 passed**. The documentation checker now discovers every authored Markdown page, including
source notes, and checks local references, JPEG signatures/size budgets, SVG
accessibility metadata, emoji exclusions and all 48 app records. See the current
fact-check ledger for the latest review scope.
`git diff --check` passed. The screenshot runner passes `node --check`; browser
captures were produced before promoting that runner to its reusable script.
The subsequent fact-check review reran workspace, reader, material and catalog
browser workflows; see [the current ledger](current-status.md). Live-provider
certification is still not claimed.

## README presentation checks

All four READMEs have independent layouts and reuse the actual bundled Fluent
app icons. The fact checker verifies their icon bytes against the source manifest.
The header generator intentionally skips these pages.

`node scripts/check-readmes-browser.mjs` renders local GitHub-style previews at
1100px and 390px, checks image loading and outer-page width, and can save temporary
screenshots with `README_SCREENSHOTS=1`. This is not exact GitHub rendering or an
accessibility certificate. It requires optional external `marked` and
`github-markdown-css` packages; set `MARKED_MODULE` to `marked/lib/marked.esm.js`
and `GITHUB_MARKDOWN_CSS` to `github-markdown-light.css`. It shares the Playwright
environment variables above. These tools do not become app runtime dependencies.

`node scripts/build-readme-visuals.mjs` rebuilds the three editorial JPEGs from
original captures. See [image provenance](images/README.md) before refreshing them.
