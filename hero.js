'use strict';
/* The first screen: stars, the engine's flame, and the ship that climbs as you scroll. */
/** An engine's flame: a canvas, how strong, and the time. */
const BURN=(b,k,t)=>{if(b.width!==42){b.width=42;b.height=76}const g=b.getContext('2d'),f=Math.floor(t/72)%6,L=62*k,R=['#FFFBE6','#FFE27A','#FFB02E','#FF6A3D','#C93A1E'];g.clearRect(0,0,42,76);for(let y=0;y<L;y++){const p=y/L,w=(p<.12?7+p*30:10.5*(1-p)**.7)*(1+.10*Math.sin(f*2.1+y*.5));for(let x=-Math.ceil(w);x<=w;x++){const d=Math.abs(x)/w,h=d*.62+p*.62+((x*7+y*13+f*5)%5-2)*.035;g.fillStyle=R[Math.max(0,Math.min(4,Math.floor(h*5)))];if(d<=1&&!(p>.7&&(x*3+y*5+f*7)%4===0))g.fillRect(21+x,y,1,1)}}};
(()=>{const q=s=>document.querySelector(s),hero=q('.hero'),st=q('.stars'),b=q('.burn'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;if(!hero||!st||!b)return;
let sd=9;const r=()=>(sd=sd*16807%2147483647)/2147483647;
function stars(){const w=hero.clientWidth,h=hero.clientHeight,d=Math.min(devicePixelRatio||1,2),g=st.getContext('2d');st.width=w*d;st.height=h*d;g.scale(d,d);sd=9;for(let i=0,n=Math.round(w*h/2600);i<n;i++){const m=r()**7,x=r()*w,y=r()*h,c=r();g.globalAlpha=.22+.75*r();g.fillStyle=c>.86?'#FFD8AE':c>.62?'#AFC6FF':'#fff';g.beginPath();g.arc(x,y,.45+m*1.5,0,7);g.fill();if(m>.6&&x>w*.5&&w>860){const o=g.createRadialGradient(x,y,0,x,y,9);o.addColorStop(0,'rgba(200,216,255,.4)');o.addColorStop(1,'rgba(200,216,255,0)');g.globalAlpha=.7;g.fillStyle=o;g.fillRect(x-9,y-9,18,18)}}}
let p=0,seen=true,raf=0,last=0;
const tick=t=>{raf=0;if(!seen||document.hidden)return;if(t-last>28){last=t;BURN(b,.62+.38*Math.min(1,p*2.2),t)}raf=requestAnimationFrame(tick)},wake=()=>{if(!raf&&!calm)raf=requestAnimationFrame(tick)};
let due=0;const go=()=>{due=0;p=Math.max(0,Math.min(1,scrollY/hero.clientHeight));hero.style.setProperty('--p',p.toFixed(4))};
if(!calm)addEventListener('scroll',()=>{if(!due)due=requestAnimationFrame(go)},{passive:true});addEventListener('resize',stars);document.addEventListener('visibilitychange',wake);
const top=q('.top'),bar=()=>top.classList.toggle('clear',scrollY<30);bar();addEventListener('scroll',bar,{passive:true});
/* the sky answers the mouse, and now and then a star falls */
if(!calm&&matchMedia('(hover:hover) and (pointer:fine)').matches){let x=0,y=0,X=0,Y=0,on=0;const move=()=>{on=0;X+=(x-X)*.09;Y+=(y-Y)*.09;hero.style.setProperty('--mx',X.toFixed(3));hero.style.setProperty('--my',Y.toFixed(3));if(Math.abs(x-X)+Math.abs(y-Y)>.004&&seen)on=requestAnimationFrame(move)};hero.addEventListener('pointermove',e=>{x=e.clientX/innerWidth*2-1;y=e.clientY/innerHeight*2-1;if(!on)on=requestAnimationFrame(move)})}
if(!calm)setInterval(()=>{if(!seen||document.hidden||scrollY>innerHeight*.5)return;const s=document.createElement('i');s.className='fall';s.style.left=8+Math.random()*52+'%';s.style.top=9+Math.random()*24+'%';hero.append(s);s.animate([{transform:'rotate(24deg) translateX(0) scaleX(.2)',opacity:0},{opacity:1,offset:.25},{transform:'rotate(24deg) translateX(240px) scaleX(1)',opacity:0}],{duration:950,easing:'ease-out'}).onfinish=()=>s.remove()},5200);
new IntersectionObserver(l=>{seen=l[0].isIntersecting;if(seen)wake()}).observe(hero);stars();BURN(b,.62,0);if(!calm)go();wake()})();

/* one button that matters: the app for the device somebody is reading this on */
(()=>{const p=document.querySelector('.hero .pair');if(p)p.classList.add(/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)?'phone':'pc')})();
