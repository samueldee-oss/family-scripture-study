#!/usr/bin/env python3
"""Build covenant-path/index.html from tools/template.html.

Scripture text is never typed by hand: it is pulled from public-domain JSON
(KJV: thiagobodruk/bible; Book of Mormon / D&C / Pearl of Great Price:
bcbooks/scriptures-json) for every part spec like v:'D&C 59:9-10;D&C 59:16'.
Run from the covenant-path folder:  python3 tools/build.py
"""
import json, os, re, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = '/tmp/covenant-path-scripture'
SRC = {
 'kjv.json': 'https://raw.githubusercontent.com/thiagobodruk/bible/master/json/en_kjv.json',
 'book-of-mormon.json': 'https://raw.githubusercontent.com/bcbooks/scriptures-json/master/flat/book-of-mormon-flat.json',
 'doctrine-and-covenants.json': 'https://raw.githubusercontent.com/bcbooks/scriptures-json/master/flat/doctrine-and-covenants-flat.json',
 'pearl-of-great-price.json': 'https://raw.githubusercontent.com/bcbooks/scriptures-json/master/flat/pearl-of-great-price-flat.json',
}
os.makedirs(CACHE, exist_ok=True)
for name, url in SRC.items():
    path = os.path.join(CACHE, name)
    if not os.path.exists(path):
        urllib.request.urlretrieve(url, path)
flat = {}
for name in ['book-of-mormon.json', 'doctrine-and-covenants.json', 'pearl-of-great-price.json']:
    for v in json.load(open(os.path.join(CACHE, name)))['verses']:
        flat[v['reference']] = v['text']
for b in json.load(open(os.path.join(CACHE, 'kjv.json'), encoding='utf-8-sig')):
    for ci, ch in enumerate(b['chapters']):
        for vi, t in enumerate(ch):
            flat[f"{b['name']} {ci+1}:{vi+1}"] = t

html = open(os.path.join(HERE, 'template.html'), encoding='utf-8').read()
def expand(spec):
    out = []
    for s in spec.split(';'):
        m = re.match(r'^(.+) (\d+):(\d+)(?:-(\d+))?$', s.strip())
        b, c, a, e = m.group(1), int(m.group(2)), int(m.group(3)), int(m.group(4) or m.group(3))
        out += [f"{b} {c}:{v}" for v in range(a, e + 1)]
    return out
refs = [r for s in re.findall(r"\{v:'([^']+)'", html) for r in expand(s)]
TEXT = {}
for r in refs:
    assert r in flat, r
    t = re.sub(r' +([,.;:?!])', r'\1', flat[r]).strip()   # source KJV has stray spaces before punctuation
    if r == 'Malachi 4:6':  # parent-approved: stop before "lest I come and smite the earth with a curse"
        t = t.split(', lest')[0] + '…'
    TEXT[r] = t
html = html.replace('__TEXT__', json.dumps(TEXT, ensure_ascii=False, indent=0))
open(os.path.join(HERE, '..', 'index.html'), 'w', encoding='utf-8').write(html)
print(len(refs), 'verses written to index.html')
