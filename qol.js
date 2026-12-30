'use strict';
(()=>{const RO=document.documentElement.lang==='ro',t=(a,b)=>RO?b:a,all=s=>[...document.querySelectorAll(s)],one=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,make=(tag,c,x)=>{const e=document.createElement(tag);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
/* remembered in this browser only, and only what the visitor chose */
const keep={get:k=>{try{return localStorage.getItem('lt-'+k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem('lt-'+k,v)}catch{}}};

// ---------- which device is this? ----------
const ua=navigator.userAgent,os=/Android/i.test(ua)?'android':/iPhone|iPad|iPod/i.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1?'ios':/Windows/i.test(ua)?'windows':/CrOS/.test(ua)?'':/Linux/i.test(ua)?'linux':/Macintosh/i.test(ua)?'mac':'';
const mine=one(`.loads>[data-os="${os}"]`);if(mine){mine.classList.add('yours');mine.append(make('span','tag',t('For this device','Pentru acest dispozitiv')));if(innerWidth<861)mine.parentNode.prepend(mine)}
all('.helps details').forEach(d=>{if(d.dataset.os===os&&location.hash==='#get')d.open=true});
const not=one('#not');if(not&&(os==='ios'||os==='mac')){not.hidden=false;not.textContent=os==='ios'?t("There is no version for iPhone or iPad yet.",'Încă nu există o versiune pentru iPhone sau iPad.'):t("There is no version for Mac to download yet.",'Încă nu există o versiune pentru Mac pe care să o poți descărca.')}
/* on a phone, Studio is for later: send the link to the computer */
if((os==='android'||os==='ios')&&navigator.share){const share=(p,c)=>{const b=make('button',c,t('Send the link to my computer','Trimite linkul către calculator'));b.type='button';b.onclick=()=>navigator.share({title:'Life Tracker Studio',url:document.querySelector('link[rel=canonical]').href.replace(/(studio\/)?$/,'studio/')}).catch(()=>{});p.append(b)};const w=one('.loads>[data-os=windows]');if(w)share(w,'send');const r=!one('.loads')&&one('#get .row');if(r&&one('#wheel'))share(r,'btn')}

// ---------- pictures open large ----------
const PICS='.stage img,.phones img,.wins img,.shot,.pan img,.show .card img,.strip img,.sheets img,.strip2 img';if(one(PICS)&&window.HTMLDialogElement){const d=make('dialog','zoom'),im=make('img'),cap=make('p'),bt=(c,x,l,f)=>{const b=make('button',c,x);b.type='button';b.setAttribute('aria-label',l);b.onclick=f;d.append(b);return b},box=make('div','zoombox');box.append(im);d.append(box,cap);d.setAttribute('aria-label',t('Large picture','Imagine mărită'));let set=[],at=0;
const show=i=>{at=(i+set.length)%set.length;const s=set[at];box.classList.remove('real');im.src=s.currentSrc||s.src;im.alt=s.alt;cap.textContent=`${s.alt}${set.length>1?`  (${at+1}/${set.length})`:''}`;box.scrollTo(0,0)};
bt('x','×',t('Close','Închide'),()=>d.close());const pre=bt('pre','‹',t('Previous picture','Imaginea anterioară'),()=>show(at-1)),nxt=bt('nxt','›',t('Next picture','Imaginea următoare'),()=>show(at+1));document.body.append(d);
const open=e=>{const g=e.closest('.stage,.phones,.wins,.strip,.stack,.sheets,.strip2,.pics')||e.parentNode;set=[...g.querySelectorAll('img')];pre.hidden=nxt.hidden=set.length<2;show(set.indexOf(e));d.showModal()};
all(PICS).forEach(e=>{e.classList.add('zooms');e.tabIndex=0;e.setAttribute('role','button');e.title=t('Click to enlarge','Apasă pentru a mări');e.addEventListener('click',()=>open(e));e.addEventListener('keydown',k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();open(e)}})});
d.addEventListener('click',e=>{if(e.target===d||e.target===box)d.close()});d.addEventListener('keydown',e=>{if(set.length>1&&e.key==='ArrowRight')show(at+1);if(set.length>1&&e.key==='ArrowLeft')show(at-1)});im.addEventListener('click',e=>{const b=im.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;if(box.classList.toggle('real'))box.scrollTo(im.offsetWidth*x-box.clientWidth/2,im.offsetHeight*y-box.clientHeight/2)});
let sx=null;box.addEventListener('touchstart',e=>{sx=box.classList.contains('real')||e.touches.length>1?null:e.touches[0].clientX},{passive:true});box.addEventListener('touchend',e=>{if(sx===null||set.length<2)return;const m=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(m)>50)show(at+(m<0?1:-1))})}

// ---------- the showcase: swipe it, or use the arrow keys ----------
const tabs=one('#tabs'),stage=one('.stage');if(tabs&&stage){const go=k=>{const b=[...tabs.children],i=b.findIndex(x=>x.getAttribute('aria-pressed')==='true'),n=b[(i+k+b.length)%b.length];n.click();n.scrollIntoView({block:'nearest',inline:'center',behavior:calm?'auto':'smooth'});return n};tabs.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();go(k).focus()}});let x=null,y=0;stage.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});stage.addEventListener('touchend',e=>{if(x===null)return;const a=e.changedTouches[0].clientX-x,b=e.changedTouches[0].clientY-y;x=null;if(Math.abs(a)>45&&Math.abs(a)>Math.abs(b)*1.5)go(a<0?1:-1)})}

// ---------- rows you swipe show how many there are ----------
all('.cards,.strip,.phones').forEach(r=>{const k=[...r.children].filter(e=>e.tagName!=='I');if(k.length<2)return;const p=make('div','dots');p.setAttribute('aria-hidden','true');k.forEach(()=>p.append(make('i')));r.after(p);const f=()=>{const m=r.scrollWidth-r.clientWidth;p.hidden=m<20;const i=m>0?Math.round(r.scrollLeft/m*(k.length-1)):0;[...p.children].forEach((e,j)=>e.classList.toggle('on',i===j))};r.addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()});

// ---------- copy with one press ----------
const copier=(text,label)=>{const b=make('button','copy',label);b.type='button';b.onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText(text)}catch{ok=false}b.textContent=ok?t('Copied','Copiat'):t('Select and copy it','Selectează și copiază');setTimeout(()=>b.textContent=label,1800)};return b};
all('.helps code').forEach(c=>c.after(copier(c.textContent,t('Copy','Copiază'))));const mail=one('.mail');if(mail){const r=make('p','mailrow');r.append(copier(mail.textContent.trim(),t('Copy the address','Copiază adresa')));mail.after(r)}

// ---------- colours stay as you left them ----------
const sw=one('#themes');if(sw){const i=keep.get('colours');if(i&&sw.children[i])sw.children[i].click();sw.addEventListener('click',e=>{const k=[...sw.children].indexOf(e.target);if(k>=0)keep.set('colours',k)})}
const dark=one('#dark');if(dark){if(keep.get('dark')==='1'&&!document.documentElement.classList.contains('dark'))dark.click();dark.addEventListener('click',()=>keep.set('dark',document.documentElement.classList.contains('dark')?1:0))}

// ---------- back to the top ----------
const up=make('button','totop','↑');up.type='button';up.setAttribute('aria-label',t('Back to the top','Înapoi sus'));up.onclick=()=>{scrollTo({top:0,behavior:calm?'auto':'smooth'});(one('.brand')||document.body).focus({preventScroll:true})};document.body.append(up);let due=0;const see=()=>{due=0;up.classList.toggle('on',scrollY>innerHeight*1.6)};addEventListener('scroll',()=>{if(!due)due=requestAnimationFrame(see)},{passive:true});

// ---------- this page exists in your language ----------
const other=one(`link[rel=alternate][hreflang=${RO?'en':'ro'}]`),langs=navigator.languages||[navigator.language||''];if(other&&!keep.get('language')&&(RO?!langs.some(l=>/^ro/i.test(l)):/^ro/i.test(langs[0]))){const h=make('div','lang'),a=make('a','',RO?'This page is also in English':'Pagina există și în română'),x=make('button','','×');a.href=other.href;a.lang=RO?'en':'ro';x.type='button';x.setAttribute('aria-label',t('Close','Închide'));const done=()=>keep.set('language',1);a.onclick=done;x.onclick=()=>{done();h.remove()};h.append(a,x);document.body.append(h);let hold=false;h.onpointerenter=h.onfocusin=()=>hold=true;setTimeout(()=>hold||h.remove(),15000)}})();
