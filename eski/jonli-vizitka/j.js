(function(){
var q=window.RonnaQR,k=q.size+4,K='#0E0E10',W='#fff',O='#F5F4F2',Q='#C80012',I='#0B0B0C';
// title, [name, logo place, logo colour, red ground?, back panel, back text]
var D=[
['ipak','Ipak',[['Qizil ipak','o',W,1,K,W],['Qora ipak, qizil astar','o',W,1,K,W],['Oq ipak','bl',I,0,O,I],['Qizil parda','o',W,1,Q,W]]],
['shisha','Shisha',[['Qora shisha','bl',W,0,O,I],['Oq shisha','bl',I,0,O,I],['Qizil qiya shisha','tl',W,1,Q,W],['Katak shisha','bl',W,0,K,W]]],
['qatlam','Qatlam',[["Oqdan to'q qizilga",'tl',I,0,O,I],["Qora qirlar",'tl',W,0,K,W],['Oq qatlam, qizil markaz','bl',I,0,O,I],['Qizil dara','bl',W,1,Q,W]]],
['kristall','Kristall',[['Qizil tosh','bl',W,1,K,W],["Qora tosh, qizil yoriq",'bl',W,0,K,W],['Oq tosh','bl',I,0,O,I],['Uchburchaklar','bl',W,1,K,W]]],
['plisse','Plisse',[["Oq yelpig'ich",'tl',I,0,O,I],["Qora yelpig'ich",'bl',W,0,K,W],["Qizil taxlam",'bl',W,1,Q,W],["Oq to'lqin",'bl',I,0,O,I]]],
['gilof',"G'ilof",[['Qora, dumaloq teshik','bl',W,0,Q,W],['Oq, qiya tirqish','bl',I,0,Q,W],['Qora, yoysimon tirqish','tl',W,0,Q,W],['Qizil, dumaloq teshik','bl',W,1,O,I]]]];
var L=[],main=document.getElementById('K'),rest=matchMedia('(prefers-reduced-motion:reduce)');
document.querySelector('nav').innerHTML=D.map(function(d){return '<a href="#'+d[0]+'">'+d[1]+'</a>'}).join('');
D.forEach(function(d,m){var s=document.createElement('section');s.id=d[0];s.innerHTML='<h2>'+d[1]+'</h2><div class="g"></div>';main.append(s);
 d[2].forEach(function(c,v){var a=document.createElement('div');a.innerHTML='<p>'+d[1]+' '+(v+1)+'. '+c[0]+'</p><div></div>';s.lastChild.append(a);var el=a.lastChild,st='--t:'+c[2]+';--p:'+c[4]+';--pt:'+c[5];
  RonnaKarta.mount(el,{look:'qoramat',face:'<canvas></canvas><div class="tx'+(c[3]?' ql':'')+'" style="'+st+'"><div class="'+c[1]+'">'+RonnaKarta.logo+'</div></div>'});
  var t=document.createElement('div');RonnaKarta.mount(t,{look:'qoramat',face:'<canvas></canvas><div class="pn" style="'+st+'"><b>Nasibulloh<br>Yandashev</b><em>Asoschi va direktor</em><i></i><span>+998 00 000 00 00</span><span>@ronna</span><span>ronna.uz</span></div><svg class="q" viewBox="-2 -2 '+k+' '+k+'" role="img" aria-label="QR kod"><path d="'+q.path+'" fill="#0B0B0C"/></svg>'}).destroy;
  var bk=t.querySelector('.rk-card');bk.classList.add('rk-bk');el.querySelector('.rk-plane').append(bk);el.classList.add('v-pair');el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',d[1]+' '+(v+1)+', kartani aylantirish');
  var o={el:el,m:m,v:v,x:[].map.call(el.querySelectorAll('canvas'),function(c){return c.getContext('2d',{alpha:false})}),turn:0,seen:false,once:0};
  function turn(){el.classList.toggle('v-back-on');o.turn=performance.now();o.once=0}
  el.addEventListener('click',turn);el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();turn()}});
  new IntersectionObserver(function(e){o.seen=e[0].isIntersecting},{rootMargin:'80px'}).observe(el);L.push(o)})});
// only the cards on screen are painted, 30 times a second; a slow device gets a smaller picture
var last=0,cost=0,q0=1,n=0;
function tick(now){requestAnimationFrame(tick);if(now-last<30)return;var gap=now-last;last=now;if(gap<400){cost=cost*.95+gap*.05;if(++n>60&&cost>50&&q0>.5){q0*=.75;n=0}}
 L.forEach(function(o){if(!o.seen)return;if(rest.matches&&o.once>1)return;o.once++;var w=o.w||(o.w=o.el.querySelector('.rk-card').offsetWidth),pw=Math.round(Math.min(1160,w*Math.min(devicePixelRatio||1,2))*q0),ph=Math.round(pw*5/9),b=o.el.classList.contains('v-back-on')?1:0,mid=now-o.turn<700;
  (mid?[0,1]:[b]).forEach(function(i){var x=o.x[i],c=x.canvas;if(c.width!==pw||c.height!==ph){c.width=pw;c.height=ph}RonnaMaterial.draw(x,pw,ph,o.m,o.v,rest.matches?3:now/1000+o.v*4+3)})})}
addEventListener('resize',function(){L.forEach(function(o){o.w=0;o.once=0})});requestAnimationFrame(tick);
window.RonnaJonli=function(){return {kadr:cost,sifat:q0}};
})();
