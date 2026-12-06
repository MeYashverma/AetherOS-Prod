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
p=start('48 apps. Different capability boundaries.', 'App modes from assets/app-audit.json. Counts classify dependencies, not quality, uptime or redesign completion.',540)
p.append(text(48,136,'Source: assets/app-audit.json • static capability classification • not a performance chart'))
labels={'network':('Network','Remote data or connectivity'),'local':('Local','Runs with browser-local capabilities'),'hybrid':('Hybrid','Local work plus external services'),'embed':('Embedded','Third-party interface inside AetherOS')}
for i,key in enumerate(['network','local','hybrid','embed']):
    y=188+i*75;label,note=labels[key];p.append(text(48,y+19,label,17,'#edf3f8'));p.append(text(48,y+41,note,12))
    p.append(f'<rect x="405" y="{y}" width="650" height="28" rx="4" fill="#1c2935"/><rect x="405" y="{y}" width="{650*counts[key]/20}" height="28" rx="4" fill="{["#91bdd3","#b9cbd4","#749db5","#527d97"][i]}"/>')
    p.append(text(1080,y+21,str(counts[key]),20,'#f0f4f8'))
for tick in [0,5,10,15,20]: p.append(text(405+650*tick/20,503,str(tick),12))
p.append(text(48,503,'App count →',13));save('app-landscape.svg',p)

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
