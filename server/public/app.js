document.head.insertAdjacentHTML('beforeend','<style>'+"dialog.wide{width:min(720px,94vw)}.tcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}.tcard{all:unset;box-sizing:border-box;cursor:pointer;border:1.5px solid var(--line);border-radius:18px;padding:14px 16px;display:grid;gap:6px;background:var(--paper)}.tcard:hover,.tcard.sel{border-color:var(--accent);background:var(--soft)}.tcard b{font-size:17px}.tcard small{color:var(--muted)}.st{display:inline-block;border-radius:999px;padding:2px 10px;font-size:12.5px;font-weight:600;background:var(--mist)}.st.Approved{background:#e3efe3;color:#2f6b3c}.st.Testing{background:var(--soft);color:var(--accent)}.st.Dropped{background:var(--mist);color:var(--muted)}.stars{color:#c98a1a;letter-spacing:1px}.chips{display:flex;gap:6px;flex-wrap:wrap}.chips button{border:1.5px solid var(--line);background:var(--paper);border-radius:999px;padding:6px 14px;min-height:38px;cursor:pointer;font-weight:500}.chips button[aria-pressed=true]{background:var(--berry);color:#fff;border-color:var(--berry)}.pre{white-space:pre-wrap;background:var(--mist);border-radius:14px;padding:12px 14px;font-size:15px;line-height:1.5;margin:0}.fb{border-top:1px solid var(--line);padding:10px 0}.fb:first-child{border-top:0}.packbox{background:var(--mist);border-radius:16px;padding:12px 14px;margin-top:14px}.packbox h4{margin:0 0 6px;font-family:Mali;color:var(--accent);font-size:16px}.seg{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}.seg label{display:flex;gap:6px;align-items:center;border:1.5px solid var(--line);border-radius:999px;padding:6px 12px;cursor:pointer;min-height:40px}.seg label:has(input:checked){border-color:var(--accent);background:var(--soft);font-weight:600}.seg input{accent-color:var(--berry)}a.tel{color:var(--accent);font-weight:600;text-decoration:none;white-space:nowrap}.tiers{margin-top:10px;padding-top:8px;border-top:1px dashed color-mix(in srgb,currentColor 25%,transparent);font-size:13px}.tiers>b{display:block;font-size:12.5px;opacity:.8;font-weight:600;margin-bottom:2px}.tiers div{display:flex;justify-content:space-between;gap:8px;padding:2px 0;font-variant-numeric:tabular-nums}.tiers em{font-style:normal;opacity:.75;font-size:12px}.mopts{display:grid;gap:8px}.mopt{display:flex;gap:10px;align-items:flex-start;border:1.5px solid var(--line);border-radius:14px;padding:10px 12px;cursor:pointer}.mopt:has(input:checked){border-color:var(--accent);background:var(--soft)}.mopt input{width:20px;height:20px;accent-color:var(--berry);margin-top:2px}.mopt b{display:block}.mopt small{color:var(--muted)}.mlist{max-height:180px;overflow:auto;border:1.5px solid var(--line);border-radius:12px;padding:6px 10px}.mlist label{display:flex;gap:8px;align-items:center;padding:4px 0;font-size:15px}.mlist input{accent-color:var(--berry);width:18px;height:18px}.tags.t4,.tags{grid-template-columns:repeat(4,minmax(0,1fr))}@media(max-width:1100px){.tags{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:700px){.tags{grid-template-columns:minmax(0,1fr)}}table.csplit tr.sub td{font-size:13.5px;color:var(--muted);padding-top:2px;padding-bottom:2px}table.csplit tr.grp td{font-weight:600}table.csplit td.r{white-space:nowrap}@media(max-width:700px){table.csplit{font-size:13.5px}table.csplit td{padding:7px 5px}table.csplit td.r{white-space:normal}}.olgrid{display:grid;grid-template-columns:minmax(0,1fr) 460px;gap:18px;align-items:start}.olside{position:sticky;top:12px}.olsheet{width:437px;height:618px;overflow:hidden;position:relative;border-radius:8px;box-shadow:0 2px 14px rgba(70,19,24,.16);margin-bottom:14px;background:#fff}.olsheet>.olpage{transform:scale(.55);transform-origin:0 0}@media(max-width:1150px){.olgrid{grid-template-columns:minmax(0,1fr)}.olside{position:static}}@media(max-width:520px){.olsheet{width:318px;height:450px}.olsheet>.olpage{transform:scale(.4)}}.nbadge{display:inline-block;min-width:18px;padding:0 6px;border-radius:999px;background:#c0392b;color:#fff;font-size:11.5px;font-weight:700;line-height:18px;text-align:center;vertical-align:1px}#licbar{position:sticky;top:0;z-index:60;display:flex;gap:12px;align-items:flex-start;padding:10px 18px;background:#fff4e0;border-bottom:2px solid #e3a33b;color:#4a2c00;font-size:14.5px;animation:lbin .45s ease}#licbar[hidden]{display:none}#licbar ul{margin:2px 0 0;padding-left:18px}#licbar li.exp{color:#a3121f}#licbar a:not(.btn){color:inherit;font-weight:600}.lbi{flex:none;width:26px;height:26px;border-radius:50%;background:#e3a33b;color:#fff;font-weight:800;display:grid;place-items:center}.lba{display:flex;gap:6px;align-items:center}@media(max-width:600px){#licbar{flex-wrap:wrap;position:static;padding:10px 14px}#licbar>div:nth-child(2){flex:1 1 calc(100% - 40px)}.lba{width:100%;justify-content:flex-end}}@keyframes lbin{from{transform:translateY(-100%);opacity:0}}@media(prefers-reduced-motion:reduce){#licbar{animation:none}}.lst{display:inline-block;border-radius:999px;padding:2px 10px;font-size:12.5px;font-weight:600;white-space:nowrap}.lst.ok{background:#e3efe3;color:#2f6b3c}.lst.due{background:#fff1d6;color:#8a5a00}.lst.exp{background:#fde2e4;color:#a3121f}.lst.none{background:var(--mist);color:var(--muted)}.ldrop{border:2px dashed var(--line);border-radius:18px;padding:14px;display:flex;gap:12px;flex-wrap:wrap;align-items:center}.lfile{display:flex;gap:10px;align-items:center;flex:1 1 320px;min-width:0}.lext{flex:none;width:44px;height:52px;border-radius:8px;background:var(--berry);color:#fff;font-weight:700;font-size:12px;display:grid;place-items:center}"+'</style>');
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0]?.cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})

{
const MODE='api';
const A=window.WIMG||{},svg=(k,c)=>{const x=A[k];if(!x)return '';const v=(x.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/)||[]);return 'data:image/svg+xml,'+encodeURIComponent(x.replace('CLR',c).replace('<svg ',v[1]?`<svg width="${v[1]*4}" height="${v[2]*4}" `:'<svg '))};
const IMG={cookie:svg('cookie','#79121a'),cup:svg('cup','#79121a'),roll:svg('roll','#79121a'),brownie:svg('brownie','#79121a'),croissant:svg('croissant','#79121a'),cone:svg('cone','#79121a'),sundae:svg('sundae','#79121a'),arm:svg('arm','#79121a'),logoW:svg('logo','#ffffff')};
const $=s=>document.querySelector(s);
$('#hdrLogo').src=IMG.logoW;
$('#nav').innerHTML=[['recipes','Recipes'],['book','Recipe book'],['ingredients','Ingredients'],['packaging','Packaging'],['stock','Stock & indent'],['vendors','Vendors'],['offers','Offer letters'],['licences','Licences'],['settings','Cost settings'],['team','Team']].map(([v,l])=>`<a href="#${v}" data-v="${v}"${v==='team'?' id="teamLink" hidden':v==='offers'?' id="offersLink"'+(MODE==='api'?' hidden':''):''}>${l}</a>`).join('');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>{const n=parseFloat(String(v).replace(/,/g,''));return isFinite(n)?n:0};
const inr=(n,d=2)=>'₹'+(isFinite(n)?n:0).toLocaleString('en-IN',{minimumFractionDigits:d,maximumFractionDigits:d});
const pc=n=>isFinite(n)?n.toFixed(1)+'%':'–';
const day=s=>{try{return new Date(s).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}catch(e){return ''}};
const U={g:['m',1],kg:['m',1000],ml:['v',1],l:['v',1000],pc:['c',1]};
const UNITS=['g','kg','ml','l','pc'];
const BASE={m:'g',v:'ml',c:'pc'};
const DEF={buffer:10,profit:17.5,b2bProfit:10,swiggy:30,roundTo:5,bulk:[{min:50,pct:3},{min:100,pct:5},{min:250,pct:8}],menuNote:'Prices exclude GST.',heads:[
{n:'Labour',p:17.5,c:'Chef, helpers, service staff'},{n:'Rent',p:7.5,c:'Shop and kitchen space'},
{n:'Packaging',p:4,c:'Boxes, cups, bags, tissues, stickers'},{n:'Electricity & gas',p:4,c:'Cooking, lighting, AC'},
{n:'Storage & refrigeration',p:2,c:'Freezer, refrigerator, cold storage'},{n:'Food wastage',p:2.5,c:'Spoilage, expired stock, prep loss'},
{n:'Marketing',p:3.5,c:'Ads, promotions, branding',x:true},{n:'Cleaning & hygiene',p:1.5,c:'Cleaning products, pest control'},
{n:'Equipment depreciation',p:2,c:'Oven, coffee machine, equipment'},{n:'Maintenance & repairs',p:1.5,c:'Equipment servicing'},
{n:'Administrative',p:1.5,c:'POS, software, licences, accounting'},{n:'Payment processing',p:1,c:'Card and payment charges',x:true},
{n:'Miscellaneous',p:1.5,c:'Unexpected expenses'}]};
let S=structuredClone(DEF),ING=[],REC=[],IM={},VEN=[],PKG=[],TRI=[],PM={},bookSel=null,bookF='All',vq='',pq='',db=null,dl=null,canWrite=true,canSettings=true,live=false,me=null,rev='',USERS=[];
let sDirty=false,view='recipes',sel=null,draft=null,q='',iq='',sortK='name',sortD=1,pendIng=false,sDraft=null,impMsg='';
const loaded={i:false,r:false,s:false};

function iconFor(r){const t=((r.cat||'')+' '+(r.name||'')).toLowerCase();
return /brownie|blondie|bar\b/.test(t)?IMG.brownie:/cinnamon|roll|bun/.test(t)?IMG.roll:/croissant|pastry|puff/.test(t)?IMG.croissant:/coffee|latte|cappuccino|mocha|tea|drink|shake|cold brew|beverage/.test(t)?IMG.cup:/ice cream|gelato|cone|softy/.test(t)?IMG.cone:/sundae|cup|jar|pudding|tub|mousse|cheesecake|dessert/.test(t)?IMG.sundae:IMG.cookie}

/* ---------- maths ---------- */
function toBase(qty,unit,ing){
const a=U[unit],b=U[ing.packUnit];if(!a||!b)return null;
const v=qty*a[1];
if(a[0]===b[0]||(a[0]!=='c'&&b[0]!=='c'))return v;
const w=num(ing.pcWeight);if(!w)return null;
return b[0]==='c'?v/w:v*w;
}
function ratePerBase(ing){const f=U[ing.packUnit];return f&&num(ing.packQty)>0?num(ing.price)/(num(ing.packQty)*f[1]):0}
function tiersOf(st=S){return (st.bulk||[]).filter(t=>num(t.min)>0&&num(t.pct)>0).sort((a,b)=>num(a.min)-num(b.min))}
const pkRate=k=>num(k.packQty)>0?num(k.price)/num(k.packQty):0;
function packOf(list){let s=0;const miss=[],rows=[];for(const p of list||[]){const k=PM[p.packId];if(!k){if((p.name||'').trim())miss.push(p.name);rows.push({...p,k:null,c:0});continue}const c=num(p.qty)*pkRate(k);s+=c;rows.push({...p,k,c})}return {s,miss,rows}}
function ohSum(st=S){return st.heads.reduce((s,h)=>s+num(h.p),0)}
function up(v,st=S){const r=num(st.roundTo)||1;return Math.ceil(v/r-1e-9)*r}
// Weight recipes: yield is the finished batch weight in grams, sold in one or more sizes (e.g. 500 / 1000 / 1500 g).
const isW=r=>!!r&&r.yieldType==='weight';
function sizesOf(r){const raw=Array.isArray(r.sizes)?r.sizes.join(','):String(r.sizes||'');const s=[...new Set(raw.split(/[\s,;\/]+/).map(num).filter(x=>x>0))].sort((a,b)=>a-b);return s.length?s:[Math.max(num(r.yield),1)]}
const wfmt=g=>g>=1000?+(g/1000).toFixed(3)+' kg':+(+g).toFixed(1)+' g';
const unitLabel=(r,size)=>isW(r)?wfmt(size??sizesOf(r)[0])+((r.unitName||'').trim()?' '+r.unitName.trim():''):(r.unitName||'pc');
function cost(r,st=S,size){
const W=isW(r),sz=W?(num(size)>0?num(size):sizesOf(r)[0]):0;
const y=W?Math.max(num(r.yield),1)/sz:Math.max(num(r.yield),1),lines=[],warn=[];
for(const it of r.items||[]){
const ing=IM[it.ingId];let c=0,flag='';
if(!ing){flag='Not in list';warn.push(`“${it.name||'Unnamed'}” isn’t in your ingredient list yet.`)}
else{const b=toBase(num(it.qty),it.unit,ing);
if(b==null){flag='Unit mismatch';warn.push(`${ing.name}: the recipe uses ${it.unit} but you buy it per ${ing.packUnit}. Add a weight per piece.`)}
else{c=b*ratePerBase(ing);if(!num(ing.price)){flag='No price';warn.push(`${ing.name} has no price yet.`)}}}
lines.push({...it,ing,c,flag});
}
const batch=lines.reduce((s,l)=>s+l.c,0),unit=batch/y,buf=unit*num(st.buffer)/100,food=unit+buf;
const P=r.pack||{},bm=P.b2bMode||'same',pD=packOf(P.dine),pC=packOf(P.b2c),pB=packOf(P.bulk),per=Math.max(num(P.bulkPer)||1,1);
for(const m of [...pD.miss,...pC.miss,...(bm==='bulk'?pB.miss:[])])warn.push(`Packaging “${m}” isn’t in your packaging list yet.`);
const isPkH=h=>/packag/i.test(h.n||''),actualT=(P.b2c||[]).length>0,actual=actualT||bm==='bulk'||(P.dine||[]).length>0;
const packD=pD.s,packC=pC.s,packB=bm==='off'?0:bm==='bulk'?pB.s/per:packC;
const ohAll=st.heads.reduce((a,h)=>a+num(h.p),0),pkPct=st.heads.reduce((a,h)=>a+(isPkH(h)?num(h.p):0),0);
// Dine-in never carries the packaging %; it only adds any serving items listed for dine-in.
// Takeaway uses the actual packing items when listed, otherwise the packaging % from Cost settings.
const shareD=100-(ohAll-pkPct)-num(st.profit),shareT=actualT?shareD:100-ohAll-num(st.profit);
const rawD=shareD>0?(food+packD)/(shareD/100):NaN,rawT=shareT>0?(food+packC)/(shareT/100):NaN;
const mk=(raw,drop)=>st.heads.map(h=>{const rep=drop&&isPkH(h);return {...h,rep,v:rep?0:Math.round(raw*num(h.p))/100}});
const headsD=mk(rawD,true),headsT=mk(rawT,actualT);
const ohD=headsD.reduce((s,h)=>s+h.v,0),ohT=headsT.reduce((s,h)=>s+h.v,0),totalD=food+packD+ohD,totalT=food+packC+ohT;
const dine=up(rawD,st),take=up(rawT,st);
const ohB=headsT.filter(h=>!h.x&&!(isPkH(h)&&bm!=='same')).reduce((s,h)=>s+h.v,0),costB=food+packB+ohB;
const b2b=up(costB/(1-num(st.b2bProfit)/100),st),b2bP=b2b-costB;
const sw=up(take/(1-num(st.swiggy)/100),st),swC=sw*num(st.swiggy)/100,swNet=sw-swC,swP=swNet-totalT;
const tiers=tiersOf(st).map(t=>{const price=Math.round(b2b*(1-num(t.pct)/100));return {min:num(t.min),pct:num(t.pct),price,profit:price-costB}});
const raw=isFinite(rawD)&&isFinite(rawT)?rawT:NaN;
return {lines,warn,y,batch,unit,buf,food,raw,costB,packD,packC,packB,bm,per,actual,actualT,pD,pC,pB,
D:{share:shareD,raw:rawD,heads:headsD,oh:ohD,total:totalD,pack:packD},T:{share:shareT,raw:rawT,heads:headsT,oh:ohT,total:totalT,pack:packC},
share:shareT,heads:headsT,oh:ohT,total:totalT,
ch:{dine:{price:dine,net:dine,cost:totalD,profit:dine-totalD},take:{price:take,net:take,cost:totalT,profit:take-totalT},b2b:{price:b2b,net:b2b,cost:costB,profit:b2bP,tiers},sw:{price:sw,net:swNet,cost:totalT,profit:swP,comm:swC}},
foodPct:dine>0?food/dine*100:NaN,W,size:sz,uLabel:unitLabel(r,sz)};
}
const sizeTxt=r=>Array.isArray(r.sizes)?r.sizes.join(', '):String(r.sizes||'');
const cardSize={};

/* ---------- storage adapters ---------- */
async function api(path,body){
const r=await fetch(path,body===undefined?{credentials:'same-origin'}:{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
let j={};try{j=await r.json()}catch(e){}
if(r.status===401&&path!=='/api/login'){showLogin(j.error);throw Object.assign(new Error('auth'),{quiet:true})}
if(!r.ok)throw new Error(j.error||'Something went wrong. Try again?');
return j;
}
function applySnap(d){if(!d||d.same)return;
const L=k=>Object.entries(d[k]||{}).map(([id,v])=>({id,...v}));ING=L('ingredients');REC=L('recipes');VEN=L('vendors');PKG=L('packaging');TRI=L('trials');IND=L('indents');STK=L('stock');OFF=L('offers');LIC=L('licences');
S=d.settings?{...DEF,...d.settings}:structuredClone(DEF);if(d.me)setMe(d.me);rev=d.rev||'';loaded.i=loaded.r=loaded.s=true;refresh()}
function setMe(m){me=m;canWrite=m.role!=='viewer';canSettings=m.role==='admin';$('#teamLink').hidden=m.role!=='admin';$('#offersLink').hidden=m.role!=='admin';
$('#whoBox').innerHTML=`<button class="chipbtn" type="button" data-act="account" aria-label="Your account"><b>${esc((m.name||m.id).slice(0,1).toUpperCase())}</b><span>${esc(m.name||m.id)}</span></button>`}
const chains={};
function put(coll,id,data){
if(MODE==='api')return api('/api/save',{coll,id,data}).then(d=>{applySnap(d);return true},e=>{if(!e.quiet)toast(e.message);return false});
if(!db){localPut(coll,id,data);return Promise.resolve(true)}
const p=coll+'/'+id;
chains[p]=(chains[p]||Promise.resolve()).then(()=>db.doc(p).set(data)).then(()=>true,e=>{fail(e);return false});
return chains[p];
}
function remove(coll,id){
if(MODE==='api')return api('/api/save',{coll,id,op:'delete'}).then(d=>{applySnap(d);return true},e=>{if(!e.quiet)toast(e.message);return false});
if(!db){localDel(coll,id);return Promise.resolve(true)}
const p=coll+'/'+id;
chains[p]=(chains[p]||Promise.resolve()).then(()=>db.doc(p).delete()).then(()=>true,e=>{fail(e);return false});
return chains[p];
}
function fail(e){
if(e&&e.code==='invalid_argument'){canWrite=false;canSettings=false;toast('You can look, but not change things here.');render()}
else if(e&&e.code==='quota_exceeded')toast('Storage is full. Delete a few old recipes first.');
else toast('That didn’t save. Try again?');
}
const coll2=c=>({ingredients:ING,recipes:REC,vendors:VEN,packaging:PKG,trials:TRI,indents:IND,stock:STK,offers:OFF,licences:LIC})[c];
function localPut(coll,id,data){const a=coll2(coll);
if(coll==='settings'){S={...DEF,...data};}else{const i=a.findIndex(x=>x.id===id);const d={id,...data};i<0?a.push(d):a[i]=d}
sync();render()}
function localDel(coll,id){const a=coll2(coll);const i=a.findIndex(x=>x.id===id);if(i>=0)a.splice(i,1);sync();render()}
function sync(){ING.sort((a,b)=>a.name.localeCompare(b.name));REC.sort((a,b)=>(a.name||'').localeCompare(b.name||''));IM=Object.fromEntries(ING.map(i=>[i.id,i]));VEN.sort((a,b)=>(a.name||'').localeCompare(b.name||''));PKG.sort((a,b)=>(a.name||'').localeCompare(b.name||''));TRI.sort((a,b)=>(b.date||'').localeCompare(a.date||''));PM=Object.fromEntries(PKG.map(i=>[i.id,i]));IND.sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(parseInt(b.no,10)||0)-(parseInt(a.no,10)||0));STK.sort((a,b)=>(a.date||a.id).localeCompare(b.date||b.id));OFF.sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(b.ref||'').localeCompare(a.ref||''));LIC.sort((a,b)=>(a.name||'').localeCompare(b.name||''))}
const newId=p=>p+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const strip=o=>{const {id,updatedBy,updatedAt,...r}=o;return r};

/* ---------- toast & dialogs ---------- */
let tT;
function toast(msg,undo){const t=$('#toast');$('#tmsg').textContent=msg;const u=$('#tundo');u.hidden=!undo;u.onclick=()=>{undo();t.classList.remove('on')};t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),undo?7000:3500)}
function ask(html,onOk,wide){const d=$('#dlg'),f=$('#dlgForm');f.innerHTML=html;d.classList.toggle('wide',!!wide);d.showModal();
f.onsubmit=async e=>{e.preventDefault();const b=e.submitter;if(b&&b.value==='ok'){const r=await onOk(new FormData(f));if(r!==false)d.close()}else d.close()};
setTimeout(()=>f.querySelector('input,button.pri')?.focus(),30)}
const delBtn='<button class="btn pri" value="ok" style="background:var(--bad);border-color:var(--bad)">Delete</button>';
function confirmDel(what,onOk){ask(`<h3>Delete ${esc(what)}?</h3><p class="muted" style="margin:0">You can undo this for a few seconds afterwards.</p><div class="acts"><button class="btn" value="no">Keep it</button>${delBtn}</div>`,()=>{onOk()})}
function ingForm(pre={},onSave){
ask(`<h3>${pre.id?'Edit':'Add'} ingredient</h3>
<label class="f">Name<input class="in" name="name" required value="${esc(pre.name)}"></label>
<div class="two"><label class="f">Pack size<input class="in num" name="packQty" inputmode="decimal" required value="${esc(pre.packQty??1)}"></label>
<label class="f">Unit<select class="in" name="packUnit">${UNITS.map(u=>`<option ${u===(pre.packUnit||'kg')?'selected':''}>${u}</option>`).join('')}</select></label></div>
<div class="two"><label class="f">Pack price (₹)<input class="in num" name="price" inputmode="decimal" value="${esc(pre.price??'')}"></label>
<label class="f">Weight per piece (g)<input class="in num" name="pcWeight" inputmode="decimal" placeholder="optional" value="${esc(pre.pcWeight??'')}"></label></div>
<p class="hint" style="margin:0">Weight per piece lets a recipe use grams of something you buy by the piece, like eggs.</p>
<div class="acts"><button class="btn" value="no" formnovalidate>Cancel</button><button class="btn pri" value="ok">Save ingredient</button></div>`,
fd=>{const name=String(fd.get('name')).trim();if(!name)return false;
const dup=ING.find(i=>i.name.toLowerCase()===name.toLowerCase()&&i.id!==pre.id);if(dup){toast(`${dup.name} is already on the list.`);return false}
const id=pre.id||newId('ing');const data={name,packQty:num(fd.get('packQty'))||1,packUnit:fd.get('packUnit'),price:num(fd.get('price')),pcWeight:num(fd.get('pcWeight'))||0,updated:new Date().toISOString().slice(0,10)};
put('ingredients',id,data).then(ok=>{if(ok)toast(`${name} is on the list.`)});onSave&&onSave(id,data)})}

/* ---------- parser ---------- */
const UN={kg:'kg',kgs:'kg',g:'g',gm:'g',gms:'g',gram:'g',grams:'g',gr:'g',ml:'ml',l:'l',lt:'l',ltr:'l',ltrs:'l',litre:'l',liter:'l',litres:'l',pc:'pc',pcs:'pc',piece:'pc',pieces:'pc',nos:'pc',no:'pc',unit:'pc',units:'pc',tsp:'g',tbsp:'g'};
function lev(a,b){const m=a.length,n=b.length;if(!m||!n)return Math.max(m,n);let p=[...Array(n+1).keys()];for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
function match(name){
const a=norm(name);if(!a)return null;let best=null,bs=0;
for(const i of ING){const b=norm(i.name);let s=0;
if(a===b)s=1;else{
const ta=a.split(' '),tb=b.split(' ');
if((' '+b+' ').includes(' '+a+' ')||(' '+a+' ').includes(' '+b+' '))s=.85;
const full=1-lev(a,b)/Math.max(a.length,b.length);
const tok=ta.reduce((t,x)=>t+Math.max(...tb.map(y=>1-lev(x,y)/Math.max(x.length,y.length))),0)/ta.length*.8;
s=Math.max(s,full,tok)}
if(s>bs){bs=s;best=i}}
return bs>=.6?best:null;
}
function parse(text){
const out={name:'',yield:0,portion:'',items:[],sop:[]};let sec='Main',mode='ing',numbered=false;
for(let raw of text.split(/\r?\n/)){
raw=raw.replace(/[\u200b\u00a0\t]/g,' ').trim();
if(!raw||/^[-—–_=*.\s]+$/.test(raw))continue;
const low=raw.toLowerCase();
if(/^(sop|method|procedure|directions|instructions|steps)\b/.test(low)){mode='sop';continue}
if(mode==='sop'){const m=raw.match(/^\s*(?:step\s*)?(\d+)\s*[.,):\-]\s*(.*)$/i);
if(m){numbered=true;out.sop.push(m[2])}else if(numbered&&out.sop.length)out.sop[out.sop.length-1]+=' '+raw;else out.sop.push(raw);continue}
const m=raw.match(/^(.+?)[\s:\-–]+(\d+(?:[.,]\d+)?)\s*([a-z]+)?\.?\s*$/i);
if(m&&(!m[3]||UN[m[3].toLowerCase()])){out.items.push({section:sec,name:m[1].replace(/[:\-–]+$/,'').trim(),qty:num(m[2].replace(',','.')),unit:m[3]?UN[m[3].toLowerCase()]:'pc'});continue}
if(!out.yield){const y=raw.match(/(\d+)\s*(?:nos|cookies|portions|servings|slices|cakes|cups|bars|brownies|muffins)\b/i)||raw.match(/batch\s*(?:of|:)?\s*(\d+)/i)||raw.match(/makes\s*(\d+)/i);if(y&&+y[1]>1)out.yield=+y[1]}
if(!out.portion){const y=raw.match(/approx\.?\s*(\d+\s*(?:g|gm|gms|grams|ml))/i);if(y)out.portion=y[1].replace(/\s+/g,'')}
const h=low.match(/^(filling|garnish|topping|frosting|icing|glaze|sauce|crust|base|dough|cookie|batter|ingredients?)\b/);
if(h){sec=/filling/.test(h[1])?'Filling':/garnish|topping/.test(h[1])?'Garnish':/frost|icing|glaze/.test(h[1])?'Frosting':/sauce/.test(h[1])?'Sauce':'Main';continue}
if(!out.name&&!out.items.length&&raw.length<60&&!/^recipe$/i.test(raw)&&!/\d/.test(raw))out.name=raw.replace(/\s*recipe$/i,'');
}
return out;
}

/* ---------- views ---------- */
function setView(v){view=v;document.querySelectorAll('nav a').forEach(a=>a.toggleAttribute('aria-current',a.dataset.v===v));render();window.scrollTo(0,0)}
function render(){
const n=$('#note');
n.innerHTML=MODE==='api'?(me&&me.role==='viewer'?'<div class="banner">You’re signed in as a viewer, so you can look but not change things. Ask an admin if you need more.</div>':''):
!db&&live===false?'':!db?`<div class="banner bad">Saving isn’t available in this view, so changes last only until you close the page. Open it on claude.ai while signed in to keep your data.</div>`:!canWrite?`<div class="banner">You can view these recipes but not edit them. Ask the owner for edit access.</div>`:'';
$('#newBtn').hidden=!canWrite;
const a=$('#app');
if(view==='edit'&&draft)a.innerHTML=vEdit();
else if(view==='ingredients')a.innerHTML=vIng();
else if(view==='settings')a.innerHTML=vSet();
else if(view==='packaging')a.innerHTML=vPkg();
else if(view==='vendors')a.innerHTML=vVen();
else if(view==='book')a.innerHTML=vBook();
else if(view==='stock')a.innerHTML=vStock();
else if(view==='licences')a.innerHTML=vLic();
else if(view==='offers'&&(MODE!=='api'||me?.role==='admin'))a.innerHTML=vOffers();
else if(view==='team'&&MODE==='api'&&me?.role==='admin')a.innerHTML=vTeam();
else a.innerHTML=vRec();
if(view==='edit')edCosts();
if(view==='stock'){indCalc();stCalc()}
if(view==='offers')offPrev();
licBar();
}
const hiLine=()=>{const h=new Date().getHours();return h<12?'Good morning':h<17?'Good afternoon':'Good evening'};
function vRec(){
if(!live||(db&&!loaded.r)||(MODE==='api'&&!loaded.r))return '<p class="muted">Warming up the oven…</p>';
const rows=REC.filter(r=>!q||norm(r.name+' '+(r.cat||'')).includes(norm(q))).map(r=>({r,c:cost(r)}));
const key={name:x=>x.r.name||'',unit:x=>x.c.food,pct:x=>x.c.foodPct,dine:x=>x.c.ch.dine.price,take:x=>x.c.ch.take.price,b2b:x=>x.c.ch.b2b.price,sw:x=>x.c.ch.sw.price,roi:x=>x.c.ch.dine.profit/x.c.D.total}[sortK];
rows.sort((a,b)=>{const x=key(a),y=key(b);return (typeof x==='string'?x.localeCompare(y):(x||0)-(y||0))*sortD});
if(!sel||!REC.find(r=>r.id===sel))sel=REC[0]?.id||null;
const all=REC.map(r=>cost(r)),fp=all.filter(c=>isFinite(c.foodPct)),avg=fp.length?fp.reduce((s,c)=>s+c.foodPct,0)/fp.length:NaN;
const used=new Set(REC.flatMap(r=>(r.items||[]).map(i=>i.ingId)));
const miss=ING.filter(i=>!num(i.price)&&used.has(i.id)).length;
const th=(k,l,r)=>`<th class="sort ${r?'r':''}" data-sort="${k}" aria-sort="${sortK===k?(sortD>0?'ascending':'descending'):'none'}">${l}${sortK===k?(sortD>0?' ↑':' ↓'):''}</th>`;
return `<div class="hello"><div><h1>${hiLine()}${me?', '+esc((me.name||me.id).split(' ')[0]):''}</h1><p>Here’s what every bake costs today, and what to charge for it.</p></div></div>
<div class="kpis">
<div class="kpi"><img class="ico" src="${IMG.cookie}" alt=""><div><span>Recipes</span><b>${REC.length}</b></div></div>
<div class="kpi"><img class="ico" src="${IMG.brownie}" alt=""><div><span>Ingredients priced</span><b>${ING.filter(i=>num(i.price)>0).length}<small class="muted" style="font-size:15px"> / ${ING.length}</small></b></div></div>
<div class="kpi"><img class="ico" src="${IMG.cup}" alt=""><div><span>Average food cost</span><b>${pc(avg)}</b></div></div>
<div class="kpi"><img class="ico" src="${IMG.sundae}" alt=""><div><span>Prices missing</span><b class="${miss?'warn':''}">${miss}</b>${miss?'<a href="#ingredients" style="color:var(--accent);font-size:14px">fix them</a>':''}</div></div></div>
<section class="panel"><div class="ph"><h2>all recipes</h2><input class="search" id="q" type="search" placeholder="Search recipes" value="${esc(q)}" aria-label="Search recipes">${REC.length?'<button class="btn" data-act="menu">Menu card PDF</button>':''}${canWrite?'<button class="btn pri" data-act="new">+ New recipe</button>':''}</div>
${REC.length?`<div class="scroll"><table class="stack"><thead><tr>${th('name','Recipe')}<th class="r">Yield</th>${th('unit','Food cost / unit',1)}${th('pct','Food %',1)}${th('dine','Dine-in',1)}${th('take','Takeaway',1)}${th('b2b','B2B',1)}${th('sw','Swiggy',1)}${th('roi','ROI',1)}</tr></thead><tbody>
${rows.map(({r,c})=>`<tr class="click ${r.id===sel?'sel':''}" data-open="${esc(r.id)}"><td><button class="rowbtn" data-open="${esc(r.id)}"><img class="ico" src="${iconFor(r)}" alt="">${esc(r.name||'Untitled')}</button> ${r.cat?`<span class="chip">${esc(r.cat)}</span>`:''} ${c.warn.length?`<span class="flag">${c.warn.length} to check</span>`:''}</td>
<td class="r">${c.W?`${esc(wfmt(num(r.yield)))}<br><small class="muted">priced per ${esc(wfmt(c.size))}</small>`:`${c.y} ${esc(r.unitName||'pcs')}`}</td><td class="r">${inr(c.food)}</td><td class="r">${pc(c.foodPct)}</td><td class="r"><b>${inr(c.ch.dine.price,0)}</b></td><td class="r"><b>${inr(c.ch.take.price,0)}</b></td><td class="r">${inr(c.ch.b2b.price,0)}</td><td class="r">${inr(c.ch.sw.price,0)}</td><td class="r">${pc(c.ch.dine.profit/c.D.total*100)}</td></tr>`).join('')||`<tr><td colspan="9" class="empty">Nothing called “${esc(q)}” yet.</td></tr>`}
</tbody></table></div>`:`<div class="empty"><img class="ico" src="${IMG.arm}" alt=""><b>No recipes yet</b>What are we baking first? Add your ingredient prices, then paste in a recipe.</div>`}
</section>${sel?vCard(REC.find(r=>r.id===sel)):''}`;
}
function sizeTable(r,c){
if(!c.W)return '';
const rows=sizesOf(r).map(z=>{const x=cost(r,S,z),on=z===c.size;return `<tr class="click ${on?'sel':''}" data-size="${esc(r.id)}|${z}"><td><button class="rowbtn" data-size="${esc(r.id)}|${z}"><b>${esc(wfmt(z))}</b>${on?' <span class="chip">shown below</span>':''}</button></td><td class="r">${esc(+x.y.toFixed(2))}</td><td class="r">${inr(x.food)}</td><td class="r"><b>${isFinite(x.raw)?inr(x.ch.dine.price,0):'–'}</b></td><td class="r"><b>${isFinite(x.raw)?inr(x.ch.take.price,0):'–'}</b></td><td class="r">${isFinite(x.raw)?inr(x.ch.b2b.price,0):'–'}</td><td class="r">${isFinite(x.raw)?inr(x.ch.sw.price,0):'–'}</td></tr>`}).join('');
return `<h3>prices by size</h3><p class="hint" style="margin:-4px 0 8px">From a ${esc(wfmt(num(r.yield)))} batch. Tap a size to see its full costing below.</p><div class="scroll" style="margin-bottom:14px"><table class="stack"><thead><tr><th>Size</th><th class="r">Per batch</th><th class="r">Food cost</th><th class="r">Dine-in</th><th class="r">Takeaway</th><th class="r">B2B</th><th class="r">Swiggy</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
function vCard(r){
const c=cost(r,S,cardSize[r.id]),u=esc(c.uLabel);
const tag=(k,t,how,main)=>{const x=c.ch[k];return `<div class="tag ${main?'main':''}"><span>${t}</span><div class="p">${inr(x.price,0)}</div><div class="how">${how}</div>
<dl><div><dt>Profit</dt><dd class="${x.profit<0?'neg':''}">${inr(x.profit)}</dd></div><div><dt>Margin</dt><dd>${pc(x.profit/x.net*100)}</dd></div><div><dt>ROI</dt><dd class="${x.profit<0?'neg':''}">${pc(x.profit/x.cost*100)}</dd></div></dl>${x.tiers&&x.tiers.length?`<div class="tiers"><b>Bulk orders</b>${x.tiers.map(t=>`<div><span>${t.min}+ pcs · ${pc(t.pct)} off</span><span><b>${inr(t.price,0)}</b> <em class="${t.profit<0?'neg':''}">${t.profit<0?'loss ':'+'}${inr(Math.abs(t.profit))}</em></span></div>`).join('')}</div>`:''}</div>`};
const secs=[...new Set(c.lines.map(l=>l.section||'Main'))];
return `<section class="panel card" id="card"><div class="chead"><img class="ico" src="${iconFor(r)}" alt=""><div><h2>${esc(r.name||'Untitled')}</h2>
<div class="meta">${c.W?`${esc(wfmt(num(r.yield)))} batch · sold as ${esc(sizesOf(r).map(wfmt).join(', '))}`:`${c.y} ${u} per batch`}${r.portion?' · '+esc(r.portion)+' each':''}${r.cat?' · '+esc(r.cat):''}</div></div>
<div class="acts">${canWrite?`<button class="btn sm pri" data-edit="${esc(r.id)}">Edit recipe</button><button class="btn sm" data-dup="${esc(r.id)}">Duplicate</button>`:''}<button class="btn sm" data-menu1="${esc(r.id)}">Menu card</button><button class="btn sm" data-csv="${esc(r.id)}">${MODE==='api'||dl?'Download CSV':'Copy CSV'}</button>${canWrite?`<button class="btn sm ghost danger" data-delrec="${esc(r.id)}">Delete</button>`:''}</div></div>
${c.warn.length?`<ul class="warns">${c.warn.map(w=>`<li>${esc(w)}</li>`).join('')}</ul>`:''}
${sizeTable(r,c)}${c.W?`<h3>${esc(wfmt(c.size))} pricing</h3>`:''}
${isFinite(c.raw)?`<div class="tags">${tag('dine','Dine-in · served at the table',`${c.packD?'Food + serving items':'Food cost'} ÷ ${pc(c.D.share)} share, no packaging`,1)}${tag('take','Takeaway · counter parcel',`${c.actualT?'Food + packing items':'Food cost + '+pc(S.heads.filter(h=>/packag/i.test(h.n||'')).reduce((a,h)=>a+num(h.p),0))+' packaging'} ÷ ${pc(c.T.share)} share`)}${tag('b2b','B2B · cafés & bulk',`Cost without ${S.heads.filter(h=>h.x).map(h=>esc(h.n.toLowerCase())).join(' & ')||'any exclusions'} + ${pc(num(S.b2bProfit))} profit`)}${tag('sw',`Swiggy · ${pc(num(S.swiggy))} commission`,`Takeaway ÷ ${(1-num(S.swiggy)/100).toFixed(2)}; you net ${inr(c.ch.sw.net)}`)}</div>`:`<div class="warns">Overheads and profit add up to 100% or more, so no price can be set. Lower them in <a href="#settings">Cost settings</a>.</div>`}
<div class="cols"><div><h3>Food cost: ${inr(c.food)} per ${u}</h3><div class="scroll"><table class="stack"><thead><tr><th>Ingredient</th><th class="r">Qty</th><th class="r">Rate</th><th class="r">Batch</th><th class="r">Per ${u}</th><th>Share</th></tr></thead><tbody>
${secs.map(s=>(secs.length>1?`<tr><td colspan="6" style="font-family:Mali;font-weight:700;color:var(--accent);padding-top:14px">${esc(s.toLowerCase())}</td></tr>`:'')+c.lines.filter(l=>(l.section||'Main')===s).map(l=>`<tr><td>${esc(l.ing?.name||l.name)} ${l.flag?`<span class="flag ${l.flag==='No price'?'':'bad'}">${esc(l.flag)}</span>`:''}</td><td class="r">${esc(+num(l.qty).toFixed(2))} ${esc(l.unit)}</td><td class="r muted">${l.ing?esc(inr(num(l.ing.price)))+' / '+esc(+num(l.ing.packQty).toFixed(3))+' '+esc(l.ing.packUnit):'–'}</td><td class="r">${inr(l.c)}</td><td class="r">${inr(l.c/c.y)}</td><td><div class="bar" title="${pc(c.batch?l.c/c.batch*100:0)}"><i style="width:${c.batch?(l.c/c.batch*100).toFixed(1):0}%"></i></div></td></tr>`).join('')).join('')}
<tr class="tot"><td colspan="3">Ingredient total</td><td class="r">${inr(c.batch)}</td><td class="r">${inr(c.unit)}</td><td></td></tr>
<tr><td colspan="3">Price buffer (${pc(num(S.buffer))})</td><td class="r">${inr(c.buf*c.y)}</td><td class="r">${inr(c.buf)}</td><td></td></tr>
<tr class="big"><td colspan="3">Food cost used for pricing</td><td class="r">${inr(c.food*c.y)}</td><td class="r">${inr(c.food)}</td><td></td></tr></tbody></table></div>
${packBlock(c,u)}
${costSplit(c,u)}
</div><div><h3>sop</h3>${(r.sop||[]).length?`<table class="sop"><thead><tr><th>Step</th><th>Method</th></tr></thead><tbody>${r.sop.map((s,i)=>`<tr><td>${String(i+1).padStart(2,'0')}</td><td>${esc(s)}</td></tr>`).join('')}</tbody></table>`:`<p class="muted">No SOP yet.${canWrite?' Edit the recipe to add steps.':''}</p>`}
${r.notes?`<h3 style="margin-top:16px">notes</h3><p style="margin:0">${esc(r.notes)}</p>`:''}
${r.updatedBy?`<p class="by">Last changed by ${esc(r.updatedBy)}${r.updatedAt?' · '+esc(day(r.updatedAt)):''}</p>`:''}</div></div></section>`;
}
function vIng(){
if(!live||(db&&!loaded.i)||(MODE==='api'&&!loaded.i))return '<p class="muted">Warming up the oven…</p>';
const used={};REC.forEach(r=>(r.items||[]).forEach(i=>{used[i.ingId]=(used[i.ingId]||new Set()).add(r.name)}));
const list=ING.filter(i=>!iq||norm(i.name).includes(norm(iq)));
const dis=canWrite?'':'disabled';
return `<section class="panel"><div class="ph"><h2>ingredient prices</h2><input class="search" id="iq" type="search" placeholder="Search ingredients" value="${esc(iq)}" aria-label="Search ingredients">${canWrite?'<button class="btn pri" data-act="adding">+ Add ingredient</button>':''}</div>
<p class="hint" style="margin:-4px 0 12px">Change a price or pack size and every recipe that uses it is re-costed straight away.</p>
${ING.length?`<div class="scroll"><table class="stack" id="itab"><thead><tr><th>Ingredient</th><th class="r">Pack size</th><th>Unit</th><th class="r">Pack price ₹</th><th class="r">Works out to</th><th class="r">Wt / piece g</th><th>Used in</th><th>Updated</th><th></th></tr></thead><tbody>
${list.map(i=>{const r=ratePerBase(i),b=BASE[U[i.packUnit]?.[0]]||'';const u=used[i.id];return `<tr data-ing="${esc(i.id)}"><td><input class="in" data-f="name" value="${esc(i.name)}" aria-label="Name" ${dis}></td>
<td><input class="in num" style="width:90px" data-f="packQty" inputmode="decimal" value="${esc(i.packQty)}" aria-label="Pack size" ${dis}></td>
<td><select class="in" style="width:78px" data-f="packUnit" aria-label="Unit" ${dis}>${UNITS.map(x=>`<option ${x===i.packUnit?'selected':''}>${x}</option>`).join('')}</select></td>
<td><input class="in num ${num(i.price)?'':'bad'}" style="width:110px" data-f="price" inputmode="decimal" value="${esc(i.price)}" aria-label="Pack price" ${dis}></td>
<td class="r">${num(i.price)?(b==='pc'?inr(r)+' / pc':inr(r*1000)+' / '+(b==='g'?'kg':'l')):'<span class="flag">No price</span>'}</td>
<td><input class="in num" style="width:80px" data-f="pcWeight" inputmode="decimal" value="${esc(i.pcWeight||'')}" placeholder="–" aria-label="Weight per piece" ${dis}></td>
<td class="muted" style="font-size:14px">${u?esc([...u].join(', ')):'–'}</td>
<td class="muted" style="font-size:13px;white-space:nowrap">${i.updatedBy?esc(i.updatedBy)+'<br>':''}${esc(i.updatedAt?day(i.updatedAt):i.updated?day(i.updated):'')}</td>
<td>${canWrite?`<button class="x" data-delimg="${esc(i.id)}" aria-label="Delete ${esc(i.name)}">×</button>`:''}</td></tr>`}).join('')||`<tr><td colspan="9" class="empty">Nothing called “${esc(iq)}” yet.</td></tr>`}</tbody></table></div>`:`<div class="empty"><img class="ico" src="${IMG.arm}" alt=""><b>No ingredients yet</b>Add what you buy, with the pack size and the price you pay.</div>`}</section>`;
}
function vSet(){
const st=sDraft||(sDraft=structuredClone(S));const oh=ohSum(st),share=100-oh-num(st.profit);
const ex=REC[0]?cost(REC[0],st):null;
const dis=canSettings?'':'disabled';
return `<section class="panel"><div class="ph"><h2>cost settings</h2>${canSettings?'<button class="btn" data-act="sreset">Undo changes</button><button class="btn pri" data-act="ssave">Save settings</button>':''}</div>
<p class="hint" style="margin:-4px 0 14px">Prices are set so food cost is the share left after overheads and profit. These apply to every recipe.${canSettings?'':' Only an admin can change them.'}</p>
<div class="sgrid">
${[['buffer','Ingredient price buffer %','Allowance for price rises'],['profit','Net profit target %','Before tax and financing'],['b2bProfit','B2B profit %','On the B2B price'],['swiggy','Swiggy commission %','Taken from the Swiggy price'],['roundTo','Round prices up to ₹','5 turns ₹239.60 into ₹240']].map(([k,l,h])=>`<label class="f">${l}<input class="in num" data-s="${k}" inputmode="decimal" value="${esc(st[k])}" ${dis}><span class="hint" style="font-weight:400">${h}</span></label>`).join('')}</div>
<div style="background:var(--mist);border-radius:20px;padding:16px 18px"><div style="display:flex;gap:18px;flex-wrap:wrap;align-items:baseline"><div><span class="muted">Food cost share of price</span><div class="share ${share<=0?'neg':''}">${pc(share)}</div></div><div class="muted">Overheads ${pc(oh)} + profit ${pc(num(st.profit))}${ex&&isFinite(ex.raw)?` · ${esc(REC[0].name)} would sell at ${inr(ex.ch.dine.price,0)} dine-in, ${inr(ex.ch.take.price,0)} takeaway`:''}</div></div>
<div class="split" role="img" aria-label="How the price splits">${[[share,'var(--berry)'],[oh,'#c98a90'],[num(st.profit),'var(--cocoa)']].map(([v,c])=>`<i style="width:${Math.max(v,0)}%;background:${c}"></i>`).join('')}</div>
<div class="legend"><span><i style="background:var(--berry)"></i>Food</span><span><i style="background:#c98a90"></i>Overheads</span><span><i style="background:var(--cocoa)"></i>Profit</span></div></div>
<h3 style="margin-top:20px">overheads (% of selling price)</h3>
<div class="scroll"><table class="stack"><thead><tr><th>Cost head</th><th class="r">% of price</th><th>Covers</th><th>Leave out of B2B</th><th></th></tr></thead><tbody>
${st.heads.map((h,i)=>`<tr><td><input class="in" data-h="${i}" data-k="n" value="${esc(h.n)}" aria-label="Cost head" ${dis}></td><td><input class="in num" style="width:90px" data-h="${i}" data-k="p" inputmode="decimal" value="${esc(h.p)}" aria-label="Percent" ${dis}></td><td><input class="in" data-h="${i}" data-k="c" value="${esc(h.c||'')}" aria-label="Covers" ${dis}></td><td><input type="checkbox" style="width:22px;height:22px;accent-color:var(--berry)" data-h="${i}" data-k="x" ${h.x?'checked':''} aria-label="Leave out of B2B" ${dis}></td><td>${canSettings?`<button class="x" data-delh="${i}" aria-label="Remove ${esc(h.n)}">×</button>`:''}</td></tr>`).join('')}
<tr class="tot"><td>Total overheads</td><td class="r">${pc(oh)}</td><td colspan="3"></td></tr></tbody></table></div>
${canSettings?'<button class="btn" style="margin-top:10px" data-act="addh">+ Add cost head</button>':''}
<h3 style="margin-top:26px">b2b bulk discounts</h3>
<p class="hint" style="margin:-4px 0 10px">Discount off the B2B rate when a buyer orders at least this many pieces. ${ex&&isFinite(ex.raw)?`Example: ${esc(REC[0].name)} at ${inr(ex.ch.b2b.price,0)} B2B.`:''} A red figure means that tier sells below cost.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Order of at least (pieces)</th><th class="r">Discount %</th><th class="r">Example price</th><th class="r">Profit / piece</th><th></th></tr></thead><tbody>
${(st.bulk||[]).map((t,i)=>{const p=ex&&isFinite(ex.raw)?Math.round(ex.ch.b2b.price*(1-num(t.pct)/100)):NaN,pr=p-(ex?ex.costB:0);return `<tr><td><input class="in num" style="width:120px" data-b="${i}" data-k="min" inputmode="numeric" value="${esc(t.min)}" aria-label="Minimum pieces" ${dis}></td><td><input class="in num" style="width:90px" data-b="${i}" data-k="pct" inputmode="decimal" value="${esc(t.pct)}" aria-label="Discount percent" ${dis}></td><td class="r">${isFinite(p)?inr(p,0):'–'}</td><td class="r ${pr<0?'neg':''}">${isFinite(pr)?inr(pr):'–'}</td><td>${canSettings?`<button class="x" data-delb="${i}" aria-label="Remove tier">×</button>`:''}</td></tr>`}).join('')||'<tr><td colspan="5" class="muted">No bulk discounts yet.</td></tr>'}
</tbody></table></div>
${canSettings?'<button class="btn" style="margin-top:10px" data-act="addb">+ Add discount tier</button>':''}
<label class="f" style="margin-top:22px;max-width:520px">Menu card footnote<input class="in" data-s="menuNote" value="${esc(st.menuNote??'')}" ${dis}><span class="hint" style="font-weight:400">Printed at the bottom of every menu card.</span></label>
</section>`;
}
function vTeam(){
const roleSel=(u)=>`<select class="in" style="width:120px" data-urole="${esc(u.id)}" aria-label="Role for ${esc(u.id)}">${['admin','editor','viewer'].map(r=>`<option ${r===u.role?'selected':''}>${r}</option>`).join('')}</select>`;
return `<section class="panel"><div class="ph"><h2>the team</h2><button class="btn pri" data-act="adduser">+ Add person</button></div>
<p class="hint" style="margin:-4px 0 14px"><b>Admin</b>: everything, including cost settings and the team. <b>Editor</b>: prices and recipes. <b>Viewer</b>: look only. Every change is stamped with who made it.</p>
${USERS.length?`<div class="scroll"><table class="stack"><thead><tr><th>Staff ID</th><th>Name</th><th>Role</th><th>Last signed in</th><th>Status</th><th></th></tr></thead><tbody>
${USERS.map(u=>`<tr class="${u.active?'':'off'}"><td><b>${esc(u.id)}</b>${u.id===me.id?' <span class="chip">you</span>':''}</td><td>${esc(u.name)}</td><td>${u.id===me.id?`<span class="role ${esc(u.role)}">${esc(u.role)}</span>`:roleSel(u)}</td><td class="muted">${u.lastLogin?esc(day(u.lastLogin)):'never'}</td><td>${u.active?'Active':'Paused'}</td>
<td style="white-space:nowrap">${u.id===me.id?'':`<button class="btn sm" data-ureset="${esc(u.id)}">New password</button> <button class="btn sm" data-upause="${esc(u.id)}">${u.active?'Pause':'Resume'}</button> <button class="x" data-udel="${esc(u.id)}" aria-label="Remove ${esc(u.id)}">×</button>`}</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">Loading the team…</p>'}</section>`;
}
function vEdit(){
const d=draft;
return `<div class="egrid"><section class="panel"><div class="ph"><h2>${d.id?'edit recipe':'new recipe'}</h2></div>
<details class="imp" ${d.items.length&&!impMsg?'':'open'}><summary>paste or upload a recipe</summary>
<p class="muted">Paste the recipe with one ingredient per line (like “Maida 1200g”) and an SOP heading, or upload a .txt file. We’ll match everything to your price list.</p>
<textarea class="in" id="paste" placeholder="Bueno cookie&#10;Ingredients for 40 cookie batch&#10;Maida 1200g&#10;Butter 700 g&#10;…&#10;SOP&#10;01. Cream the sugar and butter"></textarea>
<div class="impbar"><button class="btn pri" type="button" data-act="parse">Read recipe</button><label class="btn">Upload .txt<input type="file" id="file" accept=".txt,.md,.csv,text/plain" hidden></label><span class="hint" id="impMsg">${esc(impMsg)}</span></div></details>
<div class="fields"><label class="f">Recipe name<input class="in" data-d="name" value="${esc(d.name)}" placeholder="e.g. Bueno cookie"></label>
<label class="f">Category<input class="in" data-d="cat" value="${esc(d.cat)}" list="cats" placeholder="Cookies"></label>
<label class="f">Measure yield by<select class="in" data-d="yieldType"><option value="pcs" ${isW(d)?'':'selected'}>Pieces (count)</option><option value="weight" ${isW(d)?'selected':''}>Weight (grams)</option></select></label>
${isW(d)?`<label class="f">Batch weight (g)<input class="in num" data-d="yield" inputmode="decimal" value="${esc(d.yield)}" placeholder="1500"><span class="hint" style="font-weight:400">Finished weight of the whole batch</span></label>
<label class="f">Sale sizes (g)<input class="in" data-d="sizes" value="${esc(sizeTxt(d))}" placeholder="500, 1000, 1500"><span class="hint" style="font-weight:400">Separate with commas. Each size is priced on its own.</span></label>
<label class="f">Unit name<input class="in" data-d="unitName" value="${esc(d.unitName)}" placeholder="cake"></label>`:`<label class="f">Yield per batch<input class="in num" data-d="yield" inputmode="numeric" value="${esc(d.yield)}"></label>
<label class="f">Unit name<input class="in" data-d="unitName" value="${esc(d.unitName)}" placeholder="cookie"></label>`}
<label class="f" style="grid-column:1/-1">Portion / notes<input class="in" data-d="portion" value="${esc(d.portion)}" placeholder="90 g dough + 10 g filling"></label></div>
<datalist id="cats">${[...new Set(['Cookies','Brownies','Cinnamon rolls','Coffee','Desserts',...REC.map(r=>r.cat).filter(Boolean)])].map(c=>`<option value="${esc(c)}">`).join('')}</datalist>
<datalist id="ings">${ING.map(i=>`<option value="${esc(i.name)}">`).join('')}</datalist>
<datalist id="pkgs">${PKG.map(i=>`<option value="${esc(i.name)}">`).join('')}</datalist>
<datalist id="secs"><option value="Main"><option value="Filling"><option value="Garnish"><option value="Frosting"><option value="Sauce"></datalist>
<h3>ingredients</h3><div class="scroll"><table class="etab stack"><thead><tr><th>Part</th><th>Ingredient</th><th class="r">Qty</th><th>Unit</th><th class="r">Cost</th><th></th></tr></thead><tbody>
${d.items.map((it,i)=>`<tr data-row="${i}"><td><input class="in" style="width:100px" data-i="section" list="secs" value="${esc(it.section||'Main')}" aria-label="Part"></td>
<td><input class="in" data-i="name" list="ings" value="${esc(it.name)}" aria-label="Ingredient" style="min-width:150px"><span class="cellflag"></span></td>
<td><input class="in num" style="width:86px" data-i="qty" inputmode="decimal" value="${esc(it.qty)}" aria-label="Quantity"></td>
<td><select class="in" style="width:74px" data-i="unit" aria-label="Unit">${UNITS.map(u=>`<option ${u===it.unit?'selected':''}>${u}</option>`).join('')}</select></td>
<td class="r rc">–</td><td><button class="x" type="button" data-delrow="${i}" aria-label="Remove row">×</button></td></tr>`).join('')}
</tbody></table></div><button class="btn" type="button" data-act="addrow" style="margin-top:8px">+ Add ingredient row</button>
${packEditor(d)}
<h3 style="margin-top:22px">sop</h3>
<div id="steps">${d.sop.map((s,i)=>`<div class="step"><b>${String(i+1).padStart(2,'0')}</b><textarea class="in" data-s2="${i}" rows="2" aria-label="Step ${i+1}">${esc(s)}</textarea><div class="mv"><button class="x" type="button" data-mv="${i}:-1" aria-label="Move up">↑</button><button class="x" type="button" data-mv="${i}:1" aria-label="Move down">↓</button><button class="x" type="button" data-delstep="${i}" aria-label="Remove step">×</button></div></div>`).join('')}</div>
<button class="btn" type="button" data-act="addstep">+ Add step</button>
<label class="f" style="margin-top:18px">Kitchen notes<textarea class="in" data-d="notes" style="min-height:70px">${esc(d.notes)}</textarea></label></section>
<aside class="rail" aria-live="polite"><h3>live costing</h3><div id="rail"></div><div class="btns"><button class="btn white" data-act="save">Save recipe</button><button class="btn" data-act="cancel" style="background:transparent;color:#fff;border-color:#ffffff55">Cancel</button></div></aside></div>`;
}
function edCosts(){
if(!draft)return;
draft.items.forEach(it=>{const ex=ING.find(x=>norm(x.name)===norm(it.name));it.ingId=ex?ex.id:'';});
for(const k of ['dine','b2c','bulk'])(draft.pack[k]||[]).forEach(it=>{const ex=PKG.find(x=>norm(x.name)===norm(it.name));it.packId=ex?ex.id:''});
const c=cost(draft);
document.querySelectorAll('tr[data-pr]').forEach(tr=>{const [k,i]=tr.dataset.pr.split(':'),row=(k==='b2c'?c.pC:k==='dine'?c.pD:c.pB).rows[+i];if(!row)return;tr.querySelector('.rc').innerHTML=row.k?esc(inr(row.c)):(row.name||'').trim()?'<span class="flag bad">Not in list</span>':'–'});
const pt=$('#packTot');if(pt)pt.textContent=`Dine-in ${c.packD?inr(c.packD):'no packaging'} · Takeaway ${c.actualT?inr(c.packC):'packaging % allowance'} · B2B ${c.bm==='off'?'no packaging':c.bm==='bulk'?inr(c.packB):c.actualT?inr(c.packB):'packaging % allowance'} per piece`;
document.querySelectorAll('tr[data-row]').forEach(tr=>{const i=+tr.dataset.row,l=c.lines[i];if(!l)return;
tr.querySelector('.rc').textContent=l.flag&&l.flag!=='No price'?'–':inr(l.c);
const f=tr.querySelector('.cellflag');const it=draft.items[i];
if(!l.ing&&it.name.trim()){const sug=match(it.name);f.innerHTML=` <span class="flag bad">Not in list</span> ${sug?`<button class="btn sm" type="button" data-use="${i}">Use ${esc(sug.name)}</button>`:''} <button class="btn sm" type="button" data-addfrom="${i}">Add to list</button>`}
else f.innerHTML=l.flag?` <span class="flag">${esc(l.flag)}</span>`:''});
const u=esc(isW(draft)?c.uLabel:(draft.unitName||'unit'));
const bySize=isW(draft)?`<p style="margin:14px 0 4px;opacity:.8">By size (dine-in · takeaway)</p>${sizesOf(draft).map(z=>{const x=cost(draft,S,z);return `<div class="row"><span>${esc(wfmt(z))}</span><b>${isFinite(x.raw)?inr(x.ch.dine.price,0)+' · '+inr(x.ch.take.price,0):'–'}</b></div>`}).join('')}`:'';
$('#rail').innerHTML=`<div class="row"><span>Ingredients / batch</span><b>${inr(c.batch)}</b></div><div class="row"><span>Food cost / ${u} (+${pc(num(S.buffer))})</span><b>${inr(c.food)}</b></div><div class="row"><span>Full cost / ${u}</span><b>${isFinite(c.total)?inr(c.total):'–'}</b></div>
<p style="margin:14px 0 0;opacity:.8">Dine-in rate</p><div class="big">${isFinite(c.raw)?inr(c.ch.dine.price,0):'–'}</div>
<div class="row"><span>Takeaway (${inr(c.packC||0)} pack)</span><b>${isFinite(c.raw)?inr(c.ch.take.price,0):'–'}</b></div>
<div class="row"><span>B2B</span><b>${isFinite(c.raw)?inr(c.ch.b2b.price,0):'–'}</b></div><div class="row"><span>Swiggy</span><b>${isFinite(c.raw)?inr(c.ch.sw.price,0):'–'}</b></div><div class="row"><span>ROI (dine-in)</span><b>${isFinite(c.raw)&&c.total?pc(c.ch.dine.profit/c.D.total*100):'–'}</b></div>
${bySize}
${c.warn.length?`<p style="margin:10px 0 0;color:#f6c6ca;font-size:14px">${c.warn.length} item${c.warn.length>1?'s':''} to check before the price is final.</p>`:''}`;
}
function openEdit(r){
draft=r?{...structuredClone(r),items:(r.items||[]).map(it=>({...it,name:IM[it.ingId]?.name||it.name||''})),sop:[...(r.sop||[])]}:{id:'',name:'',cat:'',yieldType:'pcs',yield:40,unitName:'cookie',sizes:'',portion:'',items:[],sop:[],notes:''};
const pk=structuredClone(draft.pack||{});for(const k of ['dine','b2c','bulk'])pk[k]=(pk[k]||[]).map(it=>({...it,name:PM[it.packId]?.name||it.name||''}));draft.pack={b2bMode:pk.b2bMode||'same',bulkPer:pk.bulkPer||12,dine:pk.dine,b2c:pk.b2c,bulk:pk.bulk};
impMsg='';view='edit';document.querySelectorAll('nav a').forEach(a=>a.removeAttribute('aria-current'));render();window.scrollTo(0,0);
}
async function saveDraft(){
const d=draft;if(!d.name.trim()){toast('Give the recipe a name first.');document.querySelector('[data-d=name]')?.focus();return}
const items=d.items.filter(it=>it.name.trim()).map(it=>{const ex=ING.find(x=>norm(x.name)===norm(it.name));return {section:it.section||'Main',ingId:ex?ex.id:'',name:it.name.trim(),qty:num(it.qty),unit:it.unit}});
const id=d.id||newId('rec');
const pl=l=>(l||[]).filter(x=>(x.name||'').trim()).map(x=>{const ex=PKG.find(k=>norm(k.name)===norm(x.name));return {packId:ex?ex.id:'',name:x.name.trim(),qty:num(x.qty)||1}});
const pack={dine:pl(d.pack.dine),b2c:pl(d.pack.b2c),b2bMode:d.pack.b2bMode,bulk:pl(d.pack.bulk),bulkPer:Math.max(1,Math.round(num(d.pack.bulkPer))||1)};
const ok=await put('recipes',id,{pack,name:d.name.trim(),cat:(d.cat||'').trim(),...(isW(d)?{yieldType:'weight',yield:Math.max(1,num(d.yield)),sizes:sizesOf(d)}:{yieldType:'pcs',yield:Math.max(1,Math.round(num(d.yield))||1)}),unitName:(d.unitName||'').trim()||(isW(d)?'':'pc'),portion:(d.portion||'').trim(),items,sop:d.sop.map(s=>s.trim()).filter(Boolean),notes:(d.notes||'').trim(),updated:new Date().toISOString()});
if(MODE==='api'&&!ok)return;
sel=id;draft=null;location.hash='#recipes';setView('recipes');toast('Saved! Fresh out of the oven.');
setTimeout(()=>document.getElementById('card')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}),60);
}
function applyParse(text){
const p=parse(text);if(!p.items.length&&!p.sop.length){impMsg='Couldn’t spot any ingredients or steps. Put one ingredient per line, like “Butter 700 g”.';render();return}
const d=draft;if(p.name&&!d.name)d.name=p.name;if(p.yield)d.yield=p.yield;if(p.portion&&!d.portion)d.portion=p.portion+' each';
let un=0;d.items=p.items.map(it=>{const m=match(it.name);if(!m)un++;return {section:it.section,name:m?m.name:it.name,qty:it.qty,unit:it.unit}});
if(p.sop.length)d.sop=p.sop;
impMsg=`Found ${p.items.length} ingredients and ${p.sop.length} SOP steps${un?`; ${un} not on your list yet (marked below)`:''}. Check the quantities, then save.`;render();
}
function csv(r){const c=cost(r),q=v=>`"${String(v).replace(/"/g,'""')}"`;
const L=[['Recipe',r.name],['Yield',c.W?wfmt(num(r.yield))+' batch, costed per '+c.uLabel+' ('+(+c.y.toFixed(3))+' per batch)':c.y+' '+(r.unitName||'pc')],...(c.W?[['Size','Food cost','Dine-in','Takeaway','B2B','Swiggy'],...sizesOf(r).map(z=>{const x=cost(r,S,z);return [wfmt(z),x.food.toFixed(2),x.ch.dine.price,x.ch.take.price,x.ch.b2b.price,x.ch.sw.price]})]:[]),[],['Part','Ingredient','Qty','Unit','Batch cost','Per unit'],...c.lines.map(l=>[l.section,l.ing?.name||l.name,l.qty,l.unit,l.c.toFixed(2),(l.c/c.y).toFixed(2)]),[],['Ingredient total','','','',c.batch.toFixed(2),c.unit.toFixed(2)],['Food cost incl. buffer','','','',(c.food*c.y).toFixed(2),c.food.toFixed(2)],['Full cost per unit, dine-in','','','','',c.D.total.toFixed(2)],['Takeaway packaging per unit','','','','',(c.actualT?c.packC:0).toFixed(2)],['Full cost per unit, takeaway','','','','',c.T.total.toFixed(2)],[],['Channel','Price','Net received','Cost','Profit','ROI %'],
...[['Dine-in','dine'],['Takeaway','take'],['B2B','b2b'],['Swiggy','sw']].map(([n,k])=>{const x=c.ch[k];return [n,x.price,x.net.toFixed(2),x.cost.toFixed(2),x.profit.toFixed(2),(x.profit/x.cost*100).toFixed(1)]}),[],['SOP'],...(r.sop||[]).map((s,i)=>[i+1,s])];
return L.map(r=>r.map(q).join(',')).join('\n');
}
function exportCsv(r){const name=(r.name||'recipe').replace(/[^\w\- ]+/g,'')+' costing.csv',data=csv(r);
if(MODE==='api'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/csv'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);return}
if(dl){dl.save({filename:name,data}).catch(()=>toast('Download was not saved.'));return}
navigator.clipboard?.writeText(data).then(()=>toast('Costing copied. Paste it into a sheet.'),()=>toast('Could not copy.'));
}

/* ---------- menu cards (PDF) ---------- */
const LIBS=['https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js','https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'];
const loadJs=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('Couldn’t load the PDF maker. Check your internet and try again.'));document.head.appendChild(s)});
const pdfLibs=async()=>{if(!window.html2canvas)await loadJs(LIBS[0]);if(!window.jspdf)await loadJs(LIBS[1])};
const MTYPES={b2c:{name:'Customer menu',file:'Menu',sub:'menu',blurb:'Dine-in and takeaway prices side by side, for the counter.'},
b2b:{name:'B2B rate card',file:'B2B rate card',sub:'b2b rate card',blurb:'Trade rates per piece, with your bulk-order discounts.'},
pp:{name:'Per-piece rate card',file:'Per-piece rates',sub:'per-piece rates',blurb:'Dine-in, takeaway, B2B and Swiggy price per piece.'}};
function menuDialog(only){
if(!REC.length){toast('Add a recipe first.');return}
const pick=only?[only]:REC.map(r=>r.id);
ask(`<h3>menu card pdf</h3><p class="muted" style="margin:0">Prices come straight from your latest recipes and settings. Each card downloads as its own PDF.</p>
<div class="mopts">${Object.entries(MTYPES).map(([k,t],i)=>`<label class="mopt"><input type="checkbox" name="t" value="${k}" ${i===0?'checked':''}><span><b>${t.name}</b><small>${t.blurb}</small></span></label>`).join('')}</div>
<b style="font-size:15px">Recipes on the card</b>
<div class="mlist">${REC.map(r=>`<label><input type="checkbox" name="r" value="${esc(r.id)}" ${pick.includes(r.id)?'checked':''}>${esc(r.name)} <span class="muted">${esc(r.cat||'')}</span></label>`).join('')}</div>
<label class="f">Footnote<input class="in" name="note" value="${esc(S.menuNote??'')}"></label>
<div class="acts"><button class="btn" value="no" formnovalidate>Cancel</button><button class="btn pri" value="ok">Download PDF</button></div>`,
async fd=>{const types=fd.getAll('t'),ids=fd.getAll('r');
if(!types.length){toast('Pick at least one card.');return false}
if(!ids.length){toast('Pick at least one recipe.');return false}
const btn=$('#dlgForm').querySelector('button.pri');btn.disabled=true;btn.textContent='Baking your PDF…';
try{await pdfLibs();for(const t of types){await buildMenu(t,REC.filter(r=>ids.includes(r.id)),String(fd.get('note')||''))}}
catch(e){toast(e.message||'Couldn’t make the PDF. Try again?');btn.disabled=false;btn.textContent='Download PDF';return false}
});
}
function menuRows(type,recs){
const groups={};for(const r of recs){const k=(r.cat||'Others').trim()||'Others';const g=(groups[k]=groups[k]||[]);if(isW(r))for(const z of sizesOf(r))g.push({r:{...r,name:`${r.name||''} (${wfmt(z)})`},c:cost(r,S,z)});else g.push({r,c:cost(r)})}
const out=[];for(const [cat,list] of Object.entries(groups).sort((a,b)=>a[0].localeCompare(b[0]))){out.push({cat});for(const x of list.sort((a,b)=>(a.r.name||'').localeCompare(b.r.name||'')))out.push(x)}
return out;
}
function menuPage(type,rows,pg,pages,note){
const B='#79121a',C='#461318',M='#7d5a5e',L='#eadfd9';
const tiers=tiersOf();const t=MTYPES[type];
const money=n=>isFinite(n)?'₹'+Math.round(n).toLocaleString('en-IN'):'–';
const head=type==='b2b'?`<tr><th style="text-align:left">Item</th><th>Rate</th>${tiers.map(x=>`<th>${x.min}+ pcs<br><span style="font-weight:400;color:${M}">${pc(x.pct).replace('.0','')} off</span></th>`).join('')}</tr>`:type==='pp'?`<tr><th style="text-align:left">Item</th><th>Dine-in</th><th>Takeaway</th><th>B2B</th><th>Swiggy</th></tr>`:'';
const th=`style="font:600 13px Outfit,sans-serif;color:${M};padding:8px 10px;border-bottom:2px solid ${B};text-align:right"`;
const body=rows.map(x=>{
if(x.cat)return type==='b2c'?`<div style="display:flex;align-items:center;gap:12px;margin:22px 0 8px"><img src="${iconFor({cat:x.cat})}" style="width:34px;height:34px;object-fit:contain"><div style="font:700 26px Mali,cursive;color:${B}">${esc(x.cat.toLowerCase())}</div><div style="flex:1;height:2px;background:${L}"></div></div>`
:`<tr><td colspan="${type==='b2b'?2+tiers.length:5}" style="padding:18px 10px 6px;font:700 20px Mali,cursive;color:${B}">${esc(x.cat.toLowerCase())}</td></tr>`;
const r=x.r,c=x.c,u=esc(c.uLabel);
if(type==='b2c')return `<div style="display:flex;align-items:baseline;gap:10px;padding:9px 0"><div style="min-width:0"><div style="font:600 19px Outfit,sans-serif;color:${C}">${esc(r.name)}</div>${r.portion?`<div style="font:400 13.5px Outfit,sans-serif;color:${M};margin-top:2px">${esc(r.portion)}</div>`:''}</div><div style="flex:1;border-bottom:2px dotted ${L};transform:translateY(-6px)"></div><div style="display:flex;gap:18px;text-align:right;white-space:nowrap"><div><div style="font:700 24px Mali,cursive;color:${B}">${money(c.ch.dine.price)}</div><div style="font:400 12px Outfit,sans-serif;color:${M}">dine-in</div></div><div><div style="font:700 24px Mali,cursive;color:${C}">${money(c.ch.take.price)}</div><div style="font:400 12px Outfit,sans-serif;color:${M}">takeaway</div></div></div></div>`;
const td=`style="padding:10px;border-bottom:1px solid ${L};text-align:right;font:600 16px Outfit,sans-serif;color:${C};white-space:nowrap"`;
const name=`<td style="padding:10px;border-bottom:1px solid ${L};font:600 16px Outfit,sans-serif;color:${C}">${esc(r.name)}<div style="font:400 12.5px Outfit,sans-serif;color:${M}">per ${u}${r.portion?' · '+esc(r.portion):''}</div></td>`;
if(type==='b2b')return `<tr>${name}<td ${td}>${money(c.ch.b2b.price)}</td>${c.ch.b2b.tiers.map(z=>`<td ${td}>${money(z.price)}</td>`).join('')}${tiers.length>c.ch.b2b.tiers.length?'<td></td>'.repeat(tiers.length-c.ch.b2b.tiers.length):''}</tr>`;
return `<tr>${name}<td ${td}>${money(c.ch.dine.price)}</td><td ${td}>${money(c.ch.take.price)}</td><td ${td}>${money(c.ch.b2b.price)}</td><td ${td}>${money(c.ch.sw.price)}</td></tr>`;
}).join('');
const date=new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});
return `<div style="width:794px;height:1123px;background:#fff;position:relative;overflow:hidden;font-family:Outfit,sans-serif">
<div style="background:${B};color:#fff;padding:38px 48px 30px;display:flex;justify-content:space-between;align-items:flex-end">
<div><img src="${IMG.logoW}" style="width:250px;height:61px;display:block"><div style="font:600 16px Mali,cursive;margin-top:6px;opacity:.9;letter-spacing:.5px">comfort dessert bar</div></div>
<div style="text-align:right"><div style="font:700 44px Mali,cursive;line-height:1">${t.sub}</div><div style="font:400 14px Outfit,sans-serif;opacity:.85;margin-top:8px">Rates from ${esc(date)}</div></div></div>
<div style="padding:${type==='b2c'?'14px':'26px'} 48px 0">
${type==='b2b'&&tiers.length?`<div style="font:400 14px Outfit,sans-serif;color:${M};margin-bottom:6px">Bulk discounts apply per order: ${tiers.map(x=>`${x.min}+ pieces, ${pc(x.pct).replace('.0','')} off`).join(' · ')}.</div>`:''}
${type==='pp'?`<div style="font:400 14px Outfit,sans-serif;color:${M};margin-bottom:6px">All prices are per piece. Takeaway includes packaging.</div>`:''}${type==='b2c'?`<div style="font:400 14px Outfit,sans-serif;color:${M};margin:10px 0 0">Prices per piece. Takeaway includes packaging.</div>`:''}
${type==='b2c'?body:`<table style="width:100%;border-collapse:collapse"><thead>${head.replace(/<th>/g,'<th '+th+'>').replace(/<th style="text-align:left">/g,'<th '+th.replace('text-align:right','text-align:left')+'>')}</thead><tbody>${body}</tbody></table>`}
</div>
<div style="position:absolute;left:48px;right:48px;bottom:30px;border-top:2px solid ${B};padding-top:12px;display:flex;justify-content:space-between;align-items:center;font:400 13px Outfit,sans-serif;color:${M}">
<span>${esc(note)}</span><span style="font:600 15px Mali,cursive;color:${B}">a warm little reason to smile</span><span>${pages>1?`page ${pg} of ${pages}`:''}</span></div>
${pg===pages?`<img src="${IMG.arm}" style="position:absolute;right:40px;bottom:70px;width:170px;opacity:.95">`:''}
</div>`;
}
async function buildMenu(type,recs,note){
const rows=menuRows(type,recs),per=type==='b2c'?12:15,pages=[];let cur=[];
for(const x of rows){if(cur.length>=per||(x.cat&&cur.length>=per-1)){pages.push(cur);cur=[]}cur.push(x)}
if(cur.length)pages.push(cur);
const host=document.createElement('div');host.style.cssText='position:fixed;left:-10000px;top:0;z-index:-1';document.body.appendChild(host);
try{
if(document.fonts?.ready)await document.fonts.ready;
const {jsPDF}=window.jspdf;const doc=new jsPDF({unit:'pt',format:'a4',compress:true});
for(let i=0;i<pages.length;i++){
host.innerHTML=menuPage(type,pages[i],i+1,pages.length,note);
await Promise.all([...host.querySelectorAll('img')].map(im=>im.complete?0:new Promise(r=>{im.onload=im.onerror=r})));
const cv=await html2canvas(host.firstElementChild,{scale:2,backgroundColor:'#ffffff',logging:false});
if(i)doc.addPage();doc.addImage(cv.toDataURL('image/jpeg',0.92),'JPEG',0,0,595.28,841.89);
}
const name=`Winnies ${MTYPES[type].file} ${new Date().toISOString().slice(0,10)}.pdf`;
if(MODE==='api')doc.save(name);
else if(dl){try{await dl.save({filename:name,data:doc.output('blob')});toast(`${MTYPES[type].name} saved.`)}catch(e){if(e&&e.code!=='declined')throw new Error('Couldn’t save the PDF here.')}}
else{throw new Error('Downloads aren’t available in this view.')}
if(MODE==='api')toast(`${MTYPES[type].name} downloaded.`);
}finally{host.remove()}
}

/* ---------- packaging, vendors, recipe book ---------- */
function costSplit(c,u){
if(!isFinite(c.raw))return '';
const D=c.D,T=c.T,f=n=>inr(n),pi=(l,k)=>l.rows.map(r=>`<tr class="sub"><td>· ${esc(r.k?.name||r.name)} × ${esc(+num(r.qty).toFixed(2))}</td><td class="r">${k==='d'?f(r.c):'–'}</td><td class="r">${k==='t'?f(r.c):'–'}</td></tr>`).join('');
const pkRow=T.heads.find(h=>/packag/i.test(h.n||''));
return `<details class="oh" open><summary>Cost split per ${u}: dine-in ${f(D.total)} · takeaway ${f(T.total)}</summary><div class="scroll"><table class="csplit"><thead><tr><th>Cost head</th><th class="r">Dine-in</th><th class="r">Takeaway</th></tr></thead><tbody>
<tr><td>Food cost</td><td class="r">${f(c.food)}</td><td class="r">${f(c.food)}</td></tr>
<tr class="grp"><td>Packaging & serving</td><td class="r">${f(c.packD)}</td><td class="r">${c.actualT?f(c.packC):pkRow?f(pkRow.v)+' <span class="muted">(%)</span>':f(0)}</td></tr>
${pi(c.pD,'d')}${pi(c.pC,'t')}
${D.heads.map((h,i)=>/packag/i.test(h.n||'')?'':`<tr><td>${esc(h.n)} <span class="muted">${pc(num(h.p))}</span></td><td class="r">${f(h.v)}</td><td class="r">${f(T.heads[i].v)}</td></tr>`).join('')}
<tr class="tot"><td>Total cost</td><td class="r">${f(D.total)}</td><td class="r">${f(T.total)}</td></tr>
<tr class="big"><td>Rate</td><td class="r">${inr(c.ch.dine.price,0)}</td><td class="r">${inr(c.ch.take.price,0)}</td></tr>
<tr><td>Net profit</td><td class="r ${c.ch.dine.profit<0?'neg':''}">${f(c.ch.dine.profit)} <span class="muted">${pc(c.ch.dine.profit/c.ch.dine.price*100)}</span></td><td class="r ${c.ch.take.profit<0?'neg':''}">${f(c.ch.take.profit)} <span class="muted">${pc(c.ch.take.profit/c.ch.take.price*100)}</span></td></tr>
<tr><td>Takeaway costs more by</td><td></td><td class="r">${f(T.total-D.total)} · rate +${inr(c.ch.take.price-c.ch.dine.price,0)}</td></tr>
</tbody></table></div></details>`;
}
function packBlock(c,u){
const pkHead=S.heads.find(h=>/packag/i.test(h.n||''));
if(!c.actual)return `<div class="packbox"><h4>packaging</h4><p class="hint" style="margin:0">Dine-in: no packaging. Takeaway: the ${pkHead?pc(num(pkHead.p))+' ':''}packaging allowance from Cost settings. Edit the recipe to list the actual takeaway packing items instead.</p></div>`;
const row=(r,per)=>`<tr><td>${esc(r.k?.name||r.name)} ${r.k?'':'<span class="flag bad">Not in list</span>'}</td><td class="r">${esc(+num(r.qty).toFixed(2))}${per?` per ${per} pcs`:''}</td><td class="r">${r.k?inr(pkRate(r.k)):'–'}</td><td class="r">${inr(per?r.c/per:r.c)}</td></tr>`;
return `<div class="packbox"><h4>packaging per ${u}</h4><div class="scroll"><table class="stack"><thead><tr><th>Item</th><th class="r">Qty</th><th class="r">Rate</th><th class="r">Per ${u}</th></tr></thead><tbody>
${c.pD.rows.length?`<tr><td colspan="4" style="font-weight:600">Dine-in serving items</td></tr>${c.pD.rows.map(r=>row(r)).join('')}`:''}
<tr class="tot"><td colspan="3">Dine-in</td><td class="r">${c.packD?inr(c.packD):'No packaging'}</td></tr>
<tr><td colspan="4" style="padding-top:12px;font-weight:600">Takeaway packing items</td></tr>${c.pC.rows.map(r=>row(r)).join('')||`<tr><td colspan="4" class="muted">None listed: using the ${pkHead?pc(num(pkHead.p))+' ':''}packaging allowance</td></tr>`}
<tr class="tot"><td colspan="3">Takeaway and Swiggy</td><td class="r">${c.actualT?inr(c.packC):'Allowance %'}</td></tr>
${c.bm==='bulk'?`<tr><td colspan="4" style="padding-top:12px;font-weight:600">B2B bulk pack (holds ${c.per} pcs)</td></tr>${c.pB.rows.map(r=>row(r,c.per)).join('')}`:''}
<tr class="tot"><td colspan="3">B2B packaging</td><td class="r">${c.bm==='off'?'Off':inr(c.packB)}</td></tr></tbody></table></div>
<p class="hint" style="margin:6px 0 0">${c.actualT?`Listed items replace the ${pkHead?pc(num(pkHead.p))+' ':''}packaging allowance for takeaway.`:''} Dine-in never carries the packaging %.</p></div>`;
}
function packEditor(d){
const P=d.pack,rows=k=>(P[k]||[]).map((it,i)=>`<tr data-pr="${k}:${i}"><td><input class="in" data-pk="name" list="pkgs" value="${esc(it.name)}" aria-label="Packing item" style="min-width:160px"></td><td><input class="in num" style="width:86px" data-pk="qty" inputmode="decimal" value="${esc(it.qty)}" aria-label="Quantity"></td><td class="r rc">–</td><td><button class="x" type="button" data-delpk="${k}:${i}" aria-label="Remove">×</button></td></tr>`).join('');
const tbl=(k,q)=>`<div class="scroll"><table class="etab stack"><thead><tr><th>Packing item</th><th class="r">${q}</th><th class="r">Cost</th><th></th></tr></thead><tbody>${rows(k)}</tbody></table></div><button class="btn sm" type="button" data-addpk="${k}" style="margin-top:6px">+ Add packing item</button>`;
return `<h3 style="margin-top:22px">packaging</h3>
<p class="hint" style="margin:-4px 0 8px">Dine-in and takeaway are priced separately. Dine-in carries no packaging. ${PKG.length?'':'<a href="#packaging">Add packing items first.</a>'}</p>
<b style="display:block;margin-top:6px">Takeaway packaging</b><p class="hint" style="margin:2px 0 6px">What one piece goes out in (butter paper, box, sticker…). Replaces the packaging % for takeaway and Swiggy. Leave empty to keep the %.</p>
${tbl('b2c','Qty per piece')}
<b style="display:block;margin-top:14px">Dine-in serving items <span class="muted" style="font-weight:400">(optional)</span></b><p class="hint" style="margin:2px 0 6px">Only disposables used at the table, like a tissue or wooden fork. Leave empty if served on a plate.</p>
${tbl('dine','Qty per piece')}
<b style="display:block;margin-top:14px">B2B packaging</b>
<div class="seg">${[['same','Same as B2C'],['off','No packaging'],['bulk','Bulk pack']].map(([v,l])=>`<label><input type="radio" name="pmode" data-pmode value="${v}" ${P.b2bMode===v?'checked':''}>${l}</label>`).join('')}</div>
${P.b2bMode==='bulk'?`<label class="f" style="max-width:220px">Pieces per bulk pack<input class="in num" data-pper value="${esc(P.bulkPer)}" inputmode="numeric"></label>${tbl('bulk','Qty per bulk pack')}`:''}
<p class="hint" id="packTot" style="margin:8px 0 0"></p>`;
}
function pkgForm(pre={}){
ask(`<h3>${pre.id?'Edit':'Add'} packing item</h3>
<label class="f">Name<input class="in" name="name" required value="${esc(pre.name)}" placeholder="Butter paper, cookie box, sticker…"></label>
<div class="two"><label class="f">Pieces in a pack<input class="in num" name="packQty" inputmode="numeric" required value="${esc(pre.packQty??1)}"></label><label class="f">Pack price (₹)<input class="in num" name="price" inputmode="decimal" value="${esc(pre.price??'')}"></label></div>
<label class="f">Vendor<input class="in" name="vendor" list="vens" value="${esc(pre.vendor)}"></label><datalist id="vens">${VEN.map(v=>`<option value="${esc(v.name)}">`).join('')}</datalist>
<div class="acts"><button class="btn" value="no" formnovalidate>Cancel</button><button class="btn pri" value="ok">Save item</button></div>`,
fd=>{const name=String(fd.get('name')).trim();if(!name)return false;
if(PKG.find(i=>norm(i.name)===norm(name)&&i.id!==pre.id)){toast(`${name} is already in Packaging.`);return false}
const id=pre.id||newId('pkg');put('packaging',id,{name,packQty:Math.max(1,num(fd.get('packQty'))||1),price:num(fd.get('price')),vendor:String(fd.get('vendor')||'').trim(),updated:new Date().toISOString().slice(0,10)}).then(ok=>ok&&toast(`${name} saved.`))})}
function vPkg(){
if(!live)return '<p class="muted">Warming up the oven…</p>';
const used={};REC.forEach(r=>{const P=r.pack||{};[...(P.dine||[]),...(P.b2c||[]),...(P.bulk||[])].forEach(i=>{used[i.packId]=(used[i.packId]||new Set()).add(r.name)})});
const list=PKG.filter(i=>!pq||norm(i.name+' '+(i.vendor||'')).includes(norm(pq))),dis=canWrite?'':'disabled';
return `<section class="panel"><div class="ph"><h2>packaging</h2><input class="search" id="pq" type="search" placeholder="Search packaging" value="${esc(pq)}" aria-label="Search packaging">${canWrite?'<button class="btn pri" data-act="addpkg">+ Add packing item</button>':''}</div>
<p class="hint" style="margin:-4px 0 12px">Boxes, butter paper, bags, stickers and so on. Add them to a recipe and its price follows these rates; change a rate here and every recipe using it is re-priced.</p>
${PKG.length?`<div class="scroll"><table class="stack" id="ptab"><thead><tr><th>Item</th><th class="r">Pieces in pack</th><th class="r">Pack price ₹</th><th class="r">Per piece</th><th>Vendor</th><th>Used in</th><th>Updated</th><th></th></tr></thead><tbody>
${list.map(i=>`<tr data-pkg="${esc(i.id)}"><td><input class="in" data-pf="name" value="${esc(i.name)}" aria-label="Name" ${dis}></td><td><input class="in num" style="width:100px" data-pf="packQty" inputmode="numeric" value="${esc(i.packQty)}" aria-label="Pieces in pack" ${dis}></td><td><input class="in num ${num(i.price)?'':'bad'}" style="width:110px" data-pf="price" inputmode="decimal" value="${esc(i.price)}" aria-label="Pack price" ${dis}></td><td class="r">${num(i.price)?inr(pkRate(i)):'<span class="flag">No price</span>'}</td><td><input class="in" style="min-width:120px" data-pf="vendor" list="vens2" value="${esc(i.vendor||'')}" aria-label="Vendor" ${dis}></td><td class="muted" style="font-size:14px">${used[i.id]?esc([...used[i.id]].join(', ')):'–'}</td><td class="muted" style="font-size:13px;white-space:nowrap">${i.updatedBy?esc(i.updatedBy)+'<br>':''}${esc(i.updatedAt?day(i.updatedAt):i.updated?day(i.updated):'')}</td><td>${canWrite?`<button class="x" data-delpkg="${esc(i.id)}" aria-label="Delete ${esc(i.name)}">×</button>`:''}</td></tr>`).join('')||`<tr><td colspan="8" class="empty">Nothing called “${esc(pq)}”.</td></tr>`}</tbody></table></div><datalist id="vens2">${VEN.map(v=>`<option value="${esc(v.name)}">`).join('')}</datalist>`
:`<div class="empty"><img class="ico" src="${IMG.cup}" alt="" style="width:90px"><b>No packing items yet</b>Add your boxes, butter paper and stickers with the price you pay per pack.</div>`}</section>`;
}
function venForm(pre={}){
ask(`<h3>${pre.id?'Edit':'Add'} vendor</h3>
<label class="f">Vendor / shop name<input class="in" name="name" required value="${esc(pre.name)}"></label>
<div class="two"><label class="f">Phone<input class="in" name="phone" type="tel" inputmode="tel" required value="${esc(pre.phone)}" placeholder="98xxxxxxxx"></label><label class="f">Other phone<input class="in" name="phone2" type="tel" inputmode="tel" value="${esc(pre.phone2)}"></label></div>
<div class="two"><label class="f">Contact person<input class="in" name="contact" value="${esc(pre.contact)}"></label><label class="f">Category<input class="in" name="cat" list="vcats" value="${esc(pre.cat)}" placeholder="Dairy, Chocolate, Packaging…"></label></div>
<datalist id="vcats">${[...new Set(['Dairy','Chocolate','Flour & sugar','Nuts & fruits','Packaging',...VEN.map(v=>v.cat).filter(Boolean)])].map(c=>`<option value="${esc(c)}">`).join('')}</datalist>
<label class="f">What they supply<input class="in" name="supplies" value="${esc(pre.supplies)}" placeholder="Butter, Amul cream, cheese"></label>
<label class="f">Notes<textarea class="in" name="notes" style="min-height:70px" placeholder="Address, delivery days, payment terms…">${esc(pre.notes)}</textarea></label>
<div class="acts"><button class="btn" value="no" formnovalidate>Cancel</button><button class="btn pri" value="ok">Save vendor</button></div>`,
fd=>{const g=k=>String(fd.get(k)||'').trim(),name=g('name');if(!name||!g('phone'))return false;
const id=pre.id||newId('ven');put('vendors',id,{name,phone:g('phone'),phone2:g('phone2'),contact:g('contact'),cat:g('cat'),supplies:g('supplies'),notes:g('notes')}).then(ok=>ok&&toast(`${name} saved.`))})}
const telHref=p=>'tel:'+String(p||'').replace(/[^\d+]/g,'');
function vVen(){
if(!live)return '<p class="muted">Warming up the oven…</p>';
const list=VEN.filter(v=>!vq||norm([v.name,v.contact,v.cat,v.supplies,v.phone].join(' ')).includes(norm(vq)));
const groups={};list.forEach(v=>{const k=v.cat||'Other';(groups[k]=groups[k]||[]).push(v)});
return `<section class="panel"><div class="ph"><h2>vendors</h2><input class="search" id="vq" type="search" placeholder="Search name, item or number" value="${esc(vq)}" aria-label="Search vendors">${canWrite?'<button class="btn pri" data-act="addven">+ Add vendor</button>':''}</div>
${VEN.length?Object.entries(groups).sort((a,b)=>a[0].localeCompare(b[0])).map(([g,vs])=>`<h3 style="margin-top:12px">${esc(g.toLowerCase())}</h3><div class="scroll"><table class="stack"><thead><tr><th>Vendor</th><th>Phone</th><th>Contact</th><th>Supplies</th><th>Notes</th><th></th></tr></thead><tbody>
${vs.map(v=>`<tr><td><b>${esc(v.name)}</b></td><td><a class="tel" href="${esc(telHref(v.phone))}">${esc(v.phone)}</a>${v.phone2?`<br><a class="tel" href="${esc(telHref(v.phone2))}">${esc(v.phone2)}</a>`:''}</td><td>${esc(v.contact||'–')}</td><td>${esc(v.supplies||'–')}</td><td class="muted" style="font-size:14px;white-space:pre-wrap">${esc(v.notes||'')}</td><td style="white-space:nowrap"><button class="btn sm" data-copy="${esc(v.phone)}">Copy number</button>${canWrite?` <button class="btn sm" data-editven="${esc(v.id)}">Edit</button> <button class="x" data-delven="${esc(v.id)}" aria-label="Delete ${esc(v.name)}">×</button>`:''}</td></tr>`).join('')}</tbody></table></div>`).join('')||`<p class="muted">No vendor matches “${esc(vq)}”.</p>`
:`<div class="empty"><img class="ico" src="${IMG.croissant}" alt="" style="width:90px"><b>No vendors yet</b>Keep every supplier’s number in one place: dairy, chocolate, packaging and the rest.</div>`}</section>`;
}
const STATUSES=['Testing','Approved','Dropped'];
const stars=n=>n?'★'.repeat(Math.round(n))+'☆'.repeat(5-Math.round(n)):'';
const avgOf=t=>{const f=(t.feedback||[]).filter(x=>num(x.rating));return f.length?f.reduce((s,x)=>s+num(x.rating),0)/f.length:0};
function trialForm(pre={}){
ask(`<h3>${pre.id?'Edit trial':'New trial'}</h3>
<div class="two"><label class="f">Recipe name<input class="in" name="name" required value="${esc(pre.name)}" placeholder="Nutella brownie"></label><label class="f">Trial / version<input class="in" name="ver" value="${esc(pre.ver||'Trial 1')}"></label></div>
<div class="two"><label class="f">Date<input class="in" name="date" type="date" value="${esc(pre.date||new Date().toISOString().slice(0,10))}"></label><label class="f">Status<select class="in" name="status">${STATUSES.map(x=>`<option ${x===(pre.status||'Testing')?'selected':''}>${x}</option>`).join('')}</select></label></div>
<label class="f">Category<input class="in" name="cat" list="cats2" value="${esc(pre.cat)}"></label><datalist id="cats2">${[...new Set(['Cookies','Brownies','Cinnamon rolls','Coffee','Desserts',...REC.map(r=>r.cat).filter(Boolean)])].map(c=>`<option value="${esc(c)}">`).join('')}</datalist>
<label class="f">Recipe and SOP<textarea class="in" name="text" style="min-height:220px" placeholder="Ingredients, one per line (Maida 500g)&#10;…&#10;SOP&#10;01. Cream butter and sugar">${esc(pre.text)}</textarea></label>
<label class="f">What changed in this trial<textarea class="in" name="notes" style="min-height:70px" placeholder="Less sugar, baked 2 min longer…">${esc(pre.notes)}</textarea></label>
<div class="acts"><button class="btn" value="no" formnovalidate>Cancel</button><button class="btn pri" value="ok">Save trial</button></div>`,
fd=>{const g=k=>String(fd.get(k)||'').trim(),name=g('name');if(!name)return false;
const id=pre.id||newId('tri');put('trials',id,{...(pre.id?strip(pre):{feedback:[]}),name,ver:g('ver'),date:g('date'),status:g('status'),cat:g('cat'),text:String(fd.get('text')||''),notes:g('notes')}).then(ok=>{if(ok){bookSel=id;render();toast('Trial saved.')}})},true)}
function feedbackForm(t){
ask(`<h3>feedback on ${esc(t.name)}</h3>
<div class="two"><label class="f">Tasted by<input class="in" name="by" required value="${esc(me?.name||'')}"></label><label class="f">Date<input class="in" name="date" type="date" value="${new Date().toISOString().slice(0,10)}"></label></div>
<b style="font-size:15px">Rating</b><div class="seg">${[1,2,3,4,5].map(n=>`<label><input type="radio" name="rating" value="${n}" ${n===4?'checked':''}>${'★'.repeat(n)}</label>`).join('')}</div>
<label class="f">Comments<textarea class="in" name="text" style="min-height:90px" placeholder="Taste, texture, look, sweetness…"></textarea></label>
<div class="acts"><button class="btn" value="no" formnovalidate>Cancel</button><button class="btn pri" value="ok">Add feedback</button></div>`,
fd=>{const g=k=>String(fd.get(k)||'').trim();if(!g('by'))return false;
put('trials',t.id,{...strip(t),feedback:[...(t.feedback||[]),{by:g('by'),date:g('date'),rating:num(fd.get('rating')),text:g('text')}]}).then(ok=>ok&&toast('Feedback added.'))})}
function vBook(){
if(!live)return '<p class="muted">Warming up the oven…</p>';
const list=TRI.filter(t=>(bookF==='All'||t.status===bookF)&&(!vq||norm(t.name+' '+(t.cat||'')).includes(norm(vq))));
if(!bookSel||!TRI.find(t=>t.id===bookSel))bookSel=list[0]?.id||null;
const t=TRI.find(x=>x.id===bookSel);
return `<section class="panel"><div class="ph"><h2>recipe book</h2><input class="search" id="vq" type="search" placeholder="Search trials" value="${esc(vq)}" aria-label="Search trials">${canWrite?'<button class="btn pri" data-act="addtri">+ New trial</button>':''}</div>
<p class="hint" style="margin:-4px 0 12px">Trial recipes and SOPs with tasting feedback. When a trial is right, move it to Recipes to cost and price it.</p>
<div class="chips" style="margin-bottom:14px">${['All',...STATUSES].map(x=>`<button type="button" data-bf="${x}" aria-pressed="${bookF===x}">${x} <span class="muted">${x==='All'?TRI.length:TRI.filter(t=>t.status===x).length}</span></button>`).join('')}</div>
${TRI.length?`<div class="tcards">${list.map(x=>`<button class="tcard ${x.id===bookSel?'sel':''}" data-tri="${esc(x.id)}"><span><span class="st ${esc(x.status)}">${esc(x.status||'Testing')}</span> <small>${esc(x.ver||'')}</small></span><b>${esc(x.name)}</b><small>${esc(x.date?day(x.date):'')}${x.cat?' · '+esc(x.cat):''}</small><small><span class="stars">${stars(avgOf(x))}</span> ${(x.feedback||[]).length} feedback</small></button>`).join('')||'<p class="muted">Nothing here yet.</p>'}</div>`
:`<div class="empty"><img class="ico" src="${IMG.arm}" alt=""><b>No trials yet</b>Write down every test bake, what changed, and what people thought.</div>`}</section>
${t?`<section class="panel card"><div class="chead"><img class="ico" src="${iconFor(t)}" alt=""><div><h2>${esc(t.name)}</h2><div class="meta"><span class="st ${esc(t.status)}">${esc(t.status||'Testing')}</span> ${esc(t.ver||'')} · ${esc(t.date?day(t.date):'')}${t.cat?' · '+esc(t.cat):''}${t.updatedBy?' · by '+esc(t.updatedBy):''}</div></div>
<div class="acts">${canWrite?`<button class="btn sm pri" data-fb="${esc(t.id)}">Add feedback</button><button class="btn sm" data-edittri="${esc(t.id)}">Edit</button><button class="btn sm" data-duptri="${esc(t.id)}">Next trial</button><button class="btn sm" data-promote="${esc(t.id)}">Move to Recipes</button><button class="btn sm ghost danger" data-deltri="${esc(t.id)}">Delete</button>`:''}</div></div>
<div class="cols"><div><h3>recipe and sop</h3>${t.text?`<p class="pre">${esc(t.text)}</p>`:'<p class="muted">No recipe written yet.</p>'}${t.notes?`<h3 style="margin-top:16px">what changed</h3><p class="pre">${esc(t.notes)}</p>`:''}</div>
<div><h3>feedback ${avgOf(t)?`<span class="stars">${stars(avgOf(t))}</span> <small class="muted">${avgOf(t).toFixed(1)} from ${(t.feedback||[]).filter(f=>num(f.rating)).length}</small>`:''}</h3>${(t.feedback||[]).length?[...t.feedback].reverse().map((f,ri)=>{const i=t.feedback.length-1-ri;return `<div class="fb"><div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(f.by)}</b><span class="stars">${stars(num(f.rating))}</span></div><div class="muted" style="font-size:13px">${esc(f.date?day(f.date):'')}</div>${f.text?`<p style="margin:4px 0 0">${esc(f.text)}</p>`:''}${canWrite?`<button class="btn sm ghost danger" style="margin-top:4px" data-delfb="${esc(t.id)}:${i}">Remove</button>`:''}</div>`}).join(''):'<p class="muted">No feedback yet. Hand out a few and ask!</p>'}</div></div></section>`:''}`;
}
async function promote(t){
openEdit(null);draft.name=t.name;draft.cat=t.cat||'';draft.notes=`From ${t.ver||'trial'} (${t.date||''}) in the recipe book.`;
if((t.text||'').trim()){applyParse(t.text)}else render();
const ta=$('#paste');if(ta)ta.value=t.text||'';
toast('Trial copied into a new recipe. Check it, then save.');
}

/* ---------- kitchen stock & indents ---------- */
let IND=[],STK=[],stSub='indents',indDraft=null,stDate='',stDraft=null,stDirty=false,rFrom='',rTo='',stq='';
IMG.logoB=svg('logo','#79121a');
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const addDays=(s,n)=>{const d=new Date(s+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const q3=n=>String(+num(n).toFixed(3));
const ISTAT=['Requested','Approved','Issued'];
const blankIRow=()=>({key:'',name:'',unit:'',inHand:'',required:'',issued:'',price:'',purchase:''});
const purchaseOf=it=>it.purchase!==''&&it.purchase!=null?num(it.purchase):Math.max(0,num(it.required)-num(it.issued));
function stockItems(){return [...ING.map(i=>({key:'i:'+i.id,name:i.name,unit:i.packUnit||'kg',price:num(i.packQty)>0?num(i.price)/num(i.packQty):0,kind:'Ingredients'})),...PKG.map(p=>({key:'p:'+p.id,name:p.name,unit:'pc',price:pkRate(p),kind:'Packaging'}))]}
function findItem(name){const n=norm(name);return n?stockItems().find(x=>norm(x.name)===n)||null:null}
// Quantity the store issued to the kitchen for one item, on indents dated after `after` and up to `upto`.
function received(key,after,upto,skip){let s=0;for(const d of IND){if(d.id===skip)continue;const dt=d.date||'';if(dt<=after||(upto&&dt>upto))continue;for(const it of d.items||[])if(it.key===key)s+=num(it.issued)}return s}
// Latest physical count of one item before `date` (or on it, when incl).
function lastCount(key,date,incl){let b=null;for(const c of STK){const dt=c.date||c.id;if(incl?dt>date:dt>=date)continue;const v=c.counts?.[key];if(v==null||v==='')continue;if(!b||dt>b.date)b={date:dt,qty:num(v)}}return b}
function inHandAt(key,date,skip){const c=lastCount(key,date,true);return (c?c.qty:0)+received(key,c?c.date:'',date,skip)}
// Opening = last count before `from`; received since then; closing = last count up to `to`; used = opening + received - closing.
function firstCount(key,from,to){let b=null;for(const c of STK){const dt=c.date||c.id;if(dt<from||dt>to)continue;const v=c.counts?.[key];if(v==null||v==='')continue;if(!b||dt<b.date)b={date:dt,qty:num(v)}}return b}
// With no count before the range, the first count inside it serves as the opening.
function ledger(from,to,counts){return stockItems().map(x=>{let o=lastCount(x.key,from,false);if(!o&&!counts)o=firstCount(x.key,from,to);const open=o?o.qty:0,oD=o?o.date:'';
let cl=lastCount(x.key,to,true);if(cl&&cl.date<from)cl=null;
if(counts){const v=counts[x.key];cl=v==null||v===''?null:{date:to,qty:num(v)}}
const rec=received(x.key,oD,cl?cl.date:to);
return {...x,open,oD,hasO:!!o,rec,closing:cl?cl.qty:null,cD:cl?cl.date:'',expected:open+rec,used:cl&&o?open+rec-cl.qty:null}})}
function indTotals(d){let iv=0,pv=0;for(const it of d.items||[]){iv+=num(it.issued)*num(it.price);pv+=purchaseOf(it)*num(it.price)}return {iv,pv}}
function vStock(){
if(!live)return '<p class="muted">Warming up the oven…</p>';
const tabs=[['indents','Indents'],['daily','Daily stock count'],['range','Opening & closing (cumulative)']];
const body=stSub==='daily'?vDaily():stSub==='range'?vRange():indDraft?vIndEdit():vIndList();
return `<section class="panel" id="stockApp"><div class="ph"><h2>kitchen stock & indents</h2>${canWrite&&stSub==='indents'&&!indDraft?'<button class="btn pri" data-act="newind">+ New indent</button>':''}</div>
<div class="chips" style="margin-bottom:14px">${tabs.map(([k,l])=>`<button type="button" data-ssub="${k}" aria-pressed="${stSub===k}">${l}</button>`).join('')}</div>${body}</section>`;
}
function vIndList(){
if(!IND.length)return `<div class="empty"><img class="ico" src="${IMG.sundae}" alt=""><b>No indents yet</b>Raise an indent when the kitchen needs stock from the store. Quantities issued are added to kitchen stock as received.</div>`;
return `<p class="hint" style="margin:-4px 0 12px">Each indent follows the material indent form. Quantities issued by the store count as received in the kitchen stock.</p><div class="scroll"><table class="stack"><thead><tr><th>No.</th><th>Date</th><th>Dept.</th><th class="r">Items</th><th class="r">Issued value</th><th class="r">To purchase</th><th>Status</th><th></th></tr></thead><tbody>
${IND.map(d=>{const t=indTotals(d);return `<tr class="click" data-openind="${esc(d.id)}"><td><b>${esc(d.no)}</b></td><td>${esc(day(d.date))}</td><td>${esc(d.dept||'')}</td><td class="r">${(d.items||[]).length}</td><td class="r">${inr(t.iv)}</td><td class="r">${t.pv?inr(t.pv):'–'}</td><td><span class="st ${d.status==='Issued'?'Approved':d.status==='Approved'?'Testing':''}">${esc(d.status||'Requested')}</span></td><td style="white-space:nowrap"><button class="btn sm" data-indpdf="${esc(d.id)}">PDF</button>${canWrite?` <button class="x" data-delind="${esc(d.id)}" aria-label="Delete indent ${esc(d.no)}">×</button>`:''}</td></tr>`}).join('')}</tbody></table></div>`;
}
function vIndEdit(){const d=indDraft,dis=canWrite?'':'disabled';
return `<div class="fields" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">
<label class="f">Indent no.<input class="in" data-ind="no" value="${esc(d.no)}" ${dis}></label>
<label class="f">Date<input class="in" type="date" data-ind="date" value="${esc(d.date)}" ${dis}></label>
<label class="f">Dept.<input class="in" data-ind="dept" list="depts" value="${esc(d.dept)}" ${dis}></label>
<label class="f">Status<select class="in" data-ind="status" ${dis}>${ISTAT.map(s=>`<option ${s===d.status?'selected':''}>${s}</option>`).join('')}</select></label></div>
<datalist id="depts"><option value="Kitchen"><option value="Bakery"><option value="Pastry"><option value="Service"></datalist>
<datalist id="stkitems">${stockItems().map(x=>`<option value="${esc(x.name)}">`).join('')}</datalist>
<div class="scroll" style="margin-top:12px"><table class="etab stack" id="indTab"><thead><tr><th>S.No.</th><th>Item description</th><th>Unit</th><th class="r">Stock in hand</th><th class="r">Stock required</th><th class="r">Qty issued</th><th class="r">Unit price ₹</th><th class="r">Need to purchase</th><th class="r">Value issued</th><th></th></tr></thead><tbody>
${d.items.map((it,i)=>`<tr data-irow="${i}"><td>${i+1}</td><td><input class="in" data-ii="name" list="stkitems" value="${esc(it.name)}" style="min-width:170px" aria-label="Item" ${dis}>${it.name.trim()&&!it.key?' <span class="flag bad">Not in list</span>':''}</td><td><span class="iu">${esc(it.unit||'')}</span></td>
<td><input class="in num" style="width:84px" data-ii="inHand" inputmode="decimal" value="${esc(it.inHand)}" aria-label="Stock in hand" ${dis}></td>
<td><input class="in num" style="width:84px" data-ii="required" inputmode="decimal" value="${esc(it.required)}" aria-label="Stock required" ${dis}></td>
<td><input class="in num" style="width:84px" data-ii="issued" inputmode="decimal" value="${esc(it.issued)}" aria-label="Quantity issued" ${dis}></td>
<td><input class="in num" style="width:90px" data-ii="price" inputmode="decimal" value="${esc(it.price)}" aria-label="Unit price" ${dis}></td>
<td><input class="in num" style="width:84px" data-ii="purchase" inputmode="decimal" value="${esc(it.purchase)}" aria-label="Need to purchase" ${dis}></td>
<td class="r iv">–</td><td>${canWrite?`<button class="x" type="button" data-delirow="${i}" aria-label="Remove row">×</button>`:''}</td></tr>`).join('')}
</tbody></table></div>
${canWrite?'<button class="btn" type="button" data-act="indrow" style="margin-top:8px">+ Add item</button>':''}
<p class="hint" style="margin:8px 0 0">Pick items from your ingredient and packaging lists. Stock in hand fills in from the last count plus anything issued since. Need to purchase defaults to required − issued.</p>
<p class="hint" id="indTot" style="margin:6px 0 0;font-weight:600"></p>
<div class="fields" style="margin-top:14px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
${[['receiver','Receiver name'],['designation','Designation'],['demandBy','Demand by (HOD)'],['approvedBy','Approved by (GM/OM)'],['issuedBy','Issued by (Store & purchase)']].map(([k,l])=>`<label class="f">${l}<input class="in" data-ind="${k}" value="${esc(d[k])}" ${dis}></label>`).join('')}</div>
<label class="f" style="margin-top:10px">Notes<textarea class="in" data-ind="notes" style="min-height:60px" ${dis}>${esc(d.notes)}</textarea></label>
<div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap">${canWrite?'<button class="btn pri" data-act="indsave">Save indent</button>':''}<button class="btn" data-act="indpdfd">Download PDF</button><button class="btn" data-act="indcancel">Back to indents</button></div>`;
}
function indCalc(){if(view!=='stock'||!indDraft)return;
document.querySelectorAll('#indTab tr[data-irow]').forEach(tr=>{const it=indDraft.items[+tr.dataset.irow];if(!it)return;tr.querySelector('.iv').textContent=inr(num(it.issued)*num(it.price));tr.querySelector('[data-ii=purchase]').placeholder=q3(purchaseOf({...it,purchase:''}));tr.querySelector('.iu').textContent=it.unit||''});
const t=indTotals(indDraft),e=$('#indTot');if(e)e.textContent=`${indDraft.items.filter(i=>i.name.trim()).length} items · value issued ${inr(t.iv)} · to purchase ${inr(t.pv)}`}
function openIndent(src){const nums=IND.map(d=>parseInt(d.no,10)).filter(n=>isFinite(n));
indDraft=src?{...structuredClone(src),items:(src.items||[]).map(it=>({...blankIRow(),...it,purchase:it.purchase??''}))}:{id:'',no:String((nums.length?Math.max(...nums):0)+1),date:today(),dept:'Kitchen',status:'Requested',items:[],receiver:'',designation:'',demandBy:me?.name||'',approvedBy:'',issuedBy:'',notes:''};
if(!src)while(indDraft.items.length<5)indDraft.items.push(blankIRow());
stSub='indents';render();window.scrollTo(0,0)}
async function saveIndent(){const d=indDraft;if(!String(d.no).trim()){toast('Give the indent a number.');return}
const items=d.items.filter(it=>it.name.trim()).map(it=>({key:it.key||findItem(it.name)?.key||'',name:it.name.trim(),unit:it.unit||'',inHand:num(it.inHand),required:num(it.required),issued:num(it.issued),price:num(it.price),purchase:it.purchase===''||it.purchase==null?'':num(it.purchase)}));
if(!items.length){toast('Add at least one item.');return}
const g=k=>String(d[k]||'').trim(),id=d.id||newId('ind');
const ok=await put('indents',id,{no:g('no'),date:d.date||today(),dept:g('dept'),status:d.status||'Requested',items,receiver:g('receiver'),designation:g('designation'),demandBy:g('demandBy'),approvedBy:g('approvedBy'),issuedBy:g('issuedBy'),notes:g('notes')});
if(ok===false)return;indDraft=null;render();toast(`Indent ${g('no')} saved.`)}
function stTotRow(rows){const s=k=>rows.reduce((a,r)=>a+(r[k]==null?0:r[k]*r.price),0);return `<td colspan="2">Total value, all items</td><td class="r">${inr(s('open'))}</td><td class="r">${inr(s('rec'))}</td><td></td><td></td><td></td><td class="r">${inr(s('used'))}</td><td class="r">${inr(s('closing'))}</td>`}
function stTable(rows,ed,dis,all){if(!all.length)return '<p class="muted">Add ingredients or packing items first; they make up your stock list.</p>';
return `<div class="scroll"><table class="stack" id="stTab"><thead><tr><th>Item</th><th>Unit</th><th class="r">Opening</th><th class="r">Received</th><th class="r">Closing</th><th class="r">Used</th><th class="r">Unit price</th><th class="r">Used value</th><th class="r">Closing value</th></tr></thead><tbody>
${['Ingredients','Packaging'].map(g=>{const rs=rows.filter(r=>r.kind===g);return rs.length?`<tr><td colspan="9" style="font-family:Mali;font-weight:700;color:var(--accent);padding-top:14px">${g.toLowerCase()}</td></tr>`+rs.map(r=>`<tr data-sk="${esc(r.key)}"><td>${esc(r.name)}</td><td>${esc(r.unit)}</td><td class="r">${r.hasO?q3(r.open)+`<div class="muted" style="font-size:12px">${esc(day(r.oD))}</div>`:(r.closing==null&&!(ed&&stDraft.counts[r.key]!=null&&stDraft.counts[r.key]!=='')?'<span class="muted">not counted</span>':'<span class="muted">first count</span>')}</td><td class="r">${r.rec?q3(r.rec):'–'}</td>
<td class="r">${ed?`<input class="in num" style="width:90px" data-sc="${esc(r.key)}" inputmode="decimal" value="${esc(stDraft.counts[r.key]??'')}" placeholder="${q3(r.expected)}" aria-label="Closing count for ${esc(r.name)}" ${dis}>`:r.closing==null?'<span class="muted">not counted</span>':q3(r.closing)+(r.cD?`<div class="muted" style="font-size:12px">${esc(day(r.cD))}</div>`:'')}</td>
<td class="r su ${r.used<0?'neg':''}">${r.used==null?'–':q3(r.used)}</td><td class="r muted">${inr(r.price)}</td><td class="r sv">${r.used==null?'–':inr(r.used*r.price)}</td><td class="r scv">${r.closing==null?'–':inr(r.closing*r.price)}</td></tr>`).join(''):''}).join('')||'<tr><td colspan="9" class="empty">No item matches that search.</td></tr>'}
<tr class="tot" id="stTot">${stTotRow(all)}</tr></tbody></table></div>`}
function vDaily(){const D=stDate||(stDate=today());
if(!stDraft||stDraft.date!==D){const ex=STK.find(c=>(c.date||c.id)===D);stDraft={date:D,counts:{...(ex?.counts||{})}};stDirty=false}
const all=ledger(D,D,stDraft.counts),rows=all.filter(r=>!stq||norm(r.name).includes(norm(stq))),dis=canWrite?'':'disabled',saved=STK.some(c=>(c.date||c.id)===D);
return `<div class="ph" style="margin:0 0 10px;gap:10px;flex-wrap:wrap;align-items:flex-end"><label class="f" style="max-width:190px">Count date<input class="in" type="date" id="stdate" value="${esc(D)}"></label><input class="search" id="stq" type="search" placeholder="Search items" value="${esc(stq)}" aria-label="Search stock items">${canWrite?`<button class="btn" data-act="stfill">Fill blanks with expected</button><button class="btn pri" data-act="stsave">Save count</button>`:''}</div>
<p class="hint" style="margin:-2px 0 12px">Opening is the last count before this date. Received is what the store issued on indents since then. Enter the closing (physical) count: used = opening + received − closing. The grey figure is what should be there. ${saved?'<b>A count is saved for this date.</b>':'No count saved for this date yet.'} Your first count becomes the opening stock.</p>
${stTable(rows,true,dis,all)}`}
function stCalc(){if(view!=='stock'||stSub!=='daily'||!stDraft)return;const rows=ledger(stDraft.date,stDraft.date,stDraft.counts);
for(const r of rows){const tr=document.querySelector(`#stTab tr[data-sk="${CSS.escape(r.key)}"]`);if(!tr)continue;const u=tr.querySelector('.su');u.textContent=r.used==null?'–':q3(r.used);u.classList.toggle('neg',r.used<0);tr.querySelector('.sv').textContent=r.used==null?'–':inr(r.used*r.price);tr.querySelector('.scv').textContent=r.closing==null?'–':inr(r.closing*r.price)}
const t=$('#stTot');if(t)t.innerHTML=stTotRow(rows)}
async function saveCount(){const c={};for(const [k,v] of Object.entries(stDraft.counts))if(v!==''&&v!=null&&isFinite(parseFloat(v)))c[k]=num(v);
if(!Object.keys(c).length){toast('Enter at least one closing count.');return}
const D=stDraft.date,ok=await put('stock',D,{date:D,counts:c});if(ok!==false){stDirty=false;toast(`Stock count for ${day(D)} saved.`)}}
function quickRange(k){const t=today(),d=new Date(t+'T00:00:00Z');
if(k==='week'){rFrom=addDays(t,-((d.getUTCDay()+6)%7));rTo=t}else if(k==='month'){rFrom=t.slice(0,8)+'01';rTo=t}
else{rFrom=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()-1,1)).toISOString().slice(0,10);rTo=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),0)).toISOString().slice(0,10)}render()}
function vRange(){if(!rTo)rTo=today();if(!rFrom)rFrom=rTo.slice(0,8)+'01';if(rFrom>rTo)[rFrom,rTo]=[rTo,rFrom];
const all=ledger(rFrom,rTo),rows=all.filter(r=>!stq||norm(r.name).includes(norm(stq)));
const nInd=IND.filter(d=>d.date>=rFrom&&d.date<=rTo).length,nCnt=STK.filter(c=>(c.date||c.id)>=rFrom&&(c.date||c.id)<=rTo).length;
const s=k=>all.reduce((a,r)=>a+(r[k]==null?0:r[k]*r.price),0);
const kpi=(l,v)=>`<div class="kpi"><div><span>${l}</span><b>${inr(v,0)}</b></div></div>`;
return `<div class="ph" style="margin:0 0 10px;gap:10px;flex-wrap:wrap;align-items:flex-end"><label class="f" style="max-width:170px">From<input class="in" type="date" id="rfrom" value="${esc(rFrom)}"></label><label class="f" style="max-width:170px">To<input class="in" type="date" id="rto" value="${esc(rTo)}"></label>
<div class="chips">${[['week','This week'],['month','This month'],['last','Last month']].map(([k,l])=>`<button type="button" data-rng="${k}">${l}</button>`).join('')}</div><input class="search" id="stq" type="search" placeholder="Search items" value="${esc(stq)}" aria-label="Search stock items"><button class="btn" data-act="stcsv">Download CSV</button></div>
<p class="hint" style="margin:-2px 0 12px">Opening is the last count before ${esc(day(rFrom))}. Received adds up ${nInd} indent${nInd===1?'':'s'} in the period. Closing is the last count up to ${esc(day(rTo))} (${nCnt} count${nCnt===1?'':'s'} in the period). Used = opening + received − closing.</p>
<div class="kpis">${kpi('Opening stock value',s('open'))}${kpi('Received from store',s('rec'))}${kpi('Kitchen consumption',s('used'))}${kpi('Closing stock value',s('closing'))}</div>
${stTable(rows,false,'',all)}`}
function dlText(name,data){if(MODE==='api'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/csv'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);return}
if(dl){dl.save({filename:name,data}).catch(()=>toast('Download was not saved.'));return}
navigator.clipboard?.writeText(data).then(()=>toast('Copied. Paste it into a sheet.'),()=>toast('Could not copy.'))}
function rangeCsv(){const q=v=>`"${String(v).replace(/"/g,'""')}"`,f=n=>n==null?'':(+n.toFixed(3));
const L=[['Kitchen stock',`${rFrom} to ${rTo}`],[],['Item','Group','Unit','Opening','Opening count date','Received','Closing','Closing count date','Used','Unit price','Opening value','Received value','Used value','Closing value'],
...ledger(rFrom,rTo).map(r=>[r.name,r.kind,r.unit,f(r.open),r.oD,f(r.rec),f(r.closing),r.cD,f(r.used),r.price.toFixed(2),(r.open*r.price).toFixed(2),(r.rec*r.price).toFixed(2),r.used==null?'':(r.used*r.price).toFixed(2),r.closing==null?'':(r.closing*r.price).toFixed(2)])];
dlText(`Winnies kitchen stock ${rFrom} to ${rTo}.csv`,L.map(r=>r.map(q).join(',')).join('\n'))}
function indentPage(d,rows,pg,pages){const B='#79121a',C='#461318';
const ln='border-bottom:1.5px solid #333',cell='border:1.2px solid #333;padding:0 6px;height:28px;font:500 14px Outfit,sans-serif;color:#222';
const th='border:1.2px solid #333;padding:6px 4px;font:600 13px Outfit,sans-serif;color:#222;text-align:center;line-height:1.15';
const nz=x=>x!==''&&x!=null&&num(x)?q3(x):'';
const body=Array.from({length:20},(_,k)=>{const it=rows[k];return `<tr><td style="${cell};text-align:center;font-weight:600">${(pg-1)*20+k+1}</td><td style="${cell}">${it?esc(it.name):''}</td><td style="${cell};text-align:center">${it?esc(it.unit):''}</td><td style="${cell};text-align:right">${it?nz(it.inHand):''}</td><td style="${cell};text-align:right">${it?nz(it.required):''}</td><td style="${cell};text-align:right">${it?nz(it.issued):''}</td><td style="${cell};text-align:right">${it&&num(it.price)?num(it.price).toFixed(2):''}</td><td style="${cell};text-align:right">${it?nz(purchaseOf(it)):''}</td></tr>`}).join('');
const field=(l,v,w)=>`<div style="display:flex;align-items:flex-end;gap:6px;${w?'width:'+w:'flex:1'}"><span style="font:500 15px Outfit,sans-serif;color:#333;white-space:nowrap">${l}</span><span style="flex:1;${ln};font:500 15px Outfit,sans-serif;color:${C};padding:0 4px 2px;min-height:20px">${esc(v||'')}</span></div>`;
const sig=(l,s,v,al)=>`<div style="text-align:${al};font:500 13px Outfit,sans-serif;color:#333;min-width:190px"><div style="font:600 14px Outfit,sans-serif;color:${C};min-height:18px;margin-bottom:4px">${esc(v||'')}</div>${l}<br><b>${s}</b></div>`;
const t=indTotals(d),dt=d.date?new Date(d.date+'T00:00:00').toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}):'';
return `<div style="width:794px;height:1123px;background:#fff;position:relative;overflow:hidden;font-family:Outfit,sans-serif;padding:34px 44px;box-sizing:border-box">
<div style="text-align:center"><img src="${IMG.logoB}" style="width:220px;height:54px"><div style="font:600 13px Mali,cursive;color:${B};margin-top:2px">comfort dessert bar</div>
<div style="font:600 19px Outfit,sans-serif;color:#222;margin-top:12px;letter-spacing:.5px">MATERIAL INDENT FORM</div></div>
<div style="display:flex;justify-content:flex-end;margin-top:8px">${field('NO.',d.no+(pages>1?`  (page ${pg} of ${pages})`:''),'270px')}</div>
<div style="display:flex;gap:18px;margin-top:8px">${field('DEPT.',d.dept)}${field('DATE',dt,'270px')}</div>
<table style="width:100%;border-collapse:collapse;margin-top:14px"><thead><tr><th style="${th};width:44px">S.<br>NO.</th><th style="${th}">ITEM DESCRIPTION</th><th style="${th};width:52px">Unit</th><th style="${th};width:66px">Stock<br>In-Hand</th><th style="${th};width:68px">Stock<br>Required</th><th style="${th};width:66px">Qty.<br>Issued</th><th style="${th};width:66px">Unit<br>Price</th><th style="${th};width:80px">Need To<br>Purchase</th></tr></thead><tbody>${body}</tbody></table>
${pg===pages?`<div style="text-align:right;font:600 13px Outfit,sans-serif;color:${C};margin-top:6px">Value issued ${inr(t.iv)}${t.pv?`  ·  To purchase ${inr(t.pv)}`:''}${d.status?`  ·  ${esc(d.status)}`:''}</div>`:''}
<div style="display:grid;gap:18px;margin-top:20px">${field('Receiver Name:',d.receiver)}${field('Designation:',d.designation)}${field('Signature:','')}</div>
<div style="position:absolute;left:44px;right:44px;bottom:48px;display:flex;justify-content:space-between;align-items:flex-end">${sig('DEMAND BY','(HOD)',d.demandBy,'left')}${sig('APPROVED BY','(GM/OM)',d.approvedBy,'center')}${sig('ISSUED BY','(STORE & PURCHASE)',d.issuedBy,'right')}</div></div>`}
async function pdfDoc(pages,name,label){await pdfLibs();
const host=document.createElement('div');host.style.cssText='position:fixed;left:-10000px;top:0;z-index:-1';document.body.appendChild(host);
try{if(document.fonts?.ready)await document.fonts.ready;const {jsPDF}=window.jspdf;const doc=new jsPDF({unit:'pt',format:'a4',compress:true});
for(let i=0;i<pages.length;i++){host.innerHTML=pages[i];await Promise.all([...host.querySelectorAll('img')].map(im=>im.complete?0:new Promise(r=>{im.onload=im.onerror=r})));const cv=await html2canvas(host.firstElementChild,{scale:2,backgroundColor:'#ffffff',logging:false});if(i)doc.addPage();doc.addImage(cv.toDataURL('image/jpeg',0.92),'JPEG',0,0,595.28,841.89)}
if(MODE==='api'){doc.save(name);toast(`${label} downloaded.`)}
else if(dl){try{await dl.save({filename:name,data:doc.output('blob')});toast(`${label} saved.`)}catch(e){if(e&&e.code!=='declined')throw new Error('Couldn’t save the PDF here.')}}
else throw new Error('Downloads aren’t available in this view.');
}finally{host.remove()}}
async function indentPdf(d){const items=(d.items||[]).filter(it=>(it.name||'').trim()),pages=[];for(let i=0;i<Math.max(items.length,1);i+=20)pages.push(items.slice(i,i+20));
try{await pdfDoc(pages.map((p,i)=>indentPage(d,p,i+1,pages.length)),`Winnies indent ${String(d.no).replace(/[^\w-]+/g,'')} ${d.date||today()}.pdf`,`Indent ${d.no}`)}catch(e){toast(e.message||'Couldn’t make the PDF. Try again?')}}

/* ---------- offer letters ---------- */
const WMARK='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 469 391"><path fill="CLR" fill-rule="evenodd" d="M126 385C101 378 74 354 45 310C27 283 4 239 4 233C4 222 16 215 25 220C28 223 29 223 39 243C58 282 78 313 98 334C123 359 143 364 155 348C160 341 162 335 169 302C178 263 179 260 190 261C195 261 198 262 228 276C246 284 263 292 267 292C279 296 292 294 302 287C317 277 331 251 335 222C336 214 337 189 336 188C336 187 330 188 323 190C298 194 269 194 247 188C201 176 167 135 165 89C164 61 172 40 190 23C204 11 219 5 238 5C287 5 330 49 354 124C357 132 359 139 360 141C360 143 361 145 361 146C362 146 365 144 369 142C387 134 404 121 430 100C438 94 445 89 447 88C456 86 465 93 465 104C465 107 464 108 459 114C440 131 400 159 372 173L364 177L364 193C364 221 361 244 352 265C340 293 324 310 301 318C293 320 291 320 278 320C260 320 256 319 228 306C201 293 200 293 200 294C199 295 198 303 196 313C191 336 188 346 182 357C171 381 150 391 126 385ZM302 165C312 164 331 160 332 158C333 157 331 142 326 128C309 71 272 32 235 32C223 31 206 43 199 57C195 66 193 73 193 84C193 97 195 105 201 117C217 150 259 170 302 165Z"/></svg>';
let OFF=[],offDraft=null,offQ='',offF='All';
IMG.wmark='data:image/svg+xml,'+encodeURIComponent(WMARK.replace('CLR','#79121a').replace('<svg ','<svg width="938" height="782" '));
IMG.rollB=svg('roll','#79121a');
const OSTAT=['Draft','Issued','Accepted','Declined','Withdrawn'];
const OHEAD={company:'Winnies Comfort Dessert Bar',addr1:'No. 14/1 27th Cross Street,',addr2:'Besant Nagar, Chennai - 600090.',brand:'Winnies Dessert Bar',signName:'Shreya Anu',signTitle:'Founder'};
const ODEF={
job:{designation:'',location:'Winnies Dessert Bar',salary:'',salaryNote:'per month',hours:'',weeklyOff:'One day per week, allocated based on operational requirements and the overall functioning of the business.',paidLeave:'One day of paid leave, as per company policy.',tenure:'',
note:'Your weekly day off will be scheduled by management based on the operational requirements and staffing arrangements of the establishment.'},
intern:{team:'social media and front desk operation',field:'commercial food production and business management',salary:'',salaryNote:'per month',hours:'',note:''}};
const ord=s=>{if(!s)return '';const d=new Date(s+'T00:00:00');if(isNaN(d))return esc(s);const n=d.getDate(),sx=(n%100>10&&n%100<14)?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th');return `${n}<sup style="font-size:.6em;line-height:0;vertical-align:.55em">${sx}</sup> ${d.toLocaleDateString('en-GB',{month:'long'})} ${d.getFullYear()}`};
const rupees=v=>{const n=num(v);return n?'₹'+n.toLocaleString('en-IN',{maximumFractionDigits:2}):esc(v)};
function offRef(type,date){const y=(date||today()).slice(2,4),k=type==='job'?'JOB':'INT',pre=`WDB/${k}/${y}/`;const n=OFF.filter(o=>(o.ref||'').startsWith(pre)).map(o=>parseInt(o.ref.slice(pre.length),10)||0);return pre+String((n.length?Math.max(...n):0)+1).padStart(3,'0')}
function newOffer(type,src){const last=OFF[0];
offDraft=src?{...structuredClone(src),id:'',ref:offRef(src.type,today()),date:today(),status:'Draft',name:'',greet:'',toLines:'',notes:''}
:{id:'',type,ref:offRef(type,today()),date:today(),status:'Draft',title:'Ms.',name:'',greet:'',toLines:'',startDate:'',endDate:'',terms:[],tnc:'',intro:'',notes:'',showMark:true,head:{...OHEAD,...(last?.head||{})},...structuredClone(ODEF[type])};
if(!offDraft.head)offDraft.head={...OHEAD};render();window.scrollTo(0,0)}
function offerParts(o){const h={...OHEAD,...(o.head||{})},B=esc(h.brand),job=o.type!=='intern';
const greet=(o.greet||'').trim()||[(o.title||'').trim(),(o.name||'').trim().split(/\s+/)[0]].filter(Boolean).join(' ');
let intro=(o.intro||'').trim()?esc(o.intro.trim()):job
?`We are pleased to offer you the position of ${esc(o.designation||'…')} at ${B}, commencing on ${ord(o.startDate)||'…'}. We believe your skills, enthusiasm, and experience will be a valuable addition to our team.`
:`We are pleased to offer you an internship with ${B}, for the period ${ord(o.startDate)||'…'} to ${ord(o.endDate)||'…'}. You will be placed under our ${esc(o.team||'…')} team, where you will have the opportunity to learn, contribute and gain hands-on experience in the field of ${esc(o.field||'…')}.`;
const L=[];const add=(l,v)=>{if(String(v||'').trim())L.push(`${esc(l)}: ${v}`)};
if(job){add('Designation',esc(o.designation));add('Work Location',esc(o.location));if(String(o.salary||'').trim())add('Monthly Salary',`${rupees(o.salary)} ${esc(o.salaryNote||'')}`.trim());add('Working Hours',esc(o.hours));add('Weekly Off',esc(o.weeklyOff));add('Paid Leave',esc(o.paidLeave));add('Tenure',esc(o.tenure))}
else{if(String(o.salary||'').trim())add('Stipend',`${rupees(o.salary)} ${esc(o.salaryNote||'')}`.trim());add('Working Hours',esc(o.hours))}
for(const t of o.terms||[])if((t.label||'').trim()||(t.value||'').trim())L.push(t.label?`${esc(t.label)}: ${esc(t.value)}`:esc(t.value));
const tnc=String(o.tnc||'').split('\n').map(s=>s.replace(/^\s*(\d+[.)]|[-•*])\s*/,'').trim()).filter(Boolean);
return {h,job,greet,intro,list:L,listHead:job?'Your employment terms and conditions are as follows:':'The terms of your internship are as follows:',note:(o.note||'').trim(),tnc,
title:job?'JOB OFFER LETTER':'INTERNSHIP OFFER LETTER',to:[(o.title?o.title+' ':'')+(o.name||''),...String(o.toLines||'').split('\n')].map(s=>s.trim()).filter(Boolean)}}
function offerPage(o,pg){const p=offerParts(o),B='#79121a',T='#222';
const head=`<img src="${IMG.logoB}" style="position:absolute;left:70px;top:30px;width:250px;transform:rotate(-8deg)">
<div style="position:absolute;left:462px;top:70px;font:400 15px/1.55 Outfit,sans-serif;color:${T}">${esc(p.h.company)}<br>${esc(p.h.addr1)}<br>${esc(p.h.addr2)}</div>
<div style="position:absolute;left:46px;right:46px;top:170px;height:2.5px;background:${B}"></div><img src="${IMG.rollB}" style="position:absolute;left:218px;top:128px;width:104px;background:#fff;padding:0 6px">`;
const foot=`<div style="position:absolute;left:0;right:0;bottom:0;height:30px;background:${B}"></div>`;
const wrap=b=>`<div class="olpage" style="width:794px;height:1123px;background:#fff;position:relative;overflow:hidden;font-family:Outfit,sans-serif;color:${T}">${head}${b}${foot}</div>`;
if(pg===2)return wrap(`<div style="position:absolute;top:212px;left:0;right:0;text-align:center;font:400 28px Outfit,sans-serif;letter-spacing:.5px">TERMS &amp; CONDITIONS</div>
<div class="olbody" style="position:absolute;left:78px;right:78px;top:272px;bottom:300px;overflow:hidden;font:400 16px/1.6 Outfit,sans-serif;text-align:justify"><ol style="margin:0;padding-left:22px">${p.tnc.map(t=>`<li style="margin-bottom:6px">${esc(t)}</li>`).join('')}</ol></div>
<div style="position:absolute;left:78px;right:78px;bottom:96px;font:400 15.5px/1.7 Outfit,sans-serif">I, ${esc(o.name||'________________')}, have read and accept the offer and the terms and conditions stated in this letter.
<div style="display:flex;justify-content:space-between;margin-top:46px"><span>Signature: ______________________</span><span>Date: ______________</span></div></div>`);
return wrap(`<div style="position:absolute;top:212px;left:0;right:0;text-align:center;font:400 30px Outfit,sans-serif;letter-spacing:.5px">${p.title}</div>
<div style="position:absolute;left:78px;top:268px;font:700 16px Outfit,sans-serif">To:</div>
<div style="position:absolute;right:78px;top:290px;font:400 16px Outfit,sans-serif">${ord(o.date)}</div>
<div style="position:absolute;left:78px;top:294px;width:420px;font:400 16px/1.55 Outfit,sans-serif">${p.to.map(esc).join('<br>')}</div>
<div class="olbody" style="position:absolute;left:78px;right:78px;top:${290+Math.max(4,p.to.length)*25+34}px;bottom:205px;overflow:hidden;font:400 16.5px/1.55 Outfit,sans-serif;text-align:justify">
<p style="margin:0 0 4px">Dear ${esc(p.greet)},</p><p style="margin:0 0 16px">${p.intro}</p>
${p.list.length?`<p style="margin:0 0 2px">${p.listHead}</p><ul style="margin:0 0 6px;padding-left:24px">${p.list.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}
${p.note?`<p style="margin:0 0 6px">${esc(p.note)}</p>`:''}${p.tnc.length?`<p style="margin:0 0 6px">This offer is subject to the terms and conditions on the following page.</p>`:''}
<p style="margin:${p.list.length?0:'16px'} 0 0">We look forward to welcoming you to ${esc(p.h.brand)} and supporting your professional growth as part of our team.<br>We wish you a successful and rewarding journey with us.</p></div>
<div style="position:absolute;left:78px;bottom:110px;font:400 16px/1.6 Outfit,sans-serif">Sincerely,<br><br>${esc(p.h.signName)}<br>${esc(p.h.signTitle)}</div>
${o.showMark!==false?`<img src="${IMG.wmark}" style="position:absolute;left:584px;bottom:66px;width:150px">`:''}`)}
const fitPages=root=>{for(const el of root.querySelectorAll('.olbody')){let fs=parseFloat(el.style.fontSize)||16.5;while(el.scrollHeight>el.clientHeight+1&&fs>11){fs-=.5;el.style.fontSize=fs+'px'}}};
function offPages(o){const p=offerParts(o);return p.tnc.length?[offerPage(o,1),offerPage(o,2)]:[offerPage(o,1)]}
async function offerPdf(o){try{await pdfLibs();
const host=document.createElement('div');host.style.cssText='position:fixed;left:-10000px;top:0;z-index:-1';document.body.appendChild(host);
try{if(document.fonts?.ready)await document.fonts.ready;const {jsPDF}=window.jspdf;const doc=new jsPDF({unit:'pt',format:'a4',compress:true}),pages=offPages(o);
for(let i=0;i<pages.length;i++){host.innerHTML=pages[i];fitPages(host);await Promise.all([...host.querySelectorAll('img')].map(im=>im.complete?0:new Promise(r=>{im.onload=im.onerror=r})));const cv=await html2canvas(host.firstElementChild,{scale:2,backgroundColor:'#ffffff',logging:false});if(i)doc.addPage();doc.addImage(cv.toDataURL('image/jpeg',0.93),'JPEG',0,0,595.28,841.89)}
const name=`Winnies ${o.type==='intern'?'internship':'job'} offer ${String(o.name||'draft').replace(/[^\w .-]+/g,'').trim()} ${o.date||today()}.pdf`;
if(MODE==='api'){doc.save(name);toast('Offer letter downloaded.')}
else if(dl){try{await dl.save({filename:name,data:doc.output('blob')});toast('Offer letter saved.')}catch(e){if(e&&e.code!=='declined')throw new Error('Couldn’t save the PDF here.')}}
else throw new Error('Downloads aren’t available in this view.');
}finally{host.remove()}}catch(e){toast(e.message||'Couldn’t make the PDF. Try again?')}}
function offPrev(){const el=$('#olprev');if(!el||!offDraft)return;el.innerHTML=offPages(offDraft).map(h=>`<div class="olsheet">${h}</div>`).join('');fitPages(el)}
function vOffers(){
if(!live)return '<p class="muted">Warming up the oven…</p>';
if(offDraft)return vOffEdit();
const list=OFF.filter(o=>(offF==='All'||(offF==='Job'?o.type!=='intern':offF==='Internship'?o.type==='intern':o.status===offF))&&(!offQ||norm([o.name,o.ref,o.designation,o.team,o.toLines].join(' ')).includes(norm(offQ))));
const chips=['All','Job','Internship','Draft','Issued','Accepted'];
return `<section class="panel"><div class="ph"><h2>offer letters</h2><input class="search" id="offq" type="search" placeholder="Search name, role or ref" value="${esc(offQ)}" aria-label="Search offer letters">${canWrite?'<button class="btn" data-newoff="intern">+ Internship offer</button><button class="btn pri" data-newoff="job">+ Job offer</button>':''}</div>
<p class="hint" style="margin:-4px 0 12px">Fill in the details, save the record and download the letter as a PDF on the Winnies letterhead. ${MODE==='api'?'Only admins can see this tab.':''}</p>
<div class="chips" style="margin-bottom:14px">${chips.map(x=>`<button type="button" data-of="${x}" aria-pressed="${offF===x}">${x}</button>`).join('')}</div>
${OFF.length?`<div class="scroll"><table class="stack"><thead><tr><th>Ref</th><th>Name</th><th>Type</th><th>Role / team</th><th>Start</th><th class="r">Salary / stipend</th><th>Status</th><th>Letter date</th><th></th></tr></thead><tbody>
${list.map(o=>`<tr class="click" data-openoff="${esc(o.id)}"><td class="muted" style="font-size:13px;white-space:nowrap">${esc(o.ref||'')}</td><td><b>${esc(o.name||'Unnamed')}</b></td><td>${o.type==='intern'?'Internship':'Job'}</td><td>${esc(o.type==='intern'?o.team:o.designation)}</td><td style="white-space:nowrap">${esc(day(o.startDate))}${o.type==='intern'&&o.endDate?' – '+esc(day(o.endDate)):''}</td><td class="r">${num(o.salary)?inr(num(o.salary),0):'–'}</td><td><span class="st ${o.status==='Accepted'?'Approved':o.status==='Issued'?'Testing':o.status==='Draft'?'':'Dropped'}">${esc(o.status||'Draft')}</span></td><td style="white-space:nowrap">${esc(day(o.date))}</td>
<td style="white-space:nowrap"><button class="btn sm" data-offpdf="${esc(o.id)}">PDF</button>${canWrite?` <button class="btn sm" data-dupoff="${esc(o.id)}" title="Same terms, new person">Reuse</button> <button class="x" data-deloff="${esc(o.id)}" aria-label="Delete offer for ${esc(o.name)}">×</button>`:''}</td></tr>`).join('')||'<tr><td colspan="9" class="empty">Nothing matches.</td></tr>'}</tbody></table></div>`
:`<div class="empty"><img class="ico" src="${IMG.rollB}" alt=""><b>No offer letters yet</b>Start a job or internship offer; each one is saved here with its PDF.</div>`}</section>`;
}
function vOffEdit(){const o=offDraft,h=o.head,job=o.type!=='intern',dis=canWrite?'':'disabled';
const f=(k,l,ph='',type='text',extra='')=>`<label class="f">${l}<input class="in" type="${type}" data-o="${k}" value="${esc(o[k]??'')}" placeholder="${esc(ph)}" ${extra} ${dis}></label>`;
const ta=(k,l,ph='',rows=3)=>`<label class="f" style="grid-column:1/-1">${l}<textarea class="in" data-o="${k}" rows="${rows}" placeholder="${esc(ph)}" ${dis}>${esc(o[k]??'')}</textarea></label>`;
return `<div class="olgrid"><section class="panel"><div class="ph"><h2>${job?'job offer':'internship offer'}</h2><span class="muted" style="font-size:13px">${esc(o.ref)}</span></div>
<div class="fields">
<label class="f">Letter type<select class="in" data-o="type" ${dis}><option value="job" ${job?'selected':''}>Job offer</option><option value="intern" ${!job?'selected':''}>Internship offer</option></select></label>
<label class="f">Status<select class="in" data-o="status" ${dis}>${OSTAT.map(s=>`<option ${s===o.status?'selected':''}>${s}</option>`).join('')}</select></label>
${f('date','Letter date','','date')}${f('ref','Reference no.')}</div>
<h3 style="margin-top:18px">to</h3><div class="fields">
<label class="f">Title<select class="in" data-o="title" ${dis}>${['Ms.','Mr.','Mx.','Dr.',''].map(t=>`<option value="${t}" ${t===(o.title??'')?'selected':''}>${t||'(none)'}</option>`).join('')}</select></label>
${f('name','Full name','Bennett Valentina')}${f('greet','Greeting name','auto: '+([o.title,(o.name||'').split(' ')[0]].filter(Boolean).join(' ')||'Ms. Bennett'))}
${ta('toLines','Phone and address (one per line)',job?'+91 75501 97848\nVirugambakkam, Chennai':'III BA French Literature\nLoyola College\nChennai - 600034',3)}</div>
<h3 style="margin-top:18px">${job?'position and terms':'internship'}</h3><div class="fields">
${job?f('designation','Designation','Trainee Pastry Chef')+f('location','Work location')+f('startDate','Joining date','','date')+f('tenure','Tenure / probation','e.g. 6 months probation')
:f('team','Team placed under','social media and front desk operation')+f('startDate','Internship from','','date')+f('endDate','Internship to','','date')+f('field','Field of learning')}
${f('salary',job?'Monthly salary (₹)':'Stipend (₹, optional)','12000','text','inputmode="decimal"')}${f('salaryNote','Salary wording','per month')}
${f('hours','Working hours',job?'2.30 PM to 10.30 PM (Straight Shift)':'optional')}
${job?ta('weeklyOff','Weekly off','',2)+ta('paidLeave','Paid leave','',2):''}</div>
<h3 style="margin-top:18px">more terms <span class="muted" style="font-weight:400;font-size:14px">(shown as bullet points)</span></h3>
<div class="scroll"><table class="etab stack"><thead><tr><th>Term</th><th>Detail</th><th></th></tr></thead><tbody>
${(o.terms||[]).map((t,i)=>`<tr data-trow="${i}"><td><input class="in" data-ot="label" value="${esc(t.label)}" placeholder="Notice period" style="min-width:140px" ${dis}></td><td><input class="in" data-ot="value" value="${esc(t.value)}" placeholder="30 days on either side" style="min-width:240px" ${dis}></td><td>${canWrite?`<button class="x" type="button" data-delterm="${i}" aria-label="Remove term">×</button>`:''}</td></tr>`).join('')||'<tr><td colspan="3" class="muted">None yet.</td></tr>'}</tbody></table></div>
${canWrite?'<button class="btn sm" type="button" data-act="addterm" style="margin-top:6px">+ Add term</button>':''}
<div class="fields" style="margin-top:14px">${ta('note','Paragraph after the terms','',3)}
${ta('tnc','Terms & conditions (one per line; printed on a second page with an acceptance signature)','Confidentiality of recipes and business information.\nNotice period of 30 days on either side.',5)}
${ta('intro','Custom opening paragraph (optional; replaces the standard one)','',3)}</div>
<details style="margin-top:14px"><summary style="cursor:pointer;font-weight:600">Letterhead and signatory</summary><div class="fields" style="margin-top:10px">
${[['company','Company name'],['addr1','Address line 1'],['addr2','Address line 2'],['brand','Name used in the letter'],['signName','Signed by'],['signTitle','Signatory title']].map(([k,l])=>`<label class="f">${l}<input class="in" data-oh="${k}" value="${esc(h[k]??'')}" ${dis}></label>`).join('')}
<label class="f" style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" data-o="showMark" ${o.showMark!==false?'checked':''} style="width:20px;height:20px;accent-color:var(--berry)" ${dis}> Print the W mark</label></div></details>
${ta('notes','Internal notes (not printed)','',2)}
<div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">${canWrite?'<button class="btn pri" data-act="offsave">Save record</button>':''}<button class="btn" data-act="offpdfd">Download PDF</button><button class="btn" data-act="offcancel">Back to letters</button></div>
${o.updatedBy?`<p class="by">Last saved by ${esc(o.updatedBy)}${o.updatedAt?' · '+esc(day(o.updatedAt)):''}</p>`:''}</section>
<aside class="olside"><div class="muted" style="font-size:13px;margin-bottom:6px">Live preview</div><div id="olprev"></div></aside></div>`;
}
async function saveOffer(){const o=offDraft;if(!String(o.name||'').trim()){toast('Add the person’s name first.');document.querySelector('[data-o=name]')?.focus();return}
if(!o.startDate){toast(o.type==='intern'?'Add the internship dates.':'Add the joining date.');return}
const id=o.id||newId('off'),{id:_,updatedBy,updatedAt,...data}=o;
data.terms=(o.terms||[]).filter(t=>(t.label||'').trim()||(t.value||'').trim());
const ok=await put('offers',id,data);if(ok===false)return;offDraft={...o,id};toast(`Offer for ${o.name} saved.`)}

/* ---------- licences & compliance ---------- */
let LIC=[],licDraft=null,licQ='',licF='All',AS=null,licBarOff=false,licBusy=false;
const LCATS=['Trademark / Brand','MSME / Udyam','GST','FSSAI','Labour','Corporation trade licence','Fire NOC','Shops & Establishment','Other'];
const daysTo=s=>s?Math.round((new Date(s+'T00:00:00')-new Date(today()+'T00:00:00'))/864e5):null;
function licState(l){if(l.noExpiry||!l.expiryDate)return {k:'none',t:'No expiry',d:null};const d=daysTo(l.expiryDate),r=num(l.remindDays)||15;
return d<0?{k:'exp',t:`Expired ${-d} day${d===-1?'':'s'} ago`,d}:d<=r?{k:'due',t:d===0?'Expires today':`${d} day${d===1?'':'s'} left`,d}:{k:'ok',t:`Valid · ${d} days`,d}}
const licDue=()=>LIC.map(l=>({l,s:licState(l)})).filter(x=>x.s.k==='exp'||x.s.k==='due').sort((a,b)=>a.s.d-b.s.d);
const docUrl=f=>!f?'':f.key.startsWith('a:')?'/_blob/'+encodeURIComponent(f.key.slice(2)):`/api/file?key=${encodeURIComponent(f.key)}&name=${encodeURIComponent((f.name||'document').replace(/\.[^.]+$/,''))}`;
const kb=n=>n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB';
async function uploadDoc(file){
if(!/^(application\/pdf|image\/(jpeg|png))$/.test(file.type)&&!/\.(pdf|jpe?g|png)$/i.test(file.name))throw new Error('Upload a PDF, JPG or PNG file.');
if(MODE==='api'){if(file.size>4*1048576)throw new Error('That file is over 4 MB. Compress the PDF or upload a smaller scan.');
const r=await fetch('/api/upload',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/octet-stream'},body:file});let j={};try{j=await r.json()}catch(e){}
if(r.status===401){showLogin(j.error);throw Object.assign(new Error('auth'),{quiet:true})}
if(!r.ok)throw new Error(j.error||'Upload failed. Try again?');return {key:j.key,name:file.name,size:j.size,type:j.type}}
if(!AS)throw new Error('Uploading isn’t available in this view.');if(file.size>20*1048576)throw new Error('That file is over 20 MB.');
const a=await AS.upload(file);return {key:'a:'+a.id,name:file.name,size:a.sizeBytes||file.size,type:a.contentType||file.type}}
async function dropDoc(f){if(!f||!f.key)return;try{if(f.key.startsWith('a:')){if(AS)await AS.delete(f.key.slice(2))}else await api('/api/file',{key:f.key})}catch(e){}}
const canUpload=()=>canWrite&&(MODE==='api'||!!AS);
function licBar(){let b=$('#licbar');if(!b){b=document.createElement('div');b.id='licbar';b.setAttribute('role','status');document.body.prepend(b)}
const due=live?licDue():[],n=due.length,a=document.querySelector('#nav a[data-v=licences]');
if(a)a.innerHTML='Licences'+(n?` <span class="nbadge">${n}</span>`:'');
if(!n||licBarOff||(MODE==='api'&&!me)){b.hidden=true;return}
const line=({l,s})=>`<li class="${s.k}"><b>${esc(l.name||l.category)}</b> ${s.k==='exp'?`expired ${-s.d} day${s.d===-1?'':'s'} ago`:s.d===0?'expires <b>today</b>':`expires in <b>${s.d} day${s.d===1?'':'s'}</b>`} (${esc(day(l.expiryDate))})${l.contactName||l.contactPhone?` · renewal: ${esc(l.contactName||'')} ${l.contactPhone?`<a href="${esc(telHref(l.contactPhone))}">${esc(l.contactPhone)}</a>`:''}`:''}</li>`;
b.hidden=false;b.innerHTML=`<div class="lbi">!</div><div style="flex:1;min-width:0"><b>${n} licence${n>1?'s':''} need${n>1?'':'s'} renewal attention</b><ul>${due.slice(0,3).map(line).join('')}${n>3?`<li>and ${n-3} more</li>`:''}</ul></div><div class="lba"><a class="btn sm" href="#licences" data-licgo="1">View licences</a><button class="x" type="button" data-licoff="1" aria-label="Hide reminder">×</button></div>`}
function vLic(){
if(!live)return '<p class="muted">Warming up the oven…</p>';
if(licDraft)return vLicEdit();
const all=LIC.map(l=>({l,s:licState(l)})).sort((a,b)=>(a.s.d??1e9)-(b.s.d??1e9));
const cnt=k=>all.filter(x=>x.s.k===k).length,att=cnt('exp')+cnt('due');
const list=all.filter(({l,s})=>(licF==='All'||(licF==='Needs attention'?(s.k==='exp'||s.k==='due'):licF==='Valid'?s.k==='ok':licF==='No expiry'?s.k==='none':l.category===licF))&&(!licQ||norm([l.name,l.category,l.number,l.authority,l.contactName,l.contactPhone].join(' ')).includes(norm(licQ))));
const kpi=(l,v,c)=>`<div class="kpi"><div><span>${l}</span><b class="${c||''}">${v}</b></div></div>`;
const chips=['All','Needs attention','Valid','No expiry',...LCATS.filter(c=>LIC.some(l=>l.category===c))];
return `<section class="panel"><div class="ph"><h2>licences & compliance</h2><input class="search" id="licq" type="search" placeholder="Search name, number or contact" value="${esc(licQ)}" aria-label="Search licences">${canWrite?'<button class="btn pri" data-act="newlic">+ Add licence</button>':''}</div>
<p class="hint" style="margin:-4px 0 12px">Keep every licence with its document, expiry date and the person who handles the renewal. You’ll see a reminder bar when one is within its reminder window (15 days unless you change it).</p>
<div class="kpis">${kpi('Licences',LIC.length)}${kpi('Valid',cnt('ok'))}${kpi('Due soon',cnt('due'),cnt('due')?'warn':'')}${kpi('Expired',cnt('exp'),cnt('exp')?'neg':'')}</div>
<div class="chips" style="margin:4px 0 14px">${chips.map(x=>`<button type="button" data-lf="${esc(x)}" aria-pressed="${licF===x}">${esc(x)}${x==='Needs attention'&&att?` <span class="nbadge">${att}</span>`:''}</button>`).join('')}</div>
${LIC.length?`<div class="scroll"><table class="stack"><thead><tr><th>Document</th><th>Category</th><th>Licence no.</th><th>Valid till</th><th>Status</th><th>Renewal contact</th><th>File</th><th></th></tr></thead><tbody>
${list.map(({l,s})=>`<tr class="click" data-openlic="${esc(l.id)}"><td><b>${esc(l.name||l.category)}</b>${l.authority?`<div class="muted" style="font-size:13px">${esc(l.authority)}</div>`:''}</td><td>${esc(l.category||'')}</td><td style="font-size:14px">${esc(l.number||'–')}</td><td style="white-space:nowrap">${l.noExpiry||!l.expiryDate?'–':esc(day(l.expiryDate))+`<div class="muted" style="font-size:12px">${esc(String(l.expiryDate).slice(0,4))}</div>`}</td>
<td><span class="lst ${s.k}">${esc(s.t)}</span></td><td>${esc(l.contactName||'–')}${l.contactPhone?`<br><a class="tel" href="${esc(telHref(l.contactPhone))}">${esc(l.contactPhone)}</a>`:''}</td>
<td>${l.file?`<a class="btn sm" href="${esc(docUrl(l.file))}" target="_blank" rel="noopener">View</a>`:'<span class="flag">No file</span>'}</td>
<td style="white-space:nowrap">${canWrite?`<button class="btn sm" data-renewlic="${esc(l.id)}">Renewed</button> <button class="x" data-dellic="${esc(l.id)}" aria-label="Delete ${esc(l.name)}">×</button>`:''}</td></tr>`).join('')||'<tr><td colspan="8" class="empty">Nothing matches.</td></tr>'}</tbody></table></div>`
:`<div class="empty"><img class="ico" src="${IMG.rollB}" alt=""><b>No licences yet</b>Add FSSAI, GST, trade licence, fire NOC and the rest, with the document and its expiry date.</div>`}</section>`;
}
function vLicEdit(){const d=licDraft,dis=canWrite?'':'disabled',s=licState(d);
const f=(k,l,ph='',type='text',extra='')=>`<label class="f">${l}<input class="in" type="${type}" data-l="${k}" value="${esc(d[k]??'')}" placeholder="${esc(ph)}" ${extra} ${dis}></label>`;
return `<section class="panel liced"><div class="ph"><h2>${d.id?(d._renew?'renew licence':'edit licence'):'add licence'}</h2>${d.expiryDate||d.noExpiry?`<span class="lst ${s.k}">${esc(s.t)}</span>`:''}</div>
${d._renew?'<p class="hint" style="margin:-4px 0 12px">Enter the new dates and upload the renewed document. The previous one stays in the history below.</p>':''}
<div class="fields">
${f('name','Document name','FSSAI State Licence')}
<label class="f">Category<select class="in" data-l="category" ${dis}>${LCATS.map(c=>`<option ${c===d.category?'selected':''}>${c}</option>`).join('')}</select></label>
${f('number','Licence / registration no.','')}${f('authority','Issued by','FSSAI, GCC, TNFRS…')}
${f('holder','Registered in the name of','Winnies Comfort Dessert Bar')}${f('address','Premises / address covered','')}
${f('issueDate','Issue date','','date')}${f('expiryDate','Valid till (expiry)','','date',d.noExpiry?'disabled':'')}
<label class="f" style="flex-direction:row;align-items:center;gap:8px;align-self:end;min-height:44px"><input type="checkbox" data-l="noExpiry" ${d.noExpiry?'checked':''} style="width:20px;height:20px;accent-color:var(--berry)" ${dis}> Does not expire (e.g. GST, Udyam)</label>
${f('remindDays','Remind me this many days before','15','number','min="1" max="180"')}${f('fee','Renewal fee (₹, optional)','','text','inputmode="decimal"')}</div>
<h3 style="margin-top:18px">renewal contact</h3><div class="fields">
${f('contactName','Name','Ravi (consultant)')}${f('contactPhone','Phone','98xxxxxxxx','tel','inputmode="tel"')}${f('contactEmail','Email (optional)','','email')}${f('contactRole','Role / firm','Auditor, licence agent…')}</div>
<h3 style="margin-top:18px">document</h3>
<div class="ldrop">${d.file?`<div class="lfile"><span class="lext">${esc((d.file.name||'').split('.').pop().toUpperCase()||'PDF')}</span><div style="min-width:0"><b>${esc(d.file.name||'Document')}</b><div class="muted" style="font-size:13px">${d.file.size?esc(kb(d.file.size)):''}</div></div><a class="btn sm" href="${esc(docUrl(d.file))}" target="_blank" rel="noopener">View</a>${canUpload()?'<button class="btn sm ghost danger" type="button" data-act="licrmfile">Remove</button>':''}</div>`:''}
${canUpload()?`<label class="btn ${d.file?'':'pri'}" style="cursor:pointer">${licBusy?'Uploading…':d.file?'Replace file':'Upload licence (PDF, JPG or PNG)'}<input type="file" id="licfile" accept="application/pdf,image/jpeg,image/png,.pdf,.jpg,.jpeg,.png" hidden ${licBusy?'disabled':''}></label><span class="hint">${MODE==='api'?'Up to 4 MB.':'Up to 20 MB.'}</span>`:'<span class="hint">Uploading isn’t available here.</span>'}</div>
<label class="f" style="margin-top:14px">Notes<textarea class="in" data-l="notes" rows="3" placeholder="Documents needed for renewal, conditions, login details location…" ${dis}>${esc(d.notes??'')}</textarea></label>
${(d.history||[]).length?`<h3 style="margin-top:18px">history</h3><div class="scroll"><table class="stack"><thead><tr><th>Licence no.</th><th>Issued</th><th>Valid till</th><th>Renewed on</th><th>File</th></tr></thead><tbody>${[...d.history].reverse().map(h=>`<tr><td>${esc(h.number||'–')}</td><td>${esc(day(h.issueDate)||'–')}</td><td>${esc(day(h.expiryDate)||'–')}</td><td>${esc(day(h.renewedAt)||'–')}</td><td>${h.file?`<a class="btn sm" href="${esc(docUrl(h.file))}" target="_blank" rel="noopener">View</a>`:'–'}</td></tr>`).join('')}</tbody></table></div>`:''}
<div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">${canWrite?`<button class="btn pri" data-act="licsave" ${licBusy?'disabled':''}>Save licence</button>`:''}<button class="btn" data-act="liccancel">Back to licences</button></div>
${d.updatedBy?`<p class="by">Last changed by ${esc(d.updatedBy)}${d.updatedAt?' · '+esc(day(d.updatedAt)):''}</p>`:''}</section>`;
}
function openLic(src,renew){
if(!src)licDraft={id:'',name:'',category:'FSSAI',number:'',authority:'',holder:'',address:'',issueDate:'',expiryDate:'',noExpiry:false,remindDays:15,fee:'',contactName:'',contactPhone:'',contactEmail:'',contactRole:'',notes:'',file:null,history:[],_orig:null};
else{licDraft={...structuredClone(src),history:[...(src.history||[])],_orig:src.file?.key||null};
if(renew){licDraft.history.push({number:src.number||'',issueDate:src.issueDate||'',expiryDate:src.expiryDate||'',file:src.file||null,renewedAt:today()});licDraft.issueDate='';licDraft.expiryDate='';licDraft.file=null;licDraft._renew=true}}
render();window.scrollTo(0,0)}
async function saveLic(){const d=licDraft;if(!String(d.name||'').trim()){toast('Give the document a name.');document.querySelector('[data-l=name]')?.focus();return}
if(!d.noExpiry&&!d.expiryDate){toast('Add the expiry date, or tick “Does not expire”.');return}
const {id:_,_orig,_renew,updatedBy,updatedAt,...data}=d;data.remindDays=Math.max(1,Math.round(num(d.remindDays))||15);if(data.noExpiry)data.expiryDate='';
const id=d.id||newId('lic'),ok=await put('licences',id,data);if(ok===false)return;
const kept=new Set([d.file?.key,...(d.history||[]).map(h=>h.file?.key)]);if(_orig&&!kept.has(_orig))dropDoc({key:_orig});
licDraft=null;licBarOff=false;render();toast(`${data.name} saved.`)}
function cancelLic(){const d=licDraft;if(d&&d.file&&d.file.key!==d._orig)dropDoc(d.file);licDraft=null;render()}
async function pickLicFile(file){if(!file||!licDraft)return;licBusy=true;render();
try{const f=await uploadDoc(file),d=licDraft;if(!d){dropDoc(f);return}
if(d.file&&d.file.key!==d._orig)dropDoc(d.file);d.file=f;if(!String(d.name||'').trim())d.name=file.name.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ');toast('Document uploaded. Save the licence to keep it.')}
catch(e){if(!e.quiet)toast(e.message)}finally{licBusy=false;render()}}

/* ---------- team & account (hosted version) ---------- */
async function loadTeam(){try{const j=await api('/api/users');USERS=j.users;render()}catch(e){if(!e.quiet)toast(e.message)}}
async function teamDo(action,user){try{const j=await api('/api/users',{action,user});USERS=j.users;render();return true}catch(e){if(!e.quiet)toast(e.message);return false}}
const pwField=(n='password',l='Password')=>`<label class="f">${l}<input class="in" type="password" name="${n}" minlength="8" required autocomplete="new-password"></label>`;
function account(){
if(MODE!=='api')return;
ask(`<h3>hi, ${esc(me.name||me.id)}</h3><p class="muted" style="margin:0">Staff ID <b>${esc(me.id)}</b> · <span class="role ${esc(me.role)}">${esc(me.role)}</span></p>
<h3 style="font-size:17px;margin-top:8px">change password</h3>
<label class="f">Current password<input class="in" type="password" name="current" autocomplete="current-password"></label>${pwField('next','New password (8+ characters)')}
<div class="acts"><button class="btn danger" value="out" formnovalidate>Sign out</button><button class="btn" value="no" formnovalidate>Close</button><button class="btn pri" value="ok">Update password</button></div>`,
async fd=>{try{await api('/api/password',{current:fd.get('current'),next:fd.get('next')});toast('Password updated.');}catch(e){if(!e.quiet)toast(e.message);return false}});
$('#dlgForm').querySelector('[value=out]').onclick=async e=>{e.preventDefault();$('#dlg').close();await fetch('/api/logout',{method:'POST',credentials:'same-origin'});location.hash='';location.reload()};
}
function showLogin(msg){
$('#shell').hidden=true;const b=$('#loginBox');b.hidden=false;
b.innerHTML=`<div class="login"><div class="lcard"><div class="lart"><img class="logo" src="${IMG.logoW}" alt="Winnies"><div class="ill"><img src="${IMG.arm}" alt=""></div><p>Come in, stay awhile.</p></div>
<form class="lform" id="lform"><h1>welcome back</h1><p class="muted" style="margin:0">Sign in to the Winnies kitchen costing book.</p>
<label class="f">Staff ID<input class="in" name="id" autocomplete="username" required autocapitalize="none"></label>
<label class="f">Password<input class="in" type="password" name="password" autocomplete="current-password" required></label>
<div class="err" id="lerr" role="alert">${esc(msg&&msg!=='Please sign in.'?msg:'')}</div>
<button class="btn pri" style="justify-content:center">Sign in</button><p class="hint" style="margin:0">Forgot it? Ask your admin to set a new one.</p></form></div></div>`;
$('#lform').onsubmit=async e=>{e.preventDefault();const fd=new FormData(e.target),btn=e.target.querySelector('button');btn.disabled=true;$('#lerr').textContent='';
try{const j=await api('/api/login',{id:fd.get('id'),password:fd.get('password')});setMe(j.me);b.hidden=true;b.innerHTML='';$('#shell').hidden=false;startApi()}
catch(err){$('#lerr').textContent=err.message;btn.disabled=false}};
setTimeout(()=>b.querySelector('input')?.focus(),30);
}
let pollT=null;
async function startApi(){
live=true;
try{applySnap(await api('/api/data'));}catch(e){if(!e.quiet)$('#note').innerHTML=`<div class="banner bad">${esc(e.message)}</div>`;return}
route();
clearInterval(pollT);pollT=setInterval(async()=>{if(document.hidden||view==='edit'||(view==='settings'&&sDirty)||(view==='stock'&&(indDraft||stDirty))||(view==='offers'&&offDraft)||(view==='licences'&&licDraft))return;try{applySnap(await api('/api/data?rev='+encodeURIComponent(rev)))}catch(e){}},20000);
}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
const t=e.target.closest('button,[data-size],[data-open],[data-openind],[data-openoff],[data-openlic],th[data-sort]');if(!t||t.closest('#loginBox'))return;const ds=t.dataset;
if(ds.sort){sortD=sortK===ds.sort?-sortD:1;sortK=ds.sort;render();return}
if(ds.size){const i=ds.size.lastIndexOf('|');cardSize[ds.size.slice(0,i)]=+ds.size.slice(i+1);render();return}
if(ds.open&&!ds.edit){sel=ds.open;render();document.getElementById('card')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});return}
if(ds.act==='account'){account();return}
if(t.id==='newBtn'||ds.act==='new'){if(!canWrite){toast('You can look, but not change things here.');return}openEdit(null);return}
if(ds.edit){openEdit(REC.find(r=>r.id===ds.edit));return}
if(ds.dup){const r=REC.find(x=>x.id===ds.dup);const id=newId('rec');put('recipes',id,{...strip(r),name:r.name+' (copy)'}).then(ok=>{if(ok){sel=id;render();toast('Copied. Make it your own.')}});return}
if(ds.delrec){const r=REC.find(x=>x.id===ds.delrec);confirmDel(r.name,()=>{const keep=strip(r);remove('recipes',r.id);sel=null;toast(`${r.name} deleted.`,()=>put('recipes',r.id,keep))});return}
if(ds.csv){exportCsv(REC.find(x=>x.id===ds.csv));return}
if(ds.act==='adding'){ingForm({});return}
if(ds.delimg){const i=IM[ds.delimg];const n=REC.filter(r=>(r.items||[]).some(x=>x.ingId===i.id)).length;
ask(`<h3>Delete ${esc(i.name)}?</h3><p class="muted" style="margin:0">${n?`It’s used in ${n} recipe${n>1?'s':''}; those lines will show “Not in list” until you add it back.`:'It isn’t used in any recipe.'}</p><div class="acts"><button class="btn" value="no">Keep it</button>${delBtn}</div>`,()=>{const keep=strip(i);remove('ingredients',i.id);toast(`${i.name} deleted.`,()=>put('ingredients',i.id,keep))});return}
// team
if(ds.act==='adduser'){ask(`<h3>add a person</h3><div class="two"><label class="f">Staff ID<input class="in" name="id" required pattern="[a-zA-Z0-9._\\-]{3,32}" autocapitalize="none" placeholder="e.g. shreya"></label><label class="f">Name<input class="in" name="name" placeholder="Shreya"></label></div>
<label class="f">Role<select class="in" name="role"><option value="editor">Editor: prices and recipes</option><option value="viewer">Viewer: look only</option><option value="admin">Admin: everything</option></select></label>${pwField('password','Starting password (8+ characters)')}
<p class="hint" style="margin:0">Share the ID and password with them in person. They can change the password after signing in.</p>
<div class="acts"><button class="btn" value="no" formnovalidate>Cancel</button><button class="btn pri" value="ok">Add person</button></div>`,async fd=>{const ok=await teamDo('create',{id:fd.get('id'),name:fd.get('name'),role:fd.get('role'),password:fd.get('password')});if(ok)toast('Welcome to the team!');return ok});return}
if(ds.ureset){ask(`<h3>new password for ${esc(ds.ureset)}</h3>${pwField()}<p class="hint" style="margin:0">This signs them out everywhere.</p><div class="acts"><button class="btn" value="no" formnovalidate>Cancel</button><button class="btn pri" value="ok">Set password</button></div>`,async fd=>{const ok=await teamDo('update',{id:ds.ureset,password:fd.get('password')});if(ok)toast('Password set.');return ok});return}
if(ds.upause){const u=USERS.find(x=>x.id===ds.upause);teamDo('update',{id:u.id,active:!u.active}).then(ok=>ok&&toast(u.active?`${u.id} paused.`:`${u.id} is back.`));return}
if(ds.udel){const id=ds.udel;ask(`<h3>Remove ${esc(id)}?</h3><p class="muted" style="margin:0">Their past changes keep their name.</p><div class="acts"><button class="btn" value="no">Keep</button>${delBtn}</div>`,()=>teamDo('delete',{id}));return}
// licences
if(ds.licoff){licBarOff=true;licBar();return}
if(ds.act==='newlic'){openLic(null);return}
if(ds.openlic){openLic(LIC.find(x=>x.id===ds.openlic));return}
if(ds.renewlic){openLic(LIC.find(x=>x.id===ds.renewlic),true);return}
if(ds.dellic){const l=LIC.find(x=>x.id===ds.dellic);confirmDel(l.name||'this licence',()=>{const keep=strip(l);remove('licences',l.id);toast(`${l.name} deleted.`,()=>put('licences',l.id,keep));setTimeout(()=>{if(!LIC.some(x=>x.id===l.id))[l.file,...(l.history||[]).map(h=>h.file)].forEach(dropDoc)},9000)});return}
if(ds.lf){licF=ds.lf;render();return}
if(ds.act==='licrmfile'&&licDraft){const f=licDraft.file;if(f&&f.key!==licDraft._orig)dropDoc(f);licDraft.file=null;render();return}
if(ds.act==='licsave'){saveLic();return}
if(ds.act==='liccancel'){cancelLic();return}
// offer letters
if(ds.newoff){newOffer(ds.newoff);return}
if(ds.openoff){const o=OFF.find(x=>x.id===ds.openoff);offDraft={...structuredClone(o),head:{...OHEAD,...(o.head||{})},terms:[...(o.terms||[])]};render();window.scrollTo(0,0);return}
if(ds.offpdf){offerPdf(OFF.find(x=>x.id===ds.offpdf));return}
if(ds.dupoff){newOffer(null,OFF.find(x=>x.id===ds.dupoff));toast('Same terms copied. Add the new person’s details.');return}
if(ds.deloff){const o=OFF.find(x=>x.id===ds.deloff);confirmDel('the offer for '+(o.name||'this person'),()=>{const keep=strip(o);remove('offers',o.id);toast('Offer deleted.',()=>put('offers',o.id,keep))});return}
if(ds.of){offF=ds.of;render();return}
if(ds.act==='addterm'&&offDraft){(offDraft.terms=offDraft.terms||[]).push({label:'',value:''});render();document.querySelector(`tr[data-trow="${offDraft.terms.length-1}"] [data-ot=label]`)?.focus();return}
if(ds.delterm!=null&&offDraft){offDraft.terms.splice(+ds.delterm,1);render();return}
if(ds.act==='offsave'){saveOffer();return}
if(ds.act==='offpdfd'&&offDraft){offerPdf(offDraft);return}
if(ds.act==='offcancel'){offDraft=null;render();return}
// stock & indents
if(ds.ssub){stSub=ds.ssub;if(ds.ssub!=='indents')indDraft=null;render();return}
if(ds.act==='newind'){openIndent(null);return}
if(ds.openind){openIndent(IND.find(x=>x.id===ds.openind));return}
if(ds.indpdf){indentPdf(IND.find(x=>x.id===ds.indpdf));return}
if(ds.delind){const d=IND.find(x=>x.id===ds.delind);confirmDel('indent '+d.no,()=>{const keep=strip(d);remove('indents',d.id);toast(`Indent ${d.no} deleted.`,()=>put('indents',d.id,keep))});return}
if(ds.act==='indrow'&&indDraft){indDraft.items.push(blankIRow());render();document.querySelector(`tr[data-irow="${indDraft.items.length-1}"] [data-ii=name]`)?.focus();return}
if(ds.delirow!=null&&indDraft){indDraft.items.splice(+ds.delirow,1);render();return}
if(ds.act==='indsave'){saveIndent();return}
if(ds.act==='indpdfd'&&indDraft){indentPdf(indDraft);return}
if(ds.act==='indcancel'){indDraft=null;render();return}
if(ds.act==='stsave'){saveCount();return}
if(ds.act==='stfill'&&stDraft){for(const r of ledger(stDraft.date,stDraft.date,stDraft.counts))if(r.closing==null)stDraft.counts[r.key]=q3(r.expected);stDirty=true;render();return}
if(ds.rng){quickRange(ds.rng);return}
if(ds.act==='stcsv'){rangeCsv();return}
// packaging, vendors, book
if(ds.act==='addpkg'){pkgForm({});return}
if(ds.delpkg){const i=PM[ds.delpkg];confirmDel(i.name,()=>{const keep=strip(i);remove('packaging',i.id);toast(`${i.name} deleted.`,()=>put('packaging',i.id,keep))});return}
if(ds.act==='addven'){venForm({});return}
if(ds.editven){venForm(VEN.find(v=>v.id===ds.editven));return}
if(ds.delven){const v=VEN.find(x=>x.id===ds.delven);confirmDel(v.name,()=>{const keep=strip(v);remove('vendors',v.id);toast(`${v.name} deleted.`,()=>put('vendors',v.id,keep))});return}
if(ds.copy!=null){navigator.clipboard?.writeText(ds.copy).then(()=>toast('Number copied.'),()=>toast(ds.copy));return}
if(ds.act==='addtri'){trialForm({});return}
if(ds.bf){bookF=ds.bf;bookSel=null;render();return}
if(ds.tri){bookSel=ds.tri;render();return}
if(ds.edittri){trialForm(TRI.find(x=>x.id===ds.edittri));return}
if(ds.duptri){const t=TRI.find(x=>x.id===ds.duptri),n=(String(t.ver||'').match(/(\d+)/)||[])[1];trialForm({...strip(t),ver:n?String(t.ver).replace(n,+n+1):(t.ver||'Trial')+' 2',date:'',status:'Testing',notes:''});return}
if(ds.fb){feedbackForm(TRI.find(x=>x.id===ds.fb));return}
if(ds.delfb){const [id,i]=ds.delfb.split(':'),t=TRI.find(x=>x.id===id);put('trials',id,{...strip(t),feedback:t.feedback.filter((_,j)=>j!==+i)});return}
if(ds.deltri){const t=TRI.find(x=>x.id===ds.deltri);confirmDel(t.name+' '+(t.ver||''),()=>{const keep=strip(t);remove('trials',t.id);bookSel=null;toast('Trial deleted.',()=>put('trials',t.id,keep))});return}
if(ds.promote){promote(TRI.find(x=>x.id===ds.promote));return}
// settings
if(ds.act==='addb'){sDirty=true;(sDraft.bulk=sDraft.bulk||[]).push({min:'',pct:''});render();return}
if(ds.delb!=null){sDirty=true;sDraft.bulk.splice(+ds.delb,1);render();return}
if(ds.act==='menu'){menuDialog();return}
if(ds.menu1){menuDialog(ds.menu1);return}
if(ds.act==='addh'){sDirty=true;sDraft.heads.push({n:'New cost',p:0,c:''});render();return}
if(ds.delh!=null){sDirty=true;sDraft.heads.splice(+ds.delh,1);render();return}
if(ds.act==='sreset'){sDraft=null;sDirty=false;render();toast('Back to the saved settings.');return}
if(ds.act==='ssave'){const st=sDraft;if(100-ohSum(st)-num(st.profit)<=0){toast('Overheads plus profit must be under 100%.');return}
const clean={buffer:num(st.buffer),profit:num(st.profit),b2bProfit:num(st.b2bProfit),swiggy:Math.min(num(st.swiggy),95),roundTo:num(st.roundTo)||1,menuNote:String(st.menuNote??'').slice(0,200),bulk:(st.bulk||[]).map(t=>({min:Math.round(num(t.min)),pct:num(t.pct)})).filter(t=>t.min>0),heads:st.heads.filter(h=>h.n.trim()).map(h=>({n:h.n.trim(),p:num(h.p),c:(h.c||'').trim(),x:!!h.x}))};
put('settings','main',clean).then(ok=>{if(ok){S={...DEF,...clean};sDraft=null;sDirty=false;render();toast('Saved. Every recipe is re-priced.')}});return}
// editor
if(!draft)return;
if(ds.act==='parse'){applyParse($('#paste').value);return}
if(ds.act==='addrow'){draft.items.push({section:draft.items.at(-1)?.section||'Main',name:'',qty:'',unit:'g'});render();document.querySelector(`tr[data-row="${draft.items.length-1}"] [data-i=name]`)?.focus();return}
if(ds.delrow!=null){draft.items.splice(+ds.delrow,1);render();return}
if(ds.use!=null){const it=draft.items[+ds.use];it.name=match(it.name).name;render();return}
if(ds.addfrom!=null){const i=+ds.addfrom,it=draft.items[i];ingForm({name:it.name,packUnit:it.unit==='g'?'kg':it.unit==='ml'?'l':it.unit},(id,data)=>{it.name=data.name;setTimeout(render,50)});return}
if(ds.addpk){(draft.pack[ds.addpk]=draft.pack[ds.addpk]||[]).push({name:'',qty:1});render();return}
if(ds.delpk){const [k,i]=ds.delpk.split(':');draft.pack[k].splice(+i,1);render();return}
if(ds.act==='addstep'){draft.sop.push('');render();document.querySelector(`[data-s2="${draft.sop.length-1}"]`)?.focus();return}
if(ds.delstep!=null){draft.sop.splice(+ds.delstep,1);render();return}
if(ds.mv){const [i,dir]=ds.mv.split(':').map(Number),j=i+dir;if(j<0||j>=draft.sop.length)return;[draft.sop[i],draft.sop[j]]=[draft.sop[j],draft.sop[i]];render();return}
if(ds.act==='save'){saveDraft();return}
if(ds.act==='cancel'){draft=null;location.hash='#recipes';setView('recipes');return}
});
document.addEventListener('input',e=>{const t=e.target,ds=t.dataset;
if(t.id==='q'){q=t.value;const p=t.selectionStart;render();const n=$('#q');n.focus();n.setSelectionRange(p,p);return}
if(t.id==='vq'||t.id==='pq'){if(t.id==='vq')vq=t.value;else pq=t.value;const id=t.id,p=t.selectionStart;render();const n=$('#'+id);n.focus();n.setSelectionRange(p,p);return}
if(t.id==='licq'){licQ=t.value;const p=t.selectionStart;render();const n=$('#licq');n.focus();n.setSelectionRange(p,p);return}
if(ds.l&&licDraft){licDraft[ds.l]=t.type==='checkbox'?t.checked:t.value;if(ds.l==='noExpiry')render();return}
if(t.id==='offq'){offQ=t.value;const p=t.selectionStart;render();const n=$('#offq');n.focus();n.setSelectionRange(p,p);return}
if(offDraft&&(ds.o||ds.oh||ds.ot)){if(ds.oh)offDraft.head[ds.oh]=t.value;else if(ds.ot)offDraft.terms[+t.closest('tr').dataset.trow][ds.ot]=t.value;
else if(ds.o==='type'){const ty=t.value;offDraft={...structuredClone(ODEF[ty]),...Object.fromEntries(Object.entries(offDraft).filter(([k,v])=>v!==''&&!(k in ODEF[offDraft.type]&&v===ODEF[offDraft.type][k]))),type:ty,ref:offDraft.id?offDraft.ref:offRef(ty,offDraft.date)};render();return}
else offDraft[ds.o]=t.type==='checkbox'?t.checked:t.value;
cancelAnimationFrame(offPrev.f);offPrev.f=requestAnimationFrame(offPrev);return}
if(t.id==='stq'){stq=t.value;const p=t.selectionStart;render();const n=$('#stq');n.focus();n.setSelectionRange(p,p);return}
if(ds.sc!=null&&stDraft){stDraft.counts[ds.sc]=t.value;stDirty=true;stCalc();return}
if(ds.ind&&indDraft){indDraft[ds.ind]=t.value;return}
if(ds.ii&&indDraft){const i=+t.closest('tr').dataset.irow,it=indDraft.items[i];it[ds.ii]=t.value;
if(ds.ii==='name'){const x=findItem(t.value),k=x?x.key:'';if(k!==it.key){it.key=k;if(x){it.unit=x.unit;it.name=x.name;if(it.price==='')it.price=+x.price.toFixed(2);if(it.inHand==='')it.inHand=+inHandAt(k,indDraft.date||today(),indDraft.id).toFixed(3)}else it.unit='';
const p=t.selectionStart;render();const n=document.querySelector(`tr[data-irow="${i}"] [data-ii=name]`);n?.focus();n?.setSelectionRange(p,p);return}}
indCalc();return}
if(t.id==='iq'){iq=t.value;const p=t.selectionStart;render();const n=$('#iq');n.focus();n.setSelectionRange(p,p);return}
if(view==='settings'&&sDraft){if(ds.s){sDirty=true;sDraft[ds.s]=t.value}else if(ds.b!=null){sDirty=true;sDraft.bulk[+ds.b][ds.k]=t.value;return}else if(ds.h!=null){sDirty=true;sDraft.heads[+ds.h][ds.k]=ds.k==='x'?t.checked:t.value}else return;
if(t.type!=='checkbox'&&ds.k!=='n'&&ds.k!=='c'){const share=100-ohSum(sDraft)-num(sDraft.profit);document.querySelector('.share').textContent=pc(share)}return}
if(!draft)return;
if(ds.d){draft[ds.d]=t.value;if(ds.d==='yieldType'){const w=t.value==='weight';if(w?num(draft.yield)<100:num(draft.yield)>=100)draft.yield='';if(w&&draft.unitName==='cookie')draft.unitName='';render();return}if(ds.d==='yield'||ds.d==='unitName'||ds.d==='sizes')edCosts();return}
if(ds.i){const i=+t.closest('tr').dataset.row;draft.items[i][ds.i]=t.value;edCosts();return}
if(ds.pk){const [k,i]=t.closest('tr').dataset.pr.split(':');draft.pack[k][+i][ds.pk]=t.value;edCosts();return}
if(ds.pper!=null){draft.pack.bulkPer=t.value;edCosts();return}
if(ds.s2!=null){draft.sop[+ds.s2]=t.value}
});
document.addEventListener('change',e=>{const t=e.target,ds=t.dataset;
if(t.id==='licfile'&&t.files[0]){pickLicFile(t.files[0]);return}
if(ds.l&&licDraft&&(ds.l==='expiryDate'||ds.l==='category')){render();return}
if(t.id==='stdate'&&t.value){if(stDirty&&!confirm('Discard the unsaved count for this date?')){t.value=stDate;return}stDate=t.value;stDraft=null;render();return}
if((t.id==='rfrom'||t.id==='rto')&&t.value){if(t.id==='rfrom')rFrom=t.value;else rTo=t.value;render();return}
if(view==='settings'&&(ds.s||ds.h!=null||ds.b!=null)){render();return}
if(ds.urole){teamDo('update',{id:ds.urole,role:t.value}).then(ok=>ok?toast('Role updated.'):render());return}
if(t.id==='file'&&t.files[0]){const f=t.files[0];if(f.size>500000){impMsg='That file is too big; paste the text instead.';render();return}f.text().then(x=>{$('#paste').value=x;applyParse(x)});return}
if(ds.pmode!=null&&draft){draft.pack.b2bMode=t.value;render();return}
const pr=t.closest('tr[data-pkg]');
if(pr&&ds.pf){const i=PM[pr.dataset.pkg];if(!i)return;const v=ds.pf==='name'||ds.pf==='vendor'?t.value.trim():num(t.value);
if(ds.pf==='name'&&!v){t.value=i.name;return}if(ds.pf==='packQty'&&v<=0){t.value=i.packQty;toast('Pieces in a pack must be above zero.');return}
if(i[ds.pf]===v)return;put('packaging',i.id,{...strip(i),[ds.pf]:v,updated:new Date().toISOString().slice(0,10)}).then(ok=>ok&&toast(`${i.name} updated. Recipes re-priced.`));return}
const tr=t.closest('tr[data-ing]');
if(tr&&ds.f){const i=IM[tr.dataset.ing];if(!i)return;const v=ds.f==='name'||ds.f==='packUnit'?t.value.trim():num(t.value);
if(ds.f==='name'&&!v){t.value=i.name;return}if(ds.f==='packQty'&&v<=0){t.value=i.packQty;toast('Pack size must be above zero.');return}
if(i[ds.f]===v)return;put('ingredients',i.id,{...strip(i),[ds.f]:v,updated:new Date().toISOString().slice(0,10)}).then(ok=>ok&&toast(`${i.name} updated. Recipes re-costed.`))}
});
document.addEventListener('focusout',()=>{setTimeout(()=>{if(pendIng&&!document.activeElement?.closest('#itab,#ptab,#stockApp,.olgrid,.liced')){pendIng=false;render()}},0)});
function refresh(){sync();if(view==='edit'){edCosts();return}if((view==='ingredients'&&document.activeElement?.closest('#itab'))||(view==='packaging'&&document.activeElement?.closest('#ptab'))||(view==='stock'&&document.activeElement?.matches('#stockApp input,#stockApp textarea,#stockApp select'))||(view==='offers'&&document.activeElement?.closest('.olgrid,#offq'))||(view==='licences'&&document.activeElement?.closest('.liced,#licq'))){pendIng=true;return}if(view==='settings'){if(sDirty)return;sDraft=null}render()}
function route(){const h=location.hash.slice(1);if(view==='edit'&&draft&&!h)return;if(h&&h!==view)vq='';
if(['recipes','ingredients','settings','team','packaging','vendors','book','stock','offers','licences'].includes(h)){if(h==='offers'&&MODE==='api'&&me?.role!=='admin'){setView('recipes');return}if(view==='edit'&&draft){draft=null}if(h==='settings'){sDraft=null;sDirty=false}if(h==='team'){if(MODE!=='api'||me?.role!=='admin'){setView('recipes');return}USERS=[];setView('team');loadTeam();return}setView(h)}
else if(!h)setView('recipes')}
addEventListener('hashchange',route);

/* ---------- connect ---------- */
if(MODE==='api'){
$('#shell').hidden=true;
fetch('/api/me',{credentials:'same-origin'}).then(r=>r.ok?r.json():Promise.reject()).then(j=>{setMe(j.me);$('#shell').hidden=false;startApi()}).catch(()=>showLogin());
}else{
route();
(async()=>{
const timer=setTimeout(()=>{if(!loaded.i||!loaded.r){$('#note').innerHTML='<div class="banner">Your saved data is taking a while. It’ll appear here as soon as it arrives.</div>'}},10000);
let user=null;
try{[db,user,dl]=await Promise.all([claude.use('db'),claude.use('user').catch(()=>null),claude.use('downloads').catch(()=>null)])}catch(e){db=null}
live=true;
if(!db){clearTimeout(timer);render();return}
try{const w=await user?.can?.('data.write');if(w===false){canWrite=false;canSettings=false}}catch(e){}
const done=k=>{loaded[k]=true;if(loaded.i&&loaded.r){clearTimeout(timer);if($('#note').textContent.includes('taking a while'))$('#note').innerHTML=''}};
const err=()=>{clearTimeout(timer);$('#note').innerHTML='<div class="banner bad">Couldn’t load your saved data right now. Reopen the page in a little while.</div>'};
db.collection('ingredients').onSnapshot(s=>{ING=s.docs.map(d=>({id:d.id,...d.data()}));if(!s.metadata.fromCache)done('i');refresh()},err);
db.collection('recipes').onSnapshot(s=>{REC=s.docs.map(d=>({id:d.id,...d.data()}));if(!s.metadata.fromCache)done('r');refresh()},err);
db.collection('vendors').onSnapshot(s=>{VEN=s.docs.map(d=>({id:d.id,...d.data()}));refresh()},()=>{});
db.collection('packaging').onSnapshot(s=>{PKG=s.docs.map(d=>({id:d.id,...d.data()}));refresh()},()=>{});
db.collection('trials').onSnapshot(s=>{TRI=s.docs.map(d=>({id:d.id,...d.data()}));refresh()},()=>{});
db.collection('indents').onSnapshot(s=>{IND=s.docs.map(d=>({id:d.id,...d.data()}));refresh()},()=>{});
db.collection('licences').onSnapshot(s=>{LIC=s.docs.map(d=>({id:d.id,...d.data()}));refresh()},()=>{});
claude.use('assets').then(a=>{AS=a;if(view==='licences')render()},()=>{});
db.collection('offers').onSnapshot(s=>{OFF=s.docs.map(d=>({id:d.id,...d.data()}));refresh()},()=>{});
db.collection('stock').onSnapshot(s=>{STK=s.docs.map(d=>({id:d.id,...d.data()}));refresh()},()=>{});
db.doc('settings/main').onSnapshot(s=>{S=s.exists?{...DEF,...s.data()}:structuredClone(DEF);done('s');refresh()},()=>{});
})();
}
}
