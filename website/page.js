(()=>{
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const sakin=matchMedia('(prefers-reduced-motion:reduce)');

// telefon menüsü
const menu=$('.menu');let kapanis=0;
const menuKapat=()=>{if(!menu.open||kapanis)return;menu.classList.add('gidiyor');kapanis=setTimeout(()=>{menu.open=false;menu.classList.remove('gidiyor');kapanis=0},sakin.matches?0:260)};
$('summary',menu).addEventListener('click',e=>{if(menu.open){e.preventDefault();menuKapat()}});
menu.addEventListener('click',e=>{if(e.target.closest('a'))menuKapat()});
document.addEventListener('click',e=>{if(!menu.contains(e.target))menuKapat()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menuKapat();$('summary',menu).focus()}});
matchMedia('(min-width:900px)').addEventListener('change',e=>{if(e.matches)menu.open=false});

// logo: her yerden sayfanın en başına
$$('.mark').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();menuKapat();history.replaceState(null,'',location.pathname+location.search);scrollTo({top:0,behavior:sakin.matches?'auto':'smooth'})}));

// ilk ekrandaki telefonlar: parmakla geçilir, ortadaki öne çıkar, yandakine dokununca ortaya gelir
const sira=$('.uclu'),cepler=$$('.cep',sira),noktalar=$$('.hangi i');let secili=4,bekle=0;
const SIRA=['1984','emicas','beyaz','kayaden','entomex','kayaci','ruya','gold','soysal','kocaeli','casa','asilkan','aksa'];
const orta=k=>k.offsetLeft+k.offsetWidth/2-sira.clientWidth/2;
const diz=()=>{bekle=0;if(!sira.clientWidth)return;
  const x=sira.scrollLeft,uz=cepler.map(k=>Math.abs(orta(k)-x)),adim=cepler[0].offsetWidth+12;
  cepler.forEach((k,i)=>k.style.transform=`translateY(${Math.min(1,uz[i]/adim)*34}px)`);
  const y=uz.indexOf(Math.min(...uz));if(y!==secili){noktalar[secili].className='';noktalar[y].className='on';secili=y;$('.hangi b').textContent=cepler[y].dataset.ad}
};
const git=(i,behavior)=>sira.scrollTo({left:orta(cepler[i]),behavior});
sira.addEventListener('scroll',()=>{bekle=bekle||requestAnimationFrame(diz)},{passive:true});
sira.addEventListener('click',e=>{const i=cepler.indexOf(e.target.closest('.cep'));if(i===secili)ac(SIRA[i],true,sira).catch(()=>{});else if(i>=0)git(i,sakin.matches?'auto':'smooth')});
sira.addEventListener('keydown',e=>{const y={ArrowLeft:-1,ArrowRight:1}[e.key];if(!y)return;e.preventDefault();git(Math.max(0,Math.min(cepler.length-1,secili+y)),sakin.matches?'auto':'smooth')});

// fareyle de tutulup kaydırılır (parmakta tarayıcının kendi kaydırması çalışır); oklar bir site ilerletir
const yumusak=()=>sakin.matches?'auto':'smooth';
const kaydirKur=(k,oklar,hedef)=>{
  const ilerle=y=>{const n=k.children.length,i=hedef.simdi();hedef.git(Math.max(0,Math.min(n-1,i+y)))};
  oklar.forEach(b=>b.addEventListener('click',()=>ilerle(+b.dataset.kay)));
  let x0=null,s0,oynadi=false,son;
  k.addEventListener('dragstart',e=>e.preventDefault());
  k.addEventListener('pointerdown',e=>{oynadi=false;if(e.pointerType!=='mouse'||e.button||k.scrollWidth<=k.clientWidth)return;x0=e.clientX;s0=k.scrollLeft;clearTimeout(son)});
  addEventListener('pointermove',e=>{if(x0===null)return;const f=e.clientX-x0;if(!oynadi&&Math.abs(f)<6)return;oynadi=true;k.classList.add('tutulu');k.scrollLeft=s0-f});
  const birak=e=>{if(x0===null)return;const f=e.clientX-x0;x0=null;if(!oynadi)return;
    const adim=k.children[1].offsetLeft-k.children[0].offsetLeft;let i=hedef.simdi();if(Math.abs(f)>40&&Math.abs(f)<adim/2)i+=f<0?1:-1;
    hedef.git(Math.max(0,Math.min(k.children.length-1,i)));son=setTimeout(()=>k.classList.remove('tutulu'),sakin.matches?0:600)};
  addEventListener('pointerup',birak);addEventListener('pointercancel',birak);
  k.addEventListener('click',e=>{if(oynadi){e.preventDefault();e.stopImmediatePropagation();oynadi=false}},true);
};
kaydirKur(sira,$$('.hangi .ok'),{simdi:()=>{diz();return secili},git:i=>git(i,yumusak())});
['.altisi','.sorunlar','.arama','.surec'].forEach(s=>{const k=$('ol'+s+',ul'+s+',div'+s),yer=x=>x.offsetLeft-k.children[0].offsetLeft;
  kaydirKur(k,s==='.altisi'?$$('.kaydir .ok'):[],{simdi:()=>{const u=[...k.children].map(x=>Math.abs(yer(x)-k.scrollLeft));return u.indexOf(Math.min(...u))},git:i=>k.scrollTo({left:yer(k.children[i]),behavior:yumusak()})})});
new ResizeObserver(()=>{if(sira.clientWidth){git(secili,'instant');diz()}}).observe(sira);

// filmler: yalnız ekrandayken oynar, ziyaretçi durdurabilir
const dar=innerWidth<700,tasarruf=navigator.connection&&navigator.connection.saveData;
const filmKur=k=>{
  const d=$('.dur',k);let v,elle=sakin.matches||tasarruf,gorunur=false;
  const yaz=()=>{const dursun=elle;k.classList.toggle('dursun',dursun);d.setAttribute('aria-label',dursun?'Filmi oynatın':'Filmi durdurun')};
  const isle=()=>{
    if(gorunur&&!elle){
      if(!v){v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.tabIndex=-1;v.src=k.dataset.film+(dar?'-k':'')+'.mp4';v.addEventListener('playing',()=>v.classList.add('on'));$('img',k).after(v)}
      v.play().catch(()=>{elle=true;yaz()});
    }else if(v)v.pause();
  };
  d.hidden=false;yaz();
  d.addEventListener('click',()=>{elle=!elle;yaz();isle()});
  new IntersectionObserver(([e])=>{gorunur=e.isIntersecting;isle()},{threshold:.25}).observe(k);
};
const basla=()=>$$('.film').forEach(filmKur);
document.readyState==='complete'?basla():addEventListener('load',basla);

// karodaki site kendi içinde kayar: farede CSS yapar, dokunmatikte ekrana ilk girişte bir kez
if(!dar&&!matchMedia('(hover:hover)').matches){
  const g=new IntersectionObserver(a=>a.forEach(e=>{if(!e.isIntersecting)return;g.unobserve(e.target);
    e.target.addEventListener('transitionend',()=>e.target.classList.remove('kaydi'),{once:true});e.target.classList.add('kaydi')}),{threshold:.9});
  $$('.ekran').forEach(k=>g.observe(k));
}

// site inceleyici: karodaki, vitrindeki ve #incele-… adresindeki siteyi sayfadan çıkmadan gösterir
const V=$('#incele'),govde=$('.in-govde'),kare=$('img',govde);let siteler,istek,simdi,sayfa=0,aygit=dar?'t':'m',acan;
const getir=()=>istek??=fetch('incele.json').then(r=>{if(!r.ok)throw r.status;return r.json()}).then(d=>siteler=d).catch(e=>{istek=null;throw e});
const ciz=()=>{
  const l=simdi[aygit];sayfa=Math.min(sayfa,l.length-1);const k=l[sayfa];
  $('#in-ad').textContent=simdi.ad;
  $('.in-sayfa').replaceChildren(...l.map((x,i)=>{const b=document.createElement('button');b.type='button';b.textContent=x.ad;b.setAttribute('aria-pressed',i===sayfa);b.onclick=()=>{sayfa=i;ciz();$$('.in-sayfa button')[i].focus()};return b}));
  $$('.in-aygit button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.aygit===aygit));
  kare.removeAttribute('src');kare.width=k.w;kare.height=k.h;kare.alt=k.alt;kare.src='img/incele/'+k.f;
  $('.in-not').hidden=simdi.yayinda;
  govde.className='in-govde '+aygit;govde.scrollTo(0,0);
  const a=$('#in-ac');a.style.display=simdi.url?'':'none';a.href=simdi.url||'';a.textContent=simdi.yayinda?'Canlı siteye gidin':'Ön izlemeyi açın';
};
const ac=async(k,gecmis=true,kaynak=document.activeElement)=>{
  await getir();const s=siteler.find(x=>x.k===k);if(!s)return;simdi=s;sayfa=0;ciz();
  if(!V.open){acan=kaynak;V.showModal();govde.focus({preventScroll:true});if(gecmis)history.pushState({incele:1},'','#incele-'+k)}else history.replaceState(history.state,'','#incele-'+k);
};
document.addEventListener('click',e=>{const a=e.target.closest('[data-incele]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();ac(a.dataset.incele,true,a).catch(()=>{location.href=a.href})});
let kapaniyor=false;const kapat=()=>{if(kapaniyor||!V.open)return;if(history.state&&history.state.incele){kapaniyor=true;history.back()}else{V.close();history.replaceState(null,'',location.pathname)}};
V.addEventListener('cancel',e=>{e.preventDefault();kapat()});
V.addEventListener('close',()=>{kapaniyor=false;acan&&acan.focus({preventScroll:true})});
V.addEventListener('click',e=>{if(e.target===V)kapat()});
$('.in-kapat').addEventListener('click',kapat);
$$('.in-aygit button').forEach(b=>b.addEventListener('click',()=>{aygit=b.dataset.aygit;sayfa=0;ciz()}));
$$('[data-git]',V).forEach(b=>b.addEventListener('click',()=>ac(siteler[(siteler.indexOf(simdi)+ +b.dataset.git+siteler.length)%siteler.length].k)));
$('#in-iste').addEventListener('click',e=>{e.preventDefault();acan=null;ornekYaz(simdi.ad);V.close();history.replaceState(null,'','#form');$('#form').scrollIntoView();$('#ad').focus({preventScroll:true})});
const adres=()=>{const m=location.hash.match(/^#incele-(.+)/);if(m)ac(m[1],false).catch(()=>{});else if(V.open)V.close()};
addEventListener('popstate',adres);adres();

// ilk ekranın vitrini
let vitrinde='entomex';
const sahne=$('.sahne'),buyuk=$('.ust-kare'),kucuk=$('.yan-tel img');
$$('.raf button').forEach(b=>b.addEventListener('click',async()=>{
  const k=vitrinde=b.dataset.site,film=k==='kayaden';
  let s;try{await getir();s=siteler.find(x=>x.k===k)}catch{return}
  if(vitrinde!==k)return;
  $$('.raf button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  sahne.classList.toggle('baska',!film);buyuk.hidden=film;
  if(!film){buyuk.src='img/incele/'+s.m[0].f;buyuk.alt=s.m[0].alt}
  kucuk.src=film?'img/kayaden-tel.webp':'img/incele/'+s.t[0].f;kucuk.alt=s.ad+' sitesi telefonda.';
  [buyuk,kucuk].forEach(x=>{x.classList.remove('gel');void x.offsetWidth;x.classList.add('gel')});
  $('#v-yazi').textContent=s.yayinda?`${s.ad}, ${new URL(s.url).hostname} adresinde yayında.`:`${s.ad}, ön izlemede.`;
  const a=$('#v-ac');a.dataset.incele=k;a.href=s.url||'img/incele/'+s.m[0].f;
}));

// talep onaylanınca takvime yazılır; dolu güne ikinci onay verilmez
const talepler=$$('.talepler li'),gunluk=$('#gunluk');$('#ipucu2').textContent='Birini onaylayın';
const soyle=x=>{gunluk.textContent=$('#haber2').textContent=x};
talepler.forEach(l=>{
  const b=$('.onay',l),{gun,tur,ad}=l.dataset,g=$(`.ay-izgara [data-gun="${gun}"]`),u=$('.uyari',l);b.disabled=false;
  b.addEventListener('click',()=>{
    if(l.classList.contains('onayli')){
      l.classList.remove('onayli');b.textContent='Onayla';b.setAttribute('aria-label',`${ad}, ${tur}: onaylayın`);g.classList.remove('yeni');$('i',g).remove();
      talepler.forEach(x=>{if(x.dataset.gun===gun)$('.uyari',x).hidden=true});soyle(`${gun} Ağustos yeniden boş.`);return;
    }
    if($('i',g)){u.textContent='Bu salon o tarihte dolu. Müşteriye başka gün önerin.';u.hidden=false;soyle(`${gun} Ağustos dolu. ${ad} için onay verilmedi.`);return}
    const i=document.createElement('i');i.textContent=tur;g.append(i);g.classList.add('yeni');
    l.classList.add('onayli');b.textContent='Onayı geri al';b.setAttribute('aria-label',`${ad}, ${tur}: onayı geri alın`);soyle(`${gun} Ağustos akşamı takvime yazıldı: ${tur}, ${ad}`);
  });
});

// panel örneği
$('#ipucu').hidden=false;
const urun=$$('#panel .site li');
$$('#panel .pnl li').forEach((s,i)=>{const a=$('input',s);a.addEventListener('change',()=>{
  const y=a.checked?'Stokta':'Tükendi';
  $('.durum',s).textContent=y;$('span',urun[i]).textContent=y;urun[i].classList.toggle('yok',!a.checked);
  $('#haber').textContent=`Sitede ${$('b',urun[i]).textContent}: ${y}`;
})});

// ziyaretçinin kendi saati
const saat=$('#saat'),vur=()=>{const n=new Date(),i=x=>String(x).padStart(2,'0');saat.textContent=`Saat ${i(n.getHours())}.${i(n.getMinutes())}.`;setTimeout(vur,60050-n.getSeconds()*1e3-n.getMilliseconds())};
saat.nextElementSibling.textContent='Siteniz açık.';vur();

// form
const F=$('form'),mesaj=$('#mesaj'),tel=$('#telefon'),mail=$('#email');let onceki='';
function ornekYaz(ad){if(mesaj.value===onceki)onceki=mesaj.value=`${ad} sitesine benzer bir site istiyorum.`}
F.noValidate=true;
const hata=(e,m)=>{const b=e.closest('.f');let s=$('.err',b);e.setAttribute('aria-invalid',!!m);if(!m){s&&s.remove();e.removeAttribute('aria-describedby');return true}
  if(!s){s=document.createElement('span');s.className='err';s.id=e.id+'-h';b.append(s)}s.textContent=m;e.setAttribute('aria-describedby',s.id);return false};
const bak=e=>{
  if(e===tel&&!tel.value.trim()&&!mail.value.trim())return hata(e,'Telefon ya da e-postanızı yazın.');
  const bos=e.required&&e.type!=='checkbox'&&!e.value.trim(),kisa=e===tel&&tel.value.trim()&&tel.value.replace(/\D/g,'').length<10;
  return hata(e,bos||kisa||!e.checkValidity()?e.dataset.e:'');
};
const alanlar=$$('[data-e]',F);
alanlar.forEach(e=>{const y=()=>{if(e.getAttribute('aria-invalid')==='true')bak(e);if(e===mail&&tel.getAttribute('aria-invalid')==='true')bak(tel)};e.addEventListener('input',y);e.addEventListener('change',y)});
F.addEventListener('submit',async ev=>{
  ev.preventDefault();
  const kotu=alanlar.filter(e=>!bak(e));if(kotu.length){kotu[0].focus();return}
  const d=$('.gonder .btn'),p=$('.gonder p');d.disabled=true;d.textContent='Gönderiliyor';p.className='';p.textContent='';
  try{
    const r=await fetch(F.action,{method:'POST',headers:{Accept:'application/json'},body:new FormData(F)});if(!r.ok)throw r.status;
    const t=document.createElement('div');t.className='dar tamam';t.tabIndex=-1;t.setAttribute('role','status');t.innerHTML='<h2>Talebiniz bize ulaştı.</h2><p class="lead">Bir iş günü içinde size döneriz.</p>';F.parentElement.replaceWith(t);t.focus({preventScroll:true});t.scrollIntoView({block:'center'});
  }catch{
    d.disabled=false;d.textContent='Sitenizi isteyin';p.className='kotu';p.innerHTML='Talebiniz gönderilemedi. Yeniden deneyin ya da <a href="mailto:cinar@elvoraglobal.com">cinar@elvoraglobal.com</a> adresine yazın.';
  }
});
})();
