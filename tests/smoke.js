/* Arayüz duman testi: app.js'i sahte bir tarayıcı ortamında çalıştırır, ekranları çizer, temel akışları dener.
   Çalıştırma:  node tests/smoke.js */
const vm=require('vm'),fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.join(__dirname,'..'),rd=f=>fs.readFileSync(path.join(root,f),'utf-8');
const DDX=require('../core.js'),XL=require('../excel.js');

function makeEnv(stored){
 const listeners={},els={},store={};if(stored)store.dersim3=JSON.stringify(stored);
 const el=sel=>els[sel]||(els[sel]={innerHTML:'',textContent:'',style:{setProperty(){},removeProperty(){}},dataset:{},classList:{add(){},remove(){},toggle(){}},value:'',open:false,scrollTop:0,
  addEventListener(t,f){(listeners['el:'+sel+t]=listeners['el:'+sel+t]||[]).push(f)},
  showModal(){this.open=true},close(){this.open=false;(listeners['el:'+sel+'close']||[]).forEach(f=>f())},appendChild(){},setAttribute(){},removeAttribute(){},content:''});
 const doc={querySelector:el,querySelectorAll:()=>[],createElement:()=>({style:{},click(){},setAttribute(){}}),body:el('body'),head:el('head'),documentElement:el('html'),
  addEventListener(t,f){(listeners[t]=listeners[t]||[]).push(f)},hidden:false};
 const log=[];
 const fetchStub=async u=>{
  if(/takvim\.json/.test(u))return{ok:true,json:async()=>JSON.parse(rd('takvim.json'))};
  return{ok:false,json:async()=>null,blob:async()=>null};
 };
 const sb={document:doc,localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}},
  navigator:{userAgent:'node',storage:{persist:async()=>true}},location:{protocol:'https:',hash:'',href:'https://x/'},
  matchMedia:()=>({matches:false,addEventListener(){}}),setInterval:()=>0,setTimeout:(f)=>0,clearTimeout(){},addEventListener(t,f){(listeners['w:'+t]=listeners['w:'+t]||[]).push(f)},
  fetch:fetchStub,Blob:class{constructor(p){this.p=p}},File:class{constructor(p,n){this.p=p;this.name=n}},URL:{createObjectURL:()=>'blob:x',revokeObjectURL(){}},
  confirm:()=>true,alert(){},console:{log:(...a)=>log.push(a.join(' ')),error:(...a)=>log.push('ERR '+a.join(' '))},DD:DDX,DDExcel:XL,
  AudioContext:function(){},Intl,Date,JSON,Math,Object,Array,String,Number,Set,Map,Promise,RegExp,Error,parseInt,parseFloat,isNaN,encodeURIComponent,decodeURIComponent};
 sb.scrollTo=()=>{};sb.window=sb;sb.self=sb;vm.createContext(sb);
 return{ctx:sb,store,els,listeners,log,run:c=>vm.runInContext(c,sb)};
}
const boot=stored=>{const e=makeEnv(stored);e.run(rd('app.js'));return e};
const html=e=>e.els['#app'].innerHTML;
const view=(e,v)=>{e.run("A.view({dataset:{v:'"+v+"'}})");return html(e)};
const fire=(e,type,target)=>(e.listeners[type]||[]).forEach(f=>f({target}));
const click=(e,a,ds)=>fire(e,'click',{closest:()=>({dataset:Object.assign({a},ds||{})}),dataset:Object.assign({a},ds||{})});
const change=(e,ds,extra)=>fire(e,'change',Object.assign({dataset:ds,value:'',checked:false,type:'text',files:[]},extra||{}));

const oldData=()=>({settings:{school:'Test Okulu',teacher:'Öğr. X'},times:{normal:[['08:30','09:10']],friday:[['08:25','09:05']]},maxHours:11,
 classes:{'9/A':[{id:'s1',no:'1',name:'Ali Veli',note:''}]},att:{},
 subjects:{'DKAB':{name:'9. Sınıf DKAB',units:Array.from({length:36},(_,i)=>({unit:'Ünite '+(i+1),content:'Konu '+(i+1),keywords:'',outcomes:'K.'+(i+1)+' kazanım\nSüreç Bileşenleri:\na) bir\nb) iki'}))}},
 schedule:[{id:'l1',day:0,hour:1,subject:'DKAB',cls:'9/A',room:'101',title:''}],notes:{'DKAB|9/A|2026-09-14':{where:'Sayfa 5',hw:'Ödev 1'}},
 rules:{start:'2026-09-14',end:'2027-06-25',skip:[['2026-11-16','2026-11-20'],['2027-01-25','2027-02-05'],['2027-03-08','2027-03-12']],labels:[['2026-11-16','2026-11-20','Ara tatil'],['2027-01-25','2027-02-05','Yarıyıl tatili'],['2027-03-08','2027-03-12','Ara tatil']],off:[['2026-10-29','Cumhuriyet Bayramı']]},rulesV:3});

let pass=0,fail=0;const T=async(n,f)=>{try{await f();pass++;console.log('  ✓',n)}catch(e){fail++;console.log('  ✗',n,'\n     ',(e.stack||e.message).split('\n').slice(0,4).join('\n      '))}};
const file=n=>({name:n,arrayBuffer:async()=>{const b=fs.readFileSync(path.join(__dirname,n));return b.buffer.slice(b.byteOffset,b.byteOffset+b.length)}});

(async()=>{
 await T('boş kurulum: dört ekran da hatasız çizilir, yeni sürüm şeması kurulur',()=>{
  const e=boot();
  for(const v of ['week','plan','cls','data'])assert.ok(view(e,v).length>20,v);
  assert.strictEqual(e.run('S.rulesV'),4);assert.strictEqual(e.run('S.year'),'2026-2027');
  assert.ok(html(e)===view(e,'data'));assert.match(view(e,'data'),/Öğretim yılı ve takvim/);assert.match(view(e,'data'),/Kendi Excel planımdan/);
 });
 await T('eski (v3) kullanıcı verisi kayıpsız açılır; program, not ve plan satırı aynı yerde',()=>{
  const e=boot(oldData());
  assert.strictEqual(e.run('S.year'),'2026-2027');assert.strictEqual(e.run('S.schedule.length'),1);assert.strictEqual(e.run("S.notes['DKAB|9/A|2026-09-14'].where"),'Sayfa 5');
  e.run("ui.week=0;ui.day=0");const w=view(e,'week');assert.match(w,/Ünite 1|DKAB|9\. Sınıf/);
  e.run("ui.week=0;ui.day=0;ui.dlg={type:'lesson',id:'l1'};");e.run("paintDlg()");const d=e.els['#dlg'].innerHTML;assert.match(d,/Ünite 1/);assert.match(d,/Sayfa 5/);assert.match(d,/Ödev 1/);
  /* Kasım tatil haftası sonrası: 9. haftaya kadar hafta sayacı 9 sonra Ünite 10 */
  const i=e.run("W.findIndex(w=>w.label==='Ara tatil')");assert.strictEqual(e.run("row('DKAB',"+(i+1)+").unit"),'Ünite '+(i+1));assert.strictEqual(e.run("row('DKAB',"+(i-1)+").unit"),'Ünite '+i);assert.strictEqual(e.run("row('DKAB',"+i+")"),null);
  assert.strictEqual(e.run("offDay(new Date(2027,0,1))"),'Yılbaşı Tatili');
  e.run('saveNow()');const s=JSON.parse(e.store.dersim3);assert.strictEqual(s.rulesV,4);assert.strictEqual(s.year,'2026-2027');
 });
 await T('plan sekmesi: eşleştirme paneli, kaydırma ve takvim-no seçimi',()=>{
  const e=boot(oldData());let p=view(e,'plan');assert.match(p,/Plan–takvim eşleştirmesi/);assert.match(p,/36 satır \/ 37 ders haftası/);assert.match(p,/1 boş hafta/);
  click(e,'plShift',{d:'1'});assert.strictEqual(e.run("S.subjects.DKAB.offset"),1);assert.strictEqual(e.run("row('DKAB',0).unit"),'Ünite 2');
  click(e,'plShift',{d:'-1'});assert.strictEqual(e.run("S.subjects.DKAB.offset"),0);
  e.run("ui.view='plan'");change(e,{pal:'1'},{value:'calno'});assert.strictEqual(e.run("S.subjects.DKAB.align"),'calno');change(e,{pal:'1'},{value:'seq'});assert.strictEqual(e.run("S.subjects.DKAB.align"),undefined);
 });
 await T('Excel akışı: yükle → önizle → sütun düzelt → ekle → programda görünür',async()=>{
  const e=boot();const sh=await XL.readFile(file('plan_meb_tarzi.xlsx'),DDX);
  e.run('window.__sh=null');e.ctx.__sh=sh;e.run("startXl('9_Matematik_plan.xlsx',__sh)");
  assert.strictEqual(e.run("ui.dlg.type"),'xl');const d=e.els['#dlg'].innerHTML;
  assert.match(d,/9 Matematik plan/);assert.match(d,/8 hafta satırı/);assert.match(d,/1 tatil satırı atlandı/);assert.match(d,/MANTIK/);
  change(e,{xlmap:'content'},{value:''});assert.match(e.els['#dlg'].innerHTML,/Konu \/ İçerik<select data-xlmap="content"><option value="">— yok —<\/option><option value="0">/);
  change(e,{xlmap:'content'},{value:'4'});
  change(e,{xl:'name'},{value:'9. Sınıf Matematik'});
  click(e,'xlAdd');
  assert.strictEqual(e.run("Object.keys(S.subjects).join()"),'9. Sınıf Matematik');assert.strictEqual(e.run("S.subjects['9. Sınıf Matematik'].units.length"),8);
  e.run("S.schedule.push({id:'m1',day:0,hour:1,subject:'9. Sınıf Matematik',cls:'9/B',room:'',title:''});ui.week=0;ui.day=0;ui.dlg={type:'lesson',id:'m1'};paintDlg()");
  const l=e.els['#dlg'].innerHTML;assert.match(l,/MANTIK/);assert.match(l,/Önermeler/);assert.match(l,/data-c="a"/,'süreç bileşeni kutucuğu çıktı');
  assert.match(view(e,'plan'),/8 satır \/ 37 ders haftası/);
 });
 await T('yapıştırılan tablo ve JSON indirme akışı',()=>{
  const e=boot();e.els['#xlpaste']={value:'Hafta\tÜnite\tKonu\tKazanım\n1\tA\tK1\tKz1\n2\tA\tK2\tKz2'};
  click(e,'xlPaste');assert.strictEqual(e.run('ui.xl.res.units.length'),2);click(e,'xlJson');
  click(e,'xlAdd');assert.ok(e.run("Object.keys(S.subjects).length")===1);
 });
 await T('Excel akışı: hatalı/boş dosyada ekle düğmesi pasif, çökme yok',async()=>{
  const e=boot();const sh=await XL.readFile(file('plan_basliksiz.xlsx'),DDX);e.ctx.__sh=sh;e.run("startXl('x.xlsx',__sh)");
  assert.match(e.els['#dlg'].innerHTML,/data-a="xlAdd" disabled/);click(e,'xlAdd');assert.strictEqual(e.run("Object.keys(S.subjects).length"),0);
 });
 await T('yeni öğretim yılı: arşivle, taslak takvim, geri dön',()=>{
  const e=boot(oldData());click(e,'nyOpen');assert.strictEqual(e.run("ui.ny.key"),'2027-2028');assert.match(e.els['#dlg'].innerHTML,/2027-2028/);
  click(e,'nyGo');assert.strictEqual(e.run('S.year'),'2027-2028');assert.strictEqual(e.run('S.rules.draft'),true);assert.strictEqual(e.run('S.schedule.length'),1);assert.strictEqual(e.run('Object.keys(S.classes).length'),0);
  assert.strictEqual(e.run("ui.dlg.type"),'cal','takvim düzenleyici açıldı');assert.match(e.els['#dlg'].innerHTML,/Tahmini takvim/);
  assert.strictEqual(e.run("S.notes['DKAB|9/A|2026-09-14'].where"),'Sayfa 5');
  e.run("dlg.close()");
  assert.match(view(e,'data'),/Bu takvim tahminidir/);
  change(e,{yr:'1'},{value:'2026-2027'});assert.strictEqual(e.run('S.year'),'2026-2027');assert.strictEqual(e.run("S.classes['9/A'].length"),1);assert.ok(e.run("S.rules.draft")!==true);
  assert.strictEqual(e.run("DD.yearList(S).join()"),'2026-2027,2027-2028');
  assert.match(view(e,'data'),/value="2027-2028"/);
 });
 await T('takvim düzenleyici: dönem ekle, resmî tatil öner, doğrula, kaydet',()=>{
  const e=boot(oldData());click(e,'calOpen');
  click(e,'calAddP');assert.strictEqual(e.run('ui.cal.periods.length'),4);
  change(e,{calp:'3:s'},{value:'2027-04-05'});change(e,{calp:'3:e'},{value:'2027-04-09'});change(e,{calp:'3:label'},{value:'Deneme haftası'});
  click(e,'calSuggest');assert.ok(e.run("ui.cal.r.off.some(o=>o[0]==='2027-05-17')"));
  change(e,{cal:'end'},{value:'2026-08-01'});assert.match(e.els['#dlg'].innerHTML,/data-a="calSave" disabled/);click(e,'calSave');assert.strictEqual(e.run("S.rules.end"),'2027-06-25','hatalıyken kaydedilmez');
  change(e,{cal:'end'},{value:'2027-06-25'});click(e,'calSave');
  assert.strictEqual(e.run("S.rules.skip.length"),4);assert.strictEqual(e.run("W.filter(w=>!w.skip).length"),36);assert.ok(e.run("S.rules.labels.some(l=>l[2]==='Deneme haftası')"));
 });
 await T('takvim paketi: bulunan resmî takvim önerilir, uygulanır, kullanıcı tatili korunur',async()=>{
  const o=oldData();o.rules.off.push(['2026-12-31','Okul tatili']);o.rules.skip=[['2026-11-16','2026-11-20']];o.rules.labels=[['2026-11-16','2026-11-20','Ara tatil']];
  const e=boot(o);await e.run("checkTakvim(false)");assert.ok(e.run('!!ui.offer'),'teklif var');assert.match(view(e,'data'),/Resmî takvim bulundu/);
  click(e,'takvimApply');assert.strictEqual(e.run("S.rules.skip.length"),3);assert.ok(e.run("S.rules.off.some(o=>o[1]==='Okul tatili')"),'kullanıcı tatili korundu');assert.ok(e.run("!ui.offer"));
  await e.run("checkTakvim(true)");assert.ok(e.run('!ui.offer'));
 });
 await T('JSON içe aktarma iki şemada çalışır, yeniden yüklemede kaydırma korunur',async()=>{
  const e=boot();
  await e.run("importFiles([{name:'a.json',text:async()=>JSON.stringify({'X':{name:'X Plan',units:[{unit:'U',content:'K',outcomes:'o'}]}})}])");
  assert.strictEqual(e.run("S.subjects.X.units.length"),1);e.run("S.subjects.X.offset=2;S.subjects.X.align='calno'");
  await e.run("importFiles([{name:'a.json',text:async()=>JSON.stringify({'X':{name:'X Plan',units:[{unit:'U',content:'K',outcomes:'o'},{unit:'U2',content:'K2',outcomes:'o'}]}})}])");
  assert.strictEqual(e.run("S.subjects.X.offset"),2);assert.strictEqual(e.run("S.subjects.X.align"),'calno');
  await e.run("importFiles([{name:'b.json',text:async()=>JSON.stringify({meta:{ders:'Y',sinif:5},haftalikPlanlar:[{haftaNo:1,uniteTema:'T',konu:'K',kazanimlar:['k']}]})}])");
  assert.ok(e.run("!!S.subjects['5. Sınıf Y']"));
  await e.run("importFiles([{name:'c.json',text:async()=>'{\"x\":1}'}])");assert.match(e.run("ui.msg.join('|')"),/HATA/);
 });
 await T('yedek geri yükleme eski şemalı yedeği de açar; yıl arşivi yedeğe girer',async()=>{
  const e=boot(oldData());click(e,'nyOpen');click(e,'nyGo');e.run("dlg.close()");
  const b=e.run("JSON.stringify(Object.assign({app:'dersim3'},S))");const e2=boot();
  await e2.run("importFiles([{name:'y.json',text:async()=>"+JSON.stringify(b)+"}])");assert.strictEqual(e2.run('S.year'),'2027-2028');assert.ok(e2.run("!!S.years['2026-2027']"));
  const old=Object.assign({app:'dersim3'},oldData());const e3=boot();await e3.run("importFiles([{name:'o.json',text:async()=>"+JSON.stringify(JSON.stringify(old))+"}])");assert.strictEqual(e3.run('S.year'),'2026-2027');assert.strictEqual(e3.run('S.rulesV'),4);
 });
 await T('uyarı afişleri: yedek hatırlatma ve yıl sonu',()=>{
  const o=oldData();o.notes={a:{},b:{},c:{}};const e=boot(o);assert.match(view(e,'week'),/Yedek alın/);click(e,'noBackupBanner');assert.ok(!/Yedek alın/.test(html(e)));
  const o2=oldData();const nd=new Date();o2.rules.end=DDX.iso(DDX.ad(nd,-30));o2.rules.start=DDX.iso(DDX.monday(DDX.ad(nd,-200)));o2.rules.skip=[];o2.rules.labels=[];const e2=boot(o2);assert.match(view(e2,'week'),/öğretim yılı sona erdi/);
 });
 await T('yazdırma başlığı ve .ics dışa aktarma yıl geçişinden etkilenmez',()=>{
  const e=boot(oldData());assert.match(e.run("printHead('x')"),/2026-2027/);e.run("exportICS()");
 });
 const bad=e=>e.log.filter(l=>/^ERR/.test(l));
 console.log('\n'+pass+' geçti, '+fail+' kaldı');process.exit(fail?1:0);
})();
