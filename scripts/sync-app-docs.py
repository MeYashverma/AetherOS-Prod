#!/usr/bin/env python3
"""Synchronize app descriptions in both public references from the source audit.

The audit is a curated capability inventory, not a runtime profiler. This script
only prevents copies of its text from drifting; it cannot verify provider uptime.
"""
import json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
apps = json.loads((ROOT / 'assets/app-audit.json').read_text())['apps']
p = ROOT / 'docs/apps.md'
s = p.read_text()
start = s.index('| App | Mode | Capability | Important boundary |')
end = s.index('\n## Find the implementation', start)
rows = '| App | Mode | Capability | Important boundary |\n|---|---|---|---|\n'
for app in apps:
    cells = [f"**{app['label']}** (`{app['id']}`)", app['mode'].capitalize(), app['mechanism'], app['limitations']]
    rows += '| ' + ' | '.join(c.replace('|', ' / ').replace('\n', ' ') for c in cells) + ' |\n'
p.write_text(s[:start] + rows + s[end:])
p = ROOT / 'docs/app-audit.md'
s = p.read_text()
start = s.index('## Per-app findings')
end = s.index('## Follow-up:', start)
body = '## Per-app findings\n\nThese entries are synchronized with `assets/app-audit.json`. They describe\nsource-level capability, not successful live-provider or device checks.\n\n'
for app in apps:
    body += f"### {app['label']} (`{app['id']}`) · {app['mode']}\n\n[Implementation](../{app['file']}). {app['mechanism']}.\n\n**Boundary:** {app['limitations']}\n\n"
p.write_text(s[:start] + body + s[end:])
print(f'Synchronized {len(apps)} app descriptions in two public references.')
