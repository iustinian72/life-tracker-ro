'use strict';
/* Try it: answer five questions, launch, skip a year. Drawn small and enlarged, in the pixels of the app. */
(()=>{const box=document.getElementById('go'),D=JSON.parse(document.getElementById('say').textContent),c=box.querySelector('canvas'),g=c.getContext('2d'),$=i=>document.getElementById(i),q=$('q'),note=$('n'),picks=$('picks'),fuel=$('fuel'),year=$('year'),lang=document.documentElement.lang,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const HOURS=[0,24,72,150,250,380,540,730,950,1200,1480,1790,2130,2500,2900,3330,3800,4300,4850,5450,6100,6900,7900,8760],SW=100,SH=116,cl=(v,a,b)=>Math.min(b,Math.max(a,v)),num=v=>Math.round(v).toLocaleString(lang),ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
const load=s=>{const i=new Image;i.src=s;return i},ship=load(box.dataset.ship),earth=load(box.dataset.earth),moon=load(box.dataset.moon);
let W,H,k,S=[],hull=0,mode='ask',t0=0,step=0,low=false,shake=0,flash=0,raf=0,last=0,seen=true,lit=0,sd=11;const r=()=>(sd=sd*16807%2147483647)/2147483647;
function size(){k=Math.max(3,Math.round(box.clientHeight/215));W=Math.ceil(box.clientWidth/k);H=Math.ceil(box.clientHeight/k);c.width=W;c.height=H;c.style.width=W*k+'px';c.style.height=H*k+'px';sd=11;S=Array.from({length:W*H/150|0},()=>[r()*W,r()*H,.3+r()*r()*1.6,r()])}
function say(a,b=''){q.textContent=a;note.textContent=b;if(!calm)q.animate([{opacity:0,transform:'translateY(14px)'},{}],{duration:420,easing:'cubic-bezier(.16,.84,.3,1)'})}
function put(l){picks.replaceChildren(...l.map(([t,f,hot])=>{const b=document.createElement(typeof f==='string'?'a':'button');if(typeof f==='string')b.href=f;else{b.type='button';b.onclick=f}b.textContent=t;if(hot)b.className='hot';return b}))}
const focus=()=>{const b=picks.firstElementChild;if(b)b.focus({preventScroll:true})};
function ask(){const[a,l]=D.q[step];say(a);put(l.map((t,i)=>[t,()=>{if(step===0)low=i<2;fuel.children[step].className='on';shake=performance.now();step++;step<5?ask():ready();focus()}]))}
function ready(){say(D.ready);put([[D.launch,launch,1]])}
function launch(){mode='fly';t0=performance.now();put([]);fuel.hidden=true;say('0',D.km);flash=t0}
function landed(){mode='day';hull=1;flash=performance.now();q.textContent=num(6407);note.textContent=D.km+'. '+(low?D.hard:D.fine);put([[D.skip,skip,1],[D.again,reset]]);focus()}
function skip(){mode='year';t0=performance.now();put([]);year.hidden=false;lit=0;year.replaceChildren(...Array.from({length:365},()=>document.createElement('i')));say(D.day+' 1',D.names[1])}
function end(){mode='end';hull=23;year.hidden=true;flash=performance.now();say(D.end,D.found);put([[D.get,'../#get',1],[D.again,reset]]);focus()}
function reset(){mode='ask';hull=0;step=0;low=false;year.hidden=true;fuel.hidden=false;[...fuel.children].forEach(i=>i.className='');ask();focus()}
function flame(ox,oy,s,p,t){const f=Math.floor(t/70)%6,L=s*p,hot=['#FFFBE6','#FFE27A','#FFB02E','#FF6A3D','#C93A1E'];for(let y=0;y<L;y++){const u=y/L,w=(u<.12?s*.05+u*s*.3:s*.085*(1-u)**.65)*(1+.14*Math.sin(f*2.1+y*.6));for(let x=-Math.ceil(w);x<=w;x++){const d=Math.abs(x)/Math.max(w,.6),h=d*.6+u*.62+((x*7+y*13+f*5)%5-2)*.04;if(d>1||u>.68&&(x*3+y*5+f*7)%4===0)continue;g.fillStyle=hot[cl(h*5|0,0,4)];g.fillRect(Math.round(ox+x),Math.round(oy+y),1,1)}}}
function paint(t){g.imageSmoothingEnabled=false;g.fillStyle='#05070C';g.fillRect(0,0,W,H);const e=(t-t0)/1000;let speed=.06,up=0,burn=.12+.05*step,far=0;
if(mode==='fly'){const p=cl(e/(calm?.6:4.2),0,1);far=ease(p);speed=.2+Math.sin(p*Math.PI)*9;burn=.35+Math.sin(p*Math.PI)*.75;up=Math.sin(p*Math.PI)*H*.05;q.textContent=num(6407*far);if(p>=1)landed()}
else if(mode==='day'){far=1;speed=.5;burn=.3}
else if(mode==='year'){const p=cl(e/(calm?1:11),0,1),d=Math.max(1,Math.round(365*p));far=1+p*4;speed=4+p*12;burn=.55+p*.5;for(;lit<d;lit++)year.children[lit].style.background=['#5A2A1C','#A8432A','#FF6A3D','#FFB03A'][cl((Math.sin(lit*.21)+Math.sin(lit*1.7)*.8+1.9)*1.05|0,0,3)];let h=0;while(h<23&&HOURS[h+1]<=d*24)h++;if(h!==hull&&h>hull){hull=h;flash=t;note.textContent=D.names[h]}q.textContent=D.day+' '+d;if(p>=1)end()}
else if(mode==='end'){far=5;speed=1.2;burn=.7}
if(calm)speed=0;S.forEach(z=>{z[1]+=z[2]*speed;if(z[1]>H){z[1]=-2;z[0]=r()*W}g.fillStyle=`rgba(255,255,255,${.2+.6*z[3]})`;g.fillRect(z[0]|0,z[1]|0,1,Math.max(1,z[2]*speed*1.6|0))});
if(moon.complete&&far<3){const tall=W<H,m=Math.round(H*(.2+.07*far)*(tall?.62:1));g.globalAlpha=cl(3-far,0,1);g.drawImage(moon,Math.round(W*.86-m/2),Math.round(H*(tall?.24:.3)-m/2+Math.max(0,far-1)*H*.5),m,m);g.globalAlpha=1}
if(earth.complete&&far<1){const w=Math.max(W*1.35,H*1.5),h=w*760/2400;g.drawImage(earth,Math.round(W/2-w/2),Math.round(H*.8+far*H*.5),Math.round(w),Math.round(h))}
if(ship.complete){const s=Math.min(H/(mode==='year'?330:mode==='end'?235:285),W*.8/SW),w=SW*s,h=SH*s,j=t-shake<350?Math.sin(t/15)*1.5:0,y=H*(W<H?(mode==='ask'?.44:.47):mode==='year'?.45:mode==='end'?.55:mode==='ask'?.51:.56)+(calm?0:Math.sin(t/900)*1.5)-up,x=W/2+j+(mode==='fly'&&!calm?Math.sin(t/21)*.8:0);flame(x,y+h*.37,H*.5,burn*(calm?1:1+.08*Math.sin(t/110)),t);const n=calm?2:mode==='year'?Math.floor(t/60)%16:Math.floor(t/170)%16;g.drawImage(ship,n*SW,hull*SH,SW,SH,Math.round(x-w/2),Math.round(y-h/2),Math.round(w),Math.round(h))}
if(!calm&&t-flash<500){g.fillStyle=`rgba(255,225,190,${(1-(t-flash)/500)*(mode==='year'?.07:.3)})`;g.fillRect(0,0,W,H)}}
function tick(t){raf=0;if(!seen||document.hidden)return;if(t-last>28){last=t;paint(t)}raf=requestAnimationFrame(tick)}
const wake=()=>{if(!raf)raf=requestAnimationFrame(tick)};new IntersectionObserver(l=>{seen=l[0].isIntersecting;if(seen)wake()}).observe(box);document.addEventListener('visibilitychange',wake);addEventListener('resize',size);size();ask();wake()})();
