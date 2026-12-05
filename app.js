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
