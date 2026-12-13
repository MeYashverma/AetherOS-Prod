# Full app redesign tracker

<!-- docs-visual:start -->
![Full app redesign tracker — evidence & delivery](images/covers/docs-app-redesign-tracker.svg)

[Documentation](README.md) · [Project overview](../README.md)
<sub>[Scope and current completion](#scope-and-current-completion) · [Design contract](#design-contract) · [Per-app worklist](#per-app-worklist) · [Batch 1: Anime, Manga Reader, World Factbook](#batch-1-anime-manga-reader-world-factbook)</sub>
<!-- docs-visual:end -->

## Scope and current completion

The request is to rebuild the registered apps covered by this campaign (48 at the time of writing; the registry has since grown to 57), preserving useful
capabilities, data and the restored Liquid Glass identity. Earlier shared
craft/material passes do **not** count as a from-scratch app redesign.

**Current batch: 3 rebuilt interfaces / 48 apps. Remaining: 45.**
This is an implementation tracker, not a claim that the remaining apps have
received dedicated from-scratch rebuilds.

For cross-origin editors/viewers, Aether owns the surrounding application and
handoffs, not the provider's internal interface. Never fake a redesigned remote
editor or remove the existing provider merely to make screenshots consistent.

## Design contract

- Derive layouts from tasks rather than putting every app in equal cards.
- Preserve Aether's Liquid Glass frames/title bars and stable reading surfaces.
- Apply the already-reviewed frontend-design/Impeccable, Unslop, UI Skills,
  accessibility, restrained motion and native-control guidance in DESIGN.md.
- Real buttons/links, named fields, distinct loading/empty/error states,
  keyboard/touch navigation and explicit local-storage boundaries.
- Preserve IDs/API contracts where needed; replace obsolete markup and styles,
  not just layer another theme over them. No heavy framework/backend migration.
- Validate workflows with actual controls and controlled fixtures, then record
  remote/hardware limits separately. Frames are not complete workflows.

## Per-app worklist

| App | Task-driven layout | From-scratch status |
|---|---|---|
| System Settings (`settings`) | Searchable preference navigator; grouped controls; live material preview | Pending; existing implementation retained |
| About AetherOS (`about`) | Project guide, capability facts and source history, not a marketing hero | Pending; existing implementation retained |
| Terminal (`terminal`) | Command workspace with history, output and contextual help | Pending; existing implementation retained |
| Files (`filemanager`) | Archive navigator, sortable file list and inspector/editor | Pending; existing implementation retained |
| WikiBoard (`wikiboard`) | Canvas-first research with a compact tool rail and card inspector | Pending; existing implementation retained |
| Web Browser (`browser`) | Reader-first tabs, address/search and clear embed fallback | Pending; existing implementation retained |
| Music & Podcasts (`media`) | Persistent playback stage, discovery and transcript/lyrics workspace | Pending; existing implementation retained |
| Stickers & Profiles (`stickers`) | Image-led search, collection browsing and asset inspector | Pending; existing implementation retained |
| World Radio (`radiobrowser`) | Station directory, persistent player and favorites queue | Pending; existing implementation retained |
| Weather (`weather`) | Place search, current conditions and a legible forecast timeline | Pending; existing implementation retained |
| News & RSS (`feed`) | Source/filter navigation, story list and focused article reader | Pending; existing implementation retained |
| Activity & Speed (`sysmon`) | Measured page activity and explicit network-test workflow | Pending; existing implementation retained |
| Task Manager (`taskmanager`) | Open-window list, inspect/close actions and measurement limits | Pending; existing implementation retained |
| Focus & Soundscapes (`focus`) | Session instrument, task checklist and independent sound mixer | Pending; existing implementation retained |
| Dev Studio (`devpad`) | Document navigation, editor/preview and developer-tool drawer | Pending; existing implementation retained |
| Kanban Board (`kanban`) | Board navigation, task composer and accessible move controls | Pending; existing implementation retained |
| Photo Booth (`photobooth`) | Viewfinder-first composition, effects rail and capture tray | Pending; existing implementation retained |
| SynthPad Studio (`synthstudio`) | Playable keys, instrument controls, sequencer and scope | Pending; existing implementation retained |
| Photopea Studio (`photopea`) | Project handoff, persistent external editor and save-back state | Pending; existing implementation retained |
| Whiteboard Studio (`whiteboard`) | Canvas/provider workspace with explicit save/import handoffs | Pending; existing implementation retained |
| Retro & 3D Makers (`chiptune`) | Tool chooser, persistent editor and provider capability notes | Pending; existing implementation retained |
| World Museum Gallery (`worldmuseums`) | Art-led collection browse and zoomable work inspector | Pending; existing implementation retained |
| Open Bookshelf (`gutendex`) | Book catalog, local import and a focused reading instrument | Pending; existing implementation retained |
| Earth Monitor (`earthpulse`) | Observation list, map and event detail; explicit source status | Pending; existing implementation retained |
| Space Launches (`spacexhub`) | Launch agenda, mission detail and sourced countdown | Pending; existing implementation retained |
| 3D Solar System & Sky (`stellarium`) | Viewer selection and edge-to-edge external sky workspace | Pending; existing implementation retained |
| Atlas & Landmarks (`georadar`) | Map viewport, nearby entries and place inspection | Pending; existing implementation retained |
| World Factbook & FX (`worldfactbook`) | Alphabetical country directory and fact/economy dossier | Rebuilt; controlled-fixture browser workflow passed |
| Archive & DOS Vault (`wayback`) | Archive query, confirmed snapshot timeline and persistent viewer | Pending; existing implementation retained |
| Winamp + SomaFM (`winamp`) | Preserved classic player with a clear station directory | Pending; existing implementation retained |
| GitHub Explorer (`ossradar`) | Repository search, file navigator and source-reading workspace | Pending; existing implementation retained |
| Shader Studio (`shadertoy`) | Shader editor, live stage, compiler diagnostics and capture | Pending; existing implementation retained |
| Code Sandbox (`codeplay`) | Source panes, preview/console and explicit run controls | Pending; existing implementation retained |
| Device Sync (`aetherbridge`) | Pair, inspect connection, select content and transfer stages | Pending; existing implementation retained |
| AetherLink P2P (`aetherlink`) | Peer state, transfer queue, clipboard and chat | Pending; existing implementation retained |
| Discord Presence (`presence`) | Profile status and separately validated webhook composer | Pending; existing implementation retained |
| ISS 3D Tracker (`iss`) | Orbit viewport, actual observation state and track inspection | Pending; existing implementation retained |
| NASA Space (`nasa`) | Image/archive browse with dated science captions and source links | Pending; existing implementation retained |
| Flight Radar (`globe`) | Flight map, coverage state and aircraft inspector | Pending; existing implementation retained |
| Crypto Markets (`market`) | Watchlist, primary candle chart and conversion tool | Pending; existing implementation retained |
| Arcade (`games`) | Game library and persistent play surface with keyboard exit | Pending; existing implementation retained |
| Retro TV (`ytchtv`) | Retain CRT character; channel guide and accessible tuner controls | Pending; existing implementation retained |
| Reddit Gallery (`memes`) | Source selection, image gallery and keyboard-friendly lightbox | Pending; existing implementation retained |
| Anime (`anime`) | Catalog collections and series dossier with on-demand trailer | Rebuilt; controlled-fixture browser workflow passed |
| Manga Reader (`manga`) | Discovery, saved reading list, chapter matching and page reader | Rebuilt; controlled-fixture browser workflow passed |
| Character Dex (`entityscanner`) | Reference search, character inspector and separate mini-game | Pending; existing implementation retained |
| Floor796 Panorama (`floor796`) | Panorama-first viewer with concise provider controls | Pending; existing implementation retained |
| Wplace World Canvas (`wplace`) | Map-canvas viewer with clear external edit/open boundary | Pending; existing implementation retained |

## Batch 1: Anime, Manga Reader, World Factbook

Implemented new app templates and explicit layout classes in
`styles/catalog-studios.css`, replacing their inherited stacked list/detail
layouts. Native headers, search, collection/filter controls, result lists,
readable dossiers and source/persistence footers are purpose-built. Narrow
windows switch panes without destroying their content; wide windows keep
browsing and details together. Selected result focus is restored on return.
The three apps own their tools, so the old generic fleet toolbar is not
duplicated above them.

### Anime

Airing/season/recommendation/search collections, safe result cards, series
dossier, synopsis, scores and episode facts, official-provider links, first-page
episode listing, and a trailer iframe created only on an explicit request.
Provider strings use DOM text rather than interpolated event handlers. Trailer
URLs are constrained to validated YouTube embed paths. No cast feature is
claimed: the old engine did not actually implement one.

### Manga Reader

Discovery/search, readable title dossier, durable reading list, add/remove and
JSON export, chapter match/selection and an image-page reader. Existing storage
key/shape is retained. Corrupt saved data is not silently overwritten; blocked
storage is reported as session-only. Chapter lookups cannot write into detached
title panels. The previous reading-list Chapters button could do nothing when
no detail panel existed; it now opens the title before resolving chapters.
External edition matching is explicitly labelled as something to verify.

### World Factbook

Alphabetical directory, region/capital/code filters, selected-country dossier,
flags when provided, missing values labelled rather than converted to zero,
GDP history, dated FX references, neighboring-country navigation, map handoff
and export of the selected record. Zero coordinates remain valid; missing
coordinates no longer silently become a default location. Export is unavailable
until a country is selected. Default browsing no longer auto-selects India.

### Validation

- Build and full Node suite: **331/331 passed**, including seven new redesign
  regressions and the pre-existing country/anime race tests.
- `npm run test:browser:catalogs`: real controls at 390px and 1280px with
  controlled provider responses: search/selection, selected-result focus return,
  Manga save/reload/remove, country capital filtering/neighbor navigation/GDP.
  Pane bounds checked; no force-clicks; no uncaught page errors. Other remote
  traffic blocked; WebGL unavailable. Selected renders visually inspected.
- Broad browser regression rerun passed: editor/preview, Focus completion,
  Kanban move/delete/undo/focus, reload persistence and all 48 app frames at
  390px and 1024px. Those 96 frame checks are not 48 complete workflows.
- Python server suite: **9/9 passed**. `git diff --check`: clean.
- Cache v109 includes the new stylesheet. CNAME/static hosting unchanged.

Not verified: real streaming playback, live Jikan/MangaDex/country/FX/GDP
providers, full MangaDex chapter/image loading on a real edition, physical
touch/assistive-technology workflows or all-app contrast certification. The
chapter lifecycle and trailer URL checks have unit coverage; mocked browsing is not proof
of remote-service availability. Nothing has been deployed.
