(function(){
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* waves */
$$('.waves').forEach((svg,k)=>{const W=1440,H=900;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('preserveAspectRatio','none');let d='';
 for(let i=0;i<9;i++){const y=60+i*95+k*17,a=40+((i*37+k*11)%60);let p=`M-20 ${y}`;for(let x=0;x<=W+80;x+=120){p+=` Q${x+30} ${y-a*(i%2?1:-1)} ${x+60} ${y} T${x+120} ${y}`}d+=`<path d="${p}"/>`}
 svg.innerHTML=d});
/* split */
function splitNode(n){[...n.childNodes].forEach(c=>{
 if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.appendChild(document.createTextNode(t));return}const w=document.createElement('span');w.className='w';const s=document.createElement('span');s.textContent=t;w.appendChild(s);f.appendChild(w)});c.replaceWith(f)}
 else if(c.nodeType===1&&c.classList.contains('acc')){const t=c.textContent;c.textContent='';t.split(/(\s+)/).forEach(x=>{if(!x.trim()){c.appendChild(document.createTextNode(x));return}const w=document.createElement('span');w.className='w';const s=document.createElement('span');s.textContent=x;s.className='acc';s.style.paddingRight='.06em';w.appendChild(s);c.appendChild(w)});c.className='';c.style.display='contents'}
})}
$$('[data-split]').forEach(splitNode);
const darkEls=$$('.dark');
function bars(){const y=60;const top=$('#top-bar');let dk=false;darkEls.forEach(s=>{const r=s.getBoundingClientRect();if(r.top<y&&r.bottom>y)dk=true});top.classList.toggle('on-dark',dk)}
addEventListener('scroll',bars,{passive:true});bars();
const pr=$('#prog');addEventListener('scroll',()=>{pr.style.transform=`scaleX(${scrollY/((document.documentElement.scrollHeight-innerHeight)||1)})`},{passive:true});
/* menu */
const mb=$('#menuBtn'),menu=$('#menu');let open=false,lenis=null;
function toggle(f){open=f===undefined?!open:f;mb.classList.toggle('x',open);mb.setAttribute('aria-expanded',open);menu.classList.toggle('open',open);menu.setAttribute('aria-hidden',!open);
 if(window.gsap&&!rm){gsap.to(menu,{clipPath:open?'circle(150% at calc(100% - 52px) 36px)':'circle(0% at calc(100% - 52px) 36px)',duration:.9,ease:'power4.inOut'});
  gsap.to(menu.querySelectorAll('a,p'),open?{y:0,opacity:1,duration:.7,stagger:.06,delay:.35,ease:'power3.out'}:{y:40,opacity:0,duration:.2});
  if(lenis){open?lenis.stop():lenis.start()}}
 else{menu.style.clipPath=open?'none':'circle(0 at 100% 0)';menu.querySelectorAll('a,p').forEach(a=>{a.style.opacity=open?1:0;a.style.transform='none'})}
 document.body.style.overflow=open?'hidden':''}
mb.addEventListener('click',()=>toggle());
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id==='#')return;const t=$(id);if(!t)return;e.preventDefault();if(open)toggle(false);setTimeout(()=>{lenis?lenis.scrollTo(t,{offset:-10}):t.scrollIntoView({behavior:'smooth'})},open?500:0)}));
/* tabs */
const tabs=$$('.tab'),ind=$('.tab-ind'),cap=$('#cap');const caps={padrao:'Padrão: simples e fácil de usar.',premium:'Premium: muito mais estiloso e moderno.'};
const place=t=>{ind.style.left=t.offsetLeft+'px';ind.style.width=t.offsetWidth+'px'};
tabs.forEach(t=>t.addEventListener('click',()=>{tabs.forEach(x=>x.classList.toggle('on',x===t));place(t);$$('.pimg').forEach(i=>i.classList.toggle('on',i.id==='p-'+t.dataset.p));cap.textContent=caps[t.dataset.p]}));
addEventListener('load',()=>place($('.tab.on')));addEventListener('resize',()=>place($('.tab.on')));setTimeout(()=>place($('.tab.on')),400);
/* cursor */
const cu=$('.cursor');addEventListener('mousemove',e=>{cu.style.left=e.clientX+'px';cu.style.top=e.clientY+'px'});
$$('a,button,summary,.nc,.p').forEach(a=>{a.addEventListener('mouseenter',()=>cu.classList.add('big'));a.addEventListener('mouseleave',()=>cu.classList.remove('big'))});
/* ---------- cookies + tracking ---------- */
const KEY='np-consent',ck=$('#cookie');let loaded=false;
function loadTracking(){if(loaded)return;const t=window.NOMA_TRACKING||{};
 if(t.ga4){loaded=true;const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(t.ga4);document.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',t.ga4,{anonymize_ip:true})}
 if(t.metaPixel){loaded=true;!function(f,b,e,v,n,t2,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t2=b.createElement(e);t2.async=!0;t2.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t2,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',t.metaPixel);fbq('track','PageView')}}
function save(stats){try{localStorage.setItem(KEY,JSON.stringify({stats:!!stats,t:Date.now()}))}catch(e){}ck.hidden=true;if(stats)loadTracking()}
function init(){let c=null;try{c=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(c){if(c.stats)loadTracking()}else ck.hidden=false}
$('#cYes').onclick=()=>save(true);$('#cNo').onclick=()=>save(false);
$('#cCustom').onclick=()=>{const p=$('#cprefs');if(p.hidden){p.hidden=false;$('#cCustom').textContent='Salvar escolha'}else save($('#cStats').checked)};
$('#cookieOpen').addEventListener('click',e=>{e.preventDefault();ck.hidden=false;$('#cprefs').hidden=true;$('#cCustom').textContent='Personalizar'});
init();
document.addEventListener('click',e=>{const a=e.target.closest('[data-track]');if(!a)return;const n=a.dataset.track;if(window.gtag)gtag('event',n,{event_category:'cta'});if(window.fbq)fbq('trackCustom',n)});
window.NomaTrack=(n)=>{if(window.gtag)gtag('event',n);if(window.fbq)fbq('trackCustom',n)};
/* counters (also work without gsap) */
function count(el){const n=+el.dataset.n,d=+(el.dataset.d||0);if(rm||!window.gsap){el.textContent=n.toFixed(d).replace('.',',');return}const o={v:0};gsap.to(o,{v:n,duration:1.8,ease:'power2.out',onUpdate:()=>el.textContent=o.v.toFixed(d).replace('.',',')})}
if(rm||!window.gsap){$$('.split .w>span').forEach(s=>s.style.transform='none');$$('[data-n]').forEach(count);return}
gsap.registerPlugin(ScrollTrigger);
try{lenis=new Lenis({lerp:.09});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}catch(e){}
$$('[data-split]').forEach(h=>{const go=()=>gsap.to(h.querySelectorAll('.w>span'),{y:0,duration:1,ease:'power4.out',stagger:.06});if(h.closest('.hero'))gsap.delayedCall(.15,go);else ScrollTrigger.create({trigger:h,start:'top 88%',once:true,onEnter:go})});
$$('[data-fade]').forEach(el=>gsap.from(el,{y:34,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 94%',once:true}}));
$$('[data-n]').forEach(el=>ScrollTrigger.create({trigger:el,start:'top 95%',once:true,onEnter:()=>count(el)}));
$$('.nc,.p,.trio>div').forEach((el,i)=>gsap.from(el,{y:70,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 93%',once:true},delay:(i%4)*.07}));
gsap.from('.hero-card',{clipPath:'inset(30% 30% 30% 30% round 36px)',scale:.9,opacity:0,duration:1.5,ease:'power4.out',delay:.2});
gsap.to('.hero-card img',{yPercent:6,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
gsap.from('.tag',{x:-20,opacity:0,duration:.8,scrollTrigger:{trigger:'.tag',once:true}});
$$('.tag').forEach(t=>gsap.from(t,{x:-24,opacity:0,duration:.8,scrollTrigger:{trigger:t,start:'top 92%',once:true}}));
const mob=matchMedia('(max-width:980px)').matches;
gsap.fromTo('#csCard',{rotateX:mob?10:22,scale:mob?.94:.88},{rotateX:0,scale:1,ease:'none',scrollTrigger:{trigger:'.cs-stage',start:'top 85%',end:'top 20%',scrub:true}});
gsap.from('.stage',{scale:.9,ease:'none',scrollTrigger:{trigger:'.stage',start:'top 95%',end:'top 45%',scrub:true}});
gsap.from('.shot',{clipPath:'inset(15% 12% 15% 12% round 30px)',ease:'none',scrollTrigger:{trigger:'.shot',start:'top 95%',end:'top 45%',scrub:true}});
gsap.from('.pcard',{y:90,scale:.92,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:'.pcard',start:'top 88%',once:true}});
gsap.from('.flogo',{scale:.6,opacity:0,duration:1,scrollTrigger:{trigger:'.final',start:'top 70%',once:true}});
if(matchMedia('(hover:hover)').matches){$$('.btn').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.22,y:(e.clientY-r.top-r.height/2)*.3,duration:.35})});b.addEventListener('mouseleave',()=>gsap.to(b,{x:0,y:0,duration:.6,ease:'elastic.out(1,.4)'}))});
 const hc=$('#heroCard');hc.addEventListener('mousemove',e=>{const r=hc.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;gsap.to(hc,{rotateY:x*8,rotateX:-y*8,transformPerspective:1000,duration:.5})});hc.addEventListener('mouseleave',()=>gsap.to(hc,{rotateY:0,rotateX:0,duration:.7}))}
/* coin */
const cc=$('#coin canvas');
if(window.THREE&&cc){const T=THREE;const r=new T.WebGLRenderer({canvas:cc,alpha:true,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(220,220,false);
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,50);cam.position.set(0,0,5.4);
 const ec=document.createElement('canvas');ec.width=512;ec.height=256;const x=ec.getContext('2d');const gr=x.createLinearGradient(0,0,512,0);gr.addColorStop(0,'#e8206a');gr.addColorStop(.35,'#fff');gr.addColorStop(.6,'#1fb0f0');gr.addColorStop(1,'#8050f0');x.fillStyle=gr;x.fillRect(0,0,512,256);x.fillStyle='rgba(0,0,0,.5)';x.fillRect(0,0,512,70);
 const et=new T.CanvasTexture(ec);et.mapping=T.EquirectangularReflectionMapping;sc.environment=et;
 const fc=document.createElement('canvas');fc.width=fc.height=512;const f=fc.getContext('2d');const fg=f.createRadialGradient(256,256,20,256,256,256);fg.addColorStop(0,'#ffe27a');fg.addColorStop(1,'#d79a1c');f.fillStyle=fg;f.fillRect(0,0,512,512);
 f.strokeStyle='rgba(120,70,0,.7)';f.lineWidth=14;f.beginPath();f.arc(256,256,226,0,7);f.stroke();f.lineWidth=4;f.beginPath();f.arc(256,256,206,0,7);f.stroke();
 f.fillStyle='#7a4a05';f.textAlign='center';f.font='900 150px Montserrat,sans-serif';f.fillText('N',256,238);f.font='800 56px Montserrat,sans-serif';f.fillText('PLAY',256,320);f.font='700 34px Montserrat,sans-serif';f.fillText('12 MESES',256,380);
 const ft=new T.CanvasTexture(fc);ft.anisotropy=8;ft.center.set(.5,.5);ft.rotation=Math.PI/2;
 const side=new T.MeshStandardMaterial({color:0xe3a82a,metalness:1,roughness:.22}),face=new T.MeshStandardMaterial({map:ft,metalness:.9,roughness:.3});
 const coin=new T.Mesh(new T.CylinderGeometry(1.5,1.5,.22,96),[side,face,face]);coin.rotation.x=Math.PI/2;const grp=new T.Group();grp.add(coin);sc.add(grp);
 const l1=new T.DirectionalLight(0xffffff,1.2);l1.position.set(3,4,5);sc.add(l1);sc.add(new T.AmbientLight(0xffffff,.5));
 let on=true;new IntersectionObserver(e=>on=e[0].isIntersecting).observe(cc);
 r.setAnimationLoop(t=>{if(!on)return;t*=.001;grp.rotation.y=t*1.1;grp.rotation.x=Math.sin(t*.8)*.18;grp.position.y=Math.sin(t*1.6)*.08;r.render(sc,cam)})}
})();
