/* Archana's birthday experience — original heart garden, refined for mobile. */
(function(){
"use strict";
var $window=$(window),gardenCtx,gardenCanvas,garden,$loveHeart,offsetX=0,offsetY=0;
var clientWidth=0,clientHeight=0,heartStarted=false;
function setupGarden(){
 $loveHeart=$("#loveHeart");gardenCanvas=$("#garden")[0];if(!gardenCanvas)return;
 var box=$loveHeart[0].getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
 gardenCanvas.width=Math.max(1,Math.round(box.width*dpr));gardenCanvas.height=Math.max(1,Math.round(box.height*dpr));
 gardenCtx=gardenCanvas.getContext("2d");gardenCtx.setTransform(dpr,0,0,dpr,0,0);gardenCtx.globalCompositeOperation="lighter";
 garden=new Garden(gardenCtx,gardenCanvas);offsetX=box.width/2;offsetY=box.height/2-25;
 
}
$(function(){
 clientWidth=$window.width();clientHeight=$window.height();setupGarden();\n // Start the flower-heart only when she scrolls down to its section.\n var gardenSection=document.querySelector("#birthday-note");\n if(gardenSection&&"IntersectionObserver" in window){var gardenObserver=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting&&!heartStarted){heartStarted=true;$(".garden-wrap").addClass("garden-awake");startHeartAnimation();gardenObserver.unobserve(entry.target);}});},{threshold:.28});gardenObserver.observe(gardenSection);}else{heartStarted=true;startHeartAnimation();}\n // Bring each chapter into view gently as the page scrolls.\n var revealTargets=document.querySelectorAll(".letter-card,.final-section");\n revealTargets.forEach(function(el){el.classList.add("reveal-on-scroll");});\n if("IntersectionObserver" in window){var revealObserver=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target);}});},{threshold:.16});revealTargets.forEach(function(el){revealObserver.observe(el);});}else{revealTargets.forEach(function(el){el.classList.add("is-visible");});}
 setInterval(function(){if(garden)garden.render();},Garden.options.growSpeed);
 var together=new Date(2005,11,5,0,0,0);timeElapse(together);setInterval(function(){timeElapse(together);},1000);
 $("#code").typewriter();
});
$(window).on("resize",function(){var w=$window.width(),h=$window.height();if(Math.abs(w-clientWidth)>80||Math.abs(h-clientHeight)>180){clientWidth=w;clientHeight=h;setupGarden();}});
function getHeartPoint(c){var b=c/Math.PI,a=19.5*(16*Math.pow(Math.sin(b),3)),d=-20*(13*Math.cos(b)-5*Math.cos(2*b)-2*Math.cos(3*b)-Math.cos(4*b));return[offsetX+a,offsetY+d];}
function startHeartAnimation(){if(!garden)return;var angle=0,points=[];var timer=setInterval(function(){var point=getHeartPoint(angle),free=true;for(var i=0;i<points.length;i++){var p=points[i],dist=Math.hypot(p[0]-point[0],p[1]-point[1]);if(dist<Garden.options.bloomRadius.max*1.3){free=false;break;}}if(free){points.push(point);garden.createRandomBloom(point[0],point[1]);}if(angle>=30){clearInterval(timer);showMessages();}else angle+=.2;},42);}
$.fn.typewriter=function(){return this.each(function(){var el=$(this),html=el.html(),i=0;el.html("");var timer=setInterval(function(){var ch=html.substr(i,1);if(ch==="<")i=html.indexOf(">",i)+1;else i++;el.html(html.substring(0,i)+(i%2?"_":""));if(i>=html.length)clearInterval(timer);},34);});};
function timeElapse(date){var seconds=Math.max(0,Math.floor((Date.now()-date.getTime())/1000)),days=Math.floor(seconds/86400);seconds%=86400;var hours=String(Math.floor(seconds/3600)).padStart(2,"0");seconds%=3600;var minutes=String(Math.floor(seconds/60)).padStart(2,"0");var secs=String(seconds%60).padStart(2,"0");$("#elapseClock").text(days+" days · "+hours+":"+minutes+":"+secs);}
function showMessages(){$("#messages").css("opacity","1");setTimeout(function(){$("#loveu").css("opacity","1");},2300);}
window.startHeartAnimation=startHeartAnimation;
var finale=$("#finale"),fireworkCanvas=$("#fireworks")[0],ctx=fireworkCanvas&&fireworkCanvas.getContext("2d"),particles=[],raf=0;
function resizeFireworks(){if(!fireworkCanvas)return;var dpr=Math.min(devicePixelRatio||1,2);fireworkCanvas.width=innerWidth*dpr;fireworkCanvas.height=innerHeight*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
function burst(x,y){for(var i=0;i<105;i++){var a=Math.PI*2*i/105,s=1.2+Math.random()*4.1;particles.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:48+Math.random()*38,h:330+Math.random()*42,r:1+Math.random()*2});}}
function animate(){if(!ctx)return;ctx.clearRect(0,0,innerWidth,innerHeight);particles=particles.filter(function(p){return p.life>0;});particles.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.vx*=.99;p.life--;ctx.globalAlpha=Math.max(0,p.life/85);ctx.fillStyle="hsl("+p.h+",88%,78%)";ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();});ctx.globalAlpha=1;if(particles.length)raf=requestAnimationFrame(animate);else raf=0;}
function openFinale(){finale.addClass("open").attr("aria-hidden","false");resizeFireworks();burst(innerWidth/2,innerHeight/2);if(!raf)animate();}
function closeFinale(){finale.removeClass("open").attr("aria-hidden","true");particles=[];if(raf)cancelAnimationFrame(raf);raf=0;if(ctx)ctx.clearRect(0,0,innerWidth,innerHeight);}
$("#heartReveal").on("click",openFinale);$("#finaleClose,#closeFinale").on("click",closeFinale);$(document).on("keydown",function(e){if(e.key==="Escape")closeFinale();});$(window).on("resize",resizeFireworks);
var audio=null,oscillators=[],soundOn=false;
function soundStart(){var AudioContext=window.AudioContext||window.webkitAudioContext;if(!AudioContext)return;audio=new AudioContext();var master=audio.createGain();master.gain.value=.035;master.connect(audio.destination);[174.61,261.63,349.23].forEach(function(freq,i){var osc=audio.createOscillator(),gain=audio.createGain();osc.type="sine";osc.frequency.value=freq;gain.gain.value=i===0?1:.32;osc.connect(gain);gain.connect(master);osc.start();oscillators.push(osc);});soundOn=true;$("#soundLabel").text("SOUND ON");$("#soundToggle").attr("aria-pressed","true");}
function soundStop(){oscillators.forEach(function(o){try{o.stop();}catch(e){}});oscillators=[];if(audio){audio.close();audio=null;}soundOn=false;$("#soundLabel").text("SOUND OFF");$("#soundToggle").attr("aria-pressed","false");}
$("#soundToggle").on("click",function(){if(soundOn)soundStop();else soundStart();});
})();