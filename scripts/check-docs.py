#!/usr/bin/env python3
"""Validate the public documentation entry points without network requests."""
from pathlib import Path
from collections import Counter
import json
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
PAGES = ['README.md', 'docs/README.md', 'docs/demo.md', 'docs/getting-started.md',
         'docs/architecture.md', 'docs/testing.md', 'docs/apps.md', 'docs/images/README.md',
         'docs/readme-design.md']
errors = []
links = 0
for name in PAGES:
    path = ROOT / name
    text = path.read_text()
    targets = re.findall(r'\]\(([^)]+)\)', text) + re.findall(r'<(?:img|a)[^>]+(?:src|href)="([^"]+)"', text)
    for target in targets:
        target = target.split('#', 1)[0]
        if not target or re.match(r'^[a-z]+:', target):
            continue
        links += 1
        if not (path.parent / target).exists():
            errors.append(f'{name}: missing {target}')
for path in (ROOT / 'docs/images').glob('*.svg'):
    root = ET.parse(path).getroot()
    ns = {'s': 'http://www.w3.org/2000/svg'}
    if root.find('s:title', ns) is None or root.find('s:desc', ns) is None:
        errors.append(f'{path.name}: missing accessible title/description')
for path in (ROOT / 'docs/images').glob('*.jpg'):
    if not path.read_bytes().startswith(b'\xff\xd8\xff'):
        errors.append(f'{path.name}: not a JPEG')
    if path.stat().st_size > 700_000:
        errors.append(f'{path.name}: screenshot exceeds 700 KB budget')
apps = json.loads((ROOT / 'assets/app-audit.json').read_text())['apps']
counts = Counter(a['mode'] for a in apps)
assert len(apps) == 48 and len({a['id'] for a in apps}) == 48
chart = (ROOT / 'docs/images/app-landscape.svg').read_text()
for mode, count in counts.items():
    if f'>{("Embedded" if mode=="embed" else mode.capitalize())}<' not in chart or f'>{count}<' not in chart:
        errors.append(f'App chart out of sync for {mode}: {count}; regenerate diagrams')
reference = (ROOT / 'docs/apps.md').read_text()
for app in apps:
    if f"(`{app['id']}`)" not in reference:
        errors.append(f"App reference missing {app['id']}")
if errors:
    raise SystemExit('\n'.join(errors))
svg_count = len(list((ROOT / 'docs/images').glob('*.svg')))
print(f'PASS {len(PAGES)} documentation pages, {links} local references, {svg_count} accessible SVGs, '
      f'JPEG signatures/budgets and {len(apps)} app records. External URLs and Markdown anchors not checked.')
