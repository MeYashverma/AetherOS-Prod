# AetherOS runbook

<!-- docs-visual:start -->
![AetherOS runbook — guides & reference](../docs/images/covers/claude-napkin.svg)

[Documentation](../docs/README.md) · [Project overview](../README.md)
<sub>[Product safety](#product-safety) · [Execution and validation](#execution-and-validation) · [Reading map](#reading-map)</sub>
<!-- docs-visual:end -->

Curate by importance, not chronology. Keep at most ten rules per section.

## Product safety
1. **[2026-11-22] Static hosting is a requirement.**
   Do instead: preserve CNAME, relative URLs and direct GitHub Pages operation;
   never make the desktop depend on a backend, key or paid service.
2. **[2026-11-22] Do not manufacture live integrations.**
   Do instead: distinguish local features, remote APIs and embed limitations;
   show actual errors and recovery rather than fake data or success.
3. **[2026-11-22] Preserve media ownership.**
   Do instead: keep player iframes mounted, controls-safe Fit/Fill and the
   specialized lyric glass; do not use scrollIntoView on lyric rows.

## Execution and validation
1. **[2026-11-22] Source audit is not interaction verification.**
   Do instead: record app, viewport, actual action, network/GPU conditions and
   result; never call 48 launch checks 48 end-to-end tests.
2. **[2026-11-22] GPU decoration cannot gate boot.**
   Do instead: catch WebGL renderer creation failure and keep CSS wallpaper and
   window manager usable; test explicitly with unavailable WebGL.
3. **[2026-11-22] Browser runtime dependencies must be local.**
   Do instead: run npm ci and npm run build:ui after source/class changes;
   preserve bundled license notices and increment sw.js shell cache for boot assets.
4. **[2026-11-22] Close the window through its actual owner.**
   Do instead: call winManager.closeWindow(id), not os.closeWindow or
   winManager.close; wait for close animation before measuring another app.
5. **[2026-11-22] Use the appearance owner.**
   Do instead: call AetherAppearance.set rather than just changing the dataset;
   preference, dark class, color-scheme and dataset must agree. Wait for layout
   before computed-style assertions.

6. **[2026-11-22] Visible tracks and hit targets are different.**
   Do instead: keep range/switch tracks slim and explicit inside 32/44px hit
   boxes; check the off switch in day mode and leave Webamp sprite sliders alone.
7. **[2026-11-22] Check icon names against bundled Lucide.**
   Do instead: resolve the name from the pinned local version and assert no
   unreplaced Settings glyph placeholders; do not assume latest catalogue names.

8. **[2026-11-22] Keep Aether’s glass identity.**
   Do instead: one glass backdrop per frame; transparent body/titlebar tints;
   stable backgrounds only on actual reading/editing content. Clarity tokens
   belong to system-appearance.css, not later blanket opaque overrides. Test
   actual Clear/Balanced/Solid paint in both themes before claiming restoration.

## Reading map
- Product/material rules: DESIGN.md.
- Unslop source, craft audit and evidence: docs/unslop-refinement.md.
- Current glass correction / UI Skills: docs/ui-skills-refinement.md.
- From-scratch app rebuild status: docs/app-redesign-tracker.md (3/48 rebuilt).
- Research and implementation boundaries: docs/design-intelligence.md.
- Validation: docs/refinement-validation.md.
- Existing capability inventory: docs/app-audit.md (source-level, not full QA).
