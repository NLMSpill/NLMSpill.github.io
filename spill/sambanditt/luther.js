{
/* ===== Luther: engine ===== */
let LC=null,LM=null,gl=null,g2=null;
const M={id:()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),
mul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o},
T(x,y,z){const m=M.id();m[12]=x;m[13]=y;m[14]=z;return m},S(x,y,z){const m=M.id();m[0]=x;m[5]=y===undefined?x:y;m[10]=z===undefined?x:z;return m},
RY(a){const c=Math.cos(a),s=Math.sin(a),m=M.id();m[0]=c;m[2]=-s;m[8]=s;m[10]=c;return m},RX(a){const c=Math.cos(a),s=Math.sin(a),m=M.id();m[5]=c;m[6]=s;m[9]=-s;m[10]=c;return m},RZ(a){const c=Math.cos(a),s=Math.sin(a),m=M.id();m[0]=c;m[1]=s;m[4]=-s;m[5]=c;return m},
ch(...ms){return ms.reduce((a,b)=>M.mul(a,b))},
persp(f,a,n,fa){const t=1/Math.tan(f/2),m=new Float32Array(16);m[0]=t/a;m[5]=t;m[10]=(fa+n)/(n-fa);m[11]=-1;m[14]=2*fa*n/(n-fa);return m},
look(e,c,u){let z=[e[0]-c[0],e[1]-c[1],e[2]-c[2]],l=Math.hypot(...z);z=z.map(v=>v/l);let x=[u[1]*z[2]-u[2]*z[1],u[2]*z[0]-u[0]*z[2],u[0]*z[1]-u[1]*z[0]];l=Math.hypot(...x);x=x.map(v=>v/l);const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];
return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]),-(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]),-(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]),1])},
tp(m,p,w){w=w===undefined?1:w;return[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12]*w,m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13]*w,m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]*w]}};
const hex=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];
const shade=(h,k)=>{const c=hex(h).map(v=>Math.max(0,Math.min(1,v*k)));return '#'+c.map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('')};
class Geo{constructor(){this.p=[];this.n=[];this.c=[]}
tri(a,b,c,col){const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;n=n.map(x=>x/l);[a,b,c].forEach(q=>{this.p.push(q[0],q[1],q[2]);this.n.push(n[0],n[1],n[2]);this.c.push(col[0],col[1],col[2])})}
quad(a,b,c,d,col){this.tri(a,b,c,col);this.tri(a,c,d,col)}
add(o,m){for(let i=0;i<o.p.length;i+=3){const p=M.tp(m,[o.p[i],o.p[i+1],o.p[i+2]]),n=M.tp(m,[o.n[i],o.n[i+1],o.n[i+2]],0),l=Math.hypot(n[0],n[1],n[2])||1;this.p.push(p[0],p[1],p[2]);this.n.push(n[0]/l,n[1]/l,n[2]/l)}for(let i=0;i<o.c.length;i++)this.c.push(o.c[i]);return this}}
function box(w,h,d,col){const g=new Geo(),x=w/2,y=h/2,z=d/2,c=typeof col==='string'?hex(col):col,P=(a,b,e)=>[a*x,b*y,e*z];
g.quad(P(-1,-1,1),P(1,-1,1),P(1,1,1),P(-1,1,1),c);g.quad(P(1,-1,-1),P(-1,-1,-1),P(-1,1,-1),P(1,1,-1),c);g.quad(P(1,-1,1),P(1,-1,-1),P(1,1,-1),P(1,1,1),c);g.quad(P(-1,-1,-1),P(-1,-1,1),P(-1,1,1),P(-1,1,-1),c);g.quad(P(-1,1,1),P(1,1,1),P(1,1,-1),P(-1,1,-1),c);g.quad(P(-1,-1,-1),P(1,-1,-1),P(1,-1,1),P(-1,-1,1),c);return g}
function cyl(rt,rb,h,n,col){const g=new Geo(),c=typeof col==='string'?hex(col):col;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2,p=(r,a,y)=>[Math.cos(a)*r,y,Math.sin(a)*r];
g.quad(p(rb,a,-h/2),p(rt,a,h/2),p(rt,b,h/2),p(rb,b,-h/2),c);if(rt>0)g.tri([0,h/2,0],p(rt,b,h/2),p(rt,a,h/2),c);g.tri([0,-h/2,0],p(rb,a,-h/2),p(rb,b,-h/2),c)}return g}
function sph(r,la,lo,col,jit,top){const g=new Geo(),c=typeof col==='string'?hex(col):col,P=(i,j)=>{const t=i/la*Math.PI*(top?0.5:1),f=j/lo*Math.PI*2,k=jit?1+(Math.sin(i*7.1+j*3.3)*jit):1;return[Math.sin(t)*Math.cos(f)*r*k,Math.cos(t)*r*k,Math.sin(t)*Math.sin(f)*r*k]};
for(let i=0;i<la;i++)for(let j=0;j<lo;j++){const a=P(i,j),b=P(i+1,j),d=P(i,j+1),e=P(i+1,j+1);if(i>0)g.tri(a,d,b,c);if(i<la-1||top)g.tri(d,e,b,c)}return g}
function torus(R,r,n,m,col){const g=new Geo(),c=typeof col==='string'?hex(col):col,P=(i,j)=>{const u=i/n*Math.PI*2,v=j/m*Math.PI*2;return[(R+r*Math.cos(v))*Math.cos(u),r*Math.sin(v),(R+r*Math.cos(v))*Math.sin(u)]};for(let i=0;i<n;i++)for(let j=0;j<m;j++)g.quad(P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1),c);return g}
function gable(w,d,h,roof,wall){const g=new Geo(),c=hex(roof),wc=hex(wall||roof),hw=w/2,hd=d/2;g.quad([-hw,0,hd],[hw,0,hd],[hw,h,0],[-hw,h,0],c);g.quad([hw,0,-hd],[-hw,0,-hd],[-hw,h,0],[hw,h,0],c);g.tri([-hw,0,-hd],[-hw,0,hd],[-hw,h,0],wc);g.tri([hw,0,hd],[hw,0,-hd],[hw,h,0],wc);return g}
function disc(r,n,col){const g=new Geo(),c=hex(col);for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2;g.tri([0,0,0],[Math.cos(b)*r,0,Math.sin(b)*r],[Math.cos(a)*r,0,Math.sin(a)*r],c)}return g}
const VS=`attribute vec3 aP;attribute vec3 aN;attribute vec3 aC;uniform mat4 uVP;uniform mat4 uM;uniform vec3 uTint;varying vec3 vC;varying vec3 vN;varying vec3 vW;
void main(){vec4 w=uM*vec4(aP,1.0);vW=w.xyz;vN=(uM*vec4(aN,0.0)).xyz;vC=aC*uTint;gl_Position=uVP*w;}`;
const FS=`precision mediump float;varying vec3 vC;varying vec3 vN;varying vec3 vW;
uniform vec3 uCam;uniform vec3 uL;uniform vec3 uSunC;uniform vec3 uAmb;uniform vec3 uZen;uniform vec3 uHor;uniform vec3 uFogN;uniform float uFogD;uniform float uFogFar;uniform float uMode;uniform float uA;uniform float uFlash;uniform float uE;
vec3 sky(vec3 d){float y=max(d.y,0.0);vec3 c=mix(uHor,uZen,pow(y,0.5));float s=max(dot(d,uL),0.0);c+=uSunC*(pow(s,16.0)*0.3+pow(s,300.0)*0.9);return c;}
void main(){vec3 v=vW-uCam;float dist=length(v);vec3 dir=v/max(dist,0.001);
if(uMode>1.5){vec3 c=sky(dir);c=mix(c,vec3(0.82,0.86,1.0),uFlash*0.55);gl_FragColor=vec4(c,1.0);return;}
vec3 n=normalize(vN);float d=dot(n,uL);float t=smoothstep(-0.02,0.22,d);
vec3 lit=vC*(uAmb+uSunC*t*0.95);lit=mix(lit,vC,uE);lit+=uFlash*vec3(0.22,0.24,0.32)*(1.0-uE);
float f=1.0-exp(-dist*uFogD);f*=mix(1.0,0.6,clamp(vW.y/35.0,0.0,1.0));
vec3 fc=mix(uFogN,sky(normalize(vec3(dir.x,0.05,dir.z))),clamp(dist/uFogFar,0.0,1.0));
gl_FragColor=vec4(mix(lit,fc,clamp(f,0.0,1.0)),uA);}`;
let prog,U={},A={};
function initGL(){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw gl.getProgramInfoLog(prog);gl.useProgram(prog);
['uVP','uM','uTint','uCam','uL','uSunC','uAmb','uZen','uHor','uFogN','uFogD','uFogFar','uMode','uA','uFlash','uE'].forEach(k=>U[k]=gl.getUniformLocation(prog,k));['aP','aN','aC'].forEach(k=>{A[k]=gl.getAttribLocation(prog,k);gl.enableVertexAttribArray(A[k])});
gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);gl.frontFace(gl.CCW);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)}
function mesh(g){const m={n:g.p.length/3,b:{}};[['aP',g.p],['aN',g.n],['aC',g.c]].forEach(([k,a])=>{m.b[k]=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,m.b[k]);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW)});return m}
function freeMesh(m){if(m&&m.b)Object.values(m.b).forEach(b=>gl.deleteBuffer(b))}
let curMode=-1;
function draw(m,mat,o){if(!m||!m.n)return;o=o||{};gl.uniformMatrix4fv(U.uM,false,mat||M.id());gl.uniform3fv(U.uTint,o.tint||[1,1,1]);gl.uniform1f(U.uE,o.e||0);gl.uniform1f(U.uA,o.a===undefined?1:o.a);const md=o.sky?2:0;if(md!==curMode){gl.uniform1f(U.uMode,md);curMode=md}
['aP','aN','aC'].forEach(k=>{gl.bindBuffer(gl.ARRAY_BUFFER,m.b[k]);gl.vertexAttribPointer(A[k],3,gl.FLOAT,false,0,0)});gl.drawArrays(gl.TRIANGLES,0,m.n)}
const PM={};function pm(key,fn){return PM[key]||(PM[key]=mesh(fn()))}
function setPal(p,flash){gl.uniform3fv(U.uZen,hex(p.zen));gl.uniform3fv(U.uHor,hex(p.hor));gl.uniform3fv(U.uFogN,hex(p.fog));gl.uniform3fv(U.uSunC,hex(p.sun));gl.uniform3fv(U.uAmb,hex(p.amb));
const l=p.dir,n=Math.hypot(...l);gl.uniform3fv(U.uL,l.map(v=>v/n));gl.uniform1f(U.uFogD,p.fd);gl.uniform1f(U.uFogFar,p.ff);gl.uniform1f(U.uFlash,flash||0)}
const PAL={
storm:{zen:'#141a2e',hor:'#3a4466',fog:'#283352',sun:'#7c8cb8',amb:'#3a4468',dir:[0.3,0.8,0.2],fd:0.03,ff:120},
kveld:{zen:'#6a5296',hor:'#ffae74',fog:'#c98a86',sun:'#ffcf9a',amb:'#6e5c8e',dir:[-0.75,0.32,-0.45],fd:0.011,ff:240},
morgen:{zen:'#5f8fc4',hor:'#f6d3a2',fog:'#d6b6a6',sun:'#fff0d0',amb:'#7a7ea4',dir:[0.6,0.55,0.4],fd:0.009,ff:260},
roma:{zen:'#55468a',hor:'#ff9468',fog:'#e48c78',sun:'#ffc48a',amb:'#8a6a8e',dir:[0.8,0.28,-0.3],fd:0.009,ff:260},
kloster:{zen:'#2a2230',hor:'#3a2e30',fog:'#2e2420',sun:'#ffd29a',amb:'#5e4c48',dir:[0.5,0.7,0.3],fd:0.02,ff:60},
taverna:{zen:'#2a1a14',hor:'#3a2418',fog:'#2a1810',sun:'#ffb070',amb:'#6a4838',dir:[-0.6,0.5,0.4],fd:0.025,ff:50}};
const rndS=s=>()=>(s=(s*16807)%2147483647)/2147483647;

/* ===== Luther: characters ===== */
const SKIN='#e8bf9a';
function arm(base,s,ax,az,col,o){const sh=M.ch(base,M.T(s*0.25*(o.fat||1),1.66,0),M.RZ(s*az),M.RX(ax));draw(pm('arm'+col,()=>cyl(0.065,0.055,0.6,6,col)),M.ch(sh,M.T(0,-0.3,0)));const hand=M.ch(sh,M.T(0,-0.64,0));draw(pm('hand'+(o.skin||SKIN),()=>sph(0.075,4,6,o.skin||SKIN)),hand);return hand}
function person(R,o){const W=o.fat||1,mv=o.move||0,wk=o.walk||0,sw=Math.sin(wk)*0.55*mv,bob=Math.abs(Math.sin(wk))*0.05*mv;
let base=M.ch(R,M.T(0,bob+(o.lift||0),0),M.S(o.scale||1));
g_shadow(R,0.55*W*(o.scale||1));
if(o.kneel)base=M.ch(base,M.T(0,-0.5,0));if(o.sit)base=M.ch(base,M.T(0,-0.42,0));
const skin=o.skin||SKIN,top=o.top||o.robe;
if(o.robe){draw(pm('robe'+o.robe+W,()=>cyl(0.2*W,0.34*W,1.16,9,o.robe)),M.ch(base,M.T(0,0.62,0)));
if(!o.kneel&&!o.sit){[-1,1].forEach((s,i)=>draw(pm('shoe#2a2018',()=>box(0.14,0.08,0.26,'#2a2018')),M.ch(base,M.T(s*0.1,0.04,0.12+(i?sw:-sw)*0.22))))}}
else{[-1,1].forEach((s,i)=>{const a=o.sit?-1.5:o.kneel?-1.4:(i?sw:-sw);const hip=M.ch(base,M.T(s*0.11,0.88,0),M.RX(a));draw(pm('leg'+o.legs,()=>cyl(0.075,0.068,0.86,6,o.legs)),M.ch(hip,M.T(0,-0.43,0)));draw(pm('shoe#2a2018',()=>box(0.14,0.08,0.26,'#2a2018')),M.ch(hip,M.T(0,-0.86,0.07)))});
draw(pm('tun'+top+W,()=>cyl(0.21*W,0.3*W,0.58,8,top)),M.ch(base,M.T(0,1.0,0)))}
draw(pm('tor'+top+W,()=>cyl(0.19*W,0.25*W,0.64,8,top)),M.ch(base,M.T(0,1.42,0)));
if(o.belt)draw(pm('belt'+o.belt+W,()=>torus(0.235*W,0.03,10,4,o.belt)),M.ch(base,M.T(0,1.12,0)));
if(o.cape){draw(pm('cape'+o.cape+W,()=>box(0.52*W,1.45,0.06,o.cape)),M.ch(base,M.T(0,1.0,-0.24*W),M.RX(0.06)));draw(pm('capeS'+o.cape+W,()=>cyl(0.21*W,0.27*W,0.4,8,o.cape)),M.ch(base,M.T(0,1.56,0)))}
if(o.collar)draw(pm('col'+o.collar,()=>torus(0.16,0.06,10,4,o.collar)),M.ch(base,M.T(0,1.72,-0.02)));
const hy=1.9,head=M.ch(base,M.T(0,hy,0),M.RY(o.look||0),M.RX(o.nod||0));
draw(pm('head'+skin,()=>sph(0.17,6,8,skin)),head);draw(pm('nose'+skin,()=>box(0.05,0.07,0.06,skin)),M.ch(head,M.T(0,-0.01,0.17)));
[-1,1].forEach(s=>draw(pm('eye',()=>sph(0.022,3,4,'#1a1410')),M.ch(head,M.T(s*0.065,0.03,0.15))));
if(o.mouth)draw(pm('mouth',()=>sph(0.035,3,5,'#5a2a20')),M.ch(head,M.T(0,-0.08,0.155),M.S(1,o.mouth,1)));
const hc=o.hairCol||'#3a2a1e';
if(o.hair==='tonsure'){draw(pm('ton'+hc,()=>torus(0.15,0.055,12,4,hc)),M.ch(head,M.T(0,0.04,-0.01),M.RX(-0.15)))}
else if(o.hair==='cap'){draw(pm('hairs'+hc,()=>sph(0.175,4,8,hc,0,true)),M.ch(head,M.T(0,0.01,-0.02)));draw(pm('cap'+o.capCol,()=>cyl(0.2,0.17,0.08,10,o.capCol)),M.ch(head,M.T(0.02,0.15,-0.02),M.RZ(-0.18)))}
else if(o.hair==='scarf'){draw(pm('scarf'+o.capCol,()=>sph(0.19,4,8,o.capCol,0,true)),M.ch(head,M.T(0,0.0,-0.02)));draw(pm('scarfB'+o.capCol,()=>box(0.3,0.3,0.1,o.capCol)),M.ch(head,M.T(0,-0.12,-0.12)))}
else if(o.hair==='hat'){draw(pm('brim'+o.capCol,()=>cyl(0.3,0.3,0.03,12,o.capCol)),M.ch(head,M.T(0,0.12,0)));draw(pm('crown'+o.capCol,()=>cyl(0.14,0.17,0.18,10,o.capCol)),M.ch(head,M.T(0,0.22,0)))}
else if(o.hair==='hood'){draw(pm('hood'+o.capCol,()=>sph(0.21,5,8,o.capCol,0.05)),M.ch(head,M.T(0,0.03,-0.05),M.S(1,1.05,1.05)))}
else if(o.hair!=='bald'){draw(pm('hairs'+hc,()=>sph(0.175,4,8,hc,0,true)),M.ch(head,M.T(0,0.01,-0.02)))}
if(o.beard)draw(pm('beard'+o.beard,()=>sph(0.12,4,6,o.beard)),M.ch(head,M.T(0,-0.12,0.08),M.S(1,0.8,0.8)));
let L=[0.12*-sw,0.1],Rr=[0.12*sw,0.1];const t=o.t||0;
switch(o.pose){case'pray':L=[-1.15,-0.5];Rr=[-1.15,-0.5];break;case'raise':L=[-2.7,0.25];Rr=[-2.7,0.25];break;
case'wave':L=[0.05,0.1];Rr=[-2.5+Math.sin(t*6)*0.3,0.35];break;case'lute':L=[-1.0,-0.55];Rr=[-0.75+Math.sin(t*14)*0.18,-0.25];break;
case'hammer':L=[-1.4,0.2];Rr=[-2.4+(o.swing||0)*1.4,0.15];break;case'mug':L=[0.05,0.1];Rr=[-2.0,-0.5];break;case'clap':{const k=Math.abs(Math.sin(t*7))*0.3;L=[-1.3,-0.35-k];Rr=[-1.3,-0.35-k];break}
case'point':L=[0.05,0.1];Rr=[-1.6,0.1];break;case'throw':L=[0.0,0.1];Rr=[-2.6+(o.swing||0)*2.2,0.2];break;case'sing':L=[-0.9,0.5];Rr=[-0.9,0.5];break}
const hl=arm(base,-1,L[0],L[1],top,o),hr=arm(base,1,Rr[0],Rr[1],top,o);
if(o.prop==='lute'){const lb=M.ch(base,M.T(0.02,1.38,0.24),M.RZ(0.9),M.RX(0.1));draw(pm('luteB',()=>sph(0.22,5,8,'#b06a2a')),M.ch(lb,M.S(1,1.15,0.45)));draw(pm('luteN',()=>box(0.07,0.55,0.05,'#6a3a1a')),M.ch(lb,M.T(0,0.42,0)));draw(pm('luteH',()=>sph(0.05,3,5,'#2a1a0a')),M.ch(lb,M.T(0,0,0.1)))}
if(o.prop==='mug')draw(pm('mug',()=>cyl(0.07,0.065,0.16,7,'#8a6a3a')),M.ch(hr,M.T(0,0.04,0.05)));
if(o.prop==='letter')draw(pm('letter',()=>box(0.2,0.26,0.02,'#f4ead0')),M.ch(hr,M.T(0,0.1,0.06)));
if(o.prop==='hammer'){draw(pm('hamH',()=>cyl(0.025,0.025,0.4,5,'#6a4a2a')),M.ch(hr,M.RX(1.3),M.T(0,0.15,0)));draw(pm('hamM',()=>box(0.08,0.08,0.2,'#4a4a52')),M.ch(hr,M.RX(1.3),M.T(0,0.34,0)))}
if(o.prop==='ink')draw(pm('ink',()=>cyl(0.07,0.08,0.12,7,'#1c2440')),hr);
if(o.prop==='book')draw(pm('book',()=>box(0.22,0.06,0.3,'#5a2a1a')),M.ch(hl,M.T(0.05,0.03,0.08)));
return {hl,hr}}
let shadowOn=true;function g_shadow(R,r){if(!shadowOn)return;gl.enable(gl.BLEND);gl.depthMask(false);draw(pm('shadow',()=>disc(1,12,'#000000')),M.ch(R,M.T(0,0.03,0),M.S(r,1,r)),{e:1,a:0.22});gl.depthMask(true);gl.disable(gl.BLEND)}
const LUTHER={student:{top:'#2c3c5c',legs:'#5a4030',hair:'cap',capCol:'#2a2228',hairCol:'#3a2a1e',collar:'#e8e0d0'},monk:{robe:'#1d1b22',belt:'#d8cfb8',hair:'tonsure',hairCol:'#3a2a1e',collar:'#1d1b22'}};
const TETZEL={robe:'#efe9dc',cape:'#17161c',fat:1.32,hair:'tonsure',hairCol:'#9a9490',prop:'letter'};
function devil(R,t,hurt){const b=M.ch(R,M.T(0,Math.sin(t*2.2)*0.15,0));const red=hurt>0?'#ff8a6a':'#b8221c';
draw(pm('dvB'+red,()=>sph(0.42,6,8,red,0.06)),M.ch(b,M.S(1,1.25,0.9)));draw(pm('dvH'+red,()=>sph(0.3,6,8,red)),M.ch(b,M.T(0,0.72,0.05)));
[-1,1].forEach(s=>{draw(pm('horn',()=>cyl(0,0.07,0.32,6,'#2a1a16')),M.ch(b,M.T(s*0.17,1.02,0),M.RZ(-s*0.45)));draw(pm('dvEye',()=>sph(0.06,4,5,'#ffe040')),M.ch(b,M.T(s*0.11,0.78,0.28)),{e:1});
const fl=Math.sin(t*9)*0.35;const wing=M.ch(b,M.T(s*0.3,0.35,-0.2),M.RY(-s*0.4),M.RZ(s*(0.3+fl)));draw(pm('dvW',()=>{const g=new Geo(),c=hex('#5a1010');g.tri([0,0,0],[1.3,0.6,0],[1.1,-0.5,0],c);g.tri([0,0,0],[1.1,-0.5,0],[1.3,0.6,0],c);g.tri([0,0,0],[0.9,-0.9,0],[1.1,-0.5,0],c);g.tri([0,0,0],[1.1,-0.5,0],[0.9,-0.9,0],c);return g}),M.ch(wing,M.S(s,1,1)));
draw(pm('dvArm'+red,()=>cyl(0.06,0.05,0.55,5,red)),M.ch(b,M.T(s*0.42,0.25,0.05),M.RZ(s*(0.7+Math.sin(t*3+s)*0.3)),M.T(0,-0.27,0)))});
draw(pm('dvMouth',()=>box(0.2,0.04,0.04,'#1a0a08')),M.ch(b,M.T(0,0.6,0.3)));
for(let i=0;i<6;i++)draw(pm('dvT'+red,()=>cyl(0.04,0.05,0.25,5,red)),M.ch(b,M.T(Math.sin(t*3+i*0.6)*0.1*i,-0.35-i*0.12,-0.25-i*0.12),M.RX(0.8)));
draw(pm('dvTip',()=>cyl(0,0.1,0.18,4,'#2a1a16')),M.ch(b,M.T(Math.sin(t*3+3.6)*0.6,-1.08,-0.98),M.RX(2.2)))}
function anne(R,t,a){gl.enable(gl.BLEND);gl.depthMask(false);const b=M.ch(R,M.T(0,0.4+Math.sin(t*1.5)*0.1,0));
draw(pm('anR',()=>cyl(0.22,0.5,1.7,10,'#7aa8e8')),M.ch(b,M.T(0,0.85,0)),{e:0.7,a:a*0.9});draw(pm('anV',()=>sph(0.28,5,8,'#f4f0ff')),M.ch(b,M.T(0,1.85,-0.02),M.S(1,1.2,1)),{e:0.8,a:a});draw(pm('head'+SKIN,()=>sph(0.17,6,8,SKIN)),M.ch(b,M.T(0,1.85,0.05)),{e:0.5,a:a});
draw(pm('halo',()=>torus(0.3,0.045,16,5,'#ffd85a')),M.ch(b,M.T(0,2.2,-0.05),M.RX(0.3)),{e:1,a:a});draw(pm('glow',()=>sph(1,6,10,'#fff2b0')),M.ch(b,M.T(0,1.2,0),M.S(1.6,2.2,1.6)),{e:1,a:a*0.25});gl.depthMask(true);gl.disable(gl.BLEND)}

/* ===== Luther: scenes ===== */
function conifer(g,x,y,z,h,cols,r){const c=cols[Math.floor(r()*cols.length)];g.add(cyl(0.22,0.32,h*0.25,5,'#3a2a22'),M.T(x,y+h*0.12,z));for(let t=0;t<3;t++){const w=(h*0.17)*(1-t*0.22);g.add(cyl(0,w,h*0.42,7,t%2?shade(c,0.88):c),M.ch(M.T(x,y+h*(0.32+t*0.2),z),M.RY(r()*3)))}}
function leafy(g,x,y,z,h,cols,r){const c=cols[Math.floor(r()*cols.length)];g.add(cyl(0.16,0.26,h*0.5,5,'#4a3426'),M.T(x,y+h*0.25,z));g.add(sph(h*0.33,4,6,c,0.15),M.ch(M.T(x,y+h*0.68,z),M.S(1,0.85,1)));g.add(sph(h*0.22,3,5,shade(c,1.1),0.15),M.T(x+h*0.15,y+h*0.85,z-h*0.08))}
function pine(g,x,z,h){g.add(cyl(0.2,0.3,h,5,'#6a4a36'),M.ch(M.T(x,h/2,z),M.RZ(0.08)));g.add(sph(h*0.42,3,8,'#3e5a36',0.1),M.ch(M.T(x+0.6,h+0.3,z),M.S(1,0.35,1)))}
function cypress(g,x,z,h){g.add(cyl(0.12,0.16,1.2,5,'#4a3426'),M.T(x,0.6,z));g.add(cyl(0,h*0.14,h,7,'#2e4a34'),M.T(x,1.0+h/2,z))}
function house(g,win,x,z,w,d,h,wall,roof,beam,rot,r){const R=M.ch(M.T(x,0,z),M.RY(rot||0)),A=(o,m)=>g.add(o,M.ch(R,m));
A(box(w,h,d,wall),M.T(0,h/2,0));const b=beam;[[0,h*0.5],[0,h-0.08],[0,0.1]].forEach(([_,y])=>{A(box(w+0.04,0.16,0.08,b),M.T(0,y,d/2+0.02));A(box(w+0.04,0.16,0.08,b),M.T(0,y,-d/2-0.02));A(box(0.08,0.16,d+0.04,b),M.T(w/2+0.02,y,0));A(box(0.08,0.16,d+0.04,b),M.T(-w/2-0.02,y,0))});
const nv=Math.max(2,Math.round(w/1.6));for(let i=0;i<=nv;i++){const xx=-w/2+i*w/nv;A(box(0.14,h,0.08,b),M.T(xx,h/2,d/2+0.03));A(box(0.14,h,0.08,b),M.T(xx,h/2,-d/2-0.03))}
for(let i=0;i<nv;i++){const xx=-w/2+(i+0.5)*w/nv;if(i%2===0){A(box(0.12,h*0.48,0.06,b),M.ch(M.T(xx,h*0.25,d/2+0.03),M.RZ(0.6)))}
[[d/2+0.05,1],[-d/2-0.05,-1]].forEach(([zz])=>{if(r()<0.75)win.add(box(0.7,0.8,0.05,r()<0.5?'#ffcf7a':'#ffb45e'),M.ch(R,M.T(xx,h*0.75,zz)))})}
A(gable(w+0.7,d+0.9,Math.max(2.2,d*0.55),roof,wall),M.T(0,h,0));if(r()<0.6)A(box(0.6,1.6,0.6,'#7a5a4a'),M.T(w*0.25,h+d*0.4,0));
if(r()<0.7)A(box(1.0,1.9,0.08,'#5a3a26'),M.T(-w*0.2,0.95,d/2+0.06))}
function groundGrid(g,SZ,N,colFn,hFn){for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x0=-SZ/2+i*SZ/N,z0=-SZ/2+j*SZ/N,x1=x0+SZ/N,z1=z0+SZ/N,P=(x,z)=>[x,hFn(x,z),z];g.quad(P(x0,z1),P(x1,z1),P(x1,z0),P(x0,z0),hex(colFn((x0+x1)/2,(z0+z1)/2,i,j)))}}
function ridge(g,R0,n,cols,hMin,hMax,r){for(let k=0;k<n;k++){const a=k/n*Math.PI*2+r()*0.2,rr=R0+r()*40;g.add(cyl(0,25+r()*30,hMin+r()*(hMax-hMin),6,cols[k%cols.length]),M.T(Math.cos(a)*rr,0,Math.sin(a)*rr))}}
const pathX=z=>7*Math.sin(z/28)+3*Math.sin(z/11);
/* ---- forest in the storm ---- */
function buildForest(){const g=new Geo(),r=rndS(11),S={name:'forest',pal:'storm',rain:1,cols:[],circ:[],inter:[],npcs:[]};
groundGrid(g,460,70,(x,z,i,j)=>{const v=Math.sin(i*1.3+j*0.7)*0.5+0.5;return v>0.5?'#23402f':'#1f3a2c'},(x,z)=>{const d=Math.abs(x-pathX(z));return d>12?Math.min(6,(d-12)*0.15):0});
for(let z=24;z>-300;z-=2){const a=pathX(z),b=pathX(z-2);const c=hex(Math.sin(z*0.7)>0.6?'#2c3440':'#3e3530');g.quad([a-1.7,0.03,z],[a+1.7,0.03,z],[b+1.7,0.03,z-2],[b-1.7,0.03,z-2],c)}
for(let z=26;z>-300;z-=2.5){for(const s of[-1,1]){for(let k=0;k<3;k++){const off=5+k*3.6+r()*3,x=pathX(z)+s*off;if(z<-276&&Math.abs(x)<9)continue;const h=7+r()*9;conifer(g,x,Math.max(0,(off-12)*0.15),z+r()*1.5,h,['#1e3b3a','#244640','#1a3236','#2a4a3a'],r);if(off<9)S.circ.push({x,z,r:0.6})}}}
for(let k=0;k<40;k++){const z=20-r()*300,s=r()<0.5?-1:1,x=pathX(z)+s*(2.6+r()*3);g.add(sph(0.25+r()*0.35,3,5,'#4a5060',0.25),M.ch(M.T(x,0.05,z),M.S(1.3,0.7,1)))}
ridge(g,200,26,['#1a2440','#20294a','#18203a'],40,90,r);
const sx=pathX(-128)+3.4,sz=-128;g.add(box(0.5,1.7,0.5,'#7a7a80'),M.T(sx,0.85,sz));g.add(box(1.0,0.9,0.7,'#8a8a92'),M.T(sx,2.1,sz));g.add(gable(1.3,1.0,0.6,'#4a3a3a','#8a8a92'),M.ch(M.T(sx,2.55,sz),M.RY(Math.PI/2)));g.add(cyl(0.12,0.2,0.6,6,'#3a5a9a'),M.T(sx-0.36,2.1,sz));g.add(sph(0.1,3,5,SKIN),M.T(sx-0.36,2.5,sz));
S.shrine={x:sx,z:sz};S.circ.push({x:sx,z:sz,r:0.7});
const gz=-292,gx=pathX(gz);for(const s of[-1,1]){g.add(box(36,8,2.4,'#7a7068'),M.T(gx+s*21,4,gz));g.add(cyl(3,3.2,12,10,'#847a70'),M.T(gx+s*4.5,6,gz));g.add(cyl(0,3.8,4,10,'#5a3a3a'),M.T(gx+s*4.5,14,gz));for(let k=0;k<12;k++)g.add(box(1,1,2.4,'#7a7068'),M.T(gx+s*(6+k*2.8),8.5,gz))}
g.add(box(6.4,2,2.4,'#847a70'),M.T(gx,7.5,gz));const win=new Geo();win.add(box(0.8,1.0,0.1,'#ffcf7a'),M.T(gx-4.5,8,gz+3.05));win.add(box(0.8,1.0,0.1,'#ffcf7a'),M.T(gx+4.5,8,gz+3.05));
S.stat=mesh(g);S.win=mesh(win);S.spawn={x:pathX(16),z:16,a:Math.PI};S.gateZ=gz+8;
S.bound=(p)=>{const cx=pathX(p.z);p.x=Math.max(cx-4,Math.min(cx+4,p.x));p.z=Math.min(20,p.z)};return S}
/* ---- the town ---- */
const RW=62;
function buildTown(){const g=new Geo(),win=new Geo(),r=rndS(5),S={name:'town',cols:[],circ:[],inter:[],npcs:[],town:1};
groundGrid(g,360,90,(x,z,i,j)=>{const rr=Math.hypot(x,z),v=(Math.sin(i*2.1+j*1.7)+Math.sin(i*0.7-j*1.3))*0.25;if(rr<15)return v>0?'#c4a888':'#bca080';if(rr<RW)return v>0.1?'#b09478':v<-0.2?'#a68a70':'#ab8f74';if(Math.abs(x)<3&&z>0&&z<112)return '#9a7a5a';return v>0.15?'#a89a5a':v<-0.25?'#8e8a50':'#9c9456'},(x,z)=>{const rr=Math.hypot(x,z);return rr>150?Math.min(14,(rr-150)*0.3):0});
for(let k=0;k<30;k++){const a0=k/30*Math.PI*2,a1=(k+1)/30*Math.PI*2,am=(a0+a1)/2;if(Math.abs(am-Math.PI/2)<0.12)continue;const len=RW*(a1-a0)+0.6,x=Math.cos(am)*RW,z=Math.sin(am)*RW,th=Math.atan2(-Math.cos(am),-Math.sin(am));
g.add(box(len,6,1.8,'#a8988a'),M.ch(M.T(x,3,z),M.RY(th)));for(let b=-2;b<=2;b++)g.add(box(0.9,0.9,1.8,'#a8988a'),M.ch(M.T(x,6.4,z),M.RY(th),M.T(b*2.2,0,0)));
if(k%5===2){g.add(cyl(2.6,2.8,10,10,'#b0a090'),M.T(x,5,z));g.add(cyl(0,3.3,4.5,10,'#8a4a3a'),M.T(x,12.2,z));S.circ.push({x,z,r:2.9})}}
for(const s of[-1,1]){g.add(cyl(2.6,2.8,11,10,'#b0a090'),M.T(s*4.6,5.5,RW));g.add(cyl(0,3.3,5,10,'#8a4a3a'),M.T(s*4.6,13.5,RW));S.circ.push({x:s*4.6,z:RW,r:2.9})}
g.add(box(6.6,2.5,2.2,'#b0a090'),M.T(0,6.6,RW));g.add(box(5.8,0.4,2.4,'#8a6a4a'),M.T(0,5.2,RW));
const ex=(x,z)=>Math.hypot(x,z)<17||(Math.abs(x)<6&&z>0)||(x>2&&x<46&&z>-35&&z<-5)||(x<-14&&x>-50&&z>-46&&z<-14)||(x>-12&&x<2&&z>3&&z<20)||(x>4&&x<11&&z>-8&&z<2);
const WALL=['#f0e2c8','#e6b878','#e8a28a','#ddd2be','#e8c89a','#d8b0a0'],ROOF=['#a84a32','#8a3a2a','#6a4a5e','#b8603a','#7a3a3a'];
for(let gx=-6;gx<=6;gx++)for(let gz=-6;gz<=6;gz++){const x=gx*8.6+(r()-0.5)*1.2,z=gz*8.6+(r()-0.5)*1.2,rr=Math.hypot(x,z);if(rr>RW-7||ex(x,z)||r()<0.18)continue;
const rot=r()<0.5,w=5+r()*2.2,d=4.6+r()*1.8,h=4.2+r()*3.2;house(g,win,x,z,w,d,h,WALL[Math.floor(r()*WALL.length)],ROOF[Math.floor(r()*ROOF.length)],'#4a3024',rot?Math.PI/2:0,r);
const hw=(rot?d:w)/2+0.2,hd=(rot?w:d)/2+0.2;S.cols.push({x0:x-hw,z0:z-hd,x1:x+hw,z1:z+hd,h})}
// church
g.add(box(24,11,11,'#d4c4aa'),M.T(28,5.5,-20));g.add(gable(25,12,6,'#4e6070','#d4c4aa'),M.T(28,11,-20));
for(let i=0;i<5;i++){win.add(box(1.2,3.6,0.1,'#ffc87a'),M.T(19+i*4.4,5.5,-14.45));win.add(box(1.2,3.6,0.1,'#ffc87a'),M.T(19+i*4.4,5.5,-25.55))}
g.add(cyl(3.2,3.4,22,12,'#cbbba2'),M.T(19,11,-27));g.add(cyl(0,3.8,9,12,'#3e6060'),M.T(19,26.5,-27));g.add(box(0.2,1.4,0.2,'#d8b860'),M.T(19,31.6,-27));
g.add(box(0.3,4.6,3.6,'#3e2a1c'),M.T(15.9,2.3,-20));g.add(box(0.4,0.5,4.4,'#c0b098'),M.T(15.8,4.8,-20));g.add(gable(1.2,4.6,1.4,'#c0b098','#c0b098'),M.ch(M.T(15.8,5.0,-20),M.RY(Math.PI/2)));g.add(box(2.4,0.3,5,'#b0a088'),M.T(14.8,0.15,-20));
S.cols.push({x0:16,z0:-25.6,x1:40,z1:-14.4,h:11});S.circ.push({x:19,z:-27,r:3.5});
// monastery
g.add(box(28,9,10,'#cdbfa6'),M.T(-32,4.5,-35));g.add(gable(29,11,5,'#5e5468','#cdbfa6'),M.T(-32,9,-35));g.add(box(9,8,8,'#c4b69c'),M.T(-42,4,-26));g.add(gable(10,9,4,'#5e5468','#c4b69c'),M.ch(M.T(-42,8,-26),M.RY(0)));
g.add(box(2,3,2,'#c4b69c'),M.T(-24,10.5,-35));g.add(cyl(0,1.6,2.4,4,'#3e3a48'),M.ch(M.T(-24,13.2,-35),M.RY(Math.PI/4)));
for(let i=0;i<6;i++){g.add(cyl(0.3,0.3,3.2,6,'#d8ccb4'),M.T(-38+i*3,1.6,-29.6))}g.add(box(17,0.6,1.2,'#bcae94'),M.T(-30.5,3.4,-29.6));
for(let i=0;i<6;i++)win.add(box(1,1.8,0.1,'#ffc87a'),M.T(-44+i*4.6,6.2,-29.95));g.add(box(2.2,3.2,0.3,'#3e2a1c'),M.T(-30,1.6,-29.85));
S.cols.push({x0:-46.2,z0:-40.2,x1:-17.8,z1:-29.8,h:9},{x0:-46.7,z0:-30.2,x1:-37.3,z1:-21.8,h:8});
// square: well + stage
g.add(cyl(1.2,1.3,0.9,10,'#9a9088'),M.T(7,0.45,-3));[-1,1].forEach(s=>g.add(box(0.15,2.2,0.15,'#5a3a26'),M.T(7+s*1.0,1.6,-3)));g.add(gable(2.6,1.8,0.7,'#8a3a2a','#8a3a2a'),M.T(7,2.6,-3));S.circ.push({x:7,z:-3,r:1.4});
g.add(box(6,1.1,4,'#7a5236'),M.T(-5,0.55,8));for(let i=0;i<4;i++)g.add(box(6,0.04,0.05,'#5a3a26'),M.T(-5,1.11,6.5+i));
g.add(box(1.2,0.7,0.8,'#5a3420'),M.T(-6.6,1.45,7.6));g.add(box(1.26,0.14,0.86,'#c8a040'),M.T(-6.6,1.82,7.6));
[-1,1].forEach(s=>{g.add(cyl(0.07,0.07,4.2,5,'#5a3a26'),M.T(-5+s*2.7,2.1+1.1,6.3));g.add(box(0.06,1.6,1.0,'#a8282a'),M.T(-5+s*2.7,4.2,6.85));g.add(box(0.07,0.5,0.12,'#e8c050'),M.T(-5+s*2.7,4.3,6.85));g.add(box(0.07,0.12,0.4,'#e8c050'),M.T(-5+s*2.7,4.4,6.85))});
S.cols.push({x0:-8.1,z0:5.9,x1:-1.9,z1:10.1,h:1.1});
// outside: road, tavern, coach, fields, trees
for(let z=64;z<112;z+=4)g.add(box(0.3,0.15,0.3,'#7a6a5a'),M.T(3.4,0.08,z+r()));
house(g,win,11,101,10,9,5.5,'#d8c09a','#6a3a2a','#4a3024',0,rndS(99));g.add(box(0.1,1.2,1.6,'#5a3a26'),M.T(5.9,3.8,98.5));g.add(box(0.12,0.9,1.2,'#e8c050'),M.T(5.85,3.8,98.5));
g.add(box(0.3,2.2,1.8,'#3e2a1c'),M.T(5.9,1.1,101));g.add(box(2.6,0.6,0.6,'#6a4a2a'),M.T(4.5,0.4,104));S.cols.push({x0:5.8,z0:96.3,x1:16.2,z1:105.7,h:6});
g.add(box(3.6,2.2,2.2,'#6a3a2a'),M.T(-10,1.9,86));g.add(gable(3.8,2.4,0.8,'#3a2a22','#3a2a22'),M.T(-10,3.0,86));[[-11.3,85],[-11.3,87],[-8.7,85],[-8.7,87]].forEach(([x,z])=>g.add(cyl(0.6,0.6,0.15,10,'#3a2a1a'),M.ch(M.T(x,0.6,z),M.RX(Math.PI/2))));
g.add(sph(1,6,8,'#5a3a26'),M.ch(M.T(-10,1.35,90.4),M.S(0.5,0.5,1.2)));g.add(box(0.3,0.9,0.4,'#5a3a26'),M.ch(M.T(-10,2.0,91.6),M.RX(-0.5)));for(const[lx,lz]of[[-0.2,89.6],[0.2,89.6],[-0.2,91.2],[0.2,91.2]])g.add(cyl(0.08,0.07,1.1,5,'#4a2e1e'),M.T(-10+lx,0.55,lz));
S.cols.push({x0:-12,z0:84.6,x1:-8,z1:92});
for(let k=0;k<140;k++){const a=r()*Math.PI*2,rr=70+r()*85,x=Math.cos(a)*rr,z=Math.sin(a)*rr;if(Math.abs(x)<9&&z>55&&z<120)continue;if(x>2&&x<20&&z>90&&z<112)continue;if(x<-4&&x>-16&&z>80&&z<96)continue;
if(r()<0.55)leafy(g,x,0,z,5+r()*5,['#e07a3a','#f0a040','#d85a30','#c8a040','#e8c060'],r);else conifer(g,x,0,z,8+r()*8,['#2e5a4e','#3a6a52','#2a4a46'],r);if(rr<90)S.circ.push({x,z,r:0.6})}
for(let k=0;k<8;k++){const x=-60+r()*120,z=72+r()*50;if(Math.abs(x)<10)continue;g.add(cyl(1.2,1.6,1.6,8,'#d8b860'),M.T(x,0.8,z));g.add(cyl(0,1.2,0.9,8,'#c8a850'),M.T(x,2.05,z))}
ridge(g,215,24,['#7a5a8a','#8a6a8e','#6a5282'],40,95,r);
S.stat=mesh(g);S.win=mesh(win);S.spawn={x:0,z:76,a:Math.PI};
S.bound=(p,o)=>{const r1=Math.hypot(o.x,o.z),r2=Math.hypot(p.x,p.z),gate=Math.abs(p.x)<2.6&&p.z>0;if(!gate){if(r1<RW-1&&r2>RW-1.2){const k=(RW-1.2)/r2;p.x*=k;p.z*=k}else if(r1>RW+1&&r2<RW+1.3){const k=(RW+1.3)/r2;p.x*=k;p.z*=k}}p.x=Math.max(-140,Math.min(140,p.x));p.z=Math.max(-140,Math.min(140,p.z))};
return S}
/* ---- Rome ---- */
function buildRome(){const g=new Geo(),win=new Geo(),r=rndS(21),S={name:'rome',pal:'roma',cols:[],circ:[],inter:[],npcs:[]};
groundGrid(g,320,80,(x,z,i,j)=>{const v=Math.sin(i*1.9+j*2.3)*0.5;if(Math.abs(x)<34&&z>-56&&z<46)return v>0.2?'#ead6b8':'#e2ccac';return v>0?'#c8a882':'#bea078'},(x,z)=>{const rr=Math.hypot(x,z);return rr>140?Math.min(16,(rr-140)*0.3):0});
g.add(box(50,24,30,'#ecdcc0'),M.T(0,12,-72));g.add(box(52,3,3,'#f2e4ca'),M.T(0,23.5,-56.5));g.add(gable(26,4,6,'#ecdcc0','#ecdcc0'),M.ch(M.T(0,25,-56.5),M.RY(0)));
for(let i=0;i<8;i++)g.add(cyl(1.0,1.0,20,10,'#f6e8d0'),M.T(-17.5+i*5,11,-55.5));for(let i=0;i<4;i++)g.add(box(50-i*3,0.5,1.4,'#e0d0b4'),M.T(0,0.25+i*0.5,-53.4+i*1.3));
g.add(cyl(10,10,8,16,'#e8d6ba'),M.T(0,28,-78));g.add(sph(10.4,6,16,'#9ab0b8',0,true),M.ch(M.T(0,32,-78),M.S(1,1.15,1)));g.add(cyl(1.4,1.6,4,8,'#ecdcc0'),M.T(0,45.5,-78));g.add(cyl(0,1.4,2.4,8,'#9ab0b8'),M.T(0,48.7,-78));g.add(box(0.3,1.6,0.3,'#e8c050'),M.T(0,50.6,-78));
for(let i=0;i<5;i++)win.add(box(1.4,3,0.1,'#ffcf8a'),M.T(-12+i*6,18,-56.9));
S.cols.push({x0:-25.5,z0:-87.5,x1:25.5,z1:-54.5});
for(const s of[-1,1]){for(let i=0;i<9;i++)g.add(cyl(0.8,0.8,9,8,'#f0e2c8'),M.T(s*32,4.5,-48+i*5));g.add(box(3,1.4,44,'#e8d8bc'),M.T(s*32,9.6,-28));g.add(box(3.2,0.4,44,'#c8a07a'),M.T(s*32,10.5,-28));S.cols.push({x0:s*32-1.6,z0:-50,x1:s*32+1.6,z1:-6})}
g.add(cyl(0.6,1.0,16,4,'#c8a888'),M.ch(M.T(0,8,-20),M.RY(Math.PI/4)));g.add(cyl(0,0.6,1.4,4,'#c8a888'),M.ch(M.T(0,16.7,-20),M.RY(Math.PI/4)));g.add(box(3,1.6,3,'#d8c4a4'),M.T(0,0.8,-20));S.circ.push({x:0,z:-20,r:2.2});
for(const s of[-1,1]){const fx=s*14,fz=-22;g.add(cyl(3,3.3,0.8,14,'#e0ccb0'),M.T(fx,0.4,fz));win.add(cyl(2.7,2.7,0.1,14,'#8ac8e0'),M.T(fx,0.75,fz));g.add(cyl(0.4,0.5,2.6,8,'#e0ccb0'),M.T(fx,1.3,fz));g.add(cyl(1.4,0.6,0.5,10,'#e0ccb0'),M.T(fx,2.8,fz));win.add(cyl(0.2,0.4,1.2,6,'#bfe6f2'),M.T(fx,3.5,fz));S.circ.push({x:fx,z:fz,r:3.4})}
const OC=['#e8b070','#d88a5a','#e8c890','#c87a52','#f0d0a0'];for(let k=0;k<26;k++){const side=k%3,x=side===0?-45-r()*20:side===1?45+r()*20:-40+r()*80,z=side===2?55+r()*16:-40+r()*90;if(x>36&&x<70&&z>-14&&z<16)continue;
const w=7+r()*5,d=7+r()*4,h=7+r()*6,c=OC[Math.floor(r()*OC.length)];g.add(box(w,h,d,c),M.T(x,h/2,z));g.add(gable(w+0.6,d+0.6,1.4,'#b8603a',c),M.T(x,h,z));for(let f=0;f<2;f++)for(let i=0;i<3;i++){win.add(box(0.8,1.2,0.05,'#ffc880'),M.T(x-w/3+i*w/3,h*0.35+f*h*0.35,z+d/2+0.03));win.add(box(0.8,1.2,0.05,'#ffc880'),M.T(x-w/3+i*w/3,h*0.35+f*h*0.35,z-d/2-0.03))}S.cols.push({x0:x-w/2,z0:z-d/2,x1:x+w/2,z1:z+d/2})}
// Scala Santa: loggia with 28 steps rising toward +x
const SX=42;for(let i=0;i<28;i++)g.add(box(0.36,0.2*(i+1),4.2,i%2?'#d8c4a8':'#e2d0b4'),M.T(SX+0.18+i*0.35,0.1*(i+1),0));
g.add(box(10.6,0.2,4.6,'#c8a07a'),M.T(SX+4.9,9,0));for(const s of[-1,1]){for(let i=0;i<28;i+=2)g.add(box(0.7,0.9,0.25,'#e8d4b6'),M.T(SX+0.35+i*0.35,0.2*(i+1)+0.45,s*2.25));for(let i=0;i<4;i++)g.add(cyl(0.3,0.3,9,8,'#f0e2c8'),M.T(SX+0.6+i*3.3,4.5,s*2.7))}
g.add(box(8,8,9,'#ecd8b6'),M.T(SX+14,4,0));g.add(gable(8.6,9.6,2.4,'#b8603a','#ecd8b6'),M.ch(M.T(SX+14,8,0),M.RY(Math.PI/2)));g.add(box(0.2,3,2,'#5a3a26'),M.T(SX+9.95,7.1,0));
g.add(box(14,1,7,'#ecd8b6'),M.T(SX+4.5,9.6,0));g.add(gable(14.5,7.5,2,'#b8603a','#ecd8b6'),M.T(SX+4.5,10.1,0));
S.cols.push({x0:SX-0.2,z0:2.2,x1:SX+10.2,z1:2.9},{x0:SX-0.2,z0:-2.9,x1:SX+10.2,z1:-2.2},{x0:SX+9.9,z0:-4.5,x1:SX+18,z1:4.5});
for(let k=0;k<34;k++){const a=r()*Math.PI*2,rr=60+r()*70,x=Math.cos(a)*rr,z=Math.sin(a)*rr;if(r()<0.5)pine(g,x,z,7+r()*5);else cypress(g,x,z,8+r()*6)}
for(const[x,z]of[[-26,30],[26,30],[-22,40],[22,40],[38,-20],[38,20]])cypress(g,x,z,9+r()*3);
ridge(g,200,22,['#8a6a9a','#9a7aa0','#7a5a8a'],30,70,r);
g.add(box(3.6,2.2,2.2,'#6a3a2a'),M.T(-8,1.9,38));g.add(gable(3.8,2.4,0.8,'#3a2a22','#3a2a22'),M.T(-8,3.0,38));[[-9.3,37],[-9.3,39],[-6.7,37],[-6.7,39]].forEach(([x,z])=>g.add(cyl(0.6,0.6,0.15,10,'#3a2a1a'),M.ch(M.T(x,0.6,z),M.RX(Math.PI/2))));S.cols.push({x0:-10,z0:36.6,x1:-6,z1:39.4});
S.stat=mesh(g);S.win=mesh(win);S.spawn={x:0,z:36,a:Math.PI};S.SX=SX;
S.bound=(p)=>{p.x=Math.max(-70,Math.min(72,p.x));p.z=Math.max(-52,Math.min(62,p.z))};return S}
/* ---- interiors ---- */
function buildKloster(){const g=new Geo(),win=new Geo(),S={name:'kloster',pal:'kloster',interior:1,cols:[],circ:[],inter:[],npcs:[]};
for(let i=-4;i<4;i++)for(let j=-6;j<6;j++)g.quad([i*2,0,j*2+2],[i*2+2,0,j*2+2],[i*2+2,0,j*2],[i*2,0,j*2],hex((i+j)%2?'#8a7e72':'#7e7268'));
g.add(box(16,8,0.6,'#a89888'),M.T(0,4,-12.3));g.add(box(0.6,8,25,'#a49484'),M.T(-8.3,4,0));g.add(box(0.6,8,25,'#a49484'),M.T(8.3,4,0));g.add(box(16,8,0.6,'#a89888'),M.T(0,4,12.3));g.add(box(17,0.4,25,'#5a4a3e'),M.T(0,8.2,0));
for(let k=-2;k<=2;k++){g.add(box(16,0.5,0.4,'#4a3a2e'),M.T(0,7.6,k*5));win.add(box(0.1,2.6,1.2,'#9ab8e8'),M.T(-7.95,4.5,k*4.6));win.add(box(0.1,2.6,1.2,'#ffcf8a'),M.T(7.95,4.5,k*4.6))}
const TX=-4.6;g.add(box(1.6,0.9,9,'#6a4a32'),M.T(TX,0.9,1));for(const s of[-1,1])g.add(box(0.5,0.5,9,'#5a3e2a'),M.T(TX+s*1.4,0.45,1));for(let i=0;i<5;i++){g.add(cyl(0.28,0.22,0.1,8,'#c8b090'),M.T(TX+(i%2?0.4:-0.4),1.4,-2.6+i*1.6));g.add(sph(0.22,3,6,'#c08848',0.1),M.ch(M.T(TX+(i%2?-0.4:0.4),1.45,-2.2+i*1.6),M.S(1.3,0.6,0.8)))}
g.add(box(4,1.2,1.4,'#8a7a6a'),M.T(0,0.6,-10.2));g.add(box(4.2,0.1,1.6,'#e8e0d0'),M.T(0,1.25,-10.2));g.add(box(0.25,3.4,0.25,'#6a4a2a'),M.T(0,4.2,-11.8));g.add(box(1.6,0.25,0.25,'#6a4a2a'),M.T(0,5.0,-11.8));
for(const s of[-1,1]){g.add(cyl(0.07,0.08,0.5,6,'#f0e8d8'),M.T(s*1.5,1.55,-10.2));win.add(sph(0.07,3,5,'#ffd070'),M.T(s*1.5,1.88,-10.2))}
g.add(box(1.6,0.5,3.2,'#6a4a32'),M.T(6,0.35,8));g.add(box(1.4,0.2,3,'#c8b890'),M.T(6,0.7,8));
S.stat=mesh(g);S.win=mesh(win);S.spawn={x:2.6,z:6.2,a:Math.PI+0.3};S.cam={e:[5.2,4.4,10.6],c:[-0.4,1.3,0]};return S}
function buildTaverna(){const g=new Geo(),win=new Geo(),r=rndS(77),S={name:'taverna',pal:'taverna',interior:1,cols:[],circ:[],inter:[],npcs:[]};
for(let i=-5;i<5;i++)g.quad([i*1.8,0,8],[i*1.8+1.8,0,8],[i*1.8+1.8,0,-8],[i*1.8,0,-8],hex(i%2?'#6a4a32':'#5e422c'));
g.add(box(18,6,0.5,'#7a5a3e'),M.T(0,3,-8.2));g.add(box(0.5,6,16.5,'#76563a'),M.T(-9.2,3,0));g.add(box(0.5,6,16.5,'#76563a'),M.T(9.2,3,0));g.add(box(18,6,0.5,'#7a5a3e'),M.T(0,3,8.2));g.add(box(19,0.3,17,'#3e2a1c'),M.T(0,6.1,0));
for(let k=-3;k<=3;k++)g.add(box(18,0.35,0.35,'#3a2618'),M.T(0,5.7,k*2.4));
g.add(box(1.2,4,4,'#6a6060'),M.T(-8.4,2,-2));g.add(box(0.12,2,2.4,'#1a1210'),M.T(-7.75,1.0,-2));for(let i=0;i<3;i++)g.add(cyl(0.12,0.12,1.4,5,'#4a2a16'),M.ch(M.T(-7.45,0.15+i*0.05,-2+(i-1)*0.25),M.RX(Math.PI/2),M.RZ(0.2*(i-1))));S.fire={x:-7.4,y:0.3,z:-2};
g.add(box(1.4,1.2,6,'#5a3a24'),M.T(6,0.6,-5.5));g.add(box(1.6,0.12,6.2,'#7a5236'),M.T(6,1.25,-5.5));for(let i=0;i<4;i++)g.add(cyl(0.5,0.5,1.0,8,'#7a5230'),M.ch(M.T(8.4,0.5+(i>1?1.0:0),-7.4+(i%2)*1.1),M.RX(Math.PI/2)));
const T=[[-2,2],[2.5,1.5],[0,-3.5]];T.forEach(([x,z])=>{g.add(cyl(0.9,0.9,0.12,10,'#6a4a2e'),M.T(x,1.0,z));g.add(cyl(0.15,0.2,1.0,6,'#4a321e'),M.T(x,0.5,z));for(let i=0;i<3;i++)g.add(cyl(0.08,0.075,0.18,6,'#8a6a3a'),M.T(x+Math.cos(i*2.1)*0.5,1.15,z+Math.sin(i*2.1)*0.5))});
win.add(box(0.1,1.6,1.4,'#ffb060'),M.T(9.0,3,3));win.add(box(0.1,1.6,1.4,'#ffb060'),M.T(9.0,3,-1));
S.stat=mesh(g);S.win=mesh(win);S.tables=T;S.spawn={x:-5.6,z:0.6,a:Math.PI/2};S.cam={e:[5.4,4.2,6.4],c:[-2.4,1.3,-0.8]};return S}

/* ===== Luther: game ===== */
let G=null,S=null,active=false,inited=false,onEnd=null,ac=null,master=null,rainSrc=null,rainGain=null,camE=[0,3,8],camT=[0,1,0],VP=null;
const UI={},keys={};
const QUESTS=[['town','Kom deg gjennom uværet til byen'],['vow','Be til den hellige Anna'],['kloster','Gå i kloster'],['devil','Be – og bekjemp djevelen'],['money','Spar opp 25 gulden i tavernaen'],['theses','Spikre de 95 tesene på kirkedøra'],['tetzel','Sett en stopper for Tetzels show'],['rome','Reis til Roma og klatre Scala Santa']];
const CSS=`#c4,#c4m{position:absolute;inset:0;width:100%;height:100%;display:block}#c4{z-index:1;touch-action:none}#c4m{z-index:2;pointer-events:none}#c4m.lanes{pointer-events:auto}
#luUI{position:absolute;inset:0;z-index:3;pointer-events:none;font:15px/1.4 Rubik,Verdana,sans-serif;color:#fff}.lu-hide{display:none!important}
#luUI button{pointer-events:auto;font:600 15px Rubik,sans-serif;min-height:42px;padding:0 14px;border-radius:10px;border:0;cursor:pointer;color:#2b1206;background:linear-gradient(180deg,#ffd98a,#f0a640);box-shadow:0 3px 0 #9a5a1a}
#luUI button:focus-visible{outline:3px solid #fff;outline-offset:2px}
.luHud{position:absolute;left:10px;top:10px;background:rgba(28,18,30,.72);border-radius:12px;padding:8px 12px;min-width:min(230px,44%);font-size:clamp(11px,1.5vw,14px)}
.luBars{display:grid;grid-template-columns:auto 1fr;gap:3px 8px;align-items:center;margin-top:5px}.luBar{height:8px;background:rgba(0,0,0,.45);border-radius:4px;overflow:hidden}.luBar i{display:block;height:100%;width:50%;border-radius:4px}
#luFaith{background:#ffd98a}#luFood{background:#f0a060}#luEn{background:#9ad0ff}
.luQuest{position:absolute;right:10px;top:58px;background:rgba(28,18,30,.72);border-radius:12px;padding:8px 12px;font-size:clamp(11px,1.4vw,13px);max-width:44%}.luQuest div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.luQuest .ok{color:#ffd98a}
.luTopBtns{position:absolute;right:10px;top:10px;display:flex;gap:6px}#luUI .luTopBtns button{min-height:38px;font-size:14px;padding:0 12px}
.luPrompt{position:absolute;left:50%;bottom:16%;transform:translateX(-50%);background:rgba(28,18,30,.8);border-radius:10px;padding:8px 14px;font-weight:600;white-space:nowrap;font-size:clamp(12px,1.8vw,16px)}.luPrompt:empty{display:none}
.luToast{position:absolute;left:50%;top:12%;transform:translateX(-50%);background:rgba(255,240,214,.94);color:#3a2010;border-radius:10px;padding:8px 14px;font-weight:600;opacity:0;transition:opacity .3s;max-width:80%;text-align:center;font-size:clamp(12px,1.8vw,16px)}
.luDlg{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);width:min(680px,94%);background:rgba(30,20,28,.9);border-radius:14px;padding:12px 16px;pointer-events:auto;box-shadow:0 10px 30px rgba(0,0,0,.4)}
.luDlg.big{top:50%;bottom:auto;transform:translate(-50%,-50%);text-align:center}.luWho{font:400 clamp(18px,2.6vw,26px)/1.1 Shrikhand,Georgia,serif;color:#ffd98a;margin-bottom:4px}.luTxt{font-size:clamp(13px,1.9vw,16px);color:#f6ead4}.luOpts{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.luDlg.big .luOpts{justify-content:center}
.luFade{position:absolute;inset:0;background:#1a1020;opacity:0;transition:opacity .45s;pointer-events:none}
.luTouch{position:absolute;left:0;right:0;bottom:0;display:none;justify-content:space-between;padding:8px;gap:6px}.luTouch div{display:flex;gap:6px}#luUI .luTouch button{min-width:52px;min-height:52px;opacity:.85}
@media (hover:none) and (pointer:coarse){.luTouch.on{display:flex}.luPrompt{bottom:84px}}
@media (max-width:600px){.luQuest{display:none}.luQuest.open{display:block;max-width:90%}}
#luUI.mini .luQuest,#luUI.mini .luTopBtns{display:none}
@media (prefers-reduced-motion:reduce){.luToast,.luFade{transition:none}}`;
function mount(box){const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
const w=document.createElement('div');w.innerHTML=`<canvas id="c4" class="lu-hide" aria-label="3D-spill: Martin Luther"></canvas><canvas id="c4m" class="lu-hide" width="1920" height="1080"></canvas>
<div id="luUI" class="lu-hide"><div class="luHud"><div><b id="luDay">Dag 1</b> · <span id="luGold">2 gulden</span></div><div class="luBars"><span>Tro</span><div class="luBar"><i id="luFaith"></i></div><span>Mett</span><div class="luBar"><i id="luFood"></i></div><span>Energi</span><div class="luBar"><i id="luEn"></i></div></div></div>
<div class="luTopBtns"><button id="luQbtn">Oppdrag</button><button id="luMenu">Meny</button></div><div class="luQuest" id="luQuest"></div><div class="luPrompt" id="luPrompt"></div><div class="luToast" id="luToast"></div>
<div class="luDlg lu-hide" id="luDlg" role="dialog"><div class="luWho" id="luWho"></div><div class="luTxt" id="luTxt"></div><div class="luOpts" id="luOpts"></div></div><div class="luFade" id="luFade"></div><div class="luTouch" id="luTouch"></div></div>`;
while(w.firstChild)box.appendChild(w.firstChild);LC=document.getElementById('c4');LM=document.getElementById('c4m');g2=LM.getContext('2d');
['luDay','luGold','luFaith','luFood','luEn','luQuest','luPrompt','luToast','luDlg','luWho','luTxt','luOpts','luFade','luTouch','luUI','luQbtn','luMenu'].forEach(k=>UI[k]=document.getElementById(k));
UI.luQbtn.onclick=()=>UI.luQuest.classList.toggle('open');UI.luMenu.onclick=pauseMenu;
let drag=null;LC.addEventListener('pointerdown',e=>{drag=e.clientX});addEventListener('pointerup',()=>drag=null);addEventListener('pointermove',e=>{if(drag!==null&&G){G.camYaw+=(e.clientX-drag)*0.008;drag=e.clientX}});
LM.addEventListener('pointerdown',e=>{if(G&&G.mini&&G.mini.tap){const r=LM.getBoundingClientRect();G.mini.tap((e.clientX-r.left)/r.width*960,(e.clientY-r.top)/r.height*540)}});
addEventListener('keydown',e=>{if(!active)return;const k=e.key.toLowerCase();if(k.startsWith('arrow')||k===' ')e.preventDefault();if(e.repeat)return;keys[k]=true;onKey(k)});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});addEventListener('blur',()=>{for(const k in keys)keys[k]=false})}
const K=k=>!!keys[k];
/* ---- audio ---- */
function audio(){try{if(!ac){ac=new AudioContext();master=ac.createGain();master.gain.value=0.55;master.connect(ac.destination)}ac.resume()}catch(e){ac=null}}
const hz=m=>440*Math.pow(2,(m-69)/12),now=()=>ac?ac.currentTime:performance.now()/1000;
function blip(f,d,type,v){if(!ac)return;const t=ac.currentTime,o=ac.createOscillator(),gn=ac.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(40,f*0.5),t+d);gn.gain.setValueAtTime(v||0.07,t);gn.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(gn).connect(master);o.start(t);o.stop(t+d)}
let NB=null;function noiseBuf(){if(!NB){NB=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return NB}
function noise(d,f,v,type,when){if(!ac)return;const t=ac.currentTime+(when||0),s=ac.createBufferSource(),fl=ac.createBiquadFilter(),gn=ac.createGain();s.buffer=noiseBuf();fl.type=type||'lowpass';fl.frequency.value=f;gn.gain.setValueAtTime(0.0001,t);gn.gain.linearRampToValueAtTime(v,t+0.02);gn.gain.exponentialRampToValueAtTime(0.0001,t+d);s.connect(fl).connect(gn).connect(master);s.start(t);s.stop(t+d+0.05)}
function thunder(delay){noise(2.6,160,0.5,'lowpass',delay);noise(0.6,700,0.18,'lowpass',delay)}
function rain(on){if(!ac)return;if(on&&!rainSrc){rainSrc=ac.createBufferSource();rainSrc.buffer=noiseBuf();rainSrc.loop=true;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=1400;f.Q.value=0.6;rainGain=ac.createGain();rainGain.gain.value=0.09;rainSrc.connect(f).connect(rainGain).connect(master);rainSrc.start()}else if(!on&&rainSrc){rainSrc.stop();rainSrc=null}}
function pluck(m,t,dur,vol){if(!ac)return;const o=ac.createOscillator(),o2=ac.createOscillator(),f=ac.createBiquadFilter(),gn=ac.createGain();o.type='sawtooth';o2.type='triangle';o.frequency.value=hz(m);o2.frequency.value=hz(m)*2.003;f.type='lowpass';f.Q.value=2;f.frequency.setValueAtTime(3200,t);f.frequency.exponentialRampToValueAtTime(600,t+0.3);const L=Math.max(0.3,dur+0.2);gn.gain.setValueAtTime(0.0001,t);gn.gain.linearRampToValueAtTime(0.18*vol,t+0.005);gn.gain.exponentialRampToValueAtTime(0.0001,t+L);const g3=ac.createGain();g3.gain.value=0.3;o.connect(f);o2.connect(g3).connect(f);f.connect(gn).connect(master);[o,o2].forEach(x=>{x.start(t);x.stop(t+L+0.05)})}
function voice(m,t,dur,vol){if(!ac)return;const o=ac.createOscillator(),o2=ac.createOscillator(),gn=ac.createGain(),lfo=ac.createOscillator(),lg=ac.createGain(),f=ac.createBiquadFilter();o.type='sawtooth';o2.type='sine';o.frequency.value=hz(m);o2.frequency.value=hz(m);lfo.frequency.value=5.2;lg.gain.value=hz(m)*0.012;lfo.connect(lg);lg.connect(o.frequency);lg.connect(o2.frequency);f.type='lowpass';f.frequency.value=1300;f.Q.value=3;
gn.gain.setValueAtTime(0.0001,t);gn.gain.linearRampToValueAtTime(0.1*vol,t+0.06);gn.gain.setValueAtTime(0.1*vol,t+Math.max(0.08,dur-0.08));gn.gain.linearRampToValueAtTime(0.0001,t+dur);o.connect(f);o2.connect(f);f.connect(gn).connect(master);[o,o2,lfo].forEach(x=>{x.start(t);x.stop(t+dur+0.05)})}
function pad(ms,t,dur,v){if(!ac)return;const f=ac.createBiquadFilter(),gn=ac.createGain();f.type='lowpass';f.frequency.value=900;gn.gain.setValueAtTime(0.0001,t);gn.gain.linearRampToValueAtTime(0.045*v,t+0.1);gn.gain.linearRampToValueAtTime(0.0001,t+dur);f.connect(gn).connect(master);ms.forEach(m=>{const o=ac.createOscillator();o.type='triangle';o.frequency.value=hz(m);o.connect(f);o.start(t);o.stop(t+dur+0.05)})}
function chime(m){if(!ac)return;const t=ac.currentTime;[1,2.76,5.4].forEach((k,i)=>{const o=ac.createOscillator(),gn=ac.createGain();o.frequency.value=hz(m)*k;gn.gain.setValueAtTime(0.06/(i+1),t);gn.gain.exponentialRampToValueAtTime(0.0001,t+1.4/(i+1));o.connect(gn).connect(master);o.start(t);o.stop(t+1.5)})}
function coins(){blip(1800,0.08,'triangle',0.05);setTimeout(()=>blip(2300,0.1,'triangle',0.05),70)}
/* ---- UI helpers ---- */
let toastT=0;function toast(t,s){UI.luToast.textContent=t;UI.luToast.style.opacity=1;toastT=s||2.6}
function dlg(who,txt,opts,big){G.mode=G.mini?'mini':'dialog';G.dlgOpen=true;UI.luDlg.className='luDlg'+(big?' big':'');UI.luWho.textContent=who;UI.luTxt.innerHTML=txt;UI.luOpts.innerHTML='';G.dlgOpts=opts;
opts.forEach((o,i)=>{const b=document.createElement('button');b.textContent=(opts.length>1?(i+1)+'. ':'')+o[0];b.onclick=()=>{audio();pickOpt(i)};UI.luOpts.appendChild(b)});setTimeout(()=>{const b=UI.luOpts.querySelector('button');b&&b.focus({preventScroll:true})},40);touchSet('none')}
function pickOpt(i){const o=G.dlgOpts&&G.dlgOpts[i];if(!o)return;closeDlg();o[1]()}
function closeDlg(){UI.luDlg.classList.add('lu-hide');G.dlgOpen=false;G.dlgOpts=null;if(!G.mini){G.mode=S&&S.interior?'interior':'walk';touchSet(G.mode==='walk'?'walk':'none')}}
function fadeTo(fn){if(G.instant){fn();return}UI.luFade.style.opacity=1;setTimeout(()=>{fn();setTimeout(()=>UI.luFade.style.opacity=0,80)},480)}
function quest(id){if(!G.q[id]){G.q[id]=1;toast('Oppdrag fullført: '+QUESTS.find(q=>q[0]===id)[1]);chime(84);hudUpd(true)}}
function touchSet(m){const T={walk:[['◀','arrowleft'],['▲','arrowup'],['▼','arrowdown'],['▶','arrowright'],'|',['Løp','shift'],['E','e']],devil:[['◀','arrowleft'],['▶','arrowright'],'|',['Kast blekk',' ']],hammer:['|',['Slå',' ']],scala:[['Venstre kne','a'],'|',['Høyre kne','d']],none:[]}[m]||[];
let h='<div>',i=0;T.forEach(b=>{if(b==='|'){h+='</div><div>';return}h+=`<button data-k="${b[1]}">${b[0]}</button>`;i++});h+='</div>';UI.luTouch.innerHTML=h;UI.luTouch.classList.toggle('on',i>0);
UI.luTouch.querySelectorAll('button').forEach(bt=>{const k=bt.dataset.k;bt.addEventListener('pointerdown',e=>{e.preventDefault();audio();if(k==='shift'){G.runT=!G.runT;bt.textContent=G.runT?'Gå':'Løp';return}keys[k]=true;onKey(k)});['pointerup','pointerleave','pointercancel'].forEach(n=>bt.addEventListener(n,()=>{if(k!=='shift')keys[k]=false}))})}
let hudT=0;function hudUpd(force){hudT-=1;if(hudT>0&&!force)return;hudT=12;UI.luDay.textContent='Dag '+G.day;UI.luGold.textContent=G.gold+' gulden';UI.luFaith.style.width=G.faith+'%';UI.luFood.style.width=Math.max(0,G.food)+'%';UI.luEn.style.width=Math.max(0,G.energy)+'%';
UI.luQuest.innerHTML='<b>Oppdrag</b>'+QUESTS.map(q=>`<div class="${G.q[q[0]]?'ok':''}">${G.q[q[0]]?'✓':'○'} ${q[1]}</div>`).join('');if(G.gold>=25&&!G.q.money)quest('money')}
/* ---- game state ---- */
function newGame(){G={timers:[],mode:'dialog',day:1,gold:2,faith:10,food:85,energy:85,beers:0,beerT:0,q:{},monk:false,vowed:false,devilWon:false,inkStain:false,theses:false,tetzelGone:false,romeDone:false,earned:0,indulg:0,t:0,flash:0,strikes:[],nextStrike:3,down:0,anneT:0,camYaw:0,runT:false,mini:null,bubbles:[],tz:{next:3},warn:{},p:{x:0,z:0,a:Math.PI,v:0,walk:0,move:0,outfit:'student'}}}
const RAIN=(()=>{let m=null;return()=>m||(m=mesh((()=>{const g=new Geo(),r=rndS(3),c=hex('#b8c8e8');for(let i=0;i<700;i++){const x=(r()-0.5)*44,y=r()*30,z=(r()-0.5)*44;g.quad([x,y,z],[x+0.03,y,z],[x+0.03,y-1.1,z],[x,y-1.1,z],c);g.quad([x,y,z],[x,y,z+0.03],[x,y-1.1,z+0.03],[x,y-1.1,z],c)}return g})()))})();
const BOLT=(()=>{let m=null;return()=>m||(m=mesh((()=>{const g=new Geo(),r=rndS(9);let x=0,y=48,z=0;while(y>0){const nx=x+(r()-0.5)*4,ny=y-3-r()*3,nz=z+(r()-0.5)*4,mx=(x+nx)/2,my=(y+ny)/2,mz=(z+nz)/2,l=Math.hypot(nx-x,ny-y,nz-z);g.add(box(0.28,l,0.28,'#f4f6ff'),M.ch(M.T(mx,my,mz),M.RZ(Math.atan2(-(nx-x),ny-y)),M.RX(Math.atan2(nz-z,ny-y))));x=nx;y=ny;z=nz}return g})()))})();
function setScene(name,spawn){if(S){freeMesh(S.stat);freeMesh(S.win)}S=({forest:buildForest,town:buildTown,rome:buildRome,kloster:buildKloster,taverna:buildTaverna})[name]();
const sp=spawn||S.spawn;Object.assign(G.p,{x:sp.x,z:sp.z,a:sp.a,v:0});G.camYaw=0;G.scene=name;setupScene();snapCam();rain(!!S.rain);G.mode=S.interior?'interior':'walk';touchSet(S.interior?'none':'walk');UI.luPrompt.textContent=''}
function snapCam(){const p=G.p;if(S.cam){camE=S.cam.e.slice();camT=S.cam.c.slice();return}camE=[p.x-Math.sin(p.a)*6.4,2.9,p.z-Math.cos(p.a)*6.4];camT=[p.x,1.6,p.z]}
function npc(x,z,a,o,extra){return Object.assign({x,z,a,o,walk:Math.random()*6,move:0,t:Math.random()*9,mode:'idle'},extra||{})}
const FOLK=()=>{const r=Math.random,tops=['#a8503a','#3a6a5a','#c89a3a','#6a4a7a','#5a7a9a','#8a5a3a'],legs=['#3a3026','#4a3a2a','#2a2a30','#5a4a3a'],dress=['#8a3a3a','#3a5a7a','#7a6a3a','#5a6a4a','#9a6a5a'];
if(r()<0.45)return{robe:dress[Math.floor(r()*dress.length)],hair:'scarf',capCol:r()<0.5?'#f0e8d8':'#d8c8a8'};return{top:tops[Math.floor(r()*tops.length)],legs:legs[Math.floor(r()*legs.length)],hair:r()<0.4?'hat':r()<0.5?'cap':'hair',capCol:['#3a2a2a','#5a3a2a','#2a3a4a'][Math.floor(r()*3)],hairCol:['#3a2a1e','#8a6a3a','#5a4030','#c8a060'][Math.floor(r()*4)],beard:r()<0.3?'#5a4030':null}};
function setupScene(){const n=S.name;S.inter=[];S.npcs=[];
if(n==='town'){S.inter.push({x:-30,z:-27.8,r:3,label:()=>G.monk?'Gå inn i klosteret':'Bank på klosterporten',act:enterKloster},{x:14.6,z:-20,r:3,label:()=>G.theses?'Les tesene på kirkedøra':'Spikre tesene på kirkedøra',act:churchDoor},
{x:-5,z:11.4,r:3.4,label:()=>'Snakk med Johann Tetzel',show:()=>!G.tetzelGone,act:tetzelDlg},{x:4.3,z:101,r:2.8,label:()=>'Gå inn i tavernaen',act:enterTaverna},{x:-7,z:88,r:3.4,label:()=>'Reis til Roma (25 gulden)',act:coachRome},{x:7,z:-0.9,r:2.2,label:()=>'Drikk av brønnen',act:()=>{G.energy=Math.min(100,G.energy+4);toast('Kaldt og friskt brønnvann.')}});
S.npcs.push(npc(-5,8.3,0,TETZEL,{tetzel:1,lift:1.1,solid:false}));
if(!G.tetzelGone)for(let i=0;i<11;i++){const a=-0.9+i*0.18,rr=6+(i%3)*1.4;S.npcs.push(npc(-5+Math.sin(a)*rr,8+Math.cos(a)*rr,Math.PI+a,FOLK(),{mode:'crowd',solid:true}))}
const W=[[[10,6],[10,30],[-12,30],[-12,-8],[8,-10]],[[-14,-12],[-14,14],[12,14],[12,-12]],[[0,56],[0,20],[16,20],[16,-6]],[[-2.6,72],[-2.6,95],[1.5,100],[-5,90]]];W.forEach((w,i)=>{S.npcs.push(npc(w[0][0],w[0][1],0,FOLK(),{mode:'walk',path:w,pi:1}));S.npcs.push(npc(w[2][0],w[2][1],0,FOLK(),{mode:'walk',path:w.slice().reverse(),pi:1}))});
S.npcs.push(npc(-26,-26,0,{robe:'#1d1b22',belt:'#d8cfb8',hair:'tonsure',hairCol:'#6a5a4a'},{mode:'walk',path:[[-38,-27],[-20,-27],[-20,-22],[-38,-22]],pi:1}),npc(3.6,59.5,Math.PI,{top:'#6a2a2a',legs:'#2a2a30',hair:'hat',capCol:'#3a2a2a'},{solid:true}))}
if(n==='rome'){S.inter.push({x:S.SX-1.2,z:0,r:2.8,label:()=>G.romeDone?'Se opp Den hellige trapp':'Klatre Scala Santa på knærne',act:startScala},{x:-5.4,z:38,r:3.2,label:()=>'Reis hjem til Wittenberg',act:coachHome},{x:0,z:-50.5,r:5,label:()=>'Se på Peterskirken',act:()=>dlg('Peterskirken','Den nye Peterskirken var nettopp påbegynt da Luther kom til Roma i 1510–11. Byggingen ble blant annet finansiert med avlatspenger. Kuppelen sto ferdig først lenge etter Luthers tid – men i spillet får du se den likevel.',[['Fint',()=>{}]])});
const P=[[[0,20],[20,0],[0,-40],[-20,0]],[[-12,10],[12,10],[12,-14],[-12,-14]],[[24,30],[-24,30],[-24,-30],[24,-30]],[[30,4],[38,-6],[38,6]]],O=[{robe:'#5a4030',hair:'scarf',capCol:'#d8c8a8'},{robe:'#1d1b22',hair:'hat',capCol:'#1d1b22'},{robe:'#9a1a1a',hair:'cap',capCol:'#b81a1a',hairCol:'#cfcfcf'},{robe:'#6a5a40',hair:'hood',capCol:'#6a5a40'}];
P.forEach((w,i)=>{S.npcs.push(npc(w[0][0],w[0][1],0,O[i%4],{mode:'walk',path:w,pi:1}));S.npcs.push(npc(w[1][0],w[1][1],0,O[(i+1)%4],{mode:'walk',path:w,pi:2}))})}
if(n==='kloster'){S.npcs.push(npc(-6.0,-0.4,Math.PI/2,{robe:'#1d1b22',belt:'#d8cfb8',hair:'tonsure',hairCol:'#8a7a6a'},{sit:1,solid:false}),npc(-3.2,2.6,-Math.PI/2,{robe:'#1d1b22',belt:'#d8cfb8',hair:'tonsure',hairCol:'#4a3a2a'},{sit:1,solid:false}))}
if(n==='taverna'){S.tables.forEach(([x,z],i)=>{for(let k=0;k<2;k++){const a=k*Math.PI+0.5+i,px=x+Math.sin(a)*1.25,pz=z+Math.cos(a)*1.25;S.npcs.push(npc(px,pz,a+Math.PI,FOLK(),{sit:1,solid:false,patron:1}))}});S.npcs.push(npc(6,-3.4,-Math.PI/2,{top:'#f0e8d8',legs:'#3a3026',hair:'hair',hairCol:'#5a4030',beard:'#5a4030',fat:1.25},{solid:false}))}}
/* ---- update ---- */
function later(s,fn){G.timers.push({t:G.t+s,fn})}
function update(dt){G.t+=dt;for(let i=G.timers.length-1;i>=0;i--){if(G.timers[i].t<=G.t){const f=G.timers[i].fn;G.timers.splice(i,1);f()}}if(toastT>0){toastT-=dt;if(toastT<=0)UI.luToast.style.opacity=0}G.flash=Math.max(0,G.flash-dt*3.2);if(G.beerT>0)G.beerT-=dt;if(G.anneT>0)G.anneT-=dt;
if(G.mini){G.mini.update(dt)}else if(G.mode==='walk'){updWalk(dt);if(S.name==='forest')updForest(dt);else{G.food-=dt/6;G.energy-=dt/8;warnings()}checkInter()}else UI.luPrompt.textContent='';
updNPC(dt);G.bubbles.forEach(b=>b.life-=dt);G.bubbles=G.bubbles.filter(b=>b.life>0);if(S.name==='town'&&!G.tetzelGone)tetzelTalk(dt);
G.food=Math.max(0,G.food);G.energy=Math.max(0,G.energy);G.faith=Math.max(0,Math.min(100,G.faith));hudUpd()}
function warnings(){if(G.food<18&&!G.warn.f){G.warn.f=1;toast('Luther er sulten. Spis i klosteret.',3.5)}if(G.food>30)G.warn.f=0;if(G.energy<18&&!G.warn.e){G.warn.e=1;toast('Luther er trøtt. Sov i klosteret.',3.5)}if(G.energy>30)G.warn.e=0}
function updWalk(dt){const p=G.p;if(G.down>0){G.down-=dt;p.v*=0.8;p.move=0;return}
const turn=(K('arrowleft')||K('a')?1:0)-(K('arrowright')||K('d')?1:0),fwd=(K('arrowup')||K('w')?1:0)-(K('arrowdown')||K('s')?1:0);
const tired=S.name!=='forest'&&(G.energy<=0||G.food<=0),run=(K('shift')||G.runT||S.name==='forest')&&!tired&&fwd>0;
const sp=fwd>0?(run?7.4:4.2)*(tired?0.6:1):fwd<0?-2.2:0;p.v+=(sp-p.v)*Math.min(1,dt*7);p.a+=turn*dt*2.5;
const o={x:p.x,z:p.z};p.x+=Math.sin(p.a)*p.v*dt;p.z+=Math.cos(p.a)*p.v*dt;collide(p);S.bound&&S.bound(p,o);
p.walk+=Math.abs(p.v)*dt*2.1;p.move=Math.min(1,Math.abs(p.v)/4);if(run&&p.v>5&&S.name!=='forest')G.energy-=dt*0.5;if(fwd)G.camYaw*=Math.pow(0.15,dt)}
function collide(p){const R=0.45;for(const c of S.cols){if(p.x>c.x0-R&&p.x<c.x1+R&&p.z>c.z0-R&&p.z<c.z1+R){const a=p.x-(c.x0-R),b=(c.x1+R)-p.x,d=p.z-(c.z0-R),e=(c.z1+R)-p.z,m=Math.min(a,b,d,e);if(m===a)p.x=c.x0-R;else if(m===b)p.x=c.x1+R;else if(m===d)p.z=c.z0-R;else p.z=c.z1+R}}
for(const c of S.circ){const dx=p.x-c.x,dz=p.z-c.z,dd=Math.hypot(dx,dz),m=c.r+R;if(dd<m&&dd>1e-4){p.x=c.x+dx/dd*m;p.z=c.z+dz/dd*m}}
for(const c of S.npcs){if(!c.solid)continue;const dx=p.x-c.x,dz=p.z-c.z,dd=Math.hypot(dx,dz),m=0.4+R;if(dd<m&&dd>1e-4){p.x=c.x+dx/dd*m;p.z=c.z+dz/dd*m}}}
function inCol(x,z){for(const c of S.cols){if((c.h===undefined||c.h>2.6)&&x>c.x0&&x<c.x1&&z>c.z0&&z<c.z1)return true}return false}
function checkInter(){let best=null,bd=1e9;for(const it of S.inter){if(it.show&&!it.show())continue;const d=Math.hypot(it.x-G.p.x,it.z-G.p.z);if(d<it.r&&d<bd){bd=d;best=it}}G.near=best;UI.luPrompt.textContent=best?'E – '+best.label():''}
function onKey(k){if(!G)return;if(G.dlgOpen){if(k>='1'&&k<='9')pickOpt(+k-1);else if(k==='enter'||k===' ')pickOpt(0);return}
if(k==='escape'){pauseMenu();return}if(G.mini){G.mini.key&&G.mini.key(k);return}if(G.mode==='walk'&&(k==='e'||k==='enter')&&G.near){audio();G.near.act()}}
function updNPC(dt){for(const n of S.npcs){n.t+=dt;if(n.mode==='walk'&&n.path){const tg=n.path[n.pi],dx=tg[0]-n.x,dz=tg[1]-n.z,d=Math.hypot(dx,dz);if(d<0.6){n.pi=(n.pi+1)%n.path.length}else{const sp=1.3;n.x+=dx/d*sp*dt;n.z+=dz/d*sp*dt;n.a=Math.atan2(dx,dz);n.walk+=dt*2.8;n.move=0.8}
const pd=Math.hypot(G.p.x-n.x,G.p.z-n.z);if(pd<1.0&&!n.solid){}}else n.move=0}}
/* ---- forest: storm, vow, gate ---- */
function updForest(dt){const p=G.p;G.nextStrike-=dt;if(G.nextStrike<=0){const ahead=4+Math.random()*9,side=(Math.random()-0.5)*7;G.strikes.push({x:p.x+Math.sin(p.a)*ahead+Math.cos(p.a)*side,z:p.z+Math.cos(p.a)*ahead-Math.sin(p.a)*side,t:1.3,b:0});G.nextStrike=G.vowed?6+Math.random()*4:2.6+Math.random()*2.6}
G.strikes.forEach(s=>{s.t-=dt;if(s.t<=0&&!s.b){s.b=0.3;G.flash=1;const d=Math.hypot(s.x-p.x,s.z-p.z);thunder(d>6?0.4:0.05);if(d<2.1&&!s.safe){G.down=1.3;G.energy-=8;toast('Lynet slo ned rett ved Luther!');shakeT=0.6}else if(d<6&&!s.safe)toast('Det smalt like ved!',1.4)}if(s.b>0)s.b-=dt});G.strikes=G.strikes.filter(s=>s.t>0||s.b>0);
if(!G.vowed&&!G.vowStarted&&p.z<-118){G.vowStarted=true;G.strikes.push({x:p.x+1.6,z:p.z-1.2,t:0.15,b:0,safe:1});later(0.2,()=>{G.down=1.6;shakeT=0.8});
later(1.3,()=>dlg('Stotternheim, 2. juli 1505','Lynet slår ned like ved Luther, og han blir kastet i bakken. I dødsangst roper han til gruvearbeidernes helgen, den hellige Anna – og lover å bli munk.',[['Be: «Hjelp, hellige Anna! Jeg vil bli munk!»',vow]]))}
if(p.z<S.gateZ){G.mode='busy';quest('town');fadeTo(()=>{setScene('town');dlg('Byen','Luther når frem til byen i kveldingen. Uværet har stilnet. Her ligger augustinerklosteret – og på torget holder avlatspredikanten Johann Tetzel show.',[['Utforsk byen',()=>{}]]);toast('Gå til klosteret (nordvest) eller sjekk ut Tetzel på torget.',4)})}}
function vow(){G.vowed=true;G.anneT=5;G.faith=Math.min(100,G.faith+20);quest('vow');[67,71,74,79].forEach((m,i)=>setTimeout(()=>chime(m),i*220));toast('Løftet er avlagt. Følg stien til byen.',3)}
let shakeT=0;
/* ---- Tetzel ---- */
const TZ_LINES=['Kjøp avlat, kjøp avlat!','«Når pengen i kisten klinger, sjelen fra skjærsilden springer!»','Bare tre gulden for bestemors sjel!','Kom nærmere, kom nærmere!','Tilgivelse – til fast lav pris!'],TZ_ANGRY=['Hvem har hengt opp de tesene?!','Avlat … noen? Hallo?','Den munken skal få høre det!'];
function tetzelTalk(dt){G.tz.next-=dt;const T=S.npcs.find(n=>n.tetzel);if(!T)return;const d=Math.hypot(G.p.x-T.x,G.p.z-T.z);if(G.tz.next<=0&&d<24){const L=G.theses?TZ_ANGRY:TZ_LINES;G.bubbles.push({n:T,text:L[Math.floor(Math.random()*L.length)],life:4});G.tz.next=6+Math.random()*3;if(!G.theses)coins()}}
function tetzelDlg(){const o=[['Hør på Tetzel',()=>dlg('Johann Tetzel','«Når pengen i kisten klinger, sjelen fra skjærsilden springer!» Kjøp et avlatsbrev, og dine kjære slipper rett ut av skjærsilden!',[['Hmm …',tetzelDlg]])],
['Kjøp et avlatsbrev (3 gulden)',()=>{if(G.gold<3){dlg('Johann Tetzel','Ingen penger? Kom tilbake når du har noe som klinger!',[['Gå',()=>{}]]);return}G.gold-=3;G.indulg++;coins();dlg('Johann Tetzel','Takk, takk! Her er ditt avlatsbrev.<br><i>Merkelig nok føler Luther seg akkurat like syndig.</i>',[['Gå',()=>{}]])}],
['Protestér',()=>{if(!G.theses){dlg('Johann Tetzel',G.monk?'En liten munk som vil lære meg teologi? Gå og be, du!':'Hvem er du, gutt? Gå hjem og les jussen din!',[['Gå',()=>{}]]);return}
G.tetzelGone=true;quest('tetzel');dlg('Johann Tetzel','Hva?! Har DU hengt opp de tesene? Folk leser dem i hele byen! Ingen vil kjøpe avlat lenger … Jeg pakker sammen showet!',[['Ha det bra, Tetzel!',()=>{S.npcs=S.npcs.filter(n=>!n.tetzel);S.npcs.forEach(n=>{if(n.mode==='crowd'){n.mode='walk';n.path=[[n.x+10,n.z+16],[n.x-12,n.z+20],[n.x,n.z-10]];n.pi=0}})}]])}],['Gå videre',()=>{}]];
dlg('Johann Tetzel',G.theses?'Tetzel ser rasende på deg.':'Avlatspredikanten står på scenen med en kiste full av mynter.',o)}
/* ---- buildings ---- */
function enterKloster(){if(!G.monk){G.monk=true;G.p.outfit='monk';quest('kloster');fadeTo(()=>{setScene('kloster');dlg('Augustinerklosteret','Luther banker på porten og blir tatt opp som novise. Han får munkekutte og tonsur. Faren hans er rasende – han skulle jo bli jurist!',[['Videre',klosterMenu]])});return}fadeTo(()=>{setScene('kloster');klosterMenu()})}
function klosterMenu(){dlg('Augustinerklosteret','Hva vil Luther gjøre?',[['Spise',()=>{G.food=100;G.energy=Math.min(100,G.energy+5);dlg('Refektoriet','Kålsuppe, grovbrød og en slurk klosterøl. Luther er mett.',[['Videre',klosterMenu]])}],['Be',startDevil],['Sove',sleep],['Gå ut',()=>fadeTo(()=>setScene('town',{x:-30,z:-26.5,a:0}))]])}
function sleep(){fadeTo(()=>{G.day++;G.energy=100;G.food=Math.max(0,G.food-25);G.faith=Math.min(100,G.faith+2);hudUpd(true);dlg('Cellen','Dag '+G.day+'. Klokka ringer til morgenbønn klokka tre om natten. Luther er uthvilt – sånn passe.',[['Videre',klosterMenu]])})}
function enterTaverna(){fadeTo(()=>{setScene('taverna');tavMenu()})}
function tavMenu(){dlg('Tavernaen «Den gylne gås»','Det lukter øl og røyk. Folk ser forventningsfullt på luta di.',[['Drikk et krus øl (1 gulden)',()=>{if(G.gold<1){dlg('Vertshuset','Ingen penger, ingen øl!',[['Videre',tavMenu]]);return}G.gold--;G.beers++;G.beerT=30;coins();dlg('Vertshuset',G.beers>2?'Luther har kanskje fått nok nå. Rommet vugger litt.':'Godt øl! Luther føler seg plutselig mye mer musikalsk.',[['Videre',tavMenu]])}],['Spill luta',()=>startRhythm('lute')],['Syng',()=>startRhythm('voice')],['Gå ut',()=>fadeTo(()=>setScene('town',{x:2.6,z:101,a:-Math.PI/2}))]])}
function churchDoor(){if(G.theses){dlg('Kirkedøra','95 teser om avlaten henger på døra. Folk stimler sammen for å lese – og trykkeriene har allerede begynt å kopiere dem.',[['Fint',()=>{}]]);return}
if(!G.monk){dlg('Kirkedøra','Luther er bare student ennå. Først må han gå i kloster.',[['Ok',()=>{}]]);return}if(G.faith<40){dlg('Kirkedøra','Luther er ikke modig nok ennå (Tro: '+Math.round(G.faith)+' av 40). Be i klosteret – og ta et oppgjør med djevelen.',[['Ok',()=>{}]]);return}startHammer()}
function coachRome(){if(G.gold<25){dlg('Postvogna','Reisen til Roma koster 25 gulden. Luther har '+G.gold+'. Spill i tavernaen for å tjene penger!',[['Ok',()=>{}]]);return}
dlg('Postvogna','Vil Luther reise til Roma for 25 gulden?',[['Reis til Roma',()=>{G.gold-=25;coins();fadeTo(()=>{setScene('rome');dlg('Roma','Etter uker på veien – over Alpene, mest til fots – står Luther endelig i Den hellige stad. Han har hørt om Scala Santa, trappa der pilegrimer ber seg oppover på knærne.',[['Utforsk Roma',()=>{}]])})}],['Ikke nå',()=>{}]])}
function coachHome(){fadeTo(()=>{setScene('town',{x:-6,z:82,a:Math.PI});toast('Tilbake i byen.')})}
function pauseMenu(){if(!G||G.dlgOpen)return;dlg('Pause','Spillet står på pause.',[['Fortsett',()=>{}],['Avslutt spillet',finish]],true)}
/* ---- final ---- */
function score(){const n=QUESTS.filter(q=>G.q[q[0]]).length;return{n,score:n*500+G.earned*20+Math.round(G.faith)*5}}
function finalDlg(){const s=score(),title=s.n>=8?'Reformatoren':s.n>=6?'Den modige munken':s.n>=4?'Flittig novise':'Student på villspor';
dlg('Martin Luther',`${s.n} av ${QUESTS.length} oppdrag · ${G.earned} gulden tjent · Tro ${Math.round(G.faith)} · ${G.day} dager<br><b style="font-size:1.3em">${s.score.toLocaleString('nb-NO')} poeng</b><br>Tittel: <b>${title}</b>`,[['Fortsett å spille',()=>{}],['Avslutt spillet',finish]],true)}
function finish(){const s=score();stop();onEnd&&onEnd({score:s.score,quests:s.n})}

/* ===== Luther: minigames ===== */
function endMini(){UI.luUI.classList.remove('mini');G.mini=null;LM.classList.remove('lanes');G.mode=S.interior?'interior':'walk';touchSet(G.mode==='walk'?'walk':'none')}
/* ---- devil fight (prayer) ---- */
const SINS=['Tvil','Frykt','Fortvilelse','Stolthet','Synd','Anfektelse','Latskap'];
function startDevil(){G.mode='mini';UI.luUI.classList.add('mini');touchSet('devil');const m={type:'devil',lx:0,ink:[],orbs:[],splat:[],dhp:8,cool:0,t:0,next:2.2,hurt:0,flee:0,dx:0,dy:2.4,dz:-6,hit:0,swing:0,cam:{e:[0.6,3.0,8.8],c:[0.6,1.8,-4]}};G.mini=m;
toast('Luther ber … men djevelen dukker opp! ← → flytt, mellomrom kaster blekkhuset.',4);blip(90,1.2,'sawtooth',0.08);
m.key=k=>{if(k===' '&&m.cool<=0&&!m.flee&&!m.over){m.ink.push({x:m.lx,y:1.5,z:3.8});m.cool=0.45;m.swing=1;blip(500,0.12,'triangle',0.05)}};
m.update=dt=>{m.t+=dt;m.cool-=dt;m.swing=Math.max(0,m.swing-dt*4);m.hurt=Math.max(0,m.hurt-dt);m.hit=Math.max(0,m.hit-dt);
if(m.over){m.over-=dt;if(m.over<=0){m.over=0;m.done()}return}
const mv=(K('arrowright')||K('d')?1:0)-(K('arrowleft')||K('a')?1:0);m.lx=Math.max(-2.4,Math.min(3.6,m.lx+mv*dt*4.6));
if(m.flee){m.flee+=dt;m.dy+=dt*3;m.dz-=dt*2;if(m.flee>2){G.devilWon=true;G.inkStain=true;G.faith=Math.min(100,G.faith+25);quest('devil');endMini();dlg('Kapellet','Djevelen flykter! Blekkhuset traff, og på veggen er det en stor blekkflekk. Luthers tro er sterkere enn før.',[['Videre',klosterMenu]])}return}
m.dx=0.6+2.4*Math.sin(m.t*0.8)+0.7*Math.sin(m.t*2.3);m.dy=2.4+0.3*Math.sin(m.t*1.7);
m.next-=dt;if(m.next<=0){const tx=m.lx+(Math.random()-0.5)*1.2,dx=tx-m.dx,dy=1.2-m.dy,dz=4.4-m.dz,l=Math.hypot(dx,dy,dz),sp=5+(8-m.dhp)*0.35;m.orbs.push({x:m.dx,y:m.dy,z:m.dz,vx:dx/l*sp,vy:dy/l*sp,vz:dz/l*sp,w:SINS[Math.floor(Math.random()*SINS.length)]});m.next=Math.max(0.75,1.7-(8-m.dhp)*0.1)+Math.random()*0.5;blip(160,0.3,'sawtooth',0.05)}
m.orbs.forEach(o=>{o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;if(!o.gone&&Math.hypot(o.x-m.lx,o.y-1.2,o.z-4.4)<0.8){o.gone=1;G.faith-=8;m.hit=0.4;shakeT=0.4;blip(120,0.3,'square',0.08);toast(o.w+' rammer Luther!',1.4)}});m.orbs=m.orbs.filter(o=>!o.gone&&o.z<8);
m.ink.forEach(i=>{i.z-=13*dt;i.y+=(m.dy-1.5)/10*13*dt;if(!i.gone&&i.z<=m.dz+0.4){i.gone=1;if(Math.abs(i.x-m.dx)<0.95){m.dhp--;m.hurt=0.35;blip(300,0.2,'square',0.07);for(let k=0;k<10;k++)m.splat.push({x:i.x,y:m.dy,z:m.dz+0.3,vx:(Math.random()-0.5)*4,vy:Math.random()*3,vz:Math.random()*2,l:0.8});if(m.dhp<=0){m.flee=0.001;toast('Djevelen flykter!',3);noise(1.2,400,0.2)}}else{for(let k=0;k<6;k++)m.splat.push({x:i.x,y:i.y,z:-11.9,vx:(Math.random()-0.5)*2,vy:-Math.random()*2,vz:0,l:0.6})}}});m.ink=m.ink.filter(i=>!i.gone);
m.splat.forEach(s=>{s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;s.vy-=9*dt;s.l-=dt});m.splat=m.splat.filter(s=>s.l>0);
if(G.faith<=4){m.over=0.8;m.done=()=>{G.faith=12;endMini();dlg('Kapellet','Djevelen fikk overtaket denne gangen. Luther er nedfor. Sov på det, spis litt – og prøv igjen.',[['Videre',klosterMenu]])}}};
m.draw3d=()=>{if(m.dhp>0||m.flee<1.6)devil(M.ch(M.T(m.dx,m.dy,m.dz),M.RY(0)),m.t,m.hurt);
person(M.ch(M.T(m.lx,0,4.4),M.RY(Math.PI)),Object.assign({},LUTHER.monk,{kneel:1,pose:m.swing>0?'throw':'pray',swing:1-m.swing,prop:m.swing>0||m.cool<=0?'ink':null,t:m.t}));
gl.enable(gl.BLEND);gl.depthMask(false);m.orbs.forEach(o=>{draw(pm('orb',()=>sph(0.22,4,6,'#ff5a2a')),M.T(o.x,o.y,o.z),{e:1});draw(pm('orbG',()=>sph(0.5,4,6,'#ff8a3a')),M.T(o.x,o.y,o.z),{e:1,a:0.3})});gl.depthMask(true);gl.disable(gl.BLEND);
m.ink.forEach(i=>draw(pm('ink',()=>cyl(0.07,0.08,0.12,7,'#1c2440')),M.ch(M.T(i.x,i.y,i.z),M.RX(m.t*12))));m.splat.forEach(s=>draw(pm('drop',()=>sph(0.06,3,4,'#1a2050')),M.T(s.x,s.y,s.z)))};
m.draw2d=c=>{m.orbs.forEach(o=>{const p=proj([o.x,o.y+0.45,o.z]);if(!p)return;c.font='800 16px Rubik,sans-serif';c.textAlign='center';c.lineWidth=4;c.strokeStyle='#2a0a06';c.strokeText(o.w,p[0],p[1]);c.fillStyle='#ffd0a0';c.fillText(o.w,p[0],p[1])});
c.fillStyle='rgba(28,18,30,.75)';c.beginPath();c.roundRect(330,10,300,44,10);c.fill();c.font='600 14px Rubik,sans-serif';c.fillStyle='#fff';c.textAlign='left';c.fillText('Djevelen',344,37);for(let i=0;i<8;i++){c.fillStyle=i<m.dhp?'#d83a2a':'rgba(255,255,255,.2)';c.beginPath();c.arc(430+i*24,32,8,0,7);c.fill()}
if(m.hit>0){c.fillStyle=`rgba(200,40,20,${m.hit*0.35})`;c.fillRect(0,0,960,540)}}}
/* ---- tavern: lute / singing rhythm ---- */
const E8=0.21,TUNE=[[74,2],[69,1],[74,2],[76,1],[78,2],[76,1],[74,2],[71,1],[69,2],[66,1],[69,2],[71,1],[72,2],[71,1],[69,3],[74,2],[69,1],[74,2],[76,1],[78,2],[79,1],[81,2],[78,1],[76,2],[72,1],[76,2],[79,1],[74,6],
[81,2],[79,1],[78,2],[76,1],[74,2],[76,1],[78,3],[79,2],[78,1],[76,2],[74,1],[72,2],[74,1],[76,3],[81,2],[79,1],[78,2],[76,1],[74,2],[71,1],[69,2],[66,1],[67,2],[69,1],[72,2],[76,1],[74,6]];
const HX=590,LW=82,HITY=468,TRAVEL=1.6,LC4=['#e0703a','#f0d8a0','#7ab07a','#7aa8e0'];
function startRhythm(inst){G.mode='mini';UI.luUI.classList.add('mini');touchSet('none');LM.classList.add('lanes');audio();const uniq=[...new Set(TUNE.map(n=>n[0]))].sort((a,b)=>a-b),notes=[],back=[];let b=12;
TUNE.forEach(n=>{notes.push({t:b*E8,m:n[0],d:n[1]*E8,lane:Math.min(3,Math.floor(uniq.indexOf(n[0])*4/uniq.length)),st:0});b+=n[1]});
for(let bar=0;bar*6<b;bar++){const t=bar*6*E8;back.push({t,k:'pad'});back.push({t,k:'thump'});back.push({t:t+3*E8,k:'thump'})}
const m={type:'rhythm',inst,notes,back,end:b*E8+1.2,t0:now()+1.4,bi:0,score:0,combo:0,best:0,hits:{p:0,g:0,o:0,m:0},fb:[],flash:[0,0,0,0],cam:{e:[-1.2,3.0,4.6],c:[-6.2,1.3,-1.6]}};G.mini=m;
const hit=l=>{const t=now()-m.t0;m.flash[l]=0.18;let best=null,bd=1;m.notes.forEach(n=>{if(n.st||n.lane!==l)return;const dd=Math.abs(n.t-t);if(dd<bd){bd=dd;best=n}});
if(best&&bd<0.16){best.st=1;let q,pts,col;if(bd<0.05){q='Perfekt!';pts=300;col='#ffd98a';m.hits.p++}else if(bd<0.095){q='Bra!';pts=150;col='#bfe6a0';m.hits.g++}else{q='OK';pts=60;col='#e8d8bc';m.hits.o++}
m.combo++;m.best=Math.max(m.best,m.combo);m.score+=pts;(inst==='lute'?pluck:voice)(best.m-(inst==='voice'?12:0),ac?ac.currentTime:0,Math.max(0.18,best.d*0.95),1);m.fb.push({l,q,col,life:0.5})}else{m.combo=0;blip(190,0.07,'square',0.03)}};
const LK={d:0,f:1,j:2,k:3,arrowleft:0,arrowdown:1,arrowup:2,arrowright:3};m.key=k=>{if(k in LK)hit(LK[k])};m.tap=(x,y)=>{const l=Math.floor((x-HX)/LW);if(l>=0&&l<4)hit(l)};
m.update=dt=>{const t=now()-m.t0;while(m.bi<m.back.length&&m.back[m.bi].t<t+0.2){const e=m.back[m.bi++],at=m.t0+e.t;if(ac&&at>ac.currentTime-0.02){if(e.k==='pad')pad([50,57,62],at,6*E8,1.2);else{const s=ac.createOscillator(),gn=ac.createGain();s.frequency.setValueAtTime(120,at);s.frequency.exponentialRampToValueAtTime(50,at+0.15);gn.gain.setValueAtTime(0.18,at);gn.gain.exponentialRampToValueAtTime(0.0001,at+0.2);s.connect(gn).connect(master);s.start(at);s.stop(at+0.25)}}}
m.notes.forEach(n=>{if(!n.st&&t-n.t>0.16){n.st=2;m.hits.m++;m.combo=0;m.fb.push({l:n.lane,q:'Bom',col:'#ff8a6a',life:0.5})}});m.fb.forEach(f=>f.life-=dt);m.fb=m.fb.filter(f=>f.life>0);m.flash=m.flash.map(v=>Math.max(0,v-dt));
if(t>m.end&&!m.fin){m.fin=1;const n=m.notes.length,acc=(m.hits.p+m.hits.g*0.7+m.hits.o*0.35)/n,pay=Math.round(3+acc*12+(inst==='voice'&&G.beers>0?2:0));G.gold+=pay;G.earned+=pay;coins();G.energy=Math.max(0,G.energy-6);endMini();
const txt=acc>0.85?'Tavernaen jubler! Folk banker i bordene og roper på mer.':acc>0.6?'God stemning – noen danser på bordet.':acc>0.35?'Høflig applaus. Verten nikker.':'En fyr i hjørnet ber deg spille noe annet.';
dlg(inst==='lute'?'Luta':'Sangen',`${txt}<br>Treff ${Math.round(acc*100)} % · lengste rekke ${m.best}<br>Folk kaster <b>${pay} gulden</b> i hatten din.`,[['Videre',tavMenu]])}};
m.draw3d=()=>{};m.draw2d=c=>{const t=now()-m.t0;c.fillStyle='rgba(20,10,4,.66)';c.fillRect(HX-10,0,LW*4+20,540);for(let l=0;l<4;l++){c.fillStyle=`rgba(255,255,255,${0.03+m.flash[l]*0.6})`;c.fillRect(HX+l*LW+2,0,LW-4,540)}
c.fillStyle='#f3e2b8';c.fillRect(HX,HITY-2,LW*4,4);['D','F','J','K'].forEach((k,l)=>{const x=HX+l*LW+LW/2;c.strokeStyle=LC4[l];c.lineWidth=4;c.beginPath();c.arc(x,HITY,24,0,7);c.stroke();c.font='800 17px Rubik,sans-serif';c.fillStyle='#f3e2b8';c.textAlign='center';c.fillText(k,x,HITY+48)});
m.notes.forEach(n=>{if(n.st)return;const dy=(n.t-t)/TRAVEL;if(dy>1.05||dy<-0.2)return;const y=HITY-dy*(HITY+30),x=HX+n.lane*LW+LW/2;c.fillStyle='#2b1d14';c.beginPath();c.arc(x,y+3,21,0,7);c.fill();c.fillStyle=LC4[n.lane];c.beginPath();c.arc(x,y,19,0,7);c.fill();c.fillStyle='rgba(255,255,255,.45)';c.beginPath();c.arc(x-6,y-6,6,0,7);c.fill()});
m.fb.forEach(f=>{c.globalAlpha=Math.min(1,f.life*2);c.font='800 20px Rubik,sans-serif';c.fillStyle=f.col;c.textAlign='center';c.fillText(f.q,HX+f.l*LW+LW/2,HITY-40-(0.5-f.life)*50)});c.globalAlpha=1;
c.fillStyle='rgba(28,18,30,.75)';c.beginPath();c.roundRect(HX-10,10,LW*4+20,40,10);c.fill();c.font='700 16px Rubik,sans-serif';c.fillStyle='#fff';c.textAlign='left';c.fillText('Poeng '+m.score,HX+4,36);c.textAlign='right';c.fillText('Rekke '+m.combo,HX+LW*4,36);
if(t<0){c.font='400 40px Shrikhand,Georgia';c.textAlign='center';c.fillStyle='#ffd98a';c.fillText(inst==='lute'?'Stem luta …':'Kremt …',HX+LW*2,250)}}}
/* ---- theses: hammer ---- */
function startHammer(){G.mode='mini';UI.luUI.classList.add('mini');touchSet('hammer');Object.assign(G.p,{x:15.0,z:-20,a:Math.PI/2});const m={type:'hammer',nail:0,depth:0,t:0,swing:0,miss:0,cam:{e:[11.4,2.8,-16.6],c:[15.9,2.2,-20.3]}};G.mini=m;toast('Trykk mellomrom når merket er i det grønne feltet.',3.5);
const pos=()=>0.5+0.5*Math.sin(m.t*(2.4+m.nail*0.45)),zone=()=>0.15-m.nail*0.022;
m.key=k=>{if(k!==' '||m.miss>0||m.done)return;m.swing=1;if(Math.abs(pos()-0.5)<zone()){m.depth++;blip(900,0.08,'square',0.08);noise(0.12,3000,0.1,'highpass');if(m.depth>=3){m.nail++;m.depth=0;if(m.nail>=4){m.done=1;later(0.7,()=>{G.theses=true;quest('theses');endMini();Object.assign(G.p,{x:13.2,z:-20,a:-Math.PI/2});snapCam();
dlg('31. oktober 1517','De 95 tesene om avlaten henger på kirkedøra! Om Luther faktisk brukte hammer, krangler historikerne fortsatt om – men her gjorde han det. Nå bør Tetzel passe seg …',[['Videre',()=>{}]])})}}}else{m.miss=0.5;blip(140,0.2,'square',0.06);toast('Au, tommelen!',1.2)}};
m.update=dt=>{m.t+=dt;m.swing=Math.max(0,m.swing-dt*5);m.miss=Math.max(0,m.miss-dt)};
m.draw3d=()=>{const N=[[2.9,-20.4],[2.9,-19.6],[1.6,-20.4],[1.6,-19.6]];N.forEach(([y,z],i)=>{const d=i<m.nail?3:i===m.nail?m.depth:0;draw(pm('nail',()=>box(0.18,0.06,0.06,'#5a5a62')),M.T(15.62+0.035*d,y,z))})};
m.draw2d=c=>{const x0=230,w=500,y=470;c.fillStyle='rgba(28,18,30,.8)';c.beginPath();c.roundRect(x0-20,y-48,w+40,86,14);c.fill();c.fillStyle='#5a3a2a';c.fillRect(x0,y-10,w,20);const z=zone();c.fillStyle='#7ac07a';c.fillRect(x0+w*(0.5-z),y-10,w*2*z,20);
const px=x0+w*pos();c.fillStyle='#fff';c.fillRect(px-3,y-16,6,32);c.font='700 16px Rubik,sans-serif';c.fillStyle='#fff';c.textAlign='left';c.fillText('Spiker '+Math.min(4,m.nail+1)+' av 4',x0,y-24);c.textAlign='right';c.fillText('Slag: '+'●'.repeat(m.depth)+'○'.repeat(3-m.depth),x0+w,y-24)}}
/* ---- Scala Santa ---- */
function startScala(){if(G.romeDone){dlg('Scala Santa','Luther ser opp trappa han allerede har bedt seg oppover. Knærne husker det godt.',[['Ok',()=>{}]]);return}G.mode='mini';UI.luUI.classList.add('mini');touchSet('scala');const m={type:'scala',step:0,half:0,need:'a',t:0,cam:null};G.mini=m;toast('Veksle mellom A (venstre kne) og D (høyre kne). Ett fadervår per trinn.',4);
const pos=()=>{const s=m.step+m.half*0.5;return[S.SX+0.3+s*0.35,s*0.2]};
m.key=k=>{if(m.done)return;const kk=k==='arrowleft'?'a':k==='arrowright'?'d':k;if(kk!=='a'&&kk!=='d')return;if(kk===m.need){m.half++;m.need=m.need==='a'?'d':'a';blip(240,0.06,'triangle',0.03);if(m.half>=2){m.half=0;m.step++;chime(60+(m.step%8)*2);if(m.step>=28){m.done=1;later(0.9,scalaEnd)}}}else{toast('Au, knærne!',1)}};
m.update=dt=>{m.t+=dt;const[x,y]=pos();m.cam={e:[x-3.6,y+3.0,4.6],c:[x+1.4,y+1.0,0]}};
m.draw3d=()=>{const[x,y]=pos();person(M.ch(M.T(x,y,0),M.RY(Math.PI/2)),Object.assign({},LUTHER.monk,{kneel:!m.done,pose:'pray',t:m.t,nod:0.25}))};
m.draw2d=c=>{c.fillStyle='rgba(28,18,30,.8)';c.beginPath();c.roundRect(300,450,360,70,14);c.fill();c.font='700 17px Rubik,sans-serif';c.fillStyle='#fff';c.textAlign='center';c.fillText('Trinn '+m.step+' av 28 · Pater noster × '+m.step,480,478);c.fillStyle=m.need==='a'?'#ffd98a':'rgba(255,255,255,.5)';c.fillText('A – venstre kne',400,505);c.fillStyle=m.need==='d'?'#ffd98a':'rgba(255,255,255,.5)';c.fillText('D – høyre kne',560,505)}}
function scalaEnd(){G.romeDone=true;quest('rome');endMini();Object.assign(G.p,{x:S.SX-2.6,z:0,a:-Math.PI/2});snapCam();
dlg('Scala Santa','Luther ba et fadervår på hvert av de 28 trinnene, i håp om å frelse bestefarens sjel. Ifølge sønnen hans skal han på toppen ha tenkt: «Hvem vet om det er sant?»',[['Videre',finalDlg]])}

/* ===== Luther: render + API ===== */
function proj(p){if(!VP)return null;const x=p[0],y=p[1],z=p[2],cx=VP[0]*x+VP[4]*y+VP[8]*z+VP[12],cy=VP[1]*x+VP[5]*y+VP[9]*z+VP[13],w=VP[3]*x+VP[7]*y+VP[11]*z+VP[15];if(w<=0.1)return null;return[(cx/w*0.5+0.5)*960,(1-(cy/w*0.5+0.5))*540]}
function resize(){const r=LC.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1),w=Math.max(2,Math.round(r.width*dpr)),h=Math.max(2,Math.round(r.height*dpr));if(LC.width!==w||LC.height!==h){LC.width=w;LC.height=h}gl.viewport(0,0,LC.width,LC.height)}
function camUpdate(dt){let e,c;if(G.mini&&G.mini.cam){e=G.mini.cam.e;c=G.mini.cam.c}else if(S.cam){const t=G.t;e=[S.cam.e[0]+Math.sin(t*0.25)*0.6,S.cam.e[1],S.cam.e[2]+Math.sin(t*0.18)*0.5];c=S.cam.c}
else if(S.name==='forest'){const p=G.p,bz=p.z+5.5;e=[pathX(bz)*0.6+p.x*0.4+Math.sin(G.camYaw)*3,3.3,bz];c=[p.x,1.5,p.z-3]}
else{const p=G.p,y=p.a+G.camYaw;let d=6.4;for(let s=1;s<=16;s++){const f=s/16*6.4;if(inCol(p.x-Math.sin(y)*f,p.z-Math.cos(y)*f)){d=Math.max(1.4,f-0.6);break}}e=[p.x-Math.sin(y)*d,2.9+(6.4-d)*0.25,p.z-Math.cos(y)*d];c=[p.x+Math.sin(p.a)*2,1.6,p.z+Math.cos(p.a)*2]}
const k=Math.min(1,dt*5);for(let i=0;i<3;i++){camE[i]+=(e[i]-camE[i])*k;camT[i]+=(c[i]-camT[i])*k}}
function palNow(){if(S.pal)return PAL[S.pal];return PAL[G.day%2?'kveld':'morgen']}
function render(dt){dt=dt||0.016;resize();camUpdate(dt);const P=palNow(),fogC=hex(P.fog);gl.clearColor(fogC[0],fogC[1],fogC[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
const sh=shakeT>0?[(Math.random()-0.5)*shakeT*0.5,(Math.random()-0.5)*shakeT*0.5,0]:[0,0,0];if(shakeT>0)shakeT=Math.max(0,shakeT-dt);
const wob=G.beerT>0?Math.min(1,G.beerT/10)*Math.min(3,G.beers)*0.03:0,up=[Math.sin(G.t*1.3)*wob,1,0];
VP=M.mul(M.persp(1.0,LC.width/LC.height,0.1,900),M.look([camE[0]+sh[0],camE[1]+sh[1],camE[2]],camT,up));gl.uniformMatrix4fv(U.uVP,false,VP);gl.uniform3fv(U.uCam,camE);setPal(P,G.flash);curMode=-1;
if(!S.interior){gl.disable(gl.CULL_FACE);gl.depthMask(false);draw(pm('skyDome',()=>sph(300,8,16,'#ffffff')),M.T(camE[0],camE[1],camE[2]),{sky:1});gl.depthMask(true);gl.enable(gl.CULL_FACE)}
draw(S.stat);draw(S.win,null,{e:S.interior?1:(S.pal==='storm'?0.9:G.day%2||S.pal==='roma'?0.85:0.25)});
if(S.name==='town'&&(G.theses||(G.mini&&G.mini.type==='hammer')))draw(pm('theses',()=>box(0.03,1.55,1.05,'#f4ead0')),M.T(15.72,2.25,-20));
if(S.name==='kloster'&&G.inkStain){[[0,0,0.5],[0.4,0.2,0.25],[-0.35,-0.25,0.3],[0.15,-0.45,0.18],[-0.2,0.4,0.2]].forEach(([x,y,r])=>draw(pm('inkS',()=>sph(1,4,6,'#1a2050')),M.ch(M.T(2.5+x,4.3+y,-11.98),M.S(r,r,0.03))))}
if(S.name==='taverna'){const f=0.85+Math.sin(G.t*5)*0.08+Math.sin(G.t*11.3)*0.05;gl.enable(gl.BLEND);[[0,0.5,0.9],[0.3,0.35,0.6],[-0.25,0.3,0.55]].forEach(([dx,h,s])=>draw(pm('flame',()=>cyl(0,0.35,1,6,'#ff9a3a')),M.ch(M.T(S.fire.x,S.fire.y+h*0.5,S.fire.z+dx),M.S(s,h*f+0.3,s)),{e:1,a:0.85}));gl.disable(gl.BLEND)}
// player
const p=G.p,mini=G.mini;if(!mini||mini.type==='rhythm'||mini.type==='hammer'){const o=Object.assign({},LUTHER[p.outfit],{walk:p.walk,move:p.move,t:G.t});
if(G.down>0){person(M.ch(M.T(p.x,0.25,p.z),M.RY(p.a),M.RX(-1.35)),o)}else{if(mini&&mini.type==='rhythm'){o.pose=mini.inst==='lute'?'lute':'sing';o.prop=mini.inst==='lute'?'lute':null;o.mouth=mini.inst==='voice'?1+Math.abs(Math.sin(G.t*6)):0}
if(mini&&mini.type==='hammer'){o.pose='hammer';o.prop='hammer';o.swing=mini.swing}if(S.name==='taverna'&&!mini){o.prop='lute';o.pose=null}
const pp=mini&&mini.type==='rhythm'?{x:-5.6,z:0.6,a:Math.PI/2+0.5}:p;person(M.ch(M.T(pp.x,0,pp.z),M.RY(pp.a)),o)}}
if(mini&&mini.draw3d)mini.draw3d();
// npcs
const party=mini&&mini.type==='rhythm'&&mini.combo>=5;for(const n of S.npcs){const o=Object.assign({},n.o,{walk:n.walk,move:n.move,t:n.t,sit:n.sit,lift:n.lift});if(n.tetzel){o.pose=(Math.floor(n.t/3)%2)?'wave':'point'}else if(n.mode==='crowd'){o.pose=Math.sin(n.t*0.7)>0.6?'raise':null;o.look=Math.sin(n.t*0.4)*0.3}else if(n.patron){o.pose=party?'clap':Math.sin(n.t*0.5+n.x)>0.5?'mug':null;o.prop=o.pose==='mug'?'mug':null}else if(n.sit){o.pose='pray'}
person(M.ch(M.T(n.x,0,n.z),M.RY(n.a)),o)}
// forest storm
if(S.name==='forest'){gl.enable(gl.BLEND);gl.depthMask(false);for(const s of G.strikes){if(s.t>0){const pulse=0.35+0.25*Math.sin(G.t*8);draw(pm('ring',()=>torus(1.8,0.1,20,4,'#ffe890')),M.ch(M.T(s.x,0.08,s.z),M.S(1,0.4,1)),{e:1,a:pulse})}if(s.b>0)draw(BOLT(),M.T(s.x,0,s.z),{e:1,a:Math.min(1,s.b*4)})}
if(G.anneT>0)gl.depthMask(true),gl.disable(gl.BLEND),anne(M.ch(M.T(S.shrine.x-0.4,0,S.shrine.z),M.RY(-Math.PI/2)),G.t,Math.min(1,G.anneT/1.5)),gl.enable(gl.BLEND),gl.depthMask(false);
const fall=(G.t*24)%30;[0,30].forEach(o=>draw(RAIN(),M.T(camE[0],camE[1]-15-fall+o,camE[2]),{e:1,a:G.vowed?0.16:0.3}));gl.depthMask(true);gl.disable(gl.BLEND)}
// 2D overlay
g2.setTransform(2,0,0,2,0,0);g2.clearRect(0,0,960,540);if(mini&&mini.draw2d)mini.draw2d(g2);
for(const b of G.bubbles){const pp=proj([b.n.x,(b.n.lift||0)+2.75,b.n.z]);if(!pp)continue;g2.globalAlpha=Math.min(1,b.life);g2.font='600 15px Rubik,sans-serif';const w=Math.min(300,g2.measureText(b.text).width+24);g2.fillStyle='rgba(255,246,226,.95)';g2.beginPath();g2.roundRect(pp[0]-w/2,pp[1]-44,w,34,10);g2.fill();g2.beginPath();g2.moveTo(pp[0]-8,pp[1]-10);g2.lineTo(pp[0],pp[1]);g2.lineTo(pp[0]+8,pp[1]-10);g2.fill();g2.fillStyle='#3a2010';g2.textAlign='center';g2.fillText(b.text,pp[0],pp[1]-22,w-16);g2.globalAlpha=1}}
let last=0;function loop(ts){const dt=Math.min(0.05,(ts-last)/1000||0.016);last=ts;if(active&&G){if(window.__paused){render(0);requestAnimationFrame(loop);return}update(dt);if(G.mode==='interior'&&!G.dlgOpen&&!G.mini){G.menuT=(G.menuT||0)+dt;if(G.menuT>0.6){G.menuT=0;(S.name==='kloster'?klosterMenu:tavMenu)()}}else G.menuT=0;render(dt)}requestAnimationFrame(loop)}
function init(box){if(inited)return true;mount(box);gl=LC.getContext('webgl',{antialias:true,alpha:false});if(!gl)return false;initGL();inited=true;requestAnimationFrame(loop);return true}
function showAll(on){[LC,LM,UI.luUI].forEach(e=>e.classList.toggle('lu-hide',!on))}
function stop(){active=false;rain(false);if(LC)showAll(false)}
window.Luther={start(cb,box){onEnd=cb;try{if(!init(box))return false}catch(err){console.error(err);return false}showAll(true);active=true;audio();newGame();setScene('forest');hudUpd(true);
dlg('Juli 1505','Jusstudenten Martin Luther er på vei tilbake til Erfurt. Ved Stotternheim bryter et voldsomt uvær løs. Løp gjennom skogen – og pass deg for lynet!<br><small>↑ ← → beveg · Shift løp · E handling · dra med musa for å se deg rundt</small>',[['Løp!',()=>{}]]);return true},
stop,_t:{get G(){return G},get S(){return S},update,render,setScene,keys,onKey,startDevil,startRhythm,startHammer,startScala,enterKloster,enterTaverna,tetzelDlg,pickOpt,quest,closeDlg,finalDlg}};

}
