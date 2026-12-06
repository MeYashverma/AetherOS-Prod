# AetherOS — Quiet precision

<!-- docs-visual:start -->
![AetherOS — Quiet precision — design & craft](docs/images/covers/design.svg)

[Documentation](docs/README.md) · [Project overview](README.md)
<sub>[Product mode and identity](#product-mode-and-identity) · [Material hierarchy](#material-hierarchy) · [Tokens (styles/design-system.css)](#tokens-stylesdesign-systemcss) · [Type and rhythm](#type-and-rhythm) · [Interaction contract](#interaction-contract) · [Delivery rules](#delivery-rules)</sub>
<!-- docs-visual:end -->

## Product mode and identity

A browser workspace for moving between local tools, media and public information.
**Operate**, not a marketing landing page. The desktop is a place to work, not a
collection of dashboard cards. The identifying mark is an angular, open A; never
another company's logo. Existing third-party product identities remain theirs.

![Schematic showing wallpaper, glass chrome and stable reading content](docs/images/material-anatomy.svg)

*Schematic, not a product screenshot. Material behavior is defined by the source styles.*

## Material hierarchy

1. Wallpaper is the expressive plane. Do not reproduce its colors inside every app.
2. Windows and floating shell chrome use the user's selected Clear, Balanced or
   Solid material. The window frame is the single app-wide backdrop. Title bars
   and navigation use light tints, not opaque full-window overlays.
3. Actual reading/editing content gets a stable luminance plane: book text,
   article content, code, document editing/preview and console output. Do not
   paint the entire window body opaque. Glass captions and reading captions
   have separate role tokens. Nested structural wrappers never add blur.
4. Artwork, video, canvas, code previews and external embeds own their paint.
   Preserve `data-preserve-surface` and `data-surface=content` boundaries.
5. Music's intentionally glass lyric panels remain a specialized material inside
   the stable player plane. Do not change iframe lifetime or controls-safe Fit/Fill.

## Tokens (styles/design-system.css)

| Role | Night | Day |
|---|---|---|
| Canvas | #090a0c | #f7f8fa |
| Surface | #111316 | #ffffff |
| Raised / selected | #1a1d21 | #eef0f3 |
| Primary ink | #f1f3f5 | #19212b |
| Secondary ink | #a5adb7 | #526070 |
| Keyboard focus | #8ac9fa | #1767a6 |
| Divider | white at 9% | #162235 at 13% |

Primary and secondary text on the corresponding opaque canvas exceed WCAG AA
4.5:1 by the sRGB calculation tested in design-foundations.test.mjs. This is not a
claim that every legacy app control has been contrast-audited.

## Type and rhythm

Use the existing self-hosted Manrope for UI with Inter/system fallbacks. Code uses
the existing monospace stack. Do not add font families. Settings headings 22px /
500; app headings 20px / 500 (18px in narrow windows); body 13px; supporting copy 12px / 1.6; mobile inputs 16px to avoid auto-zoom.
Use a 4px sub-grid and 8px spacing rhythm. Group controls closely, separate tasks.
Window radius 16px; shell launcher 20px; content groups 12px. Cards are only useful
when they encode a real group; don't turn every row into a raised container.

## Interaction contract

- Actions are buttons, navigation is links. Icon-only controls have names.
- Focus is a 2px contrasting outline, offset 3px, including inside legacy windows.
- Launcher app activation and pinning are separate sibling buttons, never nested.
- Search works on names, descriptions and categories; no-result state explains
  disabled matches and links to module management. Escape closes via existing
  shell keyboard handling; close restores prior focus when still in the launcher.
- Coarse-pointer form controls and buttons reach 44px; dense desktop controls
  retain 30px minimum, with named shared buttons at 32px. Preserve precision controls on canvases/sequencers.
- Respect reduced motion, forced colors, reduced transparency and user material
  settings. Glass must remain visible on frames, not on text-reading planes.
- Errors describe the failure and recovery. No simulated success, fabricated live
  data, fake connectivity, or demo charts presented as measurements.

## Delivery rules

The deployed app is static. Build-time dependencies must not become mandatory
services. `npm ci && npm run build:ui` reproduces pinned runtime distributions and
utility CSS; committed output runs directly on GitHub Pages. Any dynamically
composed utility class needs a complete literal source class or an explicit
safelist entry. Preserve CNAME and relative paths. Increment service-worker shell
cache when changing boot assets. Never use the index document as a missing JS
response. See docs/design-intelligence.md for evidence and scope boundaries.

## Unslop craft rules

Applied from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky,
CC BY 4.0. Keep existing Aether materials and artwork; refine their use instead
of importing a template palette. See docs/unslop-refinement.md for source,
audit, nine-pass decisions and evidence.

- Task titles instead of slogans and decorative uppercase eyebrows. Provider,
  privacy and persistence disclosures stay readable and truthful.
- Named shared buttons use 8px radii, 12px type, 32px desktop / 44px touch
  targets. Active, hover, keyboard focus and disabled states remain distinct.
- Range controls have a slim visible track inside a larger hit target; switches
  keep a visible track independent of target size. Preserve Webamp sprites.
- One easing curve: cubic-bezier(.22,1,.36,1), 160ms for common controls. Honor
  reduced motion; do not remove functional meters, timer progress or media art.

## UI Skills follow-up

Selected `better-ui`, `better-accessibility`, and `better-colors` through the
UI Skills catalog; see docs/ui-skills-refinement.md. Keep established Aether
identity instead of treating any reference as permission to flatten its glass.
Hover-only shared styles belong behind `(hover: hover)`; keyboard selection
stays outside that query. Scrollable overlays contain overscroll. Solid, device
reduced-transparency and forced-colors preferences always override glass paint.
