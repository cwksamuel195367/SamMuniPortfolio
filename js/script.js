if(document.getElementById('strip')){
// Each film's YouTube link is the last argument of mk(...)
const IMG={'MI3':'assets/images/cc76a36fe468.jpg','Let’s Connect':'assets/images/3993e0165a40.jpg','SBM Gun Scene':'assets/images/714c332902f6.jpg','La Seule Vie Francaise':'assets/images/2efc8c8713d1.jpg','The Sandal Chase':'assets/images/52088b678472.jpg','Lifelong Investment':'assets/images/e3bbba2708cc.jpg'};
const YT='https://www.youtube.com/@sammoney513';
const mk=(t,r,d,p,u='')=>({t,r,d,p,u,img:IMG[t]||''});
const F=[
  mk('MI3','Director, Producer, Director of Photography','2026','A scene recreation of Mission Impossible III’s cold open. The cinematography and shot composition have been made from scratch with little influence from the actual scene, so as to explore my voice.','https://youtu.be/tgODgxcizgI'),
  mk('Let’s Connect','Producer, Director of Photography','2026','An experimental short, heavily inspired by Nathan Fielder’s The Rehearsal, that uses improv and documentary modes to tell a story nontraditionally. Collin is trying to learn how to talk to girls, so he makes the only rational choice of practicing with a hired actress.','https://youtu.be/f8XrF7_ACms'),
  mk('SBM Gun Scene','Director, Director of Photography','2026','A scene from Stand By Me recreated with a different vision for the cinematography. This was made for a mini class project with an emphasis on the shot composition, shooting order, and coverage.','https://youtu.be/aiwSIeOeZ24'),
  mk('Lifelong Investment','Director, Producer, Director of Photography','2026','A commercial made for the ProVelocity Bat. The company, ProVelocity, graciously let me workshop commercial ideas and work on writing, producing, and directing this narrative form of an advertisement. This wasn’t used for advertising.','https://youtu.be/lxaJa45f_z8'),
  mk('The Sandal Chase','Producer, Director of Photography, Sound Designer','2026','A short absurd chase sequence of the utmost importance. A sandal comes loose and a great effort is made to return it to the owner.','https://youtu.be/X1VcnqcMSM0'),
  mk('La Seule Vie Francaise','Director, Producer, Director of Photography','2026','A music video set to “L’amour C’est Comme Une Cigarette” by Sylvie Vartan. This project focuses on visual storytelling with both photographs and videos, utilizing form to build a francophile’s idealistic world.','https://youtu.be/mGHnx3Cu14k')
];
const strip=document.getElementById('strip'),dots=document.getElementById('dots'),N=F.length;let curK=N;
// three copies of the films (before / real / after) so the slideshow loops in both directions
const card=(f,i,k)=>{const real=k>=N&&k<2*N;return `<div class="film" data-k="${k}" data-i="${i}"${real?'':' aria-hidden="true"'} role="group" aria-label="${f.t}, ${i+1} of ${N}">${f.img?`<img src="${f.img}" alt="${real?f.t+' thumbnail':''}">`:`<div class="ph">${f.t}</div>`}<div class="ov" aria-hidden="true">${f.t}</div></div>`};
strip.innerHTML=[0,1,2].map(c=>F.map((f,i)=>card(f,i,c*N+i)).join('')).join('');
dots.innerHTML=F.map((f,i)=>`<button type="button" data-i="${i}" aria-label="Show ${f.t}"></button>`).join('');
const cards=[...strip.children],mid=c=>c.offsetLeft+c.offsetWidth/2,quiet=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{strip.style.scrollSnapType=''}));
function show(k){curK=k;const i=k%N,f=F[i];
  cards.forEach((c,j)=>c.classList.toggle('on',j===k));
  [...dots.children].forEach((d,j)=>d.setAttribute('aria-current',String(j===i)));
  document.getElementById('role').innerHTML=f.r.split(', ').map(r=>`<li>${r}</li>`).join('');document.getElementById('ftitle').textContent=f.t;
  document.getElementById('fdate').textContent='('+f.d+')';document.getElementById('fdesc').textContent=f.p;document.getElementById('fwatch').href=f.u||YT}
function jump(dx){strip.style.scrollSnapType='none';strip.scrollLeft+=dx;quiet()}
function center(k){strip.style.scrollSnapType='none';strip.scrollLeft=mid(cards[k])-strip.clientWidth/2;quiet();show(k)}
function go(k){k=Math.max(0,Math.min(3*N-1,k));strip.scrollTo({left:mid(cards[k])-strip.clientWidth/2,behavior:rm?'auto':'smooth'});show(k)}
function settle(){const m=strip.scrollLeft+strip.clientWidth/2;let k=0,bd=1e9;
  cards.forEach((c,j)=>{const d=Math.abs(mid(c)-m);if(d<bd){bd=d;k=j}});
  if(k<N){jump(mid(cards[k+N])-mid(cards[k]));k+=N}else if(k>=2*N){jump(mid(cards[k-N])-mid(cards[k]));k-=N}
  if(k!==curK)show(k)}
let st;strip.addEventListener('scroll',()=>{clearTimeout(st);st=setTimeout(settle,90)});
strip.addEventListener('click',e=>{const c=e.target.closest('.film');if(c)go(+c.dataset.k)});
const near=i=>[i,N+i,2*N+i].reduce((a,b)=>Math.abs(b-curK)<Math.abs(a-curK)?b:a);
dots.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(near(+b.dataset.i))});
strip.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(curK+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(curK-1)}});
document.getElementById('prev').onclick=()=>go(curK-1);document.getElementById('next').onclick=()=>go(curK+1);
const filmsView=document.querySelector('[data-view="films"]');
onFilms=()=>requestAnimationFrame(()=>center(N+curK%N));
addEventListener('resize',()=>{if(!filmsView.hidden)center(N+curK%N)});
show(N);
if(!filmsView.hidden)onFilms();

}
if(document.getElementById('row1') && document.getElementById('row2')){
// BTS gallery: add more photos to BTS as { src, alt }; each row shuffles them at random on every load
const BTS=[{src:'assets/images/726e5b4409fe.jpg',alt:'Behind the scenes: a camera operator filming an actor at an outdoor cafe table'},{src:'assets/images/e53a999b19af.jpg',alt:'Behind the scenes: crew and lighting on a dark film set'},{src:'assets/images/f9b6a1275119.jpg',alt:'Behind the scenes: a camera operator and a boom operator filming an actor seated near a desk lamp on a dimly lit set'},{src:'assets/images/ab3e409e7dde.jpg',alt:'Behind the scenes: two crew members leaning over a laptop at a table on a soundstage'},{src:'assets/images/6950f2a32562.jpg',alt:'Behind the scenes: two crew members beside a microphone stand and a large LED light on a soundstage'},{src:'assets/images/f523077b9d91.jpg',alt:'Behind the scenes: a crew member holding a camera with a shotgun microphone next to a person looking down in a hallway'},{src:'assets/images/27649a2639b9.jpg',alt:'Behind the scenes: a low-angle shot of a crew member with a camera and a person writing on a notepad'},{src:'assets/images/14da6049a01c.jpg',alt:'Behind the scenes: crew members filming through a doorway into a dimly lit room'},{src:'assets/images/01537d5862d8.jpg',alt:'Behind the scenes: a crew filming two people seated at a conference table in front of a whiteboard'},{src:'assets/images/e31c16c2f8e2.jpg',alt:'Behind the scenes: a crew member looking at the screen of a mirrorless camera'},{src:'assets/images/3c7aacae2737.jpg',alt:'Behind the scenes: crew setting up lights and gear in a meeting room'},{src:'assets/images/5658f70cb922.jpg',alt:'Behind the scenes: a crew member packing equipment into a bag beside a light stand'}];
const shuffle=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const rowHTML=a=>{const s=h=>{const seen=new Set();return `<div class="set"${h?' aria-hidden="true"':''}>${a.map(p=>{const first=!h&&!seen.has(p.src);seen.add(p.src);return p.src?`<img src="${p.src}" alt="${first?p.alt:''}">`:'<div class="tile"></div>'}).join('')}</div>`};return s(false)+s(true)};
const o1=shuffle(BTS);let o2=shuffle(BTS);if(o2[0]===o1[0])o2=o2.slice(1).concat(o2[0]);
document.getElementById('row1').innerHTML=rowHTML(o1);
document.getElementById('row2').innerHTML=rowHTML(o2);

}
if(document.querySelector('header')){
// Header fades away when scrolling down; returns when scrolling up, at the top, or on keyboard focus
const hdr=document.querySelector('header');let lastY=scrollY,acc=0;
addEventListener('scroll',()=>{const y=scrollY,dy=y-lastY;lastY=y;
  if(y<80){hdr.classList.remove('away');acc=0;return}
  acc=Math.sign(dy)===Math.sign(acc)?acc+dy:dy;
  if(acc>24){hdr.classList.add('away');acc=0}else if(acc<-24){hdr.classList.remove('away');acc=0}},{passive:true});
hdr.addEventListener('focusin',()=>hdr.classList.remove('away'));

}
