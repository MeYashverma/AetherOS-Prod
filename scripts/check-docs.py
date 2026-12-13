#!/usr/bin/env python3
"""Validate the public documentation entry points without network requests."""
from pathlib import Path
from collections import Counter
import json
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
PAGES = sorted({str(p.relative_to(ROOT)) for p in [
    ROOT / 'README.md', ROOT / 'DESIGN.md', ROOT / 'PRODUCT.md', ROOT / '.claude/napkin.md',
    *(ROOT / 'docs').rglob('*.md'), *(ROOT / 'assets').glob('*/SOURCES.md'),
    ROOT / 'assets/vendor/README.md']})
errors = []
links = 0
for name in PAGES:
    path = ROOT / name
    text = path.read_text()
    if name != 'README.md' and '<!-- docs-visual:start -->' not in text and '<!-- readme-design:custom -->' not in text:
        errors.append(f'{name}: missing documentation visual/navigation block')
    if re.search('[\U0001f000-\U0001faff\u2600-\u27bf]', text):
        errors.append(f'{name}: emoji/pictograph found; use a vector icon instead')
    targets = re.findall(r'\]\(([^)]+)\)', text) + re.findall(r'<(?:img|a)[^>]+(?:src|href)="([^"]+)"', text)
    for target in targets:
        original = target
        target = target.split('#', 1)[0]
        if re.match(r'^[a-z]+:', target):
            continue
        links += 1
        resolved = path.parent / target if target else path
        if not resolved.exists():
            errors.append(f'{name}: missing {target}')
        elif '#' in original and resolved.suffix == '.md':
            anchor = original.split('#', 1)[1]
            headings = re.findall(r'^#{1,6} (.+)$', resolved.read_text(), re.M)
            slugs = set()
            for heading in headings:
                plain = re.sub(r'<[^>]*>', '', heading).replace('`', '')
                slug = re.sub(r'[^\w\- ]', '', plain.lower()).replace(' ', '-')
                candidate = slug
                i = 1
                while candidate in slugs:
                    candidate = f'{slug}-{i}'
                    i += 1
                slugs.add(candidate)
            if anchor not in slugs:
                errors.append(f'{name}: missing Markdown heading {original}')
for path in (ROOT / 'docs/images').rglob('*.svg'):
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
assert len(apps) == 57 and len({a['id'] for a in apps}) == 57
chart = (ROOT / 'docs/images/app-landscape.svg').read_text()
for mode, count in counts.items():
    label={'embed':'Embedded','api':'API'}.get(mode,mode.capitalize())
    if f'>{label}<' not in chart or f'>{count}<' not in chart:
        errors.append(f'App chart out of sync for {mode}: {count}; regenerate diagrams')
reference = (ROOT / 'docs/apps.md').read_text()
for app in apps:
    if f"(`{app['id']}`)" not in reference:
        errors.append(f"App reference missing {app['id']}")
if errors:
    raise SystemExit('\n'.join(errors))
svg_count = len(list((ROOT / 'docs/images').rglob('*.svg')))
print(f'PASS {len(PAGES)} documentation pages, {links} local references, {svg_count} accessible SVGs, '
      f'JPEG signatures/budgets and {len(apps)} app records. External URLs and GitHub rendering not checked; local heading anchors checked.')
