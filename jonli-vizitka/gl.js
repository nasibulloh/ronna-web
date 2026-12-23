/* RonnaMaterial.draw(ctx, w, h, material 0..5, variant 0..3, time): one shared WebGL canvas paints every card, so any number of cards costs one context. */
(function(){
var FS=`precision highp float;uniform vec2 R;uniform int M,V;uniform float T;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){return vec2(h1(p),h1(p+17.7));}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
// 0 silk
float hs(vec2 p){float t=T*.16;vec2 q=p+.32*vec2(n2(p*1.5+vec2(3.+t,3.)),n2(p*1.3+vec2(9.,9.-t)));
 if(V==3){float a=q.x*1.25+.16*sin(p.y*2.2+t*2.);return .115*sin(a*8.5+3.*n2(vec2(q.x*2.,p.y*.7+t))+t*2.)+.035*sin(a*19.+3.*n2(q*1.5)-t*3.);}
 if(V==2){float r=length(q-vec2(1.55,1.05));return .12*sin(r*8.5+3.5*n2(q*1.3+2.)-t*2.6)+.04*sin(r*17.+q.x*5.+5.*n2(q*1.6)-t*3.);}
 float s=V==1?-1.:1.;float a=q.x*.75+s*q.y*1.05;float w=n2(q*1.2+vec2(2.+t*.6,2.));return .105*sin(a*8.5+4.5*w+t*1.6)+.045*sin(a*17.+7.*n2(q*1.7)+q.x*3.-t*2.)+.016*sin(a*33.+9.*n2(q*2.+5.));}
vec3 silk(vec2 p){float e=.003,h=hs(p);vec3 n=normalize(vec3(h-hs(p+vec2(e,0)),h-hs(p+vec2(0,e)),e));vec3 L=normalize(vec3(-.55,.6,.6));
 float d=max(dot(n,L),0.),s=pow(max(dot(n,normalize(L+vec3(0,0,1))),0.),9.),s2=pow(max(dot(n,normalize(vec3(.6,-.3,.8))),0.),14.),ao=smoothstep(-.17,.13,h);
 if(V==1)return pow(vec3(.030,.030,.034)*(.3+d)+vec3(.62,.62,.66)*s*.42*mix(.3,1.,ao)+vec3(1.)*pow(s,4.)*.25+vec3(1.,.0,.05)*s2*.85*mix(.35,1.,ao),vec3(.8));
 if(V==2){vec3 c=mix(vec3(.60,.585,.58),vec3(.955,.95,.945),smoothstep(.0,.85,d)*mix(.72,1.,ao));return min(c+.16*pow(s,2.)+vec3(.0,-.05,-.045)*s2,1.);}
 vec3 c=vec3(.40,0.,.018)*(.12+.95*d)*mix(.35,1.,ao);if(V==3)c*=1.35;c+=vec3(1.,.05,.075)*s*.62*mix(.4,1.,ao)+vec3(1.,.42,.40)*pow(s,3.)*.34+vec3(.75,0.,.04)*s2*.22;return pow(c,vec3(.8));}
// 1 ribbed glass with a light behind it
vec3 sc(vec2 p){vec2 m=vec2(1.24+.20*sin(T*.45),.54+.12*sin(T*.62+1.));if(V==3)m=vec2(1.22+.24*sin(T*.4),.5+.16*cos(T*.5));float d=length(p-m);
 vec3 b0=vec3(.012,.010,.013),b1=vec3(.09,.004,.01),a=vec3(.28,0.,.012),c=vec3(.93,.012,.045),w=vec3(1.,.62,.52);
 if(V==1){b0=vec3(.93,.925,.92);b1=vec3(.86,.80,.79);a=vec3(.50,0.,.02);c=vec3(.93,.01,.05);w=vec3(1.,.50,.44);}
 if(V==2){b0=vec3(.56,0.,.018);b1=vec3(.88,.0,.04);a=vec3(.96,.30,.30);c=vec3(1.,.74,.70);w=vec3(1.);}
 float l=smoothstep(.75,0.,length(p-m-vec2(-.18,.24)));vec3 s=mix(mix(a,c,smoothstep(0.,.6,l)),w,smoothstep(.62,1.,l));return mix(mix(b0,b1,smoothstep(1.1,.3,d)),s,smoothstep(.47,.33,d));}
vec3 glass(vec2 p){vec3 c=vec3(0);vec2 q=p,o;float g,k;if(V==3){vec2 u=fract(p/.111)-.5;o=u*.26;g=exp(-dot(u+vec2(.2,-.2),u+vec2(.2,-.2))/.012);k=1.-.6*smoothstep(.40,.5,max(abs(u.x),abs(u.y)));}
 else{float w=V==1?.090:.062;mat2 r=rot(V==2?.55:0.);q=r*p;float u=fract(q.x/w)-.5;o=vec2(u*(V==1?.42:.30),0)*r;g=exp(-pow((u+.30)/.07,2.));k=(V==1||V==2)?1.-.16*smoothstep(.40,.5,abs(u)):1.-.55*smoothstep(.44,.5,abs(u));k*=.86+.20*cos(u*3.1);}
 for(int i=0;i<7;i++){float j=(float(i)-3.)/3.;c+=sc(p+o+vec2(j*.022,j*.012));}c/=7.;c*=k;c+=g*(.018+.10*dot(c,vec3(.4)));return (V==1||V==2)?c:pow(c,vec3(.8));}
// 2 cut paper
float ff(vec2 p){float t=T*.10;vec2 q=p+.16*vec2(n2(p*2.1+t),n2(p*2.1+8.-t));if(V==1)return .30+q.y*.86+.13*sin(q.x*3.6+t*3.)+.32*(n2(q*1.7+vec2(4.+t*1.5,0.))-.5)-.16*q.x;
 if(V==2)return length(q-vec2(1.42,.58))*1.42+.10*(n2(q*2.+t)-.5);if(V==3){float a=(q.x-1.36)*.86+(q.y-.5)*.55+.22*(n2(q*1.8+t)-.5);return abs(a)*1.55+.12;}
 return length((q-vec2(2.13,.56))*vec2(.80,.95))+.30*(n2(q*2.3+4.+t)-.5);}
vec3 paper(vec2 p){float f=ff(p),fa=ff(p+vec2(-.008,.013)),fb=ff(p+vec2(-.022,.034)),k=8.,sh=1.,px=.004;vec3 c=vec3(0);float e=0.;
 for(int i=0;i<8;i++){float t=.92-.108*float(i);if(f>t){k=float(i);e=smoothstep(.008,0.,f-t);break;}sh*=1.-.26*smoothstep(t-.02,t+.02,fa)-.24*smoothstep(t-.05,t+.05,fb);}
 float u=k/8.;if(V==1)c=k>6.5?vec3(.93,.02,.06):mix(vec3(.17,.17,.18),vec3(.035,.035,.04),u);else if(V==2)c=k>7.5?vec3(.90,.01,.05):mix(vec3(.965,.96,.955),vec3(.86,.85,.84),u);
 else if(V==3)c=k<.5?vec3(.85,.0,.045):mix(vec3(.92,.10,.13),vec3(1.,.95,.93),pow(u,.8));else c=k<.5?vec3(.955,.95,.94):mix(vec3(.95,.055,.085),vec3(.19,0.,.012),pow(u,.85));
 c+=e*(V==2?.035:.085);return c*(.98+.04*n2(p*300.))*max(sh,.12);}
// 3 crystal
vec3 vor(vec2 p,out float ed){vec2 i=floor(p),f=fract(p),mg,mr;float m=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),r=g+h2(i+g)*.9-f;float d=dot(r,r);if(d<m){m=d;mr=r;mg=g;}}
 ed=9.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=mg+vec2(x,y),r=g+h2(i+g)*.9-f;if(dot(mr-r,mr-r)>.0001)ed=min(ed,dot(.5*(mr+r),normalize(r-mr)));}return vec3(i+mg,m);}
vec3 tri(vec2 p,out float ed){vec2 s=vec2(p.x-p.y*.57735,p.y*1.1547),i=floor(s),f=fract(s);float u=step(1.,f.x+f.y);vec3 b=u>.5?vec3(1.-f.x,1.-f.y,f.x+f.y-1.):vec3(f,1.-f.x-f.y);ed=min(b.x,min(b.y,b.z))*.8;return vec3(i*2.+u,0.);}
vec3 crystal(vec2 p){float e1,e2;vec3 a,b;vec2 k;if(V==3){a=tri(p*4.2,e1);k=h2(a.xy+3.);b=a;e2=1.;}else{float z=V==1?.8:1.;a=vor(p*vec2(2.7,3.1)*z+2.+float(V)*7.,e1);k=h2(a.xy+3.);b=vor(p*rot(.6435)*4.3*z+k*7.,e2);}
 float an=k.x*6.283;vec2 dr=vec2(cos(an),sin(an)),k2=h2(b.xy+5.);vec3 n=normalize(vec3((k-.5)*1.7+(k2-.5),1.)),L=normalize(vec3(cos(T*.55)*.75,sin(T*.55)*.6+.2,.7));
 float d=max(dot(n,L),0.),s=pow(max(dot(n,normalize(L+vec3(0,0,1))),0.),22.),g=.5+.5*sin(dot(p,dr)*7.+h1(a.xy+8.)*6.+T*.5),lit=smoothstep(1.35,.15,length((p-vec2(1.42,.66))*vec2(.8,1.)));
 if(V==1){vec3 c=vec3(.018,.018,.021)+vec3(.30,.31,.34)*d*d*(.2+.8*g)*mix(.08,1.,lit);c+=vec3(1.)*s*(.25+.75*g)*lit*.8+vec3(1.,.02,.07)*exp(-e1*60.)*.75*lit*(.2+.8*d)+vec3(.8)*exp(-e2*110.)*.10*lit;return pow(c,vec3(.8));}
 if(V==2){float w=mix(.25,1.,lit);vec3 c=mix(vec3(.955,.95,.945),mix(vec3(.62,.61,.62),vec3(1.),d*(.55+.6*g)),w);c=mix(c,vec3(.93,.02,.07),w*step(.80,k.y)*(.35+.65*g)*.9);c+=vec3(1.)*exp(-e1*60.)*.5*w;return min(c+s*.12,1.);}
 vec3 c=mix(vec3(.07,0.,.008),vec3(.80,0.,.045),d*d*(.55+.6*g))*mix(.10,1.25,lit);c+=vec3(1.,.36,.34)*s*(.35+.65*g)*lit*.85;c+=vec3(1.,.30,.30)*exp(-e1*70.)*(V==3?.22:.42)*lit*(.3+.7*k.y)+vec3(1.,.2,.22)*exp(-e2*95.)*.15*lit;return pow(c,vec3(.8));}
// 4 pleated paper
vec3 plisse(vec2 p){float r,x,amp,near;if(V==3){r=p.x;x=(p.x+.055*sin(p.y*5.+T*.8)+.02*sin(p.y*11.-T))*13.;amp=smoothstep(.70,1.15,p.x);near=smoothstep(1.0,1.75,p.x);}
 else{vec2 o=p-(V==1?vec2(1.98,1.2):V==2?vec2(1.36,-.55):vec2(1.98,-.22));if(V==1)o.y=-o.y;r=length(o);float a=atan(o.y,-o.x)+.045*sin(r*3.4-T*.9)+.02*sin(r*7.+T*.7);x=a*(V==2?22.:19.);amp=V==2?smoothstep(.30,.9,p.x+.1*p.y):smoothstep(1.78,1.20,r);near=V==2?0.:smoothstep(1.35,.5,r);}
 float u=fract(x),up=smoothstep(0.,.03,u)*(1.-smoothstep(.595,.63,u)),dn=1.-up,s=mix(.60,.985,up)-.13*up*smoothstep(0.,.6,u)+dn*.26*smoothstep(.62,1.,u)-smoothstep(.20,0.,u)*.24*up+.05*exp(-pow((u-.60)/.02,2.));float fold=.55+.5*smoothstep(.62,1.,u);
 if(V==1){vec3 c=mix(vec3(.050,.050,.055),vec3(.17,.17,.18)*s*s*1.15,amp);return mix(c,vec3(.95,.0,.06)*fold,amp*dn*(.25+.75*near));}
 if(V==2)return mix(vec3(.80,.0,.043),vec3(.93,.02,.07)*pow(s,1.7),amp);
 vec3 c=mix(vec3(.962,.958,.952),vec3(s,s*.985,s*.975),amp);return mix(c,vec3(.88,0.,.07)*fold,amp*dn*near*.96);}
// 5 punched sleeve, the inner card slides inside it
float hole(vec2 p){p*=.5555;float y=p.y,x=p.x; // now in card widths
 if(V==1){vec2 q=rot(.62)*(p-vec2(.76,.28));float i=floor(q.x/.034+.5),u=q.x-i*.034;float L=.17*exp(-i*i*.030)+.012;vec2 z=vec2(u,max(abs(q.y)-L,0.));return length(z)-.0085*(1.-abs(i)*.035);}
 if(V==2){vec2 q=p-vec2(.93,.075);float r=length(q),i=clamp(floor(r/.046+.5),2.,11.);float a=atan(q.y,-q.x);float gap=abs(fract(a*1.9099+i*.37)-.5);return max(abs(r-i*.046)-(.0032+.0009*i),(.055-gap)*r*.5);}
 float g=V==3?.040:.034;vec2 c=vec2(0,floor(y/(g*1.06)));float off=mod(c.y,2.)*g*.5;c.x=floor((x-off)/g);vec2 o=(c+.5)*vec2(g,g*1.06)+vec2(off,0);
 float rr=V==3?.0165*smoothstep(.36,.95,o.x+.10*sin(o.y*14.)):.0145*max(0.,1.-length((o-vec2(.79,.385))*vec2(1.,1.15))/.47);if(o.x>.975||o.y>.54||o.y<.018||rr<.0018)return .02;return length(p-o)-rr;}
vec3 sleeve(vec2 p){float px=.0010;float d=hole(p),dd=hole(p+vec2(-.007,.010)),d2=hole(p+vec2(.004,-.006));float s=p.x*.8-p.y*.5;float w=sin(T*.55)*.9+.75;vec3 S,I,B;
 S=V==1?vec3(.955,.95,.945):V==3?vec3(.80,.0,.043):vec3(.060,.060,.066);I=V==3?vec3(1.,.985,.97):vec3(.93,.0,.055);B=V==3?vec3(.10,.10,.11):V==1?vec3(.10,.10,.11):vec3(1.,.93,.90);
 float band=smoothstep(.10,.07,abs(s-w));vec3 c=mix(I*(.72+.45*smoothstep(.55,0.,abs(s-w-.12))),B,band*.95);c*=1.-.62*smoothstep(-.0005,.003,dd);
 S*=1.+.07*(n2(p*260.)-.5);S+=(V==1?.0:.16)*smoothstep(.0025,.0,d2)*smoothstep(0.,.0015,d);S*=1.-(V==1?.10:.0)*smoothstep(.0035,.0,dd);return mix(c,S,smoothstep(-px,px,d));}
void main(){vec2 p=gl_FragCoord.xy/R*vec2(1.8,1.);vec3 c=M==0?silk(p):M==1?glass(p):M==2?paper(p):M==3?crystal(p):M==4?plisse(p):sleeve(p);c+=(h1(gl_FragCoord.xy*.37+.1)-.5)*.010;gl_FragColor=vec4(clamp(c,0.,1.),1.);}`;
var cv,g,U={},bad=false;
function init(){cv=document.createElement('canvas');g=cv.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:true});if(!g){bad=true;return}
 var P=g.createProgram();[[g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[g.FRAGMENT_SHADER,FS]].forEach(function(t){var s=g.createShader(t[0]);g.shaderSource(s,t[1]);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS)){bad=true;console.error(g.getShaderInfoLog(s))}g.attachShader(P,s)});g.linkProgram(P);if(bad)return;g.useProgram(P);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'a');g.vertexAttribPointer(g.getAttribLocation(P,'a'),2,g.FLOAT,false,0,0);['R','M','V','T'].forEach(function(k){U[k]=g.getUniformLocation(P,k)});}
window.RonnaMaterial={draw:function(x,w,h,m,v,t){if(!cv)init();if(bad)return false;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}g.viewport(0,0,w,h);g.uniform2f(U.R,w,h);g.uniform1i(U.M,m);g.uniform1i(U.V,v);g.uniform1f(U.T,t);g.drawArrays(g.TRIANGLES,0,3);x.drawImage(cv,0,0);return true}};
})();
