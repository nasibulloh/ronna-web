"""Adds ?v=<content hash> to the addresses of the shared files (_blocks, _ds, services/signs.js) in the built pages."""
import hashlib, json, pathlib, re, sys
root = pathlib.Path(sys.argv[1]).resolve()
mark = lambda f: hashlib.sha256(f.read_bytes()).hexdigest()[:8]
pattern = re.compile(r"""(["'`])((?:\.\.?/)*(?:_blocks|_ds)/[\w./-]+\.(?:js|css)|\.\./signs\.js)(?=\1)""")

def swap(m):
    path = m[2]
    f = root / 'services/signs.js' if path == '../signs.js' else root / re.sub(r'^(?:\.\.?/)+', '', path)
    return m[1] + path + ('?v=' + mark(f) if f.exists() else '')

count = 0
for f in [*root.rglob('*.html'), *(root / 'assets').glob('*.js')]:
    text = f.read_text(encoding='utf-8')
    new, n = pattern.subn(swap, text)
    if n:
        f.write_text(new, encoding='utf-8'); count += n
# the blocks also load each other by name: the home page carries the list of marks for them
home, base = root / 'index.html', root / '_blocks'
marks = {f.relative_to(base).as_posix(): mark(f) for f in sorted(base.rglob('*')) if f.suffix in ('.js', '.css')}
text = home.read_text(encoding='utf-8')
assert text.count('<head>') == 1
home.write_text(text.replace('<head>', '<head><script>window.RonnaV=' + json.dumps(marks, separators=(',', ':')) + '</script>'), encoding='utf-8')
print('stamped', count, '+ list of', len(marks))
