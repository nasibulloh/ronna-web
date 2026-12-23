(function(){
var P={a:'Nasibulloh',b:'Yandashev',role:'Asoschi va direktor',al:'+998 00 000 00 00<br>@ronna<br>ronna.uz'},q=window.RonnaQR,k=q.size+4,LG=RonnaKarta.logo.replace('rk-logo','lg');
function lg(s){return LG.replace('<svg','<svg style="'+s+'"')}function at(s,h,c){return '<div'+(c?' class="'+c+'"':'')+' style="'+s+'">'+h+'</div>'}
function qr(s){return '<svg class="qr" style="'+s+'" viewBox="-2 -2 '+k+' '+k+'" role="img" aria-label="QR kod"><path d="'+q.path+'" fill="#0B0B0C"/></svg>'}
function im(n){return '<img class="im" src="r/'+n+'.jpg" alt="">'}function strip(n,s,p){return at(s+';background:url(r/'+n+'.jpg) '+(p||'center')+'/cover','')}
var who='<div class="nm">'+P.a+' '+P.b+'</div><div class="rl">'+P.role+'</div>',who2='<div class="nm">'+P.a+'<br>'+P.b+'</div><div class="rl">'+P.role+'</div>',row='+998 00 000 00 00 &nbsp;&nbsp; @ronna &nbsp;&nbsp; ronna.uz',mid='left:0;right:0;text-align:center';
var LC='left:50%;top:50%;translate:-50% -50%;height:14cqw',BL='left:7cqw;bottom:7cqw',TL='left:7cqw;top:7cqw';
// holes punched through the sleeve; the red card shows inside them
function teshik(){var h='',x,y,r;for(y=0;y<13;y++)for(x=0;x<27;x++){var X=4.2+x*3.4+(y%2)*1.7,Y=3.4+y*3.6,d=Math.hypot(X-79,(Y-17)*1.15);r=1.42*Math.max(0,1-d/47);if(r>.16&&X<98)h+='<circle cx="'+X.toFixed(2)+'" cy="'+Y.toFixed(2)+'" r="'+r.toFixed(2)+'"/>'}return '<svg style="inset:0;width:100%;height:100%" viewBox="0 0 100 55.56" aria-hidden="true"><g fill="#3a3a40" transform="translate(-.10 .12)">'+h+'</g><g fill="#5c0008">'+h+'</g><clipPath id="tsh">'+h+'</clipPath><g clip-path="url(#tsh)"><g fill="#f5142a" transform="translate(-.28 .34)">'+h+'</g></g></svg>'}
// name, text, backdrop, [front css, front, class], [back css, back, class]
var D=[
['Bloklar',"Qora hajmli bloklar orasida bittasi yonib turadi. Texnologiya kompaniyasiga eng mos varianti.",'#3a3b41','#fff',
 ['--c:#0c0c0e;--e:#d10013',im('bloklar')+lg('left:7cqw;top:50%;translate:0 -50%;height:10cqw')],['--c:#121215;--e:#d10013',at('right:calc(-1*var(--b,0px));top:calc(-1*var(--b,0px));bottom:calc(-1*var(--b,0px));width:calc(30cqw + var(--b,0px));background:url(r/bloklar.jpg) 79% 96%/auto 165%','')+at(TL,who2)+at(BL,P.al,'al')+qr('right:6.5cqw;bottom:7cqw')]],
['Ipak',"Butun yuzada qizil ipak matosi, o'rtada faqat logo.",'#d9d7d3','#0B0B0C',
 ['--c:#7a000c;--e:#5d0009',im('ipak')+lg(LC),'red'],['--c:#0B0B0C;--e:#5d0009',strip('ipak','left:calc(-1*var(--b,0px));top:calc(-1*var(--b,0px));bottom:calc(-1*var(--b,0px));width:calc(33cqw + var(--b,0px))','30% 50%')+at('left:40cqw;top:7cqw',who2)+at('left:40cqw;bottom:6cqw',P.al,'al')+qr('right:6cqw;bottom:7cqw')]],
['Shisha',"Qirrali shisha ortidagi qizil nur.",'#8d0c18','#fff',
 ['--c:#08070a;--e:#2a2a2e',im('shisha')+lg(BL)],['--c:#fff;--t:#0B0B0C;--e:#d4d2ce',strip('shisha','left:calc(-1*var(--b,0px));right:calc(-1*var(--b,0px));top:calc(-1*var(--b,0px));height:calc(17cqw + var(--b,0px))','60% 42%')+at('left:7cqw;top:22.5cqw',who)+at('left:7cqw;bottom:5.5cqw',row,'al')+qr('right:7cqw;top:22.5cqw')]],
['Qatlam',"Ustma-ust kesilgan qog'oz qatlamlari, ichkariga qarab to'qlashadi.",'#c9c6c0','#0B0B0C',
 ['--c:#f3f2ef;--t:#0B0B0C;--e:#b8000f',im('qatlam')+lg(TL)],['--c:#c10012;--e:#eceae6',at(mid+';top:9cqw',who)+qr('left:50%;translate:-50%;top:24cqw;width:16cqw;height:16cqw')+at(mid+';bottom:6cqw',row,'al'),'red']],
['Kristall',"Qirralarida nur sinadigan qizil tosh.",'#24252a','#fff',
 ['--c:#150003;--e:#7d000c',im('kristall')+lg(BL),'red'],['--c:#f4f3f0;--t:#0B0B0C;--e:#7d000c',at('right:calc(-1*var(--b,0px));top:calc(-1*var(--b,0px));bottom:calc(-1*var(--b,0px));width:calc(36cqw + var(--b,0px));clip-path:polygon(38% 0,100% 0,100% 100%,0 100%);background:url(r/kristall.jpg) 82% 40%/cover','')+at(TL,who2)+at(BL,P.al,'al')+qr('right:7cqw;bottom:7cqw')]],
['Plisse',"Oq qog'oz yelpig'ich kabi taxlangan, taxi orasidan qizil ko'rinadi.",'#a9adb3','#0B0B0C',
 ['--c:#f5f4f2;--t:#0B0B0C;--e:#d6d3ce',im('plisse')+lg(TL)],['--c:#f5f4f2;--t:#0B0B0C;--e:#d6d3ce',at('right:calc(-1*var(--b,0px));top:calc(-1*var(--b,0px));bottom:calc(-1*var(--b,0px));width:calc(46cqw + var(--b,0px));scale:1 -1;background:url(r/plisse.jpg) 100% 50%/auto 112%;-webkit-mask:linear-gradient(90deg,transparent,#000 60%);mask:linear-gradient(90deg,transparent,#000 60%)','')+at(BL,who)+at(TL,P.al,'al')]],
['Marmar',"Qora marmar, oq tomirlar orasida qizil tomir. Eng tantanali varianti.",'#6d6a66','#fff',
 ['--c:#0a0a0b;--e:#c9ccd2',im('marmar')+at('left:24cqw;right:24cqw;top:15cqw;bottom:15cqw;background:#0a0a0b;border:.35cqw solid #c9ccd2','')+lg('left:50%;top:50%;translate:-50% -50%;height:9.4cqw')],['--c:#0a0a0b;--t:#eceef1;--e:#c9ccd2',at('inset:3.2cqw;border:.35cqw solid #c9ccd2','')+at(mid+';top:11cqw',who)+at(mid+';bottom:9cqw',P.al,'al')]],
['Shaffof',"Tiniq plastik. Karta nimaning ustida tursa, o'sha ko'rinib turadi.",'linear-gradient(118deg,#dcdddf,#f6f6f5 34%,#c6c8cc 58%,#e9e9ea)','#0B0B0C',
 ['--c:linear-gradient(118deg,rgba(255,255,255,.42),rgba(255,255,255,.10) 42%,rgba(255,255,255,.38) 43%,rgba(255,255,255,.12) 78%);--t:#0B0B0C;--e:rgba(255,255,255,.62)',lg(BL),'sh'],['--c:linear-gradient(118deg,rgba(255,255,255,.42),rgba(255,255,255,.10) 30%,rgba(255,255,255,.38) 31%,rgba(255,255,255,.14) 70%);--t:#0B0B0C;--e:rgba(255,255,255,.62)',at(TL,who)+at(BL,P.al,'al')+qr('right:7cqw;bottom:7cqw'),'sh']],
["G'ilof","Qora g'ilofdagi teshiklardan ichidagi qizil karta ko'rinadi. Kartani sug'urib berasiz.",'#b9b6b0','#0B0B0C',
 ['--c:#111113;--e:#2b2b2f',teshik()+lg(BL)],['--c:linear-gradient(135deg,#F5182B,#E10014 45%,#B80010);--e:#8d000c',at(TL,who2)+at(BL,P.al,'al')+qr('right:7cqw;top:7cqw')+lg('right:7cqw;bottom:7cqw;height:6cqw'),'red']],
['Katta ism',"Rasm yo'q. Ismning o'zi butun kartani egallaydi, uzoqdan ham o'qiladi.",'#c40011','#fff',
 ['--c:#fff;--t:#0B0B0C;--e:#0B0B0C',at('left:5cqw;top:4.5cqw;font-weight:800;font-size:17.2cqw;line-height:.98;letter-spacing:-.065em',P.a+'<br>'+P.b)+at('left:6.2cqw;bottom:5.5cqw',P.role,'al')],['--c:#0B0B0C;--e:#fff',lg('left:7cqw;top:7cqw;height:15cqw')+at(BL,P.al,'al')+qr('right:7cqw;bottom:7cqw')]]
];
window.RonnaMaterial=D;
document.getElementById('K').innerHTML=D.map(function(d){return '<section style="--bg:'+d[2]+';--fg:'+d[3]+'"><h2>'+d[0]+'</h2><p>'+d[1]+'</p><div class="sc'+(d[0]=='Shaffof'?' tn':'')+'">'+[d[4],d[5]].map(function(c){return '<div class="k '+(c[2]||'')+'" style="'+c[0]+'">'+c[1]+'</div>'}).join('')+'</div></section>'}).join('');
})();
