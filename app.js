const KEY='dersim3',
DAYS=['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'],
SHORT_DAYS=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'],
ST={done:'✓ İşlendi',part:'◐ Kısmen',none:'✗ İşlenmedi'};

/* Google Drive Kazanım Arşivi (Yöntem A – Tek Tıkla İndir) */
const DRIVE_FOLDER_URL='https://drive.google.com/drive/folders/1iHckSgg1fYWJyW01Qy2IhN-QA3MNl0sB?usp=drive_link';
const DRIVE_PACKS=[
 {id:'1zoUnNY6vkZkWjYPXkWo-DmYd4356X9Kc',cat:'dkab',title:'DKAB Tüm Sınıflar (4–12. Sınıf Paket)',meta:'Tek dosyada tüm DKAB kademeleri · 531 KB'},
 {id:'1aKdwuVa-X9ZKuGXr-DzmuTmJZb7rqlQB',cat:'dkab',title:'4. Sınıf Din Kültürü ve Ahlak Bilgisi',meta:'2026–2027 Yıllık Plan · 37 KB'},
 {id:'1SLEE_LPV-uUoyvzcbITUElTMKbz0x8Is',cat:'dkab',title:'5. Sınıf Din Kültürü ve Ahlak Bilgisi (TYMM)',meta:'Türkiye Yüzyılı Maarif Modeli · 68 KB'},
 {id:'1lcvc29ge5GtYfLy0fnFq0n9OKp75cWt8',cat:'dkab',title:'6. Sınıf Din Kültürü ve Ahlak Bilgisi (TYMM)',meta:'Türkiye Yüzyılı Maarif Modeli · 73 KB'},
 {id:'1mgEtfbRYlGOqS0WWGZLEDZGFKaSRWZa1',cat:'dkab',title:'7. Sınıf Din Kültürü ve Ahlak Bilgisi (TYMM)',meta:'Türkiye Yüzyılı Maarif Modeli · 73 KB'},
 {id:'1rw3OaFVa1H2Qa-a_b2WxxUYYrgpbJ6TF',cat:'dkab',title:'8. Sınıf Din Kültürü ve Ahlak Bilgisi',meta:'2026–2027 Yıllık Plan · 35 KB'},
 {id:'1GlnDSjtuYst8JtbzbVb6RxjgogoFTveU',cat:'dkab',title:'9. Sınıf Din Kültürü ve Ahlak Bilgisi (TYMM)',meta:'Türkiye Yüzyılı Maarif Modeli · 68 KB'},
 {id:'1yPhp7ZzV_fX_KwZyzClsO8uK1P7qj4SU',cat:'dkab',title:'10. Sınıf Din Kültürü ve Ahlak Bilgisi (TYMM)',meta:'Türkiye Yüzyılı Maarif Modeli · 72 KB'},
 {id:'12J6GlHbCgJIcWBlTDwdNGA3fxGk-JIpP',cat:'dkab',title:'11. Sınıf Din Kültürü ve Ahlak Bilgisi (TYMM)',meta:'Türkiye Yüzyılı Maarif Modeli · 68 KB'},
 {id:'1TndkY2ltjUOWTKBrPushFUb15JbrndQN',cat:'dkab',title:'12. Sınıf Din Kültürü ve Ahlak Bilgisi',meta:'2026–2027 Yıllık Plan · 39 KB'},
 {id:'14xGTDCnlkQdEQduJHLG0F1g5ybsO00ry',cat:'ph',title:'5. Sınıf Peygamberimizin Hayatı (TYMM)',meta:'Türkiye Yüzyılı Maarif Modeli · 195 KB'},
 {id:'1hxHnB2H_R0bU3oFErKH6KvvrfXfnimjC',cat:'ph',title:'6. Sınıf Peygamberimizin Hayatı (TYMM)',meta:'Türkiye Yüzyılı Maarif Modeli · 183 KB'},
 {id:'1-BwJd1tH6g7vwjzqzVzi-6sejr32r55r',cat:'ph',title:'7. Sınıf Peygamberimizin Hayatı (TYMM)',meta:'Türkiye Yüzyılı Maarif Modeli · 169 KB'},
 {id:'14JI6STS0c_mzCYjOS7d1yuDgQPpseHgx',cat:'ph',title:'8. Sınıf Peygamberimizin Hayatı (Klasik)',meta:'2026–2027 Yıllık Plan · 125 KB'},
 {id:'1tarWdtEa03_HBf9dVpPWM1g4QsZUCG7i',cat:'ph',title:'9. Sınıf Peygamberimizin Hayatı (TYMM)',meta:'Türkiye Yüzyılı Maarif Modeli · 227 KB'},
 {id:'1RbztVTYfu536mwfPUlagVE1UnDpJUoQx',cat:'ph',title:'10. Sınıf Peygamberimizin Hayatı (TYMM)',meta:'Türkiye Yüzyılı Maarif Modeli · 231 KB'},
 {id:'1RtQDlyQlNDrSjsqoLGqNEYGFucvk7GoA',cat:'ph',title:'11. Sınıf Peygamberimizin Hayatı (TYMM)',meta:'Türkiye Yüzyılı Maarif Modeli · 236 KB'},
 {id:'1jNGhZKqMbAdWAkrWvFgyQ7KBwuOH36zD',cat:'ph',title:'12. Sınıf Peygamberimizin Hayatı (Klasik)',meta:'2026–2027 Yıllık Plan · 91 KB'},
 {id:'1kw1XL8K-OpINjAY7RcIia0A7wLIcF5ER',cat:'tdb',title:'Temel Dinî Bilgiler – Ortaokul 1. Düzey (TYMM)',meta:'Türkiye Yüzyılı Maarif Modeli · 52 KB'},
 {id:'1pcD46HvGLz85wuJK_W_xvFofh-hzKtRy',cat:'tdb',title:'Temel Dinî Bilgiler – Ortaokul 2. Düzey',meta:'2026–2027 Yıllık Plan · 35 KB'},
 {id:'1MUlvM8B2nA96JuZ_6OmxlgDFxzgTa-_h',cat:'tdb',title:'Temel Dinî Bilgiler – Ortaöğretim 1. Düzey (TYMM)',meta:'Türkiye Yüzyılı Maarif Modeli · 45 KB'},
 {id:'1gkP3MgwynwbycvC7uyM2qYt1zzrYbME5',cat:'tdb',title:'Temel Dinî Bilgiler – Ortaöğretim 2. Düzey',meta:'2026–2027 Yıllık Plan · 35 KB'}
];
const driveDlUrl=id=>'https://drive.google.com/uc?export=download&id='+id;

const $=s=>document.querySelector(s), uid=()=>Math.random().toString(36).slice(2,9),
esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
pd=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)}, ad=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x},
f2=n=>String(n).padStart(2,'0'), fs=d=>f2(d.getDate())+'.'+f2(d.getMonth()+1), fd=d=>fs(d)+'.'+d.getFullYear(), iso=d=>d.getFullYear()+'-'+f2(d.getMonth()+1)+'-'+f2(d.getDate());

const defTimes=()=>({
 normal:[
 ['08:30','09:10'],['09:25','10:05'],['10:15','10:55'],['11:05','11:45'],
 ['11:50','12:30'],['13:10','13:50'],['14:00','14:40'],['14:50','15:30'],
 ['15:40','16:20'],['16:30','17:10'],['17:20','18:00']
 ],
 friday:[
 ['08:25','09:05'],['09:15','09:55'],['10:05','10:45'],['10:50','11:30'],
 ['11:35','12:15'],['12:20','13:00'],['14:00','14:40'],['14:50','15:30'],
 ['15:40','16:20'],['16:30','17:10'],['17:20','18:00']
 ],
 fridayDays:[4],
 normalLunchAfter:5,
 fridayLunchAfter:6
});

const defRules=()=>DD.defaultRules(new Date());

const defaults=()=>({
 settings:{school:'',teacher:'',principal:'',colleagues:'',showSat:false,showSun:false,bell:false,hideInstallBanner:false,vibrate:false,silent:false,theme:'auto',lastBackup:'',printOri:'landscape',printLay:'dayCols',printHide:true},
 times:defTimes(),
 maxHours:11,
 classes:{},att:{},subjects:{},schedule:[],notes:{},rules:defRules(),rulesV:4,year:DD.yearKeyOfRules(defRules()),years:{}
});

function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display='none',3500)}
let _sv=null;
function save(){clearTimeout(_sv);_sv=setTimeout(saveNow,400)}
function saveNow(){clearTimeout(_sv);_sv=null;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('Kayıt yapılamadı: Depolama alanı dolu. Yedek alın.')}}
addEventListener('pagehide',()=>{if(_sv)saveNow()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&_sv)saveNow()});

function fixRules(d){
 DD.migrate(d);
 d.settings=Object.assign({school:'',teacher:'',principal:'',colleagues:'',showSat:false,showSun:false,bell:false,hideInstallBanner:false,vibrate:false,silent:false,theme:'auto',lastBackup:'',printOri:'landscape',printLay:'dayCols',printHide:true},d.settings||{});
 d.times=Object.assign(defTimes(),d.times||{});
 if(!Array.isArray(d.times.fridayDays))d.times.fridayDays=[4];
 return d;
}

function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.subjects)return Object.assign(defaults(),fixRules(d))}catch(e){}return defaults()}

function activeDays(){
 const a=[0,1,2,3,4];
 if(S.settings.showSat)a.push(5);
 if(S.settings.showSun)a.push(6);
 return a;
}

function weeks(){return DD.weeks(S.rules)}

let S=load(); let W=weeks();if(!W.length){S.rules=defRules();W=weeks()}
function curWeek(){const t=new Date();t.setHours(0,0,0,0);const i=W.findIndex(w=>t<=ad(w.e,2));return i<0?W.length-1:i}
function defaultDay(){const g=(new Date().getDay()+6)%7;const adys=activeDays();return adys.includes(g)?g:0;}

function viewFromHash(){
 const h=(location.hash||'').replace('#','').toLowerCase();
 const map={program:'week',week:'week',yoklama:'week',track:'week',ilerleme:'week',mufredat:'plan',plan:'plan',siniflar:'cls',cls:'cls',ayarlar:'data',data:'data'};
 return map[h]||'week';
}

let ui={view:viewFromHash(),week:curWeek(),day:defaultDay(),subj:null,msg:null,dlg:null,schedTab:'normal',packCat:'all'};

/* PWA Kurulum (beforeinstallprompt + Platform Rehberi) */
let deferredInstallPrompt=null;
function isStandaloneApp(){
 return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}
window.addEventListener('beforeinstallprompt',e=>{
 e.preventDefault();
 deferredInstallPrompt=e;
 updateInstallUI();
});
window.addEventListener('appinstalled',()=>{
 deferredInstallPrompt=null;
 S.settings.hideInstallBanner=true;
 save();
 updateInstallUI();
 toast('DersDar cihazınıza uygulama olarak kuruldu!');
});
function updateInstallUI(){
 const btn=$('#hdrInstallBtn');
 if(!btn)return;
 if(isStandaloneApp()){
   btn.style.display='none';
 }else{
   btn.style.display='inline-flex';
   btn.textContent=deferredInstallPrompt?'📲 Uygulamayı Kur':'📲 Ana Ekrana Ekle';
 }
}
async function triggerInstall(){
 if(deferredInstallPrompt){
   deferredInstallPrompt.prompt();
   const res=await deferredInstallPrompt.userChoice;
   if(res&&res.outcome==='accepted'){
     deferredInstallPrompt=null;
     updateInstallUI();
   }
 }else{
   openDlg({type:'installGuide'});
 }
}

const slot=id=>S.schedule.find(x=>x.id===id), nk=(sub,cls,w)=>sub+'|'+cls+'|'+iso(W[w].s), gn=k=>S.notes[k]||{},
setN=(k,p)=>{S.notes[k]=Object.assign({},S.notes[k],p);save()},
row=(sub,w)=>DD.planRow(S.subjects[sub],W,w),
sname=k=>(S.subjects[k]||{}).name||k,
clsList=()=>[...new Set([...S.schedule.map(x=>x.cls),...Object.keys(S.classes)])].filter(Boolean).sort(),
studs=c=>S.classes[c]||[], akey=(s,w)=>s.cls+'|'+iso(ad(W[w].s,s.day))+'|'+s.hour,
absList=(c,id)=>Object.entries(S.att).filter(([k,v])=>k.startsWith(c+'|')&&v.includes(id)).map(([k])=>k.split('|')).sort((a,b)=>a[1]<b[1]?-1:1);


const ttl=s=>s.subject==='__free'?(s.title||'Etkinlik'):sname(s.subject);
const offDay=d=>{const x=iso(d),o=(S.rules.off||[]).find(a=>a[0]===x);return o?o[1]:(W.some(w=>w.skip&&d>=w.s&&d<=ad(w.s,6))?'Tatil':'')};
const printHead=t=>'<div class="print-head"><h2 style="margin:0">'+esc(S.settings.school||'')+'</h2><div>'+esc(t)+' · '+esc(S.settings.teacher||'')+' · '+esc(S.year)+'</div></div>';
const signHTML=()=>'<div class="sign"><div>'+esc(S.settings.teacher||'Öğretmen')+'<br>İmza</div><div>'+esc(S.settings.colleagues||'Zümre Öğretmenleri')+'</div><div>'+esc(S.settings.principal||'Okul Müdürü')+'<br>Onay</div></div>';
const THEME={light:{'--bg':'#f4f6f9','--card':'#ffffff','--tx':'#1c2536','--mut':'#5b6b82','--bd':'#e2e8f0','--acc':'#1d4ed8','--acc2':'#eff6ff','--ok':'#16a34a','--warn':'#d97706','--bad':'#dc2626'},dark:{'--bg':'#0f172a','--card':'#1e293b','--tx':'#f8fafc','--mut':'#94a3b8','--bd':'#334155','--acc':'#3b82f6','--acc2':'#1e3a8a','--ok':'#22c55e','--warn':'#f59e0b','--bad':'#ef4444'}};
function applyTheme(){const r=document.documentElement,m=S.settings.theme||'auto',dk=m==='dark'||(m==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);
 Object.keys(THEME.light).forEach(k=>m==='auto'?r.style.removeProperty(k):r.style.setProperty(k,THEME[m][k]));r.style.colorScheme=m==='auto'?'':m;
 const mt=document.querySelector('meta[name=theme-color]');if(mt)mt.content=dk?'#0f172a':'#1d4ed8'}
if(matchMedia)matchMedia('(prefers-color-scheme: dark)').addEventListener&&matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>applyTheme());
const mins=t=>t&&t.length>=5?(+t.slice(0,2))*60+(+t.slice(3,5)):null;
function nowHTML(){const n=new Date(),dy=(n.getDay()+6)%7,cw=curWeek();
 if(ui.week!==cw||W[cw].skip||!activeDays().includes(dy)||offDay(n))return'';
 const m=n.getHours()*60+n.getMinutes(),L=S.schedule.filter(x=>x.day===dy).sort((a,b)=>a.hour-b.hour);let cur=null,nxt=null;
 for(const s of L){const t=getSlotTime(dy,s.hour),a=mins(t[0]),b=mins(t[1]);if(a==null||b==null)continue;if(m>=a&&m<b){cur={s,v:b-m};break}if(a>m){nxt={s,v:a-m};break}}
 const o=cur||nxt;if(!o)return'';
 return'<div id="nowCard" class="card" data-a="open" data-id="'+o.s.id+'" style="cursor:pointer"><b>'+(cur?'Şimdi:':'Sıradaki:')+'</b> '+esc(ttl(o.s))+' · '+esc(o.s.cls)+' ('+o.s.hour+'. ders)<br><span class="mut">'+o.v+(cur?' dk kaldı':' dk sonra')+'</span></div>'}
function parseStu(l){
 if(l.includes('\t')){const c=l.split('\t').map(x=>x.trim()).filter(Boolean);if(c.length>2&&/^(k|e|kız|erkek)$/i.test(c[c.length-1]))c.pop();
  const nums=[];while(c.length>1&&/^\d+$/.test(c[0])&&nums.length<2)nums.push(c.shift());return c.length?{no:nums.length?nums[nums.length-1]:'',name:c.join(' ')}:null}
 const m=l.match(/^(\d+)[\s.,;-]+(.+)$/);if(!m)return{no:'',name:l};let no=m[1],nm=m[2].trim();const m2=nm.match(/^(\d+)\s+(.+)$/);if(m2){no=m2[1];nm=m2[2]}
 return{no,name:nm.replace(/\s+(K|E)$/,'')}}

function hwHTML(){const L=[];[...new Map(S.schedule.map(s=>[s.subject+'|'+s.cls,s])).values()].forEach(s=>W.forEach(wk=>{if(wk.skip)return;const n=gn(nk(s.subject,s.cls,wk.i));if(n.hw&&!n.hwDone)L.push({s,wk,t:n.hw})}));
 if(!L.length)return'';
 return'<details class="card hwbox"><summary><b>📝 Bekleyen ödevler ('+L.length+')</b></summary>'+L.map(x=>'<div class="row" data-a="go" data-w="'+x.wk.i+'" style="cursor:pointer"><span><b>'+esc(x.s.cls||ttl(x.s))+'</b> · '+esc(ttl(x.s))+' · '+x.wk.n+'. hafta<br><span class="mut">'+esc(x.t)+'</span></span></div>').join('')+'</details>'}

const shortT=t=>String(t).replace(/^\d+\.\s*Sınıf\s+/,'').replace('Din Kültürü ve Ahlak Bilgisi','DKAB');
function printSchedHTML(){const o=S.settings,por=o.printOri==='portrait',dr=o.printLay==='dayRows',adys=activeDays();
 let mh=getMaxHourCount();if(o.printHide!==false){const u=S.schedule.filter(x=>adys.includes(x.day)).map(x=>x.hour);mh=u.length?Math.max(...u):1}
 const PW=por?210:297,PH=por?297:210,AW=PW-16,AH=PH-18,headH=15,signH=14,TH=AH-headH-signH,hdr=dr?11:8,hrs=[...Array(mh)].map((_,i)=>i+1);
 const R=dr?adys.length:mh,C=dr?mh:adys.length,rowH=(TH-hdr)/R,cw=(AW-(dr?18:22))/C,fs=Math.max(5.5,Math.min(10,cw/1.8,rowH/1.8)).toFixed(1);
 const cell=(d,h)=>{const s=S.schedule.find(x=>x.day===d&&x.hour===h),nt=S.times.normal[h-1]||['',''],tm=getSlotTime(d,h),df=isSpecialDay(d)&&tm[0]&&(tm[0]!==nt[0]||tm[1]!==nt[1]);
  return'<td>'+(s?'<b>'+esc(s.cls)+'</b><div class="pt">'+esc(shortT(ttl(s)))+'</div>'+(s.room?'<div class="pr">'+esc(s.room)+'</div>':''):'')+(df?'<div class="pr">'+tm[0]+'–'+tm[1]+'</div>':'')+'</td>'};
 const tl=h=>{const t=S.times.normal[h-1]||['',''];return'<b>'+h+'</b>'+(t[0]?'<div class="pr">'+t[0]+'–'+t[1]+'</div>':'')};
 const lw=dr?18:22,tr=(h,c)=>'<tr style="height:'+rowH.toFixed(2)+'mm">'+c+'</tr>';
 const head=dr?'<th style="width:'+lw+'mm">Gün</th>'+hrs.map(h=>'<th>'+tl(h)+'</th>').join(''):'<th style="width:'+lw+'mm">Saat</th>'+adys.map(d=>'<th>'+DAYS[d]+'</th>').join('');
 const body=dr?adys.map(d=>tr(d,'<th>'+DAYS[d]+'</th>'+hrs.map(h=>cell(d,h)).join(''))).join(''):hrs.map(h=>tr(h,'<th>'+tl(h)+'</th>'+adys.map(d=>cell(d,h)).join(''))).join('');
 return'<div style="height:'+AH+'mm;overflow:hidden"><div style="height:'+headH+'mm;overflow:hidden"><b style="font-size:14pt">'+esc(S.settings.school||'')+'</b><br><span style="font-size:10pt">Haftalık Ders Programı · '+esc(S.settings.teacher||'')+' · '+esc(S.year)+'</span></div><table style="height:'+TH+'mm;font-size:'+fs+'pt"><thead><tr style="height:'+hdr+'mm">'+head+'</tr></thead><tbody>'+body+'</tbody></table><div style="height:'+signH+'mm;overflow:hidden">'+signHTML()+'</div></div>'}
function printDlgHTML(){const o=S.settings,sel=(k,op)=>'<select data-ps="'+k+'">'+op.map(a=>'<option value="'+a[0]+'"'+(o[k]===a[0]?' selected':'')+'>'+a[1]+'</option>').join('')+'</select>';
 return'<div class="bar"><div class="t" style="text-align:left"><h3 style="margin:0">🖨 Programı Yazdır</h3><span class="mut">A4 · her zaman tek sayfaya sığar</span></div><button data-a="closeDlg">✕</button></div>'+
 '<label>Sayfa yönü'+sel('printOri',[['landscape','Yatay'],['portrait','Dikey']])+'</label>'+
 '<label>Tablo düzeni'+sel('printLay',[['dayCols','Günler sütunda, dersler satırda'],['dayRows','Günler satırda, dersler sütunda']])+'</label>'+
 '<label class="cb"><input type="checkbox" data-ps="printHide"'+(o.printHide!==false?' checked':'')+'><span>Son dersten sonraki boş saatleri gösterme</span></label>'+
 '<div class="bar" style="margin-top:12px"><button data-a="closeDlg">İptal</button><button class="pri" data-a="doPrint">Yazdır</button></div>'+
 '<p class="mut">Açılan yazdırma ekranında kâğıt boyutunu A4, ölçeği 100% (varsayılan) bırakın. Sayfa yönü otomatik ayarlanır; PDF olarak da kaydedebilirsiniz.</p>'}
function preparePrint(){if(ui.view!=='week')return;let a=$('#printArea');if(!a){a=document.createElement('div');a.id='printArea';document.body.appendChild(a)}
 a.innerHTML=printSchedHTML();document.body.classList.add('pw');let st=$('#pgStyle');if(!st){st=document.createElement('style');st.id='pgStyle';document.head.appendChild(st)}
 st.textContent='@page{size:A4 '+(S.settings.printOri==='portrait'?'portrait':'landscape')+';margin:8mm}'}
function endPrint(){document.body.classList.remove('pw');const a=$('#printArea');if(a)a.innerHTML='';const st=$('#pgStyle');if(st)st.textContent=''}
addEventListener('beforeprint',preparePrint);addEventListener('afterprint',endPrint);
function isSpecialDay(d){return (S.times.fridayDays||[4]).includes(d);}
function getSlotTime(d, hr){
 const list=isSpecialDay(d)?S.times.friday:S.times.normal;
 return list[hr-1]||['',''];
}
function getMaxHourCount() {
 let max = Math.max(S.maxHours || 11, S.times.normal.length, S.times.friday.length);
 S.schedule.forEach(x => { if(x.hour > max) max = x.hour; });
 return max;
}

/* Sesli Uyarı (Web Audio API) */
let audioCtx=null, lastChimeKey='';
function unlockAudio(){
 try{
 if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();
 if(audioCtx.state==='suspended')audioCtx.resume();
 }catch(e){}
}
function playChime(type){
 try{
 if(S.settings.vibrate&&navigator.vibrate)navigator.vibrate(type==='start'?[200]:[120,80,120]);
 if(S.settings.silent)return;
 unlockAudio();
 if(!audioCtx)return;
 const now=audioCtx.currentTime;
 const notes=type==='start'?[587.33,880]:[880,587.33];
 notes.forEach((freq,idx)=>{
 const osc=audioCtx.createOscillator(), gain=audioCtx.createGain();
 osc.type='sine';
 osc.frequency.setValueAtTime(freq,now+idx*0.22);
 gain.gain.setValueAtTime(0.001,now+idx*0.22);
 gain.gain.exponentialRampToValueAtTime(0.28,now+idx*0.22+0.03);
 gain.gain.exponentialRampToValueAtTime(0.001,now+idx*0.22+0.45);
 osc.connect(gain);gain.connect(audioCtx.destination);
 osc.start(now+idx*0.22);osc.stop(now+idx*0.22+0.48);
 });
 }catch(e){}
}
function updateBellBadge(){
 const b=$('#bellBadge');if(!b)return;
 if(S.settings.bell){b.textContent='🔔';b.classList.remove('off');}
 else{b.textContent='🔕';b.classList.add('off');}
}
setInterval(()=>{
 if(!S.settings.bell)return;
 const now=new Date(), day=(now.getDay()+6)%7;
 if(!activeDays().includes(day)||offDay(now))return;
 const hhmm=f2(now.getHours())+':'+f2(now.getMinutes());
 const dateStr=iso(now);
 const list=isSpecialDay(day)?S.times.friday:S.times.normal;
 list.forEach((pair,idx)=>{
 if(!pair)return;
 if(pair[0]===hhmm){
 const k=dateStr+'|'+idx+'|start';
 if(lastChimeKey!==k){lastChimeKey=k;playChime('start');toast((idx+1)+'. ders başladı ('+hhmm+')');}
 }
 if(pair[1]===hhmm){
 const k=dateStr+'|'+idx+'|end';
 if(lastChimeKey!==k){lastChimeKey=k;playChime('end');toast((idx+1)+'. ders bitti ('+hhmm+')');}
 }
 });
},5000);
['touchstart','click'].forEach(ev=>document.addEventListener(ev,unlockAudio,{passive:true}));

function parseOut(t){const main=[],comps=[];String(t||'').split('\n').map(x=>x.trim()).filter(Boolean).forEach(l=>{if(/^[a-zçğıöşü]\)/i.test(l))comps.push(l);else if(!/^süreç bileşenleri:?$/i.test(l))main.push(l)});return{main,comps}}

const XL=[['assessment','Ölçme ve değerlendirme'],['explanation','Kazanım açıklaması'],['methods','Yöntem ve teknikler'],['sdb','Sosyal-duygusal öğrenme becerileri'],['values','Değerler'],['literacy','Okuryazarlık becerileri'],['enrich','Zenginleştirme'],['support','Destekleme']];
function extraHTML(r){const x=XL.filter(a=>r[a[0]]);
 return(r.days?'<div class="pl"><span class="mut">Belirli gün ve haftalar: </span>'+esc(r.days)+'</div>':'')+(x.length?'<details class="pl"><summary>Plan ayrıntıları</summary>'+x.map(a=>'<div style="margin-top:8px"><b>'+a[1]+'</b><br><span style="white-space:pre-line">'+esc(r[a[0]])+'</span></div>').join('')+'</details>':'')}
function planHTML(sub,w,k){const wk=W[w];
 if(sub==='__free')return'';
 if(!S.subjects[sub])return'<p class="warn">“'+esc(sub)+'” ders verisi eksik.</p>';
 if(wk.skip)return'<p class="mut">Tatil ('+esc(wk.label)+').</p>';
 const r=row(sub,w);if(!r)return'<p class="mut">Planda satır yok.</p>';
 const p=parseOut(r.outcomes),c=gn(k).comps||{};
 return'<div class="pl"><div><span class="mut">Ünite: </span>'+esc(r.unit)+'</div><div><span class="mut">Konu: </span>'+esc(r.content)+'</div>'+(r.keywords&&r.keywords!=='-'?'<div><span class="mut">Kavramlar: </span>'+esc(r.keywords)+'</div>':'')+
 '<div class="oc">'+p.main.map(esc).join('<br>')+'</div>'+(p.comps.length?'<div class="mut" style="margin-top:8px">Süreç Bileşenleri:</div>'+p.comps.map(x=>{const l=x[0].toLowerCase();return'<label class="cb"><input type="checkbox" data-a="comp" data-c="'+esc(l)+'"'+(c[l]?' checked':'')+'><span>'+esc(x)+'</span></label>'}).join(''):'')+'</div>'+extraHTML(r)}

function lastWhere(s,w){for(let j=w-1;j>=0;j--){const g=gn(nk(s.subject,s.cls,j));if(g.where)return'<div class="pl"><span class="mut">Önceki Not ('+(W[j].n?W[j].n+'. hafta':fs(W[j].s))+'):</span><br>'+esc(g.where)+'</div>'}return''}

function lessonHTML(s){const w=ui.week,k=nk(s.subject,s.cls,w),n=gn(k),tm=getSlotTime(s.day,s.hour);
 const tStr=(tm[0]&&tm[1])?' ('+tm[0]+'–'+tm[1]+')':'';
 return'<div class="bar"><div class="t" style="text-align:left"><h3 style="margin:0">'+esc(ttl(s))+'</h3><span class="mut">'+esc(s.cls)+' · '+DAYS[s.day]+' '+s.hour+'. ders'+tStr+'</span></div><button data-a="closeDlg">✕</button></div>'+
 planHTML(s.subject,w,k)+lastWhere(s,w)+
 '<button data-a="att" data-id="'+s.id+'" style="width:100%;margin:8px 0">Yoklama '+(S.att[akey(s,w)]?'(alındı, '+S.att[akey(s,w)].length+' devamsız)':'(alınmadı)')+'</button><div class="seg">'+Object.keys(ST).map(v=>'<button data-a="st" data-v="'+v+'"'+(n.st===v?' class="on"':'')+'>'+ST[v]+'</button>').join('')+'</div>'+
 '<label>Nerede Kaldım<textarea data-f="where" rows="2">'+esc(n.where)+'</textarea></label>'+
 '<label>Ödev<textarea data-f="hw" rows="2">'+esc(n.hw)+'</textarea></label>'+
 '<label class="cb"><input type="checkbox" data-f="hwDone"'+(n.hwDone?' checked':'')+'><span>Ödev kontrol edildi</span></label>'+
 '<label>Not<textarea data-f="note" rows="2">'+esc(n.note)+'</textarea></label>'+
 '<div class="bar" style="margin-top:16px"><button data-a="edit" data-id="'+s.id+'">Düzenle</button><button data-a="del" data-id="'+s.id+'" style="color:var(--bad)">Sil</button></div>'}

function formHTML(o){const s=o.id?slot(o.id):{},ks=Object.keys(S.subjects);
 
 const u=k=>[...new Set(S.schedule.map(x=>x[k]).filter(Boolean))].map(x=>'<option value="'+esc(x)+'">').join('');
 const tm=getSlotTime(o.day,o.hour), tStr=(tm[0]&&tm[1])?' ('+tm[0]+'–'+tm[1]+')':'';
 return'<h3>'+(o.id?'Dersi Düzenle':'Ders Ekle')+': '+DAYS[o.day]+' '+o.hour+'. ders'+tStr+'</h3><label>Ders<select id="fs">'+ks.map(k=>'<option value="'+esc(k)+'"'+(k===s.subject?' selected':'')+'>'+esc(sname(k))+'</option>').join('')+'<option value="__free"'+(s.subject==='__free'?' selected':'')+'>➕ Plansız / diğer (nöbet, kulüp, rehberlik…)</option></select></label><label>Başlık (yalnızca plansız seçenek için)<input id="ft" value="'+esc(s.title)+'" placeholder="Örn: Nöbet"></label>'+
 '<label>Sınıf<input id="fc" list="cl" value="'+esc(s.cls)+'" placeholder="Örn: 9/A"></label><datalist id="cl">'+u('cls')+'</datalist>'+
 '<label>Derslik / Yer<input id="fr" list="rm" value="'+esc(s.room)+'" placeholder="Örn: 101"></label><datalist id="rm">'+u('room')+'</datalist>'+
 '<div class="bar" style="margin-top:16px"><button data-a="closeDlg">İptal</button><button class="pri" data-a="saveLesson">Kaydet</button></div>'}

function installGuideHTML(){
 const ua=navigator.userAgent||'';
 const isIOS=/iPad|iPhone|iPod/.test(ua);
 const isAndroid=/Android/i.test(ua);
 const isHTTP=location.protocol==='http:'||location.protocol==='https:';
 return '<div class="bar"><div class="t" style="text-align:left"><h3 style="margin:0">📲 DersDar Uygulama Kurulumu</h3><span class="mut">İnternetsiz kullanım ve ana ekran kısayolu</span></div><button data-a="closeDlg">✕</button></div>'+
 (!isHTTP?'<div class="pl"><b class="warn">Not:</b> Şu an dosyayı yerel klasörden (<code>file://</code>) açıyorsunuz. Tarayıcıların "Uygulama Olarak Yükle" özelliğinin aktif olması için uygulamanın bir web adresinden (GitHub Pages, Google Sites vb.) açılması gerekir; ancak yerel dosyada da tüm verileriniz tarayıcı hafızasında güvenle saklanır.</div>':'')+
 '<div class="pl"><b>📱 Android (Chrome / Brave / Edge):</b><ol class="step-list"><li>Sağ üst köşedeki <b>⋮ (Üç nokta)</b> menüsüne dokunun.</li><li><b>"Uygulamayı yükle"</b> veya <b>"Ana ekrana ekle"</b> seçeneğine basın.</li><li>Onayladığınızda DersDar telefonunuza uygulama ikonuyla eklenir ve internetsiz çalışır.</li></ol></div>'+
 '<div class="pl"><b>🍎 iPhone / iPad (Safari):</b><ol class="step-list"><li>Alt menüdeki <b>Paylaş (Yukarı ok)</b> simgesine dokunun.</li><li>Listeyi aşağı kaydırıp <b>"Ana Ekrana Ekle"</b> seçeneğine dokunun.</li><li>Sağ üstten <b>"Ekle"</b> diyerek kurulumu tamamlayın.</li></ol></div>'+
 '<div class="pl"><b>💻 Bilgisayar (Chrome / Brave / Edge):</b><ol class="step-list"><li>Adres çubuğunun sağ tarafındaki <b>Bilgisayar/İndir (Yükle)</b> simgesine veya sağ üst <b>⋮ → Yayınla, kaydet ve paylaş → Uygulamayı yükle</b> menüsüne tıklayın.</li><li>Masaüstünüze kısayol oluşturulur ve tam ekran pencere olarak açılır.</li></ol></div>'+
 '<div class="bar" style="margin-top:12px"><button class="pri" style="width:100%" data-a="closeDlg">Anladım</button></div>';
}

const dlg=$('#dlg');
function paintDlg(){const o=ui.dlg,y=dlg.scrollTop;if(o.type==='lesson'){const s=slot(o.id);if(!s)return dlg.close();dlg.innerHTML=lessonHTML(s)}else{const f=({att:attHTML,cls:clsHTML,stu:stuHTML,installGuide:installGuideHTML,print:printDlgHTML,xl:xlHTML,cal:calHTML,newyear:newYearHTML})[o.type];dlg.innerHTML=f?f(o):formHTML(o)}dlg.scrollTop=y}
function openDlg(o){ui.dlg=o;paintDlg();if(!dlg.open)dlg.showModal()}
dlg.addEventListener('close',()=>{ui.dlg=null;render()});

function attHTML(o){const s=slot(o.id),k=akey(s,ui.week),L=studs(s.cls),a=S.att[k]||[];
 return'<div class="bar"><div class="t"><h3 style="margin:0">Yoklama · '+esc(s.cls)+'</h3><span class="mut">'+fd(ad(W[ui.week].s,s.day))+' · '+s.hour+'. ders</span></div><button data-a="back" data-id="'+s.id+'">Geri</button></div>'+
 (L.length?'<p class="mut">Gelmeyenlere dokunun. '+a.length+' devamsız.</p><button data-a="all" data-id="'+s.id+'" style="width:100%;margin-bottom:8px">Hepsi var, yoklamayı kaydet</button>'+L.map(t=>{const x=a.includes(t.id);return'<div class="row'+(x?' abs':'')+'" data-a="tog" data-id="'+s.id+'" data-st="'+t.id+'"><span>'+(t.no?esc(t.no)+' · ':'')+esc(t.name)+'</span>'+(x?'<b>YOK</b>':'<span class="mut">var</span>')+'</div>'}).join(''):'<p>Bu sınıfın öğrenci listesi boş.</p><button class="pri" data-a="cdlg" data-c="'+esc(s.cls)+'">Öğrenci listesi ekle</button>')}
function clsHTML(o){const c=o.c;return'<div class="bar"><h3 class="t" style="margin:0">'+esc(c)+' sınıf listesi</h3><button data-a="closeDlg">Kapat</button></div><label>Öğrenci ekle: her satıra bir öğrenci, isteğe bağlı başında numara (e-Okul listesini yapıştırabilirsiniz)<textarea id="paste" rows="6" placeholder="12 Ayşe Yılmaz"></textarea></label><button class="pri" data-a="addNames" data-c="'+esc(c)+'">Listeye ekle</button><p class="mut">'+studs(c).length+' öğrenci. Ayrıntı için öğrenciye dokunun.</p>'+studs(c).map(t=>'<div class="row" data-a="stu" data-c="'+esc(c)+'" data-id="'+t.id+'"><span>'+(t.no?esc(t.no)+' · ':'')+esc(t.name)+'</span><span class="mut">'+absList(c,t.id).length+' saat yok</span></div>').join('')}
function stuHTML(o){const t=studs(o.c).find(x=>x.id===o.id);if(!t)return clsHTML({c:o.c});const ab=absList(o.c,t.id);
 return'<div class="bar"><h3 class="t" style="margin:0">'+esc(t.name)+'</h3><button data-a="cdlg" data-c="'+esc(o.c)+'">Geri</button></div><label>Ad soyad<input data-st="name" value="'+esc(t.name)+'"></label><label>Numara<input data-st="no" value="'+esc(t.no)+'"></label><label>Not (katılım, davranış, ödev vb.)<textarea data-st="note" rows="4">'+esc(t.note)+'</textarea></label><div class="pl"><b>Devamsızlık: '+ab.length+' ders saati</b>'+ab.map(x=>'<div>'+fd(pd(x[1]))+' · '+x[2]+'. ders</div>').join('')+'</div><button data-a="delStu" data-c="'+esc(o.c)+'" data-id="'+t.id+'" style="color:var(--bad)">Öğrenciyi sil</button>'}
function vCls(){const cs=clsList();if(!cs.length)return'<div class="card">Önce programa ders ekleyin. Sınıflar burada listelenir.</div>';
 return cs.map(c=>'<div class="card"><div class="bar" style="margin:0"><h3 class="t" style="margin:0">'+esc(c)+' <span class="mut">('+studs(c).length+' öğrenci)</span></h3><button data-a="cdlg" data-c="'+esc(c)+'">Listeyi düzenle</button></div>'+studs(c).map(t=>'<div class="row" data-a="stu" data-c="'+esc(c)+'" data-id="'+t.id+'"><span>'+(t.no?esc(t.no)+' · ':'')+esc(t.name)+(t.note?' 📝':'')+'</span><span class="mut">'+absList(c,t.id).length+' saat yok</span></div>').join('')+'</div>').join('')}
function lessonCard(s,w){const n=gn(nk(s.subject,s.cls,w));return'<div class="lc '+(n.st||'')+'" role="button" tabindex="0" data-a="open" data-id="'+s.id+'"><b>'+esc(ttl(s))+'</b><small>'+esc(s.cls)+(s.room?' · '+esc(s.room):'')+'</small>'+(n.st?' <small>('+ST[n.st][0]+')</small>':'')+(n.hw&&!n.hwDone?' 📝':'')+(s.subject==='__free'?'':'<button class="yk" data-a="att" data-id="'+s.id+'" title="Yoklama">'+(S.att[akey(s,w)]?'✔':'☐')+' Yoklama</button>')+'</div>'}

function installBannerHTML(){
 if(isStandaloneApp() || S.settings.hideInstallBanner) return '';
 return '<div class="install-banner">'+
   '<div class="ib-txt"><b>📲 DersDar’ı Cihazınıza Kurun</b><small>Ana ekrana ekleyerek internet olmadan da tam ekran kullanabilirsiniz.</small></div>'+
   '<div class="ib-btns">'+
     '<button data-a="installApp">'+(deferredInstallPrompt?'Şimdi Yükle':'Nasıl Kurulur?')+'</button>'+
     '<button class="ghost" data-a="dismissInstall" title="Gizle">✕</button>'+
   '</div>'+
 '</div>';
}

function driveArchiveHTML(){
 const cat=ui.packCat||'all';
 const filtered=DRIVE_PACKS.filter(p=>cat==='all'||p.cat===cat);
 return '<div class="card">'+
   '<div class="bar" style="margin-bottom:6px">'+
     '<h3 class="t" style="text-align:left;margin:0">☁️ Hazır Kazanım Arşivi (Google Drive)</h3>'+
     '<a class="btn" href="'+DRIVE_FOLDER_URL+'" target="_blank" rel="noopener">📂 Tüm Klasörü Aç</a>'+
   '</div>'+
   '<p class="mut" style="margin-top:0">İhtiyacınız olan dersin kazanım JSON dosyasını <b>İndir</b> düğmesiyle cihazınıza indirin, ardından yukarıdaki <b>Dosya Seç</b> alanından yükleyin.</p>'+
   '<div class="pack-filter">'+
     '<button class="'+(cat==='all'?'on':'')+'" data-a="packCat" data-cat="all">Tümü ('+DRIVE_PACKS.length+')</button>'+
     '<button class="'+(cat==='dkab'?'on':'')+'" data-a="packCat" data-cat="dkab">Din Kültürü (4–12)</button>'+
     '<button class="'+(cat==='ph'?'on':'')+'" data-a="packCat" data-cat="ph">Peygamberimizin Hayatı</button>'+
     '<button class="'+(cat==='tdb'?'on':'')+'" data-a="packCat" data-cat="tdb">Temel Dinî Bilgiler</button>'+
   '</div>'+
   '<div class="pack-grid">'+
     filtered.map(p=>'<div class="pack-item"><div><b>'+esc(p.title)+'</b><small>'+esc(p.meta)+'</small></div><a class="btn pri" href="'+driveDlUrl(p.id)+'" target="_blank" rel="noopener">⬇ İndir</a></div>').join('')+
   '</div>'+
 '</div>';
}

function vWeek(){
 const w=ui.week,wk=W[w], totalHours = getMaxHourCount(), adys=activeDays();
 if(!adys.includes(ui.day)) ui.day=adys[0];
 const endSpan = Math.max(...adys);
 let h = printHead('Haftalık Ders Programı')+installBannerHTML()+yearBannerHTML();
 h += '<div class="bar"><button data-a="prev"'+(w<1?' disabled':'')+'>◀</button><div class="t"><b>'+(wk.skip?'Tatil':wk.n+'. Hafta')+'</b><br><small class="mut">'+fd(wk.s)+' – '+fd(ad(wk.s,endSpan))+(wk.label?' ('+esc(wk.label)+')':'')+'</small></div><button data-a="next"'+(w>=W.length-1?' disabled':'')+'>▶</button><button data-a="today">Bugün</button></div>';
 
 if(!Object.keys(S.subjects).length&&!S.schedule.length&&!ui.skipOnb){
   return h+'<div class="card onboard-card">'+
     '<h3>👋 DersDar’a Hoş Geldiniz! (3 Adımda Hızlı Başlangıç)</h3>'+
     '<p class="mut">Verileriniz yalnızca kendi cihazınızda saklanır; sunucuya gönderilmez.</p>'+
     '<ol class="step-list">'+
       '<li><b>Planınızı Ekleyin:</b> <b>Veri ve Ayarlar</b> sekmesinden kendi yıllık plan <b>Excel</b> dosyanızı yükleyin (sütunlar otomatik tanınır) ya da hazır planlardan/JSON dosyasından seçin.</li>'+
       '<li><b>Takvimi Kontrol Edin:</b> Aynı sekmedeki <b>Öğretim yılı ve takvim</b> kartından dönem başı, tatiller ve resmî günleri doğrulayın.</li>'+
       '<li><b>Programınızı Oluşturun:</b> Haftalık çizelgedeki <b>+</b> kutucuklarına dokunarak derslerinizi yerleştirin.</li>'+
     '</ol>'+
     '<div class="bar" style="margin-bottom:0">'+
       '<button class="pri" data-a="view" data-v="data">📂 Ayarlar ve Dosya Yüklemeye Git</button>'+
       '<a class="btn" href="'+DRIVE_FOLDER_URL+'" target="_blank" rel="noopener">☁️ Drive Kazanım Klasörünü Aç</a>'+'<button data-a="loadBundled">⚡ Hazır DKAB planlarını yükle</button><button data-a="view" data-v="data">📊 Kendi Excel planımı yükle</button><button data-a="skipOnb">Plan olmadan devam</button>'+
     '</div>'+
   '</div>'+driveArchiveHTML();
 }
 
 h += nowHTML()+hwHTML();
 h += '<div class="day-tabs">';
 adys.forEach(d => {
 const dd=ad(wk.s,d),td=iso(dd)===iso(new Date());h += '<button class="'+(ui.day===d?'active':'')+(td?' today':'')+'" data-a="setDay" data-d="'+d+'">'+SHORT_DAYS[d]+'<small>'+dd.getDate()+(offDay(dd)?' 🎌':'')+'</small></button>';
 });
 h += '</div>';

 // Mobil Liste Görünümü
 const lunchAfter = isSpecialDay(ui.day) ? Number(S.times.fridayLunchAfter||6) : Number(S.times.normalLunchAfter||5);
 const od=offDay(ad(wk.s,ui.day));h += (od?'<div class="off-note">🎌 '+esc(od)+' – bu gün ders yok.</div>':'')+'<div class="schedule-mobile">';
 for(let hr=1; hr<=totalHours; hr++){
 const s = S.schedule.find(x => x.day === ui.day && x.hour === hr);
 const tm = getSlotTime(ui.day, hr);
 h += '<div class="slot-row"><div class="slot-time">'+hr+'<small>'+(tm[0]||'')+'</small><small>'+(tm[1]||'')+'</small></div><div class="slot-content">' + 
(s ? lessonCard(s, w) : '<button class="add-btn" data-a="add" data-day="'+ui.day+'" data-hour="'+hr+'">+</button>') + 
'</div></div>';
 if(hr === lunchAfter && hr < totalHours){
 const nextTm = getSlotTime(ui.day, hr+1);
 const lRange = (tm[1] && nextTm[0]) ? ' ('+tm[1]+' – '+nextTm[0]+')' : '';
 h += '<div class="lunch-bar">🍽️ Öğle Arası'+lRange+'</div>';
 }
 }
 h += '</div>';

 // Masaüstü Tablo Görünümü
 h += '<div class="schedule-desktop card sc"><table class="grid"><thead><tr><th>Saat</th>'+adys.map(d=>'<th>'+DAYS[d]+'<br><small>'+fs(ad(wk.s,d))+'</small>'+(offDay(ad(wk.s,d))?'<br><small>🎌 '+esc(offDay(ad(wk.s,d)))+'</small>':'')+'</th>').join('')+'</tr></thead><tbody>';
 for(let hr=1; hr<=totalHours; hr++){
 const nTm = S.times.normal[hr-1] || ['',''];
 h+='<tr><td class="h">'+hr+'. Ders<small>'+(nTm[0]?nTm[0]+'–'+nTm[1]:'')+'</small></td>';
 adys.forEach(d=>{
 const s=S.schedule.find(x=>x.day===d&&x.hour===hr);
 const dTm=getSlotTime(d,hr);
 const diffTime = isSpecialDay(d) && dTm[0] && (dTm[0]!==nTm[0] || dTm[1]!==nTm[1]);
 h+='<td>'+(diffTime?'<div class="cell-time">⏰ '+dTm[0]+'–'+dTm[1]+'</div>':'')+(s?lessonCard(s,w):'<button class="add-btn" data-a="add" data-day="'+d+'" data-hour="'+hr+'">+</button>')+'</td>';
 });
 h+='</tr>';
 }
 h += '</tbody></table></div>';
 h += '<button class="add-hour-btn" data-a="addHour">+ Ders Saati Ekle ('+(totalHours+1)+'. Ders)</button>';
 return h+'<div class="bar" style="justify-content:center;margin-top:12px"><button data-a="printDlg">🖨 Programı yazdır</button></div>'+signHTML();
}

function vPlan(){
 const ks=Object.keys(S.subjects);if(!ks.length)return'<div class="card">Henüz ders yüklenmedi.</div>';
 if(!ks.includes(ui.subj))ui.subj=ks[0];const cw=curWeek();
 return printHead('Yıllık Plan – '+sname(ui.subj))+'<div class="bar"><select data-a="subj">'+ks.map(k=>'<option value="'+esc(k)+'"'+(k===ui.subj?' selected':'')+'>'+esc(sname(k))+'</option>').join('')+'</select><button data-a="print">🖨 Yıllık planı yazdır</button></div>'+planMatchHTML()+'<div class="card sc"><table class="tb"><thead><tr><th>Hfk.</th><th>Ünite / Konu</th></tr></thead><tbody>'+
 W.map(wk=>{const r=row(ui.subj,wk.i);return'<tr data-a="go" data-w="'+wk.i+'" class="'+(wk.i===cw?'cur':'')+'"><td><b>'+(wk.skip?'–':wk.n)+'</b><br><small class="mut">'+fs(wk.s)+'</small></td><td>'+(wk.skip?'<i>'+esc(wk.label)+'</i>':r?'<b>'+esc(r.unit)+'</b><br>'+esc(r.content):'<i>Plan yok</i>')+'</td></tr>'}).join('')+'</tbody></table></div>'+signHTML();
}

function vData(){
 loadPlanPacks();
 const st=S.settings, ks=Object.keys(S.subjects);
 const tab=ui.schedTab||'normal';
 const list=tab==='friday'?S.times.friday:S.times.normal;
 const maxH=getMaxHourCount();
 while(S.times.normal.length<maxH)S.times.normal.push(['','']);
 while(S.times.friday.length<maxH)S.times.friday.push(['','']);
 const fDays=S.times.fridayDays||[4],prev=(()=>{try{return!!localStorage.getItem('dersim3_prev')}catch(e){return false}})();

 return'<div class="card"><h3>📥 Ders Verisi veya Yedek Yükle</h3>'+
 '<div id="dropZone" class="drop-zone">'+
   '<p style="margin:0 0 8px;font-weight:600">JSON dosyanızı buraya sürükleyip bırakın veya seçin</p>'+
   '<input type="file" accept=".json,application/json" multiple data-a="file">'+
 '</div>'+
 '<div class="bar"><button class="pri" data-a="loadBundled">⚡ Hazır DKAB planlarını tek dokunuşla yükle (4–12. sınıf)</button></div>'+
 (ui.msg?'<ul>'+ui.msg.map(m=>'<li>'+esc(m)+'</li>').join('')+'</ul>':'')+
 (ks.length?'<div style="margin-top:8px"><b style="font-size:13px">Yüklü Dersler ('+ks.length+'):</b></div>':'')+
 ks.map(k=>'<div class="row"><span>'+esc(sname(k))+' <span class="mut">('+S.subjects[k].units.length+' hafta satırı)</span></span><span><button data-a="expsub" data-k="'+esc(k)+'">İndir</button> <button data-a="delsub" data-k="'+esc(k)+'" style="color:var(--bad)">Sil</button></span></div>').join('')+'</div>'+

 excelCardHTML()+planPacksHTML()+yearCardHTML()+driveArchiveHTML()+

 '<div class="card"><h3>📲 Uygulama Kurulumu ve Yedekleme</h3><p class="mut">DersDar’ı telefon veya bilgisayarınıza uygulama olarak kurabilir, tüm verilerinizi tek dosyada yedekleyebilirsiniz.</p><p class="mut">Son yedek: <b>'+(st.lastBackup?fd(pd(st.lastBackup)):'hiç alınmadı')+'</b>. Yedek dosyası öğrenci adı ve notları içerir; kişisel veri olarak koruyun (KVKK), başkalarıyla paylaşmayın.</p>'+(prev?'<div class="bar"><button data-a="undoRestore">↩ Son geri yüklemeyi geri al</button></div>':'')+'<div class="bar"><button class="pri" data-a="installApp">📲 Cihaza Kur / Rehber</button><button data-a="exportIcs">📅 Takvime Aktar (.ics)</button><button data-a="backup">💾 Tüm Verileri İndir (Yedek)</button></div></div>'+

 '<div class="card"><h3>Görünüm ve Sesli Uyarı</h3>'+
 '<label class="cb"><input type="checkbox" data-scb="bell"'+(st.bell?' checked':'')+'><span>Ders başlangıç ve bitişinde sesli uyarı çal (uygulama açıkken)</span></label>'+
 '<div class="bar" style="margin:6px 0 12px"><button data-a="testBell">🔔 Sesi Test Et</button></div>'+
 '<label class="cb"><input type="checkbox" data-scb="silent"'+(st.silent?' checked':'')+'><span>Sessiz mod (ses çalma)</span></label>'+
 '<label class="cb"><input type="checkbox" data-scb="vibrate"'+(st.vibrate?' checked':'')+'><span>Titreşim ver (destekleyen telefonlarda)</span></label>'+
 '<label>Tema<select data-th="1">'+[['auto','Otomatik (telefon ayarı)'],['light','Açık'],['dark','Koyu']].map(a=>'<option value="'+a[0]+'"'+((st.theme||'auto')===a[0]?' selected':'')+'>'+a[1]+'</option>').join('')+'</select></label>'+
 '<label class="cb"><input type="checkbox" data-scb="showSat"'+(st.showSat?' checked':'')+'><span>Cumartesi gününü programa ekle</span></label>'+
 '<label class="cb"><input type="checkbox" data-scb="showSun"'+(st.showSun?' checked':'')+'><span>Pazar gününü programa ekle</span></label></div>'+

 '<div class="card"><h3>Ders Saatleri Çizelgesi</h3><p class="mut">Normal gün ve Cuma (özel) çizelgelerini düzenleyin. Değişiklikler haftalık programa, sesli uyarıya ve takvim çıktısına otomatik yansır.</p>'+
 '<div class="seg"><button class="'+(tab==='normal'?'on':'')+'" data-a="schedTab" data-tab="normal">Normal Gün</button><button class="'+(tab==='friday'?'on':'')+'" data-a="schedTab" data-tab="friday">Cuma / Özel Gün</button></div>'+
 (tab==='friday'?'<div class="pl"><b>Bu çizelgeyi kullanan günler:</b><div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:6px">'+DAYS.map((d,i)=>'<label class="cb" style="margin:0"><input type="checkbox" data-fday="'+i+'"'+(fDays.includes(i)?' checked':'')+'><span>'+SHORT_DAYS[i]+'</span></label>').join('')+'</div><button data-a="copyNormalToFri" style="margin-top:10px;width:100%">Normal Gün Saatlerini Buraya Kopyala</button></div>':'')+
 '<label>Öğle arası kaçıncı dersten sonra?<input type="number" min="0" max="15" data-lunch="'+tab+'" value="'+(tab==='friday'?S.times.fridayLunchAfter:S.times.normalLunchAfter)+'"></label>'+
 '<div class="time-row" style="border-top:none;font-weight:600;font-size:12px;color:var(--mut)"><span>Ders</span><span>Başlangıç</span><span>Bitiş</span></div>'+
 list.map((pair,i)=>'<div class="time-row"><b>'+(i+1)+'. Ders</b><input type="time" data-tlist="'+tab+'" data-tidx="'+i+'" data-tpos="0" value="'+esc(pair[0]||'')+'"><input type="time" data-tlist="'+tab+'" data-tidx="'+i+'" data-tpos="1" value="'+esc(pair[1]||'')+'"></div>').join('')+
 '</div>'+

 '<div class="card"><h3>Profil Ayarları</h3><div class="g2">'+[['school','Okul Adı'],['teacher','Öğretmen'],['principal','Okul Müdürü'],['colleagues','Zümre Öğretmenleri']].map(a=>'<label>'+a[1]+'<input data-s="'+a[0]+'" value="'+esc(st[a[0]])+'"></label>').join('')+'</div></div>'+
 '';
}

function exportICS(){
 if(!S.schedule.length)return toast('Önce programınıza ders ekleyin.');
 const adys=activeDays(), lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//DersDar//TR','CALSCALE:GREGORIAN'];
 const stamp=new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
 let count=0;
 W.forEach(wk=>{
 if(wk.skip)return;
 S.schedule.forEach(s=>{
 if(!adys.includes(s.day))return;
 if(offDay(ad(wk.s,s.day)))return;
 const tm=getSlotTime(s.day,s.hour);
 if(!tm[0]||!tm[1])return;
 const d=ad(wk.s,s.day);
 const ymd=d.getFullYear()+f2(d.getMonth()+1)+f2(d.getDate());
 const dtStart=ymd+'T'+tm[0].replace(':','')+'00';
 const dtEnd=ymd+'T'+tm[1].replace(':','')+'00';
 const summary=(ttl(s)+' - '+s.cls).replace(/[,;\\]/g,' ');
 const loc=(s.room||'').replace(/[,;\\]/g,' ');
 lines.push('BEGIN:VEVENT','UID:dersdar-'+s.id+'-'+ymd+'-'+s.hour+'@dersdar','DTSTAMP:'+stamp,'DTSTART:'+dtStart,'DTEND:'+dtEnd,'SUMMARY:'+summary);
 if(loc)lines.push('LOCATION:'+loc);
 lines.push('END:VEVENT');
 count++;
 });
 });
 if(!count)return toast('Dışa aktarılacak saatli ders bulunamadı.');
 lines.push('END:VCALENDAR');
 const blob=new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='DersDar_Program.ics';a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),1500);
 toast(count+' ders takvim dosyasına aktarıldı.');
}

function bindDropZone(){
 const dz=$('#dropZone');
 if(!dz)return;
 ['dragenter','dragover'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.add('over')}));
 ['dragleave','drop'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.remove('over')}));
 dz.addEventListener('drop',e=>{
   const fl=[...(e.dataTransfer&&e.dataTransfer.files||[])];
   if(fl.length)importFiles(fl);
 });
}

function render(){
 applyTheme();
 document.querySelectorAll('nav button, .desktop-nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===ui.view));
 updateBellBadge();
 updateInstallUI();
 $('#app').innerHTML=({week:vWeek,plan:vPlan,cls:vCls,data:vData})[ui.view]();
 bindDropZone();
}

const A={
 prev(){ui.week=Math.max(0,ui.week-1);render()}, next(){ui.week=Math.min(W.length-1,ui.week+1);render()}, today(){ui.week=curWeek();ui.day=defaultDay();render()},
 setDay(t){ui.day=+t.dataset.d;render()},
 addHour(){S.maxHours = getMaxHourCount() + 1; S.times.normal.push(['','']); S.times.friday.push(['','']); save(); render(); toast(S.maxHours + '. ders saati eklendi.');},
 view(t){ui.view=t.dataset.v;if(dlg.open)dlg.close();render();window.scrollTo(0,0)},
 go(t){ui.week=+t.dataset.w;ui.view='week';render();window.scrollTo(0,0)},
 add(t){openDlg({type:'form',day:+t.dataset.day,hour:+t.dataset.hour})},
 open(t){openDlg({type:'lesson',id:t.dataset.id})},
 edit(t){const s=slot(t.dataset.id);openDlg({type:'form',id:s.id,day:s.day,hour:s.hour})},
 del(t){if(confirm('Ders silinsin mi?')){S.schedule=S.schedule.filter(x=>x.id!==t.dataset.id);save();dlg.close()}},
 st(t){const s=slot(ui.dlg.id),k=nk(s.subject,s.cls,ui.week),v=t.dataset.v;setN(k,{st:gn(k).st===v?'':v});paintDlg()},
 closeDlg(){dlg.close()},
 skipOnb(){ui.skipOnb=true;render()},
 async loadBundled(){try{const r=await fetch('./DKAB_Tum_Siniflar.json');if(!r.ok)throw 0;await importFiles([new File([await r.blob()],'DKAB_Tum_Siniflar.json')])}catch(e){toast('Dosya alınamadı. İnternet bağlantınızı kontrol edin.')}},
 undoRestore(){const p=localStorage.getItem('dersim3_prev');if(!p||!confirm('Son geri yüklemeden önceki verilere dönülsün mü?'))return;try{S=Object.assign(defaults(),fixRules(JSON.parse(p)));W=weeks();if(!W.length){S.rules=defRules();W=weeks()}localStorage.removeItem('dersim3_prev');saveNow();ui.week=Math.min(ui.week,W.length-1);render();toast('Önceki veriler geri yüklendi.')}catch(e){toast('Geri alınamadı.')}},
 att(t){openDlg({type:'att',id:t.dataset.id})}, back(t){openDlg({type:'lesson',id:t.dataset.id})},
 tog(t){const s=slot(t.dataset.id),k=akey(s,ui.week),a=(S.att[k]||[]).slice(),i=a.indexOf(t.dataset.st);i<0?a.push(t.dataset.st):a.splice(i,1);S.att[k]=a;save();paintDlg()},
 all(t){S.att[akey(slot(t.dataset.id),ui.week)]=[];save();paintDlg();toast('Yoklama kaydedildi.')},
 cdlg(t){openDlg({type:'cls',c:t.dataset.c})}, stu(t){openDlg({type:'stu',c:t.dataset.c,id:t.dataset.id})},
 addNames(t){const c=t.dataset.c,L=(S.classes[c]=S.classes[c]||[]);let n=0,d=0;
 $('#paste').value.split('\n').map(x=>x.trim()).filter(Boolean).forEach(l=>{const p=parseStu(l);if(!p)return;
  if(L.some(x=>x.name.toLowerCase()===p.name.toLowerCase()&&(x.no||'')===(p.no||''))){d++;return}L.push({id:uid(),no:p.no,name:p.name,note:''});n++});
 L.sort((a,b)=>(+a.no||1e9)-(+b.no||1e9)||a.name.localeCompare(b.name,'tr'));save();paintDlg();toast(n+' öğrenci eklendi'+(d?' ('+d+' tekrar atlandı)':'')+'.')},
 delStu(t){if(confirm('Öğrenci listeden silinsin mi?')){S.classes[t.dataset.c]=studs(t.dataset.c).filter(x=>x.id!==t.dataset.id);save();openDlg({type:'cls',c:t.dataset.c})}},
 saveLesson(){const o=ui.dlg,sub=$('#fs').value,cls=$('#fc').value.trim(),room=$('#fr').value.trim(),title=$('#ft').value.trim();if(!cls&&sub!=='__free')return toast('Sınıf adı girin.');
 if(o.id){const s=slot(o.id),only=f=>!S.schedule.some(x=>x.id!==s.id&&f(x));
 if(s.cls!==cls&&only(x=>x.cls===s.cls)){if(S.classes[s.cls]&&!S.classes[cls]){S.classes[cls]=S.classes[s.cls];delete S.classes[s.cls]}Object.keys(S.att).filter(k=>k.startsWith(s.cls+'|')).forEach(k=>{S.att[cls+k.slice(s.cls.length)]=S.att[k];delete S.att[k]})}
 if((s.cls!==cls||s.subject!==sub)&&only(x=>x.cls===s.cls&&x.subject===s.subject)){const p=s.subject+'|'+s.cls+'|',q=sub+'|'+cls+'|';Object.keys(S.notes).filter(k=>k.startsWith(p)).forEach(k=>{S.notes[q+k.slice(p.length)]=S.notes[k];delete S.notes[k]})}
 Object.assign(s,{subject:sub,cls,room,title})}
 else S.schedule.push({id:uid(),day:o.day,hour:o.hour,subject:sub,cls,room,title});save();dlg.close()},
 delsub(t){if(confirm('“'+sname(t.dataset.k)+'” planı silinsin mi?')){delete S.subjects[t.dataset.k];save();render()}},
 expsub(t){const k=t.dataset.k;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({[k]:S.subjects[k]},null,2)],{type:'application/json'}));a.download=k+'.json';a.click()},
 async backup(){S.settings.lastBackup=iso(new Date());saveNow();const f=new File([JSON.stringify(Object.assign({app:'dersim3'},S),null,2)],'DersDar_Yedek_'+iso(new Date())+'.json',{type:'application/json'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'DersDar yedek'});return}catch(e){if(e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)},
 exportIcs(){exportICS()},
 schedTab(t){ui.schedTab=t.dataset.tab;render()},
 packCat(t){ui.packCat=t.dataset.cat;render()},
 installApp(){triggerInstall()},
 dismissInstall(){S.settings.hideInstallBanner=true;save();render()},
 copyNormalToFri(){S.times.friday=S.times.normal.map(x=>[...x]);save();render();toast('Normal gün saatleri kopyalandı.');},
 testBell(){unlockAudio();playChime('start');toast(S.settings.bell?'Zil sesi test edildi (Açık).':'Zil sesi test edildi (Ayarlardan açabilirsiniz).');},
 rules(){
 try{
 const r=JSON.parse($('#rules').value), ok=/^\d{4}-\d\d-\d\d$/;
 if(!ok.test(r.start)||!ok.test(r.end)||!Array.isArray(r.skip)||!Array.isArray(r.labels))throw 0;if(!Array.isArray(r.off))r.off=[];
 const old=S.rules; S.rules=r; const w=weeks();
 if(!w.length){S.rules=old;throw 0}
 W=w; ui.week=Math.min(ui.week,W.length-1); save(); render(); toast('Takvim kuralları kaydedildi.');
 }catch(e){toast('Geçersiz biçim! Tarihler YYYY-AA-GG olmalı.');}
 },
 print(){window.print()},
 printMenu(){ui.view==='week'?openDlg({type:'print'}):window.print()},
 printDlg(){openDlg({type:'print'})},
 doPrint(){dlg.close();setTimeout(()=>{preparePrint();window.print()},200)}
};

document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(t&&A[t.dataset.a])A[t.dataset.a](t)});
document.addEventListener('input',e=>{const t=e.target;
 if(t.dataset.s){S.settings[t.dataset.s]=t.value;save();return}
 if(t.dataset.lunch){if(t.dataset.lunch==='friday')S.times.fridayLunchAfter=Number(t.value);else S.times.normalLunchAfter=Number(t.value);save();return}
 if(t.dataset.tlist){S.times[t.dataset.tlist][+t.dataset.tidx][+t.dataset.tpos]=t.value;save();return}
 if(t.dataset.st&&ui.dlg&&ui.dlg.type==='stu'){const x=studs(ui.dlg.c).find(y=>y.id===ui.dlg.id);if(x){x[t.dataset.st]=t.value;save()}return}
 if(!ui.dlg||ui.dlg.type!=='lesson')return;const s=slot(ui.dlg.id);if(!s)return;const k=nk(s.subject,s.cls,ui.week);
 if(t.dataset.a==='comp'){const c=Object.assign({},gn(k).comps);c[t.dataset.c]=t.checked;setN(k,{comps:c})}
 else if(t.dataset.f)setN(k,{[t.dataset.f]:t.type==='checkbox'?t.checked:t.value});
});
document.addEventListener('change',e=>{const t=e.target;
 if(t.dataset.ps){S.settings[t.dataset.ps]=t.type==='checkbox'?t.checked:t.value;save();return}
 if(t.dataset.th){S.settings.theme=t.value;save();applyTheme();return}
 if(t.dataset.scb){S.settings[t.dataset.scb]=t.checked;if(t.dataset.scb==='bell'&&t.checked)unlockAudio();save();render();return}
 if(t.dataset.fday!==undefined){const d=+t.dataset.fday,arr=new Set(S.times.fridayDays||[4]);t.checked?arr.add(d):arr.delete(d);S.times.fridayDays=[...arr].sort();save();return}
 if(t.dataset.a==='file'){const fl=[...t.files];t.value='';importFiles(fl)}
 else if(t.dataset.a==='subj'){ui.subj=t.value;render()}
});
window.addEventListener('hashchange',()=>{ui.view=viewFromHash();if(dlg.open)dlg.close();render()});

const normalizeWeekRow=DD.normalizeWeekRow;

async function importFiles(files){const msg=[];
 for(const f of files){try{const j=JSON.parse(await f.text());
 if(j&&j.app==='dersim3'){if(!confirm(f.name+' tam bir yedek. Mevcut tüm veriler bununla değiştirilsin mi?')){msg.push(f.name+': iptal edildi');continue}
 delete j.app;saveNow();try{localStorage.setItem('dersim3_prev',localStorage.getItem(KEY)||'')}catch(e){}S=Object.assign(defaults(),fixRules(j));W=weeks();if(!W.length){S.rules=defRules();W=weeks()}ui.week=Math.min(ui.week,W.length-1);msg.push(f.name+': yedek geri yüklendi');continue}

 /* Standart DersDar şeması { "Ders": {name, units} } ya da yıllık plan şeması { meta, haftalikPlanlar } */
 DD.parsePlanJson(j,f.name).forEach(e=>{
   const old=S.subjects[e.key]||{},n={name:e.name,units:e.units};
   const al=e.align||old.align,of=e.offset!=null?e.offset:old.offset;
   if(al&&al!=='seq')n.align=al;if(of)n.offset=Number(of)||0;
   S.subjects[e.key]=n;msg.push(f.name+': “'+e.key+'” yüklendi ('+e.units.length+' hafta satırı)');
 });
 continue;
 }catch(e){msg.push(f.name+': HATA – '+e.message)}}
 save();ui.msg=msg;render()}

/* ================= Öğretim yılı, takvim, Excel içe aktarma (v2) ================= */
const colLetter=i=>{let s='',n=i+1;while(n>0){const m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=Math.floor((n-1)/26)}return s};
const trunc=(t,n)=>{t=String(t==null?'':t).replace(/\s+/g,' ').trim();return t.length>n?t.slice(0,n-1)+'…':t};
const ymd=x=>x&&DD.validIso(x)?fd(pd(x)):'—';
function recalcWeeks(){W=weeks();ui.week=Math.min(Math.max(0,curWeek()),W.length-1)}

/* --- Excel / tablo içe aktarma --- */
function loadExcelModule(){return new Promise((ok,no)=>{if(window.DDExcel)return ok();const s=document.createElement('script');s.src='./excel.js';s.onload=ok;s.onerror=()=>no(new Error('Excel modülü yüklenemedi. İlk kullanımda internet gerekebilir; bir kez yüklendikten sonra çevrimdışı çalışır.'));document.head.appendChild(s)})}
async function openXl(files){
 try{await loadExcelModule();const f=files[0],sh=await DDExcel.readFile(f,DD);startXl(f.name,sh)}catch(e){toast(e.message||'Dosya okunamadı.')}
}
function startXl(fname,sheets){
 sheets=sheets.filter(x=>x.grid&&x.grid.length);
 if(!sheets.length)return toast('Dosyada tablo bulunamadı.');
 const base=String(fname).replace(/\.[^.]+$/,'').replace(/[_]+/g,' ').trim();
 ui.xl={fname,sheets,si:0,name:base,fillUnit:true,hr:null,map:null,align:'seq',alignTouched:false};
 xlRecalc(true);openDlg({type:'xl'});
}
function xlRecalc(reset){
 const x=ui.xl,g=x.sheets[x.si].grid;
 if(reset||x.hr==null){x.hr=DD.findHeaderRow(g);x.map=DD.guessMapping(g[x.hr]||[])}
 x.res=DD.buildUnits(g,{headerRow:x.hr,map:x.map,fillUnit:x.fillUnit});
 if(!x.alignTouched)x.align=DD.detectAlign(x.res.units);
}
function xlHTML(){
 const x=ui.xl,g=x.sheets[x.si].grid,hrow=g[x.hr]||[],r=x.res,ncol=Math.max(...g.slice(0,40).map(a=>a.length),1);
 const colOpts=f=>'<option value="">— yok —</option>'+[...Array(ncol)].map((_,i)=>'<option value="'+i+'"'+(x.map[f]===i?' selected':'')+'>'+colLetter(i)+': '+esc(trunc(hrow[i]||'(boş)',26))+'</option>').join('');
 const pv=r.units.length>8?[...r.units.slice(0,5).map((u,i)=>[i,u]),null,...r.units.slice(-2).map((u,i)=>[r.units.length-2+i,u])]:r.units.map((u,i)=>[i,u]);
 const tw=W.filter(w=>!w.skip).length,exists=!!S.subjects[x.name.trim()];
 return'<div class="bar"><div class="t" style="text-align:left"><h3 style="margin:0">📊 Excel’den plan ekle</h3><span class="mut">'+esc(x.fname)+'</span></div><button data-a="closeDlg">✕</button></div>'+
 '<p class="mut" style="margin-top:0">Sütunlar otomatik tanındı. Önizlemeye bakın, gerekirse düzeltin. Dosya cihazınızdan çıkmaz.</p>'+
 (x.sheets.length>1?'<label>Sayfa<select data-xl="sheet">'+x.sheets.map((s,i)=>'<option value="'+i+'"'+(i===x.si?' selected':'')+'>'+esc(s.name)+'</option>').join('')+'</select></label>':'')+
 '<label>Ders adı (programda görünecek)<input data-xl="name" value="'+esc(x.name)+'" placeholder="Örn: 9. Sınıf Matematik"></label>'+
 (exists?'<p class="warn" style="margin:4px 0">Bu adla bir plan var; eklerseniz yenisiyle değişir.</p>':'')+
 '<label>Başlık satırı (tablodaki satır numarası)<input type="number" min="1" max="'+g.length+'" data-xl="hr" value="'+(x.hr+1)+'"></label>'+
 '<details'+(r.units.length?'':' open')+'><summary><b>Sütun eşleştirme</b> ('+Object.keys(x.map).length+' sütun tanındı)</summary><div class="g2" style="margin-top:8px">'+DD.FIELDS.map(a=>'<label>'+a[1]+'<select data-xlmap="'+a[0]+'">'+colOpts(a[0])+'</select></label>').join('')+'</div></details>'+
 '<label class="cb"><input type="checkbox" data-xl="fillUnit"'+(x.fillUnit?' checked':'')+'><span>Ünite hücresi boşsa üstteki ünite adını kullan</span></label>'+
 '<label>Hafta eşleştirme<select data-xl="align"><option value="seq"'+(x.align==='seq'?' selected':'')+'>Sıralı: tatil olmayan her hafta bir sonraki satır</option><option value="calno"'+(x.align==='calno'?' selected':'')+'>Plandaki hafta numarasına göre (tatil haftaları da sayılır)</option></select></label>'+
 '<div class="pl"><b>'+r.units.length+' hafta satırı</b> · takvimde '+tw+' ders haftası'+(r.info.holidays?' · '+r.info.holidays+' tatil satırı atlandı':'')+
 (r.units.length&&x.align==='seq'&&r.units.length!==tw?'<br><span class="warn">Satır sayısı ile ders haftası sayısı farklı; plan sonunda boşluk ya da taşma olabilir. Programda “Müfredat” sekmesinden kaydırabilirsiniz.</span>':'')+'</div>'+
 (r.warnings.length?'<ul class="warn">'+r.warnings.map(w=>'<li>'+esc(w)+'</li>').join('')+'</ul>':'')+
 (r.units.length?'<div class="sc"><table class="tb"><thead><tr><th>Hfk.</th><th>Ünite / Konu</th><th>Kazanım</th></tr></thead><tbody>'+pv.map(p=>p?'<tr><td>'+esc(p[1].haftaNo||p[0]+1)+'</td><td><b>'+esc(trunc(p[1].unit,40))+'</b><br>'+esc(trunc(p[1].content,60))+'</td><td>'+esc(trunc(p[1].outcomes,90))+'</td></tr>':'<tr><td colspan="3" class="mut" style="text-align:center">…</td></tr>').join('')+'</tbody></table></div>':'')+
 '<div class="bar" style="margin-top:12px"><button data-a="closeDlg">İptal</button><button data-a="xlJson"'+(r.units.length?'':' disabled')+'>JSON indir</button><button class="pri" data-a="xlAdd"'+(r.units.length?'':' disabled')+'>Uygulamaya ekle</button></div>';
}

/* --- Öğretim yılı ve takvim --- */
function takvimNote(){
 const r=S.rules,v=DD.validateRules(r);
 return fd(pd(r.start))+' – '+fd(pd(r.end))+' · '+v.teaching+' ders haftası';
}
function yearCardHTML(){
 const yrs=DD.yearList(S),offer=ui.offer;
 return'<div class="card"><h3>🗓 Öğretim yılı ve takvim</h3>'+
 '<label>Öğretim yılı<select data-yr="1">'+yrs.map(k=>'<option value="'+k+'"'+(k===S.year?' selected':'')+'>'+k+(k===DD.academicYearOf(new Date())?' (şimdiki)':'')+'</option>').join('')+'</select></label>'+
 '<p class="mut" style="margin:4px 0">'+takvimNote()+'</p>'+
 (S.rules.draft?'<div class="pl"><b class="warn">Bu takvim tahminidir.</b> MEB çalışma takvimi yayımlanınca “Takvimi düzenle” ile tarihleri düzeltin ya da “Güncel takvimi denetle” düğmesini kullanın.</div>':'')+
 (offer?'<div class="pl"><b>Resmî takvim bulundu ('+esc(S.year)+').</b> Mevcut takvimden farklı.<div class="bar" style="margin:8px 0 0"><button class="pri" data-a="takvimApply">Takvimi uygula</button><button data-a="takvimLater">Şimdilik hayır</button></div></div>':'')+
 '<div class="bar"><button data-a="calOpen">Takvimi düzenle</button><button data-a="nyOpen">+ Yeni öğretim yılı</button><button data-a="takvimCheck">Güncel takvimi denetle</button></div>'+
 '<p class="mut" style="margin:4px 0 0">Notlarınız, ödevleriniz ve yoklamalarınız tarihe bağlı saklanır; yıl değiştirince hiçbiri silinmez.</p></div>';
}
async function checkTakvim(manual){
 try{
  const r=await fetch('./takvim.json',{cache:'no-store'});if(!r.ok)throw 0;
  ui.pack=await r.json();
  const c=DD.calendarFromPack(ui.pack,S.year);
  ui.offer=(c&&!DD.sameCalendar(c,S.rules)&&ui.offerDismiss!==S.year)||(c&&manual&&!DD.sameCalendar(c,S.rules))?c:null;
  if(manual)toast(ui.offer?'Resmî takvim bulundu.':(c?'Takvim güncel.':S.year+' için yayımlanmış takvim henüz yok.'));
  if(ui.view==='data'||ui.view==='week')render();
 }catch(e){if(manual)toast('Takvim denetlenemedi. İnternet bağlantınızı kontrol edin.')}
}
function openCalState(){ui.cal={r:DD.clone(S.rules),periods:DD.periodsFromRules(S.rules),json:false};ui.dlg={type:'cal'}}
function calHTML(){
 const c=ui.cal,r=c.r;r.off=r.off||[];
 const tmp=DD.rulesFromPeriods(DD.clone(r),c.periods),v=DD.validateRules(tmp);
 const di=(attr,val)=>'<input type="date" '+attr+' value="'+esc(DD.validIso(val)?val:'')+'">';
 return'<div class="bar"><div class="t" style="text-align:left"><h3 style="margin:0">🗓 Takvim · '+esc(S.year)+'</h3><span class="mut">'+v.teaching+' ders haftası</span></div><button data-a="closeDlg">✕</button></div>'+
 (S.rules.draft?'<div class="pl"><b class="warn">Tahmini takvim.</b> Resmî MEB takvimine göre tarihleri düzeltin.</div>':'')+
 '<div class="g2"><label>Dönem başı (ilk ders günü)'+di('data-cal="start"',r.start)+'</label><label>Dönem sonu (son ders günü)'+di('data-cal="end"',r.end)+'</label></div>'+
 '<div class="pl"><b>Tatil dönemleri</b> <span class="mut">(ara tatil, yarıyıl: plan bu haftalarda ilerlemez)</span>'+
 c.periods.map((p,i)=>'<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;border-top:1px solid var(--bd);padding-top:8px">'+di('data-calp="'+i+':s"',p.s)+di('data-calp="'+i+':e"',p.e)+'<input data-calp="'+i+':label" value="'+esc(p.label)+'" placeholder="Ad (Ara tatil)"><button data-a="calDelP" data-i="'+i+'" style="color:var(--bad)">Sil</button></div>').join('')+
 '<div class="bar" style="margin:10px 0 0"><button data-a="calAddP">+ Tatil dönemi ekle</button></div></div>'+
 '<div class="pl"><b>Resmî tatil günleri</b> <span class="mut">(o gün ders yok; plan ilerlemeye devam eder)</span>'+
 r.off.map((o,i)=>'<div style="display:grid;grid-template-columns:1fr 1.5fr;gap:6px;margin-top:8px">'+di('data-calo="'+i+':0"',o[0])+'<input data-calo="'+i+':1" value="'+esc(o[1])+'" placeholder="Ad"><button data-a="calDelO" data-i="'+i+'" style="color:var(--bad);grid-column:1/3">Sil</button></div>').join('')+
 '<div class="bar" style="margin:10px 0 0"><button data-a="calAddO">+ Gün ekle</button><button data-a="calSuggest">✨ Önerilen resmî tatilleri ekle</button></div>'+
 '<p class="mut" style="margin:6px 0 0">Öneri; sabit milli günler ve Hicri takvimden hesaplanan bayramlardır. Diyanet ilanıyla bir gün fark olabilir, kontrol edin.</p></div>'+
 (v.errors.length?'<ul class="warn">'+v.errors.map(e=>'<li>'+esc(e)+'</li>').join('')+'</ul>':'')+
 (v.warnings.length?'<ul class="warn">'+v.warnings.map(e=>'<li>'+esc(e)+'</li>').join('')+'</ul>':'')+
 '<details><summary class="mut">Gelişmiş (JSON)</summary><textarea id="rules" rows="8" style="width:100%;font-family:monospace;background:var(--bg);border:1px solid var(--bd);border-radius:8px;color:var(--tx)">'+esc(JSON.stringify(tmp,null,1))+'</textarea><div class="bar" style="margin-top:8px"><button data-a="calFromJson">JSON’u forma uygula</button></div></details>'+
 '<div class="bar" style="margin-top:12px"><button data-a="closeDlg">İptal</button><button class="pri" data-a="calSave"'+(v.errors.length?' disabled':'')+'>Kaydet</button></div>';
}
function newYearHTML(){
 const n=ui.ny,k=n.key,y=DD.parseYearKey(k),pack=ui.pack&&DD.calendarFromPack(ui.pack,k);
 return'<div class="bar"><div class="t" style="text-align:left"><h3 style="margin:0">+ Yeni öğretim yılı</h3><span class="mut">Şimdiki: '+esc(S.year)+'</span></div><button data-a="closeDlg">✕</button></div>'+
 '<label>Yeni yıl (örn. 2027-2028)<input data-ny="key" value="'+esc(k)+'"></label>'+
 '<label class="cb"><input type="checkbox" data-ny="keepSchedule"'+(n.keepSchedule?' checked':'')+'><span>Ders programımı ve planlarımı kopyala</span></label>'+
 '<label class="cb"><input type="checkbox" data-ny="keepClasses"'+(n.keepClasses?' checked':'')+'><span>Sınıf (öğrenci) listelerini kopyala</span></label>'+
 '<label class="cb"><input type="checkbox" data-ny="keepPlans"'+(n.keepPlans?' checked':'')+'><span>Yüklü yıllık planları (kazanımlar) koru</span></label>'+
 '<div class="pl">'+(pack?'Bu yıl için <b>resmî takvim</b> bulundu ve kullanılacak.':(y!=null?'Resmî takvim henüz yoksa <b>tahmini takvim</b> hazırlanır; ardından tarihleri düzeltebilirsiniz.':'<span class="warn">Yıl biçimi 2027-2028 gibi olmalı.</span>'))+
 '<br><span class="mut">Eski yıl silinmez; “Öğretim yılı” listesinden istediğiniz zaman açabilirsiniz. Notlar ve yoklamalar tarihe bağlıdır, korunur.</span></div>'+
 '<div class="bar" style="margin-top:12px"><button data-a="closeDlg">İptal</button><button class="pri" data-a="nyGo"'+(y==null?' disabled':'')+'>Yılı başlat</button></div>';
}
function yearBannerHTML(){
 let h='';const now=new Date();
 const bn=(txt,btns)=>'<div class="install-banner"><div class="ib-txt">'+txt+'</div><div class="ib-btns">'+btns+'</div></div>';
 if(ui.offer)h+=bn('<b>📅 Resmî '+esc(S.year)+' takvimi yayımlandı</b><small>Mevcut takviminizden farklı. Uygulayalım mı?</small>','<button data-a="view" data-v="data">İncele</button>');
 const ended=now>ad(pd(S.rules.end),14),nk=DD.nextYearKey(S.year);
 if(ended&&!S.years[nk]&&!ui.noYearBanner)h+=bn('<b>🎓 '+esc(S.year)+' öğretim yılı sona erdi</b><small>Yeni yıl için programınızı ve takvimi hazırlayalım.</small>','<button data-a="nyOpen">Yeni yıl</button><button class="ghost" data-a="noYearBanner" title="Gizle">✕</button>');
 else if(S.year!==DD.academicYearOf(now)&&!ended&&pd(S.rules.start)>now===false&&!ui.noYearBanner&&DD.yearList(S).includes(DD.academicYearOf(now)))h+=bn('<b>📁 '+esc(S.year)+' yılını görüntülüyorsunuz</b><small>Şimdiki öğretim yılı: '+DD.academicYearOf(now)+'</small>','<button data-a="gotoCurYear">Şimdiki yıla dön</button>');
 const haveData=Object.keys(S.notes).length>=3||S.schedule.length>0&&Object.keys(S.att).length>0,lb=S.settings.lastBackup;
 if(haveData&&!ui.noBackupBanner&&(!lb||(now-pd(lb))/864e5>30))h+=bn('<b>💾 Yedek alın</b><small>'+(lb?'Son yedek '+fd(pd(lb))+'.':'Henüz yedek almadınız.')+' Tarayıcı verisi silinirse geri getirilemez.</small>','<button data-a="backup">Yedek al</button><button class="ghost" data-a="noBackupBanner" title="Gizle">✕</button>');
 return h;
}
function planMatchHTML(){
 const sub=S.subjects[ui.subj],st=DD.planStats(sub,W),off=st.offset;
 const msg=st.diff===0?'Satır sayısı ders haftası sayısıyla aynı.':st.diff>0?'Planda takvimden <b>'+st.diff+' satır fazla</b>; son satırlar takvime sığmıyor.':'Takvimde planın bittiği yerden sonra <b>'+(-st.diff)+' boş hafta</b> var.';
 return'<details class="card"'+(st.diff!==0||off?' open':'')+'><summary><b>⚙ Plan–takvim eşleştirmesi</b> · '+st.rows+' satır / '+st.weeks+' ders haftası</summary>'+
 '<p style="margin:8px 0">'+msg+'</p>'+
 '<label>Hafta eşleştirme<select data-pal="1"><option value="seq"'+(st.align==='seq'?' selected':'')+'>Sıralı (tatil olmayan her hafta bir satır)</option><option value="calno"'+(st.align==='calno'?' selected':'')+'>Plandaki hafta numarasına göre</option></select></label>'+
 '<div class="bar" style="margin-top:8px"><button data-a="plShift" data-d="-1">⏪ Planı 1 hafta geri al</button><span class="mut">Kaydırma: '+(off>0?'+':'')+off+'</span><button data-a="plShift" data-d="1">1 hafta ileri sar ⏩</button></div>'+
 '<p class="mut" style="margin:6px 0 0">Okulda plan takvimden farklı ilerlediyse kaydırarak hizalayın. Geçmiş haftaların notları değişmez.</p></details>';
}
function excelCardHTML(){
 return'<div class="card"><h3>📊 Kendi Excel planımdan ders ekle</h3>'+
 '<p class="mut" style="margin-top:0">Yıllık planınızı (Excel <b>.xlsx</b> ya da CSV) seçin. Hafta, ünite, konu, kazanım gibi sütunlar otomatik tanınır; önizleyip onaylarsınız. Her branş için hazır JSON beklemeniz gerekmez. Dosya cihazınızdan çıkmaz.</p>'+
 '<input type="file" accept=".xlsx,.csv,.tsv,.txt,.xls" data-a="xlfile">'+
 '<details style="margin-top:8px"><summary>Excel’den tabloyu kopyalayıp yapıştırmak istiyorum</summary><textarea id="xlpaste" rows="5" style="width:100%" placeholder="Başlık satırıyla birlikte tabloyu buraya yapıştırın"></textarea><div class="bar" style="margin-top:6px"><button data-a="xlPaste">Tabloyu aç</button></div></details>'+
 '<p class="mut" style="margin-bottom:0">Örnek biçim için <a href="./DersDar_Plan_Sablonu.xlsx" download>şablonu indirin</a>. Eski .xls dosyasını Excel’de .xlsx olarak kaydedin.</p></div>';
}
function planPacksHTML(){
 const L=ui.planPacks;if(!L||!L.length)return'';
 return'<div class="card"><h3>📚 Hazır planlar</h3><p class="mut" style="margin-top:0">Uygulama sahibinin yayımladığı yıllık planlar. Tek dokunuşla eklenir.</p><div class="pack-grid">'+
 L.map(p=>'<div class="pack-item"><div><b>'+esc(p.title)+'</b><small>'+esc(p.meta||'')+'</small></div><button class="pri" data-a="packLoad" data-f="'+esc(p.file)+'">Ekle</button></div>').join('')+'</div></div>';
}
function loadPlanPacks(){
 if(ui.planPacks!==undefined)return;ui.planPacks=null;
 fetch('./planlar/index.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{ui.planPacks=(j&&Array.isArray(j.planlar))?j.planlar.filter(p=>p&&p.file&&p.title):[];if(ui.view==='data')render()}).catch(()=>{ui.planPacks=[]});
}

Object.assign(A,{
 xlPaste(){const g=DD.parseDelimited($('#xlpaste').value);if(g.length<2)return toast('Başlık satırıyla birlikte tabloyu yapıştırın.');startXl('Yapıştırılan tablo',[{name:'Tablo',grid:g}])},
 xlAdd(){const x=ui.xl,key=x.name.trim();if(!key)return toast('Ders adı girin.');if(!x.res.units.length)return;
  if(S.subjects[key]&&!confirm('“'+key+'” planı yenisiyle değiştirilsin mi?'))return;
  const n={name:key,units:x.res.units.map(DD.normalizeWeekRow)};if(x.align==='calno')n.align='calno';
  S.subjects[key]=n;ui.subj=key;save();ui.msg=['Excel’den “'+key+'” eklendi ('+n.units.length+' hafta satırı).'];dlg.close();
  const tw=W.filter(w=>!w.skip).length;toast(key+' eklendi'+(n.units.length!==tw?' · satır sayısı ('+n.units.length+') ders haftasından ('+tw+') farklı, Müfredat sekmesinden kontrol edin.':'.'))},
 xlJson(){const x=ui.xl,key=x.name.trim()||'plan';const j=DD.toDersDarJson(key,key,x.res.units.map(DD.normalizeWeekRow),x.align);
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(j,null,2)],{type:'application/json'}));a.download=key.replace(/[^\wçğıöşüÇĞİÖŞÜ.-]+/g,'_')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)},
 async packLoad(t){try{const f=t.dataset.f;const r=await fetch('./planlar/'+encodeURIComponent(f).replace(/%2F/g,'/'));if(!r.ok)throw 0;await importFiles([new File([await r.blob()],f.split('/').pop())])}catch(e){toast('Plan alınamadı. İnternet bağlantınızı kontrol edin.')}},
 calOpen(){openCalState();paintDlg();if(!dlg.open)dlg.showModal()},
 calAddP(){const r=ui.cal.r,last=ui.cal.periods.length?ui.cal.periods[ui.cal.periods.length-1].e:r.start;const s=iso(ad(DD.monday(pd(DD.validIso(last)?last:r.start)),7*4));ui.cal.periods.push({s,e:iso(ad(pd(s),4)),label:'Ara tatil'});paintDlg()},
 calDelP(t){ui.cal.periods.splice(+t.dataset.i,1);paintDlg()},
 calAddO(){ui.cal.r.off.push([ui.cal.r.start,'']);paintDlg()},
 calDelO(t){ui.cal.r.off.splice(+t.dataset.i,1);paintDlg()},
 calSuggest(){const r=ui.cal.r;if(!DD.validIso(r.start)||!DD.validIso(r.end))return toast('Önce dönem başı ve sonunu girin.');let n=0;
  DD.suggestOff(r.start,r.end).forEach(o=>{if(!r.off.some(x=>x[0]===o[0])){r.off.push(o);n++}});r.off.sort((a,b)=>a[0]<b[0]?-1:1);paintDlg();toast(n?n+' resmî tatil günü eklendi. Tarihleri kontrol edin.':'Eklenecek yeni gün yok.')},
 calFromJson(){try{const j=JSON.parse($('#rules').value);if(!DD.validIso(j.start)||!DD.validIso(j.end)||!Array.isArray(j.skip))throw 0;
  ui.cal.r=Object.assign({off:[]},j);ui.cal.periods=DD.periodsFromRules(ui.cal.r);paintDlg()}catch(e){toast('Geçersiz JSON. Tarihler YYYY-AA-GG olmalı.')}},
 calSave(){const c=ui.cal,r=DD.rulesFromPeriods(DD.clone(c.r),c.periods);r.off=(r.off||[]).filter(o=>DD.validIso(o[0])).sort((a,b)=>a[0]<b[0]?-1:1);
  const v=DD.validateRules(r);if(v.errors.length)return toast(v.errors[0]);
  if(v.warnings.length&&!confirm('Uyarılar var:\n\n• '+v.warnings.join('\n• ')+'\n\nYine de kaydedilsin mi?'))return;
  delete r.draft;S.rules=r;recalcWeeks();save();toast('Takvim kaydedildi ('+v.teaching+' ders haftası). Plan satırları yeni tatillere göre yeniden dağıtıldı.');dlg.close()},
 nyOpen(){const k=DD.nextYearKey(S.year);ui.ny={key:S.years[k]?DD.nextYearKey(k):k,keepSchedule:true,keepClasses:false,keepPlans:true};ui.dlg={type:'newyear'};paintDlg();if(!dlg.open)dlg.showModal();if(!ui.pack)checkTakvim(false)},
 nyGo(){const n=ui.ny,y=DD.parseYearKey(n.key);if(y==null)return toast('Yıl biçimi 2027-2028 gibi olmalı.');
  if(S.year===n.key||S.years[n.key])return toast(n.key+' zaten var. “Öğretim yılı” listesinden açabilirsiniz.');
  const rules=(ui.pack&&DD.calendarFromPack(ui.pack,n.key))||DD.draftCalendar(y);
  try{saveNow();DD.startYear(S,n.key,rules,{keepSchedule:n.keepSchedule,keepClasses:n.keepClasses,keepPlans:n.keepPlans||n.keepSchedule})}catch(e){return toast(e.message)}
  recalcWeeks();save();ui.offer=null;ui.noYearBanner=false;openCalState();paintDlg();toast(n.key+' başlatıldı. Takvim tarihlerini kontrol edin.')},
 takvimCheck(){checkTakvim(true)},
 takvimApply(){const c=ui.offer;if(!c)return;const old=S.rules.off||[];c.off=[...c.off];old.forEach(o=>{if(!c.off.some(x=>x[0]===o[0]))c.off.push(o)});c.off.sort((a,b)=>a[0]<b[0]?-1:1);
  S.rules=c;recalcWeeks();save();ui.offer=null;render();toast('Resmî takvim uygulandı.')},
 takvimLater(){ui.offerDismiss=S.year;ui.offer=null;render()},
 noYearBanner(){ui.noYearBanner=true;render()},noBackupBanner(){ui.noBackupBanner=true;render()},
 gotoCurYear(){const k=DD.academicYearOf(new Date());try{DD.switchYear(S,k);recalcWeeks();save();render()}catch(e){toast(e.message)}},
 plShift(t){const s=S.subjects[ui.subj];if(!s)return;s.offset=(Number(s.offset)||0)+(+t.dataset.d);save();render()}
});
document.addEventListener('change',e=>{const t=e.target;
 if(t.dataset.a==='xlfile'){const fl=[...t.files];t.value='';if(fl.length)openXl(fl);return}
 if(t.dataset.yr){try{DD.switchYear(S,t.value);recalcWeeks();ui.offer=null;save();render();toast(S.year+' öğretim yılı açıldı.');checkTakvim(false)}catch(er){toast(er.message)}return}
 if(t.dataset.pal){const s=S.subjects[ui.subj];if(s){if(t.value==='seq')delete s.align;else s.align=t.value;save();render()}return}
 if(ui.dlg&&ui.dlg.type==='xl'&&ui.xl){const x=ui.xl;
  if(t.dataset.xl){const k=t.dataset.xl;
   if(k==='sheet'){x.si=+t.value;x.alignTouched=false;xlRecalc(true)}
   else if(k==='hr'){x.hr=Math.max(0,Math.min(x.sheets[x.si].grid.length-1,(+t.value||1)-1));x.map=DD.guessMapping(x.sheets[x.si].grid[x.hr]||[]);xlRecalc(false)}
   else if(k==='name')x.name=t.value;
   else if(k==='fillUnit'){x.fillUnit=t.checked;xlRecalc(false)}
   else if(k==='align'){x.align=t.value;x.alignTouched=true}
   paintDlg();return}
  if(t.dataset.xlmap){const f=t.dataset.xlmap;if(t.value==='')delete x.map[f];else{x.map[f]=+t.value;Object.keys(x.map).forEach(g=>{if(g!==f&&x.map[g]===x.map[f])delete x.map[g]})}xlRecalc(false);paintDlg();return}
 }
 if(ui.dlg&&ui.dlg.type==='cal'&&ui.cal){const c=ui.cal;
  if(t.dataset.cal){c.r[t.dataset.cal]=t.value;paintDlg();return}
  if(t.dataset.calp){const[i,f]=t.dataset.calp.split(':');c.periods[+i][f]=t.value;paintDlg();return}
  if(t.dataset.calo){const[i,f]=t.dataset.calo.split(':');c.r.off[+i][+f]=t.value;paintDlg();return}
 }
 if(ui.dlg&&ui.dlg.type==='newyear'&&ui.ny&&t.dataset.ny){const n=ui.ny,k=t.dataset.ny;n[k]=t.type==='checkbox'?t.checked:t.value.trim();if(k==='keepSchedule'&&t.checked)n.keepPlans=true;paintDlg();return}
});

if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
setTimeout(()=>checkTakvim(false),2500);
render();
document.addEventListener('keydown',e=>{const t=e.target;if((e.key==='Enter'||e.key===' ')&&t.matches&&t.matches('.lc[role=button]')){e.preventDefault();t.click()}});
setInterval(()=>{if(ui.view==='week'&&!dlg.open&&!(document.activeElement&&document.activeElement.matches('input,textarea,select')))render()},60000);
if(S.schedule.length&&(!S.settings.lastBackup||Date.now()-pd(S.settings.lastBackup)>14*864e5))setTimeout(()=>toast('Son yedeğiniz 14 günden eski. Ayarlar bölümünden yedek alın.'),1500);
if('serviceWorker' in navigator){const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)toast('Yeni sürüm hazır. Sayfayı yenileyin.')});addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
