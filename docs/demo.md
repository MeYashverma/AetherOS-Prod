# A guided tour of AetherOS

<!-- docs-visual:start -->
![A guided tour of AetherOS — guides & reference](images/covers/docs-demo.svg)

[Documentation](README.md) · [Project overview](../README.md)
<sub>[1. Make the desktop yours](#1-make-the-desktop-yours) · [2. Draft a note in Dev Studio](#2-draft-a-note-in-dev-studio) · [3. Put the next actions on a board](#3-put-the-next-actions-on-a-board) · [4. Start a focused session](#4-start-a-focused-session) · [5. Browse a reference app](#5-browse-a-reference-app) · [6. Explore creative and media tools](#6-explore-creative-and-media-tools)</sub>
<!-- docs-visual:end -->

[Documentation](README.md) / Demonstration

This walkthrough follows a simple outcome: **draft a note, plan the next step and make time to work on it**. It also explains what to expect from connected apps.

The images are real Chromium captures of the local working tree. The example document and tasks were entered for this demonstration; they are not default user content, completed work or live provider data. Remote traffic was blocked during capture, and WebGL was unavailable.

## 1. Make the desktop yours

Open **System Settings → Appearance**. Choose Day, Night or Auto, then Clear, Balanced or Solid glass.

- **Clear** reveals more wallpaper.
- **Balanced** retains glass with stronger surface tint.
- **Solid** removes transparency and blur.
- A device reduced-transparency preference takes priority without erasing the saved choice.

![Settings grouped into a navigation sidebar and preference rows inside a glass window](images/settings.jpg)

**Try it:** switch clarity, close Settings and reopen it. Your selected preference should remain in this browser. Preferences do not automatically sync between devices.

## 2. Draft a note in Dev Studio

Open **Dev Studio**, name a document and write a short Markdown outline. The preview renders alongside the editor on wider windows.

![A demonstration document in Dev Studio with Markdown source and preview](images/devpad.jpg)

**Try it:** edit the heading, inspect the preview, then reopen the app. Use the available save/export actions for a separate copy. Developer utilities are local tools, not guarantees of input validity: decoding a JWT, for example, does not verify its signature.

## 3. Put the next actions on a board

Open **Kanban Board** and add specific tasks. Edit a card title, move it between columns using its move buttons, then delete and undo a card to explore recovery.

![Kanban with demonstration documentation tasks](images/kanban.jpg)

**Try it:** move one card to In Progress without dragging. The keyboard-accessible move actions should preserve the same outcome as pointer dragging. The board’s export action can hand a Markdown summary to Dev Studio.

## 4. Start a focused session

Open **Focus & Soundscapes**. Add one objective, choose a session length and press **Start Focus**. Sound channels are independently controlled and generated in the browser; audio requires your interaction.

![Focus timer with an example objective and local sound channels](images/focus.jpg)

**Try it:** pause the timer, adjust a named volume slider with the arrow keys and complete an objective. The timer is a session tool, not a productivity score or medical sound treatment.

### On a narrow screen

The workspace changes layout rather than simply shrinking desktop text. Some tools use scrollable regions; rebuilt catalog and reader apps use explicit list/detail navigation.

<img src="images/focus-mobile.jpg" alt="Focus app on a 390-pixel-wide viewport" width="300">

*Viewport-emulated Chromium capture; not a claim of physical-device or Safari verification.*

## 5. Browse a reference app

Enable optional apps in **Settings → App Modules** when necessary.

| App | Demonstration path | What can prevent completion |
|---|---|---|
| Bookshelf | Search → select a title → reader; or open a local `.txt` file | Catalog access, Gutenberg text availability and country-specific copyright |
| Anime | Airing / season / search → series dossier → official provider or trailer | Jikan limits, provider availability, embed policy |
| Manga Reader | Discover → title → save → reading list → chapters | Edition matching, MangaDex availability, chapter licensing |
| World Factbook | Country/capital filter → profile → GDP → neighbor | Separate country, GDP and FX services; reporting years differ |
| GitHub Explorer | Repository search → file tree → source | Public API limits, file type and preview-size limits |

No online-provider success is illustrated by an invented feed or fake chart. Unavailable states are part of the product, not something screenshots should conceal.

## 6. Explore creative and media tools

Photo Booth, Synth Studio, Shader Studio, music and embedded editors each have different capability requirements. Start audio explicitly; grant camera access only when you intend to use it. Save projects inside external editors using their own controls where appropriate.

Music discovery metadata is not a promise of full-song playback. Last.fm history is not remote audio or another player’s position. See [music integration](music-and-verci.md) for the exact boundaries.

## Finish with a backup

![Data moves from creation to browser persistence and then to a separate exported copy](images/data-lifecycle.svg)

Keep an exported document, board or file outside the browser when it matters. Reload persistence, a cached app shell and an offline backup are three different things.

## Reproduce the checks

The automated versions of parts of this walkthrough live in:

- `scripts/test-workspaces-browser.mjs`: editing, Focus, Kanban, reload and frame bounds.
- `scripts/test-readers-browser.mjs`: Bookshelf, News and GitHub Explorer.
- `scripts/test-catalogs-browser.mjs`: Anime, Manga and Factbook with controlled provider fixtures.
- `scripts/test-materials-browser.mjs`: actual appearance controls and fallback modes.

[Run them with the testing guide →](testing.md)
