# UI Skills: material and interaction follow-up

<!-- docs-visual:start -->
![UI Skills: material and interaction follow-up — design & craft](images/covers/docs-ui-skills-refinement.svg)

[Documentation](README.md) · [Project overview](../README.md)
<sub>[Guidance actually used](#guidance-actually-used) · [Corrected the glass regression](#corrected-the-glass-regression) · [Broader craft changes](#broader-craft-changes) · [Verification](#verification)</sub>
<!-- docs-visual:end -->

> **Implementation history.** Test totals, cache identifiers, external research
> and timing observations below belong to their original batches—not a fresh
> certification. Read the [current fact-check ledger](current-status.md) for
> rerun results and corrections. Later corrections supersede earlier decisions.

## Guidance actually used

Reviewed the [UI Skills catalog](https://www.ui-skills.com/) and its
[router](https://www.ui-skills.com/skills/ibelick/ui-skills-root). Selected the
smallest useful set for this multi-surface correction:

- [better-ui](https://www.ui-skills.com/skills/jakubkrehel/better-ui): keep
  deliberate project conventions, concentric radii, pure-neutral image edges,
  hover-capable pointers only, and contained overlay scrolling.
- [better-accessibility](https://www.ui-skills.com/skills/jakubkrehel/better-accessibility):
  preserve keyboard state, native controls, visible focus, device preferences
  and system-color fallbacks; distinguish AA criteria from touch-size heuristics.
- [better-colors](https://www.ui-skills.com/skills/jakubkrehel/better-colors): reuse
  existing palette/notation, separate color roles, measure actual rendered pairs,
  and never call a token calculation a full contrast audit.

Also read the upstream `better-ui/surfaces.md`, `better-ui/icons.md` and
`better-accessibility/focus-and-keyboard.md` from
[jakubkrehel/skills](https://github.com/jakubkrehel/skills), commit
`672ae44ace6aaed65b86cbb1e2fd6fbea0e79578` (MIT, copyright 2026 Jakub Krehel).
These are guidance sources, not runtime dependencies. No CLI installer, MCP
service, framework migration or paid image generation was needed.

## Corrected the glass regression

The earlier opaque-body rule contradicted Aether's identity. Removing decorative
clutter did not justify removing Liquid Glass. The corrected contract is:

1. The window frame owns the single app-wide blur and specular edge.
2. Title bars and window bodies no longer paint an opaque full-window rectangle.
3. Navigation and Settings groups use quiet translucent tints.
4. Only actual reading/editing areas own stable backgrounds: document editor and
   preview, code viewer, terminal feeds, article content and book text. Book
   sepia/night choices remain distinct; media/embedded apps own their pixels.
5. `system-appearance.css` owns alpha. Later design tokens no longer silently
   replace Clear/Balanced/Solid with `.9`/`.92` alpha values.
6. Balanced night/day tints are `.68`/`.72`; Clear uses `.46`/`.54`. Balanced
   keeps wallpaper visible with stronger reading support than Clear. Solid is
   truly opaque with no blur. Clear is not advertised as contrast-certified
   against every possible user wallpaper.
7. Glass-caption and reading-caption tokens have separate roles. Accessibility
   overrides beat even legacy per-app ID styles. No whole-window opacity fade.

Local night/day screenshots were inspected. The first translucent render made
caption weakness obvious; the final Balanced tint and glass-caption role are
stronger without reverting to a matte window. This is deliberate refinement of
Aether's identity, not adoption of another product's theme.

## Broader craft changes

- Tailwind 3 now uses `future.hoverOnlyWhenSupported`; shared authored hover
  rules in the shell, core controls, fleet tools and design layer are guarded
  too. Mixed command hover/keyboard-selected rules were split so keyboard
  selection remains visible on touch-capable systems.
- Scrollable overlays and side panels contain overscroll instead of chaining
  into the page behind them.
- Shared segmented controls use a 13px outer radius around an 8px control,
  4px inset and 1px border.
- Selected content-image wrappers receive a 1px inset pure-black/white outline
  at 10%, not an accent-colored fringe. Logos and app artwork are excluded.
- Shared controls retain their keyboard rings, native disabled behavior and
  32/44px desktop/touch treatment. Touch taps get explicit press feedback
  instead of relying on latched hover.
- No functional charts, companion/media behavior, user artwork, controls-safe
  Fit/Fill or static-hosting assumptions were removed.

## Verification

- Build: `npm run build:ui` passed; existing Browserslist-age advisory only.
- Node: **324/324 passed**, including two material/hover regression tests.
- `test:browser:materials`: actual Settings select controls for six day/night ×
  Clear/Balanced/Solid combinations, computed frame/body/header ownership,
  persisted Clear preference after reload, stable book-reading background,
  forced-colors fallback, touch selected-state smoke check, and simulated
  reduced-transparency preference overriding Clear without erasing the choice.
- `test:browser:design`: phone task entry, timer start/pause, slider keyboard
  input, named controls, switch-track visibility, day/night hierarchy, local
  icon-name resolution and forced-colors border smoke check passed.
- `test:browser`: editor/preview, Focus task completion, Kanban move/delete/undo
  and reload persistence passed; 48 app frames at 390px and 1024px passed.
- `test:browser:readers`: Bookshelf selection/local import, News save/focus/return,
  GitHub repository/files/source and narrow/wide pane behavior passed using
  controlled fixtures.
- Python server suite: **9/9 passed**.
- The actual computed day book-reading pair was `rgb(25,33,43)` on
  `rgb(247,248,250)`: **15.28:1**, calculated with sRGB relative luminance.
- `git diff --check` clean. Cache revision v108. CNAME unchanged.

The new browser runner is `npm run test:browser:materials`; optional Playwright
setup uses the environment variables in the existing workspace runner. Remote
traffic was blocked and WebGL unavailable. Initial parallel runs contended for
sandbox resources and one reload timed out; the material runner passed alone.
The first new source assertion accidentally counted a forced-colors Canvas
exception as normal paint; it was corrected to inspect unconditional rules,
then the complete Node suite passed.

Not verified: every inner workflow across 48 apps, screen-reader operation,
Safari/Firefox, physical touch devices, remote-service availability, hardware
media integrations, all custom wallpapers, complete contrast conformance or
production parity. The measured opaque reading pair is not a certification of
glass captions over arbitrary imagery. No deployment/push/merge was performed.
