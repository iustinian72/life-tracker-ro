'use strict';
(()=>{const box=document.querySelector('.turn');if(!box)return;const c=box.querySelector('canvas'),g=c.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,N=36,W=260,H=600,im=new Image();let at=30,to=30,v=0,raf=0,down=null,ok=false,seen=false,used=false;c.width=W;c.height=H;
const draw=()=>{if(!ok)return;const i=((Math.round(at)%N)+N)%N;g.clearRect(0,0,W,H);g.drawImage(im,i%6*W,Math.floor(i/6)*H,W,H,0,0,W,H)};
const tick=()=>{raf=0;if(!seen||!ok)return;if(down===null){if(Math.abs(v)>.01){at+=v;v*=.94}else if(!used&&!calm)at+=.09}draw();if(down!==null||Math.abs(v)>.01||!used&&!calm)raf=requestAnimationFrame(tick)},wake=()=>{if(!raf)raf=requestAnimationFrame(tick)};
im.onload=()=>{ok=true;draw();wake()};new IntersectionObserver(l=>{seen=l[0].isIntersecting;if(seen){if(!im.src)im.src=box.dataset.src;wake()}},{rootMargin:'300px'}).observe(box);
box.onpointerdown=e=>{down=e.clientX;used=true;v=0;box.setPointerCapture(e.pointerId);wake()};box.onpointermove=e=>{if(down===null)return;const d=(e.clientX-down)/9;down=e.clientX;at+=d;v=d};box.onpointerup=box.onpointercancel=()=>{down=null;wake()};
box.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();used=true;at+=d;draw()}}})();
