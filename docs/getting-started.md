# Getting started

<!-- docs-visual:start -->
![Getting started — guides & reference](images/covers/docs-getting-started.svg)

[Documentation](README.md) · [Project overview](../README.md)
<sub>[Pick a serving mode](#pick-a-serving-mode) · [First session](#first-session) · [Deploy as static files](#deploy-as-static-files) · [Troubleshooting](#troubleshooting) · [Safety and storage](#safety-and-storage)</sub>
<!-- docs-visual:end -->

[Documentation](README.md) / Setup

## Pick a serving mode

### Static preview

Use this to run the browser desktop without the optional wallpaper adapter:

```sh
git clone https://github.com/MeYashverma/AetherOS-Prod.git
cd AetherOS-Prod
python3 -m http.server 4174 --bind 0.0.0.0
```

Visit `http://localhost:4174`. Serve the repository root so relative paths resolve. Opening `index.html` via `file://` is not supported for normal module/API behavior.

### Development server

Requires Python 3, Node.js and npm. The repository pins its build dependencies in `package-lock.json`.

```sh
npm ci
npm run build:ui
npm run dev
```

`npm run dev` binds to `0.0.0.0:4174` using `scripts/serve.py`. It serves the static workspace plus narrow wallpaper-provider routes. Those optional routes are not supplied by a plain static server or GitHub Pages.

`npm run build:ui` copies pinned GSAP, Draggable, Three.js and Lucide runtime files and compiles Tailwind utilities. Rebuild after adding template classes. Do not replace local boot dependencies with floating CDN URLs.

## First session

1. Open the launcher and choose a local tool such as Focus or Dev Studio.
2. Open Settings to choose appearance, sound preferences and optional app modules.
3. Keep optional integrations disabled until you want their network behavior.
4. Create a small document or task, close/reopen its window and check persistence.
5. Export important work to a separate file.

[Follow the illustrated demonstration](demo.md).

## Deploy as static files

The core can be hosted from the repository root on GitHub Pages or another static HTTP host. Preserve:

- `index.html`, relative `styles/`, `src/` and `assets/` paths;
- `manifest.json`, `sw.js` and their referenced files;
- `CNAME`, currently `yashardcore.devs.surf`, for the configured custom domain.

Commit rebuilt runtime/CSS outputs when required by the repository’s deployment convention. Revisions of cached boot assets require a service-worker cache-version update. Do not return the HTML index as a successful response for a missing JavaScript file.

A static deployment does not magically provide Python adapter routes, authenticated provider token services or WebRTC signaling infrastructure. Keep their unavailable states explicit.

## Troubleshooting

| Symptom | Check |
|---|---|
| Blank or incomplete boot | Serve over HTTP; confirm script/CSS paths return the right content type. Check the console. |
| Old interface after an update | Refresh and inspect service-worker/cache state. Export important work before clearing any browser data. |
| Missing optional app | Enable it in Settings → App Modules. |
| App says session-only | Storage was unavailable or a write failed. Export before leaving; do not assume reload will preserve it. |
| Remote app fails | Check its provider, API limits, CORS/framing policy and connectivity. A successful iframe load is not proof a tool works. |
| No audio | Use a playback control first; check browser autoplay rules, volume and the provider. |
| Camera/microphone unavailable | Use a secure context and inspect permission denial/device availability. |
| No WebGL scene | The app may use a fallback. Software rendering in a sandbox is not a useful end-user GPU benchmark. |
| Wallpaper search route returns 404 | Use the Python development adapter, or select a wallpaper mode that works without it. |

## Safety and storage

Browser keys and webhook URLs are sensitive; do not put them in issues, screenshots or exported configuration shared publicly. A client-side integration key cannot be treated like a server secret.

The workspace privacy curtain locks the tab interface; it is not device security or encryption of your files. External content may have its own cookies, storage and network activity. Browser storage can be evicted or cleared.

For ownership and implementation details, see [architecture](architecture.md) and the [app reference](apps.md).
