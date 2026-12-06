<!-- readme-design:custom -->
<p><a href="../../README.md">AetherOS</a> / <a href="../../docs/README.md">Engineering</a> / Runtime</p>

<img src="../app-icons/codeplay.svg" alt="" width="56" height="56">

# Local by design.

### Pinned boot libraries. Static delivery. No runtime CDN dependency for startup.

This directory contains the **build-generated browser distributions** used by
the desktop. Keep source-of-truth changes in the npm manifest, lockfile and
[build script](../../scripts/build-ui.mjs)—not in minified files.

![Build pipeline from pinned npm dependencies through the UI build to same-origin static browser files, using actual AetherOS app icons](../../docs/images/runtime-pipeline.svg)

## One repeatable build

From the repository root:

```sh
npm ci
npm run build:ui
```

The build copies **five boot scripts**, copies the available Three.js/Lucide
license notices, and compiles utility CSS to `styles/utilities.css`. The committed
outputs can be served directly; production does not need a Node application server.

## Know what ships

| Dependency | Pinned version | Purpose | Terms |
| :--- | :--- | :--- | :--- |
| GSAP + Draggable | **3.12.2** | Animation and window dragging | GreenSock notices and standard-license URL retained in both distribution headers |
| Three.js + GLTFLoader | **0.128.0** | Browser 3D and model loading | [MIT notice](LICENSE-three.txt) |
| Lucide | **0.468.0** | Shared control icons | [ISC notice with Feather attribution](LICENSE-lucide.txt) |

**Build and test only:** Tailwind CSS **3.4.19** compiles utilities; jsdom
**26.1.0** supplies DOM APIs for Node tests. Neither is added here as a browser
runtime bundle. These are pinned versions, not a claim to use the newest releases.

## Two icon roles. One product.

<p>
<img src="../app-icons/devpad.svg" width="48" height="48" alt="Dev Studio Fluent icon">
<img src="../app-icons/kanban.svg" width="48" height="48" alt="Kanban Fluent icon">
<img src="../app-icons/focus.svg" width="48" height="48" alt="Focus Fluent icon">
<img src="../app-icons/settings.svg" width="48" height="48" alt="Settings Fluent icon">
</p>

**Microsoft Fluent Color** artwork identifies apps in the launcher and these
READMEs. **Lucide** provides shared interface controls. Do not substitute emoji
or add another decorative icon family.

[Fluent source manifest](../app-icons/SOURCES.json) · [Fluent MIT notice](../app-icons/LICENSE.txt)

## Updating safely

1. Review upstream compatibility and terms before changing a pinned version.
2. Update the manifest and lockfile together, then run the UI build.
3. Keep copied filenames, entry-point references and service-worker assets aligned.
4. Run the regression and relevant browser suites; test actual graphics/media capabilities separately.
5. Refresh dependency documentation and the shell cache when boot assets change.

Do not edit vendor distributions by hand or relicense them as project-owned code.
In particular, the bundled GSAP headers do **not** constitute an MIT license.

<details>
<summary><strong>What local startup does not promise</strong></summary>

Remote media, external embeds, APIs, optional model downloads and remote font
requests can still need connectivity. Manrope is bundled with a system fallback;
Google Fonts availability is not required for that local font. Static hosting
does not supply optional adapter/token/signaling infrastructure.

</details>

[Architecture](../../docs/architecture.md) · [Verification guide](../../docs/testing.md) · [Current fact-check ledger](../../docs/current-status.md)
