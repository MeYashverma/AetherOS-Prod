# Design intelligence and transformation evidence

<!-- docs-visual:start -->
![Design intelligence and transformation evidence — design & craft](images/covers/docs-design-intelligence.svg)

[Documentation](README.md) · [Project overview](../README.md)
<sub>[What was researched, rather than assumed](#what-was-researched-rather-than-assumed) · [Live versus repository investigation](#live-versus-repository-investigation) · [Priority audit and implemented decisions](#priority-audit-and-implemented-decisions) · [Architecture decisions](#architecture-decisions)</sub>
<!-- docs-visual:end -->

> **Implementation history.** Test totals, cache identifiers, external research
> and timing observations below belong to their original batches—not a fresh
> certification. Read the [current fact-check ledger](current-status.md) for
> rerun results and corrections. Later corrections supersede earlier decisions.

Date: 2026-11-22. Baseline: 9576f9f7025c75433949b2b03f66eb7a2c8db349.

## What was researched, rather than assumed

All six requested top-level references were individually fetched. Four skill
repositories were shallow-cloned for reading outside the project. Actual skill
files, not just their landing-page descriptions, informed these decisions:

| Reference | Actual material read | Application / deliberate exclusion |
|---|---|---|
| [SaifCodes article](https://www.saifcodes.com/blog/best-design-skills-ai-agents-2026) | All three article chunks; its five underlying skills, below | Compare approaches, not popularity. Article is not a controlled quality benchmark. |
| [founder-skill](https://github.com/Jakeschincariol/founder-skill) | skills/founder-brand/SKILL.md; founder-board/lenses.md | One product promise; focus, own the whole experience, original identity. Business-validation agents are not real user research; no invented customer evidence. |
| [Napkin](https://github.com/blader/napkin) | Root SKILL.md v6 | Curated, short repo runbook with concrete replacement actions. It is engineering memory, **not** a visual composition framework. |
| [Ponytail](https://github.com/DietrichGebert/ponytail) | skills/ponytail/SKILL.md; package structure | Fix shared callers, reuse native controls, test nontrivial logic, no dependency for a few lines. It is engineering simplicity, **not** a visual toolkit. |
| [Claude Mem](https://github.com/thedotmack/claude-mem) | README; docs/public/architecture/overview.mdx and search-architecture.mdx | Compact index → selected details. Durable product/design/research/runbook docs, no SQLite/Chroma/worker installation in this static site. Per-record token ratios are not proven recall or overall savings. |
| [awesome-design-md](https://github.com/voltagent/awesome-design-md) | Repo inventory; actual Apple and Raycast DESIGN.md analyses | Explicit roles for color, type, spacing and materials. Analyses are not official brand guidance. Adapt hierarchy and documentation discipline; do not copy marketing layouts, logos or brand tokens. |

### The five underlying design skills

- [Anthropic frontend-design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md): deliberate palette, identity, type and restraint; plan/build/critique. Apply to an OS rather than introducing a marketing hero.
- [Impeccable](https://github.com/pbakaus/impeccable/blob/main/.claude/skills/impeccable/SKILL.md) plus reference/craft-floor.md: distinguish Operate from Persuade; inspect incumbent truth; audit, distill, harden, adapt, polish. Read source directly; did not execute downloaded launchers or install hooks.
- [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/ui-ux-pro-max/SKILL.md): accessibility and touch-target priorities, legible text, consistent tokens. No automatic palette-generator installation.
- [Taste](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md): real-browser finish gate and consistent edges are useful; full-screen marketing sections, dealt hero scenes and obligatory motion do not fit a working desktop.
- [Vercel web-design-guidelines](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md) and actual [review rules](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md): semantic controls, labels, focus, reduced motion, overflow, honest async states. Launcher div actions became buttons; native tab/Enter/Space now work.

No third-party skill scripts were installed in AetherOS or treated as authoritative
instructions. The request and existing product constraints take priority.

## Live versus repository investigation

The live root https://yashardcore.devs.surf/ was fetched successfully. Its document
includes the companion, current music workspace and 33/48 module configuration,
consistent with the broad baseline feature set. This is document-level evidence,
not a byte-for-byte deployment comparison or interactive certification. No new
changes have been deployed by this work. CNAME remains unchanged.

The local browser initially threw `gsap is not defined` because external runtime
hosts are inaccessible in this environment. This was a real startup dependency,
not an app-data failure. The desktop now loads its existing Three, GLTFLoader,
GSAP, Draggable and Lucide from pinned, same-origin distributions. Tailwind is
compiled at build time rather than compiled in the user's browser. Existing
network apps still require their remote APIs; vendoring the shell does not make
those integrations offline. Google Fonts can fail without preventing startup.

## Priority audit and implemented decisions

| Surface | Finding | Change / boundary |
|---|---|---|
| Startup | Five remote runtime script dependencies, unversioned Lucide, browser Tailwind compiler | Pinned local distributions, reproducible build script, generated static utility CSS, license notices and precache entries. No new browser library. |
| App content | Generic frost adapter removes structural paint throughout all apps, letting wallpaper affect reading contrast | Shared opaque reading/editing plane underneath those transparent wrappers; preserve media-owned paint and existing clear/balanced/solid frame settings. |
| Window chrome | Multiple competing visual layers and large shadows | Shared token layer: matte hierarchy, 16px windows, quiet borders and shadow. Existing app-specific layout remains. |
| Settings | Small description text, glass-on-glass groups, overly tracked labels | 22px headings, 13px titles, 12px supporting copy, stable grouped surfaces, 16px spacing and responsive wrapped rows. |
| Launcher | Mouse-only clickable divs, hover-only pin discoverability, no focus restoration | Native sibling launch/pin buttons with names; focus-visible and focus-within pin reveal; named search/dialog and restore prior focus on close. |
| Cross-app controls | Inconsistent focus, touch sizing, mobile input zoom | Common focus treatment; coarse-pointer 44px controls; 16px mobile input text; forced-color and reduced-motion fallbacks. |
| Identity | Apple logo as favicon, install and boot mark | Original Aether A mark for favicon/install/boot; legacy class identifiers retained to preserve behavior. Third-party product marks are not replaced. |
| Music / companion | Prior work intentionally preserves media lifetime and glass lyrics | No playback/iframe lifetime rewrite. Music's specialized glass surfaces remain; substantive audio/network certification is separate. |
| GPU-dependent views | WebGL creation could abort boot; ISS threw without an error state | Decorative background failure falls back to CSS; ISS renders a named retry/error state without removing telemetry. |
| All registered apps | Existing registry and source audit already document capability limits | Read existing audit; automated opening checks are additional smoke evidence, **not** complete workflow/visual review of every app. See refinement-validation.md. |

## Architecture decisions

- Keep classic-script/static architecture rather than introducing React or a backend.
- Add one explicit final product token/component layer rather than deleting style
  sheets whose dependencies have not been fully mapped. Further consolidation
  requires visual regression coverage; this change does not claim to remove all
  historical CSS layering.
- Build dependencies are exact versions, outputs committed, deploy stays static.
  Existing local scripts/config own generation; no obligatory CI/hosting migration.
- Do not claim a complete 48-app redesign or all six project phases finished.
  External embeds, real audio, permissions, live API reliability and every
  persistence/keyboard path require broader integration and human-device testing.
