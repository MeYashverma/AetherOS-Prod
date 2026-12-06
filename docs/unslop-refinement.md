# Unslop application — AetherOS

<!-- docs-visual:start -->
![Unslop application — AetherOS — design & craft](images/covers/docs-unslop-refinement.svg)

[Documentation](README.md) · [Project overview](../README.md)
<sub>[Source and method](#source-and-method) · [Audit and degree of change](#audit-and-degree-of-change) · [Five-line direction](#five-line-direction) · [Nine passes applied](#nine-passes-applied) · [Implementation boundaries](#implementation-boundaries) · [Validation](#validation)</sub>
<!-- docs-visual:end -->

> **Implementation history.** Test totals, cache identifiers, external research
> and timing observations below belong to their original batches—not a fresh
> certification. Read the [current fact-check ledger](current-status.md) for
> rerun results and corrections. Later corrections supersede earlier decisions.

**Follow-up correction:** the user correctly flagged that this pass flattened
window glass. The material decisions below are historical evidence, not the
current frame contract. See [ui-skills-refinement.md](ui-skills-refinement.md):
frames/title bars are glass again; only actual reading/editing content is opaque.

## Source and method

Applied [unslop](https://github.com/heydamir/unslop), created by **Damir
Sokolovsky** ([@heydamir](https://x.com/heydamir)), **CC BY 4.0**. The source
reviewed was commit `620163eedb3529d9cd23a3994ed8d287d06f760d`:
`skills/unslop/SKILL.md`, `references/signs.md`, `references/tokens.md`, and
`references/visuals.md`. This document and the annotated shared CSS adapt its
craft guidance; they do not claim authorship of the skill. No plugin installer,
remote skill script, paid image service or new runtime dependency was used.

This is an application workspace, not a landing-page redesign. Existing Aether
identity, self-hosted fonts, original app artwork, wallpaper preferences, maps,
charts, synth keys, companion and media-specific materials remain intentional.
The skill's graphite recipe is not a reason to erase meaningful content color.

## Audit and degree of change

The existing shared foundation is already restrained. Use polish mode there;
make stronger targeted corrections where legacy app interiors still compete
with their content. Findings from source inspection and local browser renders:

| Finding | Location | Action |
|---|---|---|
| Slogan repeats the titlebar and consumes working height | Focus, Kanban, Weather, Photo Booth, Synth, Code Playground, Task Manager, browser, Files | Replace with task titles; retain scope and privacy copy |
| Tiny uppercase tracked secondary mastheads | Shared studio headers and synth output/keyboard labels | Remove redundant header eyebrows in source; sentence-case meaningful synth labels |
| Layered highlights and arbitrary pill radii on shared controls | `system-glass.css` inherited `.os-btn`, `.os-seg-btn` | Shared neutral surface, 8px control radius, state hierarchy |
| Small, cramped fleet utility bars | `remaining-app-workspaces.css` | 12px text, 8px gaps, 32px desktop buttons, 40px bar minimum |
| Section headings rely on weight/tracking | Settings, launcher category labels | Lighter type hierarchy, sentence case, normal label tracking |
| Colored decorative glyphs compete with content | Settings row icons | One neutral text role and consistent 16px line-icon treatment; preserve app artwork |
| Tall painted range bars with square thumbs | Shared ranges, particularly Focus mixer | 4px tracks within 32/44px hit areas, round thumb, Firefox/WebKit rules; exclude Webamp |
| Timer plus oversized header pushes task entry below initial desktop view | Focus default 780×540 window | Compact header and horizontal timer/action group; retain narrow-window scrolling |
| Mixer descriptions truncate and controls lack machine-readable state | Focus channels | Wrap descriptions, name each slider, expose `aria-pressed` on sound toggles |
| Decorative empty-state frame has dim copy | Kanban empty columns | Plain readable guidance, no redundant dashed card |
| Off switch loses its track in day mode | Fresh day-mode render | Separate hit box from explicit track/thumb; add high-contrast system-color rules |
| Ornamental glyph and slogan instead of next action | Bookshelf reader empty state | Concrete instruction: open a book or text file |

Source audit is not a claim of exhaustive visual inspection of every app.
Before/after desktop captures covered Settings, Focus, Weather, Kanban and
Bookshelf; selected captures were visually reviewed. Final phone/day and
Settings/day renders exposed the switch-track issue, which was corrected and
rechecked through computed-style/interaction assertions. Scratch captures stay
outside Git; no promotional story video was requested.

## Five-line direction

- **Product:** a browser desktop for local work, media, and public-data tools
- **Character:** calm, exact, quietly expressive
- **World:** a personal workstation—graphite controls around documents, sound,
  maps, and imagery
- **Moments:** real app content carries color; chrome stays subdued
- **Signature:** Aether's mark and compact, consistent window controls

The direction was shown before edits. Implementation proceeded under the user's
standing instruction to work autonomously, rather than adding another approval
loop.

## Nine passes applied

1. **Spacing:** compact studio headers with 12×20px padding (12×16px narrow),
   shared 4/8px control rhythm and readable fleet tools. Focus timer/action
   composition reserves space for the task workflow.
2. **Color:** retain Aether's existing day/night ramps. Shared controls use
   neutral surface steps rather than gradient paint and inner highlights.
   Timer progress retains a meaningful sky-blue accent. Media/canvas ownership
   and optional shell glass remain unchanged.
3. **Icons:** neutral 16px Settings row glyphs; replace decorative animation
   sparkles/wand with functional line icons. Validate the names against the
   bundled Lucide version, not the newest online catalogue.
4. **Copy:** task-specific headings and direct empty-state instructions. Keep
   provider restrictions and truthful local-storage/privacy explanations. No
   fabricated data, testimonials or live-integration claims.
5. **Type:** retain self-hosted Manrope. Shared app titles 20px/500, narrow 18px;
   shared buttons 12px/500; captions 11–12px; Settings headings 22px/500. Remove
   uppercase tracking from the affected context labels. Not all legacy tiny
   metadata has been rewritten.
6. **Layout:** keep the real OS/window architecture, section order and working
   tools. Focus's dial and actions sit together, with tasks below and mixer in
   its existing independently scrollable pane. No dashboard template or hero.
7. **Details:** stateful active/hover/focus/disabled shared buttons, readable
   empty columns, round slider thumbs, independent switch hit boxes and tracks.
   Coarse-pointer controls remain at least 44px tall. Keep native keyboard
   range interaction and Webamp's special sprite controls.
8. **Visuals:** actual documents, art, video, maps and sound output are the
   visual moments. No generated blob, stock scene, screenshot mockup, placeholder
   chart or paid image generation was appropriate. No image prompt was needed.
9. **Motion:** named shared controls use one 160ms easing curve and explicit
   color transitions; retain reduced-motion rules. Functional timer progress,
   audio visualization and user-selected ambient features are not decoration
   to indiscriminately disable.

## Implementation boundaries

Shared craft rules live in `styles/design-system.css` after legacy app sheets.
Fleet utility rhythm lives in `styles/remaining-app-workspaces.css`. Existing
app templates/modules own their headings and accessible sound controls. No
mutation-based global text rewrite or blanket button reset was introduced.
Service-worker cache is v107. `CNAME`, static URLs and deployment architecture
are unchanged. The tests remain optional developer tooling; Playwright is not
a browser runtime dependency.

## Validation

- `npm run build:ui`: passed; only the existing Browserslist age advisory.
- `npm test`: **322/322 passed**, including two new craft regression tests.
- `npm run test:server`: **9/9 passed**.
- `npm run test:browser`: local editing/preview, Focus completion, Kanban
  move/delete/undo/focus and reload persistence; **48 frames × 2 widths**
  (390 and 1024px). Frame checks are not 48 complete workflows.
- `npm run test:browser:readers`: Bookshelf selection/local import, News
  save/focus/reader-return and GitHub repository/files/source navigation using
  controlled fixtures and real controls; narrow-window reachability and wide
  simultaneous panes.
- `npm run test:browser:design`: touch-sized shared buttons, phone task entry,
  timer start/pause, named slider ArrowRight adjustment, visible day-mode switch
  track distinct from thumb, day/night hierarchy, neutral Settings glyphs,
  bundled icon-name resolution and forced-colors control-border smoke check.
- Browser environment: Chromium, network blocked, WebGL unavailable. No forced
  clicks. Optional screenshot output via `DESIGN_SCREENSHOTS=/existing/path`.
  Playwright setup uses the variables documented in the workspace runner.
- `git diff --check`: clean.

Not verified: every app's inner workflow, full assistive-technology operation,
complete contrast audit, Firefox/Safari rendering, real touch devices, camera,
audio output, successful external services or production parity. Forced-colors
checks are smoke checks, not full accessibility certification. No deployment,
push or merge was performed. The static preview remains on port 4174.
