// AetherOS — personal profile data.
// Source of truth: https://meyashverma.github.io/yashverma-dev/ and its GitHub
// repository (MeYashverma/yashverma-dev), plus the public GitHub API for repository
// metadata. Nothing here is invented: the live API fills repository numbers, and an
// explicit unavailable state is rendered when it cannot be reached.
window.AetherProfile = {
  identity: {
    name: 'Yash Verma',
    handle: 'yashardcore',
    role: 'GRC Analyst @ HCLTech',
    study: 'B.Sc. Design & Computing, BITS Pilani',
    location: 'Delhi, India',
    origin: 'Churu, Rajasthan',
    timezone: 'Asia/Kolkata',
    tagline: 'I build systems that shouldn’t exist on free infra.',
    summary:
      'Cloud & automation engineer. I turn GitHub Actions into always-on daemons, wire APIs together until they misbehave less, and ship Discord widgets that have no business updating in real time.',
    availability: 'Available for interesting problems',
    birthDate: '2005-01-08',
    portrait: 'assets/profile/yash-portrait.jpg',
    avatar: 'assets/profile/yash-avatar.jpg',
    github: 'https://github.com/MeYashverma',
    site: 'https://meyashverma.github.io/yashverma-dev/',
    siteSource: 'https://github.com/MeYashverma/yashverma-dev'
  },

  // Grouped skills exactly as the portfolio presents them.
  skills: [
    {
      group: 'Languages',
      items: [
        { name: 'Python', level: 'primary', note: 'Automation, widgets, data pipelines' },
        { name: 'JavaScript', level: 'primary', note: 'Browser interfaces, Node daemons' },
        { name: 'TypeScript', level: 'working', note: 'Widget logic, typed providers' },
        { name: 'Node.js', level: 'primary', note: 'Build + render services' },
        { name: 'Kotlin', level: 'contrib', note: 'Android contributions' }
      ]
    },
    {
      group: 'Infrastructure & Cloud',
      items: [
        { name: 'GitHub Actions', level: 'primary', note: 'Scheduled worker fleet, artifacts' },
        { name: 'Google Cloud', level: 'working', note: 'Cloud Shell labs, 30+ skill badges' },
        { name: 'Windows Admin', level: 'working', note: 'Enterprise support context' },
        { name: 'Linux', level: 'working', note: 'Shell tooling, dev servers' },
        { name: 'Git', level: 'primary', note: 'Branching, history, releases' }
      ]
    },
    {
      group: 'APIs & Integrations',
      items: [
        { name: 'Discord Widget API', level: 'primary', note: 'Live profile widgets' },
        { name: 'Spotify', level: 'primary', note: 'Now-playing presence' },
        { name: 'Last.fm', level: 'primary', note: 'Scrobble analytics' },
        { name: 'AniList / Jikan / Kitsu', level: 'working', note: 'Anime data with fallbacks' },
        { name: 'Sharp / image pipelines', level: 'working', note: 'Render + cutout pipelines' }
      ]
    },
    {
      group: 'Design & Interfaces',
      items: [
        { name: 'Digital art', level: 'creative', note: 'ibisPaint X, fanart and lineart' },
        { name: 'UI systems', level: 'working', note: 'Tokens, motion, materials' },
        { name: 'WebGL / shaders', level: 'experimental', note: 'Field shaders, 3D scenes' }
      ]
    }
  ],

  // Selected work — real repositories and the role they play.
  projects: [
    {
      id: 'aetheros',
      name: 'AetherOS',
      category: 'Browser experiments',
      year: '2026',
      status: 'Active',
      summary:
        'A browser-native operating environment: window manager, dock, command palette, local storage and 57 modules in a static, client-only deployment.',
      long:
        'AetherOS started as a question about how far a single client-side page could go. State, motion and small interactions matter more than pretending the browser is something it is not. This build is the personal desktop edition.',
      stack: ['Vanilla JS', 'GSAP', 'Three.js', 'IndexedDB', 'Service Worker'],
      repo: 'https://github.com/MeYashverma/AetherOS-Prod',
      demo: 'https://meyashverma.github.io/AetherOS-Prod/',
      dogfood: 'aetheros',
      image: null
    },
    {
      id: 'lyrically',
      name: 'Lyrically',
      category: 'Discord widgets',
      year: '2026',
      status: 'Live in prod',
      summary:
        'Real-time, line-accurate lyric sync piped straight into a Discord profile widget — polls Spotify presence, resolves timestamps against LRCLIB, and self-heals when a track has no synced lyrics.',
      stack: ['Python', 'LRCLIB', 'Discord Widget API', 'Spotify'],
      repo: 'https://github.com/MeYashverma/Discord-Lyrically-Widget',
      image: 'assets/gallery/lyrically.jpg',
      dogfood: 'media'
    },
    {
      id: 'vinylfm',
      name: 'Vinyl.fm',
      category: 'Discord widgets',
      year: '2026',
      status: 'Live in prod',
      summary:
        'A dual-source now-playing widget — Discord’s own Spotify presence with a Last.fm fallback — plus rolling top-artist, top-album and top-song stats for 4 weeks and 6 months.',
      stack: ['TypeScript', 'Last.fm API', 'Discord Presence'],
      repo: 'https://github.com/MeYashverma/discord-vinyl-fm-widget',
      image: 'assets/gallery/vinyl-fm.jpg'
    },
    {
      id: 'waifu',
      name: 'Waifu Widget',
      category: 'Discord widgets',
      year: '2026',
      status: 'Live in prod',
      summary:
        'A rotating character-of-the-day widget backed by AniList, Jikan and Kitsu with automatic fallback chains, and a background-removal pipeline that trusts the AI cutout instead of fighting it.',
      stack: ['Node.js', 'AniList', 'remove.bg'],
      repo: 'https://github.com/MeYashverma/discord-waifu-widget',
      image: 'assets/gallery/waifu-widget.jpg'
    },
    {
      id: 'genshin',
      name: 'Genshin Stats',
      category: 'Discord widgets',
      year: '2026',
      status: 'Live in prod',
      summary:
        'Pulls a public Genshin Impact profile from Enka.Network and mirrors adventure rank, world level, achievements and Spiral Abyss progress onto a live Discord widget on a schedule.',
      stack: ['Node.js', 'Enka.Network', 'GitHub Actions'],
      repo: 'https://github.com/MeYashverma/Genshin-Stats',
      image: 'assets/gallery/genshin-stats.jpg'
    },
    {
      id: 'launchpad',
      name: 'LaunchPad',
      category: 'Discord widgets',
      year: '2026',
      status: 'Live in prod',
      summary:
        'A live space-launch tracker that patches your Discord widget with the next scheduled rocket — mission name, provider, launch window countdown, pad and orbit — and exits cleanly before the runner’s hard timeout.',
      stack: ['Python', 'Launch Library 2', 'SpaceX API'],
      repo: 'https://github.com/MeYashverma/Discord-LaunchPad-Widget',
      image: 'assets/gallery/launchpad.jpg',
      dogfood: 'spacexhub'
    },
    {
      id: 'twintake',
      name: 'TwinTake',
      category: 'Android & apps',
      year: '2026',
      status: 'Released',
      summary:
        'An Android camera that records Portrait 9:16 and Landscape 16:9 video simultaneously from a single take, with pro-grade stabilization, 0.5×–100× zoom and full manual controls.',
      stack: ['Kotlin', 'CameraX', 'Android'],
      repo: 'https://github.com/MeYashverma/TwinTake',
      demo: 'https://meyashverma.github.io/TwinTake/'
    },
    {
      id: 'lastfm-widget',
      name: 'Last.fm Widget',
      category: 'Discord widgets',
      year: '2025',
      status: 'Prototype',
      summary:
        'The prototype that started the pattern — a minimal Last.fm-to-Discord relay and the first proof that GitHub Actions could self-trigger its way into an always-on service.',
      stack: ['Node.js', 'Last.fm API', 'Cron daemon'],
      repo: 'https://github.com/MeYashverma/discord-lastfm-widget'
    }
  ],

  // The Lab — experiments that are not flagship work.
  lab: [
    {
      name: '3D Earth Tracker',
      year: '2026',
      note: 'Satellites plotted on a spinning globe in the browser.',
      stack: 'Three.js / Satellite APIs',
      repo: 'https://github.com/MeYashverma/3d-Earth-Tracker'
    },
    {
      name: 'mcserver',
      year: '2025',
      note: 'A persistent Minecraft server squeezed out of Google Cloud Shell.',
      stack: 'Shell / GCP',
      repo: 'https://github.com/MeYashverma/mcserver'
    },
    {
      name: 'Discord Avatar Tracker',
      year: '2025',
      note: 'Snapshots profile picture changes over time.',
      stack: 'Python / REST',
      repo: 'https://github.com/MeYashverma/discord-avatar-tracker'
    },
    {
      name: 'Last.fm Dashboard',
      year: '2026',
      note: 'Scrobble-history charts from the Last.fm API.',
      stack: 'HTML / Chart APIs',
      repo: 'https://github.com/MeYashverma/LASTFM-Dashboard'
    },
    {
      name: 'Apollonian Gasket',
      year: '2026',
      note: 'Recursive fractal circle generator rendering to SVG, pure math.',
      stack: 'Python',
      repo: 'https://github.com/MeYashverma/Codex'
    },
    {
      name: 'WearBridge',
      year: '2026',
      note: 'Wearable health data normalized into one snapshot format.',
      stack: 'JSON / Health APIs',
      repo: 'https://github.com/MeYashverma/WearBridge'
    },
    {
      name: 'SimpMusic (contrib.)',
      year: '2026',
      note: 'Cross-platform YouTube Music client contributions.',
      stack: 'Kotlin / Compose',
      repo: 'https://github.com/MeYashverma/Music'
    }
  ],

  journey: [
    {
      period: '2023 — Present',
      kind: 'Full-time',
      org: 'HCLTech',
      role: 'GRC Analyst',
      detail:
        'Converted to full-time in 2023. Governance, risk and compliance in an enterprise environment, with cybersecurity and operational systems as surrounding context.',
      tags: ['Governance', 'Risk', 'Compliance', 'Cybersecurity'],
      logo: null
    },
    {
      period: '2022 — 2029',
      kind: 'Undergraduate',
      org: 'BITS Pilani',
      role: 'B.Sc. Design & Computing',
      detail:
        'Started in 2022 while working. An intentionally long parallel track connecting computation, design, product thinking and human interfaces. Expected completion 2029.',
      tags: ['Computing', 'Design', 'Product thinking', 'Interfaces']
    },
    {
      period: '2022',
      kind: 'Career entry',
      org: 'HCLTech',
      role: 'Intern',
      detail: 'Joined as an intern. The internship became the entry point into enterprise systems and led to a full-time role the following year.',
      tags: ['Internship', 'FTE 2023']
    },
    {
      period: 'Classes 6–12',
      kind: 'Secondary education',
      org: 'Smt. Keshar Devi Soti Sr. Sec. Adarsh Vidya Mandir',
      role: 'RBSE · Churu',
      detail: 'Completed Classes 6–12 in Naya Bass, Churu under the Rajasthan Board of Secondary Education.',
      tags: ['Class X · 80.83%', 'Class XII · 70.60%']
    },
    {
      period: 'Classes 0–5',
      kind: 'Primary education',
      org: 'Smt. Mohini Devi Goridutt Singi Balika SS AVM',
      role: 'Churu, Rajasthan',
      detail: 'Studied from pre-primary through Class 5 in Churu — the earliest chapter in the timeline.',
      tags: ['Classes 0–5', 'Churu']
    }
  ],

  labPrinciples: [
    { id: 'LAB-01', kind: 'FREE', title: 'GitHub Actions as a cron fleet', detail: 'Scheduled workflows behave like tiny background workers: poll APIs, render assets, commit state, run again — no VPS.' },
    { id: 'LAB-02', kind: 'CLIENT-SIDE', title: 'The browser as the runtime', detail: 'Window management, local persistence, WebGL and local-model experiments inside a static deployment.' },
    { id: 'LAB-03', kind: 'FALLBACK-FIRST', title: 'Public APIs as one system', detail: 'One source can fail while another fills the gap. Lanyard, Last.fm and artwork fallbacks degrade instead of disappearing.' },
    { id: 'LAB-04', kind: 'HANDS-ON', title: 'Cloud labs without a cloud bill', detail: 'Temporary lab environments to practise GenAI, MLOps and cloud operations without paid infrastructure.' }
  ],

  cloud: {
    profile: 'https://www.skills.google/public_profiles/a8a49bbd-9ef0-46d9-b3bd-ea25d115b90b',
    league: 'Gold League',
    points: '5,463 pts',
    badges: '30+ skill badges',
    focus: 'GenAI · MLOps · DevOps'
  },

  art: [
    { file: 'assets/art/chilling-goose.jpg', title: '“Chilling”', medium: 'Minimal illustration', category: 'Minimal' },
    { file: 'assets/art/swing-landscape.jpg', title: 'Swing at dusk', medium: 'Landscape painting', category: 'Landscapes' },
    { file: 'assets/art/spider-gwen.jpg', title: 'Spider-Gwen', medium: 'Fanart', category: 'Fanart' },
    { file: 'assets/art/zelda-link.jpg', title: 'Zelda & Link', medium: 'Breath of the Wild fanart', category: 'Fanart' },
    { file: 'assets/art/portrait-lineart.jpg', title: 'Signed lineart portrait', medium: 'Lineart', category: 'Portraits' },
    { file: 'assets/art/bike-lineart.jpg', title: 'Everyday scene', medium: 'Lineart', category: 'Lineart' },
    { file: 'assets/art/genshin-lineart.jpg', title: 'Genshin Impact lineart study', medium: 'Fanart', category: 'Fanart' },
    { file: 'assets/art/portrait-ink.jpg', title: 'Portrait — detailed inkwork', medium: 'Lineart', category: 'Portraits' },
    { file: 'assets/art/birthday-portrait.jpg', title: 'Birthday portrait', medium: 'Digital painting', category: 'Portraits' },
    { file: 'assets/art/twitch-2yr.jpg', title: '2-year Twitch anniversary', medium: 'Chibi illustration', category: 'Fanart' },
    { file: 'assets/art/minecraft-fanart.jpg', title: 'Minecraft fanart', medium: 'Full colour, fanart', category: 'Fanart' },
    
  ],

  gallery: [
    { file: 'assets/gallery/sky-dusk.jpg', title: 'Sky, unedited', meta: 'Dusk · no filters', category: 'Sky' },
    { file: 'assets/gallery/field-dusk.jpg', title: 'Field at dusk', meta: 'Silhouetted tree', category: 'Sky' },
    { file: 'assets/gallery/sky-moon.jpg', title: 'Sky and moon', meta: 'Looking up', category: 'Sky' },
    { file: 'assets/gallery/sikkim-waterfall.jpg', title: 'Sikkim waterfall', meta: 'Trip · North-East India', category: 'Travel' },
    { file: 'assets/gallery/night-street.jpg', title: 'Night street', meta: 'Late walk', category: 'Travel' },
    { file: 'assets/gallery/hcltech-campus.jpg', title: 'HCLTech campus', meta: 'Golden hour', category: 'Work' },
    { file: 'assets/gallery/lyrically.jpg', title: 'Lyrically widget', meta: 'Widget capture', category: 'Builds' },
    { file: 'assets/gallery/vinyl-fm.jpg', title: 'Vinyl.fm widget', meta: 'Widget capture', category: 'Builds' },
    { file: 'assets/gallery/waifu-widget.jpg', title: 'Waifu widget', meta: 'Widget capture', category: 'Builds' },
    { file: 'assets/gallery/genshin-stats.jpg', title: 'Genshin Stats', meta: 'Widget capture', category: 'Builds' },
    { file: 'assets/gallery/launchpad.jpg', title: 'LaunchPad', meta: 'Widget capture', category: 'Builds' }
  ],

  interests: [
    { title: 'Money Heist', meta: 'Netflix · Series', quote: 'Bella ciao… bella ciao.' },
    { title: 'Breaking Bad', meta: 'AMC · Series', quote: 'I am the one who knocks.' },
    { title: 'Interstellar', meta: 'Sci-fi · Film', quote: 'Do not go gentle into that good night.' },
    { title: 'Nissan GT-R R34', meta: 'Dream garage', quote: 'Style, performance, engineering — one car.' },
    { title: 'KK', meta: 'Favourite singer', quote: 'Yaaron · Pal · Aankho Mein Teri' },
    { title: 'Mechanical keyboards', meta: 'Gear', quote: 'The correct answer is always one more keyboard.' }
  ],

  contact: [
    { label: 'GitHub', handle: '@MeYashverma', url: 'https://github.com/MeYashverma', icon: 'github', primary: true },
    { label: 'Portfolio', handle: 'yashverma-dev', url: 'https://meyashverma.github.io/yashverma-dev/', icon: 'globe', primary: true },
    { label: 'Discord', handle: 'yashardcore', url: 'https://discord.com/users/848100520509308989', icon: 'message-circle' },
    { label: 'Instagram', handle: '@yashardcore', url: 'https://instagram.com/yashardcore', icon: 'instagram' },
    { label: 'Twitter / X', handle: '@me_yashverma', url: 'https://twitter.com/me_yashverma', icon: 'twitter' },
    { label: 'YouTube', handle: '@me_yashverma', url: 'https://www.youtube.com/@me_yashverma', icon: 'youtube' },
    { label: 'Twitch', handle: 'yashvema', url: 'https://twitch.tv/yashvema', icon: 'twitch' },
    { label: 'CodePen', handle: 'Me_yashverma', url: 'https://codepen.io/Me_yashverma', icon: 'codepen' },
    { label: 'Spotify', handle: 'MeYashverma', url: 'https://open.spotify.com/user/31xz5ux4pziergil5hsla5pzss4y', icon: 'music' },
    { label: 'Beacons', handle: 'all links', url: 'https://beacons.ai/me_yashverma', icon: 'link' },
    { label: 'Google Cloud Skills', handle: 'Gold League', url: 'https://www.skills.google/public_profiles/a8a49bbd-9ef0-46d9-b3bd-ea25d115b90b', icon: 'badge-check' }
  ],

  notes: [
    {
      id: 'note-hello',
      title: 'Welcome to AetherOS',
      body:
        'This desktop is my portfolio.\n\n• ⌘K opens the command palette\n• ⌘Space opens Spotlight search\n• ⌘1–⌘6 jump to a space\n• Drag windows by their title bar; double-click to zoom\n• Right-click the desktop for wallpaper and layout actions\n\nEverything you change stays in this browser.',
      updated: '2026-12-13'
    },
    {
      id: 'note-constraints',
      title: 'GitHub Actions are workers, not a VPS',
      body:
        'The useful trick is not pretending a scheduled workflow is always online.\n\nGive it one deterministic job, persist the output, exit cleanly, then let the next run pick up the state.',
      updated: '2026-12-06'
    },
    {
      id: 'note-fallbacks',
      title: 'Missing data is a normal state',
      body:
        'A track can have no synced lyrics, no album art, or no current Discord presence.\n\nThe better widget is the one that has a graceful second answer instead of a broken first screen.',
      updated: '2026-12-06'
    },
    {
      id: 'note-free',
      title: '“Free” still has a cost',
      body:
        'It means quotas, schedule drift, rate limits and failure paths you have to design for yourself.\n\nConstraints are only interesting when the trade-offs are visible too.',
      updated: '2026-12-06'
    }
  ]
};
