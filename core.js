/* DersDar çekirdek mantığı: DOM'a dokunmaz; tarayıcıda window.DD, Node'da module.exports olarak kullanılır. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.DD=factory()})(typeof self!=='undefined'?self:this,function(){
'use strict';

/* ---------- Tarih yardımcıları ---------- */
const f2=n=>String(n).padStart(2,'0');
const pd=s=>{const[a,b,c]=String(s).split('-').map(Number);return new Date(a,b-1,c)};
const ad=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const iso=d=>d.getFullYear()+'-'+f2(d.getMonth()+1)+'-'+f2(d.getDate());
const monday=d=>{const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x};
const ISO_RE=/^\d{4}-\d\d-\d\d$/;
const validIso=s=>typeof s==='string'&&ISO_RE.test(s)&&iso(pd(s))===s;

/* ---------- Takvim ---------- */
/* MEB 2026/68 sayılı genelge (13 Haziran 2026) + resmî tatiller. Yeni yıllar takvim.json ile gelir. */
const BUILTIN={
 '2026-2027':{
  start:'2026-09-14',end:'2027-06-25',
  skip:[['2026-11-16','2026-11-20'],['2027-01-25','2027-02-05'],['2027-03-08','2027-03-12']],
  labels:[['2026-11-16','2026-11-20','Ara tatil'],['2027-01-25','2027-02-05','Yarıyıl tatili'],['2027-03-08','2027-03-12','Ara tatil']],
  off:[['2026-10-29','Cumhuriyet Bayramı'],['2027-01-01','Yılbaşı Tatili'],['2027-03-09','Ramazan Bayramı'],['2027-03-10','Ramazan Bayramı'],['2027-03-11','Ramazan Bayramı'],
       ['2027-04-23','Ulusal Egemenlik ve Çocuk Bayramı'],['2027-05-17','Kurban Bayramı'],['2027-05-18','Kurban Bayramı'],['2027-05-19','Atatürk’ü Anma, Gençlik ve Spor Bayramı']]
 }
};

function dayRange(a,b){const o=[];for(let d=pd(a);d<=pd(b);d=ad(d,1))o.push(new Date(d));return o}

/* Hicri takvimden (Umm al-Qura) dinî bayram günleri; Diyanet ilanıyla ±1 gün fark olabilir, bu yüzden yalnızca ÖNERİ. */
function bayramDays(start,end){
 let fmt;try{fmt=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric',timeZone:'UTC'})}catch(e){return[]}
 const out=[];
 for(let d=pd(start);d<=pd(end);d=ad(d,1)){
  const u=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate(),12));
  const o={};try{fmt.formatToParts(u).forEach(x=>o[x.type]=+x.value)}catch(e){return[]}
  if(o.month===10&&o.day>=1&&o.day<=3)out.push([iso(d),'Ramazan Bayramı']);
  else if(o.month===12&&o.day>=10&&o.day<=13)out.push([iso(d),'Kurban Bayramı']);
 }
 return out;
}
/* Sabit milli günler + dinî bayramlar; yalnızca hafta içi günler. */
function suggestOff(start,end){
 const s=pd(start),e=pd(end),L=[];
 for(let y=s.getFullYear();y<=e.getFullYear();y++){
  L.push([y+'-01-01','Yılbaşı Tatili'],[y+'-04-23','Ulusal Egemenlik ve Çocuk Bayramı'],[y+'-05-01','Emek ve Dayanışma Günü'],[y+'-05-19','Atatürk’ü Anma, Gençlik ve Spor Bayramı'],[y+'-10-29','Cumhuriyet Bayramı']);
 }
 bayramDays(start,end).forEach(x=>L.push(x));
 const seen={};
 return L.filter(([d])=>{const x=pd(d);return x>=s&&x<=e&&x.getDay()>0&&x.getDay()<6}).filter(([d])=>seen[d]?false:(seen[d]=1)).sort((a,b)=>a[0]<b[0]?-1:1);
}

function yearKeyOfRules(r){const s=pd(r.start),y=s.getMonth()>=6?s.getFullYear():s.getFullYear()-1;return y+'-'+(y+1)}
function academicYearOf(date){const y=date.getMonth()>=7?date.getFullYear():date.getFullYear()-1;return y+'-'+(y+1)}
function nextYearKey(k){const y=+String(k).slice(0,4);return(y+1)+'-'+(y+2)}
function parseYearKey(k){const m=/^(\d{4})-(\d{4})$/.exec(String(k).trim());return m&&+m[2]===+m[1]+1?+m[1]:null}

/* Resmî takvim yayımlanmadan önce kullanıcıya hazır bir taslak sunmak için TAHMİNİ takvim. */
function draftCalendar(y){
 const pick=(yy,m,from,to,dow)=>{for(let d=from;d<=to;d++){const x=new Date(yy,m,d);if(x.getDay()===dow)return x}return new Date(yy,m,from)};
 const start=pick(y,8,8,14,1);
 let end=new Date(y+1,5,26);while(end.getDay()!==5)end=ad(end,-1);
 const per=[];
 const nov=pick(y,10,10,16,1);per.push([iso(nov),iso(ad(nov,4)),'Ara tatil']);
 const sem=pick(y+1,0,19,25,1);per.push([iso(sem),iso(ad(sem,11)),'Yarıyıl tatili']);
 const bay=bayramDays(iso(start),iso(end)).find(x=>x[1]==='Ramazan Bayramı');
 if(bay){const bd=pd(bay[0]);const m=(bd.getDay()===0||bd.getDay()===6)?monday(ad(bd,2)):monday(bd);const a=iso(m),b=iso(ad(m,4));if(!per.some(p=>!(b<p[0]||a>p[1])))per.push([a,b,'Ara tatil'])}
 per.sort((a,b)=>a[0]<b[0]?-1:1);
 return{start:iso(start),end:iso(end),skip:per.map(p=>[p[0],p[1]]),labels:per.map(p=>[p[0],p[1],p[2]]),off:suggestOff(iso(start),iso(end)),draft:true};
}
function clone(o){return JSON.parse(JSON.stringify(o))}
/* Bugünün öğretim yılı için varsayılan takvim: kayıtlı resmî takvim varsa o, yoksa taslak. */
function defaultRules(date){
 const k=academicYearOf(date||new Date());
 if(BUILTIN[k])return clone(BUILTIN[k]);
 return draftCalendar(parseYearKey(k));
}

/* Hafta listesi. Başlangıç Pazartesi'ye çekilir; bir hafta, Pzt–Cum günlerinin en az 3'ü tatil aralığındaysa
   (ya da Pazartesi tatilse) "tatil haftası" sayılır ve plan satırı ilerlemez. */
function weeks(r){
 const o=[],e=pd(r.end);let d=monday(pd(r.start)),n=0;
 const cover=(x,d)=>{let c=0;for(let i=0;i<5;i++){const t=ad(d,i);if(t>=pd(x[0])&&t<=pd(x[1]))c++}return c};
 const hit=(x,d)=>(d>=pd(x[0])&&d<=pd(x[1]))||cover(x,d)>=3;
 while(d<=e){
  const sk=(r.skip||[]).some(x=>hit(x,d)),lb=(r.labels||[]).find(x=>hit(x,d));
  o.push({i:o.length,s:d,e:ad(d,4),skip:sk,label:lb?lb[2]:'',n:sk?0:++n});
  d=ad(d,7);
 }
 return o;
}

function periodsFromRules(r){
 return(r.skip||[]).map(x=>{const l=(r.labels||[]).find(y=>y[0]===x[0]&&y[1]===x[1])||(r.labels||[]).find(y=>!(y[1]<x[0]||y[0]>x[1]));return{s:x[0],e:x[1],label:l?l[2]:'Tatil'}});
}
function rulesFromPeriods(r,periods){
 const P=periods.filter(p=>p.s&&p.e).slice().sort((a,b)=>a.s<b.s?-1:1);
 r.skip=P.map(p=>[p.s,p.e]);r.labels=P.map(p=>[p.s,p.e,p.label||'Tatil']);return r;
}

/* Takvim doğrulama: errors varsa kaydedilemez, warnings kullanıcıya gösterilir. */
function validateRules(r){
 const errors=[],warnings=[];
 if(!validIso(r.start)||!validIso(r.end))errors.push('Başlangıç ve bitiş tarihi geçerli olmalı.');
 else{
  if(pd(r.end)<=pd(r.start))errors.push('Bitiş tarihi başlangıçtan sonra olmalı.');
  if(pd(r.start).getDay()!==1)warnings.push('Dönem başlangıcı Pazartesi değil; haftalar o haftanın Pazartesi gününden başlatılır.');
  if(pd(r.end).getTime()-pd(r.start).getTime()>400*864e5)warnings.push('Öğretim yılı 13 aydan uzun görünüyor.');
 }
 (r.skip||[]).forEach((x,i)=>{
  if(!validIso(x[0])||!validIso(x[1])||x[1]<x[0])errors.push((i+1)+'. tatil aralığı geçersiz.');
  else if(validIso(r.start)&&validIso(r.end)&&(x[1]<r.start||x[0]>r.end))warnings.push(x[0]+' – '+x[1]+' aralığı dönem dışında kalıyor.');
 });
 (r.off||[]).forEach(x=>{if(!validIso(x[0]))errors.push('Resmî tatil tarihi geçersiz: '+x[0])});
 let teaching=0,total=0;
 if(!errors.length){const w=weeks(r);total=w.length;teaching=w.filter(x=>!x.skip).length;
  if(teaching<30)warnings.push('Ders haftası sayısı '+teaching+' (genellikle 34–38).');
  if(teaching>40)warnings.push('Ders haftası sayısı '+teaching+' görünüyor, tarihleri kontrol edin.')}
 return{errors,warnings,teaching,total};
}

/* ---------- Öğretim yılı paketleri ---------- */
const YEAR_FIELDS=['rules','schedule','classes','times','maxHours','subjects'];
function snapshot(S){const o={};YEAR_FIELDS.forEach(k=>o[k]=clone(S[k]));return o}
function yearList(S){return[S.year,...Object.keys(S.years||{})].sort()}
/* Bildirim ve yoklama kayıtları tarih anahtarlı olduğundan yıllar arasında çakışmaz; yıla bağlı olanlar paketlenir. */
function switchYear(S,key){
 if(key===S.year)return S;
 if(!S.years||!S.years[key])throw new Error('Öğretim yılı bulunamadı: '+key);
 S.years[S.year]=snapshot(S);const t=S.years[key];delete S.years[key];
 YEAR_FIELDS.forEach(k=>{S[k]=t[k]});S.year=key;return S;
}
function startYear(S,key,rules,o){
 o=o||{};
 if(parseYearKey(key)==null)throw new Error('Yıl biçimi 2027-2028 şeklinde olmalı.');
 if(key===S.year||(S.years&&S.years[key]))throw new Error(key+' zaten var.');
 S.years=S.years||{};S.years[S.year]=snapshot(S);
 S.year=key;S.rules=clone(rules);
 if(!o.keepSchedule)S.schedule=[];
 if(!o.keepClasses)S.classes={};
 if(!o.keepPlans)S.subjects={};
 else if(o.keepSchedule){/* program ve planlar birlikte kalır */}
 return S;
}

/* Eski sürüm verisini (rulesV<4) yeni şemaya taşır; ayrıca eksik resmî tatilleri kayıtlı takvimden tamamlar. */
function migrate(d){
 d.rules=d.rules||defaultRules(new Date());
 d.rules.skip=d.rules.skip||[];d.rules.labels=d.rules.labels||[];
 if(!Array.isArray(d.rules.off))d.rules.off=[];
 if(!d.rulesV||d.rulesV<3){
  if(String(d.rules.start).startsWith('2026-09')){
   if(!d.rules.skip.some(x=>x[0]==='2026-11-16'))d.rules.skip.unshift(['2026-11-16','2026-11-20']);
   if(!d.rules.labels.some(x=>x[0]==='2026-11-16'))d.rules.labels.unshift(['2026-11-16','2026-11-20','Ara tatil']);
  }
  d.maxHours=Math.max(d.maxHours||11,11);d.rulesV=3;
 }
 if(d.rulesV<4){
  const k=validIso(d.rules.start)?yearKeyOfRules(d.rules):null;
  if(k&&BUILTIN[k]&&d.rules.start===BUILTIN[k].start)BUILTIN[k].off.forEach(x=>{if(!d.rules.off.some(y=>y[0]===x[0]))d.rules.off.push([x[0],x[1]])});
  d.rules.off.sort((a,b)=>a[0]<b[0]?-1:1);
  d.year=d.year||k||academicYearOf(new Date());
  d.years=d.years||{};
  d.rulesV=4;
 }
 if(!d.years)d.years={};
 if(!d.year)d.year=validIso(d.rules.start)?yearKeyOfRules(d.rules):academicYearOf(new Date());
 return d;
}

/* Takvim paketi (takvim.json): {takvimler:{'2027-2028':{start,end,skip,labels,off}}} */
function calendarFromPack(pack,key){
 const c=pack&&pack.takvimler&&pack.takvimler[key];if(!c)return null;
 const r={start:c.start,end:c.end,skip:c.skip||[],labels:c.labels||[],off:c.off||[]};
 const v=validateRules(r);return v.errors.length?null:r;
}
/* a: resmî takvim, b: kullanıcının takvimi. Kullanıcının eklediği ek tatiller farkı sayılmaz; resmî günlerin hepsi b'de varsa aynıdır. */
function sameCalendar(a,b){
 const k=r=>JSON.stringify([r.start,r.end,r.skip]);
 return k(a)===k(b)&&(a.off||[]).every(o=>(b.off||[]).some(x=>x[0]===o[0]));
}

/* ---------- Plan satırı eşleştirme ---------- */
/* align 'seq' (varsayılan): tatil olmayan her hafta bir sonraki satır. 'calno': plandaki hafta numarası = takvim haftası numarası (tatil haftaları da sayılır).
   offset: elle kaydırma (pozitif: plan ileri sarılır). */
function planRow(sub,W,wi){
 if(!sub||!W[wi]||W[wi].skip)return null;
 const off=Number(sub.offset)||0,u=sub.units||[];
 if(sub.align==='calno'){const no=W[wi].i+1+off;return u.find(x=>Number(x.haftaNo)===no)||null}
 return u[W[wi].n-1+off]||null;
}
function detectAlign(units){
 const nums=units.map(u=>parseInt(u.haftaNo,10)).filter(n=>n>0);
 if(nums.length<Math.max(3,units.length*0.8))return'seq';
 const sorted=[...new Set(nums)].sort((a,b)=>a-b);
 return(sorted[sorted.length-1]-sorted[0]+1>sorted.length&&sorted[0]<=2)?'calno':'seq';
}
function planStats(sub,W){
 const rows=((sub&&sub.units)||[]).length,weeks=W.filter(w=>!w.skip).length;
 return{rows,weeks,diff:rows-weeks,align:(sub&&sub.align)||'seq',offset:(sub&&Number(sub.offset))||0};
}

/* ---------- JSON plan şemaları ---------- */
function normalizeWeekRow(x){
 const o={};
 for(const f in x){if(typeof x[f]==='string'||typeof x[f]==='number')o[f]=String(x[f])}
 if(!o.unit&&(x.unite||x.uniteTema))o.unit=String(x.unite||x.uniteTema);
 if(!o.content&&x.konu)o.content=String(x.konu);
 if(!o.haftaNo&&x.haftaNo!=null)o.haftaNo=String(x.haftaNo);
 if(!o.keywords){
  if(Array.isArray(x.anahtarKavramlar))o.keywords=x.anahtarKavramlar.map(s=>String(s).replace(/,\s*$/,'').trim()).filter(Boolean).join(', ');
  else if(x.anahtarKavramlarHam)o.keywords=String(x.anahtarKavramlarHam).replace(/\n+/g,' ');
 }
 if(!o.outcomes){
  const parts=[];
  if(Array.isArray(x.ogrenmeCiktilari)){
   x.ogrenmeCiktilari.forEach(oc=>{
    if(typeof oc==='string')parts.push(oc);
    else if(oc&&typeof oc==='object'){
     const head=[oc.kod,oc.metin].filter(Boolean).join('. ');
     if(head)parts.push(head);
     if(Array.isArray(oc.surecBilesenleri))oc.surecBilesenleri.forEach(sb=>parts.push(String(sb)));
    }
   });
  }else if(Array.isArray(x.kazanimlar)){x.kazanimlar.forEach(kz=>parts.push(String(kz)))}
  else if(x.ogrenmeCiktilariHam||x.kazanimHam){
   parts.push(String(x.ogrenmeCiktilariHam||x.kazanimHam));
   if(x.surecBilesenleriHam)parts.push(String(x.surecBilesenleriHam));
  }
  if(parts.length)o.outcomes=parts.join('\n');
 }
 if(!o.assessment&&(x.olcmekVeDegerlendirme||x.olcmeDegerlendirme))o.assessment=String(x.olcmekVeDegerlendirme||x.olcmeDegerlendirme);
 if(!o.explanation&&x.kazanimAciklamasi)o.explanation=String(x.kazanimAciklamasi);
 if(!o.methods&&Array.isArray(x.yontemVeTeknikler))o.methods=x.yontemVeTeknikler.join(', ');
 if(!o.days&&Array.isArray(x.belirliGunVeHaftalar))o.days=x.belirliGunVeHaftalar.join(' ');
 if(x.programlarArasiBilesenler&&typeof x.programlarArasiBilesenler==='object'){
  const p=x.programlarArasiBilesenler;
  if(!o.sdb&&Array.isArray(p.sosyalDuygusalOgrenmeBecerileri))o.sdb=p.sosyalDuygusalOgrenmeBecerileri.join(' ');
  if(!o.values&&Array.isArray(p.degerler))o.values=p.degerler.join(' ');
  if(!o.literacy&&Array.isArray(p.okuryazarlikBecerileri))o.literacy=p.okuryazarlikBecerileri.join(' ');
 }
 if(x.farklilastirma&&typeof x.farklilastirma==='object'){
  if(!o.enrich&&x.farklilastirma.zenginlestirme)o.enrich=String(x.farklilastirma.zenginlestirme);
  if(!o.support&&x.farklilastirma.destekleme)o.support=String(x.farklilastirma.destekleme);
 }
 return Object.assign({unit:'',content:'',keywords:'',outcomes:''},o);
}
/* Yedek dışındaki iki JSON şemasını okur → [{key,name,units}]; tanınmazsa hata fırlatır. */
function parsePlanJson(j,fname){
 const out=[];
 const ks=j&&typeof j==='object'?Object.keys(j).filter(k=>j[k]&&Array.isArray(j[k].units)):[];
 if(ks.length){
  ks.forEach(k=>{const u=j[k].units.filter(x=>x&&typeof x==='object');out.push({key:k,name:j[k].name||k,units:u.map(normalizeWeekRow),align:j[k].align,offset:j[k].offset})});
  return out;
 }
 if(j&&Array.isArray(j.haftalikPlanlar)){
  const meta=j.meta||{},pre=meta.sinif?meta.sinif+'. Sınıf ':'';
  const base=(pre+(meta.ders||String(fname||'').replace(/\.json$/i,''))).trim();
  const full=base+(meta.mufredatModeli?' ('+meta.mufredatModeli+')':'');
  const u=j.haftalikPlanlar.filter(x=>x&&typeof x==='object'&&x.tur!=='tatil'&&x.tur!=='ara_tatil'&&x.haftaNo!=null);
  if(!u.length)throw new Error('“haftalikPlanlar” içinde geçerli hafta satırı bulunamadı');
  out.push({key:base,name:full,units:u.map(normalizeWeekRow)});
  return out;
 }
 throw new Error('Geçerli müfredat yapısı (“units” veya “haftalikPlanlar”) bulunamadı');
}

/* ---------- Tablo (Excel/CSV) → plan ---------- */
const FIELDS=[
 ['haftaNo','Hafta no'],['unit','Ünite / Tema'],['content','Konu / İçerik'],['outcomes','Kazanım / Öğrenme çıktısı'],['comps','Süreç bileşenleri'],
 ['keywords','Anahtar kavramlar'],['methods','Yöntem ve teknikler'],['assessment','Ölçme ve değerlendirme'],['explanation','Kazanım açıklaması'],
 ['days','Belirli gün ve haftalar'],['sdb','Sosyal-duygusal beceriler'],['values','Değerler'],['literacy','Okuryazarlık becerileri'],['enrich','Zenginleştirme'],['support','Destekleme']
];
const TR={ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u',â:'a',î:'i',û:'u'};
const norm=s=>String(s==null?'':s).toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g,c=>TR[c]).replace(/[^a-z0-9]+/g,' ').trim();
/* Sıra önemli: "Kazanım açıklaması" kazanımdan, "öğrenme çıktıları ve süreç bileşenleri" süreç bileşenlerinden önce eşleşmeli. */
const PAT=[
 ['explanation',/aciklama/],['assessment',/olcme|degerlendirme/],['days',/belirli gun|ozel gun|gun ve hafta/],
 ['enrich',/zenginlestirme/],['support',/destekleme/],['literacy',/okuryazarlik/],['sdb',/sosyal|duygusal|\bsdb\b/],['values',/^degerler?\b|\bdegerler\b/],
 ['keywords',/kavram|anahtar|sozcuk|kelime/],['methods',/yontem|teknik/],
 ['outcomes',/kazanim|ogrenme cikti|ogrenme sonuc|\bcikti/],['comps',/surec bilesen/],
 ['unit',/unite|\btema\b|ogrenme alani/],['content',/konu|icerik/],['haftaNo',/^hafta\b|\bhafta no\b|^hft\b|^hafta$|haftasi/]
];
function guessMapping(headers){
 const map={},used=new Set();
 headers.forEach((h,ci)=>{const n=norm(h);if(!n)return;
  for(const[f,re]of PAT){if(!used.has(f)&&re.test(n)){map[f]=ci;used.add(f);break}}
 });
 return map;
}
function findHeaderRow(grid){
 let best=0,bs=-1;
 for(let r=0;r<Math.min(grid.length,25);r++){
  const m=guessMapping((grid[r]||[]).map(x=>x));const s=Object.keys(m).length;
  if(s>=3)return r;if(s>bs){bs=s;best=r}
 }
 return best;
}
const clean=v=>String(v==null?'':v).replace(/\r\n?/g,'\n').replace(/[ \t\u00a0]+/g,' ').split('\n').map(x=>x.trim()).filter(Boolean).join('\n');
function parseWeek(v){
 const t=String(v||'').trim();if(!t)return null;
 let m=/(\d+)\s*[-–—]\s*(\d+)\s*\.?\s*hafta/i.exec(t);if(m&&+m[2]>+m[1]&&+m[2]-+m[1]<=3&&+m[2]<=60)return{a:+m[1],b:+m[2]};
 m=/(\d+)\s*\.?\s*hafta/i.exec(t);if(m)return{a:+m[1],b:+m[1]};
 m=/^(\d+)\s*[-–—]\s*(\d+)$/.exec(t);if(m&&+m[2]>+m[1]&&+m[2]-+m[1]<=3&&+m[2]<=60)return{a:+m[1],b:+m[2]};
 m=/^(\d+)(?:[.,]0+)?$/.exec(t);if(m&&+m[1]>0&&+m[1]<=70)return{a:+m[1],b:+m[1]};
 return null;
}
function appendText(a,b){if(!b)return a;if(!a)return b;const have=a.split('\n');const add=b.split('\n').filter(l=>!have.includes(l));return add.length?a+'\n'+add.join('\n'):a}
/* grid: dizi dizi metin. o: {headerRow,map:{alan:sütunNo},fillUnit}. */
function buildUnits(grid,o){
 o=o||{};const hr=o.headerRow==null?findHeaderRow(grid):o.headerRow,m=o.map||guessMapping(grid[hr]||[]);
 const col=f=>(m[f]==null||m[f]<0)?-1:m[f];
 const warnings=[],info={rows:0,holidays:0,banners:0};
 const groups=[];let curGroup=null,lastUnit='',lastWeek=null;
 for(let r=hr+1;r<grid.length;r++){
  const row=grid[r]||[],vals={};
  FIELDS.forEach(([f])=>{vals[f]=col(f)<0?'':clean(row[col(f)])});
  const filled=row.filter(x=>String(x==null?'':x).trim()!=='').length;
  if(!filled)continue;
  info.rows++;
  const any=FIELDS.some(([f])=>vals[f]&&f!=='haftaNo');
  const text=norm(row.join(' '));
  if(!vals.outcomes&&!vals.content&&/\b(ara tatil|yariyil tatil|yariyil|tatil|bayram)\b/.test(text)){info.holidays++;curGroup=null;continue}
  const wkHere=col('haftaNo')>=0&&parseWeek(vals.haftaNo);
  const others=FIELDS.some(([f])=>vals[f]&&f!=='haftaNo'&&f!=='unit');
  if(!others&&vals.unit&&!wkHere){lastUnit=vals.unit;continue}/* yalnızca ünite başlığı olan satır */
  if(filled===1&&!vals.outcomes&&!wkHere){info.banners++;continue}
  if(!any&&!vals.haftaNo)continue;
  if(o.fillUnit!==false){if(!vals.unit&&lastUnit&&any)vals.unit=lastUnit;else if(vals.unit)lastUnit=vals.unit}
  const hasWeekCol=col('haftaNo')>=0,wk=hasWeekCol?parseWeek(vals.haftaNo):null;
  if(hasWeekCol){
   if(wk){
    if(lastWeek!=null&&wk.a===lastWeek&&curGroup){/* aynı hafta no tekrar: devam satırı */}
    else{curGroup=[];for(let n=wk.a;n<=wk.b;n++)curGroup.push({n,v:{}});groups.push(...curGroup);lastWeek=wk.b}
   }else if(!curGroup){continue}
  }else{curGroup=[{n:null,v:{}}];groups.push(curGroup[0])}
  curGroup.forEach(g=>{FIELDS.forEach(([f])=>{if(f==='haftaNo')return;if(vals[f])g.v[f]=f==='unit'?(g.v[f]||vals[f]):appendText(g.v[f]||'',vals[f])})});
 }
 const units=groups.map(g=>{
  const v=g.v,u={unit:v.unit||'',content:v.content||'',keywords:v.keywords||'',outcomes:v.outcomes||''};
  if(v.comps){
   const L=v.comps.split('\n').map((x,i)=>/^[a-zçğıöşü]\)/i.test(x)?x:String.fromCharCode(97+i)+') '+x);
   u.outcomes=(u.outcomes?u.outcomes+'\n':'')+'Süreç Bileşenleri:\n'+L.join('\n');
  }
  ['methods','assessment','explanation','days','sdb','values','literacy','enrich','support'].forEach(f=>{if(v[f])u[f]=v[f]});
  if(g.n!=null)u.haftaNo=String(g.n);
  return u;
 });
 if(!units.length)warnings.push('Hiç hafta satırı bulunamadı. Başlık satırını ve sütun eşleştirmesini kontrol edin.');
 else{
  if(col('outcomes')<0)warnings.push('“Kazanım / Öğrenme çıktısı” sütunu eşleştirilmedi; kazanım takibi çalışmaz.');
  const noOut=units.filter(u=>!u.outcomes).length;if(noOut&&col('outcomes')>=0)warnings.push(noOut+' satırda kazanım boş.');
  const nums=units.map(u=>+u.haftaNo).filter(Boolean),dup=nums.filter((n,i)=>nums.indexOf(n)!==i);
  if(dup.length)warnings.push('Aynı hafta numarası birden fazla satırda: '+[...new Set(dup)].slice(0,5).join(', ')+'.');
  if(col('haftaNo')<0)warnings.push('Hafta sütunu yok; her dolu satır bir hafta sayıldı.');
 }
 return{units,info,warnings,headerRow:hr,map:m};
}
/* Düz metin (Excel'den kopyala-yapıştır, CSV, TSV) → tablo. */
function parseDelimited(text){
 text=String(text||'').replace(/^\uFEFF/,'');
 const first=text.split('\n').slice(0,5).join('\n');
 const cnt=c=>(first.match(new RegExp(c==='\t'?'\\t':c==='|'?'\\|':c,'g'))||[]).length;
 const dl=[['\t',cnt('\t')],[';',cnt(';')],[',',cnt(',')]].sort((a,b)=>b[1]-a[1])[0][0];
 const rows=[];let row=[],cell='',q=false;
 for(let i=0;i<text.length;i++){
  const c=text[i];
  if(q){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++}else q=false}else cell+=c}
  else if(c==='"'&&cell==='')q=true;
  else if(c===dl){row.push(cell);cell=''}
  else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);cell='';rows.push(row);row=[]}
  else cell+=c;
 }
 if(cell!==''||row.length){row.push(cell);rows.push(row)}
 return rows.filter(r=>r.some(x=>String(x).trim()!==''));
}
/* Standart DersDar JSON çıktısı: { "Ders adı": {name, units, align?, offset?} } */
function toDersDarJson(key,name,units,align){const o={name,units};if(align&&align!=='seq')o.align=align;return{[key]:o}}

return{pd,ad,iso,monday,validIso,BUILTIN,bayramDays,suggestOff,yearKeyOfRules,academicYearOf,nextYearKey,parseYearKey,draftCalendar,defaultRules,weeks,
 periodsFromRules,rulesFromPeriods,validateRules,YEAR_FIELDS,yearList,switchYear,startYear,migrate,calendarFromPack,sameCalendar,planRow,detectAlign,planStats,
 normalizeWeekRow,parsePlanJson,FIELDS,norm,guessMapping,findHeaderRow,buildUnits,parseDelimited,parseWeek,toDersDarJson,clone};
});
