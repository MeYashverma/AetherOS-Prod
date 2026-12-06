# AetherOS documentation

<!-- docs-visual:start -->
![AetherOS documentation — guides & reference](images/covers/docs-readme.svg)

[Project overview](../README.md) · [Guided tour](demo.md) · [Getting started](getting-started.md)
<sub>[Choose a path](#choose-a-path) · [Design and engineering references](#design-and-engineering-references) · [Specialized systems](#specialized-systems) · [Reading historical records correctly](#reading-historical-records-correctly) · [README presentation](#readme-presentation) · [Images and diagrams](#images-and-diagrams)</sub>
<!-- docs-visual:end -->

A practical guide to using, understanding and contributing to the browser workspace.

[Live site](https://yashardcore.devs.surf/) · [Repository overview](../README.md) · [Product principles](../PRODUCT.md)

![AetherOS desktop](images/desktop.jpg)

[**Current status and fact-check ledger →**](current-status.md)

## Choose a path

| I want to… | Read |
|---|---|
| Run the desktop | [Getting started](getting-started.md) |
| See a complete demonstration | [Guided tour](demo.md) |
| Understand the app catalog | [48-app reference](apps.md) |
| Understand code and data boundaries | [Architecture](architecture.md) |
| Run checks or reproduce evidence | [Testing](testing.md) |
| Follow the dedicated app rebuild | [Current redesign tracker](app-redesign-tracker.md) |

## Design and engineering references

- [Design system](../DESIGN.md): materials, typography, spacing and interaction contract.
- [Design intelligence](design-intelligence.md): original reference research and scope.
- [Unslop application](unslop-refinement.md): nine-pass craft audit; read the material correction at its top.
- [UI Skills follow-up](ui-skills-refinement.md): restored glass, color roles and touch/hover behavior.
- [Workspace refinement](workspace-refinement.md): persistence, imports, lifecycle and reader work.
- [Validation record](refinement-validation.md): evidence and remaining verification limits.

## Specialized systems

- [Desktop artwork, dock and wallpapers](desktop-design.md)
- [Dynamic Island and companion](dynamic-island.md)
- [Music playback and Verci integration](music-and-verci.md)
- [Music discovery](music-discovery.md)
- [Source-level app audit](app-audit.md)

## Reading historical records correctly

[app-redesign-progress.md](app-redesign-progress.md) records earlier coordinated workspace work. Its “48/48 coverage” statement does not mean 48 bespoke native rebuilds. [app-redesign-tracker.md](app-redesign-tracker.md) is the current from-scratch tracker: 3 rebuilt / 48 total. External viewer interiors remain provider-owned.

Test counts in older batch reports describe those runs. Use [testing.md](testing.md) for commands and keep new results tied to their exact scope. Screenshots in this documentation show the local working tree, not proof of the deployed revision.

## README presentation

[Reference review and design decisions](readme-design.md): direct project README
research, visual hierarchy and GitHub-compatible presentation.

## Images and diagrams

[Asset provenance](images/README.md) describes the captures, demonstration content and graph sources. Regenerate diagrams with `python3 scripts/generate-docs-diagrams.py`. Do not replace real interface screenshots with generated mockups or add charts without a measurable source.
