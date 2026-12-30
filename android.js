'use strict';
(()=>{const q=s=>document.querySelector(s),steps=[...document.querySelectorAll('.steps article')],pans=[...document.querySelectorAll('.pan')],reel=q('.steps');let at=0,due=0;
function look(){due=0;const small=matchMedia('(max-width:800px)').matches,line=innerHeight*(small?.74:.5),b=reel.getBoundingClientRect(),p=Math.min(1,Math.max(0,(line-b.top)/b.height));let n=0;steps.forEach((s,i)=>{if(s.getBoundingClientRect().top<=line)n=i});
q('#fill').style.transform=`scaleX(${Math.max(p,.04)})`;if(n!==at){at=n;q('#count').textContent=`0${n+1} / 03`;steps.forEach((s,i)=>s.classList.toggle('on',i===n));pans.forEach((s,i)=>{s.classList.toggle('on',i===n);s.classList.toggle('past',i<n)})}}
const ask=()=>{if(!due)due=requestAnimationFrame(look)};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);look();
q('#dark').onclick=e=>{const on=document.documentElement.classList.toggle('dark');e.target.setAttribute('aria-pressed',on)}})();
