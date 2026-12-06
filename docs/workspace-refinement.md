# Deeper workspace refinement

<!-- docs-visual:start -->
![Deeper workspace refinement — engineering](images/covers/docs-workspace-refinement.svg)

[Documentation](README.md) · [Project overview](../README.md)
<sub>[Fixed after exercising real controls](#fixed-after-exercising-real-controls) · [Reproducible validation](#reproducible-validation) · [Still not certified](#still-not-certified) · [Reading-workspace pass](#reading-workspace-pass)</sub>
<!-- docs-visual:end -->

> **Implementation history.** Test totals, cache identifiers, external research
> and timing observations below belong to their original batches—not a fresh
> certification. Read the [current fact-check ledger](current-status.md) for
> rerun results and corrections. Later corrections supersede earlier decisions.

This continues the shared foundation documented in `design-intelligence.md`.
It is implementation evidence, not a claim that every external integration or
all 48 app workflows have been certified.

## Fixed after exercising real controls

### Focus

A phone-width task button could be visible but unclickable because the sound
mixer occupied the same space. The narrow window now uses natural block flow and
one scroll container instead of compressed grid tracks with overflowing children.
The browser regression test clicks the objective without forcing pointer events.
Task completion exposes aria-pressed, and completing a task retains keyboard
focus after the list rerenders.

Saved objectives are validated before restoration. Malformed tasks, executable
IDs and duplicate IDs no longer cause startup/render errors or become inline
handlers. Sound volumes are bounded and invalid counters reset to zero. Invalid
saved data is not overwritten during restoration; a visible message explains
that saving new changes replaces it.

### Dev Studio

Document title/editor and JSON, codec, JWT, regex and hash inputs receive explicit
names. Document close buttons name the document. Saved documents require real
string content, safe unique IDs and valid UI preferences. A missing active ID
selects the first document; malformed saved data has a non-destructive warning.
Successful saves clear stale recovery warnings. Source text and preview were
exercised through actual DOM inputs and persisted across reload.

### Kanban

Saved boards/cards are validated for shape, safe unique IDs, valid columns and
categories. Invalid saved data leaves the original storage unchanged until a new
save. Moving a card keeps keyboard focus on the moved card; articles have a
programmatic focus target and accessible name. The browser test uses real Add,
Move, Delete and Undo buttons, then confirms persistence after reload.

### WikiBoard

The toolbar now wraps at narrow **window** widths; the search icon uses Lucide
instead of an emoji. Imports are validated completely before replacing current
cards. Limits: 5 MiB file, 500 cards, 2,000 valid connections; finite geometry,
bounded zoom, safe card IDs, known types and valid content fields. Replacing a
nonempty board asks for confirmation. nextId is derived from imported card IDs,
preventing stale counters from overwriting another card.

Both newly created and restored media cards validate URL schemes and escape
attribute values. Executable URLs and SVG data payloads are rejected; YouTube
iframes are restricted to actual HTTPS YouTube embed URLs. Invalid imports do
not clear the existing board. Stored-board restoration uses the same validator.
This is not a claim of a complete security audit of the research canvas.

### Network and embedded workspaces

Device Sync and AetherLink now have explicit root layouts that stack their
connection controls and content panes at narrow window widths. The main working
area retains a minimum useful height instead of being squeezed to a few pixels.
Bridge navigation/refresh and Link attachment/emoji/chat controls have explicit
names. Search and input controls are labeled directly in their owning templates
for Files, Browser, WikiBoard, Radio, Atlas, Factbook, SomaFM, Presence, Flights,
Markets, Retro TV, Reddit, Anime, Manga and Floor796. All Settings switches have
names, including dynamically rendered module switches.

ISS polling has a lifecycle generation: closing or refreshing invalidates pending
position requests. A late response can no longer update a replacement window or
restart an interval after close. Unit tests hold a request pending, close the
view, resolve it, and verify that no polling restarts.

### Window interaction

Pointer activation supports both mouse and touch through pointerdown. Keyboard
focus entering a window brings it to the front, rather than leaving the focused
control obscured behind another app. Container queries now apply to every window,
including snapped productivity tools on a wide desktop.

## Reproducible validation

- `npm test`: **317 passed** after the final changes.
- `npm run test:server`: **9 passed**.
- `npm run build:ui`: passed; static output regenerated.
- `git diff --check`: passed.
- `npm run test:browser`: passed with an external Playwright installation,
  Chromium 158, local preview, blocked external requests and WebGL unavailable.
  Checks real local workflows/reload persistence, then all 48 app frames at
  **390px and 1024px** (96 frame-containment checks), closing each app in between.
  No uncaught page errors. This is frame containment, not a descendant-by-descendant
  accessibility or visual assertion for all apps.

Browser runner configuration is documented at the top of
`scripts/test-workspaces-browser.mjs`. Playwright/browser binaries are optional QA
tools, not mandatory production dependencies. Its browser profile is temporary;
it does not modify the user's saved workspace. The test does not mock successful
remote integrations or treat blocked-network results as proof of provider uptime.

## Still not certified

Actual provider uptime, peer-to-peer transfers, remote playback and audible
speech, hardware camera/GPU/permission behavior, Safari/Firefox, assistive
technology, every nested app state and every app's mobile workflow remain
unverified. No complete-transformation or universal performance claim is made.

The custom domain, relative URLs and static Pages deployment model are preserved.
No push, merge or production deployment was performed as part of this pass.

## Reading-workspace pass

Applied the same audit → simplify → harden → interaction-test approach to
Bookshelf, News and GitHub Explorer. Their narrow-window layouts previously
stacked minimum-height lists and readers into nested scroll regions. At window
widths up to 700px, explicit view buttons now expose one usable pane at a time;
wide windows keep their simultaneous panes. Switching panes preserves content
and in-flight requests. Selecting content focuses the reader; returning to
News/Bookshelf results focuses the selected result. Bookmark rerenders preserve
keyboard focus, including removal from the saved view. The shared navigator
validates view names without interpolating content IDs into selectors.

Reading headings now name the actual task rather than decorative slogans or
build labels. An opaque content-plane rule also beats legacy app-specific ID
paint rules; selective shell materials remain separate. Forced-colors retains
system surfaces. GitHub's existing source-focus mode is reset when navigating
back to repository/file lists so it cannot hide the requested pane.

### Validation for this pass

- `npm run build:ui`: passed (Browserslist database-age advisory only).
- Full existing Node suite after the implementation: **317/317 passed**.
- Added navigator regression suite separately: **3/3 passed**. A combined
  320-test run had not yet been performed at that stage. The current combined
  suite has since been rerun: see [the ledger](current-status.md).
- Python server suite: **9/9 passed**. `git diff --check`: clean.
- `scripts/test-readers-browser.mjs`: passed with sandbox Chromium at 390×844;
  uses actual selection/save/file-input/navigation controls with explicitly
  controlled fixtures and remote traffic blocked. Bookshelf catalog → reader →
  catalog focus restoration and local `.txt` import; News save-focus retention
  and story → reader → results; GitHub repository → file → source → files;
  source/list reachability checks; wide-window simultaneous panes at 1100px.
  No uncaught page errors. No force-clicks or live-provider availability claims.
- Browser test setup: same optional Playwright environment variables as the
  existing workspace runner; run `node scripts/test-readers-browser.mjs`.
- Cache revision advanced to v106 and the small shared navigator is in the
  offline core list. CNAME and static deployment structure remain unchanged.

This remains incremental implementation, not completion of all six requested
phases. Remote providers, hardware/device integrations, assistive-technology
manual testing and every inner workflow across all 48 apps remain unverified.
Changes are not deployed; the local preview continues on port 4174.
