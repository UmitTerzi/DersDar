/* DersDar Excel okuyucu: .xlsx dosyasını (ZIP+XML) tarayıcıda, hiçbir kütüphane ve ağ bağlantısı olmadan okur.
   Dosya cihazdan çıkmaz. Gerekli: DecompressionStream (Chrome 80+, Safari 16.4+, Firefox 113+). */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.DDExcel=factory()})(typeof self!=='undefined'?self:this,function(){
'use strict';
const dec=new TextDecoder('utf-8');
const u16=(b,o)=>b[o]|(b[o+1]<<8), u32=(b,o)=>(b[o]|(b[o+1]<<8)|(b[o+2]<<16)|(b[o+3]<<24))>>>0;

async function inflateRaw(u8){
 if(typeof DecompressionStream==='undefined')throw new Error('Bu tarayıcı Excel dosyası açmayı desteklemiyor. Excel’de “Farklı kaydet → CSV UTF-8” yapıp yükleyin ya da tabloyu kopyalayıp yapıştırın.');
 const s=new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
 return new Uint8Array(await new Response(s).arrayBuffer());
}
function unzip(buf){
 const b=buf instanceof Uint8Array?buf:new Uint8Array(buf);
 let e=-1;for(let i=b.length-22;i>=Math.max(0,b.length-66000);i--){if(b[i]===0x50&&b[i+1]===0x4b&&b[i+2]===5&&b[i+3]===6){e=i;break}}
 if(e<0)throw new Error('Geçerli bir .xlsx dosyası değil.');
 const n=u16(b,e+10);let p=u32(b,e+16);const files={};
 for(let i=0;i<n;i++){
  if(u32(b,p)!==0x02014b50)break;
  const method=u16(b,p+10),csize=u32(b,p+20),nl=u16(b,p+28),el=u16(b,p+30),cl=u16(b,p+32),lo=u32(b,p+42);
  const name=dec.decode(b.subarray(p+46,p+46+nl));
  files[name]={method,csize,lo};p+=46+nl+el+cl;
 }
 const get=async name=>{
  const f=files[name];if(!f)return null;
  const o=f.lo,ln=u16(b,o+26),le=u16(b,o+28),st=o+30+ln+le,data=b.subarray(st,st+f.csize);
  if(f.method===0)return dec.decode(data);
  if(f.method===8)return dec.decode(await inflateRaw(data));
  throw new Error('Desteklenmeyen sıkıştırma türü.');
 };
 return{names:Object.keys(files),get};
}
const ent=s=>s.replace(/&#x([0-9a-f]+);/gi,(_,h)=>String.fromCodePoint(parseInt(h,16))).replace(/&#(\d+);/g,(_,d)=>String.fromCodePoint(+d))
 .replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&').replace(/_x([0-9A-Fa-f]{4})_/g,(_,h)=>h==='000D'?'':String.fromCharCode(parseInt(h,16)));
const attrs=s=>{const o={};s.replace(/([\w:.-]+)\s*=\s*"([^"]*)"/g,(_,k,v)=>(o[k]=ent(v)));return o};
function colIdx(ref){const m=/^([A-Z]+)/.exec(ref);let n=0;for(const c of m[1])n=n*26+c.charCodeAt(0)-64;return n-1}
function refParts(ref){const m=/^([A-Z]+)(\d+)$/.exec(ref);return m?{c:colIdx(m[1]),r:+m[2]-1}:null}
function textOf(x){
 x=x.replace(/<rPh\b[\s\S]*?<\/rPh>/g,'');let t='';
 x.replace(/<t\b[^>]*>([\s\S]*?)<\/t>/g,(_,v)=>{t+=v});return ent(t);
}
const DATE_BUILTIN=new Set([14,15,16,17,18,19,20,21,22,27,28,29,30,31,32,33,34,35,36,45,46,47,50,51,52,53,54,55,56,57,58]);
function dateStyles(xml){
 const custom={};
 (xml.match(/<numFmt\b[^>]*>/g)||[]).forEach(t=>{const a=attrs(t);custom[a.numFmtId]=a.formatCode||''});
 const cx=/<cellXfs\b[^>]*>([\s\S]*?)<\/cellXfs>/.exec(xml);const out=[];
 if(cx)(cx[1].match(/<xf\b[^>]*?(?:\/>|>)/g)||[]).forEach(t=>{
  const id=attrs(t).numFmtId,n=+id;let d=DATE_BUILTIN.has(n);
  if(!d&&custom[id]!=null){const c=custom[id].replace(/"[^"]*"|\[[^\]]*\]|\\./g,'');d=/[dmyhs]/i.test(c)&&!/General/i.test(c)}
  out.push(d);
 });
 return out;
}
function serialToDate(v){const d=new Date(Date.UTC(1899,11,30)+Math.round(+v*864e5));return String(d.getUTCDate()).padStart(2,'0')+'.'+String(d.getUTCMonth()+1).padStart(2,'0')+'.'+d.getUTCFullYear()}
function numStr(v){const n=+v;if(!isFinite(n))return String(v);if(Number.isInteger(n))return String(n);return String(parseFloat(n.toPrecision(12)))}

async function parseXlsx(buf){
 const z=await unzip(buf);
 if(!z.names.includes('xl/workbook.xml'))throw new Error('Bu dosya Excel (.xlsx) çalışma kitabı gibi görünmüyor.');
 const wb=await z.get('xl/workbook.xml'),rels=(await z.get('xl/_rels/workbook.xml.rels'))||'';
 const rel={};(rels.match(/<Relationship\b[^>]*>/g)||[]).forEach(t=>{const a=attrs(t);rel[a.Id]=a.Target});
 const sst=[];const sx=await z.get('xl/sharedStrings.xml');
 if(sx)(sx.match(/<si\b[\s\S]*?<\/si>|<si\s*\/>/g)||[]).forEach(si=>sst.push(textOf(si)));
 const stx=await z.get('xl/styles.xml'),dsty=stx?dateStyles(stx):[];
 const sheets=[];
 for(const t of (wb.match(/<sheet\b[^>]*>/g)||[])){
  const a=attrs(t),tg=rel[a['r:id']];if(!tg)continue;
  if(/state/.test(t)&&a.state&&a.state!=='visible')continue;
  const path=tg.startsWith('/')?tg.slice(1):'xl/'+tg.replace(/^\.\//,'');
  const xml=await z.get(path);if(xml==null)continue;
  const cells={};let maxR=0,maxC=0;
  const re=/<c\b([^>]*?)\/>|<c\b([^>]*)>([\s\S]*?)<\/c>/g;let m;
  while((m=re.exec(xml))){
   if(m[1]!=null)continue;
   const at=attrs(m[2]),p=refParts(at.r||'');if(!p)continue;
   const body=m[3],type=at.t||'n';let val='';
   if(type==='s'){const v=/<v>([\s\S]*?)<\/v>/.exec(body);val=v?(sst[+v[1]]||''):''}
   else if(type==='inlineStr')val=textOf(body);
   else if(type==='str'){const v=/<v>([\s\S]*?)<\/v>/.exec(body);val=v?ent(v[1]):''}
   else if(type==='b'){const v=/<v>([\s\S]*?)<\/v>/.exec(body);val=v&&v[1]==='1'?'DOĞRU':'YANLIŞ'}
   else if(type==='e')val='';
   else{const v=/<v>([\s\S]*?)<\/v>/.exec(body);if(v){val=dsty[+at.s]?serialToDate(v[1]):numStr(v[1])}}
   if(val!==''){cells[p.r+','+p.c]=val;if(p.r>maxR)maxR=p.r;if(p.c>maxC)maxC=p.c}
  }
  /* Birleştirilmiş hücreler: sol üstteki değer tüm aralığa yayılır (ünite adı birkaç satırı kaplar). */
  let merged=0;
  (xml.match(/<mergeCell\b[^>]*>/g)||[]).forEach(t=>{
   const r=attrs(t).ref||'',[a1,b1]=r.split(':');const A=refParts(a1),B=refParts(b1||a1);if(!A||!B)return;
   const v=cells[A.r+','+A.c];if(v==null)return;merged++;
   for(let rr=A.r;rr<=B.r;rr++)for(let cc=A.c;cc<=B.c;cc++){if(rr===A.r&&cc===A.c)continue;cells[rr+','+cc]=v;if(rr>maxR)maxR=rr;if(cc>maxC)maxC=cc}
  });
  const grid=[];for(let r=0;r<=maxR;r++){const row=[];for(let c=0;c<=maxC;c++){const v=cells[r+','+c];row.push(v==null?'':v)}grid.push(row)}
  sheets.push({name:a.name,grid,merged});
 }
 if(!sheets.length)throw new Error('Dosyada okunabilir sayfa bulunamadı.');
 return sheets;
}

/* Dosya türüne göre tablo(lar) döndürür: [{name,grid}] */
async function readFile(file,core){
 const name=String(file.name||''),buf=new Uint8Array(await file.arrayBuffer());
 if(buf[0]===0xD0&&buf[1]===0xCF&&buf[2]===0x11&&buf[3]===0xE0)throw new Error('Bu eski Excel biçimi (.xls). Excel’de “Farklı kaydet → Excel Çalışma Kitabı (.xlsx)” yapıp tekrar yükleyin.');
 if(buf[0]===0x50&&buf[1]===0x4B){
  if(/\.ods$/i.test(name))throw new Error('.ods dosyası desteklenmiyor; .xlsx olarak kaydedip yükleyin.');
  return parseXlsx(buf);
 }
 const text=dec.decode(buf);
 return[{name:name.replace(/\.[^.]+$/,'')||'Tablo',grid:core.parseDelimited(text),merged:0}];
}
return{parseXlsx,readFile,unzip};
});
