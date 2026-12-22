"""B2B sayfasını beş dilde üretir: python3 tools/b2b/kur.py
Türkçe metin sayfa.html'de, çeviriler ceviriler.txt'de durur. b2b/**/index.html elle düzenlenmez."""
import re,json,html,pathlib
D=pathlib.Path(__file__).resolve().parent;OUT=D.parents[1]/'b2b';U='https://elvoraglobal.com/b2b/'
src=(D/'sayfa.html').read_text()
L=['en','de','fr','es'];NAME=dict(tr='Türkçe',en='English',de='Deutsch',fr='Français',es='Español');LOC=dict(tr='tr_TR',en='en_US',de='de_DE',fr='fr_FR',es='es_ES')
TOK=re.compile(r'>([^<>]+)<|((?:alt|aria-label|data-e)=")([^"]+)"')
txt=lambda s:re.search(r'[A-Za-zÇĞİÖŞÜçğıöşü$]|\d\.\d{3}|%',s)
split=src.index('<body>');body=src[split:];seen=[]
for m in TOK.finditer(re.sub(r'<!--.*?-->','',body)):
    s=(m[1] or m[3]).strip()
    if txt(s) and s not in seen:seen.append(s)
def num(s,l):
    sep={'en':',','fr':'\u202f'}.get(l,'.')
    s=re.sub(r'(?<![\d.])(\d{1,2})\.(\d{3})(?!\d)',lambda m:m[1]+sep+m[2],s)
    if l in('de','fr','es'):s=re.sub(r'\$(\d[\d.\u202f]*\d)',lambda m:m[1]+'\u00a0$',s)
    if l=='fr':s=re.sub(r' ([?!:;»])','\u00a0\\1',s).replace('« ','«\u00a0')
    return s.replace(' %','\u00a0%') if l!='en' else s
TR=dict(desc=re.search(r'name="description" content="([^"]+)"',src)[1],each='Her hesap bugün {n} mail gönderiyor.',ready='Hesaplar hazır. İlk mailiniz bugün yola çıkar.',cov='Kurulumu, 14 gün ısınmayı ve ilk 30 gün gönderimi kapsar. Sonra ayda {m} ödersiniz.',up='Kurulumu, 14 gün ısınmayı ve ilk 30 gün gönderimi kapsar. Geçiş ayında $1.250 ücrete $300 ek kurulum eklenir, sonra ayda $1.250 ödersiniz.',then=', sonra ',sending='Gönderiliyor',okh='Talebiniz bize ulaştı.',okp='İş mailinize yazıp 15 dakikalık görüşme için gün belirleyeceğiz.',fail='Talebiniz gönderilemedi. Yeniden deneyin veya {a} adresine yazın.',lang='Dil')
TR['title']=re.search(r'<title>(.*?)</title>',src)[1];TR['h1']=re.search(r'<h1>(.*?)</h1>',src)[1]
T={l:{} for l in L};K={l:{} for l in L}
for line in (D/'ceviriler.txt').read_text().splitlines():
    if not line or line[0]=='#':continue
    k,*v=line.split(' ¦ ');assert len(v)==4,line
    for l,x in zip(L,v):
        x=num(x if k=='then' else x.strip(),l)
        if k.isdigit():T[l][seen[int(k)]]=x
        else:K[l][k]=x
DAY=dict(en=('Day','Days'),de=('Tag','Tage'),fr=('Jour','Jours'),es=('Día','Días'))
def tr(s,l):
    if l=='tr' or not txt(s):return s
    if s in T[l]:return T[l][s]
    m=re.fullmatch(r'(\d+)(-\d+)?\. gün',s)
    if m:return f"{DAY[l][bool(m[2])]} {m[1]}{m[2] or ''}"
    assert s in('Elvora','Elvora Global','cinar@elvoraglobal.com','© 2026 Elvora Global,'),f'{l}: çevirisi yok: {s}'
    return s
def page(l):
    k=TR if l=='tr' else K[l];up='' if l=='tr' else '../'
    def rep(m):
        s=m[1] or m[3];c=s.strip();n=s.replace(c,tr(c,l)) if c else s
        return f'>{n}<' if m[1] else f'{m[2]}{n}"'
    parts=re.split(r'(<!--.*?-->)',body);b=''.join(p if p.startswith('<!--') else TOK.sub(rep,p) for p in parts)
    h=src[:split];url=U+('' if l=='tr' else l+'/')
    if l!='tr':
        h=h.replace('<html lang="tr">',f'<html lang="{l}">').replace(TR['title'],k['title']).replace(TR['desc'],k['desc']).replace(f'href="{U}"',f'href="{url}"').replace(f'content="{U}"',f'content="{url}"').replace('content="tr_TR"',f'content="{LOC[l]}"')
        h=h.replace(f'content="{TR["h1"].rstrip(".")}"',f'content="{tr(TR["h1"],l).rstrip(".")}"')
        ld={"@context":"https://schema.org","@type":"Service","name":"Elvora B2B","url":url,"inLanguage":l,"provider":{"@type":"Organization","name":"Elvora Global","url":"https://elvoraglobal.com/","email":"cinar@elvoraglobal.com"},"description":k['desc'],"offers":[{"@type":"Offer","name":tr('Başlangıç',l),"price":"1000","priceCurrency":"USD"},{"@type":"Offer","name":tr('Büyüme',l),"price":"1500","priceCurrency":"USD"}]}
        h=re.sub(r'(<script type="application/ld\+json">).*?(</script>)',lambda m:m[1]+json.dumps(ld,ensure_ascii=False)+m[2],h)
    h=h.replace('<!--alt-->','\n'.join(f'<link rel="alternate" hreflang="{x}" href="{U}{"" if x=="tr" else x+"/"}">' for x in['tr']+L)+f'\n<link rel="alternate" hreflang="x-default" href="{U}en/">')
    menu=''.join(f'<li><a href="{up}{"" if x=="tr" else x+"/"}'.replace('href=""','href="./"')+f'" lang="{x}" hreflang="{x}"'+(' aria-current="true"' if x==l else '')+f'>{NAME[x]}</a></li>' for x in['tr']+L).replace('href="" ','href="./" ')
    b=b.replace('<!--lang-->',f'<details class="lang"><summary aria-label="{k["lang"]}: {NAME[l]}">{l.upper()}</summary><ul>{menu}</ul></details>')
    f=lambda s:num(s,l);c=lambda m:k['cov'].replace('{m}',f(m));tn=k['then'];tn=tn if tn.endswith(' ') else tn+' '
    if not tn.startswith(','):tn=', '+tn.strip()+' '
    P=[dict(cov=c('$750'),tot='$2.500',m1='$1.000',p1='$1.000',m2='$750',m3='$750',mail='5.000-10.000',dom='8',acc='24'),dict(cov=c('$1.250'),tot='$4.000',m1='$1.500',p1='$1.500',m2='$1.250',m3='$1.250',mail='10.000-15.000',dom='12',acc='36'),dict(cov=k['up'],tot='$3.800',m1='$1.000',p1='$1.000',m2='$1.550',m3='$1.250',mail='5.000-10.000'+tn+'10.000-15.000',dom='8'+tn+'12',acc='24'+tn+'36')]
    P=[{a:f(v) if a not in('cov',) else v for a,v in p.items()} for p in P]
    day='{n}. gün' if l=='tr' else DAY[l][0]+' {n}'
    J=dict(day=day,ready=tr(TR['ready'],l),each=k['each'],P=P,sending=k['sending'],okh=k['okh'],okp=k['okp'],fail=k['fail'])
    b=b.replace('<!--strings-->','<script type="application/json" id="metin">'+json.dumps(J,ensure_ascii=False)+'</script>')
    if l!='tr':
        b=b.replace('value="elvoraglobal.com/b2b"',f'value="elvoraglobal.com/b2b/{l}"').replace('Elvora B2B: görüşme talebi',f'Elvora B2B: görüşme talebi ({NAME[l]})')
        fix=lambda s:re.sub(r'((?:src|srcset|href)=")(img/|style\.css|page\.js|\.\./)',r'\1../\2',s)
        lang=re.search(r'<details class="lang">.*?</details>',b)[0];h=fix(h);b=fix(b).replace(fix(lang),lang)
    o=OUT/('' if l=='tr' else l);o.mkdir(exist_ok=True);(o/'index.html').write_text(h+b)
for l in['tr']+L:page(l)
print('yazıldı',len(seen),'metin')
