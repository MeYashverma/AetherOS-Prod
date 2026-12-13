# Refinement validation

<!-- docs-visual:start -->
![Refinement validation — evidence & delivery](images/covers/docs-refinement-validation.svg)

[Documentation](README.md) · [Project overview](../README.md)
<sub>[Automated checks](#automated-checks) · [Browser conditions and actual interactions](#browser-conditions-and-actual-interactions) · [Per-app opening smoke inventory](#per-app-opening-smoke-inventory) · [Not verified / still remaining](#not-verified--still-remaining) · [Continued deeper pass](#continued-deeper-pass) · [Unslop craft pass](#unslop-craft-pass)</sub>
<!-- docs-visual:end -->

> **Implementation history.** Test totals, cache identifiers, external research
> and timing observations below belong to their original batches—not a fresh
> certification. Read the [current fact-check ledger](current-status.md) for
> rerun results and corrections. Later corrections supersede earlier decisions.

Date: 2026-11-22. Local static preview: port 4174. No production deployment.

## Automated checks

- Final full Node suite, including the ISS fallback addition: **317/317 passed**.
- New foundation suite including the ISS retry case: **6/6 passed**.
- Wallpaper/static server: **9/9 passed**.
- `npm run build:ui` succeeded; `git diff --check` passed.

## Browser conditions and actual interactions

Chromium 158 via Playwright in this Linux sandbox. External requests blocked for
deterministic local checks; WebGL explicitly unavailable in the final 48-app pass.
This tests graceful degradation, not successful external feeds or GPU rendering.

- All 48 originally registered windows opened; optional modules enabled only in the test browser.
- Each was closed through `winManager.closeWindow` before continuing.
- No uncaught JavaScript errors in the final pass; no outer body horizontal overflow
  at the sampled desktop size. Inner scrollers and every descendant were not audited.
- ISS first exposed an uncaught WebGL error. The implementation now retains telemetry
  and presents an explicit 3D-unavailable explanation and retry control.
- Launcher displayed 33 default enabled apps; searching “weather” returned Weather
  and Earth Monitor through description matching. Native Enter launched Weather.
- Unmatched query displayed a genuine no-results state.
- Settings search “privacy” returned the privacy/locking controls.
- Night computed reading plane rgb(9,10,12), header rgb(17,19,22).
- Day computed reading plane rgb(247,248,250); day preference survived page reload.
- Settings/document width checked at 390, 768, 1024 and 1920px; no page overflow.
- 390px screenshot: horizontal Settings navigation, wrapped settings actions,
  scrollable dock and contained window. Night desktop and day mobile screenshots
  were visually inspected. This is not 48-app mobile workflow verification.

## Per-app opening smoke inventory

| App ID | Window opened | Outer body contained | Uncaught errors |
|---|---|---|---|
| settings | Yes | Yes | 0 |
| about | Yes | Yes | 0 |
| terminal | Yes | Yes | 0 |
| filemanager | Yes | Yes | 0 |
| wikiboard | Yes | Yes | 0 |
| browser | Yes | Yes | 0 |
| media | Yes | Yes | 0 |
| stickers | Yes | Yes | 0 |
| radiobrowser | Yes | Yes | 0 |
| weather | Yes | Yes | 0 |
| feed | Yes | Yes | 0 |
| sysmon | Yes | Yes | 0 |
| taskmanager | Yes | Yes | 0 |
| focus | Yes | Yes | 0 |
| devpad | Yes | Yes | 0 |
| kanban | Yes | Yes | 0 |
| photobooth | Yes | Yes | 0 |
| synthstudio | Yes | Yes | 0 |
| photopea | Yes | Yes | 0 |
| whiteboard | Yes | Yes | 0 |
| chiptune | Yes | Yes | 0 |
| worldmuseums | Yes | Yes | 0 |
| gutendex | Yes | Yes | 0 |
| earthpulse | Yes | Yes | 0 |
| spacexhub | Yes | Yes | 0 |
| stellarium | Yes | Yes | 0 |
| georadar | Yes | Yes | 0 |
| worldfactbook | Yes | Yes | 0 |
| wayback | Yes | Yes | 0 |
| winamp | Yes | Yes | 0 |
| ossradar | Yes | Yes | 0 |
| shadertoy | Yes | Yes | 0 |
| codeplay | Yes | Yes | 0 |
| aetherbridge | Yes | Yes | 0 |
| aetherlink | Yes | Yes | 0 |
| presence | Yes | Yes | 0 |
| iss | Yes | Yes | 0 |
| nasa | Yes | Yes | 0 |
| globe | Yes | Yes | 0 |
| market | Yes | Yes | 0 |
| games | Yes | Yes | 0 |
| ytchtv | Yes | Yes | 0 |
| memes | Yes | Yes | 0 |
| anime | Yes | Yes | 0 |
| manga | Yes | Yes | 0 |
| entityscanner | Yes | Yes | 0 |
| floor796 | Yes | Yes | 0 |
| wplace | Yes | Yes | 0 |

## Not verified / still remaining

- Successful ISS hardware rendering, actual YouTube/radio audio, browser voices,
  camera permission flows, remote API availability and third-party embed policy.
- Complete screen-by-screen visual redesign and workflow checks for all 48 apps.
- Every app’s persistence, import/export, empty/loading/error and keyboard paths.
- Real touch hardware, Safari/Firefox, assistive technology and full contrast audit.
- Broad performance benchmarks: software-rendered sandbox FPS is not a valid
  end-user GPU performance measurement. No Lighthouse or performance-score claim.
- Production/live interactive parity; the live HTML was fetched, not end-to-end tested.

GitHub Pages configuration was read through the GitHub API: legacy build from
`main`, root `/`, currently built at the existing custom domain. No Actions
workflow was assumed or introduced.

The project remains static and CNAME is unchanged. Changes are saved on the working
branch; no push, PR merge, Pages deployment or custom-domain change was performed.
Do not describe this foundation pass as the entire requested transformation.

## Continued deeper pass

See [workspace-refinement.md](workspace-refinement.md) for real editing/task/board
workflow tests, saved-data recovery, WikiBoard import boundaries, ISS request
lifecycle, labeled controls and the 96 phone/laptop app-frame checks. The
reproducible browser runner is `npm run test:browser` (optional Playwright setup).

## Unslop craft pass

See [unslop-refinement.md](unslop-refinement.md) for the credited skill source,
audit, direction, nine-pass application and verification boundaries. Latest full
Node run: **322/322 passed**; Python **9/9**. All three browser runners passed:
workspace persistence/controls plus 96 frame checks, controlled reader workflows,
and day/night/touch-sized craft checks. This does not supersede the unverified
integration/device/accessibility scope above. No production deployment.

## UI Skills and restored glass

Current material contract and verification: [ui-skills-refinement.md](ui-skills-refinement.md).
Latest Node suite **324/324**, Python **9/9**. Material/clarity, design, reader and
workspace browser runners passed. The prior opaque-window decision is superseded:
frames/title bars are glass; actual reading/editing content stays stable.
