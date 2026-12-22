// Scroll scenes: pre-rendered frames on a canvas. Only a small window of decoded frames is kept in memory.
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],Q=new URLSearchParams(location.search);
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches||Q.has('still')||navigator.connection?.saveData;
const tallQ=matchMedia('(max-aspect-ratio: 9/10)'),stackQ=matchMedia('(max-width:1099px),(max-aspect-ratio:9/10)');let tall=tallQ.matches;
if(still)document.documentElement.classList.add('stat');
const SETS={a:{n:84,m:48},b:{n:52,m:36}};

// one small download queue for everything below the first screen: section photos go before frames, failures are retried
const net={q:[],n:0,add(url,p,k,done,ok=()=>1){this.q.push({url,p,k,done,ok,t:0});this.run()},raise(k){this.q.forEach(e=>{if(e.k==k&&e.p>2)e.p-=2});this.run()},
  run(){while(this.n<4&&this.q.length){let b=0;this.q.forEach((e,i)=>{if(e.p<this.q[b].p)b=i});const e=this.q.splice(b,1)[0];if(!e.ok())continue;this.n++;
    fetch(e.url).then(r=>{if(!r.ok)throw r.status;return r.blob()}).then(e.done).catch(()=>{if(e.t++<4)setTimeout(()=>{this.q.push(e);this.run()},250*2**e.t)}).finally(()=>{this.n--;this.run()})}}};
// photos: picked by the browser from <picture>, asked for early, asked again if the connection drops
const pics=$$('picture img,img.bars').filter(i=>i.loading=='lazy'&&i.getClientRects().length);
const srcOf=i=>{const s=i.parentNode.querySelector('source');return s&&matchMedia(s.media).matches?s.srcset:i.getAttribute('src')};
function photo(i,p){if(i.dataset.ask){net.q.forEach(e=>{if(e.k==i&&p<e.p)e.p=p});return net.run()}i.dataset.ask=1;net.add(srcOf(i),p,i,()=>{i.loading='eager'})}
pics.forEach(i=>i.addEventListener('error',()=>{const t=+(i.dataset.t||0);if(t>3)return;i.dataset.t=t+1;setTimeout(()=>{const s=i.parentNode.querySelector('source'),[e,k]=s&&matchMedia(s.media).matches?[s,'srcset']:[i,'src'];e.setAttribute(k,e.getAttribute(k).split('?')[0]+'?r='+t)},400*2**t)}));

class Seq{
  constructor(key,cv,fx,fy){this.k=key;this.cv=cv;this.g=cv.getContext('2d');this.fx=fx;this.fy=fy;this.reset()}
  reset(){this.dir=(tall?'m':'')+this.k;this.n=SETS[this.k][tall?'m':'n'];this.blob=[];this.bmp?.forEach(b=>b?.close?.());this.bmp=[];this.busy={};this.last=-1;this.hi=null;this.f=0;this.gen=(this.gen||0)+1;this.loading=false;this.cv.classList.remove('on')}
  load(near){if(this.loading){if(near&&!this.near){this.near=1;net.raise(this.gk)}return}this.loading=true;this.near=near;const g=this.gen,k=this.gk=this.dir+g,o=[],ok=()=>g==this.gen;
    for(const s of[8,4,2,1])for(let i=0;i<this.n;i+=s)if(!o.includes(i))o.push(i);if(!o.includes(this.n-1))o.splice(11,0,this.n-1);
    o.forEach((i,q)=>net.add(`img/${this.dir}/${String(i).padStart(3,'0')}.webp`,q<12?(near?1:3):near?2:4,k,b=>{if(!ok())return;this.blob[i]=b;if(Math.abs(i-this.f)<9)this.need();else if(!this.cv.classList.contains('on'))tick()},ok));
    net.add(`img/${this.dir}1.webp`,3,k,b=>createImageBitmap(b).then(b=>{if(ok()){this.hi=b;tick()}}),ok)}
  need(){const c=Math.round(this.f),g=this.gen;for(let d=0;d<=9;d++)for(const i of d?[c+d,c-d]:[c]){if(i<0||i>=this.n||this.bmp[i]||this.busy[i]||!this.blob[i])continue;this.busy[i]=1;createImageBitmap(this.blob[i]).then(b=>{this.busy[i]=0;if(g!=this.gen)return b.close();this.bmp[i]=b;tick()})}
    this.bmp.forEach((b,i)=>{if(b&&Math.abs(i-c)>14&&i%8){b.close();delete this.bmp[i]}})}
  fit(w,h){const W=tall?720:1600,H=tall?1560:1000,s=Math.max(w/W,h/H);return{s,x:(w-W*s)*this.fx(),y:(h-H*s)*this.fy(),W,H}}
  draw(t){this.f=t*(this.n-1);const c=Math.round(this.f);this.need();if(!this.bmp.length)return;let i=-1;for(let d=0;d<this.n&&i<0;d++){if(this.bmp[c-d])i=c-d;else if(this.bmp[c+d])i=c+d}if(i<0)return;
    const end=t>.9985&&this.hi,w=this.w||=this.cv.clientWidth,h=this.h||=this.cv.clientHeight,r=Math.min(devicePixelRatio||1,2,(end?2400:tall?1000:1600)/w),pw=Math.round(w*r),ph=Math.round(h*r);if(this.cv.width!=pw||this.cv.height!=ph){this.cv.width=pw;this.cv.height=ph;this.last=-1}
    if(end)i=-2;if(i==this.last)return;this.last=i;const f=this.fit(pw,ph);this.g.imageSmoothingQuality='high';this.g.drawImage(end||this.bmp[i],f.x,f.y,f.W*f.s,f.H*f.s);this.cv.classList.add('on')}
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
  if(day.dataset.d!=d){day.dataset.d=d;dB.textContent=d+'. gün';dS.textContent=d>14?'Hesaplar hazır. İlk mailiniz bugün yola çıkar.':`Her hesap bugün ${Math.min(15,d*2)} mail gönderiyor.`}
  if(t<.002&&!sa.loading)return;t<.002?sa.cv.classList.remove('on'):sa.draw(t);
}
// same camera as the render, so the live text sits exactly on the rendered sheet
const V=(x,e)=>1-(Math.sqrt(x*x+e*e)-e)/(Math.sqrt(1+e*e)-e),clip=$('.clip'),paper=$('.paper'),ask=$('.ask'),ex=$('.ex'),notes=$$('.notes li'),ks=$$('[data-k]',paper);
function sceneB(p){
  const m=tall,t=still?1:clamp(p/(pin?.86:.58));sb.t=t;if(!still)sb.draw(t);
  const r=sm(.34,1,t),c=sm(0,.5,t),L=m?[204,292]:[206,142],rise=mix(m?-150:0,m?162:163,r),cy=mix(m?118:84,m?290:232,c),fov=(m?16.35:8.25)*Math.PI/180;
  const w=sb.w||=sb.cv.clientWidth,h=sb.h||=sb.cv.clientHeight,f=sb.fit(w,h),mm=f.H*f.s/2/(Math.tan(fov/2)*1699.15),cx=f.x+f.W*f.s/2,yy=f.y+f.H*f.s/2,X=x=>cx+x*mm,Y=y=>yy-(y-cy)*mm;
  const dw=m?408:824,k=L[0]*mm/dw,top=3+rise+L[1];clip.style.transform=`translate(${X(-L[0]/2)}px,${Y(top)}px) scale(${k})`;
  const u=dw/L[0],pt=(x,y)=>`${((x+L[0]/2)*u).toFixed(1)}px ${((top-y)*u).toFixed(1)}px`;
  if(3+rise<150){const P=[];for(let i=0;i<=14;i++){const a=75*(1-i/14),x=110-113.3*V(a/75,.05);if(x<0)break;P.push([x,Math.max(75+a,86.25*V(Math.min(1,x/110),.045))])}
    clip.style.clipPath=`polygon(${[pt(-130,top+5),pt(130,top+5),pt(130,150),...P.map(q=>pt(q[0],q[1])),pt(0,86.3),...P.reverse().map(q=>pt(-q[0],q[1])),pt(-130,150)].join()})`}else clip.style.clipPath='none';
  clip.style.visibility=t<.34?'hidden':'';
  ask.style.opacity=still?0:1-sm(.04,.16,t);ex.style.opacity=sm(.9,1,t);ex.style.top=(Y(top)-16)+'px';
  if(pin){paper.classList.remove('dim');notes.forEach(n=>n.classList.add('on'));return}
  const q=still?9:(p-.6)/.075,act=q>=5?-1:Math.floor(q);
  notes.forEach((n,i)=>n.classList.toggle('on',q>=i));
  const key=[w,h,document.fonts?.status].join();if(t>=1&&laid!=key){laid=key;const lx=X(-L[0]/2),rx=X(L[0]/2),W=Math.min(290,lx-38-28);let ends={l:0,r:0};
  notes.forEach((n,i)=>{const e=$(`[data-k="${i}"]`),y0=e?Y(top)+(e.offsetTop+2)*k:Y(3+rise)-96,s=n.classList.contains('l')?'l':'r',y=Math.max(y0,ends[s]);ends[s]=y+n.offsetHeight+22;n.style.cssText=`--w:${W}px;top:${y}px;${s=='l'?`left:${lx-38-W}px;text-align:right`:`left:${rx+38}px`}`})}
  paper.classList.toggle('dim',act>=0&&act<4);ks.forEach(e=>e.classList.toggle('hot',+e.dataset.k==act));
}
let laid='';
let run=false;
function tick(){if(!run){run=true;requestAnimationFrame(step)}}
let lt=0;function step(now){const g=goal(),dt=Math.min(50,now-lt||16);lt=now;const k=jump?1:1-Math.exp(-dt/85);let more=false;cur=cur.map((c,i)=>{const n=Math.abs(g[i]-c)<.0004?g[i]:c+(g[i]-c)*k;if(n!=g[i])more=true;return n});jump=false;sceneA(cur[0]);sceneB(cur[1]);run=false;if(more)tick()}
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
const P=[{cov:'Kurulumu, 14 gün ısınmayı ve ilk 30 gün gönderimi kapsar. Sonra ayda $750 ödersiniz.',tot:'$2.500',m1:'$1.000',p1:'$1.000',m2:'$750',m3:'$750',mail:'5.000-10.000',dom:'8',acc:'24'},{cov:'Kurulumu, 14 gün ısınmayı ve ilk 30 gün gönderimi kapsar. Sonra ayda $1.250 ödersiniz.',tot:'$4.000',m1:'$1.500',p1:'$1.500',m2:'$1.250',m3:'$1.250',mail:'10.000-15.000',dom:'12',acc:'36'},{cov:'Kurulumu, 14 gün ısınmayı ve ilk 30 gün gönderimi kapsar. Geçiş ayında $1.250 ücrete $300 ek kurulum eklenir, sonra ayda $1.250 ödersiniz.',tot:'$3.800',m1:'$1.000',p1:'$1.000',m2:'$1.550',m3:'$1.250',mail:'5.000-10.000, sonra 10.000-15.000',dom:'8, sonra 12',acc:'24, sonra 36'}];
const conf=$('.conf'),upd=()=>{const v=+conf.pk.value,u=conf.up;$('.up').classList.toggle('off',v==1);if(v==1)u.checked=false;const d=P[u.checked?2:v];$$('[data-f]',conf).forEach(e=>{if(e.textContent!=d[e.dataset.f])e.textContent=d[e.dataset.f]});const big=v==1||u.checked;$$('.view img').forEach(i=>i.classList.toggle('on',(+i.dataset.p==1)==big))};
conf.addEventListener('change',upd);upd();
$('[data-go]').addEventListener('click',()=>{$('#pk').selectedIndex=conf.up.checked?3:+conf.pk.value+1});

// form: checks the fields, then sends them to Formspree
const F=$('.ask-form'),chk=e=>{const ok=e.checkValidity(),b=e.closest('.f');let m=$('.err',b);e.setAttribute('aria-invalid',!ok);if(ok){m?.remove();return true}if(!m){m=document.createElement('span');m.className='err';m.id=e.id+'-h';b.append(m);e.setAttribute('aria-describedby',[e.id=='kim'?'kimy':'',m.id].join(' ').trim())}m.textContent=e.dataset.e;return false};
F.addEventListener('submit',async ev=>{ev.preventDefault();const bad=$$('[required]',F).filter(e=>!chk(e));const s=$('[role=status]',F);if(bad.length){s.textContent='';bad[0].focus();return}const btn=$('button',F),t=btn.textContent;btn.disabled=true;btn.textContent='Gönderiliyor';s.textContent='';
  try{const r=await fetch(F.action,{method:'POST',headers:{Accept:'application/json'},body:new FormData(F)});if(!r.ok)throw r.status;
    const d=document.createElement('div');d.className='done';d.tabIndex=-1;d.innerHTML='<h3>Talebiniz bize ulaştı.</h3><p>İş mailinize yazıp 15 dakikalık görüşme için gün belirleyeceğiz.</p>';F.replaceWith(d);d.focus({preventScroll:true})
  }catch{btn.disabled=false;btn.textContent=t;s.innerHTML='Talebiniz gönderilemedi. Yeniden deneyin veya <a href="mailto:cinar@elvoraglobal.com">cinar@elvoraglobal.com</a> adresine yazın.'}});
F.addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid')=='true')chk(e.target)});

// ?p=a:0.5 or ?p=b:0.8 or ?p=#paket opens the page at that state
const dbg=Q.get('p');if(dbg){const go=()=>{const[s,v]=dbg.split(':'),el=s=='a'?A:s=='b'?(pin||B):$(s[0]=='#'?s:'#'+s);if(!el)return;const r=el.getBoundingClientRect();scrollTo(0,scrollY+r.top+(v?v*(r.height-innerHeight):0));jump=true;tick()};go();addEventListener('load',go);[300,900,1800].forEach(t=>setTimeout(go,t))}
window.__seq={sa,sb,net};
