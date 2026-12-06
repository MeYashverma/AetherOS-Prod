# Current status & fact-check ledger

<!-- docs-visual:start -->
![Current status & fact-check ledger — guides & reference](images/covers/docs-current-status.svg)

[Documentation](README.md) · [Project overview](../README.md)
<sub>[What the evidence says](#what-the-evidence-says) · [Confirmed repository facts](#confirmed-repository-facts) · [Corrections made in this review](#corrections-made-in-this-review) · [Current behavior versus historical notes](#current-behavior-versus-historical-notes) · [Upstream documentation review](#upstream-documentation-review) · [What cannot honestly be called verified here](#what-cannot-honestly-be-called-verified-here)</sub>
<!-- docs-visual:end -->

Review date: **2026-11-22**. Scope: this branch’s local source and commands, not
production deployment or certification of every third-party service.

## What the evidence says

![Repository checks, controlled browser workflows and live-provider/device checks answer different questions](images/verification-scope.svg)

| Evidence | Result in this review | What it does not establish |
|---|---|---|
| `npm run build:ui` | Passed | Browser behavior or network availability |
| `npm test` | 331 tests passed; zero failures | Every internal app workflow |
| `npm run test:server` | 9 tests passed | Live wallpaper-provider delivery |
| `node scripts/check-docs-facts.mjs` | 16 repository-fact checks passed | Semantic correctness of every sentence or remote provider policy |
| `python3 scripts/check-docs.py` | Authored pages, local references/anchors, SVG metadata, JPEG budgets and all 48 app records passed (totals printed by the checker) | External URLs and exact GitHub rendering |

The test totals above were rerun for this review, rather than copied from a
historical batch. Fresh controlled Chromium runs also passed:

| Runner | Checks rerun in this review |
|---|---|
| `test:browser:catalogs` | Anime/Manga/Factbook at 390px and 1280px, list persistence and country/GDP navigation |
| `test:browser:materials` | Six theme/clarity combinations, reload, reading surface, forced colors and touch selected state |
| `test:browser:readers` | Bookshelf/local import, News saved-state/focus and GitHub source navigation; narrow/wide panes |
| `test:browser` | Document preview, Focus, Kanban move/delete/undo, reload and 96 frame-containment checks |

These runs used Chromium, controlled fixtures or blocked remote traffic, and
WebGL-unavailable fallbacks. They are interaction evidence, not live-provider,
physical-device, real audio or all-app accessibility certification.

`scripts/check-docs-visuals.mjs` also passed browser-rendered text bounds for
all documentation SVGs. The material schematic and new README compositions were visually inspected; text bounds alone
do not certify every visual detail.

## Confirmed repository facts

| Fact | Source of truth | Scope |
|---|---|---|
| 48 registered apps; 33 enabled by default, 15 opt-in | [Registry](../src/core/system-state.js) | Registration and defaults, not full functionality |
| 11 local / 10 hybrid / 18 network / 9 embedded | [Capability audit](../assets/app-audit.json) | Static classification; a local app may still have optional network features |
| 3 dedicated rebuilds, 45 remaining | [Redesign tracker](app-redesign-tracker.md) | Anime, Manga and Factbook in the current dedicated pass |
| Core served as static files | [Entry point](../index.html), [manifest](../manifest.json) | No mandatory backend for the desktop, not all integrations |
| Five pinned same-origin boot scripts | [UI build](../scripts/build-ui.mjs), [lockfile](../package-lock.json) | GSAP, Draggable, Three.js, GLTFLoader and Lucide |
| Development server: `0.0.0.0:4174` | [npm scripts](../package.json), [server](../scripts/serve.py) | Adds restricted wallpaper adapters; static hosts do not run Python |
| Current shell cache identifier: `aetheros-shell-v110` | [Service worker](../sw.js) | Identifier in this branch, not the deployed browser’s active cache |
| Custom domain: `yashardcore.devs.surf` | [CNAME](../CNAME) | Configuration preserved; no deployment-parity claim |
| Regex runs off the UI thread, with a 750 ms caller timeout | [Dev Studio](../src/modules/focus-and-devpad.js), [worker](../src/workers/regex-runner.js) | Scheduler-dependent termination, not a precision deadline |
| Preferences: Day / Night / Auto and Clear / Balanced / Solid | [Appearance controller](../src/ui/system-appearance.js) | Browser preferences can override transparency |
| No root-wide LICENSE grant exists | [Reuse notes](../README.md#credits--reuse) | Dependency and artwork licenses remain separate |

Run `node scripts/check-docs-facts.mjs` to catch drift in the checked source
contracts. Capability descriptions are source-reviewed summaries, not generated
proof that a provider currently responds.

## Corrections made in this review

| Previous statement or problem | Correction |
|---|---|
| The older app audit said regex could block the UI thread | Updated to worker isolation, caller timeout and input/output bounds |
| Desktop design called `system-glass.css` the final stylesheet | Corrected cascade: later app styles, design system and catalog styles follow it |
| The install manifest advertised native macOS apps and retired names | Replaced with the actual browser-workspace description; removed duplicate icon entry |
| Old test totals looked like current totals | Marked implementation histories as historical; linked this ledger for the rerun baseline |
| Cache-version notes could look like current instructions | Labeled them as batch-specific snapshots; current source identifier is separate |
| Source-level app findings diverged from the current audit | Regenerated per-app findings from the same inventory as the app reference |
| READMEs inherited near-identical generic headers | Rebuilt all four independently with actual launcher artwork, bespoke images and preserved source-backed content; supporting headers use the same Fluent assets |

## Current behavior versus historical notes

- **Materials:** the window frame owns glass; actual reading/editing content may
  own an opaque plane. Older flattened-body decisions are superseded by
  [the material correction](ui-skills-refinement.md).
- **Music:** controls-safe Fill and Fit are distinct. A persistent visible YouTube
  frame is not replaced by a fake audio stream. Failed renderer import does not
  silently open retired Nightwave. See [music discovery](music-discovery.md).
- **Companion:** model downloads are opt-in and require supported browser/GPU
  capabilities. Decorative expressions are not inference or audio measurements.
- **Metadata:** `assets/project-metadata.json` is a bundled Git snapshot, not the
  identity of a deployed revision. Refresh with `npm run metadata` for a release;
  the snapshot will necessarily precede the commit that contains it.

## Upstream documentation review

| Provider | Official reference inspected | Finding and implication |
|---|---|---|
| Jikan | [API v4 documentation](https://docs.api.jikan.moe/) | Read-only, unofficial MyAnimeList data. Documentation specifies 3 requests/second, 60/minute and caching. “Airing” is a catalog category, not a real-time stream or authenticated watch-list sync. |
| Frankfurter | [Current API documentation](https://frankfurter.dev/) | Current reference leads with `api.frankfurter.dev/v2`. This branch still calls `api.frankfurter.app/latest?from=USD`, whose older object response is exercised in fixtures. This review does **not** certify legacy endpoint compatibility. A v2 migration needs a response-schema adapter and live tests, not a blind URL replacement. |
| MangaDex | [API documentation](https://api.mangadex.org/docs/) | Retrieval was blocked by browser verification. Chapter delivery, current policies and CORS were not freshly verified. The implementation searches up to 8 matches and lists up to 50 English chapters; it does not paginate the complete catalog. |

The upstream pages were consulted as documentation, not as proof that the app
can play/read every result. No provider-page installation or agent-configuration
suggestions were followed. Dependency versions in this repository are pinned
versions, not claims to be the newest releases.

## What cannot honestly be called verified here

Live uptime and browser CORS behavior for all APIs; current external media rights;
full-song availability; real camera/microphone/GPU behavior; physical touch-device
coverage; Safari/Firefox parity; screen-reader operation; arbitrary-wallpaper
contrast; and equivalence to the production deployment.

External provenance claims in source notes describe earlier research unless a
new retrieval is explicitly recorded. They are not legal advice or a fresh
availability check. A source path existing is evidence of implementation, not
proof of correctness.

## Documentation review map

This is the authority used for the review—not a claim that every prose sentence
is mechanically verified. Historical observations retain their original scope.

| Page or record | Authority / treatment |
|---|---|
| [README](../README.md), [product brief](../PRODUCT.md), [documentation index](README.md) | Registry, npm scripts and current ledger; removed the unmeasured one-minute setup promise |
| [Setup](getting-started.md) | `package.json`, `scripts/serve.py`, manifest and CNAME |
| [Demonstration](demo.md) | Actual capture runner and demo-labeled local screenshots; provider path completion not implied |
| [Architecture](architecture.md) | Boot entry, engines, appearance controller and VFS source; lifecycle drawings explicitly conceptual |
| [App reference](apps.md), [source audit](app-audit.md) | All 48 IDs, labels and source paths checked; descriptions synchronized from the curated audit |
| [Design contract](../DESIGN.md) | Shared CSS tokens and token-pair tests; not a whole-app contrast certificate |
| [Dedicated tracker](app-redesign-tracker.md) | Three rebuilt rows and 45 pending rows; separate from earlier shared coverage |
| [Earlier workspace pass](app-redesign-progress.md) | Historical batch narrative; not a current completion total |
| [Desktop design](desktop-design.md) | Stylesheet-order correction; earlier provider research retained as historical |
| [Companion](dynamic-island.md) | Implementation history; hardware/model/voice observations not recertified |
| [Music integration](music-and-verci.md), [discovery](music-discovery.md) | Adapter/clock boundaries clarified; earlier real-media and fixture observations remain distinguished |
| [Design intelligence](design-intelligence.md), [Unslop](unslop-refinement.md), [UI Skills](ui-skills-refinement.md) | Historical source research and corrections, not claims that upstream skills are unchanged today |
| [Validation](refinement-validation.md), [workspace refinement](workspace-refinement.md) | Earlier counts marked historical; later combined run explicitly linked |
| [Testing](testing.md) | Package commands, runner source and fresh executions |
| [README design](readme-design.md), [image provenance](images/README.md) | Current generators and capture conditions; no fake imagery or performance statistics |
| [Runtime dependencies](../assets/vendor/README.md) | Exact npm lockfile versions and bundled license notices; not a latest-version claim |
| [Museum sources](../assets/museum/SOURCES.md), [author portrait](../assets/creator/SOURCES.md) | Local assets shown; original external provenance retained, not independently re-certified rights or credentials |

## Recheck before release

```sh
npm ci
npm run build:ui
npm test
npm run test:server
node scripts/check-docs-facts.mjs
python3 scripts/sync-app-docs.py
python3 scripts/generate-docs-diagrams.py
python3 scripts/style-documentation.py
python3 scripts/check-docs.py
```

Then run the relevant [browser workflows](testing.md#optional-browser-checks)
and exercise actual providers/devices for the claims you plan to publish.
Do not turn test counts into quality percentages or inferred performance scores.
