#!/usr/bin/env python3
"""Generate original documentation covers; apply idempotent, native Markdown chrome.

Only project-authored Markdown is styled. Dependency license files are excluded.
No remote images, fonts, emoji glyphs or CSS-dependent Markdown are required.
READMEs have bespoke layouts and are intentionally not rewritten by this script.
"""
from pathlib import Path
from html import escape
import os
import re
import textwrap

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'docs/images/covers'
from docs_artwork import fluent_icon
ICONS = {'book':'gutendex', 'grid':'finder', 'layers':'wikiboard',
         'check':'taskmanager', 'palette':'settings', 'music':'media',
         'code':'devpad', 'image':'photobooth'}

def classify(path):
    n = path.stem
    if n in ('SOURCES',) or path.parent.name == 'images':
        return 'image', 'ASSETS & ATTRIBUTION', 'Sources, ownership and reproduction notes.'
    if 'music' in n:
        return 'music', 'MEDIA SYSTEMS', 'Playback, discovery and provider boundaries.'
    if any(k in n for k in ('test', 'validation', 'audit', 'tracker', 'progress')):
        return 'check', 'EVIDENCE & DELIVERY', 'Recorded scope. Explicit limits. Reproducible checks.'
    if n in ('architecture', 'workspace-refinement'):
        return 'layers', 'ENGINEERING', 'Subsystems, workflows and browser-native foundations.'
    if any(k in n.lower() for k in ('design', 'skill', 'unslop', 'desktop')):
        return 'palette', 'DESIGN & CRAFT', 'Material, hierarchy and purposeful interaction.'
    if path.parent.name == 'vendor':
        return 'code', 'RUNTIME DEPENDENCIES', 'Pinned local libraries and upstream ownership.'
    if n in ('apps', 'PRODUCT', 'dynamic-island'):
        return 'grid', 'PRODUCT & EXPERIENCE', 'A coherent workspace, with honest capability boundaries.'
    return 'book', 'GUIDES & REFERENCE', 'Practical paths through the AetherOS workspace.'

def relative(source, target):
    return Path(os.path.relpath(target, source.parent)).as_posix()

paths = sorted(set([ROOT / 'DESIGN.md', ROOT / 'PRODUCT.md', ROOT / '.claude/napkin.md',
                   * (ROOT / 'docs').rglob('*.md'),
                   * (ROOT / 'assets').glob('*/SOURCES.md'), ROOT / 'assets/vendor/README.md']))
OUT.mkdir(parents=True, exist_ok=True)
for path in paths:
    if OUT in path.parents or path.name == 'README.md':
        continue
    text = path.read_text()
    # Replace the generated block, never duplicate it on subsequent runs.
    text = re.sub(r'\n<!-- docs-visual:start -->.*?<!-- docs-visual:end -->\n', '\n', text, flags=re.S)
    title = re.search(r'^# (.+)$', text, re.M)
    if not title:
        raise ValueError(f'Missing document title: {path}')
    name = title.group(1)
    icon, category, caption = classify(path)
    slug = '-'.join(path.relative_to(ROOT).with_suffix('').parts).replace('.', '').lower()
    image = OUT / f'{slug}.svg'
    lines = textwrap.wrap(name, width=57, break_long_words=False, break_on_hyphens=False)
    if len(lines) > 2:
        raise ValueError(f'Title too long: {name}')
    heading = ''.join(f'<text x="146" y="{101+i*40}" font-size="34" font-weight="600" fill="#edf2f8">{escape(line)}</text>' for i, line in enumerate(lines))
    image.write_text(f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="140" viewBox="0 0 1200 140" role="img" aria-labelledby="title desc">
<title id="title">{escape(name)}</title>
<desc id="desc">AetherOS / {escape(category)}. Bundled Microsoft Fluent Color app artwork identifying the document subject.</desc>
<rect width="1200" height="140" rx="12" fill="#151a23"/>
<rect x="24" y="37" width="64" height="64" rx="14" fill="#222e3e"/>
{fluent_icon(ICONS[icon], 34, 47, 44, prefix='cover')}
<g font-family="Arial,Helvetica,sans-serif">
<text x="112" y="29" font-size="12" letter-spacing="2" fill="#a9c9ed">AETHEROS / {escape(category)}</text>
{''.join(f'<text x="112" y="{70+i*36}" font-size="30" font-weight="600" fill="#edf2f8">{escape(line)}</text>' for i, line in enumerate(lines))}
</g>
</svg>
''')
    nav = f'[Documentation]({relative(path, ROOT / "docs/README.md")}) · [Project overview]({relative(path, ROOT / "README.md")})'
    # The index links to guides rather than back to itself.
    if path == ROOT / 'docs/README.md':
        nav = '[Project overview](../README.md) · [Guided tour](demo.md) · [Getting started](getting-started.md)'
    block = f'\n<!-- docs-visual:start -->\n![{name} — {category.lower()}]({relative(path, image)})\n\n{nav}\n<!-- docs-visual:end -->\n'
    headings = re.findall(r'^## (.+)$', text, re.M)
    def anchor(value):
        return re.sub(r'[^\w\- ]', '', value.lower()).replace(' ', '-')
    if headings:
        index = ' · '.join(f'[{h}](#{anchor(h)})' for h in headings[:6])
        block = block.replace('<!-- docs-visual:end -->', f'<sub>{index}</sub>\n<!-- docs-visual:end -->')
    end = title.end()
    text = text[:end] + '\n' + block + '\n' + text[end:].lstrip('\n')
    # Remove decorative glyphs from prose while retaining the named controls.
    text = text.replace('Hearts❤️💛🖤💚💙', 'Hearts (multicolor heart stickers)').replace('✦ Media', 'Media')
    path.write_text(text)
print('Styled supporting guides with the existing Fluent app artwork; bespoke READMEs preserved.')
