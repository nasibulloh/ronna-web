"""Turns the five reviewed static designs into five separate React apps (apps/<id>). Source: ../sites. Run again after a design changes."""
import re, os, shutil, json
R=os.path.dirname(os.path.abspath(__file__)); S=os.path.join(R,'..','sites')
# every design exists in two states: <id> = services as sheets of paper stacking (deck), <id>-2 = services flying in and changing (almashuv)
B={'signal':('signal-v3/oqim','Signal'),'signal-iplar':('signal-v3/iplar','Signal Iplar'),'iplar-ronna':('signal-v3/iplar-soz','Iplar Ronna'),'signal-girdob':('signal-v3/girdob','Signal Girdob'),'signal-tolqin':('signal-v3/tolqin','Signal Tolqin'),'oqim':('signal-v3/kvazar','Oqim'),'galaktika':('galaxy-v3/live','Galaktika'),'galaktika-a':('galaxy-v3/variants/a','Galaktika A'),'galaktika-b':('galaxy-v3/variants/b','Galaktika B'),'galaktika-signal':('signal-v3/galaktika','Galaktika Signal'),'signal-sayyora':('signal-v3/sayyora','Signal Sayyora'),'tuynuk':('signal-v3/gargantua','Tuynuk'),'koinot':('galaxy-v3/variants/b-2','Koinot')}
D={k+x:(v[0],v[1]+(' 2' if x else '')) for k,v in B.items() for x in ('','-2')}; D['iplar-ronna-yangi']=('signal-v3/iplar-yangi','Iplar Ronna Yangi'); D['namuna']=('signal-v3/yangi','Namuna'); D['batafsil']=('batafsil','Batafsil')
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
        for f in ('tur.js','tur.css','matn.js','uy.js'): cp(f'{S}/_blocks/tur/{f}',f'{P}/_blocks/tur/{f}')
    if 'iplar-ronna-yangi' in P:   # the new home: ten services, meaning, company, products, AI ideas (owner, 2026-12-24)
        for f in ('royxat.js','bosh.js','bosh.css','variant.js','variant.css'): cp(f'{S}/_blocks/yangi/{f}',f'{P}/_blocks/yangi/{f}')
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
        if g and re.search(r'theme\.js|copy\.js|sayt/block\.js',g.group(1)): pre.append(m.group(0)); return ''   # must run before the first paint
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
        e=open(f'{S}/{eng}').read(); e,k=re.subn(r"import\('https://cdn\.jsdelivr\.net/npm/lenis@[^']+'\)","import('lenis')",e); assert k==(0 if 'signal-v3' in eng else 1); open(f'{out}/engine.js','w').write(e)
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

# xizmatlar page: six services sections to choose from, a plain static page beside the apps (owner, 2026-12-23)
P=f'{R}/eski/xizmatlar'; shared(P)
for f in ('block.js','block.css'): cp(f'{S}/_blocks/xizmat/{f}',f'{P}/_blocks/xizmat/{f}')
for f in os.listdir(f'{S}/_blocks/xizmat/3d'): cp(f'{S}/_blocks/xizmat/3d/{f}',f'{P}/_blocks/xizmat/3d/{f}')
for f in ('block.js','block.css'): cp(f'{S}/_blocks/ekran/{f}',f'{P}/_blocks/ekran/{f}')
for f in os.listdir(f'{S}/_blocks/ekran/rasm'): cp(f'{S}/_blocks/ekran/rasm/{f}',f'{P}/_blocks/ekran/rasm/{f}')
open(f'{P}/index.html','w').write(re.sub(r'\.\./(_blocks|_ds)/',r'./\1/',open(f'{S}/xizmatlar/index.html').read()))

# tanlov: 12 services x 5 samples, and chiziq: brand lines and cards, both to choose from (owner, 2026-12-23)
P=f'{R}/eski/tanlov'
for f in os.listdir(f'{S}/_blocks/ekran'):
    if re.fullmatch(r'(block\d*|malumot\d*)\.(js|css)',f): cp(f'{S}/_blocks/ekran/{f}',f'{P}/_blocks/ekran/{f}')
for k in ('rasm','hayot'):
    if os.path.isdir(f'{S}/_blocks/ekran/{k}'): shutil.copytree(f'{S}/_blocks/ekran/{k}',f'{P}/_blocks/ekran/{k}',dirs_exist_ok=True,ignore=shutil.ignore_patterns('shahar-*'))
for f in ('t.css','t.js'): cp(f'{S}/tanlov/{f}',f'{P}/{f}')
C=f'{R}/eski/chiziq'
for f in ('karta/karta.js','karta/karta.css','vizitka/qr.js','vizitka/chiziq.js','vizitka/vizitka.js','vizitka/vizitka.css'): cp(f'{S}/_blocks/{f}',f'{C}/_blocks/{f}')
for f in ('c.css','c.js'): cp(f'{S}/chiziq/{f}',f'{C}/{f}')
for n,Q in (('tanlov',P),('chiziq',C)):
    cp(f'{S}/_ds/tokens.css',f'{Q}/_ds/tokens.css')
    open(f'{Q}/index.html','w').write(re.sub(r'\.\./(_blocks|_ds)/',r'./\1/',open(f'{S}/{n}/index.html').read()))

# vizitka: ten material cards (block, silk, glass, paper ...), to choose from (owner, 2026-12-24); print originals stay in sites/material/bosma
P=f'{R}/eski/vizitka'
for f in ('karta/karta.js','vizitka/qr.js'): cp(f'{S}/_blocks/{f}',f'{P}/_blocks/{f}')
for f in ['v.css','v.js']+['r/'+x for x in os.listdir(f'{S}/material/r')]: cp(f'{S}/material/{f}',f'{P}/{f}')
open(f'{P}/index.html','w').write(open(f'{S}/material/index.html').read().replace('../_blocks/','./_blocks/'))

# ichki page: inner pages of the services (AI, security), a plain static page at /ronna-web/ichki/ (owner, 2026-12-23)
P=f'{R}/eski/ichki'
for d in ('ekran','koz','ichki'):
    for f in os.listdir(f'{S}/_blocks/{d}'):
        if re.fullmatch(r'(block\d?|malumot\d?)\.(js|css)',f): cp(f'{S}/_blocks/{d}/{f}',f'{P}/_blocks/{d}/{f}')
    for k in ('rasm','hayot'):
        if os.path.isdir(f'{S}/_blocks/{d}/{k}'): shutil.copytree(f'{S}/_blocks/{d}/{k}',f'{P}/_blocks/{d}/{k}',dirs_exist_ok=True,ignore=shutil.ignore_patterns('shahar-*'))
cp(f'{S}/_ds/tokens.css',f'{P}/_ds/tokens.css')
open(f'{P}/index.html','w').write(re.sub(r'\.\./(_blocks|_ds)/',r'./\1/',open(f'{S}/ichki/index.html').read()))

# ai-variant: six ways to show the AI service, to choose from, at /ronna-web/ai-variant/ (owner, 2026-12-23)
shutil.copytree(f'{S}/ai-variant',f'{R}/eski/ai-variant',dirs_exist_ok=True)
shutil.copytree(f'{S}/ai-variant-2',f'{R}/eski/ai-variant-2',dirs_exist_ok=True)  # variants 7-15, a problem and its solution
os.system(f'python3 {S}/xizmat-toliq/gen.py')
shutil.copytree(f'{S}/xizmat-toliq',f'{R}/eski/xizmat-toliq',dirs_exist_ok=True,ignore=shutil.ignore_patterns('gen.py','yangi.js'))  # full view of the 12 services (owner, 2026-12-23)
shutil.copytree(f'{S}/sokin',f'{R}/eski/sokin',dirs_exist_ok=True)  # the calm version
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
# saytlar: fifteen whole sites mixed from the earlier designs; shared blocks sit once in tur/_blocks (owner, 2026-12-24)
os.system(f'python3 {S}/saytlar/gen.py')
for d in ('body','shared','catalog','scenes','deck','ring','path','portfolio','search','almashuv','koinot','yulduz','sayt','xona','pics'):
    for f in os.listdir(f'{S}/_blocks/{d}'):
        if re.fullmatch(r'[\w-]+\.(js|css)',f) and not f.startswith('_'): cp(f'{S}/_blocks/{d}/{f}',f'{P}/_blocks/{d}/{f}')
cp(f'{A}/iplar-ronna-yangi/public/_blocks/catalog/catalog.js',f'{P}/_blocks/catalog/catalog.js')   # the bank-staff wording
for f in ('bundle.css','bundle.js'): cp(f'{S}/_ds/{f}',f'{P}/_ds/{f}')
shutil.copytree(f'{S}/_blocks/yangi/soha',f'{P}/_blocks/yangi/soha',dirs_exist_ok=True)
shutil.copytree(f'{S}/saytlar',f'{R}/eski/saytlar',dirs_exist_ok=True,ignore=shutil.ignore_patterns('gen.py','.DS_Store'))
for i in os.listdir(f'{R}/eski/saytlar'):
    f=f'{R}/eski/saytlar/{i}/index.html'
    if os.path.isfile(f): h=re.sub(r'\.\./\.\./(_blocks|_ds)/',r'../../tur/\1/',open(f).read()); open(f,'w').write(h)
# xizmat: all twelve services in the sheet look of the inner pages; parts come from tanlov/ and ichki/ (owner, 2026-12-23)
for f in ('x.css','x.js'): cp(f'{S}/xizmat/{f}',f'{R}/eski/xizmat/{f}')
h=re.sub(r'\.\./_blocks/(koz|ichki)/',r'../ichki/_blocks/\1/',open(f'{S}/xizmat/index.html').read())
open(f'{R}/eski/xizmat/index.html','w').write(re.sub(r'"\.\./(_blocks|_ds)/',r'"../tanlov/\1/',h))
# orta: the services section with live screens; its scripts and pictures come from tanlov/ (owner, 2026-12-23)
for f in ('o.css','o.js','namunalar.js'): cp(f'{S}/orta/{f}',f'{R}/eski/orta/{f}')
open(f'{R}/eski/orta/index.html','w').write(re.sub(r'\.\./(_blocks|_ds)/',r'../tanlov/\1/',open(f'{S}/orta/index.html').read()))

# ux page: three UX variants of the home page to choose from, plain static pages at /ronna-web/ux/ (owner, 2026-12-23)
P=f'{R}/eski/ux'
for f in ('catalog/catalog.js','ekran/block.js','ekran/block2.js','ekran/block3.js','ekran/block.css','ekran/block2.css','ekran/block3.css','xona/block.js','xona/block.css'): cp(f'{S}/_blocks/{f}',f'{P}/_blocks/{f}')
shutil.copytree(f'{S}/_blocks/ekran/rasm',f'{P}/_blocks/ekran/rasm',dirs_exist_ok=True)
for f in ('ux.js','ux.css','kirish.webp','a.webp','b.webp','c.webp','hozir.webp','index.html'): cp(f'{S}/ux/{f}',f'{P}/{f}')
for k in 'abc': os.makedirs(f'{P}/{k}',exist_ok=True); open(f'{P}/{k}/index.html','w').write(open(f'{S}/ux/{k}/index.html').read().replace('../../_blocks/','../_blocks/'))
