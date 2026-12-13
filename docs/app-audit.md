# App audit and implementation boundaries

<!-- docs-visual:start -->
![App audit and implementation boundaries — evidence & delivery](images/covers/docs-app-audit.svg)

[Documentation](README.md) · [Project overview](../README.md)
<sub>[Improvements in this change](#improvements-in-this-change) · [Remaining work / acceptance boundaries](#remaining-work--acceptance-boundaries) · [Automatic metadata](#automatic-metadata) · [Per-app findings](#per-app-findings) · [Follow-up: Mac-style lock, author voice & app-wide polish](#follow-up-mac-style-lock-author-voice--app-wide-polish)</sub>
<!-- docs-visual:end -->

All **57 registered apps** received a static source review. This is not a claim that
all external APIs, embeds, devices or permission paths were exercised live.
The same inventory powers About → App guide and each window’s information button.

## Improvements in this change

- Removed invented hardware specifications, static fictional release history and performance guarantees from About.
- Added Yash Verma attribution with portfolio/source links; registry-derived counts, browser observations, implementation links and capability boundaries.
- Changelog fetches real GitHub main commits, caches for 15 minutes, and falls back to a clearly labelled bundled Git snapshot (cached data expires after 24 hours).
- Workspace privacy curtain: responsive glass layout, accessible modal/focus isolation, restored focus, passphrase verifier (PBKDF2-SHA256, 210,000 iterations, random salt), legacy migration, five-attempt cooldown and no plaintext settings field. This does not encrypt files or prevent same-origin script/devtools access. Background audio/network may continue. Ctrl/⌘+Shift+L leaves the browser address-bar shortcut intact.
- Photopea and diagrams.net bridges check exact origin AND active iframe source, bound incoming payload sizes, and target exact outgoing origins. Photopea script arguments use JSON serialization.
- Sandbox console checks iframe identity and message schema, caps text at 8,000 characters and retains at most 200 rows. This does not stop hostile sandbox code consuming CPU.
- Sample revenue card is explicitly labelled; decorative music animation no longer claims to be a measured spectrum. Playback timing uses actual audio time or displays unavailable.
- VFS writes/deletes/metadata transactions report session-only fallback rather than silently implying persistence. Session-only file writes survive subsequent cached reads, but not reload.
- Task Manager lists all closed apps instead of silently truncating to twelve; removed seeded performance chart samples.

## Remaining work / acceptance boundaries

Permission denial, media cleanup on every error path, relay outages, third-party embed policy changes, large datasets, reduced-capability browsers and full mobile visual QA need ongoing testing. The regex tester requires a Web Worker and stops it after 750 ms; JWT decode is not signature verification. Provider credentials stored in the browser are not secrets. No external provider uptime or universal 60 FPS guarantee is made.

## Automatic metadata

Run `python3 scripts/generate-project-metadata.py` at build/release time. It reads tracked source paths and real Git commits; revision means snapshot origin, not proof of the deployed bundle revision. About also refreshes GitHub history automatically; no API key is required. Offline use shows the bundled snapshot with a freshness warning. Do not hand-author release entries.

## Per-app findings

These entries are synchronized with `assets/app-audit.json`. They describe
source-level capability, not successful live-provider or device checks.

### System Settings (`settings`) · local

[Implementation](../src/modules/shell-and-theme.js). Local preferences, feature gates, themes and optional wallpaper adapters.

**Boundary:** Browser-stored client keys and backups are not a secret vault; provider keys belong on a backend.

### About Me (`about`) · local

[Implementation](../src/modules/portfolio-apps.js). Source-backed personal profile: identity, current work, interests and verified profile links from assets/data/profile.js.

**Boundary:** Profile copy is maintained in this repository; live counters only appear where a public API actually answers.

### Terminal (`terminal`) · local

[Implementation](../src/modules/diagnostics-and-tasks.js). JavaScript command dispatcher operating on the browser VFS.

**Boundary:** JavaScript command console, not a Unix shell. The ping command is an HTTP timing probe, not ICMP or a reachability guarantee. Cannot execute host commands or inspect OS processes.

### Files (`filemanager`) · hybrid

[Implementation](../src/modules/workspace-apps.js). IndexedDB files, uploads, previews and Wikipedia imports.

**Boundary:** Browser storage may be denied or evicted; saves await transaction results and disclose session-only fallback. Nested file paths and custom empty folders are mounted from stored data. No host filesystem access, trash, undo deletion, or recursive folder deletion.

### WikiBoard (`wikiboard`) · hybrid

[Implementation](../src/modules/workspace-apps.js). WikiBoardEngine DOM/SVG research canvas, validated HTTP(S)/YouTube additions and editable v2 JSON board export.

**Boundary:** Browser storage is not a backup; failed saves are reported. Remote card content may be blocked and imported board content should be trusted.

### Web Browser (`browser`) · embed

[Implementation](../src/modules/web-and-feeds.js). Iframe navigation plus a reader/clipper.

**Boundary:** Reader/embed workspace, not a complete browser. HTTP(S) URLs only; per-tab navigation works within the reader. Public relays require per-URL consent and can see the full URL. Third-party embeds may be blocked. External favicon services may receive domains.

### Music & Podcasts (`media`) · hybrid

[Implementation](../src/modules/media-and-lyrics.js). Music-theater player adapters, podcast/audio playback, LRCLIB and Last.fm metadata.

**Boundary:** External presence is not a playback clock. Missing lyrics do not imply an instrumental track. Legacy visual meter is not an FFT.

### Stickers & Profiles (`stickers`) · network

[Implementation](../src/modules/media-library.js). Manual StickersAPI media search with source links and fallbacks.

**Boundary:** CDN failures and content moderation depend on providers; automatic reaction matching is heuristic.

### World Radio (`radiobrowser`) · network

[Implementation](../src/modules/radio-and-youtube.js). Radio Browser directory, latest-search-wins filtering, browser favorites/export and validated HTTP(S) audio streams.

**Boundary:** Unknown bitrates remain unknown. Stream URLs may be blocked, unavailable or insecure. Browser storage failures are reported; a flat visualizer means audio analysis is unavailable, not simulated audio.

### Weather (`weather`) · network

[Implementation](../src/modules/space-and-weather.js). Explicit city match selection or permission-based device coordinates; Open-Meteo forecast/AQI with local-time hourly/daily views, units, timeout/cancellation and labelled cached fallback.

**Boundary:** Live provider access not verified in this sandbox. Forecast models are not local sensors or severe-weather alerts. Optional AQI may be unavailable; cached refresh failures are labelled. Selected coordinates are browser-stored and shared with Open-Meteo on requests. No silent IP lookup/default local city.

### News & RSS (`feed`) · network

[Implementation](../src/modules/web-and-feeds.js). Curated HN/DEV/GitHub/Reddit API reading room with per-source cached/error states, safe plain-text reader, tab-session read filters, validated saved links/export and awaited visible-text clipping.

**Boundary:** Not a general RSS subscription client. Source APIs may be blocked, rate-limited or unavailable; live access not verified here. DEV preview is bounded plain Markdown; HN is a partial discussion, other sources summaries. Saved links are not offline articles; browser storage can fail. Shared shell digest scheduling remains active when enabled.

### Activity & Speed (`sysmon`) · local

[Implementation](../src/modules/diagnostics-and-tasks.js). requestAnimationFrame deltas, optional JS heap/storage/battery APIs and network speed requests.

**Boundary:** Measures this page, not host CPU/RAM. Missing metrics must remain unavailable; speed tests transfer data.

### Task Manager (`taskmanager`) · local

[Implementation](../src/modules/diagnostics-and-tasks.js). Native window inventory with confirmed close/focus actions, bounded measured browser-page heap/DOM/timer-delay history, pause/resume and JSON report export.

**Boundary:** Not an OS process manager: no per-app CPU or RAM, and window close is not a device process kill. Heap is an optional browser estimate; callback delay includes timer scheduling/throttling effects. Session-only history, skipped while hidden or paused. Export includes open window titles.

### Focus & Soundscapes (`focus`) · local

[Implementation](../src/modules/focus-and-devpad.js). Pomodoro/session state and generated WebAudio soundscapes.

**Boundary:** Timer uses wall-clock deadlines while this page is running; closing/reloading ends the timer. Noise and two-tone pads are synthesized locally, not recordings or validated health interventions. Browser storage may be unavailable.

### Dev Studio (`devpad`) · local

[Implementation](../src/modules/focus-and-devpad.js). Markdown editor and JSON/Base64/JWT/regex/SHA tools.

**Boundary:** JWT decoding does not verify signatures. Regex runs in a worker with a 750 ms timeout and bounded input/output. Markdown is a limited renderer. Browser storage is not a backup; export important documents.

### Kanban Board (`kanban`) · local

[Implementation](../src/modules/power-tools.js). Saved boards/cards, priorities, drag-and-drop and export.

**Boundary:** Local single-browser board, not multi-user collaboration. Edits, moves and one-level deletion undo are supported; use Markdown export as a backup. Storage errors leave data session-only.

### Photo Booth (`photobooth`) · local

[Implementation](../src/modules/native-media-studios.js). Opt-in video capture, local image import, nine canvas effects, cancellable countdown/strips, session gallery, PNG download and awaited Files saves.

**Boundary:** Camera requires permission and a secure context; physical webcam not certified. Clearly labelled procedural demo is not camera input. Creative filters are not thermal or medical imaging. Last 12 captures are session-only until downloaded or durably saved; import is limited to 10 MiB/16 MP (pixel check after decoding). Close invalidates requests and stops camera tracks.

### SynthPad Studio (`synthstudio`) · local

[Implementation](../src/modules/native-media-studios.js). Local Web Audio one-shot instruments, live output waveform, editable 16-step drum grid, look-ahead audio clock, master gain, validated pattern save/import/export.

**Boundary:** Synthesised tones/noise, not sampled instruments or a DAW. Starts with an empty pattern; named grooves are examples. Patterns are session-only until saved in browser or exported as JSON, not audio. No recording, MIDI or held-note envelopes. Playback stops on close or hidden tab; browser audio and background policies apply. Headless output verified, not real-device listening/latency certification.

### Photopea Studio (`photopea`) · embed

[Implementation](../src/modules/opensource-webapps-suite.js). Explicit Photopea connection, ready-message-gated canvas presets and bounded local-file bridge, requested PNG/WebP export, awaited Files save and retained download.

**Boundary:** Third-party editor, not native; opened files are shared with its iframe. Live provider availability unverified. Exact source/origin checks and 25 MiB limits apply. Raster exports do not preserve layers; use provider PSD save. Timeout disables bridge until reload. External links do not transfer unsaved editor state.

### Whiteboard Studio (`whiteboard`) · embed

[Implementation](../src/modules/opensource-webapps-suite.js). Explicit visual selection of Excalidraw, diagrams.net or tldraw; diagrams.net ready handshake, validated editable XML import/download and awaited Files saving.

**Boundary:** Third-party embeds with their own privacy/storage/framing policies; no live provider certification. Excalidraw/tldraw use provider save/export controls. Only diagrams.net XML is bridged (2 MiB, no DTD/entities). Diagrams remain session-only unless saved/downloaded. Switching/reload may lose provider work. External links do not transfer unsaved state.

### Retro & 3D Makers (`chiptune`) · embed

[Implementation](../src/modules/iconic-web-universes.js). BeepBox, Blockbench and JSPaint external studios.

**Boundary:** Third-party tools; availability, storage and export formats are controlled by each service.

### World Museum Gallery (`worldmuseums`) · network

[Implementation](../src/modules/live-world-and-science-apis.js). Three included real public-domain reproductions, optional Art Institute online search, pinned IIIF images/retries, zoom viewer, 50-reference collection, link export and awaited reference saving.

**Boundary:** Online API may be unreachable (Failed to fetch); included local works remain usable and are never labelled live search results. Included reproductions are browsing-size, not archival downloads; attribution in assets/museum/SOURCES.md. Collection exports/Files saves contain references, not artwork binaries. Empty valid searches remain empty. Live metadata was checked; full remote image availability is unverified.

### Open Bookshelf (`gutendex`) · network

[Implementation](../src/modules/live-world-and-science-apis.js). Gutendex catalog with real Gutenberg covers/pagination, direct bounded Gutenberg text, local TXT reading, typography/themes, progress positions and text export.

**Boundary:** Live provider/CORS access not verified here. Direct text can be blocked; no public relays used. 2 MiB text limit is explicit, never silently truncated. Text remains in this tab; saved positions are browser storage, not book backups. Copyright and availability vary by jurisdiction; download counts are not reads.

### Earth Monitor (`earthpulse`) · hybrid

[Implementation](../src/modules/api-earth-archive-oss.js). USGS earthquake and NASA EONET observations, responsive coordinate map, event selection, JSON observation export and optional Windy embed.

**Boundary:** No invented fallback events or hazard magnitudes. Failed requests clear observations; provider tsunami flags are not official warnings. Not an emergency alert service.

### Space Launches (`spacexhub`) · network

[Implementation](../src/modules/api-earth-archive-oss.js). Launch Library 2 upcoming schedule and in-space crew, selected-mission imagery and NET estimate, local/UTC times, static ICS calendar export, optional real-coordinate Atlas handoff.

**Boundary:** First 20 provider records per feed, not a complete mission/crew inventory. No fabricated fallback launch or crew. NET is an estimate, not liftoff confirmation; past times say verify status. Refresh failures mark retained real records stale. Calendar files do not update automatically. Live provider availability not certified.

### 3D Solar System & Sky (`stellarium`) · embed

[Implementation](../src/modules/iconic-web-universes.js). NASA Eyes and Stellarium web embeds.

**Boundary:** Remote simulations/visualizations, not measurements made by AetherOS.

### Atlas & Landmarks (`georadar`) · hybrid

[Implementation](../src/modules/iconic-web-universes.js). OSM map embeds and geotagged Wikipedia articles.

**Boundary:** Nearby article matches do not guarantee tourist access or precise physical location.

### World Factbook & FX (`worldfactbook`) · network

[Implementation](../src/modules/live-world-and-science-apis.js). REST Countries reference browser, World Bank GDP chart with selection-race protection, dated Frankfurter FX and JSON country export.

**Boundary:** Country and GDP indicators have different reporting dates. Country failures do not substitute sample statistics. FX dates are provider publication dates, not tick-level prices.

### Archive & DOS Vault (`wayback`) · hybrid

[Implementation](../src/modules/api-earth-archive-oss.js). Archive.org search and DOS embeds plus confirmed closest-snapshot Wayback lookup with actual archive dates.

**Boundary:** No navigation is invented when lookup fails or has no snapshot. Archive media is not automatically public domain. Provider framing, sign-in and availability remain outside this client.

### Winamp + SomaFM (`winamp`) · hybrid

[Implementation](../src/modules/opensource-webapps-suite.js). Webamp/SomaFM deck with provider metadata, curated station fallback, stream mirrors and JSON directory export.

**Boundary:** Curated station names are not proof that streams work. Unknown listener counts/tracks are labelled unknown; Radio Browser votes are not listeners. Webamp is a third-party player.

### GitHub Explorer (`ossradar`) · network

[Implementation](../src/modules/api-earth-archive-oss.js). Live unauthenticated GitHub repository search and encoded Contents API directory/UTF-8 source browsing with ref selection, bounded previews and clipboard actions.

**Boundary:** Public read-only repos only; unauthenticated GitHub rate limits and directory limits apply. No fake fallback statistics. Binary/non-UTF-8 or >256 KiB sources are not previewed. No Markdown execution/rendering or write operations.

### Shader Studio (`shadertoy`) · hybrid

[Implementation](../src/modules/iconic-web-universes.js). Local WebGL GLSL ES 1.00 workbench, four built-in scenes, explicit compile with preserved last-good output, time/pointer uniforms, bounded preview buffers, draft/import/export, PNG capture and awaited Files save.

**Boundary:** Single fragment pass only; no textures, buffers or sound compatibility. Trusted GLSL only: expensive shaders can freeze the GPU/tab; Pause is not isolation. Drafts/imports never auto-run. PNG is preview resolution, not source or guaranteed HD. Optional Shadertoy player needs network/framing permission; no live readiness guarantee. Headless WebGL verified, not physical-device GPU certification.

### Code Sandbox (`codeplay`) · local

[Implementation](../src/modules/dev-workbench.js). Local HTML/CSS/JS editor with explicit-run opaque-origin sandbox, restrictive preview CSP, captured console, validated editable project import/export and browser draft storage.

**Boundary:** Only run trusted code: synchronous loops can freeze the tab; Stop is not a CPU interrupt. Preview CSP restricts resource requests, not a network firewall; self-navigation can replace preview. Exported HTML runs without preview restrictions. Drafts are browser storage, not backups; Files may be session-only.

### Device Sync (`aetherbridge`) · network

[Implementation](../src/modules/shell-and-theme.js). WebRTC device/folder sharing through AetherBridge service.

**Boundary:** Requires signaling/peers; DTLS transport is not proof of peer identity or an authenticated filesystem.

### AetherLink P2P (`aetherlink`) · network

[Implementation](../src/modules/shell-and-theme.js). WebRTC data channels for rooms, chat and transfers.

**Boundary:** STUN/signaling may fail behind NAT without TURN; room codes are not a complete authentication system.

### Discord Presence (`presence`) · network

[Implementation](../src/modules/web-and-feeds.js). Lanyard public Discord presence and optional webhook requests.

**Boundary:** Presence requires Lanyard participation. Webhook URLs are credentials; do not expose them in shared backups.

### ISS 3D Tracker (`iss`) · hybrid

[Implementation](../src/modules/space-and-weather.js). WhereTheISS observed position and provider trajectory on a procedural Three.js globe, visible feed timestamps/unavailable states.

**Boundary:** Globe textures/stars and broad region labels are illustrative. Missing provider trajectories are cleared, never replaced by invented orbital predictions. Not a precision propagator.

### NASA Space (`nasa`) · network

[Implementation](../src/modules/space-and-weather.js). NASA APOD, EPIC, Mars and solar-weather viewers with latest-tab-wins rendering and source imagery.

**Boundary:** DEMO_KEY limits, provider failures and image availability apply. Retrying a failed category keeps that category. Third-party media may restrict embedding.

### Flight Radar (`globe`) · network

[Implementation](../src/modules/radar-and-optics.js). ADS-B provider flights drawn on a geographic viewport.

**Boundary:** Not navigation/safety equipment; provider coverage, latency and rate limits apply. Network errors must not synthesize aircraft.

### Crypto Markets (`market`) · network

[Implementation](../src/modules/radar-and-optics.js). Binance Vision historical OHLC and WebSocket candles with Kraken historical fallback, symbol/interval race protection and JSON candle export.

**Boundary:** History and quotes may be delayed or unavailable. Switching symbols clears previous candles. Not executable quotes or investment advice; different provider quote currencies can differ.

### Games (`games`) · embed

[Implementation](../src/modules/anime-and-tv.js). External web-game embeds.

**Boundary:** Browser framing, input and availability vary; not locally implemented games.

### Retro TV (`ytchtv`) · embed

[Implementation](../src/modules/anime-and-tv.js). Curated video channels and YouTube embeds.

**Boundary:** Curated playlists are not live television; no playback clock without a player adapter.

### Reddit Gallery (`memes`) · network

[Implementation](../src/modules/web-and-feeds.js). Reddit image feeds and lightbox.

**Boundary:** Reddit can block anonymous browser requests; source content moderation/licensing varies.

### Anime (`anime`) · network

[Implementation](../src/modules/anime-and-tv.js). Jikan/MyAnimeList discovery with latest-query-wins search/details and explicit result selection, trailers and source links.

**Boundary:** Metadata does not grant streaming rights. Provider limits, trailers and source links may be unavailable. No first-result auto-navigation on a new search.

### Manga Reader (`manga`) · network

[Implementation](../src/modules/anime-and-tv.js). Jikan discovery with latest-query-wins search/details, browser reading-list export and MangaDex chapter data.

**Boundary:** Chapters depend on language, region and provider availability. No promise of licensed access to every title. Reading list is stored in this browser.

### Character Dex (`entityscanner`) · hybrid

[Implementation](../src/modules/workspace-apps.js). Character API metadata and a local randomized battle mini-game.

**Boundary:** Battle damage and outcomes are game mechanics, not canon power rankings or live measurements.

### Floor796 Panorama (`floor796`) · embed

[Implementation](../src/modules/web-and-feeds.js). Floor796 external panorama/mirror viewer.

**Boundary:** Artwork and updates belong to Floor796; mirrors may lag or block framing.

### Wplace World Canvas (`wplace`) · embed

[Implementation](../src/modules/web-and-feeds.js). External collaborative canvas viewer.

**Boundary:** No local implementation of the global canvas or guarantee of write access; provider controls sign-in/availability.

### Finder (`finder`) · local

[Implementation](../src/modules/portfolio-apps.js). Desktop, portfolio folders and application library; window list, quick actions and file targets.

**Boundary:** Local workspace inventory only. It does not read the host filesystem.

### Projects (`projects`) · local

[Implementation](../src/modules/portfolio-apps.js). Categorised project catalogue with per-project stack, live status and repository links from assets/data/profile.js.

**Boundary:** Stars, releases and availability are not polled here; open the GitHub app for live repository data.

### GitHub (`github`) · api

[Implementation](../src/modules/portfolio-apps.js). GitHub REST: public profile, repositories, languages and recent activity, cached per session.

**Boundary:** Public unauthenticated API: rate limits and offline states are shown explicitly rather than filled in.

### Developer Pulse (`pulse`) · api

[Implementation](../src/modules/portfolio-apps.js). Contribution calendar, commit activity and language mix derived from public GitHub data.

**Boundary:** A 12-month contribution window only; private work is not visible. Rate-limited requests fall back to cached data.

### Journey (`journey`) · local

[Implementation](../src/modules/portfolio-apps.js). Chronological education, work and build history with organisations and periods.

**Boundary:** Hand-maintained timeline; it is not synchronised with any external résumé service.

### Skills (`skills`) · local

[Implementation](../src/modules/portfolio-apps.js). Grouped skill inventory with evidence labels (shipped, working, learning).

**Boundary:** Self-assessed levels; no automated proficiency scoring.

### Gallery (`gallery`) · local

[Implementation](../src/modules/portfolio-apps.js). Local artwork, photo and build-capture viewer with keyboard-accessible lightbox.

**Boundary:** Images ship with the repository; no uploads and no remote gallery.

### Contact (`contact`) · local

[Implementation](../src/modules/portfolio-apps.js). Verified profile links and copy-to-clipboard handles.

**Boundary:** No mail server: email opens your own mail client. Clipboard can be blocked by the browser.

### Notes (`notes`) · local

[Implementation](../src/modules/portfolio-apps.js). IndexedDB/localStorage notes with autosave, export and per-note status.

**Boundary:** Stored in this browser profile only; clearing site data removes notes.

### Messages (`messages`) · local

[Implementation](../src/modules/macos-apps.js). Local conversation surface with honest empty state; no fabricated threads or contacts.

**Boundary:** No messaging transport is bundled, so threads only appear if a local store provides them.

### Mail (`mail`) · local

[Implementation](../src/modules/macos-apps.js). Local mailbox surface with honest empty state and compose-to-mailto links.

**Boundary:** No mail transport is bundled; nothing is sent or received in the browser.

### Maps (`maps`) · local

[Implementation](../src/modules/macos-apps.js). Schematic SVG world drawn from the places list plus recorded coordinates.

**Boundary:** No tile server, routing or geocoding: the map is a diagram, not a live atlas.

### Calendar (`calendar`) · local

[Implementation](../src/modules/macos-apps.js). Month grid, day agenda and events stored under AetherOS_Cal_v1 in localStorage.

**Boundary:** Agenda lives in this browser only; there is no sync, invite or server calendar.

### Phone (`phone`) · local

[Implementation](../src/modules/macos-apps.js). Dial pad and contact shortcuts that hand off to the native dialer or a tel: link.

**Boundary:** The desktop cannot place a call itself and deliberately refuses to fake one.

### WhatsApp (`whatsapp`) · embed

[Implementation](../src/modules/macos-apps.js). Sandboxed web.whatsapp.com frame with an explicit open-in-new-tab escape hatch.

**Boundary:** WhatsApp may refuse embedding and requires device pairing; the desktop never sees messages.

### Instagram (`instagram`) · embed

[Implementation](../src/modules/macos-apps.js). Sandboxed instagram.com frame with an explicit open-in-new-tab escape hatch.

**Boundary:** Instagram may refuse embedding and requires sign-in inside its own origin.

### Google Chrome (`chrome`) · embed

[Implementation](../src/modules/macos-apps.js). Sandboxed browser frame with an explicit open-in-new-tab escape hatch.

**Boundary:** Embedded sites keep their own origin limits; frames cannot bypass X-Frame-Options.

### Bin (`bin`) · local

[Implementation](../src/modules/macos-apps.js). Lists and clears real AetherOS_* localStorage keys; never claims to restore data.

**Boundary:** Only browser keys can be listed; filesystem deletes are outside this page's reach.

## Follow-up: Mac-style lock, author voice & app-wide polish

- Full-wallpaper lock with date/clock, lower user profile, editable display name, reveal/hide passphrase, Caps Lock feedback, optional idle/tab-hide locking, and a real dark-display overlay. No imitation Touch ID, device sleep, power-off or account switching buttons.
- About me is now first-person editorial adapted from the author's repository, using his actual halftone portrait with provenance in `assets/creator/SOURCES.md`.
- All 57 shared icon identities (one per registered app) have generated dark-tile variants preserving vendored Fluent artwork. Settings offers Dark, Original color and Match device. These are custom presentation variants, not official Microsoft dark assets.
- All 48 window info buttons now open an in-place, keyboard-accessible capability sheet with real implementation, limits, offline context and HTTPS external-embed escape links, rather than forcing a context switch to About.
- Photo Booth stops late camera streams if closed while permission is pending; camera startup/playback errors clean up tracks. Removed the fabricated FaceTime HD hardware label.
- Shader Studio no longer claims 60 FPS or successful compilation without WebGL, and disposes GPU shaders/programs/buffers on failures, recompile and close.
- Shared JSON client now has a compatible abort timer, explicit HTTP/rate-limit/invalid-data errors and a response-size check. It does not substitute demo data on failure.
- Removed stale app counts and fictional shell version labels. Escaped provider errors in feed/Last.fm HTML. Clipboard failure no longer reports a successful copy in Retro TV.

Validation: the local lock/creator layouts were exercised in Chromium at 1440×960 and 390×844 with local substitutes for CDN runtime libraries; remote providers were blocked, not live-certified. The all-app shell probe created all 48 window nodes without uncaught exceptions, but does not establish rendered content or remote functionality. Continue provider-specific, permission and deep interaction checks before calling the entire suite production-hardened.

Final regression check: 83 JavaScript tests and 9 Python server tests passed. Chromium also verified passphrase visibility, dark-display wake, and closing the app details modal before locking. Dark icon regeneration: `npm run icons:dark`; Git history snapshot: `npm run metadata`.
