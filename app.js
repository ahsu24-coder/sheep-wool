{
const ART={
food:'<path d="M3 12h18a9 9 0 0 1-6 8H9a9 9 0 0 1-6-8zM8 8.500c0-2 2-2 2-4M13 8.500c0-2 2-2 2-4"/>',
yoga:'<circle cx="12" cy="4.500" r="2"/><path d="M12 8v6M12 8.500c-2 3-4.500 4-8 4M12 8.500c2 3 4.500 4 8 4M12 14c-3.500 0-7 2-7 4.700h14C19 16 15.500 14 12 14z"/>',
workout:'<path d="M6.500 6.500v11M3 9.500v5M17.500 6.500v11M21 9.500v5M6.500 12h11"/>',
fun:'<path d="M9 17.500V6l10-2v11.500"/><circle cx="6.500" cy="17.500" r="2.500"/><circle cx="16.500" cy="15.500" r="2.500"/>',
art:'<path d="M3 20.500h18M5 17.500v-7M9.700 17.500v-7M14.300 17.500v-7M19 17.500v-7M3 10.500l9-6.500 9 6.500zM4 17.500h16"/>',
bday:'<path d="M4.500 11.500V20h15v-8.500M3 7.500h18v4H3zM12 7.500V20M12 7.500C7 7.500 7 3 9.500 3.500 11 3.800 12 7.500 12 7.500s1-3.700 2.500-4C17 3 17 7.500 12 7.500z"/>',
all:'<path d="M4 4h6.500v6.500H4zM13.500 4H20v6.500h-6.500zM4 13.500h6.500V20H4zM13.500 13.500H20V20h-6.500z"/>',
free:'<circle cx="12" cy="12" r="9"/><path d="m15.500 8.500-2 5-5 2 2-5z"/>',
saved:'<path d="M12 20s-8-5-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 9c0 6-8 11-8 11z"/>',
deals:'<path d="M4 4h7.500l8.500 8.500a1.800 1.800 0 0 1 0 2.500l-5 5a1.800 1.800 0 0 1-2.500 0L4 11.500z"/><circle cx="8.500" cy="8.500" r="1.300"/>',
wool:'<path d="M7 18a4 4 0 0 1-2.500-7A4 4 0 0 1 9 6.200a4.200 4.200 0 0 1 6.500.2A4 4 0 0 1 19.500 11 4 4 0 0 1 17 18a5 5 0 0 1-10 0z"/><path d="M10 12h.01M14 12h.01M10.700 15q1.300 1 2.600 0"/>',
pin:'<path d="M12 21s7-6 7-11.500a7 7 0 0 0-14 0C5 15 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.300"/>',
time:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',money:'<circle cx="12" cy="12" r="9"/><path d="M14.800 9.300c-.5-1-1.500-1.400-2.800-1.400-1.600 0-2.700.8-2.700 2 0 2.800 5.600 1.400 5.600 4.200 0 1.300-1.200 2.100-2.900 2.100-1.500 0-2.600-.6-3-1.700M12 6.300v11.400"/>',
cal:'<path d="M4 6h16v14H4zM4 10.500h16M8 3.500V7M16 3.500V7"/>',car:'<path d="M3.500 16.500v-4l2-5.500h13l2 5.500v4zM3.500 12.500h17M6 16.500V19M18 16.500V19"/>',dir:'<path d="M20.500 3.500 3.500 10.500l7 3 3 7z"/>',
find:'<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>',gps:'<circle cx="12" cy="12" r="6.500"/><circle cx="12" cy="12" r="2"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3"/>',down:'<path d="m7 10 5 5 5-5"/>',spark:'<path d="M12 3l2 6.5L20.500 11.500 14 13.500 12 20l-2-6.500L3.500 11.500 10 9.500z"/>',next:'<path d="m9.500 6 6 6-6 6"/>',x:'<path d="M7 7l10 10M17 7 7 17"/>',plus:'<path d="M12 5v14M5 12h14"/>',smile:'<circle cx="12" cy="12" r="8.500"/><path d="M8.500 14q3.500 3.500 7 0M9 9.500v.500M15 9.500v.500"/>',user:'<circle cx="12" cy="8.500" r="4"/><path d="M4.500 20c.8-4 3.800-6 7.500-6s6.700 2 7.500 6"/>',phone:'<path d="M7 3h10v18H7zM11 18h2"/>',ok:'<path d="m5 12.500 4.500 4.500L19 7.500"/>'};
const ic=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ART[k]}</svg>`;
const LV=[0,50,150,400,1000],CATS={trial:['ballet','lilac'],deal:['tag','navy'],app:['phone','sky'],food:['taco','sun'],yoga:['lotus','mint'],workout:['lift','tomato'],fun:['mirrorball','pink'],art:['museum','teal'],bday:['birthday','cream']},LIKES=['food','yoga','workout','fun','art'],TINT=['sun','tomato','mint','sky','lilac','pink','teal','cream','navy'];
const $=i=>document.getElementById(i),tidy=s=>String(s??'').replace(/[\u2018\u2019\u02bc\uff07]/g,"'"),esc=s=>tidy(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k),url=u=>/^https:\/\//.test(u)?esc(u):'',q=encodeURIComponent;
const cat=c=>LIKES.includes(c)||c==='bday'?c:'fun';
// ---- saved state: every entry has u (last change) and x (removed), so two devices can be merged
let S={p:{u:0,zip:'94102',lat:37.779,lng:-122.419,lang:'en'},saved:{},hidden:{},wool:{},found:null};
try{const x=JSON.parse(localStorage.getItem('wool1'));if(x&&x.p)S={...S,...x}}catch(e){}
// A personal link looks like #z94102&n=Name. The part after # never reaches the server, and the name is kept only on the phone (and in her own backup code).
const nameOf=x=>String(x||'').replace(/[\u2018\u2019]/g,"'").replace(/[^\p{L}\p{M}\p{N} '.-]/gu,'').trim().slice(0,20).trim();
const LINK=location.hash.slice(1).split('&'),linkZip=(LINK.find(x=>/^z\d{5}$/.test(x))||'').slice(1);
let linkName='';try{linkName=nameOf(decodeURIComponent((LINK.find(x=>x.startsWith('n='))||'').slice(2).replace(/\+/g,' ')))}catch(e){}
const linkLook=(LINK.find(x=>/^k=\d{6}$/.test(x))||'').slice(2);
if(linkName&&S.p.name===undefined||linkLook&&S.p.look===undefined){S.p.name??=linkName||undefined;S.p.look??=linkLook||undefined;try{localStorage.setItem('wool1',JSON.stringify(S))}catch(e){}}
const nm=()=>nameOf(S.p.name);
let feed=null,feedErr=false,F={cat:'all',day:'any',far:'999',only:false,q:''},tab='free',sheet=null,doc=null,db=null,canSync=false,synced=false,busy=false,again=false,sample=null,asking=false,note='',zips=null,asked=false,cele=null;
const T=()=>WORDS[S.p.lang]||WORDS.en,zh=()=>S.p.lang==='zh',loc=()=>zh()?'zh-CN':'en-US';
const L=o=>o&&typeof o==='object'?(o[S.p.lang]||o.en||''):(o||''),has=(o,id)=>own(o,id)&&!o[id].x,live=o=>Object.entries(o).filter(([,v])=>v&&!v.x);
const usd=n=>'$'+(Math.round(n*100)/100).toLocaleString('en-US'),likes=()=>Array.isArray(S.p.likes)?S.p.likes:[];
const store=()=>{try{localStorage.setItem('wool1',JSON.stringify(S))}catch(e){}};
function keep(){store();push()}
// A street address never leaves the phone in a backup or in the account copy: those get the middle of the zip code
const pack=()=>{const p={...S.p};if(p.addr){p.lat=p.zlat;p.lng=p.zlng}delete p.addr;delete p.zlat;delete p.zlng;return JSON.parse(JSON.stringify({p,saved:S.saved,hidden:S.hidden,wool:S.wool}))};
const spot=()=>S.p.addr==='@'?T().here:S.p.addr||T().near(S.p.zip);
function merge(r){
  if(!r||typeof r!=='object')return;
  for(const k of['saved','hidden','wool'])for(const[i,v]of Object.entries(r[k]||{}))if(v&&typeof v==='object'&&(!own(S[k],i)||(+v.u||0)>(+S[k][i].u||0)))S[k][i]=v;
  if(r.p&&(+r.p.u||0)>S.p.u&&/^\d{5}$/.test(r.p.zip)&&isFinite(r.p.lat)&&isFinite(r.p.lng))S.p={...r.p,name:r.p.name??S.p.name,look:r.p.look??S.p.look,lang:r.p.lang==='zh'?'zh':'en'};
}
async function push(){
  if(!doc||!canSync)return;if(busy){again=true;return}
  const was=!!me+'|'+synced;busy=true;try{await doc.set(pack());synced=true}catch(e){synced=false;if(e?.code==='invalid_argument')doc=null}
  busy=false;if(was!==!!me+'|'+synced&&tab==='wool')draw();if(again){again=false;push()}
}
// ---- optional sign-in on the site (Supabase): email, then a short code. Both values below are public by design; the database lets each person read only their own row (setup.sql). Empty values hide sign-in. Never put a secret key here.
const ACC={url:'',key:''};
let me=null,late=0;const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
async function api(path,body,at,head){
  const res=await fetch(ACC.url+path,{method:body?'POST':'GET',headers:{apikey:ACC.key,...(body?{'Content-Type':'application/json'}:{}),...(at?{Authorization:'Bearer '+at}:{}),...head},body:body&&JSON.stringify(body)});
  const x=await res.text();let j=null;try{j=JSON.parse(x)}catch(e){}
  if(!res.ok)throw{status:res.status,code:j?.error_code||j?.code||''};return j;
}
const session=j=>{me={at:j.access_token,rt:j.refresh_token,exp:Date.now()+(+j.expires_in||3600)*1e3,uid:j.user.id,email:j.user.email};ls('wool-me',me)};
// The key for a visit lasts about an hour. One tab at a time swaps it for a new one; if the service says it is no longer valid, she signs in again and her wool stays on the phone.
async function access(){
  const go=async()=>{me=ls('wool-me')||me;if(!me)throw{status:401};if(me.exp-Date.now()>6e4)return me.at;
    try{session(await api('/auth/v1/token?grant_type=refresh_token',{refresh_token:me.rt}))}catch(e){if(e?.status===400||e?.status===401||e?.status===403)signOut();throw e}return me.at};
  return navigator.locks?navigator.locks.request('wool-me',go):go();
}
function signOut(){me=null;doc=null;canSync=synced=false;ls('wool-me',null)}
// Saving first reads what other phones saved, joins the two, then writes, so no phone erases another one's wool
const cloud={async set(){
  const at=await access(),uid=me.uid,was=JSON.stringify(pack()),far=(await api('/rest/v1/wool?select=state&user_id=eq.'+uid,null,at))?.[0]?.state;
  if(me?.uid!==uid)return;
  if(ls('wool-uid')!==uid){if(ls('wool-uid')){ls('wool-old',pack());S.saved={};S.hidden={};S.wool={}}if(far?.p?.likes?.length&&!likes().length)S.p.likes=far.p.likes}
  merge(far);store();const all=pack();
  await api('/rest/v1/wool?on_conflict=user_id',{user_id:uid,state:all,updated_at:new Date().toISOString()},at,{Prefer:'resolution=merge-duplicates,return=minimal'});
  ls('wool-uid',uid);if(JSON.stringify(all)!==was&&!sheet&&!F.q)draw();
}};
async function sync(){if(!me)return;doc=cloud;canSync=true;await push()}
const accErr=e=>{const t=T();return!e?.status?t.aNet:e.status===429?t.aWait:/signup|otp_disabled|not_allowed/.test(e.code)?t.aNo:/email/.test(e.code)&&!/send/.test(e.code)?t.aBad:t.aFail};
async function sendCode(email,err){
  if(busyA)return;const w=Math.ceil((late-Date.now())/1e3);if(w>0){err(T().aSoon(w));return}
  busyA=true;err(T().aSend);try{await api('/auth/v1/otp',{email,create_user:true});late=Date.now()+6e4;ls('wool-code',{email,t:Date.now()});show({k:'acc',email});$('a-c')?.focus()}catch(e){err(accErr(e))}busyA=false;
}
async function useCode(email,token,err){
  if(busyA)return;if(!/^\d{6,10}$/.test(token)){err(T().aCode);return}
  busyA=true;err(T().aLook);try{session(await api('/auth/v1/verify',{type:'email',email,token}));ls('wool-code',null);await sync();hide();draw();toast(synced?T().aIn:T().aLater)}catch(e){err(e?.status===403||e?.status===400||e?.status===422?T().aWrong:accErr(e))}busyA=false;
}
let busyA=false;
// ---- dates: the feed's times are in the feed's own time zone
const nowIn=tz=>{const p={};try{new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).forEach(x=>p[x.type]=x.value)}catch(e){return nowIn('America/Los_Angeles')}return{d:`${p.year}-${p.month}-${p.day}`,t:`${p.hour}:${p.minute}`}};
const now=()=>nowIn(feed?.tz||'America/Los_Angeles');
const dn=s=>Math.round(Date.UTC(+s.slice(0,4),s.slice(5,7)-1,+s.slice(8,10))/864e5),iso=n=>new Date(n*864e5).toISOString().slice(0,10);
const fmt=(s,o)=>new Intl.DateTimeFormat(loc(),{timeZone:'UTC',...o}).format(new Date(dn(s)*864e5));
const clock=t=>{let[h,m]=t.split(':').map(Number);if(h===23&&m===59){h=24;m=0}return zh()?`${h}:${String(m).padStart(2,'0')}`:`${h%12||12}${m?':'+String(m).padStart(2,'0'):''} ${h>=12&&h<24?'PM':'AM'}`};
const dayName=x=>x.in===0?T().today:x.in===1?T().tom:fmt(x.next,{weekday:'short',month:'short',day:'numeric'});
const miles=x=>{if(x.lat==null)return null;const r=Math.PI/180,a=Math.sin((x.lat-S.p.lat)*r/2)**2+Math.cos(x.lat*r)*Math.cos(S.p.lat*r)*Math.sin((x.lng-S.p.lng)*r/2)**2;return 7918*Math.asin(Math.sqrt(a))};
const dist=x=>{if(x.mi==null)return'';if(x.tba)return T().tba+' · '+T().tbaS;const m=x.mi<10?x.mi.toFixed(1):Math.round(x.mi),w=Math.max(1,Math.round(x.mi*25));return`${T().mi(m)}${w<=35?' · '+T().walk(w):''}`},far1=x=>x.mi==null?'':x.tba?T().tba:T().mi(x.mi<10?x.mi.toFixed(1):Math.round(x.mi));
function ready(){
  if(!feed)return[];const n=now(),t0=dn(n.d);
  return feed.items.map(x=>{const ds=(x.dates||[]).filter(d=>d>n.d||(d===n.d&&(x.end||x.start||'23:59')>n.t));
    if((x.dates||[]).length&&!ds.length)return null;
    let y={...x,cat:cat(x.cat),ds,next:ds[0]||null,in:ds[0]?dn(ds[0])-t0:null};
    if(x.spots?.length){const s=x.spots.map(s=>({...s,mi:miles(s)})).sort((a,b)=>a.mi-b.mi)[0];y=s.mi>45&&x.us?{...y,mi:null}:{...y,...s,more:x.spots.length-1}}else y.mi=miles(x);
    return y}).filter(x=>x&&(x.mi==null||x.mi<=45));
}
const found=()=>{const f=S.found;return f&&f.zip===S.p.zip&&f.at>Date.now()-1728e5&&Array.isArray(f.items)?f.items.map(x=>({...x,cat:cat(x.cat),wt:x.what,ds:[],next:null,in:null,mi:null})):[]};
const get=id=>[...ready(),...found()].find(x=>x.id===id);
const when=x=>x.wt?esc(L(x.wt)):x.next?esc(dayName(x))+(x.start?(zh()?' ':', ')+clock(x.start):''):T().anyT;
// ---- drawings
function sheep(tot,plain,who){
  const lv=LV.filter(x=>tot>=x).length-1,c=lv===4?'#ffdf7e':'#fff',e=lv===4?'#f0bd3d':'#dcebe2',R=[31,37,43,50,50][lv],n=12,rx=[44,50,58,66,66][lv],ry=[26,32,38,44,44][lv],cy=126-lv*3;
  let b='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2;b+=`<circle cx="${150+Math.cos(a)*rx}" cy="${cy+Math.sin(a)*ry}" r="${R}"/>`}
  const leg=x=>`<rect x="${x}" y="168" width="15" height="52" rx="7.500" fill="#3a3f4b"/>`;
  const gx=150-rx-R-59,box=who?`${((gx-44+150+rx+R)/2-176).toFixed()} 20 352 212`:'26 20 248 212';
  return`<svg viewBox="${box}" ${plain?'aria-hidden="true"':`role="img" aria-label="${T().lv[lv]}"`}>${who?`<ellipse cx="${gx}" cy="219" rx="25" ry="6" fill="#0b5a3322"/>`:''}<g class="shp"><ellipse cx="150" cy="219" rx="${74+lv*8}" ry="9" fill="#0b5a3322"/>${leg(110)+leg(130)+leg(156)+leg(176)}<g fill="${e}" transform="translate(0 5)">${b}</g><g fill="${c}">${b}<ellipse cx="150" cy="${cy}" rx="${rx}" ry="${ry}"/></g>
<g transform="translate(150 ${cy-4}) scale(.94)"><g fill="#3a3f4b"><ellipse cx="-45" cy="-11" rx="19" ry="9" transform="rotate(-18 -45 -11)"/><ellipse cx="45" cy="-11" rx="19" ry="9" transform="rotate(18 45 -11)"/><path d="M0-36c27 0 40 16 40 39 0 27-18 46-40 46s-40-19-40-46c0-23 13-39 40-39z"/></g><g fill="${c}"><circle cy="-36" r="16"/><circle cx="-19" cy="-31" r="13"/><circle cx="19" cy="-31" r="13"/></g><g fill="#fff"><circle cx="-16" cy="2" r="11"/><circle cx="16" cy="2" r="11"/></g><g fill="#14161c"><circle cx="-15" cy="3" r="7.200"/><circle cx="15" cy="3" r="7.200"/></g><g fill="#fff"><circle cx="-12" cy="0" r="2.700"/><circle cx="18" cy="0" r="2.700"/></g><g fill="#ff9eb5"><ellipse cx="-28" cy="19" rx="7" ry="5"/><ellipse cx="28" cy="19" rx="7" ry="5"/><path d="M-4 18h8l-4 4.500z"/></g><path d="M-7 26q3.500 5 7 0q3.500 5 7 0" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round"/></g></g>${who?`<g transform="translate(${gx} 220)">${girl(who===1?S.p.look:who)}</g><g fill="${c}" stroke="${e}" stroke-width="1.500"><path class="bit" d="M${gx+76} 160a5 5 0 0 1 9-3 6 6 0 0 1 6 9 5 5 0 0 1-9 3 5 5 0 0 1-6-9z"/><path d="M${gx+44} 214a6 6 0 0 1 9-6 8 8 0 0 1 14 1 6 6 0 0 1 4 10h-24a5 5 0 0 1-3-5z"/></g>`:''}</svg>`;
}
const total=()=>live(S.wool).reduce((s,[,v])=>s+(+v.v||0),0);
// ---- pieces
const heart=id=>`<button class="ht" data-a="save" data-id="${esc(id)}" aria-pressed="${has(S.saved,id)}" aria-label="${T().save}">${ic('saved')}</button>`;
const tint=x=>'t-'+(TINT.includes(x.tint)?x.tint:CATS[x.cat][1]),pic=n=>`<img src="art/${/^[a-z]+$/.test(n)?n:'gift'}.webp" alt="" width="256" height="256" decoding="async">`,art=x=>pic(x.art||CATS[x.cat][0]);
const logo=x=>/^[a-z0-9-]+\.(png|svg)$/.test(x.logo)?`<img class="lg" src="logos/${x.logo}" alt="" decoding="async">`:'',who=x=>`<p class="who">${esc(x.place)}</p>`;
const price=x=>x.kind==='deal'&&+x.price?(x.about?T().about:'')+'$'+ +x.price:'';
const val=x=>price(x)?`<span class="val pay">${price(x)} · ${esc(L(x.per))}</span>`:+x.worth>=1?`<span class="val">${T().sv(+x.worth)}</span>`:'';
const card=x=>`<article class="card"><div class="ph ${tint(x)}">${art(x)}${logo(x)}${val(x)}</div><div class="tx"><h3><button class="open" data-a="open" data-id="${esc(x.id)}">${esc(L(x.title))}</button></h3>${who(x)}<p>${[when(x),far1(x)].filter(Boolean).join(' · ')}</p><p class="tip">${esc(L(x.tip)||T().noTip)}</p></div>${heart(x.id)}</article>`;
const mini=x=>`<article class="card mini"><div class="ph ${tint(x)}">${art(x)}${logo(x)}</div><div class="tx"><h3><button class="open" data-a="open" data-id="${esc(x.id)}">${esc(L(x.title))}</button></h3>${who(x)}</div></article>`;
const row=(k,h,xs,s,f)=>xs.length?`<section><div class="sh"><div><h2>${h}</h2>${s?`<p>${s}</p>`:''}</div>${k==='deal'?`<a class="all" href="#deals" aria-label="${T().all} ${h}">${ic('next')}</a>`:k?`<button class="all" data-a="cat" data-v="${k}" aria-label="${T().all} ${h}">${ic('next')}</button>`:''}</div><div class="rail">${xs.map(f||card).join('')}</div></section>`:'';
const empty=(h,s,a,b)=>`<div class="empty"><div class="puf">${sheep(0,1)}</div><p class="r">${h}</p><p>${s}</p>${a?`<button class="btn go" data-a="${a}">${b}</button>`:''}</div>`;
const foot=()=>`<footer class="foot"><div class="seg" role="group" aria-label="Language / 语言"><button data-a="lang" data-v="en" aria-pressed="${!zh()}">English</button><button data-a="lang" data-v="zh" lang="zh-Hans" aria-pressed="${zh()}">简体中文</button></div><p>${T().foot}</p></footer>`;
const filtered=()=>F.cat!=='all'||F.day!=='any'||F.far!=='999'||F.only||!!F.q.trim();
const inCat=(x,c)=>c==='all'||x.cat===c||x.kind===c;
const week=()=>{const t0=dn(now().d),wd=new Date(t0*864e5).getUTCDay();return(wd===0?[0]:[6-wd,7-wd]).map(i=>iso(t0+i))};
const pool=()=>{const skip={};for(const[,v]of live(S.hidden))skip[v.c]=(skip[v.c]||0)+1;
  const pts=x=>(x.in??0)*100+(x.mi??12)*(x.next?6:20)+(x.free==='buy'?400:0)+(x.kind==='deal'?5000:0)-(likes().includes(x.cat)?60:0)+((skip[x.cat]||0)>=3?1000:0);
  return ready().filter(x=>!has(S.hidden,x.id)).sort((a,b)=>pts(a)-pts(b))};
// Search over the checked list: every word must fit, filler words like "free" are ignored
const bare=s=>tidy(s).replace(/'/g,'').toLowerCase(),terms=()=>bare(F.q).replace(/免费的?|附近的?/g,' ').split(/[\s,.!?，。]+/).filter(w=>w&&!/^(free|the|a|an|for|in|near|me|and|or|to|of|class|classes|places?)$/.test(w)).map(w=>w.length>3?w.replace(/s$/,''):w);
const hit=(x,ws)=>{const h=[x.title.en,x.title.zh,x.place,L(x.what),x.what.en,x.what.zh,x.addr,WORDS.en.cats[x.cat],WORDS.zh.cats[x.cat],WORDS.en.cats[x.kind],WORDS.zh.cats[x.kind]].map(bare).join(' ');return ws.every(w=>h.includes(w))};
// Web search costs nothing here: it opens ChatGPT with the question filled in. Only the zip code goes along, never the address
const gptQ=()=>{const t=T();return t.gptQ(F.q.trim(),S.p.zip,likes().map(k=>t.cats[k]).filter(Boolean).join(zh()?'、':', '))};
// A message she can give her own ChatGPT Dot, so it reads the plain page (today.html) each morning. It holds her zip code and likes, never her name or street.
const PLAIN='https://ahsu24-coder.github.io/sheep-wool/today.html',dotMsg=()=>T().dotM(PLAIN,S.p.zip,likes().map(k=>T().cats[k]).filter(Boolean).join(zh()?'、':', '));
let noDot=false;try{noDot=!!localStorage.getItem('nodot')}catch(e){}
const dotDone=()=>{noDot=true;try{localStorage.setItem('nodot','1')}catch(e){}};
const dotCard=()=>noDot||installCard()?'':`<div class="inst dotc"><img src="icon.svg" alt=""><div><p class="r">${T().dotH}</p><p>${T().dotS}</p><button class="btn go" data-a="dot">${T().dotB}</button></div><button class="x" data-a="nodot" aria-label="${T().close}">${ic('x')}</button></div>`;
const gptB=c=>`<a class="btn ${c}" data-a="gpt" href="https://chatgpt.com/?hints=search&q=${q(gptQ())}" target="_blank" rel="noopener">${T().gptB}</a>`;
const gpt=()=>{const t=T(),w=F.q.trim();return`<a class="gpt" data-a="gpt" href="https://chatgpt.com/?hints=search&q=${q(gptQ())}" target="_blank" rel="noopener">${ic('spark')}<span><b>${w?t.gptW(esc(w)):t.gptA}</b>${w?`<small>${t.gptS}</small>`:''}</span>${ic('next')}</a>`};
function results(){
  const t=T(),t0=dn(now().d),q0=terms(),we=week();
  let xs=pool().filter(x=>inCat(x,F.cat)&&(!F.only||x.free==='free')&&(F.far==='999'||(x.mi!=null&&!x.tba&&x.mi<=+F.far))&&(!q0.length||hit(x,q0)));
  if(F.day!=='any')xs=xs.map(x=>{const d=x.ds.find(v=>F.day==='we'?we.includes(v):v===F.day);return d?{...x,next:d,in:dn(d)-t0}:null}).filter(Boolean);
  return`<div class="sh res"><h2>${(xs.some(x=>x.kind==='deal')?xs.every(x=>x.kind==='deal')?t.countD:t.countM:t.count)(xs.length)}</h2><button class="txt" data-a="clear">${t.clear}</button></div>${xs.length?`<div class="grid">${xs.map(card).join('')}</div>`:F.q.trim()?`<p class="stamp">${t.noneQ}</p>`:empty(t.none,t.noneS,'clear',t.clear)}`;
}
function home(){
  const t=T(),xs=pool(),near=xs.some(x=>x.mi!=null),dated=xs.filter(x=>x.next);
  const hs=x=>(+x.worth||0)+(likes().includes(x.cat)?20:0)-x.mi*7-x.in,hero=[...dated].filter(x=>!(x.mi>12)&&x.free==='free'&&x.in<7).sort((a,b)=>hs(b)-hs(a))[0];
  const far=x=>x.mi>12&&!x.kind&&x.cat!=='bday',rest=[...dated.filter(x=>x!==hero&&!far(x)),...xs.filter(x=>!x.next&&!x.kind&&x.cat!=='bday'&&!far(x))],n={},soon=rest.filter(x=>x.next&&x.in<7&&(n[x.cat]=(n[x.cat]||0)+1)<=3).slice(0,8),left=rest.filter(x=>!soon.includes(x)),c=k=>left.filter(x=>x.cat===k),kind=k=>xs.filter(x=>x.kind===k);
  const past=live(S.saved).filter(([i,v])=>v.d&&v.t&&v.d<now().d).slice(0,1).map(([i,v])=>`<div class="ask"><p class="r">${t.went}</p><p>${esc(L(v.t))}</p><div class="row"><button class="btn go" data-a="went" data-id="${esc(i)}">${t.yes}</button><button class="btn" data-a="nope" data-id="${esc(i)}">${t.nope}</button></div></div>`).join('');
  const fd=found().filter(x=>!has(S.hidden,x.id)),active=[...c('yoga'),...c('workout')].sort((a,b)=>a.in-b.in);
  return`${installCard()}${past}${near?'':noList()}${hero?`<article class="hero ${tint(hero)}"><div><small><img src="icon.svg" alt="">${nm()?t.pickN(esc(nm())):t.pick}</small><h2><button class="open" data-a="open" data-id="${esc(hero.id)}">${esc(L(hero.title))}</button></h2>${who(hero)}<p class="wh">${[when(hero),far1(hero)].filter(Boolean).join('<br>')}</p><span class="btn">${t.look}</span></div>${art(hero)}</article>`:''}
${row('',t.found,fd,t.foundS)}${row('',t.soon,soon)}${dotCard()}${row('trial',t.trialH,kind('trial'),t.trialS)}${row('app',t.appH,kind('app'),t.appS)}${row('deal',t.dealH,kind('deal'),t.dealS)}${row('food',t.foodH,c('food'))}${row('workout',t.moveH,active)}${row('fun',t.funH,c('fun'))}${row('art',t.artH,c('art'))}${row('',t.farH,xs.filter(x=>far(x)&&x!==hero).slice(0,14),t.farS)}${row('bday',t.bday,xs.filter(x=>x.cat==='bday'),t.bdayS,mini)}
${note&&near?`<p class="stamp">${esc(note)}</p>`:''}<p class="stamp">${Date.now()-new Date(feed.updated)>1728e5?t.old:t.stamp(new Intl.DateTimeFormat(loc(),{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}).format(new Date(feed.updated)))}</p>`;
}
const skel=()=>`<div class="hero sk"></div><section><div class="rail">${'<div class="card"><div class="ph sk"></div><div class="tx"><i class="sk"></i><i class="sk s"></i></div></div>'.repeat(3)}</div></section>`;
const list=()=>!feed?(feedErr?empty(T().err,T().errS,'retry',T().retry):skel()):filtered()?results():home();
const pills=()=>{const t=T(),d=now().d,p=(a,v,on,l,m='')=>`<button class="pil" data-a="${a}" data-v="${v}" aria-pressed="${on}">${l}${m}</button>`,own1=!['any','we',d].includes(F.day);return`<div class="rail pils" role="group">${p('day',d,F.day===d,t.today)+p('day','we',F.day==='we',t.we)+p('days','',own1,own1?esc(fmt(F.day,{weekday:'short',month:'short',day:'numeric'})):t.pickday,ic('down'))+p('near','',F.far!=='999',t.walkable)+p('free','',F.only,t.onlyS)}</div>`};
function discover(){
  const t=T();
  return`<header class="top"><img src="icon.svg" alt=""><button class="where" data-a="where"><small${nm()?' class="hey"':""}>${nm()?t.hey(esc(nm())):'Cutting Sheep Wool'}</small><b><span>${esc(spot())}</span>${ic('down')}</b></button><a class="pill" href="#wool" aria-label="${t.woolT}">${ic('wool')}${usd(total())}</a></header>
<label class="find">${ic('find')}<input id="q" type="search" enterkeyhint="search" autocomplete="off" placeholder="${t.find}" aria-label="${t.find}" value="${esc(F.q)}"></label><div id="gpt">${gpt()}</div>
<div class="rail cats" role="group">${Object.entries(CATS).filter(([k])=>k!=='deal').map(([k,[a]])=>`<button class="cat" data-a="cat" data-v="${k}" aria-pressed="${F.cat===k}"><i>${pic(a)}</i>${t.cats[k]}</button>`).join('')}</div>${pills()}<div id="list">${list()}</div>`;
}
// ---- installed-app extras, only on the standalone site (it has a manifest link)
const SITE=!!document.querySelector('meta[name=app-version]'),IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),INST=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
// An iPhone gives the Home Screen app its own empty storage. Without a manifest it opens the exact link that was on screen, so the name after # comes along; other phones share storage and get the manifest.
if(SITE&&!IOS){const l=document.createElement('link');l.rel='manifest';l.href='manifest.webmanifest';document.head.append(l)}
let bip=null,noInst=false;try{noInst=!!localStorage.getItem('noinst')}catch(e){}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();bip=e;if(feed)draw()});
const installCard=()=>SITE&&!INST&&!noInst&&(IOS||bip)?`<div class="inst"><img src="icon.svg" alt=""><div><p class="r">${T().inst}</p><p>${IOS?T().instI:T().instA}</p>${IOS?`<button class="btn go" data-a="guide">${T().gB}</button>`:''}${bip?`<button class="btn go" data-a="install">${T().instB}</button>`:''}</div><button class="x" data-a="noinst" aria-label="${T().close}">${ic('x')}</button></div>`:'';
function noList(){
  const t=T(),g=s=>`https://www.google.com/search?q=${q(s+' near '+S.p.zip+' this week')}`,a=(h,l)=>`<a class="btn" href="${h}" target="_blank" rel="noopener">${l}</a>`;
  return`<div class="ask"><p class="r">${t.nz(esc(S.p.zip))}</p><p>${asking?t.asking:t.nzS} ${esc(note)}</p><div class="row">${sample&&!asking?`<button class="btn go" data-a="ask">${t.ask}</button>`:gptB('go')}${SITE?`<button class="btn" data-a="reqz">${t.reqz}</button>`:''}${a('https://partiful.com/explore','Partiful')+a('https://luma.com/discover','Luma')+a(g('free food event'),t.cats.food)+a(g('free yoga or pilates class'),t.cats.yoga)}</div></div>`;
}
// Everything for a first visit in one place: free ones on top, then the cheap ones with their price
function dealsView(){
  const t=T(),xs=pool(),paid=xs.filter(x=>x.kind==='deal'),free=xs.filter(x=>x.kind==='trial');
  return`<h1 class="big">${t.dealT}</h1>${!feed?(feedErr?empty(t.err,t.errS,'retry',t.retry):skel()):`<p class="sub">${t.dealP}</p>${row('',t.trialH,free,t.trialS)}${paid.length?`<section><div class="sh"><div><h2>${t.dealH}</h2><p>${t.dealS}</p></div></div><div class="grid">${paid.map(card).join('')}</div></section>`:''}${xs.length&&!paid.length&&!free.length?`<p class="stamp">${t.dealN}</p>`:''}`}`;
}
function savedView(){
  const t=T(),xs=[...ready(),...found()].filter(x=>has(S.saved,x.id)).sort((a,b)=>(a.in??999)-(b.in??999));
  return`<h1 class="big">${t.savedT}</h1>${xs.length?`<div class="grid">${xs.map(card).join('')}</div>`:feed?empty(t.noSaved,t.noSavedS,'home',t.go):''}`;
}
const scene=(tot,x='',who=1)=>`<div class="scene${who?' duo':''}"><i class="cl"></i><i class="cl c2"></i><i class="hill"></i>${x}<button class="pet" data-a="pet" aria-label="${T().pet}">${sheep(tot,0,who)}</button></div>`;
function woolView(){
  const t=T(),xs=live(S.wool).sort((a,b)=>b[1].at-a[1].at),tot=total(),d=new Date(),mon=xs.reduce((s,[,v])=>{const e=new Date(v.at);return s+(e.getMonth()===d.getMonth()&&e.getFullYear()===d.getFullYear()?+v.v||0:0)},0),lv=LV.filter(x=>tot>=x).length-1,nx=LV[lv+1];
  return`<div class="wgrid"><div>${scene(tot,`<h1>${nm()?t.woolN(esc(nm())):t.woolT}</h1><b class="sum">${usd(tot)}</b><p>${t.total}</p>`)}<div class="box prog"><div class="lv"><b>${t.lv[lv]}</b><span>${nx?t.next(Math.ceil(nx-tot),t.lv[lv+1]):t.max}</span></div><div class="bar"><i style="width:${nx?Math.max(4,Math.min(100,tot/nx*100)):100}%"></i></div><div class="two"><div><b>${usd(mon)}</b><span>${t.mon}</span></div><div><b>${xs.length}</b><span>${t.cnt}</span></div></div></div></div>
<div><section><div class="sh"><h2>${t.hist}</h2><button class="txt" data-a="other">${t.other}</button></div><div class="group">${xs.map(([k,v])=>`<div class="rowi"><span>${esc(v.t)}<small>${esc(new Intl.DateTimeFormat(loc(),{month:'short',day:'numeric'}).format(new Date(+v.at||0)))}</small></span><strong>${usd(+v.v||0)}</strong><button class="x" data-a="del" data-id="${esc(k)}" aria-label="${t.del}">${ic('x')}</button></div>`).join('')||`<div class="rowi"><span>${t.noW}<small>${t.noWS}</small></span></div>`}</div></section>
<section><div class="sh"><h2>${t.set}</h2></div><div class="group">${SITE&&ACC.url?`<button class="rowi" data-a="acc">${ic('user')}<span>${me?esc(me.email):t.aRow}<small>${me?(synced?t.aOk:t.aOff):t.aRowS}</small></span>${ic('next')}</button>`:''}<button class="rowi" data-a="name">${ic('user')}<span>${nm()?esc(nm())+`<small>${t.nameL}</small>`:t.nameAdd}</span>${ic('next')}</button>${SITE&&IOS&&!INST?`<button class="rowi" data-a="guide">${ic('plus')}<span>${t.inst}</span>${ic('next')}</button>`:''}<button class="rowi" data-a="looks">${ic('smile')}<span>${t.lookR}</span>${ic('next')}</button><button class="rowi" data-a="likes">${ic('saved')}<span>${t.likes}</span>${ic('next')}</button><button class="rowi" data-a="where">${ic('pin')}<span>${esc(spot())}</span>${ic('next')}</button><button class="rowi" data-a="dot">${ic('spark')}<span>${t.dotR}<small>${t.dotRS}</small></span>${ic('next')}</button>${me?'':`<button class="rowi" data-a="move">${ic('phone')}<span>${t.move}<small>${synced?t.sync:t.local}</small></span>${ic('next')}</button>`}</div></section></div></div>`;
}
function draw(){
  document.documentElement.lang=zh()?'zh-Hans':'en';const t=T(),n=live(S.saved).filter(([i])=>get(i)).length;
  $('tabs').innerHTML=['free','deals','saved','wool'].map(k=>`<a href="#${k}" data-k="${k}"${k===tab?' aria-current="page"':''}>${ic(k)}${t.tabs[k]}${k==='saved'&&n?`<em>${n}</em>`:''}</a>`).join('');
  const m=$('main'),keepX=[...m.querySelectorAll('.rail')].map(r=>r.scrollLeft),a=document.activeElement?.closest?.('#main [data-a]'),fk=a?[a.dataset.a,a.dataset.v||a.dataset.id||'']:null,sf=document.activeElement?.id==='q';
  m.innerHTML=(tab==='deals'?dealsView():tab==='saved'?savedView():tab==='wool'?woolView():discover())+foot();
  if(m.dataset.t===tab)m.querySelectorAll('.rail').forEach((r,i)=>{if((i<2||!filtered())&&keepX[i])r.scrollLeft=keepX[i]});
  m.dataset.t=tab;
  if(sf)$('q')?.focus();else if(fk)[...m.querySelectorAll('[data-a]')].find(b=>b.dataset.a===fk[0]&&(b.dataset.v||b.dataset.id||'')===fk[1])?.focus({preventScroll:true});
}
// ---- sheets
const chips=(sel,a)=>`<div class="likes">${LIKES.map(c=>`<button type="button" data-a="${a}" data-v="${c}" aria-pressed="${sel.includes(c)}"><i class="t-${CATS[c][1]}">${pic(CATS[c][0])}</i>${T().cats[c]}</button>`).join('')}</div>`;
const wrap=(h,c='')=>`<div class="grab"></div><button class="cls" data-a="close" aria-label="${T().close}">${ic('x')}</button>${c}<div class="in">${h}</div>`;
const place=(o,v)=>`<label class="l" for="zip">${SITE?T().addr:T().zip}</label><div class="fld">${ic('pin')}<input id="zip" ${SITE?'autocomplete="street-address" maxlength="120"':'inputmode="numeric" autocomplete="postal-code" maxlength="5"'} enterkeyhint="go" placeholder="${SITE?T().addrP:T().five}" value="${esc(v)}"></div><p class="err" id="zerr" role="alert">${o.err||''}</p>${SITE&&navigator.geolocation?`<button type="button" class="loc" data-a="locate">${ic('gps')}${T().locate}</button>`:''}${SITE?`<p class="fine">${T().priv}</p>`:''}`;
// How to get it: numbered steps, and one line she can show at the counter
const how2=x=>{const t=T(),xs=Array.isArray(x.steps)?x.steps:[];return(xs.length?`<section class="how2"><h3>${t.steps}</h3><ol>${xs.map(s=>`<li><span>${esc(L(s))}</span></li>`).join('')}</ol>${x.guess?`<p class="fine">${t.guess}</p>`:''}</section>`:'')+(x.say?`<div class="say"><small>${t.say}</small><p lang="en">“${esc(x.say.en)}”</p>${zh()?`<small>${esc(x.say.zh)}</small>`:''}</div>`:'')};
const SH={
item(o){
  const x=get(o.id),t=T();if(!x)return null;const how=own(t.how,x.how)?x.how:'walkin',dt=x.next?x.next.replaceAll('-',''):'',tm=v=>dt+'T'+v.replace(':','')+'00',end=x.end||(x.start?String(Math.min(23,+x.start.slice(0,2)+1)).padStart(2,'0')+x.start.slice(2):'');
  const to=q(x.place+', '+(x.addr||'')),map=`https://www.google.com/maps/dir/?api=1&travelmode=transit&destination=${to}`,a=(i,h,l)=>`<a href="${h}" target="_blank" rel="noopener">${ic(i)}${l}</a>`;
  const more=x.ds.filter(d=>d!==x.next).slice(0,4).map(d=>esc(fmt(d,{month:'short',day:'numeric'}))).join(zh()?'、':', ');
  const quick=[x.mi!=null&&!x.tba&&how!=='walkin'&&a('dir',map,t.dir),x.mi!=null&&!x.tba&&a('car',`https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[latitude]=${+x.lat}&dropoff[longitude]=${+x.lng}&dropoff[nickname]=${q(x.place)}`,t.uber),dt&&x.start&&a('cal',`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${q(L(x.title))}&dates=${tm(x.start)}/${tm(end)}&ctz=${q(feed.tz)}&location=${to}&details=${q(x.url)}`,t.cal)].filter(Boolean).join('');
  const day=x.wt?esc(L(x.wt)):x.next?(x.in===0?t.today:x.in===1?t.tom:esc(fmt(x.next,{weekday:'short',month:'short',day:'numeric'}))):t.anyT,hrs=x.next&&x.start?clock(x.start)+(x.end?t.to+clock(x.end):''):'',m=dist(x).split(' · ');
  const cell=(b,s)=>`<div><b>${b}</b><span>${s}</span></div>`,go=how==='walkin'&&!x.wt&&x.mi!=null;
  return wrap(`<h2>${esc(L(x.title))}</h2><p class="at">${logo(x)}${esc(x.place)}</p><div class="facts">${cell(day,hrs||(x.next?'':t.anyS))}${x.mi!=null?cell(m[0],m[1]||t.awayS):''}${price(x)?cell(price(x),esc(L(x.per))):+x.worth?cell('$'+ +x.worth,t.worthS):''}</div>
${x.wt?'':`<p class="lead">${esc(L(x.what))}</p>`}<div class="catch"><b>${t.catch}</b><p>${esc(L(x.catch))}</p></div>${how2(x)}${x.addr?`<p class="addr">${ic('pin')}<span>${esc(x.addr)}${x.more&&x.mi!=null?`<small>${t.nearest}</small>`:''}${more?`<small>${t.also} ${more}</small>`:''}</span></p>`:''}${quick?`<div class="quick">${quick}</div>`:''}
<div class="lnk"><a href="${url(x.source)}" target="_blank" rel="noopener">${t.src}${x.checked?' · '+t.chk(esc(fmt(x.checked,{month:'short',day:'numeric'}))):''}</a><button data-a="skip" data-id="${esc(x.id)}">${t.skip}</button></div>
<div class="stick">${go?`<a class="btn go" href="${map}" target="_blank" rel="noopener">${t.goThere}</a>`:url(x.url)?`<a class="btn go" href="${url(x.url)}" target="_blank" rel="noopener">${t.how[how]}</a>`:''}<button class="btn" data-a="got" data-id="${esc(x.id)}">${t.got}</button></div>`,`<div class="cover ${tint(x)}">${art(x)}${heart(x.id)}</div>`)},
where(o){const t=T();return wrap(`<form data-f="where"><h2>${t.where}</h2>${place(o,o.zip??(S.p.addr&&S.p.addr!=='@'?S.p.addr:S.p.zip))}<button class="btn go full">${t.show}</button></form>`)},
days(){const t=T(),t0=dn(now().d),xs=pool().filter(x=>inCat(x,F.cat));return wrap(`<h2>${t.pickday}</h2><div class="cal">${Array.from({length:14},(_,i)=>{const d=iso(t0+i),n=xs.filter(x=>x.ds.includes(d)).length;return`<button data-a="day" data-v="${d}" aria-pressed="${F.day===d}"${n?'':' disabled'}><span>${esc(fmt(d,{weekday:'short'}))}</span><b>${+d.slice(8)}</b><small>${n?t.n(n):'–'}</small></button>`}).join('')}</div>`)},
likes(o){return wrap(`<h2>${T().like}</h2>${chips(o.l??likes(),'lk')}<button class="btn go full" data-a="lksave">${T().done}</button>`)},
hello(o){const t=T();return o.step===2?`<div class="in hi"><form data-f="hello2"><h2>${t.like}</h2><p class="lead">${t.likeS}</p>${chips(o.l??likes(),'lk')}<button class="btn go full">${t.show}</button></form></div>`:`${scene(150,'',0)}<div class="in hi"><form data-f="hello"><h2>${nm()?t.hey(esc(nm())):t.hi}</h2><p class="lead">${nm()?t.hi+(zh()?'。':'. '):''}${t.hiS}</p>${place(o,o.zip??(linkZip||(S.p.u?S.p.zip:'')))}<button class="btn go full">${t.start}</button></form></div>`},
got(o){const t=T();return wrap(`<form data-f="got"><h2>${t.gotH}</h2><label class="l" for="g-t">${t.what}</label><input id="g-t" maxlength="80" required value="${esc(o.t||'')}"><label class="l" for="g-v">${t.gotS}</label><div class="step"><button type="button" data-a="amt" data-v="-5" aria-label="-$5">−</button><input id="g-v" type="text" inputmode="decimal" required value="${esc(o.v===''||o.v==null?'10':o.v)}"><button type="button" data-a="amt" data-v="5" aria-label="+$5">+</button></div><button class="btn go full">${t.add}</button></form>`)},
yay(o){const t=T();return`<div class="grab"></div><button class="cls" data-a="close" aria-label="${t.close}">${ic('x')}</button>${scene(total(),`<b class="sum">+${usd(o.v)}</b>${Array.from({length:14},(_,i)=>{const a=i/14*6.283;return`<i class="puff" style="--x:${Math.round(Math.cos(a)*(120+i%3*30))}px;--y:${Math.round(Math.sin(a)*(100+i%4*24))}px;animation-delay:${i%5*70}ms"></i>`}).join('')}`)}<div class="in mid"><h2>${t.yay}</h2><p class="lead">${t.tot(usd(total()))}</p><button class="btn go full" data-a="close">${t.done}</button></div>`},
acc(o){const t=T();
  if(me)return wrap(`<h2>${t.aMe}</h2><p class="lead">${esc(me.email)}</p><p class="note">${synced?t.aOk:t.aOff}. ${t.aKeep}</p><button class="btn full" data-a="out">${t.aOut}</button>`);
  if(o.email)return wrap(`<form data-f="acc2"><h2>${t.aH2}</h2><p class="note">${t.aS2(esc(o.email))}</p><label class="l" for="a-c">${t.aCodeL}</label><input id="a-c" class="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9 ]*" maxlength="12" required><p class="err" id="zerr" role="alert"></p><button class="btn go full">${t.aGo}</button><div class="lnk"><button type="button" data-a="again">${t.aAgain}</button><button type="button" data-a="other2">${t.aOther}</button></div></form>`);
  return wrap(`<form data-f="acc"><h2>${t.aH}</h2><p class="note">${t.aS}</p><label class="l" for="a-e">${t.aMail}</label><input id="a-e" type="email" autocomplete="email" autocapitalize="off" spellcheck="false" maxlength="200" required value="${esc(o.typed||'')}"><p class="err" id="zerr" role="alert"></p><button class="btn go full">${t.aSendB}</button><p class="note sm">${t.aPriv}</p></form>`)},
dot(){const t=T();return wrap(`<h2>${t.dotH}</h2><p class="lead">${t.dotS}</p><ol class="steps">${t.dotSt.map(s=>`<li>${s}</li>`).join('')}</ol><textarea id="dm" readonly rows="7" aria-label="${t.dotL}">${esc(dotMsg())}</textarea><button class="btn go full" data-a="dotcopy">${t.dotC}</button><p class="fine">${t.dotF}</p>`)},
looks(o){const t=T(),k=o.l??lookOf(S.p.look),cut=(i,v,box)=>{const c=[...k];c[i]=v;return`<svg viewBox="${box}" aria-hidden="true">${girl(c.join(''))}</svg>`};
  const line=(i,f)=>`<div class="lkr"><p class="l">${t.lookL[i]}</p><div class="opts" role="group" aria-label="${t.lookL[i]}">${LOOKS[i].map((x,v)=>`<button data-a="look" data-i="${i}" data-v="${v}" aria-pressed="${k[i]===v}" aria-label="${t.lookO[i]?t.lookO[i][v]:t.lookL[i]+' '+(v+1)}">${f(x,v)}</button>`).join('')}</div></div>`,dot=x=>`<i class="sw" style="background:${x}"></i>`;
  return wrap(`<h2>${t.lookH}</h2>${line(0,(x,v)=>cut(0,v,'-46 -186 94 94'))}${line(1,dot)}${line(2,dot)}${line(3,(x,v)=>cut(3,v,'-25 -178 52 52'))}${line(4,(x,v)=>cut(4,v,'-56 -132 112 134'))}${line(5,dot)}<div class="stick"><button class="btn go" data-a="close">${t.done}</button></div>`,`<div class="scene me"><i class="hill"></i><svg viewBox="-62 -190 160 196" aria-hidden="true">${girl(k.join(''))}</svg></div>`)},
guide:o=>wrap(guide(T(),o.v)),
name(o){const t=T();return wrap(`<form data-f="name"><h2>${t.nameH}</h2><p class="lead">${t.nameS}</p><label class="l" for="n-n">${t.nameL}</label><input id="n-n" maxlength="20" autocomplete="given-name" enterkeyhint="done" value="${esc(o.v??nm())}"><button class="btn go full">${t.nameOk}</button></form>`)},
move(){const t=T();return wrap(`<h2>${t.move}</h2><p class="lead">${t.moveS}</p><textarea id="code" rows="4" aria-label="${t.move}"></textarea><div class="stick" style="position:static"><button class="btn" data-a="copy">${t.copy}</button><button class="btn go" data-a="load">${t.load}</button></div>`)}};
const D=$('sheet');
function show(o){const h=SH[o.k](o);if(h==null){hide();return}clearTimeout(bye);D.classList.remove('bye');sheet=o;D.className='k-'+o.k;D.innerHTML=h;document.body.classList.add('lock');if(!D.open)D.showModal();D.scrollTop=0;if(!/^(got|where|acc|name)$/.test(o.k))D.focus?.()}
function redo(o){const y=D.scrollTop;sheet=o;D.innerHTML=SH[o.k](o);D.scrollTop=y}
let bye=0;function hide(now){if(!D.open)return;clearTimeout(bye);if(now||matchMedia('(prefers-reduced-motion:reduce)').matches){D.close();return}D.classList.add('bye');bye=setTimeout(()=>D.close(),190)}
D.tabIndex=-1;D.style.outline='none';
D.addEventListener('close',()=>{const k=sheet?.k;sheet=null;D.classList.remove('bye');D.style.transform='';document.body.classList.remove('lock');D.innerHTML='';if(k==='hello'&&!S.p.seen){S.p={...S.p,seen:1,u:Date.now()};keep()}});
D.addEventListener('click',e=>{if(e.target===D&&sheet?.k!=='hello'){const r=D.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)hide()}});
let y0=null;D.addEventListener('pointerdown',e=>{if(e.target.className==='grab'){y0=e.clientY;e.target.setPointerCapture(e.pointerId)}});
D.addEventListener('pointermove',e=>{if(y0!=null)D.style.transform=`translateY(${Math.max(0,e.clientY-y0)}px)`});
for(const n of['pointerup','pointercancel'])D.addEventListener(n,e=>{if(y0==null)return;const d=e.clientY-y0;y0=null;if(n==='pointerup'&&d>90)hide(1);else D.style.transform=''});
function toast(m,undo){const e=$('toast');e.textContent=m;if(undo){const b=document.createElement('button');b.textContent=T().undo;b.onclick=()=>{undo();e.classList.remove('show')};e.append(b)}e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),undo?5000:2000)}
// ---- actions
async function loadZips(){if(!zips){const r=await fetch('zips.csv');if(!r.ok)throw 0;zips=await r.text()}return zips}
async function setZip(z,err){
  if(!/^\d{5}$/.test(z)){err(T().badzip);return false}
  if(z===S.p.zip&&!S.p.addr&&S.p.u)return true;
  try{await loadZips()}catch(e){err(T().zerr);return false}
  const i=zips.indexOf('\n'+z+',');if(i<0){err(T().badzip);return false}
  const e=zips.indexOf('\n',i+1),[,a,b]=zips.slice(i+1,e<0?undefined:e).split(',');setAt({zip:z,lat:+a,lng:+b,addr:undefined,zlat:undefined,zlng:undefined});
  if(db&&feed&&!ready().some(x=>x.mi!=null))db.doc('zips/'+z).set({zip:z,at:new Date().toISOString()}).then(()=>{if(S.p.zip===z){note=T().req;draw()}},()=>{});
  return true;
}
const setAt=o=>{note='';S.p={...S.p,...o,u:Date.now()}};
// The nearest zip code to a point, used for the label, the backup code and searches
async function setPoint(lat,lng,addr){
  let best=null,bd=9;for(const l of(await loadZips()).split('\n')){const[z,a,b]=l.split(',');if(!/^\d{5}$/.test(z))continue;const d=(a-lat)**2+((b-lng)*.8)**2;if(d<bd){bd=d;best=[z,+a,+b]}}
  if(!best)throw 0;setAt({lat,lng,addr,zip:best[0],zlat:best[1],zlng:best[2]});
}
// Street addresses are looked up by OpenStreetMap, once, when the person taps the button (standalone site only)
async function setPlace(s,err){
  if(!s){err(SITE?T().noaddr:T().badzip);return false}
  if(/^\d+$/.test(s)||!SITE)return setZip(s,err);
  if(s===S.p.addr)return true;
  err(T().looking);
  try{
    // Near the current place first (so "1200 Polk St" finds the one in her city), then anywhere in the US
    const w=s.replace(/[,\s]*(?:#\s*\w+|\b(?:apt|apartment|unit|ste|suite|rm|room)\b\.?\s*#?\s*(?:\w*\d\w*|[a-z])\b)/ig,'').trim()||s,ask=async x=>{const r=await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=1&countrycodes=us'+x+'&q='+q(w));if(!r.ok)throw 0;return(await r.json())[0]},
      box=[S.p.lng-.18,S.p.lat+.18,S.p.lng+.18,S.p.lat-.18].map(n=>n.toFixed(2)).join();
    let x=await ask('&bounded=1&viewbox='+box);if(!x){await new Promise(f=>setTimeout(f,1200));x=await ask('')}
    if(!x||!isFinite(x.lat)||!isFinite(x.lon)){err(T().badaddr);return false}
    const a=x.address||{},st=[a.house_number,a.road].filter(Boolean).join(' ')||String(x.display_name||s).split(',')[0];
    await setPoint(+x.lat,+x.lon,st.slice(0,60));toast([st,a.city||a.town||a.village].filter(Boolean).join(', '));return true;
  }catch(e){err(T().zerr2);return false}
}
function save(id){
  const x=get(id),on=!has(S.saved,id);S.saved[id]=on?{u:Date.now(),...(x?.next?{d:x.next,t:x.title,v:+x.worth||0,c:x.cat}:{})}:{u:Date.now(),x:1};keep();draw();toast(on?T().svT:T().rmT);
}
const A={
open:b=>show({k:'item',id:b.dataset.id}),close:hide,
save(b){save(b.dataset.id);if(D.contains(b))b.setAttribute('aria-pressed',has(S.saved,b.dataset.id))},
skip(b){const id=b.dataset.id,x=get(id),was=S.saved[id];S.hidden[id]={u:Date.now(),c:x?.cat};if(was)S.saved[id]={u:Date.now(),x:1};keep();hide();draw();toast(T().hid,()=>{S.hidden[id]={u:Date.now(),x:1};if(was)S.saved[id]={...was,u:Date.now()};keep();draw()})},
got(b){const x=get(b.dataset.id);show({k:'got',id:b.dataset.id,t:L(x?.title),v:+x?.worth||0})},
went(b){const v=S.saved[b.dataset.id];show({k:'got',id:b.dataset.id,t:L(v?.t),v:+v?.v||0})},
nope(b){S.saved[b.dataset.id]={u:Date.now(),x:1};keep();draw()},
gpt(){try{navigator.clipboard.writeText(gptQ()).then(()=>toast(T().gptC),()=>{})}catch(e){}},
other:()=>show({k:'got',t:'',v:''}),where:()=>show({k:'where'}),likes:()=>show({k:'likes'}),looks:()=>show({k:'looks'}),guide:()=>show({k:'guide'}),gkind:b=>redo({k:'guide',v:b.dataset.v}),async glink(b){try{await navigator.clipboard.writeText(location.href);b.textContent=T().copied}catch(e){prompt('',location.href)}},look(b){const l=lookOf(S.p.look);l[b.dataset.i]=+b.dataset.v;S.p={...S.p,look:l.join(''),u:Date.now()};keep();const f=[...D.querySelectorAll('.opts')].map(e=>e.scrollLeft);redo({k:'looks'});D.querySelectorAll('.opts').forEach((e,i)=>e.scrollLeft=f[i]);D.querySelector(`[data-a=look][data-i="${b.dataset.i}"][data-v="${b.dataset.v}"]`)?.focus({preventScroll:true});route()},dot:()=>show({k:'dot'}),nodot(){dotDone();draw()},async dotcopy(b){let ok=false;try{await navigator.clipboard.writeText(dotMsg());ok=true}catch(e){$('dm').select();try{ok=document.execCommand('copy')}catch(e){}}if(ok){b.textContent=T().copied;dotDone();draw()}},name:()=>show({k:'name'}),move:()=>show({k:'move'}),acc:()=>show({k:'acc'}),again:()=>sendCode(sheet.email,m=>{const p=$('zerr');if(p)p.textContent=m}),other2(){const typed=sheet.email;ls('wool-code',null);show({k:'acc',typed})},out(){signOut();hide();draw();toast(T().aBye)},
day(b){F.day=F.day===b.dataset.v?'any':b.dataset.v;if(sheet)hide();draw()},days:()=>show({k:'days'}),near(){F.far=F.far==='999'?'1.2':'999';draw()},free(){F.only=!F.only;draw()},cat(b){const v=b.dataset.v,far=!b.classList.contains('cat');F.cat=F.cat===v?'all':v;draw();const c=document.querySelector(`.cat[data-v=${v}]`);c?.scrollIntoView({block:'nearest',inline:'center'});if(far)scrollTo(0,0)},clear(){F={cat:'all',day:'any',far:'999',only:false,q:''};draw();scrollTo(0,0)},home(){location.hash='free'},retry(){feedErr=false;draw();loadFeed()},pet(b){b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');toast(T().baa)},locate(b){const err=m=>{const p=$('zerr');if(p)p.textContent=m};err(T().looking);navigator.geolocation.getCurrentPosition(async g=>{try{await setPoint(+g.coords.latitude.toFixed(3),+g.coords.longitude.toFixed(3),'@');placed()}catch(e){err(T().zerr)}},()=>err(T().nogps),{timeout:12000,maximumAge:6e5})},
lang(b){S.p={...S.p,lang:b.dataset.v,u:Date.now()};note='';keep();draw()},
lk(b){const l=[...(sheet.l??likes())],i=l.indexOf(b.dataset.v);i<0?l.push(b.dataset.v):l.splice(i,1);sheet.l=l;b.setAttribute('aria-pressed',i<0)},
lksave(){S.p={...S.p,likes:sheet.l??likes(),u:Date.now()};keep();hide();draw()},
amt(b){const i=$('g-v');i.value=Math.max(0,(parseFloat(i.value)||0)+ +b.dataset.v)},
del(b){const k=b.dataset.id,o=S.wool[k];S.wool[k]={u:Date.now(),x:1};keep();draw();toast(T().rmT,()=>{S.wool[k]={...o,u:Date.now()};keep();draw()})},
async install(){const e=bip;bip=null;if(e){e.prompt();await e.userChoice.catch(()=>{})}draw()},
noinst(){noInst=true;try{localStorage.setItem('noinst','1')}catch(e){}draw()},
async reqz(){const text=T().reqm(S.p.zip);try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);toast(T().copied)}}catch(e){}},
async copy(){const c=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(pack()))));$('code').value=c;$('code').select();try{await navigator.clipboard.writeText(c);$('sheet').querySelector('[data-a=copy]').textContent=T().copied}catch(e){}},
load(){try{const o=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob($('code').value.trim()),c=>c.charCodeAt(0))));if(!o?.p||!o.wool)throw 0;merge(o);keep();hide();draw();toast(T().loaded)}catch(e){D.querySelector('.lead').textContent=T().bad}},
async ask(){
  if(asking)return;const z=S.p.zip;asking=true;note='';draw();
  try{
    const r=await sample.json(`Search the web for free things to do near US zip code ${z} in the next 14 days. Today is ${new Date().toDateString()}. Look for free food or drinks, yoga, Pilates, workouts, run clubs, dance lessons, and free first classes at studios. Prefer pages on Luma, Partiful, Eventbrite, or the place's own site. Only include something if a page you found says it is free and it is not over. Do not guess. Return JSON only: an array of up to 10 objects {"title_en","title_zh" (Simplified Chinese),"place","when" (date and time in plain words),"catch_en" (any condition, or "None found."),"catch_zh","worth" (estimated dollars, number),"cat" (food|yoga|workout|fun|art),"url" (https page you found)}. Use very simple English. Return [] if you are not sure about any.`,{webSearch:true});
    const a=(Array.isArray(r)?r:[]).filter(x=>x&&x.title_en&&/^https:\/\//.test(x.url)).slice(0,10).map((x,i)=>({id:'f'+z+'-'+Date.now().toString(36)+i,cat:cat(x.cat),title:{en:String(x.title_en),zh:String(x.title_zh||x.title_en)},place:String(x.place||''),addr:'',worth:Math.max(0,+x.worth||0),free:'check',what:String(x.when||''),catch:{en:String(x.catch_en||''),zh:String(x.catch_zh||x.catch_en||'')},how:/partiful\.com/.test(x.url)?'partiful':/(luma\.com|lu\.ma)/.test(x.url)?'luma':/eventbrite/.test(x.url)?'eventbrite':'walkin',url:x.url,source:x.url}));
    S.found={zip:z,at:Date.now(),items:a};note=a.length?'':T().askN;store();
  }catch(e){note=T().askE}
  asking=false;draw();
}};
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-a]');if(b&&own(A,b.dataset.a)){A[b.dataset.a](b)}});
document.addEventListener('submit',async e=>{
  e.preventDefault();const k=e.target.dataset.f,err=m=>{const p=$('zerr');if(p)p.textContent=m};
  if((k==='where'||k==='hello')&&await setPlace($('zip').value.trim(),err))placed();
  if(k==='hello2'){S.p={...S.p,likes:sheet.l??likes(),seen:1,u:Date.now()};keep();hide();draw()}
  if(k==='acc')await sendCode($('a-e').value.trim().toLowerCase(),err);if(k==='acc2')await useCode(sheet.email,$('a-c').value.replace(/\D/g,''),err);
  if(k==='name'){S.p={...S.p,name:nameOf($('n-n').value),u:Date.now()};keep();hide();route()}
  if(k==='got'){const at=Date.now(),v=Math.min(9999,Math.max(0,parseFloat($('g-v').value.replace(',','.'))||0)),id=sheet.id;S.wool['w'+at.toString(36)+Math.random().toString(36).slice(2,6)]={u:at,at,t:$('g-t').value.trim(),v,i:id||''};if(id&&has(S.saved,id))S.saved[id]={u:at,x:1};keep();draw();show({k:'yay',v})}
});
// After a place is set: the welcome goes on to its second step, the place sheet closes
function placed(){keep();if(sheet?.k==='hello'){show({k:'hello',step:2});draw();return}hide();if(tab!=='free')location.hash='free';draw();scrollTo(0,0)}
document.addEventListener('input',e=>{if(e.target.id==='q'){F.q=e.target.value;$('list').innerHTML=list();$('gpt').innerHTML=gpt()}});
function enter(){const m=$('main');m.classList.remove('enter');void m.offsetWidth;m.classList.add('enter')}
function route(){const ps=location.hash.slice(1).split('&'),h=INST&&ps.length>1?'':ps[0],t=['deals','saved','wool'].includes(h)?h:'free';
  if(SITE&&IOS&&!INST){const x='#'+[t,linkZip&&'z'+linkZip,nm()&&'n='+encodeURIComponent(nm()),S.p.look&&'k='+S.p.look].filter(Boolean).join('&');if((nm()||S.p.look)&&location.hash!==x)history.replaceState(null,'',x)}
  const n=t!==tab;tab=t;draw();if(n){scrollTo(0,0);enter()}}
addEventListener('hashchange',route);
// ---- start
window.claude?.hot?.snapshot?.(()=>({F,s:sheet&&sheet.k!=='yay'?{...sheet,...($('zip')?{zip:$('zip').value}:{}),...($('g-t')?{t:$('g-t').value,v:$('g-v').value}:{})}:null}));
let pendSheet=null;
const boot=d=>{if(d?.F)F={...F,...d.F};route();pendSheet=d?.s||null;if(pendSheet&&pendSheet.k!=='item'){show(pendSheet);pendSheet=null}else if(!S.p.seen)setTimeout(()=>{if(!S.p.seen&&!D.open)show({k:'hello'})},window.claude?.use?900:0)};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{});
const loadFeed=()=>fetch('feed.json').then(r=>{if(!r.ok)throw 0;return r.text()}).then(x=>{const j=JSON.parse(tidy(x));feed=j;draw();enter();if(pendSheet){show(pendSheet);pendSheet=null}}).catch(()=>{feedErr=true;draw()});loadFeed();
(async()=>{
  if(!window.claude?.use)return;
  claude.use('sample').then(async s=>{if(s&&(await s.limits()).webSearch){sample=s;draw()}}).catch(()=>{});
  claude.use('desktop').then(d=>{if(!d?.app)return;const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.beginPath();g.roundRect(0,0,256,256,58);g.clip();g.drawImage(i,0,0,256,256);d.app.dock.setIcon(c.toDataURL('image/png')).catch(()=>{})};i.src='icon-512.png'}).catch(()=>{});
  try{const[d,u]=await Promise.all([claude.use('db'),claude.use('user')]);db=d;const id=d&&u?await u.id():null;if(!id)return;
    doc=d.doc('data/users/'+id+'/state');
    doc.onSnapshot(s=>{const was=JSON.stringify(pack());if(s.exists)merge(s.data());if(!s.metadata.fromCache&&!canSync){canSync=true;push().then(()=>{if(tab==='wool')draw()})}if(JSON.stringify(pack())!==was){store();draw();if(S.p.seen&&sheet?.k==='hello')hide()}},()=>{doc=null;synced=false});
  }catch(e){}
})();
// The site checks for a new version when it opens, when it comes back to the front, and every 10 minutes. It reloads once per version, never while a sheet is open or a search is typed. Saved things are in localStorage and stay.
const VER=document.querySelector('meta[name=app-version]')?.content;
async function fresh(){
  if(document.hidden)return;sync();
  try{const{v}=await fetch('version.json',{cache:'no-store'}).then(r=>r.json());if(VER&&v&&v!==VER&&!sheet&&!F.q&&sessionStorage.getItem('v')!==v){sessionStorage.setItem('v',v);store();location.reload();return}}catch(e){}
  try{const j=JSON.parse(tidy(await fetch('feed.json',{cache:'no-cache'}).then(r=>r.text())));if(feed&&j.updated!==feed.updated){feed=j;if(!sheet)draw()}}catch(e){}
}
if(SITE&&ACC.url){me=ls('wool-me');sync();
  // Getting the code from the mail app can make the phone restart this app: come back to the code step
  const c=ls('wool-code');if(!me&&c&&Date.now()-c.t<9e5&&S.p.seen)setTimeout(()=>{if(!D.open)show({k:'acc',email:c.email})},300);
  addEventListener('online',sync);addEventListener('storage',e=>{if(e.key==='wool-me'){me=ls('wool-me');if(me)sync();else signOut();if(!sheet)draw()}});
}
if(SITE){navigator.serviceWorker?.register('sw.js',{updateViaCache:'none'}).catch(()=>{});navigator.storage?.persist?.().catch(()=>{});document.addEventListener('visibilitychange',fresh);addEventListener('pageshow',e=>{if(e.persisted)fresh()});setInterval(fresh,6e5);setTimeout(fresh,3e3)}
}
