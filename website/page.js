(()=>{
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const sakin=matchMedia('(prefers-reduced-motion:reduce)');

// telefon menüsü
const menu=$('.menu');
menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.open=false});
document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;$('summary',menu).focus()}});

// ilk ekrandaki telefonlar: parmakla geçilir, ortadaki öne çıkar, yandakine dokununca ortaya gelir
const sira=$('.uclu'),cepler=$$('.cep',sira),noktalar=$$('.hangi i');let secili=3,bekle=0;
const orta=k=>k.offsetLeft+k.offsetWidth/2-sira.clientWidth/2;
const diz=()=>{bekle=0;if(!sira.clientWidth)return;
  const x=sira.scrollLeft,uz=cepler.map(k=>Math.abs(orta(k)-x)),adim=cepler[0].offsetWidth+12;
  cepler.forEach((k,i)=>k.style.transform=`translateY(${Math.min(1,uz[i]/adim)*34}px)`);
  const y=uz.indexOf(Math.min(...uz));if(y!==secili){noktalar[secili].className='';noktalar[y].className='on';secili=y;$('.hangi b').textContent=cepler[y].dataset.ad}
};
const git=(i,behavior)=>sira.scrollTo({left:orta(cepler[i]),behavior});
sira.addEventListener('scroll',()=>{bekle=bekle||requestAnimationFrame(diz)},{passive:true});
sira.addEventListener('click',e=>{const i=cepler.indexOf(e.target.closest('.cep'));if(i>=0&&i!==secili)git(i,sakin.matches?'auto':'smooth')});
sira.addEventListener('keydown',e=>{const y={ArrowLeft:-1,ArrowRight:1}[e.key];if(!y)return;e.preventDefault();git(Math.max(0,Math.min(cepler.length-1,secili+y)),sakin.matches?'auto':'smooth')});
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

// panel örneği
$('#ipucu').hidden=false;
const urun=$$('.site li');
$$('.pnl li').forEach((s,i)=>{const a=$('input',s);a.addEventListener('change',()=>{
  const y=a.checked?'Stokta':'Tükendi';
  $('.durum',s).textContent=y;$('span',urun[i]).textContent=y;urun[i].classList.toggle('yok',!a.checked);
  $('#haber').textContent=`Sitede ${$('b',urun[i]).textContent}: ${y}`;
})});

// ziyaretçinin kendi saati
const saat=$('#saat'),vur=()=>{const n=new Date(),i=x=>String(x).padStart(2,'0');saat.textContent=`Saat ${i(n.getHours())}.${i(n.getMinutes())}.`;setTimeout(vur,60050-n.getSeconds()*1e3-n.getMilliseconds())};
saat.nextElementSibling.textContent='Siteniz açık.';vur();

// form
const F=$('form'),mesaj=$('#mesaj'),tel=$('#telefon'),mail=$('#email');let onceki='';
$$('[data-ornek]').forEach(a=>a.addEventListener('click',()=>{if(mesaj.value===onceki)onceki=mesaj.value=`${a.dataset.ornek} sitesine benzer bir site istiyorum.`}));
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
    d.disabled=false;d.textContent='Görüşme isteyin';p.className='kotu';p.innerHTML='Talebiniz gönderilemedi. Yeniden deneyin ya da <a href="mailto:merhaba@elvoraglobal.com">merhaba@elvoraglobal.com</a> adresine yazın.';
  }
});
})();
