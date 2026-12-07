/* DersDar testleri — çalıştırma:  node tests/run.js   (Node 18+). İlk önce:  python3 tests/make_fixtures.py */
const assert=require('assert'),fs=require('fs'),path=require('path');
const DD=require('../core.js'),XL=require('../excel.js');
let pass=0,fail=0;const queue=[];
const test=(n,f)=>queue.push([n,f]);
const fx=n=>path.join(__dirname,n);
const file=n=>({name:n,arrayBuffer:async()=>{const b=fs.readFileSync(fx(n));return b.buffer.slice(b.byteOffset,b.byteOffset+b.length)}});

/* ---- Takvim ---- */
test('2026-2027 takvimi 37 ders haftası verir, tatil haftaları sayılmaz',()=>{
 const W=DD.weeks(DD.BUILTIN['2026-2027']);
 assert.strictEqual(W.filter(w=>!w.skip).length,37);
 const sk=W.filter(w=>w.skip).map(w=>DD.iso(w.s));
 assert.deepStrictEqual(sk,['2026-11-16','2027-01-25','2027-02-01','2027-03-08']);
 assert.strictEqual(W[0].n,1);assert.strictEqual(DD.iso(W[0].s),'2026-09-14');
 assert.ok(W.filter(w=>w.skip).every(w=>w.n===0));
});
test('başlangıç Pazartesi değilse haftalar Pazartesi’ye çekilir',()=>{
 const W=DD.weeks({start:'2026-09-16',end:'2026-10-05',skip:[],labels:[]});
 assert.strictEqual(DD.iso(W[0].s),'2026-09-14');
});
test('Perşembe-Cuma tek başına tatil haftayı atlatmaz; 3+ gün atlatır',()=>{
 const base={start:'2026-09-14',end:'2026-10-02',labels:[]};
 assert.strictEqual(DD.weeks({...base,skip:[['2026-09-24','2026-09-25']]}).filter(w=>w.skip).length,0);
 assert.strictEqual(DD.weeks({...base,skip:[['2026-09-23','2026-09-25']]}).filter(w=>w.skip).length,1);
});
test('doğrulama: geçersiz ve dönem dışı aralıklar yakalanır',()=>{
 assert.ok(DD.validateRules({start:'2026-09-14',end:'2026-09-01',skip:[]}).errors.length);
 assert.ok(DD.validateRules({start:'2026-13-45',end:'2026-09-01',skip:[]}).errors.length);
 const v=DD.validateRules({start:'2026-09-14',end:'2027-06-25',skip:[['2028-01-01','2028-01-05']],off:[]});
 assert.ok(v.warnings.some(w=>/dışında/.test(w)));
 assert.strictEqual(DD.validateRules(DD.BUILTIN['2026-2027']).errors.length,0);
});
test('Hicri bayram önerisi 2027 Ramazan ve Kurban bayramını verir',()=>{
 const o=DD.suggestOff('2026-09-14','2027-06-25');const d=o.map(x=>x[0]);
 ['2027-01-01','2027-03-09','2027-03-10','2027-03-11','2027-04-23','2027-05-17','2027-05-18','2027-05-19','2026-10-29'].forEach(x=>assert.ok(d.includes(x),x));
 assert.ok(o.every(x=>{const g=DD.pd(x[0]).getDay();return g>0&&g<6}),'hafta sonu yok');
});
test('taslak takvim geçerli ve işaretli',()=>{
 for(const y of [2027,2028,2029,2030,2035]){const r=DD.draftCalendar(y);assert.ok(r.draft);assert.strictEqual(DD.validateRules(r).errors.length,0,y);
  const t=DD.weeks(r).filter(w=>!w.skip).length;assert.ok(t>=33&&t<=39,y+' → '+t);assert.strictEqual(DD.pd(r.start).getDay(),1)}
});
test('varsayılan takvim: kayıtlı yıl resmî, olmayan yıl taslak',()=>{
 assert.ok(!DD.defaultRules(new Date(2026,11,6)).draft);
 assert.ok(DD.defaultRules(new Date(2027,8,20)).draft);
 assert.strictEqual(DD.academicYearOf(new Date(2027,0,10)),'2026-2027');assert.strictEqual(DD.academicYearOf(new Date(2027,8,1)),'2027-2028');
});
test('dönem aralığı ↔ kural dönüşümü kayıpsız',()=>{
 const r=DD.clone(DD.BUILTIN['2026-2027']);const p=DD.periodsFromRules(r);assert.strictEqual(p.length,3);
 p.push({s:'2027-04-05',e:'2027-04-09',label:'Deneme'});DD.rulesFromPeriods(r,p);
 assert.strictEqual(r.skip.length,4);assert.strictEqual(r.labels.find(l=>l[0]==='2027-04-05')[2],'Deneme');
});

/* ---- Geçiş (migration) ve yıllar ---- */
const oldData=()=>({settings:{},times:{normal:[],friday:[]},maxHours:11,classes:{'9/A':[{id:'s1',no:'1',name:'Ali',note:''}]},att:{'9/A|2026-09-14|1':['s1']},
 subjects:{'M':{name:'Matematik',units:[{unit:'U',content:'K',keywords:'',outcomes:'x'}]}},schedule:[{id:'a',day:0,hour:1,subject:'M',cls:'9/A',room:'',title:''}],
 notes:{'M|9/A|2026-09-14':{where:'burada'}},rules:{start:'2026-09-14',end:'2027-06-25',skip:[['2027-01-25','2027-02-05'],['2027-03-08','2027-03-12']],labels:[]}});
test('eski veri (rulesV yok) kayıpsız v4’e taşınır',()=>{
 const d=DD.migrate(oldData());
 assert.strictEqual(d.rulesV,4);assert.strictEqual(d.year,'2026-2027');assert.deepStrictEqual(d.years,{});
 assert.ok(d.rules.skip.some(x=>x[0]==='2026-11-16'),'Kasım ara tatili eklendi');
 assert.ok(d.rules.off.some(x=>x[0]==='2027-01-01')&&d.rules.off.some(x=>x[0]==='2027-05-17'),'eksik resmî tatiller tamamlandı');
 assert.strictEqual(d.notes['M|9/A|2026-09-14'].where,'burada');assert.strictEqual(d.schedule.length,1);assert.strictEqual(d.classes['9/A'].length,1);
 assert.deepStrictEqual(DD.migrate(DD.clone(d)),d,'ikinci kez çalıştırmak değiştirmez');
});
test('2026 dışı eski veride sabit Kasım yaması uygulanmaz',()=>{
 const o=oldData();o.rules={start:'2027-09-13',end:'2028-06-23',skip:[],labels:[]};const d=DD.migrate(o);
 assert.strictEqual(d.rules.skip.length,0);assert.strictEqual(d.year,'2027-2028');
});
test('yeni yıl başlat: eski yıl arşivlenir, seçilenler taşınır, geri dönülebilir',()=>{
 const S=DD.migrate(oldData());
 DD.startYear(S,'2027-2028',DD.draftCalendar(2027),{keepSchedule:true,keepPlans:true,keepClasses:false});
 assert.strictEqual(S.year,'2027-2028');assert.strictEqual(S.schedule.length,1);assert.strictEqual(Object.keys(S.classes).length,0);assert.ok(S.years['2026-2027']);
 assert.strictEqual(S.years['2026-2027'].classes['9/A'].length,1,'eski sınıf listesi arşivde');
 assert.strictEqual(S.notes['M|9/A|2026-09-14'].where,'burada','notlar tarih anahtarlı, silinmez');
 S.schedule[0].cls='10/B';
 DD.switchYear(S,'2026-2027');
 assert.strictEqual(S.schedule[0].cls,'9/A','eski yılın programı değişmeden geri geldi');assert.strictEqual(S.classes['9/A'].length,1);assert.strictEqual(S.rules.start,'2026-09-14');
 assert.deepStrictEqual(DD.yearList(S),['2026-2027','2027-2028']);
 assert.throws(()=>DD.startYear(S,'2027-2028',DD.draftCalendar(2027),{}),/zaten/);
 assert.throws(()=>DD.startYear(S,'2028',DD.draftCalendar(2027),{}),/biçimi/);
});
test('sameCalendar: kullanıcının ek tatili farktan sayılmaz, eksik resmî gün sayılır',()=>{
 const a=DD.BUILTIN['2026-2027'],b=DD.clone(a);b.off.push(['2026-12-31','Okul']);assert.ok(DD.sameCalendar(a,b));
 const c=DD.clone(a);c.off.pop();assert.ok(!DD.sameCalendar(a,c));const d=DD.clone(a);d.end='2027-06-18';assert.ok(!DD.sameCalendar(a,d));
});
test('takvim paketi: geçersiz içerik reddedilir',()=>{
 assert.strictEqual(DD.calendarFromPack({takvimler:{'2027-2028':{start:'x',end:'y'}}},'2027-2028'),null);
 assert.ok(DD.calendarFromPack({takvimler:{'2026-2027':DD.BUILTIN['2026-2027']}},'2026-2027'));
 assert.strictEqual(DD.calendarFromPack({},'2026-2027'),null);
});

/* ---- Plan eşleştirme ---- */
test('sıralı eşleştirme tatil haftalarını atlar; kaydırma çalışır',()=>{
 const W=DD.weeks(DD.BUILTIN['2026-2027']),sub={units:Array.from({length:37},(_,i)=>({unit:'U'+(i+1)}))};
 const iNov=W.findIndex(w=>w.label==='Ara tatil');
 assert.strictEqual(DD.planRow(sub,W,iNov),null);
 assert.strictEqual(DD.planRow(sub,W,iNov-1).unit,'U'+(iNov));assert.strictEqual(DD.planRow(sub,W,iNov+1).unit,'U'+(iNov+1));
 sub.offset=-1;assert.strictEqual(DD.planRow(sub,W,1).unit,'U1');assert.strictEqual(DD.planRow(sub,W,0),null);
});
test('takvim-no eşleştirmesi plandaki hafta numarasını kullanır',()=>{
 const W=DD.weeks({start:'2026-09-14',end:'2026-12-18',skip:[['2026-11-16','2026-11-20']],labels:[]});
 const units=[1,2,3,4,5,6,7,8,9,11,12].map(n=>({haftaNo:String(n),unit:'H'+n}));
 const sub={units,align:'calno'};
 assert.strictEqual(DD.planRow(sub,W,7).unit,'H8');assert.strictEqual(DD.planRow(sub,W,8).unit,'H9');assert.strictEqual(DD.planRow(sub,W,9),null,'tatil haftası');assert.strictEqual(DD.planRow(sub,W,10).unit,'H11');
 assert.strictEqual(DD.detectAlign(units),'calno');
 assert.strictEqual(DD.detectAlign([1,2,3,4].map(n=>({haftaNo:String(n)}))),'seq');
 assert.strictEqual(DD.detectAlign([{haftaNo:''},{haftaNo:''},{haftaNo:''}]),'seq');
});
test('plan istatistiği satır/hafta farkını verir',()=>{
 const W=DD.weeks(DD.BUILTIN['2026-2027']);
 assert.deepStrictEqual(DD.planStats({units:new Array(40).fill({})},W),{rows:40,weeks:37,diff:3,align:'seq',offset:0});
});

/* ---- JSON şemaları ---- */
test('iki JSON şeması da okunur',()=>{
 const a=DD.parsePlanJson({'9 DKAB':{name:'9. Sınıf DKAB',units:[{unit:'U',content:'K',outcomes:'o',haftaNo:3}]}},'x.json');
 assert.strictEqual(a[0].units[0].haftaNo,'3');assert.strictEqual(a[0].name,'9. Sınıf DKAB');
 const b=DD.parsePlanJson({meta:{ders:'DKAB',sinif:9,mufredatModeli:'TYMM'},haftalikPlanlar:[{haftaNo:1,uniteTema:'T',konu:'K',ogrenmeCiktilari:[{kod:'D.1',metin:'Metin',surecBilesenleri:['a) x']}]},{tur:'tatil'},{haftaNo:2,tur:'ders',kazanimlar:['Kz']}]},'f.json');
 assert.strictEqual(b[0].units.length,2);assert.strictEqual(b[0].name,'9. Sınıf DKAB (TYMM)');assert.match(b[0].units[0].outcomes,/D\.1\. Metin\na\) x/);
 assert.throws(()=>DD.parsePlanJson({a:1},'x'),/Geçerli müfredat/);assert.throws(()=>DD.parsePlanJson({haftalikPlanlar:[{tur:'tatil'}]},'x'),/geçerli hafta/);
});

/* ---- Tablo → plan ---- */
test('başlık eşleştirme Türkçe büyük harfli başlıkları tanır',()=>{
 const m=DD.guessMapping(['AY','HAFTA','DERS SAATİ','ÜNİTE/TEMA','KONU (İÇERİK ÇERÇEVESİ)','ÖĞRENME ÇIKTILARI','SÜREÇ BİLEŞENLERİ','ÖLÇME VE DEĞERLENDİRME']);
 assert.deepStrictEqual(m,{haftaNo:1,unit:3,content:4,outcomes:5,comps:6,assessment:7});
 const k=DD.guessMapping(['Kazanım Açıklaması','Kazanımlar','Belirli Gün ve Haftalar','Anahtar Kavramlar','Yöntem ve Teknikler']);
 assert.deepStrictEqual(k,{explanation:0,outcomes:1,days:2,keywords:3,methods:4});
 assert.strictEqual(DD.guessMapping(['Öğrenme Çıktıları ve Süreç Bileşenleri']).outcomes,0);
});
test('hafta metni ayrıştırma',()=>{
 const p=DD.parseWeek;
 assert.deepStrictEqual(p('3. Hafta'),{a:3,b:3});assert.deepStrictEqual(p('7-8. Hafta'),{a:7,b:8});assert.deepStrictEqual(p('1. Hafta (14-18 Eylül)'),{a:1,b:1});
 assert.deepStrictEqual(p('5'),{a:5,b:5});assert.deepStrictEqual(p('5.0'),{a:5,b:5});assert.strictEqual(p('14-18 Eylül'),null);assert.strictEqual(p('ARA TATİL'),null);assert.strictEqual(p(''),null)
});
test('MEB tarzı Excel: birleşik hücreler, çok satırlı hafta, tatil satırı, aralık',async()=>{
 const sh=await XL.readFile(file('plan_meb_tarzi.xlsx'),DD);assert.strictEqual(sh.length,1);
 const hr=DD.findHeaderRow(sh[0].grid);assert.strictEqual(hr,2);
 const r=DD.buildUnits(sh[0].grid,{});
 const u=r.units;
 assert.deepStrictEqual(u.map(x=>x.haftaNo),['1','2','3','4','5','6','7','8'],'7-8. hafta iki satıra açıldı, tatil atlandı');
 assert.strictEqual(r.info.holidays,1);
 assert.strictEqual(u[0].unit,'MANTIK');assert.strictEqual(u[1].unit,'MANTIK','birleşik hücre aşağı yayıldı');assert.strictEqual(u[2].unit,'KÜMELER');
 assert.match(u[1].outcomes,/M\.9\.1\.2\./);assert.match(u[1].outcomes,/M\.9\.1\.3\./,'aynı hafta ikinci satır birleşti');
 assert.match(u[0].outcomes,/Süreç Bileşenleri:\na\) Önerme örnekleri verir\.\nb\) Doğruluk/,'süreç bileşenleri kutucuk biçimine geldi');
 assert.strictEqual(u[6].content,'Tam sayılar');assert.strictEqual(u[7].content,'Tam sayılar');
 assert.strictEqual(u[0].assessment,'Gözlem');
 assert.deepStrictEqual(r.warnings,[]);
 assert.strictEqual(DD.detectAlign(u),'seq','tatil satırı atlanmışsa da numaralar kesintisiz');
});
test('basit Excel: tatil haftası numara atlar → takvim-no önerilir',async()=>{
 const sh=await XL.readFile(file('plan_basit_takvimno.xlsx'),DD);const r=DD.buildUnits(sh[0].grid,{});
 assert.strictEqual(r.units.length,10);assert.strictEqual(r.units[8].haftaNo,'10');assert.strictEqual(DD.detectAlign(r.units),'calno');
 assert.strictEqual(r.units[0].keywords,'k1');
});
test('tarih hücreleri, sayısal hafta, özel karakterler, gizli sayfa',async()=>{
 const sh=await XL.readFile(file('plan_tarihli.xlsx'),DD);assert.strictEqual(sh.length,1,'gizli sayfa okunmaz');
 assert.strictEqual(sh[0].grid[1][1],'14.09.2026');assert.strictEqual(sh[0].grid[2][1],'21.09.2026');
 const r=DD.buildUnits(sh[0].grid,{});assert.strictEqual(r.units.length,4);assert.strictEqual(r.units[1].content,'Konu 2 & özel <karakter>');assert.strictEqual(r.units[0].methods,'Anlatım, Soru-Cevap');
});
test('başlıksız dosya uyarı üretir, çökmez',async()=>{
 const sh=await XL.readFile(file('plan_basliksiz.xlsx'),DD);const r=DD.buildUnits(sh[0].grid,{});assert.strictEqual(r.units.length,0);assert.ok(r.warnings.length);
});
test('CSV (noktalı virgül, tırnak, UTF-8 BOM)',async()=>{
 const sh=await XL.readFile(file('plan_csv_noktalivirgul.csv'),DD);
 assert.deepStrictEqual(sh[0].grid[1],['1','Ü1','Konu; 1','Kz "bir"']);
 assert.strictEqual(DD.buildUnits(sh[0].grid,{}).units.length,2);
});
test('yapıştırılan Excel tablosu (sekmeli)',()=>{
 const g=DD.parseDelimited('Hafta\tÜnite\tKonu\tKazanım\n1\tA\tK1\t"Kz1\nikinci satır"\n2\tA\tK2\tKz2');
 assert.strictEqual(g.length,3);assert.strictEqual(g[1][3],'Kz1\nikinci satır');
 const r=DD.buildUnits(g,{});assert.strictEqual(r.units.length,2);assert.strictEqual(r.units[0].outcomes,'Kz1\nikinci satır');
});
test('eski .xls ve bozuk dosya anlaşılır hata verir',async()=>{
 await assert.rejects(()=>XL.readFile(file('eski.xls'),DD),/\.xlsx/);
 await assert.rejects(()=>XL.parseXlsx(new Uint8Array([80,75,3,4,1,2,3])),/Geçerli bir \.xlsx/);
});
test('Excel çıktısı JSON’a çevrilip geri okunur (gidiş-dönüş)',async()=>{
 const sh=await XL.readFile(file('plan_meb_tarzi.xlsx'),DD);const r=DD.buildUnits(sh[0].grid,{});
 const j=JSON.parse(JSON.stringify(DD.toDersDarJson('9 Matematik','9. Sınıf Matematik',r.units,'seq')));
 const back=DD.parsePlanJson(j,'x.json');assert.strictEqual(back[0].units.length,r.units.length);assert.strictEqual(back[0].units[0].outcomes,r.units[0].outcomes);
});

(async()=>{
 for(const[n,f]of queue){try{await f();pass++;console.log('  ✓',n)}catch(e){fail++;console.log('  ✗',n,'\n     ',e.message.split('\n').slice(0,4).join('\n      '))}}
 console.log('\n'+pass+' geçti, '+fail+' kaldı');process.exit(fail?1:0);
})();
