/* The opening loader (owner, 2026-12-25: the plain line was too simple). Six openings, one engine: the logo "Ronna" gathers from grains of star dust, each time from something else.
   1 sunrise, 2 galaxy, 3 black hole, 4 threads, 5 star flight, 6 birth of a star. ?loader=1..6 shows one of them with a bar to compare.
   It is drawn in a worker, so it stays smooth while the page itself is loading. Without that it falls back to the plain logo. RonnaBoot.done() is called by the page when it is ready. */
(function () {
  'use strict';
  var NOM = ['Quyosh chiqishi', 'Galaktika', 'Qora tuynuk', 'Nur iplari', "Yulduzlar orasidan", "Yulduz tug'ilishi"], ASOS = 1;
  var el = document.getElementById('boot'), q = /[?&]loader=([1-6])/.exec(location.search), n = q ? +q[1] : ASOS, RM = matchMedia('(prefers-reduced-motion: reduce)').matches, bor = false;
  try { bor = !q && !!sessionStorage.getItem('ronna-boot'); sessionStorage.setItem('ronna-boot', '1'); } catch (e) { }
  var TEZ = bor ? 1.7 : 1, ENG = RM ? 500 : 2500 / TEZ, w = null, t0 = performance.now(), tugadi = false, B = window.RonnaBoot = { open: false, done: done };   // the second time in one visit it goes faster

  function ish() {   // runs in the worker
    var gl, P, F, U = {}, UF = {}, W, H, d, t0, ex = 0, S, N, bA, bB, stop = false;
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; }
    function dastur(v, f) { var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link'); return p; }
    var UM = 'precision highp float;uniform float T,G,E,A,M,X,L;float sm(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}float h(float n){return fract(sin(n*127.1+3.7)*43758.5453);}\n';
    /* every grain: where it flies (by the look), where it stands in the letters, how it leaves */
    var VS = UM + 'attribute vec4 a,s;varying vec4 c;mat2 R(float x){float k=cos(x),z=sin(x);return mat2(k,-z,z,k);}\n' +
      'void main(){vec2 g=a.xy*L,p=vec2(0.);float b=1.,z=1.,red=0.,q;' +
      'if(M<1.5){float x=(s.y*2.-1.)*A*1.15,k=fract(s.z+T*(.05+.08*s.w));p=vec2(x,-.36-.17*x*x/(A*A+.2)+k*k*.95*(.25+s.x));p.x+=.03*sin(T*2.+s.w*40.);b=(1.-k)*sm(0.,.1,k)*exp(-abs(x)*1.1)*1.3;red=step(.45,s.w);}' +
      'else if(M<2.5){float r=.05+pow(s.y,.62)*1.45,n=floor(s.z*2.),v=n*3.14159-log(r+.09)*2.5+(s.w-.5)*(.5+.8*s.x*s.x)+T*.42+.25/(r+.2)*T;p=vec2(cos(v),sin(v))*r;p.y*=.42;p=R(-.32)*p;p.y+=(s.x-.5)*.1*exp(-r*3.);p*=min(1.,A*1.5);b=.68+.8*exp(-r*3.2);red=step(.35,r)*step(.4,s.w);}' +
      'else if(M<3.5){float r=.34+pow(s.y,1.7)*1.05,v=s.z*6.28318+T*(1.15/(r*sqrt(r)));vec3 o=vec3(cos(v)*r,(s.x-.5)*.03,sin(v)*r);p=vec2(o.x,o.y+o.z*.13);float l=length(p);if(o.z<0.){float e=.33;l=max(l,.001);p=p/l*(.5*(l+sqrt(l*l+4.*e*e)));p.y=abs(p.y)*(s.w>.24?1.:-.94);}p=R(-.16)*p*min(1.,A*1.5);b=(.58+.55*(-o.x/r)+.25)*(r<.42?1.7:.85);red=sm(.5,.8,r+.25*(s.w-.5));}' +
      'else if(M<4.5){float i=floor(s.x*38.),u=fract(s.y+T*(.05+.05*h(i))),x=(u*2.-1.)*A*1.12,f=h(i+9.)*6.283,e=x/A,n=min(1.,A),y=x/n,m=.18+.62*n*e*e;p=vec2(x,m*(h(i+3.)-.5)*1.7+.11*sin(y*2.2+T*.9+f)+.05*sin(y*5.-T*1.3+f*2.));q=fract(u*1.3-T*.55+h(i+5.));b=.62+2.2*pow(q,7.);z=1.25;red=step(.45,h(i+1.));}' +
      'else if(M<5.5){float i=floor(s.x*620.),k=fract(h(i)-T*.42),z0=mix(.05,1.6,k),j=s.y*.075*(1.+z0);z0+=j;float v=h(i+2.)*6.283,r=.16+h(i+4.)*1.3;p=vec2(cos(v)*A*.72,sin(v))*r/z0*.52;b=(1.-s.y*.85)*sm(1.65,.7,z0)*1.25;z=clamp(.9/(z0+.35),.7,1.9);red=step(.72,h(i+6.));}' +
      'else{float k=max(0.,X-.62),v=s.z*6.28318,o=1.-exp(-k*3.4),r=o*(s.w<.36?1.02+.03*(s.y-.5):pow(s.y,.55)*1.0);p=vec2(cos(v),sin(v))*r;p*=1.+.05*sin(v*7.+s.x*6.);float y=sm(0.,.42,X);vec2 l=vec2((s.x-.5)*.022,(s.y-.5)*2.*L*.125*y*(1.+.05*sin(X*30.)));p=mix(l,p,sm(0.,.07,k));b=mix(.6,1.3*exp(-k*.9)+.2,sm(0.,.1,k));red=mix(1.,step(.4,s.w),sm(.0,.25,k));}' +
      /* gather: each grain sets out in its own time and bends on the way */
      'float w=clamp(G*1.7-s.w*.45-(a.x+.5)*.25,0.,1.);w=w*w*(3.-2.*w);vec2 e=g-p;p+=e*w+vec2(-e.y,e.x)*.28*sin(w*3.14159)*(s.x-.35);' +
      'float ti=.55+.45*sin(T*(2.+4.*s.x)+s.y*60.),nur=pow(.5+.5*sin(a.x*5.-T*2.1+.6),14.);p+=w*.0016*vec2(sin(T*1.7+s.x*50.),cos(T*1.5+s.y*50.));' +
      'vec3 oq=mix(vec3(.86,.83,.84),vec3(1.,.96,.93),ti),qz=vec3(1.,.06,.1),is=vec3(1.,.62,.34);vec3 c0=mix(mix(oq,is,step(.8,s.x)*.8),qz,red),c1=mix(oq,qz,a.z);c1=mix(c1,mix(vec3(1.,.8,.6),vec3(1.,.4,.3),a.z),nur*.85);' +
      'b=mix(b*(.35+.65*ti),(.5+.4*ti)*(1.+nur*1.2+a.z*.5),w);z=mix(z*(.75+.9*s.x*s.x+step(.985,s.w)*1.6),.8+.4*s.x,w);' +
      /* leave: towards the viewer; into the hole for the black hole */
      'if(M>2.5&&M<3.5){float l=1.-sm(0.,.8,E*(1.+.4*s.y));p=R(E*E*5.)*p*l;b*=1.+E;}else{p*=1.+E*E*(1.6+5.*s.y);p+=normalize(p+vec2(.001))*E*E*.3*s.x;z*=1.+E*1.4;}b*=1.-sm(.45,1.,E);' +
      'b*=sm(0.,.3,X+s.x*.1);gl_Position=vec4(p.x/A,p.y,0.,1.);gl_PointSize=max(1.,z*float(PX));c=vec4(mix(c0,c1,w),b);}';
    var FS = 'precision mediump float;varying vec4 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c.rgb,1.)*c.a*exp(-r*r*2.6)*(1.-smoothstep(.75,1.,r));}';
    /* light behind the dust: the sun over a planet, the ring of the hole, the flash, a soft red breath */
    var BG = UM + 'uniform vec2 V;void main(){vec2 p=(gl_FragCoord.xy/V*2.-1.)*vec2(A,1.);vec3 o=vec3(0.);float g=sm(0.,1.7,X),in_=sm(0.,.4,X);' +
      'if(M<1.5){float r0=2.6;vec2 c=vec2(0.,-.36-r0-.0);float d=length(p-c)-r0,x=p.x,y=.02+.0*g;float s=exp(-x*x/(.02+.75*g*g*A));o+=vec3(1.,.86,.76)*exp(-abs(d)*210.)*s*1.1+vec3(1.,.1,.12)*exp(-abs(d)*26.)*s*.75;' +
      'if(d>0.){vec2 v=p-vec2(0.,-.375+.03*g);float l=length(v),an=atan(v.y,v.x),ra=.6+.4*sin(an*17.+T*.35)*sin(an*7.-T*.22);o+=vec3(1.,.93,.86)*exp(-l*(17.-6.*g))*1.5*g+vec3(1.,.28,.16)*exp(-l*4.2)*.62*g+vec3(.95,.05,.1)*exp(-l*1.7)*.27*g*ra+vec3(1.,.5,.3)*exp(-l*2.6)*.16*g*ra;}else o+=vec3(.5,.02,.05)*exp(d*7.)*.22*s;o*=1.+E*2.;}' +
      'else if(M<2.5){vec2 v=p;float c=cos(.32),k=sin(.32);v=mat2(c,k,-k,c)*v;v.y/=.42;float l=length(v)/min(1.,A*1.5);o=(vec3(1.,.8,.66)*exp(-l*9.)*.75+vec3(.9,.06,.1)*exp(-l*2.6)*.34)*in_*(1.-.72*G);}' +
      'else if(M<3.5){float l=length(p)/min(1.,A*1.5);o=(vec3(1.,.72,.5)*exp(-abs(l-.335)*70.)*.75+vec3(1.,.12,.1)*exp(-abs(l-.36)*9.)*.3*step(.3,l))*in_*(1.-sm(.1,.7,G));}' +
      'else if(M<4.5){o=vec3(.9,.03,.08)*exp(-p.y*p.y*9.)*(.05+.13*G)*in_;}' +
      'else if(M<5.5){float l=length(p);o=(vec3(1.,.85,.75)*exp(-l*16.)*.5+vec3(.9,.05,.1)*exp(-l*2.4)*.24)*in_*(1.-.5*G);}' +
      'else{float k=X-.62,l=length(p),m=L*.125,dy=max(0.,abs(p.y)-m*sm(0.,.42,X));o=(vec3(1.,.55,.45)*exp(-length(vec2(p.x,dy))*46.)+vec3(1.,.04,.1)*exp(-length(vec2(p.x,dy))*9.)*.5)*(1.-sm(0.,.12,k))*in_;if(k>0.){float r=1.02*(1.-exp(-k*3.4));o+=vec3(1.,.9,.82)*exp(-k*9.)*exp(-l*1.8)*1.1+vec3(1.,.2,.14)*exp(-abs(l-r)*24.)*.6*exp(-k*2.2)+vec3(.9,.04,.09)*exp(-l*2.2)*.22;}}' +
      'o+=vec3(.75,.02,.06)*exp(-p.y*p.y*14.-p.x*p.x*1.4)*.13*G;o*=1.-sm(.4,1.,E);o+=(h(dot(gl_FragCoord.xy,vec2(.071,.113)))-.5)/255.;gl_FragColor=vec4(max(o,0.),1.);}';
    function harflar(n) {   // the letters of the logo as points: x y in the width of the logo, red stem
      var c = new OffscreenCanvas(1440, 372), x = c.getContext('2d', { willReadFrequently: true }), I = [], Q = [], i, j; x.scale(3, 3); x.translate(0, 2); x.fillStyle = '#fff'; x.fill(new Path2D('M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z')); x.fill(new Path2D('M50 60H76L104 120H76Z')); x.strokeStyle = '#fff'; x.lineWidth = 15;
      ['M133.5 78a34.5 34.5 0 1 0 69 0a34.5 34.5 0 1 0 -69 0', 'M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120', 'M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120', 'M403.5 78a34.5 34.5 0 1 0 69 0a34.5 34.5 0 1 0 -69 0', 'M472.5 36V120'].forEach(function (p) { x.stroke(new Path2D(p)); });
      x.fillStyle = '#f00'; x.fillRect(0, 0, 12, 120); var D = x.getImageData(0, 0, 1440, 372).data, on = function (a, b) { return a >= 0 && a < 1440 && D[(b * 1440 + a) * 4 + 3] > 128; };
      for (j = 2; j < 370; j++) for (i = 0; i < 1440; i++) if (on(i, j)) { var r = D[(j * 1440 + i) * 4 + 1] < 90 ? 1 : 0; I.push(i, j, r); if (!on(i - 3, j) || !on(i + 3, j) || !on(i, j - 3) || !on(i, j + 3)) Q.push(i, j, r); }
      var a = new Float32Array(n * 4); for (i = 0; i < n; i++) { var L = Math.random() < .3 ? Q : I, k = Math.floor(Math.random() * L.length / 3) * 3; a[i * 4] = (L[k] + Math.random()) / 1440 - .5; a[i * 4 + 1] = (186 - L[k + 1] - Math.random()) / 1440; a[i * 4 + 2] = L[k + 2]; } return a; }
    function olch(w, h, r) { W = w; H = h; d = r; gl.canvas.width = Math.round(w * r); gl.canvas.height = Math.round(h * r); }
    function chiz(p, u, X, G) { gl.useProgram(p); gl.uniform1f(u.T, X + 7); gl.uniform1f(u.X, X); gl.uniform1f(u.G, G); gl.uniform1f(u.E, ex); gl.uniform1f(u.A, W / H); gl.uniform1f(u.M, S.n); gl.uniform1f(u.L, Math.min(1.3, 1.5 * W / H)); }
    function kadr(now) {
      if (stop) return; if (!t0) t0 = now; var X = (now - t0) / 1000 * S.tez, g = S.n === 6 ? 1.12 : .72, G = Math.max(0, Math.min(1, (X - g) / 1.15)); if (S.chiq) { if (!S.ct) S.ct = now; ex = Math.min(1, (now - S.ct) / 760); }
      gl.viewport(0, 0, gl.canvas.width, gl.canvas.height); gl.disable(gl.BLEND); chiz(F, UF, X, G); gl.uniform2f(UF.V, gl.canvas.width, gl.canvas.height); gl.bindBuffer(gl.ARRAY_BUFFER, bB); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.disableVertexAttribArray(1); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); chiz(P, U, X, G); gl.bindBuffer(gl.ARRAY_BUFFER, bA); gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 16); gl.drawArrays(gl.POINTS, 0, N);
      if (ex >= 1) { stop = true; var l = gl.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); return; } requestAnimationFrame(kadr); }
    onmessage = function (m) { m = m.data; if (m.cv) try {
      S = m; gl = m.cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }); olch(m.w, m.h, m.d); N = m.mob ? 15000 : 34000; var a = harflar(N), b = new Float32Array(N * 8), i, k; for (i = 0; i < N; i++) for (k = 0; k < 4; k++) { b[i * 8 + k] = a[i * 4 + k]; b[i * 8 + 4 + k] = Math.random(); }
      P = gl.createProgram && dastur(VS.replace('float(PX)', (m.d * (m.mob ? 1.45 : 1.75) * Math.max(.8, Math.min(1.35, m.h / 900))).toFixed(3)).replace('attribute vec4 a,s', 'attribute vec4 a;attribute vec4 s'), FS); F = dastur('attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}', BG);
      var L = gl.getAttribLocation(P, 's'); if (L !== 1) { gl.bindAttribLocation(P, 1, 's'); gl.linkProgram(P); } ['T', 'G', 'E', 'A', 'M', 'X', 'L'].forEach(function (u) { U[u] = gl.getUniformLocation(P, u); UF[u] = gl.getUniformLocation(F, u); }); UF.V = gl.getUniformLocation(F, 'V');
      bA = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bA); gl.bufferData(gl.ARRAY_BUFFER, b, gl.STATIC_DRAW); bB = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bB); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); requestAnimationFrame(kadr); postMessage('bor'); } catch (e) { postMessage('yoq ' + e.message); }
      else if (m.w) { if (gl) olch(m.w, m.h, m.d); } else if (m.chiq) S.chiq = 1; };
  }
  function yoq(e) { if (e) console.warn('loader:', e); w = null; el.classList.add('oddiy'); }   // the plain logo
  function done() { if (tugadi) return; tugadi = true; setTimeout(function () { B.open = true; if (w) w.postMessage({ chiq: 1 }); setTimeout(function () { el.classList.add('done'); }, w ? 260 : 0); setTimeout(function () { if (w) w.terminate(); el.style.display = 'none'; }, 1300); }, Math.max(0, ENG - (performance.now() - t0))); }
  if (RM || !window.OffscreenCanvas || !window.Worker || !HTMLCanvasElement.prototype.transferControlToOffscreen) yoq();
  else try {
    var c = document.createElement('canvas'), D = function () { return Math.min(devicePixelRatio || 1, innerWidth < 901 ? 2 : 1.5); }; el.insertBefore(c, el.firstChild);
    w = new Worker(URL.createObjectURL(new Blob(['(' + ish + ')()'], { type: 'text/javascript' }))); w.onmessage = function (m) { if (m.data !== 'bor') yoq(m.data); }; w.onerror = function (e) { yoq(e.message); };
    var o = c.transferControlToOffscreen(); w.postMessage({ cv: o, n: n, tez: TEZ, w: innerWidth, h: innerHeight, d: D(), mob: innerWidth < 901 }, [o]); addEventListener('resize', function () { if (w && !B.open) w.postMessage({ w: innerWidth, h: innerHeight, d: D() }); });
  } catch (e) { yoq(e.message); }
  if (q) addEventListener('load', function () {   // the bar to compare
    var b = document.createElement('nav'); b.className = 'boot-bar'; b.setAttribute('aria-label', 'Loader variantlari'); b.innerHTML = '<b>' + n + '. ' + NOM[n - 1] + '</b><div>' + NOM.map(function (t, i) { return '<a href="?loader=' + (i + 1) + '" aria-label="' + t + '"' + (i + 1 === n ? ' aria-current="true"' : '') + '>' + (i + 1) + '</a>'; }).join('') + '<a href="?loader=' + n + '" aria-label="Qayta ko\'rish">↻</a></div>'; document.body.appendChild(b); });
})();
