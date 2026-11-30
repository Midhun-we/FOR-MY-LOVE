(() => {
const $=id=>document.getElementById(id);
const begin=$('beginButton'),experience=$('experience'),finalBtn=$('heartReveal'),finale=$('finale');
begin?.addEventListener('click',()=>{experience.scrollIntoView({behavior:'smooth'});});
function closeFinal(){finale.classList.remove('open');finale.setAttribute('aria-hidden','true');}
finalBtn?.addEventListener('click',()=>{finale.classList.add('open');finale.setAttribute('aria-hidden','false');launchBurst(innerWidth/2,innerHeight/2);});
$('finaleClose')?.addEventListener('click',closeFinal);$('closeFinale')?.addEventListener('click',closeFinal);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeFinal();});
const birth=new Date(2005,11,5,0,0,0);
function tick(){let s=Math.max(0,Math.floor((Date.now()-birth.getTime())/1000));const d=Math.floor(s/86400);s%=86400;const h=Math.floor(s/3600);s%=3600;const m=Math.floor(s/60);const sec=s%60;const clock=$('elapseClock');if(clock)clock.innerHTML=[[''+d,'DAYS'],[String(h).padStart(2,'0'),'HOURS'],[String(m).padStart(2,'0'),'MINUTES'],[String(sec).padStart(2,'0'),'SECONDS']].map(([v,l])=>'<div><strong>'+v+'</strong><span>'+l+'</span></div>').join('');}
tick();setInterval(tick,1000);
// A gentle, original ambient tone. Browsers require a user gesture before audio starts.
let audioCtx=null,osc=null,gain=null,playing=false;
const soundButton=$('soundToggle'),soundLabel=$('soundLabel');
function startSound(){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audioCtx=audioCtx||new AC();if(audioCtx.state==='suspended')audioCtx.resume();osc=audioCtx.createOscillator();const overtone=audioCtx.createOscillator();gain=audioCtx.createGain();const g2=audioCtx.createGain();osc.type='sine';overtone.type='sine';osc.frequency.value=174.61;overtone.frequency.value=261.63;gain.gain.value=.018;g2.gain.value=.006;osc.connect(gain);overtone.connect(g2);gain.connect(audioCtx.destination);g2.connect(audioCtx.destination);osc.start();overtone.start();playing=true;soundLabel.textContent='Sound on';}
function stopSound(){if(osc){osc.stop();osc=null;}if(audioCtx)audioCtx.close().catch(()=>{});audioCtx=null;playing=false;soundLabel.textContent='Sound off';}
soundButton?.addEventListener('click',()=>playing?stopSound():startSound());
// Bloom garden illustration.
const canvas=$('garden'),ctx=canvas?.getContext('2d');let blooms=[];
function resizeGarden(){if(!canvas||!ctx)return;const r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);canvas.width=r.width*dpr;canvas.height=r.height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);blooms=[];for(let i=0;i<13;i++)blooms.push({x:r.width*(.12+Math.random()*.76),y:r.height*(.35+Math.random()*.5),size:7+Math.random()*9,hue:335+Math.random()*25,phase:Math.random()*6.28});}
function drawGarden(t){if(!ctx||!canvas)return;const w=canvas.clientWidth,h=canvas.clientHeight;ctx.clearRect(0,0,w,h);blooms.forEach(b=>{const sway=Math.sin(t*.0005+b.phase)*3;ctx.strokeStyle='rgba(105,157,120,.62)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(b.x,h+8);ctx.quadraticCurveTo(b.x+sway,b.y+22,b.x+sway,b.y);ctx.stroke();ctx.fillStyle='rgba(105,157,120,.7)';ctx.beginPath();ctx.ellipse(b.x-7+sway,b.y+25,8,3,-.5,0,Math.PI*2);ctx.fill();for(let p=0;p<8;p++){const a=p*Math.PI/4;ctx.beginPath();ctx.ellipse(b.x+sway+Math.cos(a)*b.size*.72,b.y+Math.sin(a)*b.size*.72,b.size*.45,b.size*.8,a,0,Math.PI*2);ctx.fillStyle='hsla('+b.hue+',75%,72%,.82)';ctx.fill();}ctx.beginPath();ctx.arc(b.x+sway,b.y,3.2,0,Math.PI*2);ctx.fillStyle='#f6d18e';ctx.fill();});requestAnimationFrame(drawGarden);}
if(canvas){resizeGarden();new ResizeObserver(resizeGarden).observe(canvas);requestAnimationFrame(drawGarden);}
// Soft celebratory sparkles only when the final heart is opened.
const fw=$('fireworks'),fctx=fw?.getContext('2d');let particles=[];
function resizeFireworks(){if(!fw)return;fw.width=innerWidth*devicePixelRatio;fw.height=innerHeight*devicePixelRatio;fctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);}
function launchBurst(x,y){for(let i=0;i<85;i++){const a=Math.random()*Math.PI*2,s=1+Math.random()*4;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:50+Math.random()*35,h:330+Math.random()*45,r:1+Math.random()*2});}}
function animate(){if(!fctx)return;fctx.clearRect(0,0,innerWidth,innerHeight);particles=particles.filter(p=>p.life>0);particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.vx*=.99;p.life--;fctx.globalAlpha=Math.max(0,p.life/80);fctx.fillStyle='hsl('+p.h+',90%,75%)';fctx.beginPath();fctx.arc(p.x,p.y,p.r,0,Math.PI*2);fctx.fill();});fctx.globalAlpha=1;requestAnimationFrame(animate);}
if(fw){resizeFireworks();addEventListener('resize',resizeFireworks);animate();}
})();