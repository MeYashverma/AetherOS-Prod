#!/usr/bin/env python3
"""Generate lightweight, accessible documentation SVGs from repository facts."""
from pathlib import Path
from collections import Counter
import json
from html import escape

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'docs/images'
OUT.mkdir(parents=True, exist_ok=True)

def start(title, description, height):
    return [f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="{height}" viewBox="0 0 1200 {height}" role="img" aria-labelledby="title desc"><title id="title">{escape(title)}</title><desc id="desc">{escape(description)}</desc><defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8" fill="none" stroke="#8dbdd9" stroke-width="1.2"/></marker></defs><rect width="1200" height="{height}" rx="20" fill="#101720"/><g font-family="system-ui, sans-serif"><text x="48" y="54" fill="#90bbd1" font-size="13" letter-spacing="2">AETHEROS / ENGINEERING NOTES</text><text x="48" y="101" fill="#f0f4f8" font-size="30" font-weight="500">{escape(title)}</text>''']

def text(x,y,value,size=15,fill='#b8c7d5'):
    return f'<text x="{x}" y="{y}" fill="{fill}" font-size="{size}">{escape(value)}</text>'

def box(parts,x,y,w,title,lines):
    parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="116" rx="12" fill="#18232f" stroke="#344655"/>')
    parts.append(text(x+20,y+32,title,18,'#f0f4f8'))
    for i,line in enumerate(lines): parts.append(text(x+20,y+61+i*23,line,14))

def arrow(parts,x,y,xx,yy):
    parts.append(f'<path d="M{x} {y} L{xx} {yy}" fill="none" stroke="#8dbdd9" stroke-width="1.5" marker-end="url(#arrow)"/>')

def save(name,parts):
    (OUT/name).write_text(''.join(parts)+ '</g></svg>')

p=start('One desktop. Four clear layers.', 'Static files load the shell, which opens native applications and external viewers. Browser storage and remote services are separate boundaries.',590)
p.append(text(48,135,'Architecture • conceptual relationships, not a runtime trace'))
box(p,48,172,320,'01 / Static delivery',['index.html · styles/ · src/','Pinned local boot libraries'])
box(p,440,172,320,'02 / Desktop shell',['Windows · dock · launcher','Appearance · companion'])
box(p,832,172,320,'03 / App workspaces',['Native tools and readers','Embedded provider viewers'])
arrow(p,370,230,430,230);arrow(p,770,230,822,230)
box(p,440,372,320,'04 / Browser storage',['localStorage preferences','IndexedDB files and records'])
box(p,832,372,320,'External boundaries',['Public APIs · media services','Permissions · CORS · framing'])
arrow(p,600,298,600,360);arrow(p,992,298,992,360)
p.append(text(48,555,'No mandatory backend for the core desktop. Optional adapters and remote tools have separate requirements.',15))
save('architecture.svg',p)

apps=json.loads((ROOT/'assets/app-audit.json').read_text())['apps'];counts=Counter(a['mode'] for a in apps)
p=start(f'{len(apps)} apps. Different capability boundaries.', 'App modes from assets/app-audit.json. Counts classify dependencies, not quality, uptime or redesign completion.',615)
p.append(text(48,136,'Source: assets/app-audit.json • static capability classification • not a performance chart'))
labels={'network':('Network','Remote data or connectivity'),'local':('Local','Runs with browser-local capabilities'),'hybrid':('Hybrid','Local work plus external services'),'embed':('Embedded','Third-party interface inside AetherOS'),'api':('API','Reads a public provider API')}
for i,key in enumerate(['network','local','hybrid','embed','api']):
    y=188+i*75;label,note=labels[key];p.append(text(48,y+19,label,17,'#edf3f8'));p.append(text(48,y+41,note,12))
    p.append(f'<rect x="405" y="{y}" width="650" height="28" rx="4" fill="#1c2935"/><rect x="405" y="{y}" width="{650*counts[key]/max(counts.values())}" height="28" rx="4" fill="{["#91bdd3","#b9cbd4","#749db5","#527d97","#9c8fb8"][i]}"/>')
    p.append(text(1080,y+21,str(counts[key]),20,'#f0f4f8'))
for tick in [0,5,10,15,20]: p.append(text(405+650*tick/max(counts.values()),578,str(tick),12))
p.append(text(48,578,'App count →',13));save('app-landscape.svg',p)

p=start('Your work has an explicit path out.', 'Local edits go to browser storage where supported. Export creates a file you can keep separately. External providers receive requests when their features are used.',470)
p.append(text(48,136,'Data lifecycle • browser persistence is convenient; an exported copy is your backup'))
box(p,48,186,300,'Create or edit',['Documents · tasks · boards','Local tool interactions'])
box(p,450,186,300,'Persist in this browser',['Storage may be unavailable','Session-only state is disclosed'])
box(p,852,186,300,'Export a separate copy',['Use the app’s export action','Keep important work elsewhere'])
arrow(p,358,244,440,244);arrow(p,760,244,842,244)
p.append(text(48,364,'Permission prompts are browser-owned. Provider requests are subject to API limits, CORS and embedding policy.',15))
p.append(text(48,400,'The workspace lock is a privacy curtain—not device security, file encryption or a server-side account.',15))
save('data-lifecycle.svg',p)
print('Generated 3 documentation SVGs; app modes:', dict(counts))

p=start('Materials have different jobs.', 'Schematic, not a screenshot: wallpaper supplies color, the window owns glass, and actual reading content gets a stable background. User and device preferences override transparency.',510)
p.append(text(48,136,'Material anatomy / source: system-appearance.css and design-system.css'))
p.append('<rect x="48" y="172" width="530" height="278" rx="16" fill="#25354a" stroke="#657b94"/><rect x="68" y="194" width="490" height="44" rx="8" fill="#354356"/><rect x="68" y="254" width="130" height="174" rx="8" fill="#2b3b4e"/><rect x="216" y="254" width="342" height="174" rx="8" fill="#111316"/>')
p.append(text(86,222,'Window frame / one backdrop',17,'#edf3f8'));p.append(text(84,286,'Navigation',16));p.append(text(84,311,'Light tint',15));p.append(text(236,288,'Actual reading / editing content',16,'#edf3f8'))
for y,w in [(318,280),(343,260),(368,276),(393,180)]:p.append(f'<path d="M236 {y}h{w}" stroke="#65717f" stroke-width="5"/>')
p.append(text(625,204,'01 / Wallpaper carries expression',20,'#edf3f8'));p.append(text(625,235,'Do not duplicate its color in every content panel.',16))
p.append(text(625,285,'02 / Chrome carries glass',20,'#edf3f8'));p.append(text(625,316,'Clear, Balanced or Solid; no nested blur stacks.',16))
p.append(text(625,366,'03 / Content carries the task',20,'#edf3f8'));p.append(text(625,397,'Reading planes stay stable. Media owns its pixels.',16))
p.append(text(48,484,'Schematic only. Reduced transparency and forced colors override glass; music lyrics retain their specialized treatment.',14));save('material-anatomy.svg',p)

p=start('A track name is not a playback clock.', 'Music identity, playback and synchronized lyrics are separate systems. Last.fm presence supplies identity, not remote audio or position. Synchronization follows the active local playback clock.',540)
p.append(text(48,136,'Media ownership / source: music-theater.js, music-activity.js and media-and-lyrics.js'))
box(p,48,188,310,'Identity / discovery',['Catalog · Last.fm · manual input','Metadata is not playable audio'])
box(p,445,188,310,'Playback adapter',['Matching audio or visible YouTube','Clock comes from active engine'])
box(p,842,188,310,'Lyrics and visualization',['Matched lyrics follow local time','Estimated timing is disclosed'])
arrow(p,368,246,435,246);arrow(p,765,246,832,246)
p.append(text(48,375,'Last.fm following starts a matching recording locally; it does not control another app or copy its position.',17))
p.append(text(48,415,'No available full-track match → visible failure, not a substituted 30-second preview.',17))
p.append(text(48,470,'Browser autoplay, provider availability, rights and embed policies still apply. This diagram is not playback evidence.',14));save('media-ownership.svg',p)

p=start('Evidence has a scope—not a score.', 'Repository checks, controlled browser workflows and live-device/provider checks answer different questions. Passing one tier does not certify another.',530)
p.append(text(48,136,'Verification map / read testing.md and current-status.md for the latest recorded runs'))
for y,title,lines in [(177,'Repository checks',['Source paths, versions, registry counts, unit tests and build outputs.','Repeatable locally; no proof of remote-service uptime.']), (281,'Controlled browser workflows',['Real controls, known fixtures, persistence and viewport behavior.','Useful interaction evidence; simulated responses are not live-provider results.']), (385,'Live provider and device checks',['Permissions, actual media, browser support and current provider behavior.','Must be exercised directly; not implied by source review or screenshots.'])]:
    p.append(f'<path d="M48 {y}v77" stroke="#91bdd3" stroke-width="3"/>');p.append(text(70,y+20,title,20,'#edf3f8'))
    for i,line in enumerate(lines):p.append(text(70,y+48+i*23,line,16))
save('verification-scope.svg',p)
print('Generated 3 additional explanatory diagrams: material anatomy, media ownership and verification scope.')

# Runtime README gets its own light, product-aligned diagram using actual app art.
from docs_artwork import fluent_icon
p=['''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="450" viewBox="0 0 1200 450" role="img" aria-labelledby="title desc"><title id="title">From lockfile to browser</title><desc id="desc">npm ci installs pinned dependencies; build:ui copies five boot scripts and compiles utility CSS; the browser loads the committed outputs from the same origin. Uses bundled Fluent app icons.</desc><rect width="1200" height="450" rx="18" fill="#efede9"/><g font-family="Arial,Helvetica,sans-serif"><text x="44" y="61" font-size="32" font-weight="600" fill="#27242e">From lockfile to browser.</text><text x="44" y="96" font-size="17" fill="#68616f">Build once. Serve static files. Keep the startup path on the same origin.</text>''']
for i,(app,title,lines) in enumerate([
 ('terminal','01 / Pin',['package.json + package-lock.json','npm ci']),
 ('devpad','02 / Build',['Five copied browser scripts','Compiled Tailwind utilities']),
 ('browser','03 / Serve',['index.html + local assets','No mandatory application server'])]):
    x=44+i*388
    p.append(f'<rect x="{x}" y="140" width="336" height="220" rx="16" fill="#fff" stroke="#d5d0d9"/>')
    p.append(fluent_icon(app,x+24,160,52,prefix=f'pipeline-{i}'))
    p.append(text(x+24,255,title,23,'#27242e'))
    for j,line in enumerate(lines):p.append(text(x+24,290+j*28,line,16,'#68616f'))
    if i<2:p.append(f'<path d="M{x+348} 248h22m-7-7 7 7-7 7" fill="none" stroke="#81778c" stroke-width="2"/>')
p.append(text(44,410,'Source: scripts/build-ui.mjs / package-lock.json / index.html. External features still have their own requirements.',15,'#68616f'))
save('runtime-pipeline.svg',p)
print('Generated runtime-pipeline.svg with bundled Fluent app icons.')
