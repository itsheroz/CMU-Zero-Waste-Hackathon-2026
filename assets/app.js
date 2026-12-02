/* Chiang Mai Eco Journey — Figma "User Flow v2" · mobile web app prototype */
let L=(()=>{try{const v=localStorage.getItem('eco.lang');if(v!==null)return +v}catch(e){}const n=(navigator.languages&&navigator.languages[0]||navigator.language||'th').toLowerCase();return n.startsWith('th')?0:n.startsWith('zh')?2:1})();const LN=['ไทย','EN','中文'],HT=['th','en','zh-Hans'];
const t=k=>{const v=T[k];if(!v){console.warn('i18n?',k);return k}return v[L]};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const NM={nid:['นิด','Nid','妮'],anna:['Anna','Anna','安娜'],kenji:['Kenji','Kenji','健二'],boss:['บอส','Boss','阿博'],mia:['Mia','Mia','米娅'],fon:['ฝน','Fon','小雨'],ta:['ต้า','Ta','阿达'],leo:['Leo','Leo','雷欧'],p8:['ปุ๊','Pu','小布']};
const NAT={anna:'DE',kenji:'JP',boss:'TH',mia:'US',fon:'TH',ta:'TH',leo:'UK',p8:'CN'};
const MTH=[['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'],['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']];
function fd(iso,yr=true){const[y,m,d]=iso.split('-').map(Number);if(L==0)return`${d} ${MTH[0][m-1]}${yr?' '+(y+543):''}`;if(L==1)return`${d} ${MTH[1][m-1]}${yr?' '+y:''}`;return yr?`${y}年${m}月${d}日`:`${m}月${d}日`}
const MK0=['water','food','bag','straw','ret','sort'],MK=[...MK0];
const MP0={water:20,food:30,bag:20,straw:10,ret:20,sort:5},MP={...MP0};
const MI={water:'water_refill',food:'lunch_box',bag:'cloth_bag',straw:'no_straw',ret:'resubmit',sort:'sort_waste'};
const MT={water:'mWater',food:'mFood',bag:'mBag',straw:'mStraw',ret:'mRet',sort:'mSort'};
const MG={water:'gWater',food:'gFood',bag:'gBag',straw:'gStraw',ret:'gRet',sort:'gSort'};
const MD={water:'dWater',food:'dFood',bag:'dBag',straw:'dStraw',ret:'dRet',sort:'dSort'};
const METH={food:[['f1','f1d'],['f2','f2d'],['f3','f3d']],water:[['w1','w1d'],['w2','w2d'],['w3','w3d']],bag:[['b1','b1d'],['b2','b2d'],['b3','b3d']],straw:[['s1m','s1d'],['s2m','s2d'],['s3m','s3d']],ret:[['r1','r1d'],['r2','r2d']]};
const AV={water:'bottle',food:'box',bag:'bag',straw:'straw'};
const AVT={food:'box1',water:'bottle1',bag:'bag1',straw:'straw1',ret:'ret1',sort:'sort1'};
const EMO={food:'🍱',water:'🥤',bag:'🛍️',straw:'🧋',ret:'🎒',sort:'♻️'};
const IMG='assets/img/';
const SAMPLE={water:'j_water.jpg',food:'j_food.jpg',bag:'j_bag.jpg',sort:'j_sort.jpg'};
const REVIMG={nid:'rv1.png',anna:'rv2.png',kenji:'rv3.png',boss:'rv4.png',mia:'rv5.png',fon:'rv6.png',ta:'rv7.png',leo:'rv8.png'};
const ITEM={bottle:'it_bottle.png',box:'it_box.png',bag:'it_bag.png',straw:'it_straw.png'};
const MKEY=k=>MI[k]?k:'cus';
/* custom missions created by the guide (G4b/G4c) are registered into the same tables as built-in ones */
function regCustom(c){const nm=typeof c.name==='string'?[c.name,c.name,c.name]:c.name,how=typeof c.how==='string'?[c.how,c.how,c.how]:(c.how||['','','']);
 if(!MK.includes(c.id))MK.push(c.id);MP[c.id]=c.pts;MI[c.id]='partner_shop';
 T['cm_'+c.id]=nm;T['cmh_'+c.id]=how;['pl_','sh_','ic_'].forEach(p=>T[p+c.id]=nm);MT[c.id]=MG[c.id]='cm_'+c.id;METH[c.id]=[['cm_'+c.id,'cmh_'+c.id]];AVT[c.id]='cusDone'}
function applyMissionDefs(){MK.length=0;MK.push(...MK0);Object.keys(MP).forEach(k=>delete MP[k]);Object.assign(MP,MP0,S.mpo||{});(S.custom||[]).forEach(c=>{regCustom(c);if(S.mpo&&S.mpo[c.id])MP[c.id]=S.mpo[c.id]})}
const mIco=(k,size=22)=>`<span class="ico i-${MKEY(k)}">${ic(MI[k]||'partner_shop',size)}</span>`;
function mWhen(k){if(k==='sort')return t('afterLunch');const s=S.tt.find(x=>x.m.includes(k)&&!x.cx);return s?`${s.time} ${slotN(s)}`:t('allDay')}
function mDesc(k){const c=(S.custom||[]).find(x=>x.id===k);if(c){const s=S.tt.find(x=>x.m.includes(k));return`${s?esc(slotN(s))+' · ':''}${t('byGuide')}`}return t(MD[k])}
const SHOPS=[{n:'shopTitle',r:'r1',pay:15,cost:60},{n:'shopTitle2',r:'r2',pay:12,cost:80},{n:'shopTitle3',r:'r3',pay:30,cost:150}];
const OTHERS={anna:180,kenji:150,boss:140,mia:75,fon:60,ta:45,leo:40,p8:30};

let S;
function init(){S={
 role:'guide',cur:{guide:'G1',tourist:'T0',shop:'S1',company:'D1'},
 trip:{name:null,date:'2026-12-02',people:12,on:{water:1,food:1,bag:1,straw:1,ret:-1,sort:1,c1:1},created:false,started:false,closed:false,code:'ECO-4821',meet:null,hours:'09:00 – 15:30',langs:3},
 pdf:null,custom:[{id:'c1',pts:25,name:['กินที่ร้านพาร์ตเนอร์ชุมชน','Eat at a community partner shop','在社区合作店用餐'],how:['เลือกร้านที่มีป้ายพาร์ตเนอร์ แล้วกินที่ร้าน ไม่รับกลับบ้าน','Pick a shop with the partner sign and eat in — no takeaway','选择挂有合作标志的店，在店内用餐，不打包']}],mpo:{},rv:0,lastSched:null,
 tt:[{id:1,k:'1',time:'09:00',m:[],done:1,cx:0},{id:2,k:'2',time:'10:00',m:[],done:1,cx:0},{id:3,k:'3',time:'12:00',m:['food','sort','c1'],done:0,cx:0},{id:4,k:'4',time:'14:00',m:['bag'],done:0,cx:0},{id:5,k:'5',time:'15:30',m:[],done:0,cx:0}],
 draft:null,msg:null,updated:false,
 eq:{cup:{kit:12,out:5,ret:0,lost:0,on:1},bag:{kit:12,out:3,ret:0,lost:0,on:1}},
 g:{gear:1,review:1,sort:0},
 q:[{id:'anna',who:'anna',m:'food',st:'ok'},{id:'kenji',who:'kenji',m:'sort',st:'ok'},{id:'boss',who:'boss',m:'food',st:'rj',reason:'rv1'},{id:'mia',who:'mia',m:'sort',st:'ok'},{id:'fon',who:'fon',m:'food',st:'ok'},{id:'ta',who:'ta',m:'sort',st:'ok'},{id:'leo',who:'leo',m:'food',st:'ok'}],
 t:{joined:false,name:null,nat:'',age:'',visit:null,care:0,pdpa:true,picked:{water:1,food:1,bag:1,straw:0,ret:0,sort:1,c1:1},borrowed:false,ready:50,pending:0,sortReady:0,avoided:{bottle:1,box:0,bag:1,straw:0},group:62,stamps:2,subs:{},sortUsed:0,showName:true,coupons:[],tq:[],member:false,signed:false},
 trips:[{id:'a',n:'trip1',d:[2026,11,28],p:12,pct:84},{id:'b',n:'trip2',d:[2026,11,25],p:8,pct:76}],
 closedLive:null,used:0,shop:0,
 dtab:0,qfilter:'all'};
 U={};applyMissionDefs()}
let U={};let params={};

/* ---------- helpers ---------- */
const tname=()=>S.trip.name??t('tripName');
const myName=()=>S.t.name||NM.nid[L];
const nowIdx=()=>S.tt.findIndex(s=>!s.done&&!s.cx);
const slotN=s=>s.name||t('sl'+s.k),slotL=s=>s.name||t('sl'+s.k+'L');
const shortM=s=>s.m.length?s.m.map(m=>t('sh_'+m)).join(' · '):'—';
const slotSub=s=>s.m.filter(m=>MP[m]).length?s.m.filter(m=>MP[m]).map(m=>t('sh_'+m)).join(' · '):(T['ssub'+s.k]?t('ssub'+s.k):'—');
const held=e=>e.out-e.ret,back=e=>e.kit-held(e);
const pctRet=()=>Math.round((back(S.eq.cup)+back(S.eq.bag))/(S.eq.cup.kit+S.eq.bag.kit)*100);
const gPts=()=>(S.g.gear?20:0)+(S.g.review?30:0)+(S.g.sort?30:0)+(pctRet()>=90?40:0);
const finalPct=()=>Math.max(84,S.t.group);
function board(){const a=Object.entries(OTHERS).map(([id,p])=>({id,name:NM[id][L],pts:p}));a.push({id:'me',name:S.t.showName?myName():t('hiddenName'),pts:S.t.ready-S.t.sortReady,me:1});a.sort((x,y)=>y.pts-x.pts||(x.me?1:-1));return a}
const rank=()=>board().findIndex(x=>x.me)+1;
const avoidedN=()=>Object.values(S.t.avoided).reduce((a,b)=>a+b,0);
const activeMissions=()=>MK.filter(k=>S.trip.on[k]===1);
const maxPts=()=>MK.filter(k=>S.trip.on[k]===1&&S.t.picked[k]).reduce((a,k)=>a+MP[k],0);
const pendQ=()=>S.q.length;

/* real, scannable QR (qrcode-generator, MIT) */
function qrSvg(text){let q;try{q=qrcode(0,'M');q.addData(text);q.make()}catch(e){return''}const n=q.getModuleCount(),z=2;let p='';
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))p+=`M${x+z} ${y+z}h1v1h-1z`;
 return`<svg viewBox="0 0 ${n+2*z} ${n+2*z}" shape-rendering="crispEdges" role="img" aria-label="QR"><rect width="100%" height="100%" fill="#fff"/><path d="${p}" fill="#000"/></svg>`}
const BASE=()=>location.protocol.startsWith('http')?location.origin+location.pathname:'https://icat-0waste.vercel.app/';
const roomUrl=()=>`${BASE()}?join=${encodeURIComponent(S.trip.code)}&t=${encodeURIComponent(tname())}&d=${S.trip.date}`;
const couponUrl=c=>`${BASE()}?cp=${c.code}&r=${c.r}&n=${encodeURIComponent(myName())}`;
const rcode=(n=6)=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b%32]).join('');

/* ---------- shell ---------- */
function shell(){document.documentElement.lang=HT[L];$('#app').innerHTML=`<div class="device"><div class="phone" id="phone"><div class="util" id="util"></div><div id="scrwrap"><div id="scr"></div></div></div></div>`;utilbar()}
function utilbar(){const n=S.t.tq.length+(S.q.length&&S.role!=='guide'?0:0);$('#util').innerHTML=`<span class="time">9:41</span><div class="ctl"><div class="lang" role="group" aria-label="language">${LN.map((x,i)=>`<button data-a="lang" data-i="${i}" aria-pressed="${i==L}">${x}</button>`).join('')}</div><button class="demo" data-a="demo" aria-label="${esc(t('demoTitle'))}">☰${(S.t.tq.length||0)?'<span class="dot"></span>':''}</button></div>`}
const P=(body,foot='',nav='')=>`<div class="body" id="bd">${body}</div>${foot?`<div class="foot">${foot}</div>`:''}${nav}`;
const B=(txt,a,at='',cls='',icon='')=>`<button class="btn ${cls}" data-a="${a}" ${at}>${icon?ic(icon,20):''}${txt}</button>`;
const hrow=(title,to,right='')=>`<div class="hrow">${to?`<button class="bk" data-a="go" data-to="${to}" aria-label="${esc(t('back'))}">${ic('back')}</button>`:''}<h2>${title}</h2>${right}</div>`;
const cbx=(on)=>`<span class="cb ${on?'on':''}">${on?'✓':''}</span>`;
const tog=(on,a,at='')=>`<button class="tg ${on?'on':''}" data-a="${a}" ${at} role="switch" aria-checked="${!!on}"></button>`;
const pdfRow=(label,open)=>`<button class="pdfrow" data-a="pdfOpen"><span class="pdfb">PDF</span><span class="grow">${label}</span><b class="g">${t('open')} ›</b></button>`;

/* ---------- screen registry ---------- */
const SC={};
const LANE={D4:'company',D5:'company',D6:'company',D7:'company',G4b:'guide',T2b:'tourist',T9b:'tourist',G1:'guide',G2:'guide',GP:'guide',G3:'guide',G4:'guide',G5:'guide',G6:'guide',G6b:'guide',G7:'guide',G8:'guide',T0:'tourist',T1:'tourist',T2:'tourist',T3:'tourist',T3b:'tourist',T4:'tourist',T5:'tourist',T6:'tourist',T7:'tourist',T8:'tourist',T9:'tourist',A1:'tourist',A2:'tourist',S1:'shop',D1:'company',D2:'company',D3:'company'};
const NAMES={G1:'Login',G2:'ทริปของฉัน',G3:'สร้างห้อง · ข้อมูล',G4:'สร้างห้อง · ตาราง',G5:'QR & ผู้เข้าร่วม',G6:'ระหว่างทริป',G6b:'แก้ไขตาราง',G7:'ตรวจรูป',G8:'ปิดทริป',T0:'เลือกวิธีเข้า',T1:'เข้าห้อง',T2:'เลือกภารกิจ',T3:'หน้าทริป',T3b:'ตารางเวลา',T4:'การ์ดภารกิจ',T5:'แยกขยะ',T6:'ผลตอบกลับ',T7:'Leaderboard',T8:'แต้ม & คูปอง',T9:'สรุปทริป',A1:'AI กล้อง',A2:'ผล AI',S1:'ร้านสแกนคูปอง',D1:'ผลลดขยะ',D2:'พฤติกรรม',D3:'Insight'};
NAMES.T3c='แจ้งเตือนตาราง';NAMES.G3='ตาราง (PDF)';NAMES.G4='ข้อมูลทริป';NAMES.G4b='ภารกิจ (Custom)';NAMES.T2='ภารกิจวันนี้';NAMES.T2b='ภารกิจของฉัน';NAMES.T9='สมุดบันทึก';NAMES.T9b='Story';NAMES.D1='ภาพรวม';NAMES.D2='ประเภทขยะ';NAMES.D3='พฤติกรรม';NAMES.D4='กลุ่ม';NAMES.D5='เกม & รางวัล';NAMES.D6='แผนที่';NAMES.D7='ชุมชน';
const GN=['G1','G2','G3','G4','G4b','G5','G6','G6b','G7','G8'],TN=['T0','T1','T2','T2b','T3','T3b','T3c','T4','T5','T6','T7','T8','T9','T9b'],SN=['S1','D1','D2','D3','D4','D5','D6','D7'],AN=['A1','A2'];

function render(opt={}){saveSoon();stopCam();const id=S.cur[S.role];const wrap=$('#scr');const bd=$('#bd');const sc=bd&&opt.keep!==false?bd.scrollTop:0;
 $('#phone').classList.toggle('dark',id==='A1');
 wrap.innerHTML=SC[id]();const nb=$('#bd');if(nb&&opt.keep!==false)nb.scrollTop=sc;mount(id)}
let busy=false;
function fade(fn,dur=140){const el=$('#scr');if(busy){fn();return}busy=true;const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const a=el.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-3px)'}],{duration:rm?0:dur,easing:'ease-in',fill:'forwards'});
 a.finished.then(()=>{fn();const el2=$('#scr');a.cancel();el2.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:rm?0:260,easing:'cubic-bezier(.2,.8,.2,1)'});busy=false}).catch(()=>{busy=false;fn()})}
function go(id,p={},o={}){params=p;S.cur[LANE[id]||S.role]=id;if(LANE[id]&&LANE[id]!==S.role&&!o.stay){S.role=LANE[id]}
 closeSheet(true);fade(()=>{render({keep:false});U.u=0;afterGo()})}
function afterGo(){utilbar();if(S.role==='tourist')setTimeout(checkTQ,120)}
function setRole(r,to){if(to){go(to);return}S.role=r;closeSheet(true);fade(()=>{render({keep:false});utilbar();checkTQ()})}
function mount(id){requestAnimationFrame(()=>{setTimeout(()=>{$$('[data-w]').forEach(e=>e.style.width=e.dataset.w+'%')},30);$$('[data-count]').forEach(e=>{const to=+e.dataset.count,pre=e.dataset.pre||'',suf=e.dataset.suf||'';const t0=performance.now();const step=n=>{const k=Math.min(1,(n-t0)/800),v=Math.round(to*(1-Math.pow(1-k,3)));e.textContent=pre+v+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)})});
 if(id==='A1')aiMount();if(id==='T9b'&&!U.story)drawStory().then(c=>{U.story=c.toDataURL('image/png');if(S.cur.tourist==='T9b')render()}).catch(()=>toast('story error'))}

/* ---------- toast & sheets ---------- */
let toastT;
function toast(msg,act){clearTimeout(toastT);$('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.innerHTML=`<span>${esc(msg)}</span>${act?`<button data-a="toastAct">${esc(act.label)}</button>`:''}`;d._act=act;$('#phone').appendChild(d);toastT=setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),260)},act?5200:2600)}
function sheet(html,id){closeSheet(true);$('.toast')?.remove();const w=document.createElement('div');w.className='sheetwrap';w.dataset.id=id||'';w.innerHTML=`<div class="sbg" data-a="closeSheet"></div><div class="sheet">${html}</div>`;$('#phone').appendChild(w)}
function closeSheet(now){const w=$('.sheetwrap');if(!w)return;if(now){w.remove();return}w.classList.add('out');setTimeout(()=>w.remove(),210)}
function sheetOpen(id){return $('.sheetwrap')?.dataset.id===id}

/* ---------- cross-lane queue for tourist ---------- */
function checkTQ(){if(S.role!=='tourist'||!S.t.joined||!S.t.tq.length||$('.sheetwrap'))return;if(['T0','T1','T2','T6'].includes(S.cur.tourist))return;const it=S.t.tq.shift();utilbar();
 if(it.type==='ok'){params={it};S.cur.tourist='T6';fade(()=>{render({keep:false})})}
 else if(it.type==='rej'){sheet(`<div class="crow" style="margin-bottom:12px"><div class="ico i-straw" style="background:var(--osoft);color:var(--oink);font-size:22px">!</div><div class="grow"><div class="b" style="font-size:17px">${t('rejTitle')}</div><div class="m fa" style="font-size:12.5px">${t(MT[it.key])}</div></div></div><div class="card"><div class="b">${t(it.reason||'rv1')}</div></div>${B(t('retakeBtn'),'retakeRej',`data-k="${it.key}"`)}<div style="height:10px"></div>${B(t('gotIt'),'closeSheet','','out')}`,'rej')}
 else if(it.type==='sched'){showSched(it)}
 else if(it.type==='closed'){S.cur.tourist='T9';fade(()=>render({keep:false}))}}
function showSched(it){S.lastSched=it;const rows=it.diff.map(d=>d.ren?`<div class="crow" style="min-height:40px"><span class="grow">${esc(d.old)} → <b>${esc(slotN(d.s))}</b></span><span class="pill b">${t('chRename')}</span></div>`:d.mis?`<div class="crow" style="min-height:40px"><span class="grow">${esc(slotN(d.s))}: ${d.s.m.filter(m=>MP[m]).map(m=>t('pl_'+m)).join(' · ')||'—'}</span><span class="pill">${t('chMission')}</span></div>`:d.add?`<div class="crow" style="min-height:40px"><span class="grow">${d.s.time} ${esc(slotN(d.s))}</span><span class="pill">${t('chAdd')}</span></div>`:d.cx?`<div class="crow" style="min-height:40px"><span class="grow">${esc(slotN(d.s))}</span><span class="pill o">${t('cancelled')}</span></div>`:d.rest?`<div class="crow" style="min-height:40px"><span class="grow">${esc(slotN(d.s))}</span><span class="pill gr">${t('restore')}</span></div>`:`<div class="crow" style="min-height:40px"><span class="grow">${esc(slotN(d.s))}</span><span class="pill o">${d.from} → ${d.to}</span></div>`).join('');
 const ms=it.diff.filter(d=>d.from&&d.s.m.some(m=>MP[m])).map(d=>d.s.m.find(m=>MP[m]));
 const mrows=ms.length?`<div class="crow" style="min-height:40px"><span class="grow">${t('mission')} "${t('pl_'+ms[0])}"</span><span class="pill gr">${t('moved')}</span></div>`:'';
 sheet(`<div class="crow" style="margin-bottom:12px"><div class="ico" style="background:var(--osoft);color:var(--oink);font-size:22px">!</div><div class="grow"><div class="b" style="font-size:17px">${t('updTitle')}</div><div class="m fa" style="font-size:12.5px">${t('justNow')}</div></div></div>${it.msg?`<div class="card" style="font-size:13.5px">"${esc(it.msg)}"</div>`:''}${it.diff.length?`<div class="b" style="margin:6px 0 4px">${t('changed')}</div>`:''}${rows}${mrows}<div style="height:12px"></div>${B(t('seeNew'),'seeNew')}<div style="height:10px"></div>${B(t('gotIt'),'closeSheet','','out')}`,'sched')}

/* ================= GUIDE ================= */
const logoBox=(sm)=>`<img class="logo ${sm?'sm':''}" src="${IMG}logo.png" alt="0Waste" width="${sm?40:72}" height="${sm?40:72}">`;
SC.G1=()=>P(`<div style="padding-top:34px">${logoBox()}<h1 class="cen">${t('plat')}</h1><p class="sub cen" style="margin-bottom:26px">${t('g1sub')}</p><div class="lbl" style="margin-top:0">${t('email')}</div><input class="in" id="em" value="guide.ton@tourco.com" autocomplete="off"><div class="lbl">${t('password')}</div><input class="in" type="password" value="12345678"><button class="link" data-a="forgot" style="margin-top:8px">${t('forgot')}</button></div>`,`${B(t('login'),'go','data-to="G2"')}<p class="fnote">${t('g1note')}</p>`);

SC.G2=()=>{const live=S.trip.created&&!S.trip.closed;
 const cards=(live?`<div class="card" data-a="go" data-to="${S.trip.started?'G6':'G5'}"><div class="crow"><div class="grow"><div class="t" style="font-size:15px">${esc(tname())}</div></div><span class="pill ${S.trip.started?'':'o'}">${S.trip.started?t('live'):t('openRoom')}</span></div><div class="m" style="margin-top:6px">${fd(S.trip.date,false)} · ${S.trip.people} ${t('people')}</div></div>`:'')+
 S.trips.map(x=>`<div class="card" data-a="toast" data-k="closedMsg"><div class="crow"><div class="grow t" style="font-size:15px">${t(x.n)}</div><span class="mu" style="font-size:13px">${t('closed')}</span></div><div class="m" style="margin-top:6px">${fd(x.d[0]+'-'+String(x.d[1]).padStart(2,'0')+'-'+String(x.d[2]).padStart(2,'0'),false)} · ${x.p} ${t('people')} · ${t('okPct')} ${x.pct}%</div></div>`).join('');
 return P(`<h1 style="margin-bottom:12px;font-size:24px">${t('helloG')}</h1>${B(t('newTrip').replace(/^\+\s*/,''),'newTrip','','','add')}<div class="sec"><b style="font-size:15px" class="ih">${ic('trip',18)}${t('recent')}</b><a class="g" data-a="toast" data-k="closedMsg" style="padding:6px 0">${t('seeAll')}</a></div>${cards}`,'',gnav('trip'))};
function gnav(on){const n=S.trip.started?pendQ():0;return`<div class="nav n3">${[['trip',t('navTrip'),S.trip.started&&!S.trip.closed?'G6':'G2','trip'],['review',t('navReview'),'G7','photo_evidence'],['profile',t('navProfile'),'GP','profile']].map(([k,l,to,i])=>`<button data-a="go" data-to="${to}" ${on==k?'aria-current="page"':''}>${ic(i,22)}<span>${l}${k==='review'&&n?` (${n})`:''}</span></button>`).join('')}</div>`}
SC.GP=()=>P(`<h1>${t('profile')}</h1><div class="card" style="margin-top:12px"><div class="crow">${logoBox(1)}<div><div class="t">${t('guideName')}</div><div class="m">guide.ton@tourco.com</div><div class="m">${t('pfCompany')}</div></div></div></div><div class="lbl">${t('pfLang')}</div><div class="chips">${LN.map((x,i)=>`<button class="chip ${i==L?'on':''}" data-a="lang" data-i="${i}">${x}</button>`).join('')}</div><div style="height:22px"></div>${B(t('logout'),'go','data-to="G1"','out')}`,'',gnav('profile'));

const steps=(n)=>`<div class="step">${[['G3','st1'],['G4','st2'],['G4b','st3']].map(([to,k],i)=>`<span class="${i<n?'on':''}" ${i<n-1?`data-a="go" data-to="${to}" style="cursor:pointer"`:''}>${t(k)}</span>`).join('')}</div>`;
/* G3 · step 1: timetable from PDF */
SC.G3=()=>{const p=S.pdf;
 const up=p?`<div class="pdfcard"><span class="pdfb">PDF</span><div class="grow"><div class="b" style="font-size:14px;word-break:break-all">${esc(p.name)}</div><div class="m g">${ic('approved',14)} ${t('pdfRead')}</div></div><label class="link tap" style="white-space:nowrap">${t('reupload')}<input type="file" accept="application/pdf,.pdf" data-ch="pdf" hidden></label></div>`
  :`<label class="photo tap pdfdrop" style="min-height:120px">${U.parsing?`<span><span class="spin"></span> ${t('pdfReading')}</span>`:`<span><span class="pdfb" style="margin:0 auto 6px">PDF</span>${t('pdfTap')}</span>`}<input type="file" accept="application/pdf,.pdf" data-ch="pdf" hidden></label><button class="link" data-a="pdfSample">${t('pdfSample')}</button>`;
 const rows=p?S.tt.map(s=>`<div class="srow" data-a="slotMenu" data-id="${s.id}" data-mode="g4"><span class="tm mono">${s.time}</span><div class="grow"><div class="nm">${esc(slotL(s))}</div><div class="mt">${s.name?shortM(s):t('fromPdf')}</div></div><span class="kebab" style="display:grid;place-items:center">⋮</span></div>`).join('')+`<button class="add" data-a="addSlot" data-mode="g4">${t('addSlot')}</button>`:'';
 return P(`${hrow(t('createRoom'),'G2')}${steps(1)}<p class="sub">${t('pdfHint')}</p>${up}${rows}${p?`<p class="fnote" style="text-align:left">${t('pdfSim')}</p>`:''}`,`${B(t('nextInfo'),'go','data-to="G4"'+(p?'':' disabled'))}${B(t('skipPdf'),'skipPdf','','out')}`)};
/* G4 · step 2: trip info (auto-filled from PDF) */
SC.G4=()=>{const p=S.pdf;const LS=['ไทย','English','中文','ไทย, English','ไทย, English, 中文'];
 return P(`${hrow(t('createRoom'),'G2')}${steps(2)}${p?`<div class="card gs" style="padding:10px 14px;font-size:12.5px;font-weight:600;color:var(--green)">${ic('approved',16)} ${t('filledFrom')} "${esc(p.name)}"</div>`:''}
 <div class="lbl" style="margin-top:0">${t('tName')}</div><input class="in" data-in="tripName" value="${esc(tname())}">
 <div class="two" style="margin-top:4px"><div><div class="lbl">${t('tDate')}</div><div class="fld"><div class="in">${fd(S.trip.date)}</div><input type="date" data-ch="date" value="${S.trip.date}"></div></div><div><div class="lbl">${t('tPeople')}</div><input class="in" type="number" min="1" max="60" inputmode="numeric" data-in="people" value="${S.trip.people}"></div></div>
 <div class="lbl">${t('meetPt')}</div><input class="in" data-in="meet" value="${esc(S.trip.meet??t('sl1'))}">
 <div class="lbl">${t('hours')}</div><input class="in" data-in="hours" value="${esc(S.trip.hours)}">
 <div class="lbl">${t('mainLang')}</div><div class="fld"><select class="in" data-ch="langs" style="background:#fff">${LS.map((x,i)=>`<option value="${i}" ${S.trip.langs==i?'selected':''}>${x}</option>`).join('')}</select><span class="selarr">▾</span></div>
 ${p?`<p class="fnote" style="text-align:left;margin-top:10px">${t('autoFill')}</p>`:''}`,B(t('nextMis'),'go','data-to="G4b"'))};
/* G4b · step 3: missions (toggle / delete / create own) */
SC.G4b=()=>{const ms=MK.filter(k=>S.trip.on[k]!==-1&&S.trip.on[k]!==undefined);const on=ms.filter(k=>S.trip.on[k]===1);const tot=on.reduce((a,k)=>a+MP[k],0);
 return P(`${hrow(t('createRoom'),'G2')}${steps(3)}<h2 style="font-size:19px;margin:2px 0">${t('gMissions')}</h2><p class="sub">${t('misHint')}</p>
 ${ms.map(k=>{const cu=(S.custom||[]).some(c=>c.id===k);return`<div class="mcard ${S.trip.on[k]===1?'':'off'}"><button class="mbody" data-a="misEdit" data-k="${k}">${mIco(k)}<span class="grow"><span class="ti">${t(MG[k])}${cu?` <span class="pill" style="font-size:11px;padding:1px 8px;vertical-align:2px">${t('ownMade')}</span>`:''}</span><span class="de">${MP[k]} P · ${esc(mWhen(k))}</span></span></button><button class="delb" data-a="misDel" data-k="${k}" aria-label="${esc(t('delMis'))}">${ic('delete',18)}</button>${tog(S.trip.on[k]===1,'misTog',`data-k="${k}"`)}</div>`}).join('')}
 <button class="add" data-a="misNew">${ic('add',18)} ${t('createOwn')}</button>`,`<div class="crow"><b style="font-size:13.5px" class="grow">${t('openN')} ${on.length} ${t('missionsUnit')}</b><b class="o">${t('maxTot')} ${tot} P</b></div>${B(t('createGetQR'),'createRoom',on.length?'':'disabled','','join_qr')}`)};
function misSheet(k){const cu=k?(S.custom||[]).find(c=>c.id===k):null;const isNew=!k;const built=k&&!cu;
 const nm=isNew?'':built?t(MG[k]):(typeof cu.name==='string'?cu.name:cu.name[L]);const how=isNew?'':built?'':(typeof cu.how==='string'?cu.how:cu.how[L]);
 const slot=k?(S.tt.find(s=>s.m.includes(k))||{}).id||0:0;U.mis={k,name:nm,pts:k?MP[k]:20,slot,how};
 sheet(`<div class="crow" style="margin-bottom:6px"><b class="grow" style="font-size:18px">${isNew?t('createOwn'):t('editMis')}</b><button class="bk" data-a="closeSheet" style="margin:0" aria-label="close">${ic('close')}</button></div>
 <div class="lbl" style="margin-top:4px">${t('misName')}</div><input class="in" data-in="misName" value="${esc(nm)}" placeholder="${esc(t('misNamePh'))}" maxlength="48" ${built?'disabled':''}>
 <div class="two"><div><div class="lbl">${t('misPts')}</div><input class="in" type="number" min="5" max="30" step="5" inputmode="numeric" data-in="misPts" value="${U.mis.pts}"></div><div><div class="lbl">${t('misSlot')}</div><div class="fld"><select class="in" data-ch="misSlot" style="background:#fff"><option value="0">${t('allDay')}</option>${S.tt.filter(s=>!s.cx).map(s=>`<option value="${s.id}" ${slot==s.id?'selected':''}>${s.time} ${esc(slotN(s))}</option>`).join('')}</select><span class="selarr">▾</span></div></div></div>
 ${built?'':`<div class="lbl">${t('misHow')}</div><input class="in" data-in="misHow" value="${esc(how)}" placeholder="${esc(t('misHowPh'))}" maxlength="90">`}
 <div class="lbl">${t('preview')}</div><div class="mission on" style="pointer-events:none">${mIco(k||'cus')}<span class="grow"><div class="ti" id="pvName">${esc(nm||t('misNamePh'))}</div><div class="de" id="pvSub">${misPvSub()}</div></span></div>
 ${B(t('saveMis'),'misSave')}`,'mis')}
function misPvSub(){const m=U.mis;const s=S.tt.find(x=>x.id==m.slot);return`${m.pts} P · ${s?esc(s.time+' '+slotN(s)):t('allDay')}`}
function dialog(html,id){closeSheet(true);const w=document.createElement('div');w.className='sheetwrap dlgwrap';w.dataset.id=id||'';w.innerHTML=`<div class="sbg" data-a="closeSheet"></div><div class="dlg" role="alertdialog">${html}</div>`;$('#phone').appendChild(w)}
SC.G5=()=>{const n=8+(S.t.joined?1:0),names=[...Object.keys(OTHERS).slice(0,4).map(id=>`${NM[id][L]} · ${NAT[id]}`)];if(S.t.joined)names.unshift(`${esc(myName())} · ${S.t.nat||'-'}`);const shown=names.slice(0,6);
 return P(`${hrow(esc(tname()),'G2')}<button class="qr" data-a="roomBig" aria-label="QR">${qrSvg(roomUrl())}</button><div class="cen"><b style="font-size:15px">${t('roomCode')} ${S.trip.code}</b><p class="fnote" style="margin-top:4px">${t('scanHint')} · ${t('qrBig')}</p><div class="chips" style="justify-content:center;margin-top:8px"><button class="chip" data-a="shareLink">${t('shareLink')}</button><button class="chip" data-a="scanSim">${t('simScan')}</button></div></div>
 <div class="card" style="margin-top:14px"><div class="crow"><b class="grow">${t('joined')}</b><b class="g">${n} / ${S.trip.people} ${t('people')}</b></div><div class="bar"><i data-w="${Math.round(n/S.trip.people*100)}"></i></div><div class="ppl">${shown.map(x=>`<span>${x}</span>`).join('')}<span>+${Math.max(0,n-shown.length)}</span></div></div>`,B(t('startTrip'),'startTrip'))};
function eqCard(){return''}
SC.G6=()=>{const i=nowIdx(),s=S.tt[i];const n=pendQ();
 return P(`${hrow(esc(tname()),'',`<span class="pill">${t('live')}</span>`)}
 <div class="card gs">${s?`<div class="g b" style="font-size:12.5px">${t('nowAt')} · ${s.time}</div><div class="b" style="font-size:17px;margin:2px 0 4px">${esc(slotL(s))}</div><div class="m">${t('opened')} ${s.m.filter(m=>MP[m]&&S.trip.on[m]===1).map(m=>t(MG[m])).join(' · ')||'—'}</div>`:`<div class="b g">${t('allDone')}</div>`}<div class="crow" style="margin-top:6px"><button class="link" data-a="go" data-to="G6b" style="padding:2px 0">${t('editTT')}</button><span class="grow"></span>${s?`<button class="link" data-a="adv" style="padding:2px 0">${t('nextStop')}</button>`:''}</div></div>
 ${pdfRow(esc(S.pdf?S.pdf.name:t('pdfDefault')))}
 <div class="card os ih" data-a="go" data-to="G7" style="margin-top:12px">${ic('pending',20)}<b class="o grow" style="font-size:14px">${n?`${t('photosWait')} ${n} ${t('photosUnit')}`:t('noPhotos')}</b><b class="o" style="font-size:13px">${t('reviewLater')}</b></div>`,'',gnav('trip'))};
SC.G6b=()=>{if(!S.draft)S.draft=JSON.parse(JSON.stringify(S.tt));const pub=Object.fromEntries(S.tt.map(s=>[s.id,s]));
 const rows=S.draft.map((s,i)=>{const ch=pub[s.id]&&pub[s.id].time!==s.time&&!s.cx;const cls=s.cx?'cx':ch?'ed':'w';const sub=s.cx?t('cancelRain'):ch?`${t('was')} ${pub[s.id].time}`:slotSub(s);
  const act=s.cx?`<button class="pill gr" data-a="slotRestore" data-id="${s.id}" style="border:0;height:32px">${t('restore')}</button>`:s.done?`<button class="pill gr" data-a="slotMenu" data-id="${s.id}" data-mode="g6b" style="border:0;height:32px">${t('passed')}</button>`:`<button class="kebab" data-a="slotMenu" data-id="${s.id}" data-mode="g6b" style="color:var(--green)" aria-label="edit">${ic('edit',20)}</button>`;
  return`<div class="srow ${cls}" data-i="${i}"><span class="hd" data-drag="${i}">⋮⋮</span><span class="tm mono" style="${cls==='w'?'':''}">${s.time}</span><div class="grow"><div class="nm">${esc(slotL(s))}</div><div class="mt">${esc(sub)}</div></div>${act}</div>`}).join('');
 return P(`${hrow(t('editTitle'),'G6')}<div class="card bs ih" style="font-size:12.5px;padding:10px 14px">${ic('notifications',20)}<span>${t('editHint')}</span></div><div id="rows">${rows}</div><button class="add" data-a="addSlot" data-mode="g6b">${t('addSlot')}</button><div class="lbl" style="margin-top:4px">${t('msgLbl')}</div><input class="in" data-in="msg" value="${esc(S.msg??t('rainMsg'))}">`,`${B(`${t('sendNew')} (${S.trip.people} ${t('people')})`,'sendTT','','','notifications')}${B(t('cancel'),'cancelTT','','out')}`)};

function tileHtml(i){const nm=NM[i.who]?NM[i.who][L]:myName();const rj=i.st==='rj';const src=i.photo&&i.photo!=='sample'?i.photo:REVIMG[i.who]||(SAMPLE[i.m]?IMG+SAMPLE[i.m]:null);const im=src?(src.startsWith('data:')||src.startsWith('blob:')?src:(src.startsWith(IMG)?src:IMG+src)):null;
 return`<div><button class="tile ${rj?'rj':''}" data-a="tileTap" data-id="${i.id}">${im?`<img src="${im}" alt="">`:`<span style="font-size:30px;position:relative">${EMO[i.m]||'📷'}</span>`}<span class="pl">${rj?ic('close',12)+' '+t('rejected'):ic('approved',12)+' '+t('passN2')}</span></button><div class="cap">${esc(nm)} · ${t('pl_'+i.m)}</div></div>`}
SC.G7=()=>{const f=S.qfilter;const list=S.q.filter(i=>f==='all'||(f==='food'?i.m!=='sort':i.m==='sort'));const nf=S.q.filter(i=>i.m!=='sort').length,ns=S.q.filter(i=>i.m==='sort').length;const ok=S.q.filter(i=>i.st==='ok').length,rj=S.q.length-ok;const rjs=S.q.filter(i=>i.st==='rj');
 return P(`${hrow(t('reviewTitle'),S.trip.started?'G6':'G2')}<div class="chips" style="margin-bottom:10px">${[['all',t('fAll'),S.q.length],['food',t('fFood'),nf],['sort',t('fSort'),ns]].map(([k,l,n])=>`<button class="chip ${f==k?'on':''}" data-a="qf" data-k="${k}">${l} ${n}</button>`).join('')}</div><p class="sub" style="margin-bottom:10px">${t('approvedAll')}</p>${list.length?`<div class="grid3">${list.map(tileHtml).join('')}</div>`:`<div class="card cen fa" style="padding:30px">${t('noPhotos')}</div>`}${rjs.map(i=>`<div class="card ih" style="background:var(--rsoft);color:var(--red);font-size:13px">${ic('attention',20)}${esc(NM[i.who]?NM[i.who][L]:myName())} · ${t('rejected')}: "${t(i.reason||'rv1')}"</div>`).join('')}`,B(`${t('confirmN')} ${ok} ${t('passN')} · ${rj} ${t('rejN')}`,'confirmReview',S.q.length?'':'disabled','','approved'),gnav('review'))};

function retRow(){return''}
SC.G8=()=>{const rvd=42+(S.rv||0),tot=rvd+pendQ();
 return P(`${hrow(t('closeTrip'),'G6')}<div class="card" style="margin-top:4px"><b style="font-size:16px">${t('sumTitle')}</b>${[[t('sumPeople'),`${S.trip.people} ${t('people')}`],[t('sumPhotos'),`${rvd} / ${tot} ${t('photosUnit2')}`],[t('sumBest'),`${t('pl_water')} (11 ${t('people')})`],[t('sumWorst'),`${t('pl_straw')} (3 ${t('people')})`]].map(([a,b])=>`<div class="crow" style="min-height:30px;font-size:13px"><span class="grow mu">${a}</span><b>${b}</b></div>`).join('')}</div>
 <div class="two"><div class="card gs"><div class="g b mono" style="font-size:26px" data-count="${finalPct()}" data-suf="%">0%</div><div class="m">${t('pctDone')}</div></div><div class="card gs"><div class="g b mono" style="font-size:26px" data-count="${34+avoidedN()}">0</div><div class="m">${t('sumAvoided')}</div></div></div>`,`${B(t('closeSend'),'closeTrip')}<p class="fnote">${t('offline')}</p>`)};
/* ================= TOURIST ================= */
SC.T0=()=>P(`<div style="padding-top:26px">${logoBox()}<h1 class="cen" style="font-size:21px">${t('plat')}</h1><p class="sub cen">${t('t0join')} ${esc(tname())}</p>
<div class="card gs" style="border:2px solid var(--green);margin-top:18px"><div class="crow" style="margin-bottom:4px"><b class="grow g" style="font-size:16px">${t('guestTitle')}</b><span class="g" style="font-size:12.5px;font-weight:600">${t('recommend')}</span></div><p class="m" style="margin-bottom:12px">${t('guestTxt')}</p>${B(t('startNow'),'go','data-to="T1"')}</div>
<div class="crow fa" style="margin:6px 0;font-size:12.5px"><hr style="flex:1;border:0;border-top:1px solid var(--line)">${t('or')}<hr style="flex:1;border:0;border-top:1px solid var(--line)"></div>
<div class="card wl"><b>${t('haveAcc')}</b><p class="m" style="margin:2px 0 10px">${t('haveAccTxt')}</p>${[['byGoogle','Google'],['byLine','LINE'],['byEmail','email']].map(([k,w])=>`<button class="btn out" data-a="loginAs" data-w="${w}" style="margin-bottom:8px;min-height:46px;font-size:14.5px">${t(k)}</button>`).join('')}</div></div>`,`<p class="fnote">${t('noAcc')}</p>`);

SC.T1=()=>{const ok=S.t.pdpa&&S.t.name&&S.t.nat&&S.t.age;const AG=['u18','a18','a25','a35','a45','a55'];
 return P(`<div class="crow" style="margin:4px 0 10px"><h1 class="grow" style="font-size:21px;margin:0">${t('regTitle')}</h1><label class="langsel">${ic('language',18)}<select data-ch="langSel" aria-label="language">${['TH','EN','中文'].map((x,i)=>`<option value="${i}" ${i==L?'selected':''}>${x}</option>`).join('')}</select>▾</label></div>
 <div class="card gs ih" style="padding:10px 14px;font-size:13px;font-weight:600;color:var(--green)">${ic('approved',16)} ${esc(tname())} · ${t('guideName')} · ${fd(S.trip.date,false)}</div>
 <div class="lbl" style="margin-top:4px">${t('nick')} <span class="req">*</span></div><input class="in" id="nickIn" data-in="nick" placeholder="${esc(t('nickPh'))}" value="${esc(S.t.name||'')}" maxlength="16" required aria-required="true" autocomplete="nickname" enterkeyhint="done"><p class="fnote" id="nickHint" style="text-align:left;margin-top:6px;color:var(--red);${S.t.name?'display:none':''}">${t('nickReq')}</p>
 <div class="lbl">${t('nat')} <span class="req">*</span></div><div class="fld"><select class="in" data-ch="nat" style="background:#fff;${S.t.nat?'':'color:var(--faint)'}"><option value="" ${S.t.nat?'':'selected'} disabled>${t('natPh')}</option>${['TH','CN','JP','KR','VN','DE','FR','UK','US','XX'].map(c=>`<option value="${c}" ${S.t.nat==c?'selected':''}>${t('n_'+c)}</option>`).join('')}</select><span class="selarr">▾</span></div>
 <div class="lbl">${t('age')} <span class="req">*</span></div><div class="fld"><select class="in" data-ch="age" style="background:#fff;${S.t.age?'':'color:var(--faint)'}"><option value="" ${S.t.age?'':'selected'} disabled>${t('agePh')}</option>${AG.map(a=>`<option value="${a}" ${S.t.age==a?'selected':''}>${t('ag_'+a)}</option>`).join('')}</select><span class="selarr">▾</span></div>
 <div class="crow" style="margin:16px 0 4px;gap:8px"><b style="font-size:14px">${t('optional')}</b><span class="fa" style="font-size:12px">${t('optWhy')}</span></div>
 <div class="lbl" style="margin-top:6px">${t('visitQ')}</div><div class="seg">${['v1','v2','v3'].map(v=>`<button class="${S.t.visit==v?'on':''}" data-a="visit" data-v="${v}">${t(v)}</button>`).join('')}</div>
 <div class="lbl">${t('careQ')}</div><div class="scale"><span class="fa">${t('careLo')}</span>${[1,2,3,4,5].map(v=>`<button class="${S.t.care>=v?'on':''}" data-a="care" data-v="${v}" aria-label="${v}">${v}</button>`).join('')}<span class="fa">${t('careHi')}</span></div>
 <div class="mrow" data-a="pdpaTog" style="margin-top:10px;align-items:flex-start;gap:10px">${cbx(S.t.pdpa)}<span style="font-size:12.5px;color:var(--muted);line-height:1.45">${t('pdpa')} · <a class="g b" data-a="pdpaRead" style="display:inline;padding:4px 0">${t('readMore')}</a></span></div>`,
 `${B(t('joinTrip'),'joinTrip',ok?'':'disabled','','join_qr')}<p class="fnote">${t('noApp')}</p>`)};
SC.T2=()=>{const ms=activeMissions();const n=ms.filter(k=>S.t.picked[k]).length;
 return P(`${hrow(t('t2title'),S.t.confirmed?'T2b':'T1')}<p class="sub" style="margin:-4px 0 12px">${t('t2subA')} ${ms.length} ${t('t2subB')}</p>${ms.map(k=>{const st=S.t.subs[k];return`<button class="mission ${S.t.picked[k]?'on':''}" data-a="pickM" data-k="${k}">${mIco(k)}<span class="grow"><div class="ti">${t(MT[k])}</div><div class="de"><b style="color:var(--oink)">${MP[k]} P</b> · ${mDesc(k)}</div></span>${st?`<span class="pill ${st.st==='ok'?'':'o'}">${st.st==='ok'?t('approvedTag'):t('waiting')}</span>`:cbx(S.t.picked[k])}</button>`}).join('')}`,
 `<div class="crow"><b style="font-size:13.5px" class="grow">${t('chooseN')} ${n} ${t('missionsUnit')}</b><b class="o">${t('maxP')} ${maxPts()} P</b></div>${B(`${t('confirmMine')} (${n})`,'confirmPick',n?'':'disabled')}`)};
/* T2b · my missions */
SC.T2b=()=>{const ms=activeMissions().filter(k=>S.t.picked[k]);const todo=ms.filter(k=>!S.t.subs[k]),pend=ms.filter(k=>S.t.subs[k]&&S.t.subs[k].st==='pending'),done=ms.filter(k=>S.t.subs[k]&&S.t.subs[k].st==='ok');
 const cur=S.tt[nowIdx()];const nowK=todo.filter(k=>cur&&cur.m.includes(k)||!S.tt.some(s=>s.m.includes(k)));const first=todo.find(k=>cur&&cur.m.includes(k))||nowK[0];
 const okP=done.reduce((a,k)=>a+S.t.subs[k].pts,0),maxP=ms.reduce((a,k)=>a+MP[k],0);
 const sub=k=>{const s=S.tt.find(x=>x.m.includes(k));const now=cur&&s&&s.id===cur.id;return`${now||!s?t('doNow'):s.time} · ${s?esc(slotN(s)):t('allDay')} · ${MP[k]} P`};
 const rowTodo=k=>k===first?`<div class="card ol" style="padding:14px"><div class="crow">${mIco(k)}<div class="grow"><div class="b" style="font-size:14.5px;line-height:1.35">${t(MT[k])}</div><div class="m">${sub(k)}</div></div></div><div style="height:10px"></div>${B(t('doneSnap'),'openMission',`data-k="${k}"`,'sm wide','approved')}</div>`
  :`<button class="mission" data-a="openMission" data-k="${k}">${mIco(k)}<span class="grow"><div class="ti">${t(MT[k])}</div><div class="de">${sub(k)}</div></span><b class="g" style="font-size:13px;white-space:nowrap">${t('doneArrow')}</b></button>`;
 return P(`<div class="crow" style="margin:6px 0 12px"><h1 class="grow ih" style="margin:0">${ic('missions',24)}${t('myMis')}</h1><span class="pill gr">${ms.length} ${t('missionsUnit')}</span></div>
 <div class="card gs"><div class="crow"><b class="grow g" style="font-size:13px">${t('passedN')} ${done.length}/${ms.length} · ${t('waiting')} ${pend.length}</b><b class="g mono" style="font-size:13px">${okP} / ${maxP} P</b></div><div class="bar" style="background:#C6E4D0"><i data-w="${maxP?Math.round(okP/maxP*100):0}"></i></div></div>
 ${todo.length?`<div class="lbl">${t('notYet')} (${todo.length})</div>${todo.map(rowTodo).join('')}`:''}
 ${pend.length?`<div class="lbl">${t('waitGuide')} (${pend.length})</div>${pend.map(k=>`<div class="mission">${mIco(k)}<span class="grow"><div class="ti">${t(MT[k])}</div><div class="de">${t('sentAt')} ${S.t.subs[k].at||''}</div></span><span class="o">${ic('pending',20)}</span></div>`).join('')}`:''}
 ${done.length?`<div class="lbl">${t('passedSec')} (${done.length})</div>${done.map(k=>`<div class="mission on" style="background:var(--gsoft);border-color:transparent">${mIco(k)}<span class="grow"><div class="ti">${t(MT[k])}</div><div class="de g">+${S.t.subs[k].pts} P · ${t('guideOk')}</div></span><span class="g">${ic('approved',20)}</span></div>`).join('')}`:''}
 <button class="link cen" data-a="go" data-to="T2" style="display:block;margin:6px auto 0">${ic('add',16)} ${t('addFromToday')}</button>`,'',tnav('T2b'))};
function tnav(on){return`<div class="nav n5">${[['T3','navTrip','trip'],['T2b','navMis','missions'],['T3b','navTT','schedule'],['T7','navRank','leaderboard'],['T8','navReward','rewards']].map(([to,l,i])=>`<button data-a="go" data-to="${to}" ${on==to?'aria-current="page"':''}>${ic(i,22)}<span>${t(l)}</span></button>`).join('')}</div>`}
function availM(s){if(!s)return[];return s.m.filter(k=>MP[k]&&S.trip.on[k]===1&&S.t.picked[k]&&(k!=='ret'||S.t.borrowed)&&!(S.t.subs[k]&&S.t.subs[k].st==='ok')&&!(k==='sort'&&S.t.sortUsed>=2&&!S.t.subs.sort))}
SC.T3=()=>{const i=nowIdx(),s=S.tt[i];const av=availM(s);const g=S.t.group;
 const now=s?`<div class="card ol"><div class="crow" style="margin-bottom:8px"><b class="g grow" style="font-size:13.5px">${t('nowCard')} · ${s.time} ${esc(slotN(s))}</b>${av.length?`<span class="pill o">${av.length} ${t('nMissions')}</span>`:''}</div>${av.length?av.map(k=>{const sub=S.t.subs[k];return`<div class="mrow" data-a="openMission" data-k="${k}">${mIco(k,20)}<span class="nm" style="font-size:14px;line-height:1.3">${t(MT[k])}</span>${sub&&sub.st==='pending'?`<span class="pill o">${t('waiting')}</span>`:`<span class="pt">${MP[k]} P ›</span>`}</div>`}).join(''):`<p class="m">${t('noMissionHere')}</p>`}</div>`:`<div class="card ol cen"><b class="g">${t('allDone')}</b><div style="height:10px"></div>${B(t('seeSummary'),'go','data-to="T9"')}</div>`;
 return P(`<div class="crow" style="margin:4px 0 12px"><h1 class="grow" style="margin:0;font-size:22px">${t('hello')}, ${esc(myName())}</h1><button class="pill gr" data-a="go" data-to="T7" style="border:0;height:30px">${t('rankTag')} #${rank()}</button><button class="bell" data-a="bell" aria-label="notifications">${ic('notifications',24)}${S.t.tq.length?'<i></i>':''}</button></div>
 <div class="stat3"><div class="card os"><span class="o">${ic('points',22)}</span><div class="n o mono">${S.t.ready} P</div><div class="l">${t('ready')}</div></div><div class="card"><span class="mu">${ic('pending',22)}</span><div class="n mu mono">+${S.t.pending} P</div><div class="l">${t('pendingL')}</div></div><div class="card gs"><span class="g">${ic('approved',22)}</span><div class="n g mono">${avoidedN()} ${t('pcs')}</div><div class="l">${t('avoided')}</div></div></div>
 <div class="card"><div class="crow"><b class="grow" style="font-size:13.5px">${t('groupGoal')}</b><b class="g" style="font-size:13px">${g}% / 80%</b></div><div class="bar"><i data-w="${g}"></i></div><p class="m" style="margin-top:6px">${t('goalReward')}</p></div>${now}
 <div class="sec"><b class="ih">${ic('schedule',24)}${t('todayTT')}</b><span></span></div><div class="tl">${ttRows()}</div>`,'',tnav('T3'))};
function ttRows(){const ni=nowIdx();return S.tt.map((s,i)=>{const c=s.cx?'cx':i==ni?'nw':(s.done||(ni>-1&&i<ni))?'dn':'';const d=c==='cx'?'✕':c==='nw'?'':c==='dn'?'✓':'';return`<div class="r ${c}"><span class="d">${d}</span><span class="tm mono">${s.time}</span><span>${esc(slotN(s))}</span></div>`}).join('')}

SC.T3b=()=>{const ni=nowIdx();const rows=S.tt.map((s,i)=>{if(i===ni){const ms=s.m.filter(m=>MP[m]&&S.trip.on[m]);const pts=ms.reduce((a,m)=>a+MP[m],0);const mv=s.moved;return`<div class="card ol"><div class="crow"><b class="g grow">${s.time} · ${t('nowDot')}</b>${mv?`<span class="pill o">${t('movedFrom')} ${mv}</span>`:''}</div><div class="b" style="font-size:17px;margin:6px 0 2px">${esc(slotL(s))}</div><p class="m ih">${ic('map_pin',18)}${t('meet'+(T['meet'+s.k]?s.k:'x'))}</p><div class="crow" style="margin:8px 0;flex-wrap:wrap"><b style="font-size:13px">${t('missionsColon')}</b>${ms.map(m=>`<span class="ico i-${MKEY(m)} rnd">${ic(MI[m]||'partner_shop',16)}</span>`).join('')}${pts?`<b class="o" style="font-size:13px">+${pts} P</b>`:''}</div>${!s.name&&T['tip'+s.k]&&T['tip'+s.k][L]?`<div class="card bs ih" style="font-size:12.5px;padding:10px 12px;margin-bottom:10px">${ic('water_refill',20)}<span>${t('tip'+s.k)}</span></div>`:''}${B(t('seeMissionsHere'),'go','data-to="T2b"','','missions')}</div>`}
  const c=s.cx?'cx':(s.done||(ni>-1&&i<ni))?'dn':'';return`<div class="crow" style="min-height:44px;padding:0 4px"><span class="${c==='cx'?'o':c==='dn'?'fa':'mu'}" style="width:16px;font-weight:700">${c==='cx'?'✕':c==='dn'?'✓':'○'}</span><b class="mu mono" style="width:48px;${c==='cx'?'text-decoration:line-through':''}">${s.time}</b><span class="grow ${c?'fa':''}" style="${c==='cx'?'text-decoration:line-through':''}">${esc(slotN(s))}</span>${c==='cx'?`<span class="pill o">${t('cancelled')}</span>`:c==='dn'?`<span class="pill gr">${t('passed')}</span>`:''}</div>`}).join('');
 return P(`<div class="crow" style="margin:4px 0 4px"><h1 class="grow ih" style="margin:0">${ic('schedule',26)}${t('ttTitle')}</h1>${S.updated?`<span class="pill o">${t('updAt')}</span>`:''}</div><p class="sub">${esc(tname())} · ${t('guideName')}</p>${pdfRow(t('pdfFull'))}<div style="height:8px"></div>${rows}`,'',tnav('T3b'))};

function openMission(k){const from=S.cur.tourist;U={k,method:null,photo:null,bin:null,from:['T2b','T3','T3b'].includes(from)?from:'T3'};S.cur.tourist=k==='sort'?'T5':'T4';fade(()=>render({keep:false}))}
SC.T4=()=>{const k=U.k||'food',s=S.tt.find(x=>x.m.includes(k))||S.tt[nowIdx()];const has=!!U.photo;const me=METH[k]||METH.food;
 const ph=U.photo==='sample'?(SAMPLE[k]?`<img src="${IMG+SAMPLE[k]}" alt="">`:`<span style="font-size:54px">${EMO[k]||'📷'}</span>`):`<img src="${U.photo}" alt="">`;
 return P(`${hrow(t('confirmDone'),U.from||'T3')}<div class="crow" style="align-items:flex-start;margin-bottom:10px"><span class="ico i-${MKEY(k)}" style="min-width:60px;height:60px;border-radius:14px">${ic(MI[k]||'partner_shop',30)}</span><div class="grow"><div class="m">${s?s.time+' · '+esc(slotN(s)):t('allDay')}</div><div class="b" style="font-size:18px;line-height:1.3">${t(MT[k])}</div></div></div><div class="chips"><span class="pill o">+${MP[k]} P</span>${AV[k]?`<span class="pill">${t('pieceAvoid')}</span>`:''}</div>
 <div class="lbl ih" style="font-size:15px;color:var(--ink);margin-top:16px">${ic('missions',20)}${t('howDid')}</div>${me.map(([a,b],i)=>`<button class="opt ${U.method===i?'on':''}" data-a="method" data-i="${i}"><div class="t ih">${U.method===i?`<span class="g">${ic('approved',18)}</span>`:''}${t(a)}</div><div class="m">${t(b)}</div></button>`).join('')}
 <label class="photo tap ${has?'has':''}" style="cursor:pointer">${has?ph+`<span class="ok">${t('photoOk')}</span>`:`<span><span class="g" style="display:block">${ic('photo_evidence',32)}</span>${t('photoReq')}</span>`}<input type="file" accept="image/*" capture="environment" data-ch="photo" hidden></label><div class="crow"><p class="fnote grow" style="text-align:left">${t('photoRule')}</p><button class="link" data-a="samplePhoto">${t('sample')}</button></div>`,B(t('confirmDone'),'submitM',U.method!==null&&has?'':'disabled','','photo_evidence'))};
SC.T5=()=>{const has=!!U.photo,used=S.t.sortUsed;const bins=[['y','binY','binYd','#FFEBA3','#8A6A00','#E0B400',['it_bottle.png','it_can.png']],['g','binG','binGd','#E0F2E6','#1E6B3E','#2E7D4F',['it_food.png']],['b','binB','binBd','#E3ECFF','#2F55C8','#3E78F2',['it_snack.png','it_straw.png']],['r','binR','binRd','#FDE4E4','#B02525','#D93636',[]]];
 return P(`${hrow(t('confirmDone'),U.from||'T3')}<div class="crow" style="align-items:flex-start;margin-bottom:10px"><span class="ico i-sort" style="min-width:60px;height:60px;border-radius:14px">${ic('sort_waste',31)}</span><div class="grow"><div class="m">${t('afterLunch')}</div><div class="b" style="font-size:18px;line-height:1.3">${t('mSort')}</div></div></div><div class="chips"><span class="pill o">+5 P</span><span class="pill gr">${t('usedN')} ${used}/2</span></div>
 <div class="lbl ih" style="font-size:15px;color:var(--ink);margin-top:16px">${ic('sort_waste',20)}${t('bins')}</div>${bins.map(([c,a,b,bg,ink,bd,its])=>`<button class="opt bin" data-a="binPick" data-b="${c}" style="background:${bg}33;${U.bin===c?`border-color:${bd};background:${bg}`:''}"><span class="sw" style="background:${bg};border-color:${bd}"></span><span class="grow"><div class="t" style="color:${ink}">${t(a)}</div><div class="m">${t(b)}</div></span>${its.map(f=>`<img src="${IMG+f}" alt="" width="30" height="30">`).join('')}</button>`).join('')}
 <p class="m g" style="margin:2px 0 6px;font-weight:600">💡 ${t('pourTip')}</p><label class="photo tap ${has?'has':''}" style="cursor:pointer;min-height:120px">${has?(U.photo==='sample'?`<img src="${IMG}j_sort.jpg" alt="">`:`<img src="${U.photo}" alt="">`)+`<span class="ok">${t('photoOk')}</span>`:`<span><span class="g" style="display:block">${ic('photo_evidence',32)}</span>${t('photoBinReq')}</span>`}<input type="file" accept="image/*" capture="environment" data-ch="photo" hidden></label><button class="link" data-a="samplePhoto">${t('sample')}</button>`,`${used>=2?`<p class="fnote o">${t('sortLimit')}</p>`:''}${B(t('confirmDone'),'submitM',U.bin&&has&&used<2?'':'disabled','','photo_evidence')}${B(t('aiScan').replace('✨ ',''),'go','data-to="A1"','out'+(used>=2?' dis':''),'scan_waste')}`)};
SC.T6=()=>{const it=params.it||{pts:30,keys:['food'],rank0:6,rank1:4,s0:2,s1:3,g0:62,g1:71};const k=it.keys[0];const rest=Math.max(0,80-it.g1);
 return P(`<div class="crow" style="padding-top:4px"><span class="grow"></span><span class="pill">${t('guideApproved')}</span><span class="grow" style="text-align:right"><button class="bk" data-a="go" data-to="T3" style="margin:0 -8px 0 auto;color:var(--muted)" aria-label="close">${ic('close')}</button></span></div><div class="stamp"><div><svg width="46" height="46" viewBox="0 0 46 46" fill="none" stroke="#2E7D4F" stroke-width="2"><circle cx="23" cy="23" r="6"/>${[0,45,90,135,180,225,270,315].map(a=>`<ellipse cx="23" cy="9" rx="3.4" ry="7" transform="rotate(${a} 23 23)"/>`).join('')}</svg><div style="margin-top:4px;line-height:1.35">${t('stampOf')} "${esc(slotN(S.tt.find(s=>s.m.includes(k))||S.tt[2]))}"<br>${t('stampLanna')}</div></div></div><div class="bigp mono" data-count="${it.pts}" data-pre="+" data-suf=" P">+0 P</div>
 <div class="avoid">${AV[k]?`<span class="aitem"><img src="${IMG+ITEM[AV[k]]}" alt="" width="40" height="40"><b>✕</b></span>`:''}<p class="b" style="font-size:17px">${it.keys.length>1?it.keys.map(m=>t(AVT[m])).join('<br>'):t(AVT[k])}</p></div><div class="two" style="margin-bottom:12px"><div class="card cen" style="margin:0"><div class="b mono" style="font-size:20px">#${it.rank0} → #${it.rank1}</div><div class="m">${t('rankInTrip')}</div></div><div class="card cen" style="margin:0"><div class="b mono" style="font-size:20px">${it.s1}/5</div><div class="m">${t('stampBook')}</div></div></div>
 <div class="card gs"><div class="crow"><b class="grow" style="font-size:13.5px">${t('groupGoal')}</b><b class="g mono" style="font-size:13px">${it.g0}% → ${it.g1}%</b></div><div class="bar" style="background:#C6E4D0"><i data-w="${it.g1}"></i></div><p class="g" style="font-size:12.5px;margin-top:6px;font-weight:600">${rest?`${t('moreToGoal')} ${rest}% ${t('moreToGoal2')}`:t('goalReached')}</p></div>`,`${B(t('seeRank'),'go','data-to="T7"','','leaderboard')}${B(t('backTrip'),'go','data-to="T3"','out')}`)};

SC.T7=()=>{const b=board(),me=b.findIndex(x=>x.me)+1,top=b.slice(0,3);const order=[top[1],top[0],top[2]];const h=[96,128,76],bg=['#D7DCE6','#FAD96E','#E8BE99'],nn=[2,1,3];
 const third=top[2].pts,diff=Math.max(0,third-(S.t.ready-S.t.sortReady))+1;
 return P(`<h1 style="margin:8px 0 2px" class="ih">${ic('leaderboard',24)}${t('lbTitle')}</h1><p class="sub">${t('lbSub')}</p><div class="pod">${order.map((x,i)=>`<div class="c"><div class="av">${esc(x.name[0])}</div><b style="font-size:13.5px">${esc(x.name)}</b><span class="fa mono" style="font-size:12px;margin-bottom:4px">${x.pts} P</span><div class="blk" style="height:${h[i]}px;background:${bg[i]};animation-delay:${i*.1}s">${nn[i]}</div></div>`).join('')}</div>
 <div class="me"><b class="g" style="font-size:18px">#${me}</b><b class="grow">${t('you')} (${esc(S.t.showName?myName():t('hiddenName'))})</b><b class="mono">${S.t.ready-S.t.sortReady} P</b></div><p class="g b" style="font-size:12.5px;margin:0 0 12px">${me<=3?t('inTop3'):`${t('moreTop3')} ${diff} ${t('moreTop3b')}`}</p><div class="card os" style="font-size:12.5px;color:var(--oink);font-weight:600">${t('top3Prize')}</div>
 <div class="crow" data-a="tgName" style="min-height:48px;cursor:pointer"><span class="grow">${t('showName')}</span><button class="tg ${S.t.showName?'on':''}" aria-label="toggle" tabindex="-1"></button></div>`,'',tnav('T7'))};

const REW=[{id:1,t:'r1t',s:'r1s',c:60},{id:2,t:'r2t',s:'r2s',c:80},{id:3,t:'r3t',s:'r3s',c:150}];
SC.T8=()=>{const r=S.t.ready;
 return P(`<h1 style="margin:8px 0 12px" class="ih">${ic('rewards',24)}${t('rwTitle')}</h1><div class="two" style="margin-bottom:6px"><div class="card os" style="margin:0"><span class="o">${ic('points',22)}</span><div class="o b mono" style="font-size:26px">${r} P</div><div class="m">${t('usable')}</div></div><div class="card" style="margin:0"><span class="mu">${ic('pending',22)}</span><div class="mu b mono" style="font-size:26px">${S.t.pending} P</div><div class="m">${t('pendingNoUse')}</div></div></div>
 <div class="sec"><b style="font-size:14.5px" class="ih">${ic('points',20)}${t('redeemNow')}</b><span></span></div>${REW.map(x=>`<div class="rw"><span class="ico i-cus" style="min-width:40px;height:40px">${ic('partner_shop',22)}</span><div class="grow"><div class="t" style="font-weight:600;font-size:14px;line-height:1.35">${t(x.t)}</div><div class="m" style="font-size:12px;color:var(--muted)">${t(x.s)} · ${x.c} P</div></div>${r>=x.c?`<button class="pill" data-a="redeem" data-id="${x.id}" style="border:0;height:32px;padding:0 16px">${t('redeem')}</button>`:`<span class="mu" style="font-size:12.5px;white-space:nowrap">${t('moreP')} ${x.c-r} P</span>`}</div>`).join('')}
 <div class="sec"><b style="font-size:14.5px" class="ih">${ic('rewards',20)}${t('myCoupons')}</b><span></span></div>${S.t.coupons.length?S.t.coupons.map(c=>{const rw=REW.find(x=>x.id===c.r);return`<div class="card ol" data-a="cpOpen" data-n="${c.n}" style="${c.used?'opacity:.55;border-color:var(--ph)':''}"><div class="crow"><div class="qrbox">${qrSvg(couponUrl(c))}</div><div class="grow"><div class="b" style="font-size:14px;line-height:1.35">${t(rw.t)} · ${t(rw.s)}</div><div class="m" style="font-size:12px">${c.used?t('used')+' ✓':t('couponHint')}</div></div></div></div>`}).join(''):`<p class="fnote" style="padding:14px 0">${t('noCoupon')}</p>`}`,'',tnav('T8'))};

/* T9 · trip summary as a waste-reduction journal */
function journal(){const ms=activeMissions().filter(k=>S.t.subs[k]);let items=ms.map(k=>({k,photo:S.t.subs[k].photo,at:S.t.subs[k].at,st:S.t.subs[k].st}));
 if(!items.length)items=[['water','10:05'],['food','11:45'],['sort','12:30'],['bag','14:10']].map(([k,at])=>({k,at,photo:'sample',st:'ok',demo:1}));
 return items.slice(0,4).map(x=>({...x,src:x.photo&&x.photo!=='sample'?x.photo:IMG+(SAMPLE[x.k]||'j_food.jpg'),cap:`${x.at||''} ${T['jc_'+x.k]?t('jc_'+x.k):t('pl_'+x.k)}`.trim()}))}
function avoidedList(){const a=S.t.avoided;const r=[];['bottle','box','bag','straw'].forEach(k=>{for(let i=0;i<(a[k]||0);i++)r.push(k)});return r.length?r:['bottle','box','bag','straw']}
SC.T9=()=>{const J=journal();const n=avoidedN()||4;const rot=[-4,5,-3,4];
 return P(`<h1 style="margin:6px 0 2px;font-size:19px">${t('tripDoneThx')}</h1><p class="sub">${esc(tname())} · ${fd(S.trip.date)} · ${t('guideName')}</p>
 <div class="nb"><div class="crow nbh"><b class="grow">${t('nbTitle')} · ${fd(S.trip.date,false)}</b><span>${t('page12')}</span></div>
 <div class="pols">${J.map((x,i)=>`<figure class="pol" style="--r:${rot[i]}deg"><i class="tape t${i}"></i><img src="${x.src}" alt=""><figcaption>${esc(x.cap)}</figcaption></figure>`).join('')}<span class="nbstamp">${t('passStamp')}</span></div>
 <div class="crow nbf"><span>${t('notUsed')}</span>${avoidedList().slice(0,4).map(k=>`<span class="aitem sm"><img src="${IMG+ITEM[k]}" alt="" width="28" height="28"><b>✕</b></span>`).join('')}<b class="grow" style="text-align:right">= ${n} ${t('pcs')}</b></div></div>
 <div class="stat3"><div class="card gs cen"><div class="n g mono">${n} ${t('pcs')}</div><div class="l">${t('avoidPl')}</div></div><div class="card cen"><div class="n mono">#${rank()}</div><div class="l">${t('rankL')}</div></div><div class="card os cen"><div class="n o mono">${S.t.ready} P</div><div class="l">${t('pointsL')}</div></div></div>
 <button class="card os crow" data-a="signupSheet" style="width:100%;text-align:left;border:0">${S.t.signed?`<b class="g grow">${t('signedUp')}</b>`:`<span class="grow"><b class="o" style="font-size:15px">${t('keepBook')}</b><span class="m" style="display:block;color:var(--muted)">${t('keepBookTxt')}</span></span><b class="o" style="white-space:nowrap">${t('signupArrow')}</b>`}</button>`,
 `${B(t('shareStory'),'go','data-to="T9b"')}${B(t('noThanks'),'thanks','','out')}`)};
/* T9b · shareable 9:16 story, drawn on a canvas so it can really be saved / shared */
SC.T9b=()=>P(`${hrow(t('storyTitle'),'T9')}<div class="story">${U.story?`<img src="${U.story}" alt="story">`:`<span class="spin"></span>`}</div><p class="fnote">${t('storyHint')}</p>`,`${B(t('shareImg'),'storyShare',U.story?'':'disabled')}${B(t('saveImg'),'storySave',U.story?'':'disabled','out')}`);
const loadImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
async function drawStory(){const W=390,H=693,K=3,c=document.createElement('canvas');c.width=W*K;c.height=H*K;const x=c.getContext('2d');x.scale(K,K);
 const PF="'Playpen Sans Thai','IBM Plex Sans Thai',sans-serif",IF="'IBM Plex Sans Thai',sans-serif";
 try{await Promise.race([Promise.all([document.fonts.load(`700 30px ${PF}`),document.fonts.load(`500 14px ${PF}`)]),new Promise(r=>setTimeout(r,2500))])}catch(e){}
 x.fillStyle='#FFF7E8';x.fillRect(0,0,W,H);x.fillStyle='#F1E4CC';for(let y=90;y<=690;y+=30)x.fillRect(0,y,W,1);
 const logo=await loadImg(IMG+'logo.png');if(logo)x.drawImage(logo,24,20,28,28);x.fillStyle='#2A784C';x.font=`700 13px ${IF}`;x.textBaseline='middle';x.fillText('0Waste',56,34);
 x.textBaseline='top';x.fillStyle='#7A5A2E';x.font=`700 30px ${PF}`;x.fillText(t('storyH'),24,48);x.font=`500 14px ${PF}`;x.fillText(`${tname()} · ${fd(S.trip.date)}`,24,98);
 x.save();x.strokeStyle='#8FBF9F';x.lineWidth=2.5;x.setLineDash([7,6]);x.beginPath();x.moveTo(170,230);x.quadraticCurveTo(200,200,232,215);x.moveTo(250,310);x.quadraticCurveTo(200,330,160,380);x.stroke();x.restore();
 const J=journal(),pos=[[93.6,239.6,5],[295.8,219.7,-5],[112.3,439.2,-4],[279.3,448.4,4]],tape=['rgba(168,216,200,.8)','rgba(246,199,161,.8)','rgba(247,222,138,.8)','rgba(201,184,240,.8)'];
 for(let i=0;i<J.length;i++){const[cx,cy,r]=pos[i];const im=await loadImg(J[i].src);x.save();x.translate(cx,cy);x.rotate(r*Math.PI/180);x.shadowColor='rgba(0,0,0,.15)';x.shadowBlur=10;x.shadowOffsetY=4;x.fillStyle='#fff';x.fillRect(-80,-93,160,186);x.shadowColor='transparent';
  if(im){const sw=im.naturalWidth,sh=im.naturalHeight,tw=146,th=132,sc=Math.max(tw/sw,th/sh),dw=tw/sc,dh=th/sc;x.drawImage(im,(sw-dw)/2,(sh-dh)/2,dw,dh,-73,-86,tw,th)}
  x.fillStyle='#7A5A2E';x.font=`500 13px ${PF}`;x.textAlign='center';x.fillText(J[i].cap.replace(/^\d\d:\d\d\s*/,''),0,53,146);x.fillStyle=tape[i];x.fillRect(-32,-102,64,18);x.restore()}
 x.textAlign='left';const n=avoidedN()||4;x.fillStyle='#2A784C';x.font=`700 18px ${PF}`;x.fillText(t('storyNo').replace('{n}',n),24,566,340);
 const its=avoidedList().slice(0,4);for(let i=0;i<its.length;i++){const im=await loadImg(IMG+ITEM[its[i]]);const X=25+i*62,Y=602;if(im){x.save();x.translate(X+22,Y+22);x.rotate((i%2?-6:6)*Math.PI/180);const sc=Math.min(44/im.naturalWidth,44/im.naturalHeight);x.drawImage(im,-im.naturalWidth*sc/2,-im.naturalHeight*sc/2,im.naturalWidth*sc,im.naturalHeight*sc);x.restore()}x.fillStyle='#D64545';x.font=`700 20px ${IF}`;x.fillText('✕',X+33,594)}
 x.fillStyle='#66706B';x.font=`600 12px ${IF}`;x.fillText(t('hashtag'),24,660);
 x.save();x.translate(323,632);x.rotate(12*Math.PI/180);x.strokeStyle='#2A784C';x.lineWidth=2.5;x.setLineDash([5,4]);x.beginPath();x.arc(0,0,35,0,Math.PI*2);x.stroke();x.fillStyle='#2A784C';x.font=`700 13px ${PF}`;x.textAlign='center';x.fillText(`${J.length}/${J.length}`,0,-16);x.fillText(t('passWord'),0,2);x.restore();
 return c}
/* ----- AI camera ----- */
SC.A1=()=>`<div class="body" id="bd" style="background:#141716;color:#fff;padding-top:0"><div class="crow" style="height:44px"><button class="bk" data-a="go" data-to="T5" style="color:#fff" aria-label="close">${ic('close')}</button><b class="grow cen" style="font-size:15px">${t('aiTitle')}</b><span class="pill" style="background:#6C4FD6;color:#fff;padding:2px 10px">AI</span></div>
<div class="cam"><div class="camtop" id="camtop">${t('aiAim')}</div><div class="scan-ln" id="sl" style="position:absolute;left:0;right:0;height:2px;background:#6BE09A;box-shadow:0 0 14px #6BE09A;animation:sc2 2.4s ease-in-out infinite"></div>
<img src="${IMG}it_bottle.png" alt="" style="position:absolute;left:9%;top:33%;width:22%;height:auto"><img src="${IMG}it_snack.png" alt="" style="position:absolute;left:56%;top:22%;width:34%;height:auto;transform:rotate(10deg)"><img src="${IMG}it_box.png" alt="" style="position:absolute;left:32%;top:64%;width:36%;height:auto">
<div class="det y" id="d1" style="left:8%;top:32%;width:24%;height:48%;animation-delay:.9s"><b>${t('aiPet')}</b></div><div class="det bl" id="d2" style="left:30%;top:63%;width:40%;height:24%;animation-delay:1.5s"><b>${t('aiBox')}</b></div><div class="det bl" id="d3" style="left:52%;top:21%;width:40%;height:28%;animation-delay:2.1s"><b>${t('aiSnack')}</b></div></div>
<p class="cen" style="font-size:13px;color:#C5CAC7">${t('aiAim')}</p><p class="cen" style="font-size:11.5px;color:#868C88;margin-top:-4px">${t('aiSim')}</p><button class="shut" data-a="shutter" aria-label="shutter"></button></div><style>@keyframes sc2{0%,100%{top:8%}50%{top:92%}}</style>`;
function aiMount(){const top=$('#camtop');[[900,1],[1500,2],[2100,3]].forEach(([ms,n])=>setTimeout(()=>{if(S.cur.tourist==='A1'&&$('#camtop'))$('#camtop').textContent=n<3?`${n}/3 …`:t('aiFound')},ms))}

SC.A2=()=>{const fix=U.fix??'b';const binName={y:'binY',g:'binG',b:'binB',r:'binR'};const confirmed=U.aiOk!==false;
 const row=(img,name,bin,bd,bg,pct)=>`<div class="card crow" style="gap:12px"><span class="aibin" style="border-color:${bd};background:${bg}"><img src="${IMG+img}" alt=""></span><div class="grow"><div class="t">${t(name)}</div><div class="m">${t(bin)}</div></div><b class="mu">${pct}%</b></div>`;
 return P(`${hrow(t('aiResult'),'A1')}<div class="aiscene"><img src="${IMG}it_bottle.png" alt="" style="left:6%;top:12%;height:76%"><span class="bx" style="left:4%;top:8%;width:16%;height:84%;border-color:#F5C518"></span><img src="${IMG}it_box.png" alt="" style="left:36%;top:52%;height:40%"><span class="bx" style="left:33%;top:48%;width:33%;height:48%;border-color:#3E78F2"></span><img src="${IMG}it_snack.png" alt="" style="left:64%;top:8%;height:46%"><span class="bx" style="left:62%;top:6%;width:28%;height:50%;border-color:#3E78F2"></span></div><b style="font-size:17px">${t('aiDrop')}</b><div style="height:10px"></div>
 ${row('it_bottle.png','aiPetN','binY','#C79A00','#FFEBA3',94)}${row('it_box.png','aiBoxN','binB','#3E78F2','#E3ECFF',88)}
 <div class="card os"><div class="crow" style="gap:12px"><span class="aibin" style="border-color:#3E78F2;background:#E3ECFF"><img src="${IMG}it_snack.png" alt=""></span><div class="grow"><div class="t o">${t('aiSnackN')}</div><div class="m">${t(binName[fix])}</div></div></div><div class="chips" style="margin-top:8px"><button class="pill ${confirmed?'':'gr'}" style="border:0;height:32px" data-a="aiKeep">${t('aiRight')}</button><button class="pill gr" style="border:0;height:32px" data-a="aiFix">${t('aiFix')}</button></div></div><p class="g" style="font-size:12.5px;font-weight:600">💡 ${t('aiTip')}</p>`,`${B(t('aiSend'),'aiSubmit',S.t.sortUsed>=2?'disabled':'','','photo_evidence')}${B(t('aiAgain'),'go','data-to="A1"','out','resubmit')}`)};
/* ================= SHOP ================= */
SC.S1=()=>{const sh=SHOPS[S.shop];const e=U.ext;const rw=e&&REW.find(x=>x.id===e.r);const used=e&&(S.usedCodes||[]).includes(e.code);const other=e&&e.r!==S.shop+1;
 return P(`<div class="chips" style="margin:4px 0 10px">${SHOPS.map((x,i)=>`<button class="chip ${i==S.shop?'on':''}" data-a="shopChip" data-i="${i}">${t(x.n)}</button>`).join('')}</div><h1 style="margin:0">${t(sh.n)}</h1><p class="sub">${t('scanCust')}</p>
 <div class="scan" id="scanbox"><div class="vid"></div><div class="fr"></div><div class="ln"></div></div><p class="fnote" style="margin:-6px 0 10px">${t('scanOrCam')}</p>
 <div class="two" style="margin-bottom:12px">${B(t('scanCam'),'camStart','id="camBtn"','sm')}${B(t('simLocal'),'shopScan','','out sm')}</div>
 ${e&&rw?`<div class="card ${used||other?'os':'gs'}"><div class="crow"><b class="grow" style="font-size:18px">${t(rw.t)}</b><span class="${used||other?'o':'g'}" style="font-size:13px;font-weight:700">${used?t('alreadyUsed'):other?t('otherShop'):t('valid')}</span></div><p class="m" style="margin:8px 0 2px">${t('customer')} ${esc(e.n||'-')}${e.t?` · ${t('trip')}${esc(e.t)}`:''}</p><p class="mono fa" style="font-size:12px">${esc(e.code)}</p>${other?`<p class="m o" style="margin-top:4px">${t(rw.s)}</p>`:`<p class="b" style="font-size:12.5px;margin-top:4px">${t('coPays')} ${sh.pay} ${t('baht')} ${t('monthly')}</p>`}</div>`:`<div class="card cen fa" style="padding:22px">${t('noCp')}</div>`}`,
 e&&rw?(used||other?B(t('scanAgain'),'shopAgain'):B(t('confirmUse'),'shopConfirm')):'')};

/* ================= DASHBOARD (Figma DB1–DB7 · see dash.js) ================= */
for(let i=1;i<=7;i++)SC['D'+i]=()=>dashPage(i);
SC.T3c=()=>SC.T3b();

/* ================= ACTIONS ================= */
const ACT={
 lang(el){L=+el.dataset.i;document.documentElement.lang=HT[L];save();utilbar();const f=()=>{render();const sh=$('.sheetwrap');if(sh){const id=sh.dataset.id;if(id==='sched'||id==='rej'||id==='slot'||id==='pdpa'||id==='lost'||id==='cp'||id==='demo'){/* re-open demo only */}}if(sheetOpen('demo'))openDemo()};fade(f,90)},
 go(el){go(el.dataset.to)},
 toast(el){toast(t(el.dataset.k))},
 forgot(){toast(t('forgotMsg'))},
 newTrip(){S.pdf=null;S.custom=init2().custom;S.mpo={};S.trip.on=init2().trip.on;applyMissionDefs();S.trip.created=false;S.trip.started=false;S.trip.closed=false;S.t=init2().t;S.q=init2().q;S.draft=null;S.tt=init2().tt;S.eq=init2().eq;S.g=init2().g;S.updated=false;go('G3')},
 gMission(el){const k=el.dataset.k;S.trip.on[k]=S.trip.on[k]?0:1;render()},
 addSlot(el){const m=el.dataset.mode,a=m==='g6b'?S.draft:S.tt;const last=a[a.length-1];const nid=Math.max(...a.map(s=>s.id))+1;let tm='16:30';if(last){const[h,mi]=last.time.split(':').map(Number);tm=String(Math.min(23,h+1)).padStart(2,'0')+':'+String(mi).padStart(2,'0')}a.push({id:nid,k:'x',time:tm,m:[],done:0,cx:0});render();setTimeout(()=>{const b=$('#bd');b.scrollTo({top:b.scrollHeight,behavior:'smooth'})},50)},
 slotMenu(el){openSlot(+el.dataset.id,el.dataset.mode)},
 slotM(el){const s=slotArr().find(x=>x.id===U.slot);if(!s)return;const k=el.dataset.k;const ord=['equip',...MK];s.m=s.m.includes(k)?s.m.filter(x=>x!==k):[...s.m,k].sort((a,b)=>ord.indexOf(a)-ord.indexOf(b));const on=s.m.includes(k);el.classList.toggle('on',on);el.textContent=(on?'✓ ':'')+t(k==='equip'?'ic_equip':'pl_'+k)+(MP[k]?` · ${MP[k]} P`:'');render()},
 slotUp(){moveSlot(-1)},slotDown(){moveSlot(1)},
 slotDel(){const a=slotArr();const i=a.findIndex(s=>s.id===U.slot);if(i>-1)a.splice(i,1);closeSheet();render()},
 slotCx(){const s=slotArr().find(s=>s.id===U.slot);s.cx=1;closeSheet();render()},
 slotRestore(el){const id=el?+el.dataset.id:U.slot;const s=S.draft.find(s=>s.id===id);s.cx=0;closeSheet();render()},
 createRoom(){if(!activeMissions().length)return;S.trip.created=true;S.trip.code='ECO-'+String(1000+crypto.getRandomValues(new Uint16Array(1))[0]%9000);S.tt.forEach(s=>{s.orig=s.time});go('G5')},
 scanSim(){go('T0')},
 startTrip(){S.trip.started=true;go('G6')},
 eqToggle(el){S.eq[el.dataset.k].on=S.eq[el.dataset.k].on?0:1;render()},
 gcheck(el){S.g[el.dataset.k]=S.g[el.dataset.k]?0:1;render()},
 lend(el){const e=S.eq[el.dataset.k];if(e.out<e.kit)e.out++;render()},
 retn(el){const e=S.eq[el.dataset.k];if(e.ret<e.out-e.lost)e.ret++;render()},
 adv(){const i=nowIdx();if(i>-1)S.tt[i].done=1;render()},
 sendTT(){const pub=Object.fromEntries(S.tt.map(s=>[s.id,s]));const diff=[];S.draft.forEach(d=>{const o=pub[d.id];if(!o)return;if(d.cx&&!o.cx)diff.push({s:d,cx:1});else if(!d.cx&&o.cx)diff.push({s:d,rest:1});else{if(d.time!==o.time&&!d.cx)diff.push({s:d,from:o.time,to:d.time});if((d.name||null)!==(o.name||null))diff.push({s:d,ren:1,old:slotN(o)});if(d.m.join()!==o.m.join())diff.push({s:d,mis:1})}});S.draft.filter(d=>!pub[d.id]).forEach(d=>diff.push({s:d,add:1}));
  S.draft.forEach(d=>{const o=pub[d.id];d.moved=(o&&o.time!==d.time&&!d.cx)?o.time:null});S.tt=S.draft;S.draft=null;S.updated=true;
  const msg=S.msg??t('rainMsg');if(diff.length||msg)S.t.tq.push({type:'sched',diff,msg});utilbar();go('G6');toast(t('sentTT'),{label:t('toGuide').replace(/.*/,'→ '+t('roleTourist')),role:'tourist'})},
 cancelTT(){S.draft=null;go('G6')},
 qf(el){S.qfilter=el.dataset.k;render()},
 tileTap(el){const i=S.q.find(x=>x.id===el.dataset.id);if(i.st==='rj'){i.st='ok';i.reason=null;render();return}U.rejId=i.id;sheet(`<div class="b" style="font-size:17px;margin-bottom:10px">${t('why')}</div>${['rv1','rv2','rv3'].map(r=>`<button class="opt" data-a="pickRej" data-r="${r}"><div class="t">${t(r)}</div></button>`).join('')}${B(t('rv4'),'closeSheet','','out')}`,'rej')},
 pickRej(el){const i=S.q.find(x=>x.id===U.rejId);i.st='rj';i.reason=el.dataset.r;closeSheet(true);render()},
 confirmReview(){S.rv=(S.rv||0)+S.q.length;confirmReview()},
 closeSheet(){closeSheet()},
 lostMenu(){const o=['cup','bag'].filter(k=>S.eq[k].out-S.eq[k].ret>S.eq[k].lost);sheet(`<div class="b" style="font-size:17px;margin-bottom:10px">${t('whichLost')}</div>${o.length?o.map(k=>`<button class="opt" data-a="lostPick" data-k="${k}"><div class="t">${t(k==='cup'?'cup':'bagE')}</div><div class="m">${t('borrow')} ${S.eq[k].out} · ${t('ret')} ${S.eq[k].ret} · ${t('lost')} ${S.eq[k].lost}</div></button>`).join(''):`<p class="m" style="margin-bottom:12px">${t('lostNone')}</p>`}${B(t('closeX'),'closeSheet','','out')}`,'lost')},
 lostPick(el){S.eq[el.dataset.k].lost++;closeSheet(true);render()},
 closeTrip(){S.trip.closed=true;S.trip.started=false;const pct=finalPct();S.trips.unshift({id:'n',n:'trip1',d:[2026,12,2],p:S.trip.people,pct});S.closedLive={name:tname(),pct,avoided:avoidedN()};S.t.tq.push({type:'closed'});S.cur.tourist=S.cur.tourist;utilbar();go('G2');toast(t('tripClosed'),{label:'→ '+t('roleTourist'),role:'tourist'})},
 logout(){go('G1')},
 loginAs(el){S.t.member=true;S.t.joined=true;S.t.name=null;toast(t('loggedIn'));go('T2')},
 pdpaTog(){S.t.pdpa=!S.t.pdpa;render()},
 pdpaRead(){sheet(`<div class="b" style="font-size:17px;margin-bottom:8px">PDPA</div><p style="font-size:13.5px;line-height:1.6;margin-bottom:16px">${t('pdpaFull')}</p>${B(t('gotIt'),'closeSheet')}`,'pdpa')},
 joinTrip(){if(!S.t.name){$('#nickIn')?.focus();return}if(!S.t.pdpa||!S.t.nat||!S.t.age)return;S.t.joined=true;go('T2')},
 confirmPick(){S.t.confirmed=true;go('T2b')},
 visit(el){S.t.visit=S.t.visit===el.dataset.v?null:el.dataset.v;render()},
 care(el){S.t.care=+el.dataset.v;render()},
 bell(){if(S.t.tq.length){checkTQ();return}if(S.lastSched){showSched(S.lastSched);return}toast(t('noNotif'))},
 pdfSample(){U.parsing=1;render();setTimeout(()=>{U.parsing=0;S.pdf={name:t('pdfDefault')};render()},1100)},
 skipPdf(){S.pdf=null;go('G4')},
 pdfOpen(){if(S.pdf&&PDFURL){window.open(PDFURL,'_blank');return}sheet(`<div class="crow" style="margin-bottom:10px"><span class="pdfb">PDF</span><b class="grow">${esc(S.pdf?S.pdf.name:t('pdfDefault'))}</b></div><div class="card"><b>${esc(tname())}</b><div class="m">${fd(S.trip.date)} · ${esc(S.trip.hours)} · ${t('guideName')}</div>${S.tt.map(s=>`<div class="crow" style="min-height:30px;font-size:13px;${s.cx?'text-decoration:line-through;color:var(--faint)':''}"><b class="mono" style="width:48px">${s.time}</b><span class="grow">${esc(slotL(s))}</span></div>`).join('')}</div><p class="fnote" style="margin-bottom:12px">${t('pdfViewNote')}</p>${B(t('closeX'),'closeSheet','','out')}`,'pdf')},
 misTog(el){const k=el.dataset.k;S.trip.on[k]=S.trip.on[k]===1?0:1;render()},
 misDel(el){const k=el.dataset.k;U.del=k;dialog(`<span class="dlgic">${ic('delete',22)}</span><b style="font-size:18px;display:block;margin:10px 0 4px">${t('delQ')}</b><p class="m" style="font-size:13px;margin-bottom:14px">"${esc(t(MG[k]))}" ${t('delTxt')}</p><div class="two"><button class="btn out sm" data-a="closeSheet" style="width:100%">${t('cancel')}</button><button class="btn sm danger" data-a="misDelOk" style="width:100%">${t('delMis')}</button></div>`,'del')},
 misDelOk(){const k=U.del;S.trip.on[k]=-1;S.tt.forEach(s=>s.m=s.m.filter(m=>m!==k));closeSheet();render()},
 misNew(){misSheet(null)},
 misEdit(el){misSheet(el.dataset.k)},
 misSave(){const m=U.mis;const name=(m.name||'').trim();let k=m.k;const pts=Math.max(5,Math.min(30,Math.round((+m.pts||5)/5)*5));
  if(!k){if(!name){$('[data-in=misName]')?.focus();toast(t('misNameReq'));return}k='c'+Date.now().toString(36);const c={id:k,pts,name,how:(m.how||'').trim()};S.custom=S.custom||[];S.custom.push(c);regCustom(c);S.trip.on[k]=1;S.t.picked[k]=1}
  else{const c=(S.custom||[]).find(x=>x.id===k);if(c){if(name)c.name=name;c.how=(m.how||'').trim();c.pts=pts;regCustom(c)}S.mpo=S.mpo||{};S.mpo[k]=pts;MP[k]=pts}
  S.tt.forEach(s=>s.m=s.m.filter(x=>x!==k));const sl=S.tt.find(s=>s.id==m.slot);if(sl)sl.m.push(k);closeSheet();render();toast(t('misSaved'))},
 signupSheet(){if(S.t.signed)return;sheet(`<b style="font-size:17px">${t('keepBook')}</b><p class="m" style="margin:4px 0 12px">${t('signupTxt')}</p>${['Google','LINE','email'].map(w=>`<button class="btn out" data-a="signup" data-w="${w}" style="margin-bottom:8px;min-height:46px;font-size:14.5px">${w==='email'?t('byEmail'):t(w==='LINE'?'byLine':'byGoogle')}</button>`).join('')}${B(t('closeX'),'closeSheet','','out')}`,'signup')},
 async storyShare(){const b=await (await fetch(U.story)).blob();const f=new File([b],'0waste-story.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:t('storyH')})}catch(e){}return}ACT.storySave()},
 storySave(){const a=document.createElement('a');a.href=U.story;a.download='0waste-story.png';document.body.appendChild(a);a.click();a.remove();toast(t('imgSaved'))},
 pickM(el){const k=el.dataset.k;S.t.picked[k]=S.t.picked[k]?0:1;render()},
 borrow(){},
 openMission(el){openMission(el.dataset.k)},
 method(el){U.method=+el.dataset.i;render()},
 samplePhoto(){U.photo='sample';render()},
 submitM(){submit(U.k,{method:U.method,photo:U.photo})},
 binPick(el){U.bin=el.dataset.b;render()},
 retakeRej(el){closeSheet(true);openMission(el.dataset.k)},
 seeNew(){closeSheet(true);go('T3b')},
 tgName(){S.t.showName=!S.t.showName;render()},
 redeem(el){const rw=REW.find(x=>x.id==+el.dataset.id);if(S.t.ready<rw.c)return;S.t.ready-=rw.c;S.t.coupons.unshift({n:Date.now()%100000,r:rw.id,used:false,code:rcode()});render();toast(t('redeemed'),{label:t('toShop'),role:'shop',to:'S1'})},
 cpOpen(el){const c=S.t.coupons.find(x=>x.n==el.dataset.n);const rw=REW.find(x=>x.id===c.r);sheet(`<div class="b" style="font-size:17px;text-align:center">${t('cpTitle')}</div><div class="qr" style="width:230px;height:230px;background:#fff;border:1px solid var(--line)">${qrSvg(couponUrl(c))}</div><p class="cen mono fa" style="font-size:12px;letter-spacing:1px">${c.code}</p><p class="cen b" style="font-size:15px">${t(rw.t)}</p><p class="fnote" style="margin:4px 0 14px">${t(rw.s)} · ${t('couponHint')}</p>${B(t('showShop'),'cpShop','data-n="'+c.n+'"')}<div style="height:10px"></div>${B(t('closeX'),'closeSheet','','out')}`,'cp')},
 cpShop(el){const c=S.t.coupons.find(x=>x.n==el.dataset.n);S.shop=c.r-1;closeSheet(true);S.role='shop';go('S1');U.ext={code:c.code,r:c.r,n:myName(),t:tname()}},
 signup(){S.t.signed=true;closeSheet(true);toast(t('signedUp'));render()},
 shareRes(){toast(t('shared'))},
 thanks(){toast(t('thanks'))},
 shutter(){const p=$('#phone');const f=document.createElement('div');f.className='flash';p.appendChild(f);setTimeout(()=>{f.remove()},500);setTimeout(()=>{U.fix='b';U.aiOk=true;go('A2')},260)},
 aiKeep(){U.aiOk=true;render()},
 aiFix(){const o=['y','g','b','r'];U.fix=o[(o.indexOf(U.fix||'b')+1)%4];U.aiOk=false;render()},
 aiSubmit(){submit('sort',{ai:true,method:0,photo:'sample'})},
 shopChip(el){S.shop=+el.dataset.i;U.ext=null;render()},
 shopScan(){stopCam();const sh=S.shop+1;const c=S.t.coupons.find(x=>!x.used&&x.r===sh)||null;if(!c){U.ext=null;toast(t('noCp'));render();return}U.ext={code:c.code,r:c.r,n:myName(),t:tname()};render()},
 camStart(){camOn?stopCam(true):startCam()},
 roomBig(){sheet(`<div class="b cen" style="font-size:17px">${esc(tname())}</div><div class="qr" style="width:min(300px,78vw);height:auto;aspect-ratio:1;background:#fff;padding:6px">${qrSvg(roomUrl())}</div><p class="cen b">${t('roomCode')} ${S.trip.code}</p><p class="fnote" style="margin:4px 0 12px;word-break:break-all">${esc(decodeURI(roomUrl()))}</p>${B(t('shareLink'),'shareLink')}<div style="height:10px"></div>${B(t('closeX'),'closeSheet','','out')}`,'room')},
 shareLink(){const url=roomUrl();if(navigator.share){navigator.share({title:tname(),text:t('t0join')+' '+tname(),url}).catch(()=>{});return}copyText(url)},
 shopConfirm(){const e=U.ext;if(!e)return;S.usedCodes=S.usedCodes||[];if(!S.usedCodes.includes(e.code))S.usedCodes.push(e.code);const c=S.t.coupons.find(x=>x.code===e.code);if(c)c.used=true;S.used++;navigator.vibrate?.(40);toast(t('usedDone'));render()},
 shopAgain(){U.ext=null;render();setTimeout(startCam,350)},

 demo(){openDemo()},
 role(el){closeSheet(true);setRole(el.dataset.r)},
 jump(el){closeSheet(true);const to=el.dataset.to;if(to==='T3c'){S.t.tq.push({type:'sched',diff:[{s:S.tt[2],from:'12:00',to:'11:30'},{s:S.tt[1],cx:1}],msg:t('rainMsg')});S.role='tourist';S.cur.tourist='T3';S.t.joined=true;fade(()=>{render({keep:false});checkTQ()});return}
  if(to==='T6'){params={it:{pts:30,keys:['food'],rank0:6,rank1:4,s0:2,s1:3,g0:62,g1:71}}}if(to==='T4')U={k:'food',from:'T2b'};if(to==='T5')U={k:'sort',from:'T2b'};if(to==='T9b')U={};if(to==='G3'||to==='G4'||to==='G4b'){if(!S.pdf&&to!=='G3')S.pdf={name:t('pdfDefault')}}if(to==='G6b')S.draft=null;if(to==='S1'){U.ext=null}if(['T2b','T3','T3b','T4','T5','T6','T7','T8','T9','T9b','A1','A2'].includes(to)){S.t.joined=true;S.t.confirmed=true;if(!S.t.name)S.t.name=NM.nid[L];if(!S.t.nat)S.t.nat='TH';if(!S.t.age)S.t.age='a25'}go(to)},
 reset(){closeSheet(true);try{localStorage.removeItem(SK)}catch(e){}init();fade(()=>{render({keep:false});utilbar()})},
 toastAct(){const d=$('.toast');const a=d&&d._act;d?.remove();if(!a)return;S.role=a.role;go(a.to||S.cur[a.role]);setTimeout(checkTQ,320)}
};
function init2(){const keep=S;init();const n=S;S=keep;applyMissionDefs();return n}
function slotArr(){return U.slotMode==='g6b'?S.draft:S.tt}
function openSlot(id,mode){U.slot=id;U.slotMode=mode;const a=slotArr(),s=a.find(x=>x.id===id);const g4=mode==='g4';
 const SM=['equip',...MK.filter(k=>S.trip.on[k])];
 sheet(`<div class="b" style="font-size:17px" id="slotTitle">${esc(slotL(s))}</div><div class="lbl">${t('slotName')}</div><input class="in" data-in="slotName" value="${esc(slotL(s))}" placeholder="${esc(t('slotNamePh'))}" maxlength="40"><div class="lbl">${t('slotMissions')}</div><div class="chips">${SM.map(k=>`<button class="chip ${s.m.includes(k)?'on':''}" data-a="slotM" data-k="${k}">${s.m.includes(k)?'✓ ':''}${t(k==='equip'?'ic_equip':'pl_'+k)}${MP[k]?` · ${MP[k]} P`:''}</button>`).join('')}</div><div class="lbl">${t('sTime')}</div><input class="in" type="time" data-ch="slotTime" value="${s.time}" ${s.done&&!g4?'disabled':''}><div style="height:12px"></div><div class="two"><button class="btn out sm" data-a="slotUp" style="width:100%">${t('sUp')}</button><button class="btn out sm" data-a="slotDown" style="width:100%">${t('sDown')}</button></div><div style="height:12px"></div>${g4?`<button class="btn out" data-a="slotDel" style="border-color:var(--red);color:var(--red)">${t('sDel')}</button>`:s.cx?B(t('sRestore'),'slotRestore'):`<button class="btn out" data-a="slotCx" style="border-color:var(--orange);color:var(--oink)">${t('sCancel')}</button>`}<div style="height:10px"></div>${B(t('done'),'closeSheet')}`,'slot')}
function moveSlot(d){const a=slotArr(),i=a.findIndex(s=>s.id===U.slot),j=i+d;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];render()}
function confirmReview(){const mine=S.q.filter(i=>i.mine);const rank0=rank(),g0=S.t.group,s0=S.t.stamps;let keys=[],pts=0;const rejs=[];
 mine.forEach(i=>{const sub=S.t.subs[i.m];if(!sub)return;if(i.st==='ok'){sub.st='ok';S.t.pending-=sub.pts;S.t.ready+=sub.pts;if(i.m==='sort'){S.t.sortReady+=sub.pts;S.t.group=Math.min(100,S.t.group+2)}else{S.t.stamps=Math.min(5,S.t.stamps+1);S.t.group=Math.min(100,S.t.group+9)}if(AV[i.m])S.t.avoided[AV[i.m]]++;keys.push(i.m);pts+=sub.pts}else{S.t.pending-=sub.pts;if(i.m==='sort')S.t.sortUsed=Math.max(0,S.t.sortUsed-1);delete S.t.subs[i.m];rejs.push({type:'rej',key:i.m,reason:i.reason||'rv1'})}});
 if(keys.length)S.t.tq.push({type:'ok',keys,pts,rank0,rank1:rank(),s0,s1:S.t.stamps,g0,g1:S.t.group});rejs.forEach(r=>S.t.tq.push(r));
 S.q=[];S.g.review=1;const any=mine.length>0;utilbar();render();
 toast(t('notified'),any?{label:t('toGuide').replace(/.*/,'→ '+t('roleTourist')),role:'tourist'}:null)}
function submit(k,o){const pts=MP[k];const d=new Date();S.t.subs[k]={st:'pending',pts,at:String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'),...o};S.t.pending+=pts;if(k==='sort')S.t.sortUsed++;S.q.push({id:'me'+k+Date.now(),who:'me',mine:true,m:k,st:'ok',photo:o.photo});utilbar();const back=U.from||'T3';U={};S.cur.tourist=back==='T3b'?'T3':back;fade(()=>{render({keep:false})});toast(t('sentGuide'),{label:t('toGuide'),role:'guide',to:'G7'})}

/* demo sheet */
function openDemo(){const chip=(id)=>`<button class="chip" data-a="jump" data-to="${id}" style="font-size:12px;height:32px;padding:0 11px">${id}${NAMES[id]&&L==0?' · '+NAMES[id]:''}</button>`;
 const roles=[['guide','roleGuide',S.q.length],['tourist','roleTourist',S.t.tq.length],['shop','roleShop',0],['company','roleCompany',0]];
 sheet(`<div class="crow" style="margin-bottom:6px"><b class="grow" style="font-size:18px">${t('demoTitle')}</b><button class="bk" data-a="closeSheet" style="margin:0">×</button></div><p class="fnote" style="text-align:left;margin-bottom:12px">${t('demoSim')}</p><div class="chips" style="margin-bottom:14px">${roles.map(([r,k,n])=>`<button class="chip ${S.role===r?'on':''}" data-a="role" data-r="${r}">${t(k)}${n?` <span style="color:var(--orange)">●</span>`:''}</button>`).join('')}</div>
 <div class="lbl" style="margin-top:0">${t('jump')}</div><div class="fa" style="font-size:12px;margin:6px 0">${t('laneGuide')}</div><div class="chips">${GN.map(chip).join('')}</div><div class="fa" style="font-size:12px;margin:10px 0 6px">${t('laneTourist')}</div><div class="chips">${TN.map(chip).join('')}</div><div class="fa" style="font-size:12px;margin:10px 0 6px">${t('laneAI')}</div><div class="chips">${AN.map(chip).join('')}</div><div class="fa" style="font-size:12px;margin:10px 0 6px">${t('laneShop')}</div><div class="chips">${SN.map(chip).join('')}</div><div style="height:16px"></div>${B(t('reset'),'reset','','out')}`,'demo')}

/* ---- real QR scanning (BarcodeDetector → jsQR fallback) ---- */
let camOn=null,camT=0,jsqrP=null,PDFURL=null;
function loadJsQR(){if(window.jsQR)return Promise.resolve();return jsqrP||(jsqrP=new Promise((res,rej)=>{const sc=document.createElement('script');sc.src='assets/vendor/jsQR.min.js';sc.onload=res;sc.onerror=rej;document.head.appendChild(sc)}))}
function stopCam(rerender){clearTimeout(camT);if(camOn){camOn.getTracks().forEach(x=>x.stop());camOn=null}$('#scanbox')?.classList.remove('live');const b=$('#camBtn');if(b)b.textContent=t('scanCam');if(rerender===true){}}
async function startCam(){const box=$('#scanbox');if(!box)return;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!isSecureContext){toast(t('camNo'));return}
 let st;try{st=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280}},audio:false})}catch(e){toast(t('camDenied'));return}
 if(!$('#scanbox')){st.getTracks().forEach(x=>x.stop());return}camOn=st;const v=document.createElement('video');v.setAttribute('playsinline','');v.setAttribute('muted','');v.muted=true;v.srcObject=st;const holder=$('#scanbox .vid');holder.innerHTML='';holder.appendChild(v);$('#scanbox').classList.add('live');$('#camBtn').textContent=t('stopCam');
 try{await v.play()}catch(e){}
 let det=null;if('BarcodeDetector' in window){try{const f=await BarcodeDetector.getSupportedFormats();if(f.includes('qr_code'))det=new BarcodeDetector({formats:['qr_code']})}catch(e){}}
 if(!det){try{await loadJsQR()}catch(e){toast(t('camNo'));stopCam();return}}
 const cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
 const tick=async()=>{if(camOn!==st)return;let txt=null;if(v.readyState>=2&&v.videoWidth){
   if(det){try{const r=await det.detect(v);if(r&&r[0])txt=r[0].rawValue}catch(e){det=null;try{await loadJsQR()}catch(_){}}}
   else if(window.jsQR){const w=Math.min(720,v.videoWidth),h=Math.round(v.videoHeight*w/v.videoWidth);cv.width=w;cv.height=h;cx.drawImage(v,0,0,w,h);const r=jsQR(cx.getImageData(0,0,w,h).data,w,h,{inversionAttempts:'dontInvert'});if(r)txt=r.data}}
  if(txt){onScan(txt);return}camT=setTimeout(tick,det?150:220)};tick()}
function parseCp(txt){try{const u=new URL(txt);const q=u.searchParams;if(q.get('cp')){const r=+q.get('r');return{code:q.get('cp').slice(0,24),r:(r>=1&&r<=3)?r:1,n:(q.get('n')||'').slice(0,30),t:(q.get('t')||'').slice(0,60)}}if(q.get('join'))return'room'}catch(e){}return null}
function onScan(txt){stopCam();navigator.vibrate?.(60);const c=parseCp(txt);if(c==='room'){toast(t('isRoomQr'));return}if(!c){toast(t('notCoupon'));return}U.ext=c;render()}
function copyText(x){(navigator.clipboard?navigator.clipboard.writeText(x):Promise.reject()).then(()=>toast(t('linkCopied'))).catch(()=>{const i=document.createElement('textarea');i.value=x;document.body.appendChild(i);i.select();try{document.execCommand('copy');toast(t('linkCopied'))}catch(e){}i.remove()})}
/* ---- open from a scanned QR: ?join=… (tourist) or ?cp=… (shop) ---- */
function fromURL(){const q=new URLSearchParams(location.search);let hit=false;
 if(q.has('dash')||location.hash==='#dashboard'){S.role='company';if(!/^D[1-7]$/.test(S.cur.company))S.cur.company='D1';return}
 if(q.get('join')){hit=true;const code=q.get('join').slice(0,20),nm=q.get('t'),d=q.get('d');if(S.trip.code!==code||!S.t.joined){S.trip.code=code;S.t.joined=false;S.cur.tourist='T0'}if(nm)S.trip.name=nm.slice(0,60);if(d&&/^\d{4}-\d\d-\d\d$/.test(d))S.trip.date=d;S.role='tourist'}
 if(q.get('cp')){hit=true;const c=parseCp(location.href);S.role='shop';S.cur.shop='S1';if(c&&c!=='room'){S.shop=c.r-1;U.ext=c}}
 if(hit)history.replaceState(null,'',location.pathname)}
/* downscale camera photos (12MP → ≤900px JPEG) to keep phones fast */
function shrink(f,max=900){return new Promise(res=>{const url=URL.createObjectURL(f);const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(url);try{res(c.toDataURL('image/jpeg',.78))}catch(e){res('sample')}};im.onerror=()=>{URL.revokeObjectURL(url);res('sample')};im.src=url})}
/* ================= events ================= */
document.addEventListener('click',e=>{if(e.target.closest('[data-ch]')&&!e.target.closest('[data-a]'))return;const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const a=ACT[el.dataset.a];if(!a)return;if(el.dataset.hold&&el._held){el._held=false;return}
 if(['go','dtab','jump','role','newTrip','login','scanSim','startTrip','createRoom','closeTrip'].includes(el.dataset.a)){/* fade handled inside */}a(el)});
document.addEventListener('input',e=>{const el=e.target.closest('[data-in]');if(!el)return;const k=el.dataset.in,v=el.value;if(k==='misName'||k==='misPts'||k==='misHow'){if(!U.mis)return;if(k==='misName'){U.mis.name=v;const p=$('#pvName');if(p)p.textContent=v||t('misNamePh')}else if(k==='misPts'){U.mis.pts=+v||0;const p=$('#pvSub');if(p)p.innerHTML=misPvSub()}else U.mis.how=v;return}if(k==='meet'){S.trip.meet=v;return}if(k==='hours'){S.trip.hours=v;return}if(k==='slotName'){const s=slotArr().find(x=>x.id===U.slot);if(s){s.name=v.trim()||null;const ti=$('#slotTitle');if(ti)ti.textContent=slotL(s);render()}return}if(k==='tripName')S.trip.name=v;else if(k==='people')S.trip.people=Math.max(1,Math.min(60,+v||1));else if(k==='msg')S.msg=v;else if(k==='nick'){S.t.name=v.trim()||null;const b=$('[data-a=joinTrip]');if(b)b.disabled=!(S.t.pdpa&&S.t.name&&S.t.nat&&S.t.age);const h=$('#nickHint');if(h)h.style.display=S.t.name?'none':'';saveSoon()}});
document.addEventListener('change',e=>{const el=e.target.closest('[data-ch]');if(!el)return;const k=el.dataset.ch;
 if(k==='date'&&el.value){S.trip.date=el.value;render()}
 else if(k==='nat'){S.t.nat=el.value;render()}
 else if(k==='age'){S.t.age=el.value;render()}
 else if(k==='langSel'){ACT.lang({dataset:{i:el.value}})}
 else if(k==='langs'){S.trip.langs=+el.value}
 else if(k==='misSlot'){if(U.mis){U.mis.slot=+el.value;const p=$('#pvSub');if(p)p.innerHTML=misPvSub()}}
 else if(k==='pdf'){const f=el.files&&el.files[0];if(f){if(PDFURL)URL.revokeObjectURL(PDFURL);PDFURL=URL.createObjectURL(f);U.parsing=1;S.pdf=null;render();setTimeout(()=>{U.parsing=0;S.pdf={name:f.name};render()},1300)}}
 else if(k==='photo'){const f=el.files&&el.files[0];if(f)shrink(f).then(u=>{U.photo=u;render()})}
 else if(k==='slotTime'){const s=slotArr().find(x=>x.id===U.slot);if(s&&el.value){s.time=el.value;render()}}});
/* press / hold feedback + ripple + hold-to-repeat */
let pressEl=null,holdT=null,holdI=null;
function endPress(){if(pressEl){pressEl.classList.remove('pr');const r=pressEl._rip;if(r){r.classList.add('end');setTimeout(()=>r.remove(),380)}pressEl._rip=null;pressEl=null}clearTimeout(holdT);clearInterval(holdI)}
document.addEventListener('pointerdown',e=>{const el=e.target.closest('[data-a],label.tap');if(!el||el.disabled||el.classList.contains('dis'))return;endPress();pressEl=el;el.classList.add('pr');
 if(!el.classList.contains('tg')&&!el.classList.contains('hd')){const r=el.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,s=document.createElement('span');s.className='ripple';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;el.appendChild(s);el._rip=s;requestAnimationFrame(()=>requestAnimationFrame(()=>s.classList.add('go')))}
 if(el.dataset.hold){holdT=setTimeout(()=>{holdI=setInterval(()=>{el._held=true;ACT[el.dataset.a](el)},110)},420)}},{passive:true});
['pointerup','pointercancel','pointerleave','dragstart'].forEach(ev=>document.addEventListener(ev,endPress,{passive:true}));
document.addEventListener('scroll',endPress,{capture:true,passive:true});
/* drag to reorder (G6b) */
document.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-drag]');if(!h)return;e.preventDefault();const rows=$$('#rows .srow');const i=+h.dataset.drag,row=rows[i],y0=e.clientY;const hgt=row.offsetHeight+10;row.classList.add('dragging');let to=i;
 const mv=ev=>{const dy=ev.clientY-y0;row.style.transform=`translateY(${dy}px)`;to=Math.max(0,Math.min(rows.length-1,i+Math.round(dy/hgt)));rows.forEach((r,j)=>{if(j===i)return;let s=0;if(i<to&&j>i&&j<=to)s=-hgt;if(i>to&&j<i&&j>=to)s=hgt;r.style.transform=s?`translateY(${s}px)`:''})};
 const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(to!==i){const[x]=S.draft.splice(i,1);S.draft.splice(to,0,x)}render()};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)});

const SK='eco.state.v3';
function save(){try{localStorage.setItem(SK,JSON.stringify({S,v:3}));localStorage.setItem('eco.lang',L)}catch(e){}}
function load(){try{const o=JSON.parse(localStorage.getItem(SK)||'null');if(!o||o.v!==3||!o.S||!o.S.cur)return false;S=o.S;applyMissionDefs();
 const needU=['T4','T5','T6','A2','T9b'];if(needU.includes(S.cur.tourist))S.cur.tourist=S.t.joined?'T3':'T0';
 if(S.cur.guide==='G6b'&&!S.draft)S.draft=null;return true}catch(e){return false}}
let saveT;function saveSoon(){clearTimeout(saveT);saveT=setTimeout(save,250)}
addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')save()});
init();load();fromURL();shell();render();
