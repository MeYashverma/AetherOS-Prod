# README design references

<!-- docs-visual:start -->
![README design references — design & craft](images/covers/docs-readme-design.svg)

[Documentation](README.md) · [Project overview](../README.md)
<sub>[References reviewed](#references-reviewed) · [Visual decisions](#visual-decisions) · [Maintenance](#maintenance) · [Documentation-wide extension](#documentation-wide-extension) · [Content-first revision](#content-first-revision)</sub>
<!-- docs-visual:end -->

This pass reviews actual project README source, not profile-stat templates.
The Pinterest inspiration URL returned HTTP 403, so its pins could not be
inspected. No claims are made about that board’s contents.

## References reviewed

| Project | Useful pattern | AetherOS adaptation |
|---|---|---|
| [Zen Browser](https://github.com/zen-browser/desktop#readme) | Compact identity, short purpose statement, direct product/documentation links | Concise centered introduction and three clear destinations |
| [Flow Launcher](https://github.com/Flow-Launcher/Flow.Launcher#readme) | Prominent visual identity, product imagery and in-page section navigation | Original editorial cover, real desktop capture and section jumps; no badge wall or decorative separators |
| [HeyForm](https://github.com/heyform/heyform#readme) | Product screenshot immediately after the introduction, followed by outcome-oriented capabilities | Show the real workspace before implementation detail; group features around work, curiosity and focus |

The source READMEs were retrieved using GitHub’s repository README API. These
are layout references, not endorsements, dependencies or claims that AetherOS
has equivalent maturity. No source artwork, logos or product screenshots were
copied.

## Visual decisions

- An original, lightweight SVG cover establishes a deliberate editorial identity.
  Its text is also represented by nearby native text and descriptive alt text.
- One full-width desktop screenshot explains the product before the gallery.
- A two-column, four-image gallery gives each workflow equal hierarchy without
  requiring four full-width scrolls. Full-size images and the guided tour remain
  one click away; small-screen readers can use the tour’s single-column layout.
- Native headings and an in-page index preserve navigation without custom CSS.
- Architecture and data graphs remain available in a native disclosure so the
  README works as a product entrance rather than a technical-report dump.
- Setup commands, project status and limitations remain visible and copyable.
- No star counters, invented CI badges, animated typing or unmeasured scores.

## Maintenance

`docs/images/readme-cover.svg` is original authored vector artwork. The six
JPEGs retain the capture provenance in [images/README.md](images/README.md).
GitHub strips arbitrary CSS and scripts; maintain the README with supported
Markdown, basic HTML tables, native disclosures and local image paths.

Run `python3 scripts/check-docs.py` after changes. Inspect GitHub’s rendered
README for sanitizer/layout differences; a local Markdown view is not exact
GitHub rendering certification.

## Documentation-wide extension

The same restrained ink/blue visual language now covers all project-authored
Markdown, including historical implementation records and asset source notes.
Category-specific original line icons provide visual orientation without emoji.
Native page titles remain outside the artwork for search, accessibility and
readers that do not load images. Each page links back to the documentation
index and project overview; the index instead links to setup and the tour.

`python3 scripts/style-documentation.py` reproduces the system. The documentation
checker validates the covers' SVG metadata, checks every authored page for
missing visual blocks and rejects emoji/pictographs. Third-party license files
are deliberately unchanged.

## Content-first revision

The documentation-wide header is now compact (140px), with native section jumps
instead of a repeated decorative caption. Subject-specific diagrams explain
material anatomy, media-clock ownership and verification scope. Source notes
show actual included artwork/portrait assets. The current fact-check ledger
separates repository contracts, controlled browser runs and external uncertainty.
