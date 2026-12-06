"""Embed existing Fluent app artwork in self-contained documentation SVGs.

The assets remain subject to assets/app-icons/LICENSE.txt. Namespace gradient IDs
when combining icons so one asset cannot accidentally recolor another.
"""
from pathlib import Path
import re
import xml.etree.ElementTree as ET
ROOT = Path(__file__).resolve().parents[1]
ET.register_namespace('', 'http://www.w3.org/2000/svg')

def fluent_icon(app, x, y, size=56, prefix='app'):
    root = ET.parse(ROOT / 'assets/app-icons' / f'{app}.svg').getroot()
    root.set('x', str(x))
    root.set('y', str(y))
    root.set('width', str(size))
    root.set('height', str(size))
    text = ET.tostring(root, encoding='unicode')
    for id_ in re.findall(r'\bid="([^"]+)"', text):
        text = text.replace(f'id="{id_}"', f'id="{prefix}-{id_}"')
        text = text.replace(f'url(#{id_})', f'url(#{prefix}-{id_})')
        text = text.replace(f'href="#{id_}"', f'href="#{prefix}-{id_}"')
    return text
