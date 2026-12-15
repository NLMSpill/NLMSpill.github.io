{
const cv=document.getElementById('c'),g=cv.getContext('2d'),W=960,H=540,ov=document.getElementById('ov');
const tDrive=document.getElementById('tDrive'),tDevil=document.getElementById('tDevil'),tGen=document.getElementById('tGen');
function setTouch(list){tGen.innerHTML=list.map(b=>`<button data-k="${b[1]}" class="${b[2]||''}">${b[0]}</button>`).join('');tGen.querySelectorAll('button').forEach(bt=>{const k=bt.dataset.k;bt.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=true;onPress(k)});['pointerup','pointerleave','pointercancel'].forEach(n=>bt.addEventListener(n,()=>keys[k]=false))});tGen.classList.add('on')}
let view='title',scene='menu',tick=0,story=false,total={drive:null,church:null,devil:null},popups=[];
const keys={},hitq=[];
const LK={d:0,f:1,j:2,k:3,arrowleft:0,arrowdown:1,arrowup:2,arrowright:3};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k.startsWith('arrow')||k===' ')e.preventDefault();if(e.repeat)return;keys[k]=true;onPress(k)});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});
document.querySelectorAll('.touch button').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=true;onPress(k)});['pointerup','pointerleave','pointercancel'].forEach(n=>b.addEventListener(n,()=>keys[k]=false))});
cv.addEventListener('pointerdown',e=>{if(scene!=='church')return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W;const lane=Math.floor((x-HX)/LW);if(lane>=0&&lane<4)hitLane(lane);});
/* ---------- audio ---------- */
let ac=null,master=null;
function audio(){try{if(!ac){ac=new AudioContext();master=ac.createGain();master.gain.value=0.55;master.connect(ac.destination)}ac.resume()}catch(e){ac=null}}
const now=()=>ac?ac.currentTime:performance.now()/1000;
const hz=m=>440*Math.pow(2,(m-69)/12);
function accordion(m,t,dur,vol){if(!ac)return;const o1=ac.createOscillator(),o2=ac.createOscillator(),o3=ac.createOscillator(),f=ac.createBiquadFilter(),gn=ac.createGain(),lfo=ac.createOscillator(),lg=ac.createGain();
o1.type='sawtooth';o2.type='sawtooth';o3.type='square';o1.frequency.value=hz(m);o2.frequency.value=hz(m)*1.006;o3.frequency.value=hz(m)/2;f.type='lowpass';f.frequency.value=2600;f.Q.value=1;
lfo.frequency.value=5.5;lg.gain.value=0.05*vol;lfo.connect(lg).connect(gn.gain);
gn.gain.setValueAtTime(0.0001,t);gn.gain.linearRampToValueAtTime(0.14*vol,t+0.03);gn.gain.setValueAtTime(0.14*vol,t+Math.max(0.05,dur-0.06));gn.gain.linearRampToValueAtTime(0.0001,t+dur);
const g3=ac.createGain();g3.gain.value=0.35;o1.connect(f);o2.connect(f);o3.connect(g3).connect(f);f.connect(gn).connect(master);[o1,o2,o3,lfo].forEach(o=>{o.start(t);o.stop(t+dur+0.05)})}
function pluck(m,t,dur,vol){if(!ac)return;const o=ac.createOscillator(),o2=ac.createOscillator(),f=ac.createBiquadFilter(),gn=ac.createGain();o.type='sawtooth';o2.type='triangle';o.frequency.value=hz(m);o2.frequency.value=hz(m)*2.002;f.type='lowpass';f.Q.value=2;f.frequency.setValueAtTime(3800,t);f.frequency.exponentialRampToValueAtTime(700,t+0.35);const L=Math.max(0.35,dur+0.25);gn.gain.setValueAtTime(0.0001,t);gn.gain.linearRampToValueAtTime(0.2*vol,t+0.005);gn.gain.exponentialRampToValueAtTime(0.0001,t+L);const g2=ac.createGain();g2.gain.value=0.25;o.connect(f);o2.connect(g2).connect(f);f.connect(gn).connect(master);[o,o2].forEach(x=>{x.start(t);x.stop(t+L+0.05)})}
function play(inst,m,t,d,v){if(inst==='gitar')pluck(m,t,d,v);else accordion(m,t,d,v)}
function blip(f,d,type,v){if(!ac)return;const o=ac.createOscillator(),gn=ac.createGain(),t=ac.currentTime;o.type=type||'square';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(40,f*0.5),t+d);gn.gain.setValueAtTime(v||0.08,t);gn.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(gn).connect(master);o.start(t);o.stop(t+d)}
/* ---------- overlay ---------- */
function show(html,btns){ov.innerHTML=html+'<div class="btns">'+btns.map((b,i)=>`<button id="ob${i}" class="${b[2]||''}">${b[0]}</button>`).join('')+'</div>';ov.classList.remove('hidden');btns.forEach((b,i)=>document.getElementById('ob'+i).onclick=()=>{audio();b[1]()});setTimeout(()=>{const f=document.getElementById('ob0');f&&f.focus()},30)}
function hide(){ov.classList.add('hidden')}
const ONLY=window.SB_ONLY,BYTT=ONLY?'Meny':'Bytt karakter',HJEM=['Tilbake til forsiden',()=>{location.href='../../'},'alt'];
function ekstra(){const e=[];if(document.fullscreenEnabled)e.push([document.fullscreenElement?'Avslutt fullskjerm':'⛶ Fullskjerm',toggleFS,'alt']);e.push(HJEM);return e}
function menu(){if(ONLY)return({aage:menuAage,hauge:menuHauge,luther:menuLuther})[ONLY]();scene='menu';view='title';tDrive.classList.remove('on');tDevil.classList.remove('on');tGen.classList.remove('on');const bt=[['Aage Samulesen',menuAage],['Hans Nielsen Hauge',menuHauge,'alt'],['Martin Luther (3D)',menuLuther,'alt']];if(document.fullscreenEnabled)bt.push([document.fullscreenElement?'Avslutt fullskjerm':'⛶ Fullskjerm',toggleFS,'alt']);show('<h2>Sambanditt IV</h2><p>Velg karakter.</p>',bt)}
function toggleFS(){const done=()=>{if(scene==='menu'&&(view==='title'||ONLY))menu()};try{const pr=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();pr&&pr.then(done,done)}catch(e){}}
function menuAage(){scene='menu';view='title';show('<h2>Aage Samulesen</h2><p>Lørdag kveld i Skien. Møtet på bedehuset begynner klokka sju, og Aage Samulesen er sent ute.</p>',[['Start historien',()=>{story=true;total={drive:null,church:null,devil:null};introDrive()}],['1 · Kjøreturen',()=>{story=false;introDrive()},'alt'],['2 · Bedehuset',()=>{story=false;introChurch()},'alt'],['Sidequest · Djevelen',()=>{story=false;introDevil()},'alt'],...(ONLY?ekstra():[['Bytt karakter',menu,'alt']])])}
function introDrive(){show('<h2>Kapittel 1</h2><p>Klokka er 18:42. Aage kjører fra Bakken i Skien med gitaren og trekkspillet i baksetet. Veien er smal, og sauene bryr seg ikke om rutetider. Han må fram før klokka sju!</p><p class="small">← → bytt fil · ↑ gass · ↓ brems · samle grammofonplater</p>',[['Kjør!',startDrive]])}
function introChurch(){show('<h2>Kapittel 2</h2><p>Salen er full og kaffen er trukket. Gitaren var Aages hovedinstrument, men i kveld står trekkspillet også klart. Spill godt – jo bedre du treffer, desto høyere stiger stemningen.</p><p class="small">D F J K eller piltastene · trykk i feltene på mobil</p>',[['Spill gitar',()=>startChurch('bedehus','gitar')],['Spill trekkspill',()=>startChurch('bedehus','trekkspill'),'alt']])}
function introDevil(){show('<h2>Sidequest</h2><p>Etter møtet synes Aage at gitaren låter himmelsk, men at trekkspillet låter litt ugudelig i bassen. Det er bare én ting å gjøre: presse djevelen ut av trekkspillet!</p><p class="small">Veksle raskt mellom ← og → (eller A og L)</p>',[['Press!',startDevil]])}
function onPress(k){if(scene==='drive'&&D&&!D.done){if(k==='arrowleft'||k==='a')D.lane=Math.max(0,D.lane-1);if(k==='arrowright'||k==='d')D.lane=Math.min(2,D.lane+1)}if(scene==='church'&&k in LK)hitLane(LK[k]);if(scene==='devil')devilPress(k);if(scene==='plow'&&(k===' '||k==='sing'))singHit();if(scene==='walk'){if(k==='j'||k==='k')knit(k);if(k==='arrowup'||k==='w')jump()}if(!ov.classList.contains('hidden')&&(k==='enter'||k===' ')){const b=document.getElementById('ob0');b&&b.click()}}
function pop(x,y,t,c,s){popups.push({x,y,t,c:c||'#fff',s:s||28,life:60})}
/* ---------- chapter 1: driving ---------- */
const LANES=[405,480,555],GOAL=15000;let D;
function startDrive(){hide();scene='drive';view='drive';tDrive.classList.add('on');D={plates:0,lane:1,x:LANES[1],speed:6,dist:0,min:42,obs:[],side:[],spawn:60,hurt:0,boost:0,score:0,done:0,msg:null};for(let i=0;i<14;i++)sideSpawn(Math.random()*H)}
function sideSpawn(y){const left=Math.random()<0.5,types=['tree','tree','tree','fence','barn','house','stone'];const t=types[Math.random()*types.length|0];D.side.push({t,x:left?40+Math.random()*230:690+Math.random()*60,y,s:0.8+Math.random()*0.5})}
const OBS={sheep:{w:44,h:40,pen:1},tractor:{w:60,h:90,pen:1.2},hole:{w:52,h:30,pen:0.6},moose:{w:56,h:100,pen:2},coffee:{w:34,h:34,good:'boost'},book:{w:34,h:40,good:'score'},plate:{w:40,h:40,good:'plate'}};
function obsSpawn(){const r=Math.random(),t=r<0.28?'sheep':r<0.48?'tractor':r<0.66?'hole':r<0.73?'moose':r<0.84?'coffee':r<0.92?'plate':'book';const lane=Math.random()*3|0;
if(D.obs.some(o=>o.y<60&&o.lane===lane))return;const o={t,lane,x:LANES[lane],y:-80,vx:0};if(t==='sheep'&&Math.random()<0.5){o.vx=(Math.random()<0.5?-1:1)*0.7}D.obs.push(o)}
let pk={};function edge(k){const v=keys[k]&&!pk[k];return v}
function stepDrive(){const d=D;if(d.done){d.done++;d.speed*=0.95;d.dist+=d.speed;if(d.done>120)finishDrive();moveWorld();return}
let target=keys.arrowup||keys.w?10:keys.arrowdown||keys.s?3.5:6.5;if(d.boost>0){d.boost--;target=Math.max(target,12)}if(d.hurt>0){d.hurt--;target=2}
d.speed+=(target-d.speed)*0.06;d.x+=(LANES[d.lane]-d.x)*0.2;d.dist+=d.speed;d.min+=0.0075;
if(--d.spawn<=0){obsSpawn();d.spawn=38+Math.random()*40/(d.speed/6)}
moveWorld();
for(let i=d.obs.length-1;i>=0;i--){const o=d.obs[i],S=OBS[o.t];if(Math.abs(o.x-d.x)<(S.w+50)/2&&Math.abs(o.y-430)<(S.h+92)/2&&!o.hit){o.hit=true;
if(S.good==='boost'){d.boost=150;d.score+=50;pop(o.x,o.y,'Kaffe! Full fart','#ffd98a');blip(660,0.15,'triangle');d.obs.splice(i,1);continue}
if(S.good==='plate'){d.plates++;d.score+=100;pop(o.x,o.y,d.plates>=5?'Gullplate-fart! '+d.plates:'Ny plate! '+d.plates,'#ffd98a');blip(990,0.12,'triangle');d.obs.splice(i,1);continue}
if(S.good==='score'){d.score+=150;pop(o.x,o.y,'+150 salmebok','#ffd98a');blip(880,0.15,'triangle');d.obs.splice(i,1);continue}
d.hurt=50;d.min+=S.pen;d.score=Math.max(0,d.score-50);blip(120,0.3,'sawtooth',0.12);pop(d.x,380,{sheep:'Bæ! +1 min',tractor:'Traktor! +1 min',hole:'Dunk! +½ min',moose:'Elg!! +2 min'}[o.t],'#ff8a6a');shakeT=10}}
if(d.dist>=GOAL){d.done=1;blip(523,0.2,'triangle');setTimeout(()=>blip(659,0.2,'triangle'),150);setTimeout(()=>blip(784,0.35,'triangle'),300)}}
let shakeT=0;
function moveWorld(){const d=D;d.side.forEach(s=>s.y+=d.speed);d.side=d.side.filter(s=>s.y<H+80);while(d.side.length<14)sideSpawn(-60-Math.random()*200);
d.obs.forEach(o=>{let v=d.speed;if(o.t==='tractor')v-=2.5;if(o.t==='moose')v-=0.6;o.y+=v;if(o.vx){o.x+=o.vx;if(o.x<LANES[0]-20||o.x>LANES[2]+20)o.vx*=-1;o.lane=Math.round((o.x-405)/75)}});d.obs=d.obs.filter(o=>o.y<H+100&&o.y>-200)}
function clock(m){const t=18*60+Math.floor(m);return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')}
function finishDrive(){const d=D,early=Math.max(0,60-d.min),ok=d.min<60;const gold=d.plates>=5,sc=d.score+(ok?500+Math.round(early*120):150)+(gold?500:0);total.drive=sc;window.__nlm&&window.__nlm('sambanditt-kjoreturen',sc);scene='wait';tDrive.classList.remove('on');
show(`<h2>${ok?'Rakk møtet!':'Litt for sent …'}</h2><p>${ok?`Aage parkerte utenfor bedehuset klokka ${clock(d.min)}, med ${Math.round(early*10)/10} minutter å gå på.`:`Klokka ble ${clock(d.min)}. Heldigvis ventet forsamlingen med åpningssangen.`}</p><p>Grammofonplater: <b>${d.plates}</b>${gold?' – gullplate, +500!':''}</p><p>Poeng: <b>${sc}</b></p>`,story?[['Inn på bedehuset',introChurch]]:[['Prøv igjen',startDrive],['Meny',menu,'alt']])}
function drawDrive(){const d=D,off=d.dist%80;
g.fillStyle='#6e9a3e';g.fillRect(0,0,W,H);g.fillStyle='#679137';for(let y=-80+off;y<H;y+=80)g.fillRect(0,y,W,40);
g.fillStyle='#2f6f9a';g.fillRect(800,0,160,H);g.fillStyle='#d8c79a';g.fillRect(790,0,14,H);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;for(let y=-40+(d.dist*0.5)%40;y<H;y+=40){g.beginPath();g.moveTo(830,y);g.quadraticCurveTo(860,y+6,890,y);g.stroke()}
d.side.forEach(s=>drawSide(s));
g.fillStyle='#4b4a4f';g.fillRect(355,0,250,H);g.fillStyle='#e8e2d0';g.fillRect(355,0,6,H);g.fillRect(599,0,6,H);
g.fillStyle='#e8e2d0';for(let y=-80+off;y<H;y+=80){g.fillRect(440,y,5,40);g.fillRect(515,y,5,40)}
const left=GOAL-d.dist;if(left<1400){const y=430-left*0.32-60;drawBedehus(480,y)}
d.obs.forEach(drawObs);
g.save();if(d.hurt>0&&d.hurt%10<5)g.globalAlpha=0.6;drawCar(d.x,430,d.speed);g.restore();
if(d.boost>0){for(let i=0;i<3;i++){g.fillStyle=`rgba(255,217,138,${0.5-i*0.15})`;g.beginPath();g.arc(d.x+(Math.random()-0.5)*20,485+i*14,8-i*2,0,7);g.fill()}}
g.fillStyle='rgba(30,18,10,.78)';g.beginPath();g.roundRect(14,14,260,114,14);g.fill();
g.font='400 40px Shrikhand,Georgia';g.fillStyle=d.min>=60?'#ff8a6a':d.min>57?'#ffd98a':'#fff';g.textAlign='left';g.fillText(clock(d.min),30,62);
g.font='600 15px Rubik,sans-serif';g.fillStyle='#e8d8bc';g.fillText('Møtet starter 19:00',30,88);g.fillText('Poeng '+d.score+' · Plater '+d.plates,30,112);
g.fillStyle='rgba(30,18,10,.78)';g.beginPath();g.roundRect(W-62,14,40,300,12);g.fill();g.fillStyle='#e8d8bc';g.fillRect(W-44,40,4,250);
const p=Math.min(1,d.dist/GOAL);g.fillStyle='#b8322a';g.beginPath();g.arc(W-42,290-250*p,9,0,7);g.fill();g.fillStyle='#fff';g.fillRect(W-50,24,16,12);g.fillStyle='#b8322a';g.beginPath();g.moveTo(W-52,25);g.lineTo(W-42,16);g.lineTo(W-32,25);g.fill();
if(left>0&&left<GOAL){const km=Math.ceil(left/3000);if(left%3000>2700){g.fillStyle='#f3efe4';g.beginPath();g.roundRect(612,60,170,46,6);g.fill();g.fillStyle='#1a3a6a';g.font='800 18px Rubik,sans-serif';g.textAlign='center';g.fillText('Bedehuset '+km+' km',697,90)}}}
function drawSide(s){g.save();g.translate(s.x,s.y);g.scale(s.s,s.s);
if(s.t==='tree'){g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(8,8,30,22,0,0,7);g.fill();g.fillStyle='#2f5a24';g.beginPath();g.arc(0,0,28,0,7);g.fill();g.fillStyle='#3f7330';g.beginPath();g.arc(-6,-6,18,0,7);g.fill()}
if(s.t==='fence'){g.fillStyle='#8a6a44';for(let i=0;i<5;i++)g.fillRect(-2,i*18-36,5,6);g.fillRect(0,-40,2,80)}
if(s.t==='barn'){g.fillStyle='rgba(0,0,0,.2)';g.fillRect(-36,-26,82,62);g.fillStyle='#a82a22';g.fillRect(-40,-30,80,60);g.fillStyle='#5a1a14';g.fillRect(-40,-4,80,8);g.fillStyle='#f3efe4';g.fillRect(-40,-30,80,3);g.fillRect(-40,27,80,3)}
if(s.t==='house'){g.fillStyle='rgba(0,0,0,.2)';g.fillRect(-26,-18,58,44);g.fillStyle='#f1ece0';g.fillRect(-30,-22,56,44);g.fillStyle='#3a3a40';g.fillRect(-30,-4,56,8)}
if(s.t==='stone'){g.fillStyle='#8d8f8a';g.beginPath();g.ellipse(0,0,16,11,0.4,0,7);g.fill()}
g.restore()}
function drawBedehus(x,y){g.save();g.translate(x,y);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-86,-44,180,100);g.fillStyle='#f6f2e6';g.fillRect(-90,-50,180,100);g.fillStyle='#3a3a44';g.fillRect(-90,-6,180,12);
g.fillStyle='#f6f2e6';g.fillRect(-18,-90,36,44);g.fillStyle='#3a3a44';g.beginPath();g.moveTo(-22,-90);g.lineTo(0,-120);g.lineTo(22,-90);g.fill();g.fillStyle='#ffd98a';g.fillRect(-2,-134,4,18);g.fillRect(-8,-128,16,4);
g.font='800 15px Rubik,sans-serif';g.fillStyle='#b8322a';g.textAlign='center';g.fillText('BEDEHUSET',0,40);g.restore()}
function drawCar(x,y,sp){g.save();g.translate(x,y);g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.roundRect(-26,-42,58,100,24);g.fill();
g.fillStyle='#1b1b1e';[[-30,-28],[22,-28],[-30,22],[22,22]].forEach(p=>g.fillRect(p[0],p[1],8,22));
g.fillStyle='#b8322a';g.beginPath();g.roundRect(-27,-48,54,100,26);g.fill();g.fillStyle='#d34a3c';g.beginPath();g.roundRect(-20,-44,40,30,16);g.fill();
g.fillStyle='#f1ead8';g.beginPath();g.roundRect(-19,-8,38,40,14);g.fill();g.fillStyle='#8fc3dd';g.beginPath();g.roundRect(-17,-14,34,12,5);g.fill();g.fillRect(-15,30,30,7);
g.fillStyle='#fff8c8';g.beginPath();g.arc(-15,-44,5,0,7);g.arc(15,-44,5,0,7);g.fill();g.fillStyle='#d9d9d9';g.fillRect(-20,49,40,4);
g.fillStyle='#2b1d14';g.beginPath();g.arc(-6,6,7,0,7);g.fill();g.restore()}
function drawObs(o){g.save();g.translate(o.x,o.y);
if(o.t==='sheep'){const b=Math.sin(tick/6)*2;g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(4,6,24,18,0,0,7);g.fill();g.fillStyle='#f6f3ea';[[-10,-6],[10,-6],[-10,8],[10,8],[0,0]].forEach(p=>{g.beginPath();g.arc(p[0],p[1]+b,13,0,7);g.fill()});g.fillStyle='#2a2522';g.beginPath();g.ellipse(0,-22+b,8,10,0,0,7);g.fill();g.fillStyle='#fff';g.fillRect(-4,-25+b,2,2);g.fillRect(2,-25+b,2,2)}
if(o.t==='tractor'){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-26,-40,60,92);g.fillStyle='#1b1b1e';g.fillRect(-34,10,14,34);g.fillRect(20,10,14,34);g.fillRect(-26,-38,10,20);g.fillRect(16,-38,10,20);g.fillStyle='#c8302a';g.beginPath();g.roundRect(-18,-44,36,70,8);g.fill();g.fillStyle='#e8e2d0';g.fillRect(-14,0,28,26);g.fillStyle='#4a2a20';g.beginPath();g.arc(0,12,6,0,7);g.fill()}
if(o.t==='hole'){g.fillStyle='#2a2a2e';g.beginPath();g.ellipse(0,0,26,14,0,0,7);g.fill();g.fillStyle='#3c3c42';g.beginPath();g.ellipse(-4,-3,18,8,0,0,7);g.fill()}
if(o.t==='moose'){g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(4,8,24,48,0,0,7);g.fill();g.fillStyle='#5a3a22';g.beginPath();g.ellipse(0,4,22,44,0,0,7);g.fill();g.fillStyle='#4a2e1a';g.beginPath();g.ellipse(0,-46,10,16,0,0,7);g.fill();g.fillStyle='#c8b48a';[-1,1].forEach(s=>{g.beginPath();g.ellipse(s*20,-52,16,7,s*0.4,0,7);g.fill()})}
if(o.t==='coffee'){g.fillStyle='#f1ece0';g.beginPath();g.arc(0,0,16,0,7);g.fill();g.fillStyle='#6a3a1a';g.beginPath();g.arc(0,0,11,0,7);g.fill();g.strokeStyle='#f1ece0';g.lineWidth=4;g.beginPath();g.arc(17,0,6,-1.4,1.4);g.stroke();g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=2;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(i*6,-18);g.quadraticCurveTo(i*6+5,-26,i*6,-34+Math.sin(tick/8+i)*2);g.stroke()}}
if(o.t==='plate'){g.rotate(tick/10);g.fillStyle='#141216';g.beginPath();g.arc(0,0,19,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=1;[15,12,9].forEach(r=>{g.beginPath();g.arc(0,0,r,0,7);g.stroke()});g.fillStyle='#d8443a';g.beginPath();g.arc(0,0,6,0,7);g.fill();g.fillStyle='#f6f2e6';g.beginPath();g.arc(0,0,1.5,0,7);g.fill()}
if(o.t==='book'){g.fillStyle='#1d1a20';g.beginPath();g.roundRect(-16,-20,32,40,4);g.fill();g.fillStyle='#d6b25a';g.fillRect(-2,-12,4,22);g.fillRect(-9,-6,18,4);g.fillStyle='#f1ece0';g.fillRect(12,-18,3,36)}
g.restore()}
/* ---------- chapter 2 & 3: rhythm ---------- */
const HX=560,LW=86,HITY=462,TRAVEL=1.7;
const SONGS={
bedehus:{name:'Bedehusvalsen',beat:0.5,bpb:3,mel:[[74,1],[71,1],[67,1],[69,2],[71,1],[72,1],[71,1],[69,1],[67,3],[71,1],[72,1],[74,1],[76,2],[74,1],[72,1],[69,1],[66,1],[67,3],[74,1],[74,1],[76,1],[74,2],[71,1],[72,1],[72,1],[74,1],[72,2],[69,1],[71,1],[72,1],[74,1],[79,2],[76,1],[74,1],[72,1],[69,1],[67,3]],
 ch:[[43,[59,62,67]],[50,[57,62,66]],[45,[57,60,64]],[43,[59,62,67]],[43,[59,62,67]],[48,[55,60,64]],[50,[57,62,66]],[43,[59,62,67]],[43,[59,62,67]],[43,[59,62,67]],[48,[55,60,64]],[50,[57,60,66]],[43,[59,62,67]],[40,[55,59,64]],[50,[57,62,66]],[43,[59,62,67]]]},
moma:{name:'Momarkedsswingen',beat:0.4,bpb:4,mel:[[76,1],[79,1],[76,1],[72,1],[74,1.5],[76,0.5],[74,2],[72,1],[69,1],[67,1],[69,1],[72,4],[76,1],[79,1],[81,1],[79,1],[76,1.5],[74,0.5],[72,2],[74,1],[76,1],[74,1],[71,1],[72,4]],
 ch:[[48,[60,64,67]],[43,[59,62,67]],[41,[57,60,65]],[48,[60,64,67]],[48,[60,64,67]],[45,[57,60,64]],[43,[59,62,67]],[48,[60,64,67]]]}};
const SAY={bedehus:['Syng med, alle sammen!','Dere bakerst også!','Kaffen venter – men først et vers til!','Nå tar vi den en gang til!','Er det noen som har tatt med vafler?'],moma:['God kveld, Momarkedet!','Klapp med, så går det fortere!','Denne skrev jeg i bilen på vei hit!','Er det bedehusfolk her i kveld?','Én gang til – nå med følelse!']};
let C;
function buildSong(S){const uniq=[...new Set(S.mel.map(n=>n[0]))].sort((a,b)=>a-b),notes=[],back=[],B=S.beat;let b=S.bpb*2;
for(let pass=0;pass<2;pass++)S.mel.forEach(n=>{notes.push({t:b*B,m:n[0],d:n[1]*B,lane:Math.min(3,Math.floor(uniq.indexOf(n[0])*4/uniq.length)),st:0});b+=n[1]});
const bars=Math.ceil(b/S.bpb);for(let bar=0;bar<bars;bar++){const c=bar<2?S.ch[0]:S.ch[(bar-2)%S.ch.length],t=bar*S.bpb*B;
if(S.bpb===3){back.push({t,m:c[0],d:B*0.9,v:1.1});c[1].forEach(m=>{back.push({t:t+B,m,d:B*0.45,v:0.38});back.push({t:t+2*B,m,d:B*0.45,v:0.38})})}
else{back.push({t,m:c[0],d:B*0.9,v:1.1});back.push({t:t+2*B,m:c[0]+7,d:B*0.9,v:0.9});c[1].forEach(m=>{back.push({t:t+B,m,d:B*0.4,v:0.36});back.push({t:t+3*B,m,d:B*0.4,v:0.36})})}}
return{notes,back,end:b*B+1.5}}
function startChurch(venue,inst){venue=venue||'bedehus';inst=inst||'gitar';hide();scene='church';view='church';audio();const S=SONGS[venue],s=buildSong(S);
C={...s,S,venue,inst,t0:now()+1.2,bi:0,score:0,combo:0,best:0,mood:40,hits:{p:0,g:0,o:0,m:0},fb:[],praise:[],flash:[0,0,0,0],say:null,nextSay:4}}
function hitLane(l){if(!C)return;const t=now()-C.t0;C.flash[l]=10;let best=null,bd=1;C.notes.forEach(n=>{if(n.st||n.lane!==l)return;const dd=Math.abs(n.t-t);if(dd<bd){bd=dd;best=n}});
if(best&&bd<0.17){best.st=1;let q,pts,col;if(bd<0.055){q='Perfekt!';pts=300;col='#ffd98a';C.hits.p++}else if(bd<0.1){q='Bra!';pts=150;col='#bfe6a0';C.hits.g++}else{q='OK';pts=60;col='#e8d8bc';C.hits.o++}
C.combo++;C.best=Math.max(C.best,C.combo);C.score+=pts*(1+Math.min(4,Math.floor(C.combo/10)));C.mood=Math.min(100,C.mood+(pts>100?3:1.5));play(C.inst,best.m,ac?ac.currentTime:0,Math.max(0.2,best.d*0.95),1);C.fb.push({l,q,col,life:30});
if(C.combo%10===0){const P=C.venue==='moma'?['Bravo!','Én til!','Aage! Aage!','For en låt!','Heia!']:['Halleluja!','Amen!','Nydelig!','Ja, spill, Aage!','Hør, hør!'];C.praise.push({x:80+Math.random()*380,y:300+Math.random()*120,t:P[Math.random()*5|0],life:90})}}
else{C.combo=0;C.mood=Math.max(0,C.mood-2);blip(190,0.08,'square',0.04)}}
function stepChurch(){const t=now()-C.t0;
while(C.bi<C.back.length&&C.back[C.bi].t<t+0.25){const e=C.back[C.bi];if(ac&&C.t0+e.t>ac.currentTime-0.02)play(C.inst,e.m,C.t0+e.t,e.d,e.v*(C.inst==='gitar'?0.7:0.55));C.bi++}
C.notes.forEach(n=>{if(!n.st&&t-n.t>0.17){n.st=2;C.hits.m++;C.combo=0;C.mood=Math.max(0,C.mood-4);C.fb.push({l:n.lane,q:'Bom',col:'#ff8a6a',life:30});blip(150,0.12,'sawtooth',0.05)}});
if(t>C.nextSay){const L=SAY[C.venue];C.say={t:L[Math.random()*L.length|0],life:200};C.nextSay=t+9+Math.random()*5}if(C.say&&--C.say.life<=0)C.say=null;
C.fb.forEach(f=>f.life--);C.fb=C.fb.filter(f=>f.life>0);C.praise.forEach(p=>{p.life--;p.y-=0.5});C.praise=C.praise.filter(p=>p.life>0);C.flash=C.flash.map(v=>Math.max(0,v-1));
if(t>C.end)finishChurch()}
function finishChurch(){const n=C.notes.length,acc=(C.hits.p+C.hits.g*0.7+C.hits.o*0.35)/n,gr=acc>0.9?'S':acc>0.75?'A':acc>0.55?'B':acc>0.35?'C':'D';
const T=C.venue==='moma'?{S:'Publikum ropte på ekstranummer i en halvtime. Plateselskapet ringte allerede neste morgen.',A:'Stappfullt foran scenen og allsang langt bak i køen til pølsebua.',B:'Godt trøkk! Noen danset til og med.',C:'Folk klappet – de fleste i takt.',D:'Det kom en og spurte om Aage heller kunne preke.'}:{S:'Salen reiste seg. Noen sier det var den beste kvelden på bedehuset på mange år.',A:'Strålende! Kaffekoppene skalv i takt.',B:'God stemning – tante Olga nynnet med.',C:'Det gikk … Organisten nikket høflig.',D:'Instrumentet hikstet litt. Kanskje det er noe inni det?'};
const key=C.venue==='moma'?'moma':'church';total[key]=C.score;window.__nlm&&window.__nlm(key==='moma'?'sambanditt-konserten':'sambanditt-bedehuset',C.score);scene='wait';
const next=C.venue==='moma'?[['Se sluttresultat',final]]:[['Etter møtet …',introDevil]];
show(`<h2>Karakter ${gr}</h2><p>${T[gr]}</p><p>${C.inst==='gitar'?'Gitar':'Trekkspill'} · Poeng: <b>${C.score}</b> · Treff ${Math.round(acc*100)} % · Lengste rekke ${C.best}</p>`,story?next:[['Spill igjen',()=>startChurch(C.venue,C.inst)],['Bytt instrument',()=>startChurch(C.venue,C.inst==='gitar'?'trekkspill':'gitar'),'alt'],['Meny',menu,'alt']])}
function bgChurch(beat){const wg=g.createLinearGradient(0,0,0,H);wg.addColorStop(0,'#7a4e2c');wg.addColorStop(1,'#a8743f');g.fillStyle=wg;g.fillRect(0,0,W,H);
g.strokeStyle='rgba(60,30,10,.35)';g.lineWidth=2;for(let x=0;x<W;x+=34){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}
g.fillStyle='#4a2c16';g.fillRect(0,0,W,36);g.fillRect(0,330,W,10);
[[110,70],[400,70]].forEach(p=>{g.fillStyle='#3a2410';g.beginPath();g.roundRect(p[0]-6,p[1]-6,92,152,[46,46,6,6]);g.fill();const sg=g.createLinearGradient(0,p[1],0,p[1]+140);sg.addColorStop(0,'#3b4f8a');sg.addColorStop(1,'#e88a5a');g.fillStyle=sg;g.beginPath();g.roundRect(p[0],p[1],80,140,[40,40,2,2]);g.fill();g.fillStyle='#3a2410';g.fillRect(p[0]+38,p[1],4,140);g.fillRect(p[0],p[1]+66,80,4)});
g.fillStyle='#f3e2b8';g.fillRect(286,60,8,60);g.fillRect(270,78,40,8);g.fillStyle='#5a3418';g.fillRect(0,340,W,H-340)}
function bgMoma(beat){const sg=g.createLinearGradient(0,0,0,H);sg.addColorStop(0,'#141a3a');sg.addColorStop(0.6,'#3a2a5a');sg.addColorStop(1,'#6a3a4a');g.fillStyle=sg;g.fillRect(0,0,W,H);
for(let i=0;i<5;i++){const x=40+i*110;g.fillStyle=i%2?'#d8443a':'#f6f2e6';g.beginPath();g.moveTo(x-50,300);g.lineTo(x,220);g.lineTo(x+50,300);g.fill();g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x-50,300,100,40)}
for(let r=0;r<2;r++){g.strokeStyle='#2a2a30';g.lineWidth=2;g.beginPath();g.moveTo(0,60+r*50);g.quadraticCurveTo(270,130+r*50,540,60+r*50);g.stroke();for(let i=0;i<=12;i++){const u=i/12,x=u*540,y=(1-u)*(1-u)*(60+r*50)+2*(1-u)*u*(130+r*50)+u*u*(60+r*50);const on=0.55+0.45*Math.sin(beat*Math.PI/2+i*0.9+r);g.fillStyle=['#ffd98a','#ff8a6a','#8fd0ff','#bfe6a0'][(i+r)%4];g.globalAlpha=on;g.beginPath();g.arc(x,y+6,6,0,7);g.fill();g.globalAlpha=on*0.25;g.beginPath();g.arc(x,y+6,14,0,7);g.fill()}g.globalAlpha=1}
g.fillStyle='#4a2c16';g.fillRect(100,330,380,22);g.fillStyle='#2a1a0c';g.fillRect(100,352,380,8);
g.fillStyle='rgba(255,230,160,.12)';g.beginPath();g.moveTo(230,0);g.lineTo(340,0);g.lineTo(420,340);g.lineTo(150,340);g.fill();
g.fillStyle='#1a1424';g.fillRect(0,360,W,H-360)}
function crowd(beat){const sway=C?C.mood/100:0.4;
if(C&&C.venue==='moma'){for(let row=0;row<3;row++){const y=440+row*38;for(let i=0;i<10;i++){const x=20+i*54+(row%2)*26,jump=C.mood>65?Math.abs(Math.sin(beat*Math.PI+i))*10*sway:0,sw=Math.sin(beat*Math.PI/2+i)*sway*6;g.fillStyle=['#2a2238','#30263f','#262033'][row];g.beginPath();g.roundRect(x-20+sw,y-6-jump,40,60,14);g.fill();g.beginPath();g.arc(x+sw,y-18-jump,13,0,7);g.fill();if(C.mood>75&&(i+row)%3===0){g.fillRect(x+12+sw,y-50-jump,6,34)}}}return}
for(let row=0;row<3;row++){const y=430+row*44;g.fillStyle='#3c220e';g.fillRect(0,y+22,520,16);for(let i=0;i<8;i++){const x=30+i*62+(row%2)*28,sw=Math.sin(beat*Math.PI*2/3+i+row)*sway*5,hp=C&&C.mood>70?Math.abs(Math.sin(beat*Math.PI))*6:0;
const hair=['#2b1d14','#8a6a44','#d8d0c0','#5a3a22','#c8a060','#9a9a9a'][(i+row*3)%6];g.fillStyle=(i+row)%3===0?'#6a3a3a':(i+row)%3===1?'#3a4a6a':'#5a4a6a';g.beginPath();g.roundRect(x-18+sw,y-8-hp,36,32,10);g.fill();g.fillStyle='#e8c4a0';g.beginPath();g.arc(x+sw,y-20-hp,13,0,7);g.fill();g.fillStyle=hair;g.beginPath();g.arc(x+sw,y-24-hp,13,Math.PI,0);g.fill();if((i*7+row)%5===0){g.fillStyle='#2b2b30';g.fillRect(x-16+sw,y-34-hp,32,5);g.fillRect(x-9+sw,y-44-hp,18,11)}}}}
function drawChurch(){const B=C?C.S.beat:0.5,t=C?now()-C.t0:0,beat=t/B,moma=C&&C.venue==='moma';
if(moma)bgMoma(beat);else bgChurch(beat);
if(!moma){g.fillStyle='#4a2c16';g.fillRect(140,330,300,14)}
drawAage(285,moma?330:340,beat,C?C.mood:50,C?C.inst:'gitar',C?C.S.bpb:3);
crowd(beat);
if(C&&C.say){const a=Math.min(1,C.say.life/20,(200-C.say.life)/10);g.globalAlpha=a;g.font='600 17px Rubik,sans-serif';const w=g.measureText(C.say.t).width+28;const bx=Math.min(540-w,330),by=58;g.fillStyle='#fff8ea';g.beginPath();g.roundRect(bx,by,w,40,14);g.fill();g.beginPath();g.moveTo(bx+18,by+40);g.lineTo(bx+4,by+58);g.lineTo(bx+34,by+40);g.fill();g.fillStyle='#2b1d14';g.textAlign='left';g.fillText(C.say.t,bx+14,by+26);g.globalAlpha=1}
g.fillStyle='rgba(20,10,4,.72)';g.fillRect(HX-10,0,LW*4+20,H);
const LC=['#d8443a','#f3e2b8','#5aa05a','#4a8ad0'];for(let l=0;l<4;l++){g.fillStyle=`rgba(255,255,255,${0.03+(C?C.flash[l]*0.012:0)})`;g.fillRect(HX+l*LW+2,0,LW-4,H)}
g.fillStyle='#f3e2b8';g.fillRect(HX,HITY-2,LW*4,4);
['D','F','J','K'].forEach((k,l)=>{const x=HX+l*LW+LW/2;g.strokeStyle=LC[l];g.lineWidth=4;g.beginPath();g.arc(x,HITY,26+(C?C.flash[l]:0)*0.8,0,7);g.stroke();g.font='800 18px Rubik,sans-serif';g.fillStyle='#f3e2b8';g.textAlign='center';g.fillText(k,x,HITY+50)});
if(!C)return;
C.notes.forEach(n=>{if(n.st)return;const dy=(n.t-t)/TRAVEL;if(dy>1.05||dy<-0.2)return;const y=HITY-dy*(HITY+30),x=HX+n.lane*LW+LW/2;const len=Math.max(0,n.d/TRAVEL*(HITY+30)-30);g.fillStyle=LC[n.lane]+'55';g.fillRect(x-8,y-len,16,len);
g.fillStyle='#2b1d14';g.beginPath();g.arc(x,y+3,24,0,7);g.fill();g.fillStyle=LC[n.lane];g.beginPath();g.arc(x,y,22,0,7);g.fill();g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.arc(x-7,y-7,7,0,7);g.fill()});
C.fb.forEach(f=>{g.globalAlpha=f.life/30;g.font='800 22px Rubik,sans-serif';g.fillStyle=f.col;g.textAlign='center';g.fillText(f.q,HX+f.l*LW+LW/2,HITY-40-(30-f.life))});g.globalAlpha=1;
C.praise.forEach(p=>{g.globalAlpha=Math.min(1,p.life/30);g.font='400 26px Shrikhand,Georgia';g.lineWidth=5;g.strokeStyle='#2b1206';g.textAlign='center';g.strokeText(p.t,p.x,p.y);g.fillStyle='#ffd98a';g.fillText(p.t,p.x,p.y)});g.globalAlpha=1;
g.fillStyle='rgba(30,18,10,.8)';g.beginPath();g.roundRect(14,14,300,64,12);g.fill();g.font='800 22px Rubik,sans-serif';g.fillStyle='#fff';g.textAlign='left';g.fillText(C.score.toLocaleString('nb-NO'),28,44);g.font='600 15px Rubik,sans-serif';g.fillStyle='#e8d8bc';g.fillText('Rekke '+C.combo+(C.combo>=10?'  ×'+(1+Math.min(4,Math.floor(C.combo/10))):''),28,66);
g.textAlign='right';g.fillText('Stemning',300,44);g.fillStyle='#3a2410';g.fillRect(200,52,100,10);g.fillStyle=C.mood>70?'#ffd98a':'#f0a640';g.fillRect(200,52,C.mood,10);
const pr=Math.max(0,Math.min(1,t/C.end));g.fillStyle='#f3e2b8';g.fillRect(HX,0,LW*4*pr,4);
g.font='600 14px Rubik,sans-serif';g.fillStyle='#d9c6a8';g.textAlign='center';g.fillText('«'+C.S.name+'»',HX+LW*2,24);
if(t<0){g.font='400 54px Shrikhand,Georgia';g.textAlign='center';g.fillStyle='#ffd98a';g.fillText('Gjør deg klar …',HX+LW*2,240)}}
function drawAage(x,y,beat,mood,inst,bpb){const bounce=Math.abs(Math.sin(beat*Math.PI))*4*(mood/100+0.3),bel=Math.sin(beat*Math.PI/bpb)*0.5+0.5;g.save();g.translate(x,y-bounce);
g.fillStyle='#2a2a30';g.fillRect(-26,-70,20,70);g.fillRect(6,-70,20,70);g.fillStyle='#111';g.fillRect(-30,-6,26,8);g.fillRect(4,-6,26,8);
g.fillStyle='#3a3a46';g.beginPath();g.roundRect(-40,-190,80,130,22);g.fill();g.fillStyle='#f6f2e6';g.beginPath();g.moveTo(-12,-190);g.lineTo(0,-150);g.lineTo(12,-190);g.fill();g.fillStyle='#8a1e1e';g.beginPath();g.moveTo(-5,-186);g.lineTo(0,-150);g.lineTo(5,-186);g.fill();
g.fillStyle='#e8c4a0';g.fillRect(-9,-206,18,18);g.beginPath();g.arc(0,-232,32,0,7);g.fill();
g.fillStyle='#1e1a1a';g.beginPath();g.arc(0,-240,33,Math.PI*1.02,Math.PI*1.98);g.fill();g.beginPath();g.ellipse(-12,-262,24,8,-0.2,0,7);g.fill();
g.fillRect(-16,-240,10,3);g.fillRect(6,-240,10,3);g.beginPath();g.arc(-11,-230,3,0,7);g.arc(11,-230,3,0,7);g.fill();
g.strokeStyle='#1e1a1a';g.lineWidth=3;g.beginPath();g.arc(0,-218,11,0.15,Math.PI-0.15);g.stroke();
if(inst==='gitar'){g.save();g.translate(0,-120);g.rotate(-0.45);g.fillStyle='#6a3a1a';g.fillRect(30,-9,120,18);g.fillStyle='#3a2410';g.fillRect(146,-13,26,26);g.fillStyle='#d8c08a';for(let i=0;i<6;i++)g.fillRect(36,-7+i*2.6,110,0.8);
const gb=g.createLinearGradient(-60,0,40,0);gb.addColorStop(0,'#c07a2a');gb.addColorStop(1,'#e8a84a');g.fillStyle=gb;g.beginPath();g.ellipse(-30,0,38,34,0,0,7);g.ellipse(14,0,30,27,0,0,7);g.fill();g.fillStyle='#2a1a0c';g.beginPath();g.arc(-4,0,11,0,7);g.fill();g.fillRect(-46,-12,8,24);g.restore();
g.fillStyle='#e8c4a0';const st=Math.sin(beat*Math.PI*2)*10;g.beginPath();g.arc(-6,-112+st,9,0,7);g.fill();g.beginPath();g.arc(70,-168,9,0,7);g.fill()}
else{const bw=46+bel*40;g.fillStyle='#b8322a';g.beginPath();g.roundRect(-bw/2-40,-170,40,86,8);g.fill();g.fillStyle='#f6f2e6';for(let i=0;i<5;i++)g.fillRect(-bw/2-34,-162+i*15,28,10);
g.fillStyle='#1d1a20';g.fillRect(-bw/2,-168,bw,82);g.strokeStyle='#d8c08a';g.lineWidth=2;for(let i=1;i<7;i++){const xx=-bw/2+i*bw/7;g.beginPath();g.moveTo(xx,-168);g.lineTo(xx,-86);g.stroke()}
g.fillStyle='#b8322a';g.beginPath();g.roundRect(bw/2,-170,36,86,8);g.fill();g.fillStyle='#f6f2e6';for(let i=0;i<4;i++)for(let j=0;j<2;j++){g.beginPath();g.arc(bw/2+11+j*14,-156+i*18,5,0,7);g.fill()}
g.fillStyle='#e8c4a0';g.beginPath();g.arc(-bw/2-20,-150+Math.sin(beat*Math.PI)*4,9,0,7);g.arc(bw/2+20,-120+Math.cos(beat*Math.PI*2)*6,9,0,7);g.fill()}
g.restore();g.font='800 15px Rubik,sans-serif';g.fillStyle='#f3e2b8';g.textAlign='center';g.fillText('Aage Samulesen',x,y+22)}
/* ---------- sidequest: devil ---------- */
let V;
function startDevil(){hide();scene='devil';view='devil';audio();tDevil.classList.add('on');V={sq:0,time:12,last:null,out:0,dx:0,dy:0,presses:0,done:false}}
function devilPress(k){if(!V||V.out)return;let side=null;if(k==='arrowleft'||k==='a')side='l';if(k==='arrowright'||k==='l')side='r';if(k==='press')side=V.last==='l'?'r':'l';if(!side)return;
if(side!==V.last){V.sq=Math.min(100,V.sq+4.6);V.presses++;if(V.presses%2===0)blip(110+V.sq*2,0.08,'sawtooth',0.05)}V.last=side;
if(V.sq>=100&&!V.out){V.out=1;blip(80,0.6,'sawtooth',0.12);setTimeout(()=>blip(700,0.4,'triangle',0.08),200)}}
function stepDevil(){if(V.out){V.out++;if(V.out>150&&!V.done){V.done=true;finishDevil(true)}return}V.time-=1/60;V.sq=Math.max(0,V.sq-0.28);if(V.time<=0&&!V.done){V.done=true;finishDevil(false)}}
function finishDevil(ok){tDevil.classList.remove('on');const sc=ok?Math.round(500+V.time*150):Math.round(V.sq*3);total.devil=sc;window.__nlm&&window.__nlm('sambanditt-djevelen',sc);scene='wait';
const btn=story?[['Se sluttresultat',final]]:[['Prøv igjen',startDevil],['Meny',menu,'alt']];
show(ok?`<h2>Ut med deg!</h2><p>«Sånn», sa Aage og pustet ut. «Nå er djevelen presset ut av trekkspillet.»</p><p>Poeng: <b>${sc}</b> · ${Math.round((12-V.time)*10)/10} sekunder</p>`:`<h2>Han satt fast</h2><p>Djevelen klamret seg til belgen. Aage får prøve igjen etter kaffen.</p><p>Poeng: <b>${sc}</b></p>`,btn)}
function drawDevil(){const v=V||{sq:0,time:12,out:0};
const wg=g.createLinearGradient(0,0,0,H);wg.addColorStop(0,'#6e4426');wg.addColorStop(1,'#9a6a3a');g.fillStyle=wg;g.fillRect(0,0,W,H);g.strokeStyle='rgba(60,30,10,.3)';g.lineWidth=2;for(let x=0;x<W;x+=40){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}
g.fillStyle='#3a2410';g.beginPath();g.roundRect(752,40,124,184,[60,60,6,6]);g.fill();const sg=g.createLinearGradient(0,46,0,220);sg.addColorStop(0,'#2a3566');sg.addColorStop(1,'#d8784a');g.fillStyle=sg;g.beginPath();g.roundRect(760,48,108,170,[54,54,2,2]);g.fill();
const cx=440,cy=310,bw=360-v.sq*2.3,sh=v.out?0:Math.sin(tick*1.3)*v.sq*0.03;g.save();g.translate(cx+sh,cy);
g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,150,bw/2+140,22,0,0,7);g.fill();
g.fillStyle='#1d1a20';g.fillRect(-bw/2,-120,bw,240);g.strokeStyle='#d8c08a';g.lineWidth=3;const folds=12;for(let i=0;i<=folds;i++){const x=-bw/2+i*bw/folds;g.beginPath();g.moveTo(x,-120);g.lineTo(x,120);g.stroke()}
g.strokeStyle='#8a1e1e';g.lineWidth=4;g.strokeRect(-bw/2,-120,bw,240);
g.fillStyle='#b8322a';g.beginPath();g.roundRect(-bw/2-120,-130,120,260,14);g.fill();g.fillStyle='#f6f2e6';for(let i=0;i<6;i++)for(let j=0;j<3;j++){g.beginPath();g.arc(-bw/2-90+j*30,-95+i*36,9,0,7);g.fill()}
g.fillStyle='#b8322a';g.beginPath();g.roundRect(bw/2,-130,120,260,14);g.fill();g.fillStyle='#f6f2e6';for(let i=0;i<9;i++)g.fillRect(bw/2+20,-118+i*27,80,20);g.fillStyle='#1d1a20';for(let i=0;i<8;i++)g.fillRect(bw/2+20,-104+i*27,50,10);
g.fillStyle='#e8c4a0';g.beginPath();g.arc(-bw/2-130,10,22,0,7);g.arc(bw/2+130,10,22,0,7);g.fill();g.restore();
if(!v.out){const s=1-v.sq/140,eh=v.sq/100;g.save();g.translate(cx+sh,cy-120);g.scale(1+eh*0.5,s);
g.fillStyle='#c8261e';g.beginPath();g.arc(0,-6,30,Math.PI,0);g.fill();g.fillStyle='#c8261e';[-1,1].forEach(d=>{g.beginPath();g.moveTo(d*16,-26);g.lineTo(d*28,-52);g.lineTo(d*26,-22);g.fill()});
g.fillStyle='#fff';g.beginPath();g.arc(-10,-14,7,0,7);g.arc(10,-14,7,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(-9+eh*2,-13,3,0,7);g.arc(9-eh*2,-13,3,0,7);g.fill();
if(eh>0.5){g.strokeStyle='#111';g.lineWidth=2;g.beginPath();g.moveTo(-17,-24);g.lineTo(-4,-20);g.moveTo(17,-24);g.lineTo(4,-20);g.stroke()}g.restore();
if(v.sq>30){g.font='800 20px Rubik,sans-serif';g.fillStyle='#fff';g.textAlign='center';g.fillText(['Æsj!','Au!','Nei, ikke belgen!','Slipp meg!'][Math.floor(tick/40)%4],cx+90,cy-170)}}
else{const t=v.out,px=cx+t*3.2,py=cy-130-t*1.6-Math.sin(t/10)*20;for(let i=0;i<6;i++){g.fillStyle=`rgba(120,110,100,${0.35-i*0.05})`;g.beginPath();g.arc(cx-20+i*18,cy-130-i*8,26+i*6+t*0.2,0,7);g.fill()}
g.save();g.translate(px,py);g.rotate(t*0.15);g.fillStyle='#c8261e';g.beginPath();g.arc(0,0,22,0,7);g.fill();[-1,1].forEach(d=>{g.beginPath();g.moveTo(d*12,-14);g.lineTo(d*20,-34);g.lineTo(d*20,-10);g.fill()});g.strokeStyle='#c8261e';g.lineWidth=4;g.beginPath();g.moveTo(0,20);g.quadraticCurveTo(20,40,8,52);g.stroke();g.restore();
g.font='400 52px Shrikhand,Georgia';g.textAlign='center';g.lineWidth=8;g.strokeStyle='#2b1206';g.strokeText('Pfffft!',cx,140);g.fillStyle='#ffd98a';g.fillText('Pfffft!',cx,140)}
g.fillStyle='rgba(30,18,10,.8)';g.beginPath();g.roundRect(14,14,330,70,12);g.fill();g.font='800 18px Rubik,sans-serif';g.textAlign='left';g.fillStyle='#fff';g.fillText('Trykk på belgen',28,40);g.fillStyle='#3a2410';g.fillRect(28,52,300,14);g.fillStyle=v.sq>80?'#ffd98a':'#f0a640';g.fillRect(28,52,3*v.sq,14);
g.font='400 40px Shrikhand,Georgia';g.textAlign='right';g.fillStyle=v.time<4?'#ff8a6a':'#fff';g.fillText(Math.max(0,v.time).toFixed(1),W-24,60)}
/* ---------- Hans Nielsen Hauge ---------- */
let HG={plow:null,walk:null,build:null},PL,WK,BD;
function voice(m,t,dur,vol){if(!ac)return;const o=ac.createOscillator(),o2=ac.createOscillator(),gn=ac.createGain(),lfo=ac.createOscillator(),lg=ac.createGain(),f=ac.createBiquadFilter();o.type='sine';o2.type='triangle';o.frequency.value=hz(m);o2.frequency.value=hz(m)*2;lfo.frequency.value=5;lg.gain.value=hz(m)*0.012;lfo.connect(lg);lg.connect(o.frequency);lg.connect(o2.frequency);f.type='lowpass';f.frequency.value=1800;const g2=ac.createGain();g2.gain.value=0.18;
gn.gain.setValueAtTime(0.0001,t);gn.gain.linearRampToValueAtTime(0.16*vol,t+0.08);gn.gain.setValueAtTime(0.16*vol,t+Math.max(0.1,dur-0.12));gn.gain.linearRampToValueAtTime(0.0001,t+dur);o.connect(f);o2.connect(g2).connect(f);f.connect(gn).connect(master);[o,o2,lfo].forEach(x=>{x.start(t);x.stop(t+dur+0.05)})}
function drawHauge(x,y,s,o){o=o||{};const w=o.walk||0;g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);
g.strokeStyle='#efe8da';g.lineWidth=11;g.lineCap='round';const l1=Math.sin(w)*0.45,l2=-l1;[[l2,'#d8cfbf'],[l1,'#efe8da']].forEach(([a,c])=>{g.strokeStyle=c;g.beginPath();g.moveTo(0,-62);g.lineTo(Math.sin(a)*34,-62+Math.cos(a)*34);g.lineTo(Math.sin(a)*34+Math.sin(a*0.3)*30,-62+Math.cos(a)*34+30);g.stroke();g.fillStyle='#1d1a20';g.beginPath();g.ellipse(Math.sin(a)*34+Math.sin(a*0.3)*30+5,-62+Math.cos(a)*34+32,10,5,0,0,7);g.fill();g.fillStyle='#c8a040';g.fillRect(Math.sin(a)*34+Math.sin(a*0.3)*30,-62+Math.cos(a)*34+27,6,4)});
g.fillStyle='#3a2e22';g.beginPath();g.roundRect(-16,-78,32,24,6);g.fill();
g.fillStyle='#5c5042';g.beginPath();g.moveTo(-22,-150);g.lineTo(22,-150);g.lineTo(28,-62);g.lineTo(-28,-62);g.closePath();g.fill();g.fillStyle='#9a3a2a';g.fillRect(-9,-148,18,70);g.fillStyle='#d8c08a';for(let i=0;i<4;i++){g.beginPath();g.arc(0,-140+i*16,2.2,0,7);g.fill()}
g.fillStyle='#f3ece0';g.beginPath();g.moveTo(-10,-152);g.lineTo(0,-140);g.lineTo(10,-152);g.fill();
g.fillStyle='#e6c2a0';g.fillRect(-7,-166,14,16);g.beginPath();g.arc(2,-182,22,0,7);g.fill();
g.fillStyle='#7a5530';g.beginPath();g.arc(0,-188,24,Math.PI*0.95,Math.PI*2.02);g.fill();g.beginPath();g.roundRect(-24,-190,14,42,6);g.fill();
g.fillStyle='#2a1d14';g.beginPath();g.arc(12,-184,2.6,0,7);g.fill();g.strokeStyle='#2a1d14';g.lineWidth=2.2;g.beginPath();if(o.sing){g.fillStyle='#5a2a1a';g.ellipse(13,-171,4,5,0,0,7);g.fill()}else{g.arc(11,-174,5,0.2,Math.PI-0.4);g.stroke()}
if(o.knit){const k=o.knit;g.strokeStyle='#5c5042';g.lineWidth=9;g.beginPath();g.moveTo(-10,-140);g.lineTo(16,-112);g.lineTo(34,-118);g.moveTo(10,-140);g.lineTo(22,-110);g.lineTo(40,-112);g.stroke();g.strokeStyle='#c8c8cc';g.lineWidth=2;g.beginPath();g.moveTo(30,-118);g.lineTo(52+Math.sin(k)*4,-136);g.moveTo(38,-110);g.lineTo(60,-126+Math.cos(k)*4);g.stroke();g.fillStyle=o.yarn||'#b8322a';g.beginPath();g.roundRect(30,-112,22,10+(o.prog||0)*14,4);g.fill();g.fillStyle='#e6c2a0';g.beginPath();g.arc(34,-118,5,0,7);g.arc(40,-110,5,0,7);g.fill()}
else{g.strokeStyle='#5c5042';g.lineWidth=9;g.beginPath();const a=o.arms||0;g.moveTo(-12,-140);g.lineTo(-24-a,-100);g.moveTo(12,-140);g.lineTo(28+a,-104);g.stroke();g.fillStyle='#e6c2a0';g.beginPath();g.arc(-24-a,-98,5,0,7);g.arc(28+a,-102,5,0,7);g.fill()}
g.restore()}
function drawHorse(x,y,s,w){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#5a3a22';g.lineWidth=9;g.lineCap='round';[[-38,0],[-24,1.6],[26,0.8],[40,2.4]].forEach(([lx,ph])=>{const a=Math.sin(w+ph)*0.35;g.beginPath();g.moveTo(lx,-48);g.lineTo(lx+Math.sin(a)*40,-8);g.stroke()});
g.fillStyle='#7a4e2c';g.beginPath();g.ellipse(0,-62,52,26,0,0,7);g.fill();g.beginPath();g.moveTo(36,-74);g.lineTo(62,-112);g.lineTo(80,-104);g.lineTo(56,-62);g.fill();g.beginPath();g.ellipse(80,-104,18,10,0.5,0,7);g.fill();
g.fillStyle='#3a2416';g.beginPath();g.moveTo(40,-82);g.lineTo(62,-118);g.lineTo(56,-90);g.fill();g.beginPath();g.moveTo(-50,-68);g.quadraticCurveTo(-72,-50+Math.sin(w)*4,-66,-26);g.lineTo(-56,-60);g.fill();g.fillStyle='#111';g.beginPath();g.arc(80,-110,2,0,7);g.fill();g.restore()}
/* --- H1: plowing --- */
const ROWS=[150,195,240,285,330,375],HMEL=[[65,1],[67,1],[70,1],[69,1],[67,1],[69,1],[72,1],[69,1],[69,1],[65,2],[64,1],[62,1],[65,1],[67,1],[69,1],[62,1],[65,1],[69,1],[67,1],[65,1],[64,1],[65,2]],HCH2=[[41,[57,60,65]],[38,[57,62,65]],[45,[57,60,64]],[38,[57,62,65]],[46,[58,62,65]],[43,[55,58,62,65]],[48,[55,58,64]],[41,[57,60,65]]],HB=0.5;
function startPlow(){hide();scene='plow';view='plow';audio();setTouch([['▲','arrowup'],['Syng','sing','alt'],['▼','arrowdown']]);const notes=[],pads=[];let b=3;for(let r=0;r<5;r++){for(let k=0;k<8;k++)pads.push({t:(b+k*3)*HB,c:HCH2[k]});HMEL.forEach(n=>{notes.push({t:b*HB,m:n[0],d:n[1]*HB,st:0});b+=n[1]})}
PL={pads,pi:0,row:2,y:ROWS[2],t:0,score:0,call:0,lx:820,ly:150,stones:[],trail:[],stun:0,done:0,notes,t0:now()+1,sung:0,fb:[],spawn:90}}
function stepPlow(){const p=PL;if(p.done){p.done++;if(p.done>170)finishPlow();return}p.t+=1/60;
if(keys.arrowup||keys.w){if(!p.mv){p.row=Math.max(0,p.row-1);p.mv=1}}else if(keys.arrowdown||keys.s){if(!p.mv){p.row=Math.min(5,p.row+1);p.mv=1}}else p.mv=0;
p.y+=(ROWS[p.row]-p.y)*0.2;const sp=p.stun>0?0.6:2.6;if(p.stun>0)p.stun--;else p.score+=1;
p.trail.unshift(p.y);if(p.trail.length>130)p.trail.pop();
if(--p.spawn<=0){p.stones.push({x:1000,row:Math.random()*6|0});p.spawn=50+Math.random()*60}
p.stones.forEach(s=>s.x-=sp);p.stones=p.stones.filter(s=>s.x>-40);
p.stones.forEach(s=>{if(!s.hit&&s.row===p.row&&Math.abs(s.x-262)<26){s.hit=1;p.stun=40;p.score=Math.max(0,p.score-80);pop(262,p.y-80,'Stein i plogen!','#ff8a6a');blip(110,0.25,'sawtooth',0.1);shakeT=8}});
const R=40+Math.pow(Math.min(1,p.t/48),2)*680,dx=300-p.lx,dy=p.y-60-p.ly,d=Math.hypot(dx,dy),chase=0.6+p.t*0.04;if(d>1){p.lx+=dx/d*chase;p.ly+=dy/d*chase*0.8}
p.R=R;const inL=Math.hypot(300-p.lx,(p.y-60)-p.ly)<R;p.inL=inL;p.call=Math.min(100,p.call+(inL?0.16:0.02)+(p.t>38?0.12:0));
const st=now()-p.t0;while(p.pi<p.pads.length&&p.pads[p.pi].t<=st){const pd=p.pads[p.pi++];if(ac){const t=ac.currentTime,f=ac.createBiquadFilter(),gn=ac.createGain();f.type='lowpass';f.frequency.value=1200;gn.gain.setValueAtTime(0.0001,t);gn.gain.linearRampToValueAtTime(0.05,t+0.1);gn.gain.linearRampToValueAtTime(0.0001,t+HB*3);f.connect(gn).connect(master);[pd.c[0],...pd.c[1]].forEach((m,i)=>{const o=ac.createOscillator();o.type=i?'triangle':'sine';o.frequency.value=hz(m);const g2=ac.createGain();g2.gain.value=i?0.5:0.9;o.connect(g2).connect(f);o.start(t);o.stop(t+HB*3+0.05)})}}p.notes.forEach(n=>{if(!n.st&&st-n.t>0.2){n.st=2;p.fb.push({q:'Glemte verset',c:'#ff8a6a',life:40})}});p.fb.forEach(f=>f.life--);p.fb=p.fb.filter(f=>f.life>0);
if(p.call>=100){p.done=1;blip(392,0.6,'sine',0.1);setTimeout(()=>blip(494,0.6,'sine',0.1),250);setTimeout(()=>blip(587,1.2,'sine',0.1),500)}}
function singHit(){const p=PL;if(!p||p.done)return;const st=now()-p.t0;let best=null,bd=1;p.notes.forEach(n=>{if(n.st)return;const dd=Math.abs(n.t-st);if(dd<bd){bd=dd;best=n}});
if(best&&bd<0.18){best.st=1;p.sung++;const pts=bd<0.07?200:100;p.score+=pts;p.call=Math.min(100,p.call+1.2);voice(best.m,ac?ac.currentTime:0,Math.max(0.3,best.d*0.95),1);p.fb.push({q:bd<0.07?'Vakkert!':'Fint',c:'#ffd98a',life:40})}else{blip(200,0.08,'square',0.04)}}
function finishPlow(){HG.plow=Math.max(HG.plow||0,PL.score);window.__nlm&&window.__nlm('sambanditt-ploying',PL.score);scene='wait';tGen.classList.remove('on');show(`<h2>Han ga etter</h2><p>5. april 1796, på jordet på Rolvsøy. Hauge holdt ut i ${Math.round(PL.t)} sekunder før kallet tok ham – slik det ville gjort uansett.</p><p>Vers sunget: <b>${PL.sung}</b> · Poeng: <b>${PL.score}</b></p>`,hStory?[['Ut på vandring',introWalk]]:[['Prøv igjen',startPlow],['Meny',menuHauge,'alt']])}
function drawPlow(){const p=PL||{t:0,y:ROWS[2],trail:[],stones:[],call:0,lx:820,ly:150,R:40,fb:[],notes:[],t0:now()},tt=tick;
const sky=g.createLinearGradient(0,0,0,130);sky.addColorStop(0,'#8fb8d8');sky.addColorStop(1,'#d8e4e0');g.fillStyle=sky;g.fillRect(0,0,W,130);
g.fillStyle='#6a8a5a';g.beginPath();g.moveTo(0,130);for(let x=0;x<=W;x+=60)g.lineTo(x,108+Math.sin(x/130)*10);g.lineTo(W,130);g.fill();
g.fillStyle='#a8303a';g.fillRect(720,92,60,30);g.fillStyle='#4a2a2a';g.beginPath();g.moveTo(714,94);g.lineTo(750,72);g.lineTo(786,94);g.fill();g.fillStyle='#f3ece0';g.font='600 13px Rubik';g.textAlign='center';g.fillText('Hauge',750,138);
g.fillStyle='#b08a5a';g.fillRect(0,130,W,280);const off=(p.t*156)%40;
ROWS.forEach((y,i)=>{g.fillStyle=i%2?'#a8814f':'#b48c5a';g.fillRect(0,y-22,W,45);g.fillStyle='rgba(90,120,60,.6)';for(let x=-off;x<W;x+=40){g.fillRect(x+(i*13)%40,y-6,3,6)}});
g.strokeStyle='#4a3020';g.lineWidth=16;g.beginPath();p.trail.forEach((y,i)=>{const x=258-i*2.6;i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke();g.strokeStyle='#6a4428';g.lineWidth=4;g.stroke();
p.stones.forEach(s=>{g.fillStyle='#8d8f8a';g.beginPath();g.ellipse(s.x,ROWS[s.row]+2,16,11,0,0,7);g.fill();g.fillStyle='#a8aaa5';g.beginPath();g.ellipse(s.x-4,ROWS[s.row]-2,8,5,0,0,7);g.fill()});
const y=p.y+12,sc=0.42+p.row*0.03;drawHorse(360,y,sc,tt/6);g.strokeStyle='#6a4428';g.lineWidth=4;g.beginPath();g.moveTo(270,y-30);g.lineTo(345,y-24);g.stroke();g.strokeStyle='#3a2a1a';g.lineWidth=5;g.beginPath();g.moveTo(240,y-48);g.lineTo(270,y-6);g.lineTo(290,y-4);g.stroke();
drawHauge(232,y,0.5+p.row*0.02,{walk:tt/7,sing:p.notes&&p.notes.some(n=>n.st===1&&Math.abs(n.t-(now()-p.t0))<0.4),arms:4});
const R=p.R||40;g.save();const lg=g.createRadialGradient(p.lx,p.ly,0,p.lx,p.ly,R);lg.addColorStop(0,'rgba(255,248,210,.85)');lg.addColorStop(0.6,'rgba(255,230,150,.35)');lg.addColorStop(1,'rgba(255,230,150,0)');g.fillStyle=lg;g.beginPath();g.arc(p.lx,p.ly,R,0,7);g.fill();
g.fillStyle='rgba(255,240,190,.18)';g.beginPath();g.moveTo(p.lx-R*0.35,0);g.lineTo(p.lx+R*0.35,0);g.lineTo(p.lx+R*0.2,p.ly);g.lineTo(p.lx-R*0.2,p.ly);g.fill();g.restore();
if(p.done){g.fillStyle=`rgba(255,246,214,${Math.min(0.92,p.done/80)})`;g.fillRect(0,0,W,H);g.font='400 46px Shrikhand,Georgia';g.textAlign='center';g.fillStyle='#7a4a1a';g.globalAlpha=Math.min(1,p.done/60);g.fillText('Ja, Herre – jeg går!',W/2,240);g.globalAlpha=1}
g.fillStyle='rgba(30,18,10,.85)';g.fillRect(0,420,W,120);g.fillStyle='#f3e2b8';g.fillRect(120,440,3,70);g.font='600 15px Rubik';g.textAlign='left';g.fillStyle='#d9c6a8';g.fillText('«Jesus, din søte forening å smake» – trykk mellomrom når tonen treffer streken',140,436);
const st=now()-p.t0;p.notes.forEach(n=>{if(n.st)return;const x=120+(n.t-st)*240;if(x>W+20||x<60)return;const yy=505-((n.m-62)*3.4);g.fillStyle='#ffd98a';g.beginPath();g.ellipse(x,yy,10,7,-0.3,0,7);g.fill();g.fillRect(x+8,yy-30,2.5,30)});
p.fb.forEach(f=>{g.globalAlpha=f.life/40;g.font='800 18px Rubik';g.fillStyle=f.c;g.textAlign='left';g.fillText(f.q,30,470-(40-f.life)*0.6)});g.globalAlpha=1;
g.fillStyle='rgba(30,18,10,.8)';g.beginPath();g.roundRect(14,14,330,78,12);g.fill();g.font='800 20px Rubik';g.fillStyle='#fff';g.textAlign='left';g.fillText('Poeng '+p.score,28,42);g.font='600 15px Rubik';g.fillStyle='#e8d8bc';g.fillText('Kallet',28,72);g.fillStyle='#3a2410';g.fillRect(90,62,240,12);g.fillStyle=p.call>75?'#fff2b8':'#f0c060';g.fillRect(90,62,2.4*p.call,12);
if(p.inL&&!p.done){g.font='800 18px Rubik';g.fillStyle='#fff8d8';g.textAlign='center';g.fillText('Kom deg ut av lyset!',300,p.y-90)}}
/* --- H2: walking & knitting --- */
const TOWNS=[['Fredrikstad',0],['Christiania',1700],['Bergen',3600],['Trondheim',5600],['Tromsø',7800]],ITEMS=[['strømpe','#b8322a'],['vott','#3a5a9a'],['lue','#5a8a3a']],WGOAL=8400;
function startWalk(){hide();scene='walk';view='walk';audio();setTouch([['Hopp','arrowup'],['J','j','alt'],['K','k','alt']]);WK={x:0,vy:0,y:440,spd:4,st:0,item:0,items:[],last:null,obs:[],spawn:120,trip:0,score:0,town:0,done:0}}
function knit(k){const w=WK;if(!w||w.done)return;const s=k==='j'?'j':k==='k'?'k':null;if(!s)return;if(s!==w.last&&!w.trip){w.st++;w.score+=5;if(w.st%2===0)blip(1400,0.03,'square',0.02);if(w.st>=30){w.items.push(ITEMS[w.item%3]);pop(260,300,'Ferdig '+ITEMS[w.item%3][0]+'!','#ffd98a');w.score+=250;w.item++;w.st=0;blip(880,0.15,'triangle')}}w.last=s}
function jump(){const w=WK;if(w&&w.y>=440&&!w.done){w.vy=-13;blip(300,0.1,'triangle',0.05)}}
function stepWalk(){const w=WK;if(w.done){w.done++;if(w.done>90)finishWalk();return}
const sp=w.trip>0?1.5:w.spd;if(w.trip>0)w.trip--;w.x+=sp;w.vy+=0.7;w.y=Math.min(440,w.y+w.vy);if(w.y>=440)w.vy=0;
if(--w.spawn<=0){w.obs.push({x:w.x+1000,t:Math.random()<0.4?'bekk':Math.random()<0.5?'stein':'gjerde'});w.spawn=80+Math.random()*90}
w.obs.forEach(o=>{const sx=o.x-w.x+260;if(!o.hit&&Math.abs(sx-260)<(o.t==='bekk'?34:22)&&w.y>425){o.hit=1;w.trip=50;w.st=Math.max(0,w.st-10);w.score=Math.max(0,w.score-50);pop(260,320,o.t==='bekk'?'Plask! Mistet masker':'Snublet! Mistet masker','#ff8a6a');blip(140,0.2,'sawtooth',0.08)}});w.obs=w.obs.filter(o=>o.x-w.x>-400);
const ti=TOWNS.findIndex((t,i)=>w.x>=t[1]&&(i===TOWNS.length-1||w.x<TOWNS[i+1][1]));if(ti>w.town){w.town=ti;w.score+=300;pop(480,200,'Forkynte i '+TOWNS[ti][0]+'!','#fff8d8',34);blip(523,0.2,'triangle')}
if(w.x>=WGOAL)w.done=1}
function finishWalk(){HG.walk=WK.score;window.__nlm&&window.__nlm('sambanditt-land-og-strand',WK.score);scene='wait';tGen.classList.remove('on');const n=WK.items.length;show(`<h2>Land og strand</h2><p>Fra Fredrikstad til Tromsø – til fots og med strikketøyet i gang hele veien. Hauge strikket ${n} plagg underveis.</p><p>Poeng: <b>${WK.score}</b></p>`,hStory?[['Bygg landet!',introBuild]]:[['Prøv igjen',startWalk],['Meny',menuHauge,'alt']])}
function drawWalk(){const w=WK||{x:0,y:440,st:0,items:[],obs:[],town:0,score:0,item:0},p=w.x/WGOAL;
const sky=g.createLinearGradient(0,0,0,300);sky.addColorStop(0,p>0.75?'#2a3a6a':'#7fb0d8');sky.addColorStop(1,p>0.75?'#a8b8d8':'#e8eee8');g.fillStyle=sky;g.fillRect(0,0,W,H);
if(p>0.75){g.fillStyle='rgba(140,255,190,.25)';g.beginPath();g.moveTo(0,60);g.bezierCurveTo(300,10,600,120,960,40);g.lineTo(960,90);g.bezierCurveTo(600,160,300,60,0,110);g.fill()}
const layer=(par,col,base,amp,step)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+step;x+=step){const wx=x+w.x*par;g.lineTo(x-(w.x*par)%step,base-Math.abs(Math.sin(Math.floor(wx/step)*1.7))*amp)}g.lineTo(W,H);g.fill()};
layer(0.15,p>0.5?'#e8eef4':'#8aa0b8',300,140,160);layer(0.35,'#5a7a5a',360,80,120);
g.fillStyle='#3a6a8a';g.fillRect(0,380,W,30);layer(0.7,'#4a6a3a',430,30,90);
g.fillStyle='#6a5a3a';g.fillRect(0,440,W,100);g.fillStyle='#7a6a48';g.fillRect(0,440,W,8);
TOWNS.forEach(t=>{const sx=t[1]-w.x+520;if(sx<-200||sx>W+200)return;g.fillStyle='#6a4428';g.fillRect(sx,360,8,80);g.fillStyle='#f3ece0';g.beginPath();g.roundRect(sx-70,330,150,40,6);g.fill();g.font='800 18px Rubik';g.fillStyle='#2b1d14';g.textAlign='center';g.fillText(t[0],sx+4,357);
for(let i=0;i<3;i++){const hx=sx+120+i*70;g.fillStyle=['#a82a22','#e8c070','#f1ece0'][i];g.fillRect(hx,400,54,40);g.fillStyle='#3a2a2a';g.beginPath();g.moveTo(hx-6,402);g.lineTo(hx+27,376);g.lineTo(hx+60,402);g.fill()}});
w.obs.forEach(o=>{const sx=o.x-w.x+260;if(o.t==='bekk'){g.fillStyle='#3a6a8a';g.fillRect(sx-30,440,60,100);g.fillStyle='rgba(255,255,255,.4)';g.fillRect(sx-20,450+Math.sin(tick/5)*3,40,3)}if(o.t==='stein'){g.fillStyle='#8d8f8a';g.beginPath();g.ellipse(sx,436,20,14,0,0,7);g.fill()}if(o.t==='gjerde'){g.fillStyle='#8a6a44';g.fillRect(sx-20,410,4,30);g.fillRect(sx+16,410,4,30);g.fillRect(sx-22,416,44,4);g.fillRect(sx-22,428,44,4)}});
drawHauge(260,w.y,0.72,{walk:w.y<440?0.8:w.x/9,knit:tick/3,prog:w.st/30,yarn:ITEMS[w.item%3][1]});
g.fillStyle='rgba(30,18,10,.8)';g.beginPath();g.roundRect(14,14,380,84,12);g.fill();g.font='800 20px Rubik';g.fillStyle='#fff';g.textAlign='left';g.fillText('Poeng '+w.score,28,42);g.font='600 15px Rubik';g.fillStyle='#e8d8bc';g.fillText('Strikker '+ITEMS[w.item%3][0]+': '+w.st+'/30 masker',28,66);g.fillText('Ferdige plagg: '+w.items.length,28,88);
g.fillStyle='#3a2410';g.fillRect(220,80,160,8);g.fillStyle='#ffd98a';g.fillRect(220,80,160*Math.min(1,p),8);g.fillText('Til Tromsø',300,74);
g.font='600 15px Rubik';g.textAlign='right';g.fillStyle='#2b1d14';g.fillText('J/K = strikk · ↑ = hopp',W-20,30)}
/* --- H3: building industry, chased --- */
const BORDER=[[470,482],[500,440],[505,380],[520,322],[560,272],[620,216],[680,166],[740,124],[800,98],[860,92],[905,70],[910,28]];
const NOR=[...BORDER,[860,24],[820,36],[762,76],[730,92],[700,128],[672,150],[650,182],[612,214],[575,240],[540,262],[505,276],[470,292],[430,302],[385,318],[340,332],[318,360],[306,396],[318,446],[350,478],[385,502],[420,494],[448,488]];
const SITES=[['Papirmølle',452,458,-1],['Kvern',482,430,1],['Sagbruk',420,392,1],['Saltkokeri',338,440,-1],['Handel i Bergen',338,352,-1],['Teglverk',522,290,1],['Fiskevær',724,116,-1]];
function inNor(x,y){let c=false;for(let i=0,j=NOR.length-1;i<NOR.length;j=i++){const[a,b]=NOR[i],[d,e]=NOR[j];if(((b>y)!==(e>y))&&(x<(d-a)*(y-b)/(e-b)+a))c=!c}return c}
function startBuild(){hide();scene='build';view='build';audio();setTouch([['◀','arrowleft'],['▲','arrowup'],['Bygg',' ','alt'],['▼','arrowdown'],['▶','arrowright']]);BD={x:430,y:440,built:SITES.map(()=>0),prog:0,cops:[{x:520,y:540,wait:180},{x:400,y:540,wait:240}],lives:3,stun:0,t:90,score:0,done:0,spawned:2,jail:0}}
function stepBuild(){const b=BD;if(b.done){b.done++;if(b.done>60)finishBuild();return}b.t-=1/60;
if(b.stun>0)b.stun--;else{let vx=(keys.arrowright||keys.d?1:0)-(keys.arrowleft||keys.a?1:0),vy=(keys.arrowdown||keys.s?1:0)-(keys.arrowup||keys.w?1:0);const n=Math.hypot(vx,vy)||1;const nx=b.x+vx/n*2.4,ny=b.y+vy/n*2.4;if(inNor(nx,ny)){b.x=nx;b.y=ny}else if(inNor(nx,b.y))b.x=nx;else if(inNor(b.x,ny))b.y=ny}
const si=SITES.findIndex((s,i)=>!b.built[i]&&Math.hypot(s[1]-b.x,s[2]-b.y)<18);b.at=si;
if(si>=0&&keys[' ']&&!b.stun){b.prog+=1/120;if(tick%12===0)blip(220+b.prog*400,0.05,'square',0.03);if(b.prog>=1){b.built[si]=1;b.prog=0;b.score+=600;pop(SITES[si][1],SITES[si][2]-20,SITES[si][0]+' i gang!','#ffd98a');blip(660,0.2,'triangle')}}else b.prog=Math.max(0,b.prog-0.02);
if(b.t<70&&b.spawned<3){b.cops.push({x:430,y:530});b.spawned++}if(b.t<45&&b.spawned<4){b.cops.push({x:520,y:530});b.spawned++}
b.cops.forEach((c,i)=>{if(c.wait>0){c.wait--;return}const dx=b.x-c.x,dy=b.y-c.y,d=Math.hypot(dx,dy)||1,sp=0.85+i*0.1+(90-b.t)*0.006;c.x+=dx/d*sp+Math.sin(tick/30+i)*0.3;c.y+=dy/d*sp;
if(d<14&&!b.stun){b.lives--;b.stun=90;b.jail++;b.score=Math.max(0,b.score-200);pop(b.x,b.y-24,'Arrestert! Konventikkelplakaten!','#ff8a6a');blip(110,0.5,'sawtooth',0.1);shakeT=10;b.cops.forEach((cc,k)=>{cc.x=300+k*80;cc.y=530;cc.wait=60})}});
if(b.built.every(v=>v)||b.t<=0||b.lives<=0){b.done=1;b.score+=Math.max(0,Math.round(b.t))*20}}
function finishBuild(){const b=BD,n=b.built.filter(v=>v).length;HG.build=b.score;window.__nlm&&window.__nlm('sambanditt-industri-og-lensmenn',b.score);scene='wait';tGen.classList.remove('on');
show(`<h2>${b.lives<=0?'Satt fast':n===SITES.length?'Hele landet i arbeid!':'Tiden er ute'}</h2><p>${n} av ${SITES.length} virksomheter kom i gang${b.jail?`, og Hauge ble arrestert ${b.jail} gang${b.jail>1?'er':''}`:''}. ${b.lives<=0?'I virkeligheten ble han arrestert mange ganger, og i 1804 ble han satt i fengsel i flere år.':'Lensmennene måtte gi opp – denne gangen.'}</p><p>Poeng: <b>${b.score}</b></p>`,hStory?[['Se sluttresultat',finalHauge]]:[['Prøv igjen',startBuild],['Meny',menuHauge,'alt']])}
function drawBuild(){const b=BD||{x:420,y:450,built:SITES.map(()=>0),cops:[],lives:3,t:90,score:0,prog:0};
g.fillStyle='#2f6f9a';g.fillRect(0,0,W,H);g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=2;for(let y=20;y<H;y+=36){g.beginPath();for(let x=0;x<=W;x+=30)g.lineTo(x,y+Math.sin(x/50+tick/40+y)*3);g.stroke()}
g.fillStyle='#c8b88a';g.beginPath();g.moveTo(470,540);BORDER.forEach(p=>g.lineTo(p[0],p[1]));g.lineTo(960,28);g.lineTo(960,540);g.closePath();g.fill();g.font='600 15px Rubik';g.fillStyle='#6a5a3a';g.textAlign='center';g.fillText('Sverige',700,380);g.fillText('↓ mot Danmark',470,530);
g.fillStyle='#8ab06a';g.beginPath();NOR.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.strokeStyle='#4a6a3a';g.lineWidth=3;g.stroke();
SITES.forEach((s,i)=>{const done=b.built[i];g.fillStyle=done?'#b8322a':'#f3ece0';g.strokeStyle='#2b1d14';g.lineWidth=2;g.beginPath();g.roundRect(s[1]-9,s[2]-9,18,18,4);g.fill();g.stroke();
if(done){g.fillStyle='rgba(220,220,220,.7)';for(let k=0;k<3;k++){g.beginPath();g.arc(s[1]+4+k*3,s[2]-14-k*8-((tick/2+k*10)%20)*0.4,4+k*2,0,7);g.fill()}}
g.font='600 14px Rubik';g.textAlign=s[3]<0?'right':'left';g.lineWidth=4;g.strokeStyle='rgba(20,40,60,.8)';g.strokeText(s[0],s[1]+s[3]*14,s[2]+5);g.fillStyle='#fff';g.fillText(s[0],s[1]+s[3]*14,s[2]+5)});
b.cops.forEach(c=>{g.fillStyle='#b8322a';g.beginPath();g.arc(c.x,c.y,9,0,7);g.fill();g.fillStyle='#1d1a20';g.beginPath();g.moveTo(c.x-11,c.y-7);g.lineTo(c.x,c.y-16);g.lineTo(c.x+11,c.y-7);g.fill();g.fillStyle='#f3ece0';g.fillRect(c.x-6,c.y-1,12,3)});
g.save();if(b.stun>0)g.globalAlpha=0.5;g.fillStyle='#5c5042';g.beginPath();g.arc(b.x,b.y,9,0,7);g.fill();g.fillStyle='#7a5530';g.beginPath();g.arc(b.x,b.y-6,7,0,7);g.fill();g.restore();
if(b.at>=0&&b.at!==undefined){g.strokeStyle='#ffd98a';g.lineWidth=4;g.beginPath();g.arc(b.x,b.y,18,-Math.PI/2,-Math.PI/2+b.prog*Math.PI*2);g.stroke();g.font='800 14px Rubik';g.fillStyle='#ffd98a';g.textAlign='center';g.fillText('Hold mellomrom for å bygge',b.x,b.y+34)}
g.fillStyle='rgba(30,18,10,.8)';g.beginPath();g.roundRect(14,14,300,92,12);g.fill();g.font='800 20px Rubik';g.fillStyle='#fff';g.textAlign='left';g.fillText('Poeng '+b.score,28,42);g.font='600 15px Rubik';g.fillStyle='#e8d8bc';g.fillText('Bygget: '+b.built.filter(v=>v).length+'/'+SITES.length+'   Frihet: '+'♥'.repeat(Math.max(0,b.lives)),28,68);g.fillText('Tid igjen: '+Math.max(0,Math.ceil(b.t))+' s',28,92);
g.textAlign='right';g.fillStyle='#fff';g.font='600 14px Rubik';g.fillText('Røde = lensmenn',W-20,24)}
/* --- Hauge menus --- */
let hStory=false;
function menuLuther(){scene='menu';view='title';tGen.classList.remove('on');show('<h2>Martin Luther</h2><p>Juli 1505. Jusstudenten Martin Luther er på vei gjennom skogen da uværet slår til. Be til den hellige Anna, bli munk, slåss med djevelen, spill luta på tavernaen, ta et oppgjør med Johann Tetzel, spikre tesene på kirkedøra – og spar opp til reisen til Roma.</p><p style="font-size:.9em;opacity:.85">Piltaster/WASD gå · Shift løp · E gjør noe · dra for kamera · Esc meny</p>',[['Start eventyret (3D)',startLuther],...(ONLY?ekstra():[['Bytt karakter',menu,'alt']])])}
function startLuther(){hide();scene='lu';view='title';tGen.classList.remove('on');tDrive.classList.remove('on');tDevil.classList.remove('on');audio();
const ok=window.Luther&&window.Luther.start(r=>{scene='wait';view='title';show(`<h2>Martin Luther</h2><p>${r.quests} av 8 oppdrag fullført.</p><p>Poeng: <b>${r.score}</b></p>`,[['Spill igjen',startLuther],[BYTT,menu,'alt']])},document.querySelector('.screen'));
if(!ok){scene='wait';show('<h2>Ingen 3D</h2><p>Nettleseren din støtter ikke WebGL, så Luther-eventyret kan ikke startes her.</p>',[[BYTT,menu]])}}
function menuHauge(){scene='menu';view='plow';PL=null;tGen.classList.remove('on');show('<h2>Hans Nielsen Hauge</h2><p>Bondesønn fra Rolvsøy, lekpredikant og gründer. Pløy jorda, gå landet rundt med strikketøyet og bygg opp næringsliv – mens lensmennene jager deg.</p>',[['Start historien',()=>{hStory=true;HG={plow:null,walk:null,build:null};introK3()}],['1 · Kallet (3D)',()=>{hStory=false;introK3()},'alt'],['2 · Land og strand',()=>{hStory=false;introWalk()},'alt'],['3 · Industri og lensmenn',()=>{hStory=false;introBuild()},'alt'],['Ekstra · Pløyingen (2D)',()=>{hStory=false;introPlow()},'alt'],...(ONLY?ekstra():[['Bytt karakter',menu,'alt']])])}
function introK3(){view='title';show('<h2>Kallet</h2><p>Rolvsøy, 5. april 1796 – nå i 3D. Hauge pløyer med hest og plog og synger «Jesus, din søte forening å smake». En engel følger etter, og etter hvert kommer det flere. Jo nærmere de er, desto mer fylles kallet. Til slutt må du gi etter.</p><p class="small">← → styr · ↑ kjør · ↓ brems · mellomrom = syng (gir poeng, men englene hører deg)</p>',[['Begynn å pløye',startK3]])}
function startK3(){hide();scene='k3';tGen.classList.remove('on');audio();const ok=window.Kallet&&window.Kallet.start(r=>{HG.plow=r.score;scene='wait';view='title';show(`<h2>Ja, Herre – jeg går!</h2><p>Hauge holdt kallet unna i ${r.t} sekunder, pløyde ${r.plowed} % av jordet og sang ${r.sung} toner. Til slutt var det ${r.angels} engler rundt ham.</p><p>Poeng: <b>${r.score}</b></p>`,hStory?[['Ut på vandring',introWalk]]:[['Pløy igjen',startK3],['Meny',menuHauge,'alt']])});
if(!ok){scene='wait';show('<h2>Ingen 3D</h2><p>Nettleseren din støtter ikke WebGL. Du kan spille pløyingen i 2D i stedet.</p>',[['Pløyingen (2D)',introPlow],['Meny',menuHauge,'alt']])}}
function introPlow(){view='plow';PL=null;show('<h2>5. april 1796</h2><p>Hauge pløyer på farsgården på Rolvsøy og synger «Jesus, din søte forening å smake». Men et lys kommer nærmere og nærmere – kallet fra Gud. Hold deg unna så lenge du kan. Til slutt må du gi etter.</p><p class="small">↑ ↓ bytt fure · mellomrom = syng · unngå steiner og lyset</p>',[['Begynn å pløye',startPlow]])}
function introWalk(){view='walk';WK=null;show('<h2>Land og strand</h2><p>Hauge reiste stort sett til fots – og strikket mens han gikk. Strikk ved å veksle mellom J og K, og hopp over bekker, steiner og gjerder med ↑.</p><p class="small">J/K strikk · ↑ hopp</p>',[['Gå!',startWalk]])}
function introBuild(){view='build';BD=null;show('<h2>Industri og lensmenn</h2><p>Hauge startet næringsvirksomhet over hele landet. Men konventikkelplakaten forbød religiøse møter uten prest, og lensmennene i Danmark-Norge er på jakt etter ham. Bygg så mye du kan – og ikke bli tatt!</p><p class="small">Piltaster = gå · hold mellomrom ved et anlegg for å bygge</p>',[['Kom i gang',startBuild]])}
function finalHauge(){const sum=(HG.plow||0)+(HG.walk||0)+(HG.build||0);window.__nlm&&window.__nlm('sambanditt-hauge-totalt',sum);const t=sum>12000?'Norges flittigste lekpredikant':sum>8000?'Gründer med strikketøy':sum>4000?'Haugianer på vandring':'Bondegutt fra Rolvsøy';scene='wait';
show(`<h2>Hans Nielsen Hauge</h2><p>Pløyingen: <b>${HG.plow||0}</b> · Land og strand: <b>${HG.walk||0}</b> · Industri: <b>${HG.build||0}</b></p><p style="font-size:24px">Totalt <b>${sum.toLocaleString('nb-NO')}</b></p><p>Tittel: <b>${t}</b></p>`,[['Spill igjen',()=>{hStory=true;HG={plow:null,walk:null,build:null};introK3()}],[BYTT,menu,'alt']])}

/* ---------- final ---------- */
function final(){const sum=(total.drive||0)+(total.church||0)+(total.devil||0);window.__nlm&&window.__nlm('sambanditt-aage-totalt',sum);const t=sum>25000?'Herrens glade trubadur':sum>15000?'Bedehusets ubestridte spillemann':sum>8000?'Folkekjær forkynner med fart':sum>4000?'Trofast trekkspiller':'Lovende søndagsskolemusikant';
scene='wait';show(`<h2>Aage Samulesen</h2><p>Kjøreturen: <b>${total.drive||0}</b> · Bedehuset: <b>${total.church||0}</b> · Djevelen: <b>${total.devil||0}</b></p><p style="font-size:24px">Totalt <b>${sum.toLocaleString('nb-NO')}</b></p><p>Tittel: <b>${t}</b></p>`,[['Spill igjen',()=>{story=true;total={drive:null,church:null,devil:null};introDrive()}],['Meny',menu,'alt']])}
/* ---------- title scene ---------- */
function drawTitle(){const sg=g.createLinearGradient(0,0,0,H);sg.addColorStop(0,'#2a3566');sg.addColorStop(0.6,'#d8784a');sg.addColorStop(1,'#f0c070');g.fillStyle=sg;g.fillRect(0,0,W,H);
g.fillStyle='#3a5a2a';g.beginPath();g.moveTo(0,H);g.lineTo(0,360);for(let x=0;x<=W;x+=60)g.lineTo(x,360+Math.sin(x/120)*18);g.lineTo(W,H);g.fill();
g.fillStyle='#2a4a6a';g.fillRect(0,400,W,30);drawBedehus(700,330);drawCar(260+Math.sin(tick/40)*6,440,6)}
/* ---------- loop ---------- */
let lastT=performance.now(),acc=0;
function loop(nw){acc+=Math.min(100,nw-lastT);lastT=nw;while(acc>=1000/60){if(!window.__paused)step();acc-=1000/60}draw();requestAnimationFrame(loop)}
function step(){tick++;if(scene==='drive')stepDrive();if(scene==='church')stepChurch();if(scene==='devil')stepDevil();if(scene==='plow')stepPlow();if(scene==='walk')stepWalk();if(scene==='build')stepBuild();pk={...keys};popups.forEach(p=>{p.life--;p.y-=0.8});popups=popups.filter(p=>p.life>0);if(shakeT>0)shakeT--}
function draw(){g.save();if(shakeT)g.translate((Math.random()-0.5)*shakeT,(Math.random()-0.5)*shakeT);
if(view==='drive'&&D)drawDrive();else if(view==='church'&&C)drawChurch();else if(view==='devil'&&V)drawDevil();else if(view==='plow')drawPlow();else if(view==='walk')drawWalk();else if(view==='build')drawBuild();else drawTitle();
popups.forEach(p=>{g.globalAlpha=Math.min(1,p.life/20);g.font=`800 ${p.s*0.8}px Rubik,sans-serif`;g.textAlign='center';g.lineWidth=5;g.strokeStyle='#2b1206';g.strokeText(p.t,p.x,p.y);g.fillStyle=p.c;g.fillText(p.t,p.x,p.y)});g.globalAlpha=1;g.restore()}
menu();requestAnimationFrame(loop);
}
