(function(){
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* liquid glass contour dock */
const bar=document.getElementById('lgc');
if(bar){const links=[...bar.querySelectorAll('a')],svg=bar.querySelector('.lgc-line'),ps=svg.querySelectorAll('path');
 let cur=null,from=null,anim=0;
 const path=(x0,x1,W,H)=>{const y=H-1,top=H-1-Math.min(34,H-10),k=Math.min(18,(x1-x0)/3);return `M0 ${y} L${Math.max(0,x0-k)} ${y} C${x0} ${y} ${x0} ${top} ${x0+k} ${top} L${x1-k} ${top} C${x1} ${top} ${x1} ${y} ${x1+k} ${y} L${W} ${y}`};
 const draw=(a,b)=>{const W=bar.offsetWidth,H=bar.offsetHeight;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);const d=path(a,b,W,H);ps.forEach(p=>p.setAttribute('d',d))};
 function go(l){if(l===cur)return;links.forEach(a=>a.classList.toggle('on',a===l));const t0=l.offsetLeft+2,t1=l.offsetLeft+l.offsetWidth-2;
  if(!from||rm){from=[t0,t1];draw(t0,t1);cur=l;return}
  const f=from.slice(),s=performance.now(),dir=t0>f[0]?1:-1;cancelAnimationFrame(anim);
  (function step(n){const p=Math.min(1,(n-s)/520),e=1-Math.pow(1-p,3),pl=Math.min(1,e*1.35),pt=Math.max(0,(e-.25)/.75);
   const a=dir>0?f[0]+(t0-f[0])*pt:f[0]+(t0-f[0])*pl,b=dir>0?f[1]+(t1-f[1])*pl:f[1]+(t1-f[1])*pt;
   draw(a,b);from=[a,b];if(p<1)anim=requestAnimationFrame(step);else from=[t0,t1]})(s);cur=l}
 const ids=links.map(l=>l.dataset.s);
 function spy(){let best=null;const mid=innerHeight*.4;ids.forEach((id,i)=>{const el=document.getElementById(id);if(!el)return;const r=el.getBoundingClientRect();if(r.top<=mid&&r.bottom>mid)best=links[i]});go(best||links[0])}
 addEventListener('scroll',spy,{passive:true});addEventListener('resize',()=>{if(cur){from=null;const c=cur;cur=null;go(c)}});
 addEventListener('load',()=>{from=null;cur=null;spy()});setTimeout(spy,300)}
if(rm)return;
/* scrubbed big text band */
if(window.gsap&&window.ScrollTrigger){
 gsap.fromTo('.b1',{x:'0%'},{x:'-45%',ease:'none',scrollTrigger:{trigger:'.bigtext',start:'top bottom',end:'bottom top',scrub:.6}});
 gsap.fromTo('.b2',{x:'-45%'},{x:'0%',ease:'none',scrollTrigger:{trigger:'.bigtext',start:'top bottom',end:'bottom top',scrub:.6}});
 /* 3D parallax gallery */
 if(matchMedia('(min-width:981px)').matches){document.querySelectorAll('.g').forEach(g=>{const d=+g.dataset.d;
  gsap.fromTo(g,{y:120*d},{y:-120*d,ease:'none',scrollTrigger:{trigger:'#galStage',start:'top bottom',end:'bottom top',scrub:true}})});
  const st=document.getElementById('galStage');st.addEventListener('mousemove',e=>{const r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;document.querySelectorAll('.g').forEach(g=>{const d=+g.dataset.d;gsap.to(g,{x:x*-50*d,rotateX:y*-6*d,duration:.7,overwrite:'auto'})})});
  st.addEventListener('mouseleave',()=>gsap.to('.g',{x:0,rotateX:0,duration:.9}))}
 /* cursor glow */
 if(matchMedia('(hover:hover)').matches){const g=document.createElement('div');g.className='glow';document.body.appendChild(g);const gx=gsap.quickTo(g,'x',{duration:.6}),gy=gsap.quickTo(g,'y',{duration:.6});addEventListener('mousemove',e=>{gx(e.clientX);gy(e.clientY)})}}
/* helix ribbon of app screenshots (21st.dev Helix Ribbon Hero, adapted) */
if(window.THREE){const T=THREE;
 const SRC=['assets/premium-home.webp','assets/padrao-home.webp','assets/login_roku.jpg','assets/card-macbook-noma-play.png'];
 const W=720,H=450;
 const cards=SRC.map(src=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),t=new T.CanvasTexture(c);t.anisotropy=4;
  const im=new Image();im.onload=()=>{x.clearRect(0,0,W,H);x.save();x.beginPath();x.roundRect(6,6,W-12,H-12,34);x.clip();x.fillStyle='#1d1650';x.fillRect(0,0,W,H);
   const r=Math.min(W/im.width,H/im.height)*1,fit=src.includes('card-macbook')?Math.min(W/im.width,H/im.height):Math.max(W/im.width,H/im.height);
   x.drawImage(im,(W-im.width*fit)/2,(H-im.height*fit)/2,im.width*fit,im.height*fit);x.restore();x.lineWidth=6;x.strokeStyle='rgba(255,255,255,.85)';x.beginPath();x.roundRect(6,6,W-12,H-12,34);x.stroke();t.needsUpdate=true};im.src=src;return t});
 document.querySelectorAll('canvas.helix').forEach(hc=>{
  const r=new T.WebGLRenderer({canvas:hc,alpha:true,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,1.5));
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.1,100);cam.position.set(0,0,15);
  const N=12,geo=new T.PlaneGeometry(3.0,1.875),g=new T.Group();sc.add(g);const items=[];
  for(let i=0;i<N;i++){const m=new T.Mesh(geo,new T.MeshBasicMaterial({map:cards[i%cards.length],transparent:true,side:T.DoubleSide}));items.push({m,i});g.add(m)}
  g.rotation.z=-.35;g.position.x=1.2;
  const size=()=>{const w=hc.clientWidth,h=hc.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};size();addEventListener('resize',size);
  let on=true,sy=0;new IntersectionObserver(e=>on=e[0].isIntersecting).observe(hc);addEventListener('scroll',()=>sy=scrollY,{passive:true});
  r.setAnimationLoop(t=>{if(!on)return;t*=.001;items.forEach(({m,i})=>{const u=i/N,a=u*Math.PI*2*1.6+t*.55+sy*.003,y=(u-.5)*17+Math.sin(t*.5+i)*.2;m.position.set(Math.cos(a)*4.4,y,Math.sin(a)*4.4);m.rotation.set(0,-a+Math.PI/2,Math.sin(a+t)*.12);m.material.opacity=Math.sin(a)>-.3?1:.55});g.rotation.y=sy*.0012;r.render(sc,cam)})})}
})();
(function(){
const top=document.getElementById('top-bar');
if(top){const f=()=>top.classList.toggle('scrolled',scrollY>30);addEventListener('scroll',f,{passive:true});f()}
/* warp carousel */
const tr=document.getElementById('wcTrack');
if(tr){const it=[...tr.children],n=it.length,dots=document.getElementById('wcDots');let cur=0,timer;
 it.forEach((_,i)=>{const d=document.createElement('i');d.onclick=()=>{go(i);restart()};dots.appendChild(d)});
 function lay(){const mob=innerWidth<700,step=mob?.55:.62;it.forEach((el,i)=>{let o=i-cur;if(o>n/2)o-=n;if(o<-n/2)o+=n;const a=Math.abs(o);
  el.style.transform=`translateX(calc(-50% + ${o*step*100}%)) translateZ(${-a*140}px) rotateY(${-o*32}deg) scale(${1-a*.14})`;
  el.style.opacity=a>1.6?0:1-a*.28;el.style.zIndex=10-Math.round(a);el.style.filter=a?`blur(${a*1.2}px) brightness(${1-a*.2})`:'none'});
  [...dots.children].forEach((d,i)=>d.classList.toggle('on',i===cur))}
 function go(i){cur=(i+n)%n;lay()}
 document.getElementById('wcPrev').onclick=()=>{go(cur-1);restart()};document.getElementById('wcNext').onclick=()=>{go(cur+1);restart()};
 function restart(){clearInterval(timer);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>go(cur+1),3800)}
 let sx=null;tr.addEventListener('pointerdown',e=>sx=e.clientX);addEventListener('pointerup',e=>{if(sx===null)return;const d=e.clientX-sx;sx=null;if(Math.abs(d)>40){go(cur+(d<0?1:-1));restart()}});
 addEventListener('resize',lay);lay();restart()}
/* tilted grid: columns drift in opposite directions */
if(window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.querySelectorAll('.tcol').forEach((c,i)=>{const h=c.scrollHeight/2;gsap.fromTo(c,{y:i%2?-h:0},{y:i%2?0:-h,duration:28+i*4,ease:'none',repeat:-1})})}
})();
