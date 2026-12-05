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
/* helix ribbon heroes */
if(window.THREE){const T=THREE;
 document.querySelectorAll('canvas.helix').forEach(hc=>{
  const r=new T.WebGLRenderer({canvas:hc,alpha:true,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,1.5));
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.1,100);cam.position.set(0,0,15);
  const N=120,geo=new T.PlaneGeometry(1.5,.34),cols=[0xe8206a,0x8050f0,0x1fb0f0,0xc7ff58],g=new T.Group();sc.add(g);const items=[];
  for(let s=0;s<2;s++)for(let i=0;i<N;i++){const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:cols[(i+s*2)%3],transparent:true,opacity:.8,side:T.DoubleSide}));if(i%23===0)m.material.color.setHex(cols[3]);items.push({m,i,s});g.add(m)}
  g.rotation.z=-.5;g.position.x=1.5;
  const size=()=>{const w=hc.clientWidth,h=hc.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};size();addEventListener('resize',size);
  let on=true,sy=0;new IntersectionObserver(e=>on=e[0].isIntersecting).observe(hc);addEventListener('scroll',()=>sy=scrollY,{passive:true});
  r.setAnimationLoop(t=>{if(!on)return;t*=.001;items.forEach(({m,i,s})=>{const u=i/N,a=u*Math.PI*6+t*.6+s*Math.PI+sy*.004,y=(u-.5)*17;m.position.set(Math.cos(a)*3.4,y,Math.sin(a)*3.4);m.rotation.set(0,-a+Math.PI/2,Math.sin(a+t)*.4)});g.rotation.y=sy*.0015;r.render(sc,cam)})})}
})();
