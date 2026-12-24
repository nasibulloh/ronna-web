"""Turns the chosen static design into a React app (apps/iplar-ronna-yangi) and copies its service pages. Source: ../sites. Run again after a design changes."""
import re, os, shutil, json
R=os.path.dirname(os.path.abspath(__file__)); S=os.path.join(R,'..','sites')
D={'iplar-ronna-yangi':('signal-v3/iplar-yangi','Iplar Ronna Yangi'),'batafsil':('batafsil','Batafsil')}   # the one chosen site (owner, 2026-12-24); every earlier design: ~/ronna/_arxiv/barcha-dizaynlar-1224
A=os.path.join(R,'apps')
def cp(a,b):
    os.makedirs(os.path.dirname(b),exist_ok=True); shutil.copy2(a,b)
def shared(P):
    # shared blocks: only live files (no backups, no unused picture sets)
    for d in ('body','shared','catalog','scenes','deck','ring','path','portfolio','search','almashuv','koinot','yulduz','sayt'):
        for f in os.listdir(f'{S}/_blocks/{d}'):
            if re.fullmatch(r'[\w-]+\.(js|css)',f) and not f.startswith('_'): cp(f'{S}/_blocks/{d}/{f}',f'{P}/_blocks/{d}/{f}')
    if 'iplar-ronna' in P or 'xizmatlar' in P:   # working product screens: only where they are used
        for d in ('ekran','xona'):   # block4 belongs to the inner page only
            for f in os.listdir(f'{S}/_blocks/{d}'):
                if re.fullmatch(r'[\w-]+\.(js|css)',f) and f[:6] not in ('block4','block5','block6','block7','block8','block9','malumo') and f[:8]!='block12.': cp(f'{S}/_blocks/{d}/{f}',f'{P}/_blocks/{d}/{f}')
        for f in os.listdir(f'{S}/_blocks/ekran/rasm'):
            if f!='chorva.webp': cp(f'{S}/_blocks/ekran/rasm/{f}',f'{P}/_blocks/ekran/rasm/{f}')
    if 'iplar-ronna' in P:   # service types: only the frame, the texts and the loader; drawings come from ../tur/_blocks/ when needed
        for f in ('ui.js','ui.css','tur.js','tur.css','matn.js','uy.js'): cp(f'{S}/_blocks/tur/{f}',f'{P}/_blocks/tur/{f}')
    if 'iplar-ronna-yangi' in P:   # the new home: ten services, meaning, company, products, AI ideas (owner, 2026-12-24)
        for f in ('royxat.js','bosh.js','bosh.css','variant.js','variant.css','chang.js','qadam.js','oyoq.js','oyoq.css','rejim.js','rejim.css'): cp(f'{S}/_blocks/yangi/{f}',f'{P}/_blocks/yangi/{f}')
        cp(f'{S}/signal-v3/iplar-yangi/og.jpg',f'{P}/og.jpg')   # the picture shown when the address is shared
        shutil.copytree(f'{S}/_blocks/yangi/soha',f'{P}/_blocks/yangi/soha',dirs_exist_ok=True)
    if 'iplar-ronna' in P:   # the loan product is a tool for bank staff, customers have no part in it (owner, 2026-12-23)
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
def page(app,name,src,title):
    P=f'{A}/{app}/public'; sub=name=='batafsil'; up='../' if sub else './'
    h=open(f'{S}/{src}/index.html').read(); out=f'{A}/{app}/src/{name if sub else "page"}'; os.makedirs(out,exist_ok=True)
    h=re.sub(r'(\.\./)+(_blocks|_ds)/',up+r'\2/',h).replace('../../live/app-icon.svg','app-icon.svg').replace('../signal-v2/app-icon.svg','../app-icon.svg' if sub else 'app-icon.svg').replace('../signal-v2/','../')
    h=h.replace('href="../app-icon.svg"','href="app-icon.svg"') if not sub else h
    # every design carries the same living headline, star labels and order form (owner, 2026-12-23)
    if "forma: 'yulduz'" not in h: h,k=re.subn(r"(RonnaBody\.mount\([^{\n]*\{)",r"\1 forma: 'yulduz',",h); assert k==1,(name,'forma')
    if not sub and 'yulduz/block.js' not in h: i=h.index('<script type="module"'); h=h[:i]+f'<link rel="stylesheet" href="{up}_blocks/yulduz/block.css">\n<script src="{up}_blocks/yulduz/block.js"></script>\n'+h[i:]
    if not sub: h,k=re.subn(r"categories: '\w+'","categories: '%s'"%('almashuv' if name=='namuna' or name.endswith('-2') else 'deck'),h); assert k==1,(name,k)
    if name=='iplar-ronna': h=h.replace("step: 'almashuv' === 'deck'","step: 'deck' === 'deck'")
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
    eng={'iplar-ronna':'signal-v3/iplar.js','iplar-ronna-yangi':'signal-v3/iplar.js','namuna':'signal-v3/iplar.js','galaktika':'galaxy-v3/live/journey.js','galaktika-a':'galaxy-v3/variants/morph.js','galaktika-b':'galaxy-v3/variants/b/journey.js','galaktika-signal':'signal-v3/engine.js','signal-sayyora':'signal-v3/engine.js','tuynuk':'signal-v3/engine.js','koinot':'galaxy-v3/variants/b/journey.js','signal':'signal-v3/engine.js','oqim':'signal-v3/engine.js','signal-girdob':'signal-v3/engine.js','signal-tolqin':'signal-v3/engine.js','signal-iplar':'signal-v3/iplar.js'}.get(re.sub('-2$','',name))
    if eng:
        e=open(f'{S}/{eng}').read(); e,k=re.subn(r"import\('https://cdn\.jsdelivr\.net/npm/lenis@[^']+'\)","import('lenis')",e); assert k==(0 if 'signal-v3' in eng else 1); e=e.replace("'../_blocks/yangi/timsol.js'","'./timsol.js'"); cp(f'{S}/_blocks/yangi/timsol.js',f'{out}/timsol.js'); open(f'{out}/engine.js','w').write(e)
    imp=[f"import {'s%d'%i} from './{x['file']}?raw';" for i,x in enumerate(steps) if 'file' in x]
    arr=',\n  '.join(('{ code: s%d }'%i) if 'file' in x else ("{ src: '%s' }"%x['src']) if 'src' in x else "{ load: () => import('./engine.js') }" for i,x in enumerate(steps))
    comp=title.replace(' ','')
    open(f'{out}/index.jsx','w').write(f"import './style.css';\nimport markup from './markup.html?raw';\n"+'\n'.join(imp)+f"\nimport Scene from '../Scene.jsx';\nimport {{ start }} from '../start.jsx';\n\nconst steps = [\n  {arr}\n];\n\nexport default function {comp}() {{\n  return <Scene markup={{markup}} steps={{steps}} />;\n}}\n\nstart(<{comp} />);\n")
    page_html=f'{A}/{app}/batafsil/index.html' if sub else f'{A}/{app}/index.html'; os.makedirs(os.path.dirname(page_html),exist_ok=True)
    # static files keep their relative addresses; vite-ignore: they live in public/
    fix=lambda t: re.sub(r'(<(?:link|script)(?=[^>]*(?:href|src)="\.\.?/))',r'\1 vite-ignore',t)
    links=links.replace('href="app-icon.svg"','href="./app-icon.svg"')
    open(page_html,'w').write(f'<!DOCTYPE html>\n<html{hattr}>\n<head>\n{fix(links)}\n<meta name="robots" content="noindex,nofollow">\n<title>{ti}</title>\n{fix(chr(10).join(pre))}\n</head>\n<body{battr}>\n<div id="root" style="display:contents"></div>\n<script type="module" src="/src/{name if sub else "page"}/index.jsx"></script>\n</body>\n</html>\n')
    if os.path.exists(f'{S}/{src}/app-icon.svg'): cp(f'{S}/{src}/app-icon.svg',f'{P}/app-icon.svg')
    elif not sub: cp(f'{S}/galaxy-v3/live/app-icon.svg',f'{P}/app-icon.svg')
    if os.path.isdir(f'{S}/{src}/posters'): shutil.copytree(f'{S}/{src}/posters',f'{P}/posters',dirs_exist_ok=True)
    print(name,[k for x in steps for k in x],len(markup),len(css))

for app,(src,title) in D.items():
    if app=='batafsil': continue
    P=f'{A}/{app}/public'; os.makedirs(P,exist_ok=True); shared(P); page(app,app,src,title); page(app,'batafsil',*D['batafsil'])
    for f in ('Scene.jsx','start.jsx'): cp(f'{R}/umumiy/{f}',f'{A}/{app}/src/{f}')
    dep={'react':'^19.3.1','react-dom':'^19.3.1'}
    if True: dep.update({'three':'^0.170.0','lenis':'^1.1.18'})
    json.dump({'name':f'ronna-{app}','private':True,'version':'0.1.0','type':'module','scripts':{'dev':'vite','build':'vite build','preview':'vite preview'},'dependencies':dep,'devDependencies':{'@vitejs/plugin-react':'^6.4.0','vite':'^8.4.5'}},open(f'{A}/{app}/package.json','w'),indent=2)
    open(f'{A}/{app}/vite.config.js','w').write(f"""import {{ defineConfig }} from 'vite';
import react from '@vitejs/plugin-react';
import {{ resolve }} from 'node:path';
const at = p => resolve(import.meta.dirname, p);
export default defineConfig({{
  base: '/ronna-web/{app}/',
  plugins: [react()],
  build: {{ chunkSizeWarningLimit: 900, rollupOptions: {{ input: {{ bosh: at('index.html'), batafsil: at('batafsil/index.html') }} }} }}
}});
""")

# chiziq: brand lines and cards to choose from (owner, 2026-12-23)
C=f'{R}/eski/chiziq'
for f in ('karta/karta.js','karta/karta.css','vizitka/qr.js','vizitka/chiziq.js','vizitka/vizitka.js','vizitka/vizitka.css'): cp(f'{S}/_blocks/{f}',f'{C}/_blocks/{f}')
for f in ('c.css','c.js'): cp(f'{S}/chiziq/{f}',f'{C}/{f}')
for n,Q in (('chiziq',C),):
    cp(f'{S}/_ds/tokens.css',f'{Q}/_ds/tokens.css')
    open(f'{Q}/index.html','w').write(re.sub(r'\.\./(_blocks|_ds)/',r'./\1/',open(f'{S}/{n}/index.html').read()))

# vizitka: ten material cards (block, silk, glass, paper ...), to choose from (owner, 2026-12-24); print originals stay in sites/material/bosma
P=f'{R}/eski/vizitka'
for f in ('karta/karta.js','vizitka/qr.js'): cp(f'{S}/_blocks/{f}',f'{P}/_blocks/{f}')
for f in ['v.css','v.js']+['r/'+x for x in os.listdir(f'{S}/material/r')]: cp(f'{S}/material/{f}',f'{P}/{f}')
open(f'{P}/index.html','w').write(open(f'{S}/material/index.html').read().replace('../_blocks/','./_blocks/'))

# neon-r: nine neon R cards to choose from (owner, 2026-12-24)
P=f'{R}/eski/neon-r'
for f in ('karta/karta.js','karta/karta.css','vizitka/qr.js','vizitka/vizitka.css'): cp(f'{S}/_blocks/{f}',f'{P}/_blocks/{f}')
for f in ('n.css','n.js','qol.js'): cp(f'{S}/neon-r/{f}',f'{P}/{f}')
open(f'{P}/index.html','w').write(open(f'{S}/neon-r/index.html').read().replace('../_blocks/','./_blocks/'))

# jonli-vizitka: the six chosen card styles, four variants each, painted live (owner, 2026-12-24)
P=f'{R}/eski/jonli-vizitka'
for f in ('karta/karta.js','karta/karta.css','vizitka/qr.js','vizitka/vizitka.css'): cp(f'{S}/_blocks/{f}',f'{P}/_blocks/{f}')
for f in ('j.css','j.js','gl.js'): cp(f'{S}/jonli-vizitka/{f}',f'{P}/{f}')
open(f'{P}/index.html','w').write(open(f'{S}/jonli-vizitka/index.html').read().replace('../_blocks/','./_blocks/'))

# ichki page: inner pages of the services (AI, security), a plain static page at /ronna-web/ichki/ (owner, 2026-12-23)
P=f'{R}/eski/ichki'
for d in ('ekran','koz','ichki'):
    for f in os.listdir(f'{S}/_blocks/{d}'):
        if re.fullmatch(r'(block\d?|malumot\d?)\.(js|css)',f): cp(f'{S}/_blocks/{d}/{f}',f'{P}/_blocks/{d}/{f}')
    for k in ('rasm','hayot'):
        if os.path.isdir(f'{S}/_blocks/{d}/{k}'): shutil.copytree(f'{S}/_blocks/{d}/{k}',f'{P}/_blocks/{d}/{k}',dirs_exist_ok=True,ignore=shutil.ignore_patterns('shahar-*'))
cp(f'{S}/_ds/tokens.css',f'{P}/_ds/tokens.css')
open(f'{P}/index.html','w').write(re.sub(r'\.\./(_blocks|_ds)/',r'./\1/',open(f'{S}/ichki/index.html').read()))

# tur: the service-type pages, plain static pages at /ronna-web/tur/<id>/ (owner, 2026-12-23)
P=f'{R}/eski/tur'
for d in ('ekran','koz','tur','yangi'):
    os.makedirs(f'{P}/_blocks/{d}',exist_ok=True)
    for f in os.listdir(f'{S}/_blocks/{d}'):
        if re.fullmatch(r'[\w-]+\.(js|css)',f) and f!='tekshir.js': cp(f'{S}/_blocks/{d}/{f}',f'{P}/_blocks/{d}/{f}')
    for k in ('rasm','hayot','katta','afisha'):
        if os.path.isdir(f'{S}/_blocks/{d}/{k}'): shutil.copytree(f'{S}/_blocks/{d}/{k}',f'{P}/_blocks/{d}/{k}',dirs_exist_ok=True,ignore=shutil.ignore_patterns('shahar-*','MANBA.txt'))
cp(f'{S}/_ds/tokens.css',f'{P}/_ds/tokens.css')
for i in os.listdir(f'{S}/tur'):
    if os.path.isfile(f'{S}/tur/{i}/index.html'):
        h=open(f'{S}/tur/{i}/index.html').read(); os.makedirs(f'{P}/{i}',exist_ok=True)
        open(f'{P}/{i}/index.html','w').write(re.sub(r'\.\./\.\./(_blocks|_ds)/',r'../\1/',h))

# yangi-xizmat: one page per service of the new home; every script and picture comes from ../tur/ (owner, 2026-12-24)
for i in os.listdir(f'{S}/yangi-xizmat'):
    if os.path.isfile(f'{S}/yangi-xizmat/{i}/index.html'):
        os.makedirs(f'{R}/eski/yangi-xizmat/{i}',exist_ok=True); open(f'{R}/eski/yangi-xizmat/{i}/index.html','w').write(re.sub(r'\.\./\.\./(_blocks|_ds)/',r'../../tur/\1/',open(f'{S}/yangi-xizmat/{i}/index.html').read()))

