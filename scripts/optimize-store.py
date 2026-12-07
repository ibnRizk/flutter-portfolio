"""Shrinks what fetch-store.mjs downloaded and records image sizes in src/data/store.json.
Run after fetch-store.mjs:  python3 scripts/optimize-store.py"""
import glob, json, os
from PIL import Image

root = os.path.join(os.path.dirname(__file__), '..')
path = os.path.join(root, 'src/data/store.json')
store = json.load(open(path))
for slug, v in store.items():
    d = os.path.join(root, 'public/apps', slug)
    if v.get('icon') == 'icon.png':
        im = Image.open(f'{d}/icon.png').convert('RGBA'); im.thumbnail((384, 384))
        im.save(f'{d}/icon.webp', 'WEBP', quality=85); os.remove(f'{d}/icon.png'); v['icon'] = 'icon.webp'
    shots = []
    for s in v['shots']:
        name = s['src'] if isinstance(s, dict) else s
        im = Image.open(f'{d}/{name}').convert('RGB'); im.thumbnail((560, 1200))
        im.save(f'{d}/{name}', 'WEBP', quality=78)
        shots.append({'src': name, 'w': im.width, 'h': im.height})
    v['shots'] = shots
json.dump(store, open(path, 'w'), indent=1)
