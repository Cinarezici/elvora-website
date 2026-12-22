// Scroll scenes: pre-rendered frames on a canvas. Only a small window of decoded frames is kept in memory.
// Neighbouring frames are blended while the page moves, and the scene settles on a whole frame when it stops.
const T=JSON.parse(document.getElementById('metin').textContent),BASE=new URL('.',import.meta.url).href;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],Q=new URLSearchParams(location.search);
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches||Q.has('still')||navigator.connection?.saveData;
const tallQ=matchMedia('(max-aspect-ratio: 9/10)'),stackQ=matchMedia('(max-width:1099px),(max-aspect-ratio:9/10)');let tall=tallQ.matches;
if(still)document.documentElement.classList.add('stat');
const SETS={a:{n:250,m:95},b:{n:154,m:71}};

// one small download queue for everything below the first screen: section photos go before frames, failures are retried
const net={q:[],n:0,add(url,p,k,done,ok=()=>1){this.q.push({url,p,k,done,ok,t:0});this.run()},raise(k){this.q.forEach(e=>{if(e.k==k&&e.p>2)e.p-=2});this.run()},
  run(){while(this.n<12&&this.q.length){let b=0;this.q.forEach((e,i)=>{if(e.p<this.q[b].p)b=i});const e=this.q.splice(b,1)[0];if(!e.ok())continue;this.n++;
    fetch(e.url).then(r=>{if(!r.ok)throw r.status;return r.blob()}).then(e.done).catch(()=>{if(e.t++<4)setTimeout(()=>{this.q.push(e);this.run()},250*2**e.t)}).finally(()=>{this.n--;this.run()})}}};
// photos: picked by the browser from <picture>, asked for early, asked again if the connection drops
const pics=$$('picture img,img.bars').filter(i=>i.loading=='lazy'&&i.getClientRects().length);
const srcOf=i=>{const s=i.parentNode.querySelector('source');return s&&matchMedia(s.media).matches?s.srcset:i.getAttribute('src')};
function photo(i,p){if(i.dataset.ask){net.q.forEach(e=>{if(e.k==i&&p<e.p)e.p=p});return net.run()}i.dataset.ask=1;net.add(srcOf(i),p,i,()=>{i.loading='eager'})}
pics.forEach(i=>i.addEventListener('error',()=>{const t=+(i.dataset.t||0);if(t>3)return;i.dataset.t=t+1;setTimeout(()=>{const s=i.parentNode.querySelector('source'),[e,k]=s&&matchMedia(s.media).matches?[s,'srcset']:[i,'src'];e.setAttribute(k,e.getAttribute(k).split('?')[0]+'?r='+t)},400*2**t)}));

class Seq{
  constructor(key,cv,fx,fy){this.k=key;this.cv=cv;this.g=cv.getContext('2d');this.fx=fx;this.fy=fy;this.reset()}
  reset(){this.dir=(tall?'m':'')+this.k;this.n=SETS[this.k][tall?'m':'n'];this.blob=[];this.bmp?.forEach(b=>b?.close?.());this.bmp=[];this.busy={};this.last=-1;this.hi=null;this.f=0;this.v=0;this.act=0;this.live=0;this.gen=(this.gen||0)+1;this.loading=false;this.cv.classList.remove('on')}
  load(near){if(this.loading){if(near&&!this.near){this.near=1;net.raise(this.gk)}return}this.loading=true;this.near=near;const g=this.gen,k=this.gk=this.dir+g,o=[],ok=()=>g==this.gen;
    for(const s of[24,12,6,3,2,1])for(let i=0;i<this.n;i+=s)if(!o.includes(i))o.push(i);if(!o.includes(this.n-1))o.splice(11,0,this.n-1);
    o.forEach((i,q)=>net.add(`${BASE}img/${this.dir}/${String(i).padStart(3,'0')}.webp?v=2`,q<12?(near?1:3):near?2:4,k,b=>{if(!ok())return;this.blob[i]=b;if(Math.abs(i-this.f)<24)this.need();else if(!this.cv.classList.contains('on'))tick()},ok));
    net.add(`${BASE}img/${this.dir}1.webp?v=2`,3,k,b=>createImageBitmap(b).then(b=>{if(ok()){this.hi=b;tick()}}),ok)}
  // decode a few frames at a time, nearest first, looking further ahead in the direction of travel
  need(){const c=Math.round(this.f),g=this.gen,up=this.v>=0;for(let q=0;q<=40&&this.act<6;q++){const d=q%3?Math.ceil(q*2/3):q/3,i=c+((q%3?1:-1)*(up?1:-1))*d;if(i<0||i>=this.n||Math.abs(i-c)>(q%3?20:8)||this.bmp[i]||this.busy[i]||!this.blob[i])continue;this.busy[i]=1;this.act++;createImageBitmap(this.blob[i]).then(b=>{if(g!=this.gen)return b.close();this.busy[i]=0;this.act--;this.bmp[i]=b;this.need();tick()},()=>{if(g==this.gen){this.busy[i]=0;this.act--}})}
    this.bmp.forEach((b,i)=>{if(b&&Math.abs(i-c)>24&&i%48){b.close();delete this.bmp[i]}})}
  fit(w,h){const W=tall?720:1600,H=tall?1560:1000,s=Math.max(w/W,h/H);return{s,x:(w-W*s)*this.fx(),y:(h-H*s)*this.fy(),W,H}}
  draw(t){const p=this.f;this.f=t*(this.n-1);if(this.f!=p)this.v=this.f-p;this.need();const c=Math.round(this.f);let i=Math.floor(this.f),a=this.f-i,j=-1;
    if(this.bmp[i]&&this.bmp[i+1]){const m=this.live;a=mix(a<.5?0:1,a,m);j=i+1;if(a<.02)j=-1;else if(a>.98){i=j;j=-1}}
    else{i=-1;for(let d=0;d<this.n&&i<0;d++){if(this.bmp[c-d])i=c-d;else if(this.bmp[c+d])i=c+d}if(i<0)return}
    const end=t>.9985&&this.hi,w=this.w||=this.cv.clientWidth,h=this.h||=this.cv.clientHeight,r=Math.min(devicePixelRatio||1,2,(end?2400:tall?1000:1600)/w),pw=Math.round(w*r),ph=Math.round(h*r);if(this.cv.width!=pw||this.cv.height!=ph){this.cv.width=pw;this.cv.height=ph;this.last=-1}
    const key=end?-2:j<0?i:i+a;if(key==this.last)return;this.last=key;const f=this.fit(pw,ph),g=this.g,put=b=>g.drawImage(b,f.x,f.y,f.W*f.s,f.H*f.s);g.imageSmoothingQuality='high';g.globalAlpha=1;put(end||this.bmp[i]);if(!end&&j>=0){g.globalAlpha=a;put(this.bmp[j]);g.globalAlpha=1}this.cv.classList.add('on')}
}

const A=$('.warm'),B=$('.letter'),hero=$('.hero'),day=$('.warm .day'),dB=$('b',day),dS=$('span',day);
// in stacked layouts the letter scene is pinned on its own and the notes follow it
const stB=$('.stage',B);let pin=null;
function stack(){if(stackQ.matches&&!pin){pin=document.createElement('div');pin.className='pin';const c=document.createElement('div');c.className='cam';c.append(...[...stB.children].filter(e=>!e.matches('.notes')));pin.append(c);stB.prepend(pin)}else if(!stackQ.matches&&pin){const n=$('.notes',stB);[...pin.firstChild.children].forEach(e=>stB.insertBefore(e,n));pin.remove();pin=null}}
stack();
const sa=new Seq('a',$('canvas',A),()=>tall?.5:.7,()=>tall?.62:.7),sb=new Seq('b',$('canvas',B),()=>.5,()=>tall?.15:.5);
const prog=(el,h=innerHeight)=>{const r=el.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-h))};
const goal=()=>still?[0,1]:[prog(A),prog(pin||B)];let cur=goal();

function sceneA(p){
  const t=sm(0,1,clamp((p-.03)/.85))*.35+clamp((p-.03)/.85)*.65;sa.t=t;
  const h=1-sm(.02,.09,p);hero.style.opacity=h;hero.style.visibility=h<.01?'hidden':'';
  const d=clamp(Math.floor(1+(p-.1)/.75*14),1,15),on=sm(.09,.14,p);day.style.opacity=on;
  if(day.dataset.d!=d){day.dataset.d=d;dB.textContent=T.day.replace('{n}',d);dS.textContent=d>14?T.ready:T.each.replace('{n}',Math.min(15,d*2))}
  if(t<.002&&!sa.loading)return;t<.002?sa.cv.classList.remove('on'):sa.draw(t);
}
// same camera as the render, so the live text sits exactly on the rendered sheet
const V=(x,e)=>1-(Math.sqrt(x*x+e*e)-e)/(Math.sqrt(1+e*e)-e),clip=$('.clip'),paper=$('.paper'),ask=$('.ask'),ex=$('.ex'),notes=$$('.notes li'),ks=$$('[data-k]',paper);
function sceneB(p){
  const m=tall,t=still?1:clamp(p/(pin?.9:.62));sb.t=t;if(!still)sb.draw(t);
  const r=sm(.34,1,t),c=sm(0,.5,t),L=m?[204,292]:[206,142],rise=mix(m?-150:0,m?162:163,r),cy=mix(m?118:84,m?290:232,c),fov=(m?16.35:8.25)*Math.PI/180;
  const w=sb.w||=sb.cv.clientWidth,h=sb.h||=sb.cv.clientHeight,f=sb.fit(w,h),mm=f.H*f.s/2/(Math.tan(fov/2)*1699.15),cx=f.x+f.W*f.s/2,yy=f.y+f.H*f.s/2,X=x=>cx+x*mm,Y=y=>yy-(y-cy)*mm;
  const dw=m?408:824,k=L[0]*mm/dw,top=3+rise+L[1];clip.style.transform=`translate(${X(-L[0]/2)}px,${Y(top)}px) scale(${k})`;
  const u=dw/L[0],pt=(x,y)=>`${((x+L[0]/2)*u).toFixed(1)}px ${((top-y)*u).toFixed(1)}px`;
  if(3+rise<150){const P=[];for(let i=0;i<=14;i++){const a=75*(1-i/14),x=110-113.3*V(a/75,.05);if(x<0)break;P.push([x,Math.max(75+a,86.25*V(Math.min(1,x/110),.045))])}
    clip.style.clipPath=`polygon(${[pt(-130,top+5),pt(130,top+5),pt(130,150),...P.map(q=>pt(q[0],q[1])),pt(0,86.3),...P.reverse().map(q=>pt(-q[0],q[1])),pt(-130,150)].join()})`}else clip.style.clipPath='none';
  clip.style.visibility=t<.34?'hidden':'';
  ask.style.opacity=still?0:1-sm(.04,.16,t);ex.style.opacity=sm(.9,1,t);ex.style.top=(Y(top)-16)+'px';
  if(pin){paper.classList.remove('dim');notes.forEach(n=>n.classList.add('on'));return}
  const q=still?9:(p-.64)/.064,act=q>=5?-1:Math.floor(q);
  notes.forEach((n,i)=>n.classList.toggle('on',q>=i));
  const key=[w,h,document.fonts?.status].join();if(t>=1&&laid!=key){laid=key;const lx=X(-L[0]/2),rx=X(L[0]/2),W=Math.min(290,lx-38-28);let ends={l:0,r:0};
  notes.forEach((n,i)=>{const e=$(`[data-k="${i}"]`),y0=e?Y(top)+(e.offsetTop+2)*k:Y(3+rise)-96,s=n.classList.contains('l')?'l':'r',y=Math.max(y0,ends[s]);ends[s]=y+n.offsetHeight+22;n.style.cssText=`--w:${W}px;top:${y}px;${s=='l'?`left:${lx-38-W}px;text-align:right`:`left:${rx+38}px`}`})}
  paper.classList.toggle('dim',act>=0&&act<4);ks.forEach(e=>e.classList.toggle('hot',+e.dataset.k==act));
}
let laid='';
let run=false;
function tick(){if(!run){run=true;requestAnimationFrame(step)}}
let lt=0;function step(now){const g=goal(),dt=Math.min(50,now-lt||16);lt=now;const k=jump?1:1-Math.exp(-dt/70);let more=false;cur=cur.map((c,i)=>{const n=Math.abs(g[i]-c)<.0004?g[i]:c+(g[i]-c)*k;if(n!=g[i])more=true;return n});jump=false;for(const[q,i]of[[sa,0],[sb,1]]){const on=Math.abs(g[i]-cur[i])>.0004?1:0,l=q.live+(on-q.live)*(1-Math.exp(-dt/(on?40:110)));q.live=Math.abs(on-l)<.02?on:l;if(q.live!=on)more=true}sceneA(cur[0]);sceneB(cur[1]);run=false;if(more)tick()}
let jump=true;tick();
addEventListener('scroll',tick,{passive:true});
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{stack();if(tallQ.matches!=tall){tall=tallQ.matches;sa.reset();sb.reset();if(!still){sa.load()}}sa.last=sb.last=-1;sa.w=sa.h=sb.w=sb.h=0;laid='';jump=true;tick()},60)});
document.fonts?.ready.then(tick);
if(!still){
  const go=()=>setTimeout(()=>{sa.load(scrollY<innerHeight*4);pics.forEach(i=>photo(i,2))},100);document.readyState=='complete'?go():addEventListener('load',go);addEventListener('scroll',()=>{if(scrollY<innerHeight*4)sa.load(1)},{once:true,passive:true});
  new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){sb.load(1);o.disconnect()}},{rootMargin:'250% 0px'}).observe(B);
}

// a menu jump moves the photos of that section and its neighbours to the front of the queue
$$('a[href^="#"]').forEach(a=>{const f=()=>{const t=$(a.getAttribute('href'));if(!t)return;$$('img',t).concat($$('img',t.nextElementSibling||t)).forEach(i=>pics.includes(i)&&photo(i,0));if(t==B)sb.load(1)};a.addEventListener('pointerenter',f);a.addEventListener('focus',f);a.addEventListener('click',f)});

// packages
const P=T.P;
const conf=$('.conf'),upd=()=>{const v=+conf.pk.value,u=conf.up;$('.up').classList.toggle('off',v==1);if(v==1)u.checked=false;const d=P[u.checked?2:v];$$('[data-f]',conf).forEach(e=>{if(e.textContent!=d[e.dataset.f])e.textContent=d[e.dataset.f]});const big=v==1||u.checked;$$('.view img').forEach(i=>i.classList.toggle('on',(+i.dataset.p==1)==big))};
conf.addEventListener('change',upd);upd();
$('[data-go]').addEventListener('click',()=>{$('#pk').selectedIndex=conf.up.checked?3:+conf.pk.value+1});

// form: checks the fields, then sends them to Formspree
const F=$('.ask-form'),chk=e=>{const ok=e.checkValidity(),b=e.closest('.f');let m=$('.err',b);e.setAttribute('aria-invalid',!ok);if(ok){m?.remove();return true}if(!m){m=document.createElement('span');m.className='err';m.id=e.id+'-h';b.append(m);e.setAttribute('aria-describedby',[e.id=='kim'?'kimy':'',m.id].join(' ').trim())}m.textContent=e.dataset.e;return false};
F.addEventListener('submit',async ev=>{ev.preventDefault();const bad=$$('[required]',F).filter(e=>!chk(e));const s=$('[role=status]',F);if(bad.length){s.textContent='';bad[0].focus();return}const btn=$('button',F),t=btn.textContent;btn.disabled=true;btn.textContent=T.sending;s.textContent='';
  try{const r=await fetch(F.action,{method:'POST',headers:{Accept:'application/json'},body:new FormData(F)});if(!r.ok)throw r.status;
    const d=document.createElement('div');d.className='done';d.tabIndex=-1;d.innerHTML=`<h3>${T.okh}</h3><p>${T.okp}</p>`;F.replaceWith(d);d.focus({preventScroll:true})
  }catch{btn.disabled=false;btn.textContent=t;s.innerHTML=T.fail.replace('{a}','<a href="mailto:cinar@elvoraglobal.com">cinar@elvoraglobal.com</a>')}});
F.addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid')=='true')chk(e.target)});

// language menu: closes on outside click or Escape; the main site (Turkish and English) follows the choice
const LM=$('.lang'),keep=l=>{try{localStorage.setItem('elvora-lang',l=='tr'?'tr':'en')}catch{}};
document.addEventListener('click',e=>{if(!LM.contains(e.target))LM.open=false});LM.addEventListener('keydown',e=>{if(e.key=='Escape'){LM.open=false;$('summary',LM).focus()}});
$$('a',LM).forEach(a=>a.addEventListener('click',()=>keep(a.lang)));

// ?p=a:0.5 or ?p=b:0.8 or ?p=#paket opens the page at that state
const dbg=Q.get('p');if(dbg){const go=()=>{const[s,v]=dbg.split(':'),el=s=='a'?A:s=='b'?(pin||B):$(s[0]=='#'?s:'#'+s);if(!el)return;const r=el.getBoundingClientRect();scrollTo(0,scrollY+r.top+(v?v*(r.height-innerHeight):0));jump=true;tick()};go();addEventListener('load',go);[300,900,1800].forEach(t=>setTimeout(go,t))}
window.__seq={sa,sb,net};
