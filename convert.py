"""Writes the Ronna site into sayt/ (one Vite app): the home as a React page, the service pages, the contact page and the 404 page as plain pages in public/. Source: ../sites. Run again after a design changes."""
import re, os, shutil, json
R=os.path.dirname(os.path.abspath(__file__)); S=os.path.join(R,'..','sites')
SRC='signal-v3/iplar-yangi'   # the one chosen site (owner, 2026-12-24); every earlier design: ~/ronna/_arxiv
A=os.path.join(R,'sayt'); P=f'{A}/public'
def cp(a,b):
    os.makedirs(os.path.dirname(b),exist_ok=True); shutil.copy2(a,b)
def shared():
    # shared blocks: only live files (no backups, no unused picture sets)
    for d in ('body','shared','catalog','scenes','deck','portfolio','search','yulduz'):
        for f in os.listdir(f'{S}/_blocks/{d}'):
            if re.fullmatch(r'[\w-]+\.(js|css)',f) and not f.startswith(('_','category-view')): cp(f'{S}/_blocks/{d}/{f}',f'{P}/_blocks/{d}/{f}')
    # the frame of the earlier product screens, the page body still leans on it; the screens themselves are gone (owner, 2026-12-24)
    for f in ('ekran/block.js','xona/block.js','xona/block.css'): cp(f'{S}/_blocks/{f}',f'{P}/_blocks/{f}')
    for f in os.listdir(f'{S}/_blocks/ekran/rasm'):
        if f!='chorva.webp' and f!='ai-maydon.webp' and not re.fullmatch(r'm[1-6]\.webp',f): cp(f'{S}/_blocks/ekran/rasm/{f}',f'{P}/_blocks/ekran/rasm/{f}')
    # service types: only the frame, the texts and the loader; drawings come from ../tur/_blocks/ when needed
    for f in ('ui.js','ui.css','tur.js','tur.css','matn.js','uy.js','ariza.js'): cp(f'{S}/_blocks/tur/{f}',f'{P}/_blocks/tur/{f}')
    # the new home: ten services, meaning, company, products, AI ideas (owner, 2026-12-24)
    for f in ('royxat.js','bosh.js','bosh.css','variant.js','variant.css','chang.js','qadam.js','oyoq.js','oyoq.css','rejim.js','rejim.css','qosh.js','qosh.css','sahifa.js','sahifa.css','tavsif.js','aloqa.js','aloqa.css','xato.js','xato.css'): cp(f'{S}/_blocks/yangi/{f}',f'{P}/_blocks/yangi/{f}')
    for f in ('kit.css','kit.js','qum.js','ikon2.js'): cp(f'{S}/_blocks/chang/{f}',f'{P}/_blocks/chang/{f}')
    cp(f'{S}/_blocks/vizitka/qr.js',f'{P}/_blocks/vizitka/qr.js')
    cp(f'{S}/signal-v3/iplar-yangi/icon.png',f'{P}/icon.png')
    cp(f'{S}/signal-v3/iplar-yangi/og.jpg',f'{P}/og.jpg')   # the picture shown when the address is shared
    # the loan product is a tool for bank staff, customers have no part in it (owner, 2026-12-23)
    p=f'{P}/_blocks/catalog/catalog.js'; s=open(p).read()
    for a,b in (("\"Mijozga eslatma\"",'"Bank xodimlari uchun nazorat paneli"'),("Mijoz to'lov kunidan oldin eslatma oladi.","Hal bo'lmagan holatlar operatorga o'zi topshiriladi.")): assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
    open(p,'w').write(s)
    cp(f'{S}/_blocks/pics/pics.js',f'{P}/_blocks/pics/pics.js')
    for f in ('tokens.css','bundle.css','bundle.js'): cp(f'{S}/_ds/{f}',f'{P}/_ds/{f}')
    # preview build: the contacts are samples, so nothing is sent anywhere
    p=f'{P}/_blocks/body/body.js'; s=open(p).read()
    s,n=re.subn(r"\n\s*location\.href = 'mailto:[^\n]*","\n      /* preview build: the form is not connected yet, nothing is sent */",s); assert n==1
    for a in ('href="mailto:salom@ronna.uz"','href="https://t.me/ronna" target="_blank" rel="noopener"'): assert s.count(a)==1,a; s=s.replace(a,'href="#aloqa"')
    for a,b in (('<b>Ariza tayyor</b>','<b>Bu namuna</b>'),('Pochta ilovangiz ochildi: xabarni yuboring.','Ariza hali ulanmagan, hech qayerga yuborilmadi.')): assert s.count(a)==1,a; s=s.replace(a,b)
    open(p,'w').write(s)
def page():
    h=open(f'{S}/{SRC}/index.html').read(); out=f'{A}/src/page'; os.makedirs(out,exist_ok=True)
    h=re.sub(r'(\.\./)+(_blocks|_ds)/',r'./\2/',h).replace('../../live/app-icon.svg','app-icon.svg').replace('../signal-v2/app-icon.svg','app-icon.svg').replace('../signal-v2/','../').replace('href="../app-icon.svg"','href="app-icon.svg"')
    # every design carries the same living headline, star labels and order form (owner, 2026-12-23)
    if "forma: 'yulduz'" not in h: h,k=re.subn(r"(RonnaBody\.mount\([^{\n]*\{)",r"\1 forma: 'yulduz',",h); assert k==1,'forma'
    if 'yulduz/block.js' not in h: i=h.index('<script type="module"'); h=h[:i]+f'<link rel="stylesheet" href="./_blocks/yulduz/block.css">\n<script src="./_blocks/yulduz/block.js"></script>\n'+h[i:]
    h,k=re.subn(r"categories: '\w+'","categories: 'deck'",h); assert k==1,k
    head=re.search(r'<head>(.*?)</head>',h,re.S).group(1); body=re.search(r'<body([^>]*)>(.*)</body>',h,re.S); battr,body=body.group(1),body.group(2); hattr=re.search(r'<html([^>]*)>',h).group(1)
    css='\n'.join(re.findall(r'<style[^>]*>(.*?)</style>',head,re.S)); steps=[]; mod=None
    def take(m):
        a,c=m.group(1),m.group(2)
        if 'importmap' in a: return ''
        g=re.search(r'src="([^"]+)"',a)
        if 'type="module"' in a: steps.append({'engine':1}); return ''
        steps.append({'src':g.group(1),'defer':' defer' in a} if g else {'code':c}); return ''
    pre=[]
    def keep(m):
        a,c=m.group(1),m.group(2); g=re.search(r'src="([^"]+)"',a)
        if 'importmap' in a: return ''
        if g and re.search(r'theme\.js|tizim\.js|copy\.js|sayt/block\.js',g.group(1)): pre.append(m.group(0)); return ''   # must run before the first paint
        if g: steps.append({'src':g.group(1),'defer':True}); return ''
        pre.append(m.group(0)); return ''
    head2=re.sub(r'<style[^>]*>.*?</style>','',head,flags=re.S); head2=re.sub(r'<script([^>]*)>(.*?)</script>',keep,head2,flags=re.S)
    links='\n'.join(x for x in re.findall(r'<(?:link|meta)[^>]*>',head2) if 'modulepreload' not in x); ti=re.search(r'<title>(.*?)</title>',head).group(1)
    body=re.sub(r'<style[^>]*>(.*?)</style>',lambda m:(css_extra.append(m.group(1)),'')[1],body,flags=re.S) if (css_extra:=[]) is not None else body
    markup=re.sub(r'<script([^>]*)>(.*?)</script>',take,body,flags=re.S)
    # deferred scripts run after the inline ones, before modules: same order as a browser
    first=[x for x in steps if not x.get('defer') and 'engine' not in x]; steps=first+[x for x in steps if x.get('defer')]+[x for x in steps if 'engine' in x]
    for i,x in enumerate(steps):
        if 'code' in x: f=f'step{i}.js'; open(f'{out}/{f}','w').write(x.pop('code').strip()+'\n'); x['file']=f
    open(f'{out}/style.css','w').write(css+'\n'.join(css_extra)); open(f'{out}/markup.html','w').write(markup.strip()+'\n')
    e=open(f'{S}/signal-v3/iplar.js').read().replace("'../_blocks/yangi/timsol.js'","'./timsol.js'"); assert 'cdn.jsdelivr.net/npm/lenis' not in e; open(f'{out}/engine.js','w').write(e); cp(f'{S}/_blocks/yangi/timsol.js',f'{out}/timsol.js')
    imp=[f"import {'s%d'%i} from './{x['file']}?raw';" for i,x in enumerate(steps) if 'file' in x]
    arr=',\n  '.join(('{ code: s%d }'%i) if 'file' in x else ("{ src: '%s' }"%x['src']) if 'src' in x else "{ load: () => import('./engine.js') }" for i,x in enumerate(steps))
    open(f'{out}/index.jsx','w').write(f"import './style.css';\nimport markup from './markup.html?raw';\n"+'\n'.join(imp)+f"\nimport Scene from '../Scene.jsx';\nimport {{ start }} from '../start.jsx';\n\nconst steps = [\n  {arr}\n];\n\nexport default function Bosh() {{\n  return <Scene markup={{markup}} steps={{steps}} />;\n}}\n\nstart(<Bosh />);\n")
    # static files keep their relative addresses; vite-ignore: they live in public/
    fix=lambda t: re.sub(r'(<(?:link|script)(?=[^>]*(?:href|src)="\.\.?/))',r'\1 vite-ignore',t)
    links=links.replace('href="app-icon.svg"','href="./app-icon.svg"')
    open(f'{A}/index.html','w').write(f'<!DOCTYPE html>\n<html{hattr}>\n<head>\n{fix(links)}\n<meta name="robots" content="noindex,nofollow">\n<title>{ti}</title>\n{fix(chr(10).join(pre))}\n</head>\n<body{battr}>\n<div id="root" style="display:contents"></div>\n<script type="module" src="/src/page/index.jsx"></script>\n</body>\n</html>\n')
    cp(f'{S}/{SRC}/app-icon.svg' if os.path.exists(f'{S}/{SRC}/app-icon.svg') else f'{S}/galaxy-v3/live/app-icon.svg',f'{P}/app-icon.svg')

shutil.rmtree(P,ignore_errors=True); os.makedirs(P); shared(); page()
# the service pages, the contact page, the page for a wrong address
for i in sorted(os.listdir(f'{S}/yangi-xizmat')):
    if os.path.isfile(f'{S}/yangi-xizmat/{i}/index.html'): cp(f'{S}/yangi-xizmat/{i}/index.html',f'{P}/xizmat/{i}/index.html')
cp(f'{S}/aloqa/index.html',f'{P}/aloqa/index.html'); cp(f'{S}/xato/index.html',f'{P}/404.html')
open(f'{P}/robots.txt','w').write('User-agent: *\nDisallow: /\n')
