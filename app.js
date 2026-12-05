(function(){
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// split headings into words
document.querySelectorAll('[data-split]').forEach(h=>{
  const walk=n=>{[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.appendChild(document.createTextNode(t));return}const w=document.createElement('span');w.className='w';const s=document.createElement('span');s.textContent=t;w.appendChild(s);f.appendChild(w)});c.replaceWith(f)}
    else if(c.nodeType===1&&c.tagName==='EM'){c.querySelectorAll('*');const t=c.textContent;c.textContent='';t.split(/(\s+)/).forEach(x=>{if(!x.trim()){c.appendChild(document.createTextNode(x));return}const w=document.createElement('span');w.className='w';const s=document.createElement('span');s.textContent=x;s.style.cssText='background:inherit;-webkit-background-clip:text;background-clip:text;color:transparent';w.appendChild(s);c.appendChild(w)});c.style.background='none';c.style.color='inherit';c.querySelectorAll('.w>span').forEach(s=>{s.style.background='linear-gradient(110deg,#e8206a,#8050f0 55%,#1fb0f0)';s.style.webkitBackgroundClip='text';s.style.backgroundClip='text';s.style.color='transparent'})}
  })};walk(h)});
if(rm||!window.gsap){document.querySelectorAll('.split .w>span').forEach(s=>s.style.transform='none');}
else{
gsap.registerPlugin(ScrollTrigger);
let lenis;try{lenis=new Lenis({lerp:.09});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}catch(e){}
// headings
document.querySelectorAll('[data-split]').forEach(h=>{
  const tl=()=>gsap.to(h.querySelectorAll('.w>span'),{y:0,duration:1,ease:'power4.out',stagger:.07});
  if(h.closest('.hero')){gsap.delayedCall(.2,tl)}else ScrollTrigger.create({trigger:h,start:'top 88%',once:true,onEnter:tl});
});
gsap.from('[data-split-fade]',{y:20,opacity:0,duration:.8,delay:.1});
gsap.utils.toArray('[data-fade]').forEach((el,i)=>gsap.from(el,{y:34,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 92%',once:true},delay:el.closest('.hero')?.4+i*.08:0}));
gsap.utils.toArray('.card,.p,.step').forEach((el,i)=>{gsap.from(el,{y:60,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 92%',once:true,onEnter:()=>el.classList.add('in')},delay:(i%3)*.08})});
// hero TV
gsap.from('.tv-frame',{opacity:0,y:80,rotateY:-30,duration:1.6,ease:'power4.out',delay:.3});
gsap.from('.float',{opacity:0,scale:.8,duration:.9,delay:1.2,stagger:.2,ease:'back.out(2)'});
gsap.to('.f1',{y:-14,repeat:-1,yoyo:true,duration:2.6,ease:'sine.inOut'});gsap.to('.f2',{y:14,repeat:-1,yoyo:true,duration:3.1,ease:'sine.inOut'});
gsap.to('.tv-frame',{rotateY:0,rotateX:0,y:-30,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
gsap.to('.o1',{y:200,scrollTrigger:{trigger:'.hero',scrub:true}});gsap.to('.o2',{y:-160,scrollTrigger:{trigger:'.hero',scrub:true}});
// profile stage parallax
gsap.from('.prof-stage',{scale:.88,opacity:.4,ease:'none',scrollTrigger:{trigger:'.prof-stage',start:'top 95%',end:'top 40%',scrub:true}});
gsap.from('.login-shot',{clipPath:'inset(18% 12% 18% 12% round 22px)',ease:'none',scrollTrigger:{trigger:'.login-shot',start:'top 95%',end:'top 45%',scrub:true}});
gsap.from('.final img',{scale:.6,opacity:0,duration:1,scrollTrigger:{trigger:'.final',start:'top 70%',once:true}});
// tilt
document.querySelectorAll('.tilt').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;gsap.to(el,{rotateY:x*8,rotateX:-y*8,transformPerspective:900,duration:.4})});el.addEventListener('mouseleave',()=>gsap.to(el,{rotateY:0,rotateX:0,duration:.6}))});
// hero tv mouse
const hv=document.querySelector('.hero-visual');if(hv&&matchMedia('(hover:hover)').matches){hv.addEventListener('mousemove',e=>{const r=hv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;gsap.to('.tv-frame',{rotateY:-12+x*10,rotateX:4-y*8,duration:.6,overwrite:'auto'})})}
window.__lenis=lenis;
}
// nav
const nav=document.getElementById('nav');addEventListener('scroll',()=>nav.classList.toggle('sc',scrollY>30),{passive:true});
// full-screen menu
const burger=document.getElementById('burger'),menu=document.getElementById('menu');let open=false;
function toggle(f){open=f===undefined?!open:f;burger.classList.toggle('x',open);menu.classList.toggle('open',open);menu.setAttribute('aria-hidden',!open);
 if(window.gsap){gsap.to(menu,{clipPath:open?'circle(150% at calc(100% - 52px) 36px)':'circle(0% at calc(100% - 52px) 36px)',duration:.9,ease:'power4.inOut'});
 gsap.to(menu.querySelectorAll('a,p'),open?{y:0,opacity:1,duration:.7,stagger:.06,delay:.35,ease:'power3.out'}:{y:40,opacity:0,duration:.2});
 if(window.__lenis){open?__lenis.stop():__lenis.start()}}
 else{menu.style.clipPath=open?'none':'';menu.querySelectorAll('a,p').forEach(a=>{a.style.opacity=open?1:0;a.style.transform='none'})}
 document.body.style.overflow=open?'hidden':''}
burger.addEventListener('click',()=>toggle());
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');const t=id==='#top'?document.body:document.querySelector(id);if(!t)return;e.preventDefault();if(open)toggle(false);setTimeout(()=>{window.__lenis?__lenis.scrollTo(t,{offset:-60}):t.scrollIntoView({behavior:'smooth'})},open?500:0)}));
// tabs
const tabs=document.querySelectorAll('.tab'),ind=document.querySelector('.tab-ind'),cap=document.getElementById('cap');
const caps={padrao:'Padrão: simples e fácil de usar.',premium:'Premium: muito mais estiloso e moderno.'};
function place(t){ind.style.left=t.offsetLeft+'px';ind.style.width=t.offsetWidth+'px'}
tabs.forEach(t=>t.addEventListener('click',()=>{tabs.forEach(x=>x.classList.toggle('on',x===t));place(t);document.querySelectorAll('.pimg').forEach(i=>i.classList.toggle('on',i.id==='p-'+t.dataset.p));cap.textContent=caps[t.dataset.p]}));
addEventListener('load',()=>place(document.querySelector('.tab.on')));addEventListener('resize',()=>place(document.querySelector('.tab.on')));
// cursor
const cu=document.querySelector('.cursor');
addEventListener('mousemove',e=>{cu.style.left=e.clientX+'px';cu.style.top=e.clientY+'px'});
document.querySelectorAll('a,button,summary').forEach(a=>{a.addEventListener('mouseenter',()=>cu.classList.add('big'));a.addEventListener('mouseleave',()=>cu.classList.remove('big'))});
// stars canvas
const cv=document.getElementById('stars'),cx=cv.getContext('2d');let W,H,S=[];
function rs(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;S=Array.from({length:Math.min(110,W/12)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4+.3,v:Math.random()*.25+.05,c:['#fff','#1fb0f0','#e8206a','#c7ff58'][Math.random()*4|0],p:Math.random()*6}))}
rs();addEventListener('resize',rs);
(function f(t){cx.clearRect(0,0,W,H);S.forEach(s=>{s.y-=s.v;if(s.y<0)s.y=H;cx.globalAlpha=.35+.5*Math.sin(t/700+s.p)**2;cx.fillStyle=s.c;cx.beginPath();cx.arc(s.x,s.y,s.r,0,6.3);cx.fill()});if(!rm)requestAnimationFrame(f)})(0);
// cookie
try{if(!localStorage.getItem('np-ok')){const c=document.getElementById('cookie');c.hidden=false;document.getElementById('cookie-ok').onclick=()=>{localStorage.setItem('np-ok','1');c.hidden=true}}}catch(e){}
})();
(function(){
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// ---- liquid glass contour dome (section spy)
const bar=document.getElementById('lgc');
if(bar){const links=[...bar.querySelectorAll('a')],svg=bar.querySelector('.lgc-line'),ps=svg.querySelectorAll('path');
 let cur=null,from=null,anim=0;
 function path(x0,x1,W,H,r){const y=H-1,top=H-1-Math.min(34,H-10);const k=Math.min(18,(x1-x0)/3);
  return `M0 ${y} L${Math.max(0,x0-k)} ${y} C${x0} ${y} ${x0} ${top} ${x0+k} ${top} L${x1-k} ${top} C${x1} ${top} ${x1} ${y} ${x1+k} ${y} L${W} ${y}`}
 function draw(a,b){const W=bar.offsetWidth,H=bar.offsetHeight;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);const d=path(a,b,W,H);ps.forEach(p=>p.setAttribute('d',d))}
 function target(l){const x0=l.offsetLeft+2,x1=l.offsetLeft+l.offsetWidth-2;return [x0,x1]}
 function go(l){if(l===cur)return;links.forEach(a=>a.classList.toggle('on',a===l));const [t0,t1]=target(l);
  if(!from){from=[t0,t1];draw(t0,t1);cur=l;return}
  const f=from.slice(),s=performance.now(),dir=t0>f[0]?1:-1;cancelAnimationFrame(anim);
  (function step(n){let p=Math.min(1,(n-s)/520);const e=1-Math.pow(1-p,3);
   // leading edge first, trailing edge follows
   const pl=Math.min(1,e*1.35),pt=Math.max(0,(e-.25)/.75);
   const a=dir>0?f[0]+(t0-f[0])*pt:f[0]+(t0-f[0])*pl, b=dir>0?f[1]+(t1-f[1])*pl:f[1]+(t1-f[1])*pt;
   draw(a,b);from=[a,b];if(p<1)anim=requestAnimationFrame(step);else from=[t0,t1]})(s);cur=l}
 const ids=links.map(l=>l.dataset.s);
 function spy(){let best=null;const mid=innerHeight*.4;ids.forEach((id,i)=>{const el=document.getElementById(id);if(!el)return;const r=el.getBoundingClientRect();if(r.top<=mid&&r.bottom>mid)best=links[i]});go(best||links[0])}
 addEventListener('scroll',spy,{passive:true});addEventListener('resize',()=>{if(cur){from=null;const c=cur;cur=null;go(c)}});
 addEventListener('load',()=>{from=null;cur=null;spy()});setTimeout(spy,300);
}
if(!window.gsap||rm)return;
// ---- container scroll
const card=document.getElementById('csCard');
if(card){const mob=matchMedia('(max-width:980px)').matches;
 gsap.fromTo(card,{rotateX:mob?10:22,scale:mob?.94:.88},{rotateX:0,scale:1,ease:'none',scrollTrigger:{trigger:'.cs-stage',start:'top 85%',end:'top 20%',scrub:true}});
 gsap.fromTo('.cscroll h2',{y:40},{y:-10,ease:'none',scrollTrigger:{trigger:'.cs-stage',start:'top 100%',end:'top 20%',scrub:true}})}
// ---- 3D parallax gallery
if(matchMedia('(min-width:981px)').matches){document.querySelectorAll('.g').forEach(g=>{const d=+g.dataset.d;
 gsap.fromTo(g,{y:120*d},{y:-120*d,ease:'none',scrollTrigger:{trigger:'#galStage',start:'top bottom',end:'bottom top',scrub:true}})});
 const st=document.getElementById('galStage');st.addEventListener('mousemove',e=>{const r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;document.querySelectorAll('.g').forEach(g=>{const d=+g.dataset.d;gsap.to(g,{x:x*-50*d,rotateX:y*-6*d,duration:.7,overwrite:'auto'})})});
 st.addEventListener('mouseleave',()=>gsap.to('.g',{x:0,rotateX:0,duration:.9}))}
if(!window.THREE)return;
const T=THREE;
function vis(el,cb){new IntersectionObserver(e=>cb(e[0].isIntersecting),{threshold:0}).observe(el)}
// ---- helix ribbon hero
const hc=document.getElementById('helix');
if(hc){const r=new T.WebGLRenderer({canvas:hc,alpha:true,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,1.75));
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.1,100);cam.position.set(0,0,15);
 const N=140,geo=new T.PlaneGeometry(1.5,.34),cols=[0xe8206a,0x8050f0,0x1fb0f0,0xc7ff58];
 const g=new T.Group();sc.add(g);const items=[];
 for(let s=0;s<2;s++)for(let i=0;i<N;i++){const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:cols[(i+s*2)%3],transparent:true,opacity:.75,side:T.DoubleSide}));
  if(i%23===0)m.material.color.setHex(cols[3]);items.push({m,i,s});g.add(m)}
 g.rotation.z=-.5;g.position.x=1.5;
 function size(){const w=hc.clientWidth,h=hc.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}size();addEventListener('resize',size);
 let on=true,sy=0;vis(hc,v=>on=v);addEventListener('scroll',()=>sy=scrollY,{passive:true});
 r.setAnimationLoop(t=>{if(!on)return;t*=.001;items.forEach(({m,i,s})=>{const u=i/N,a=u*Math.PI*6+t*.6+s*Math.PI+sy*.004,y=(u-.5)*17;m.position.set(Math.cos(a)*3.4,y,Math.sin(a)*3.4);m.rotation.set(0,-a+Math.PI/2,Math.sin(a+t)*.4)});g.rotation.y=sy*.0015;r.render(sc,cam)})}
// ---- gold coin (plan)
const cc=document.querySelector('#coin canvas');
if(cc){const r=new T.WebGLRenderer({canvas:cc,alpha:true,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(210,210,false);
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,50);cam.position.set(0,0,5.4);
 // env gradient
 const ec=document.createElement('canvas');ec.width=512;ec.height=256;const x=ec.getContext('2d');const gr=x.createLinearGradient(0,0,512,0);gr.addColorStop(0,'#e8206a');gr.addColorStop(.35,'#ffffff');gr.addColorStop(.6,'#1fb0f0');gr.addColorStop(1,'#8050f0');x.fillStyle=gr;x.fillRect(0,0,512,256);x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,0,512,70);
 const et=new T.CanvasTexture(ec);et.mapping=T.EquirectangularReflectionMapping;sc.environment=et;
 const fc=document.createElement('canvas');fc.width=fc.height=512;const f=fc.getContext('2d');
 const fg=f.createRadialGradient(256,256,20,256,256,256);fg.addColorStop(0,'#ffe27a');fg.addColorStop(1,'#d79a1c');f.fillStyle=fg;f.fillRect(0,0,512,512);
 f.strokeStyle='rgba(120,70,0,.7)';f.lineWidth=14;f.beginPath();f.arc(256,256,226,0,7);f.stroke();f.lineWidth=4;f.beginPath();f.arc(256,256,206,0,7);f.stroke();
 f.fillStyle='#7a4a05';f.textAlign='center';f.font='900 150px Montserrat, sans-serif';f.fillText('N',256,238);f.font='800 56px Montserrat, sans-serif';f.fillText('PLAY',256,320);f.font='700 34px Montserrat, sans-serif';f.fillText('12 MESES',256,380);
 const ft=new T.CanvasTexture(fc);ft.anisotropy=8;ft.center.set(.5,.5);ft.rotation=Math.PI/2;
 const side=new T.MeshStandardMaterial({color:0xe3a82a,metalness:1,roughness:.22}),face=new T.MeshStandardMaterial({map:ft,metalness:.9,roughness:.3});
 const coin=new T.Mesh(new T.CylinderGeometry(1.5,1.5,.22,96),[side,face,face]);coin.rotation.x=Math.PI/2;
 const grp=new T.Group();grp.add(coin);sc.add(grp);
 const l1=new T.DirectionalLight(0xffffff,1.2);l1.position.set(3,4,5);sc.add(l1);sc.add(new T.AmbientLight(0xffffff,.5));
 let on=true;vis(cc,v=>on=v);
 r.setAnimationLoop(t=>{if(!on)return;t*=.001;grp.rotation.y=t*1.1;grp.rotation.x=Math.sin(t*.8)*.18;grp.position.y=Math.sin(t*1.6)*.08;r.render(sc,cam)})}
})();
(function(){
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pr=document.getElementById('prog');addEventListener('scroll',()=>{pr.style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight||1)})`},{passive:true});
if(rm||!window.gsap)return;
// big text scrub
gsap.fromTo('.b1',{x:'0%'},{x:'-45%',ease:'none',scrollTrigger:{trigger:'.bigtext',start:'top bottom',end:'bottom top',scrub:.6}});
gsap.fromTo('.b2',{x:'-45%'},{x:'0%',ease:'none',scrollTrigger:{trigger:'.bigtext',start:'top bottom',end:'bottom top',scrub:.6}});
// counters
document.querySelectorAll('[data-n]').forEach(el=>{const n=+el.dataset.n,d=+(el.dataset.d||0),o={v:0};
 ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:()=>gsap.to(o,{v:n,duration:1.8,ease:'power2.out',onUpdate:()=>el.textContent=o.v.toFixed(d).replace('.',',')})})});
gsap.from('.sgrid>div',{y:50,opacity:0,stagger:.12,duration:.9,scrollTrigger:{trigger:'.stats',start:'top 85%',once:true}});
// magnetic buttons
if(matchMedia('(hover:hover)').matches){document.querySelectorAll('.btn').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.25,y:(e.clientY-r.top-r.height/2)*.35,duration:.35})});b.addEventListener('mouseleave',()=>gsap.to(b,{x:0,y:0,duration:.6,ease:'elastic.out(1,.4)'}))});
 const g=document.createElement('div');g.className='glow';document.body.appendChild(g);const gx=gsap.quickTo(g,'x',{duration:.6}),gy=gsap.quickTo(g,'y',{duration:.6});addEventListener('mousemove',e=>{gx(e.clientX);gy(e.clientY)})}
// price card entrance
gsap.from('.price-card',{y:90,scale:.92,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:'.price-card',start:'top 85%',once:true}});
})();
