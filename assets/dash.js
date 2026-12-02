/* Company dashboard · Figma "DB1–DB7 · Eco Journey Analytics" — laid out for the phone (mobile-only web app) */
const DBC={blue:'#257DE0',orange:'#F47230',teal:'#00B894',yellow:'#F2A600',pink:'#EE7FAC',green:'#2A784C',grid:'#DFE3E1',mute:'#66706B',ink:'#1C211F',warn:'#995409',hot:'#D9480F',mid:'#F59F5A',low:'#FFD8B0'};
const DBPAGES=['db_n1','db_n2','db_n3','db_n4','db_n5','db_n6','db_n7'];
const nf=n=>Number(n).toLocaleString('en-US');

function dbShell(i,body){
 const nav=`<nav class="dbnav" id="dbnav">${DBPAGES.map((k,j)=>`<button data-a="go" data-to="D${j+1}" ${i===j+1?'aria-current="page"':''}>${j+1}. ${t(k)}</button>`).join('')}</nav>`;
 return`<div class="dbtop"><div class="dbbrand"><img src="${IMG}logo.png" alt="" width="28" height="28"><b>0Waste</b><span>Eco Journey Analytics</span></div>${nav}</div><div class="body db" id="bd">${body}<div class="dbpager">${i>1?`<button class="btn out sm" data-a="go" data-to="D${i-1}">‹ ${t(DBPAGES[i-2])}</button>`:'<span></span>'}${i<7?`<button class="btn sm" data-a="go" data-to="D${i+1}">${t(DBPAGES[i])} ›</button>`:''}</div></div>`}
function dbHead(i,title,sub,extra){const f=extra||[t('db_month'),t('db_allTrips'),t('db_allNat')];
 return`<header class="dbhead"><div><p class="dbkick">Eco Journey Analytics · Tourism &amp; Behavioral Insights</p><h1>${title}</h1><p class="dbdesc">${sub}</p></div><div class="dbfilters">${f.map(x=>`<span class="dbchip">${x} ▾</span>`).join('')}<span class="dbchip sim">${t('db_sim')}</span></div></header>${dbLive()}`}
function dbLive(){return(S.closedLive?`<div class="dblive">${ic('approved',16)}<span><b>${t('liveTrip')}:</b> ${esc(S.closedLive.name)} · ${S.closedLive.pct}% · ${S.closedLive.avoided} ${t('pcs')} — ${t('liveSent')}</span></div>`:'')+(S.used?`<div class="dblive o">${ic('rewards',16)}<span><b>${t('redeemedNow')}:</b> ${S.used}</span></div>`:'')}
const kpi=(label,val,unit,note,cls='')=>`<div class="dbcard kpi"><p class="kl">${label}</p><p class="kv"><b class="mono">${val}</b>${unit?`<span>${unit}</span>`:''}</p><p class="kn ${cls}">${note}</p></div>`;
const card=(title,sub,inner,cls='')=>`<section class="dbcard ${cls}"><h3>${title}</h3>${sub?`<p class="dbs">${sub}</p>`:''}${inner}</section>`;
const map2=(h1,h2,rows)=>`<div class="map2"><div class="m2h"><span>${h1}</span><span>${h2}</span></div>${rows.map(([a,b])=>`<div class="m2r"><span>${a}</span><b>→ ${b}</b></div>`).join('')}</div>`;
const apply=(txt)=>`<div class="dbapply"><b>${t('db_apply')}</b><p>${txt}</p></div>`;
const note=(cls,title,txt)=>`<div class="dbnote ${cls}"><b>${title}</b><p>${txt}</p></div>`;
const hbars=(rows,max,color)=>`<div class="hbars">${rows.map(([l,v,c])=>`<div class="hbr"><span>${l}</span><div class="trk"><i data-w="${Math.round(v/max*100)}" style="background:${c||color}"></i></div><b class="mono">${v}%</b></div>`).join('')}</div>`;
/* vertical bar chart (single or grouped series), plain SVG so it scales */
function vbars(cats,series,max,ticks,fmt=v=>v+'%',H=230){const W=360,L=36,B=30,T=18,pw=W-L-8,ph=H-B-T,gw=pw/cats.length,bw=Math.min(30,gw/(series.length+1.1));
 let g='';ticks.forEach(v=>{const y=T+ph-v/max*ph;g+=`<line x1="${L}" x2="${W-8}" y1="${y}" y2="${y}" stroke="${DBC.grid}"/><text x="${L-8}" y="${y+4}" text-anchor="end" class="ax">${fmt(v)}</text>`});
 cats.forEach((c,i)=>{const cx=L+gw*i+gw/2,tot=series.length*bw+(series.length-1)*3;series.forEach((s,j)=>{const v=s.data[i],h=v/max*ph,x=cx-tot/2+j*(bw+3),y=T+ph-h;g+=`<rect class="vb" x="${x}" y="${y}" width="${bw}" height="${h}" rx="6" fill="${s.color}" style="--d:${(i*series.length+j)*60}ms"/><text x="${x+bw/2}" y="${y-6}" text-anchor="middle" class="vl">${fmt(v)}</text>`});const w=String(c).split(' ');g+=w.length>1&&String(c).length>8?`<text x="${cx}" y="${H-16}" text-anchor="middle" class="cx"><tspan x="${cx}">${w[0]}</tspan><tspan x="${cx}" dy="12">${w.slice(1).join(' ')}</tspan></text>`:`<text x="${cx}" y="${H-10}" text-anchor="middle" class="cx">${c}</text>`});
 return`<svg class="dbsvg" viewBox="0 0 ${W} ${H}" role="img">${g}</svg>`}
const legend=items=>`<div class="dbleg">${items.map(([c,l])=>`<span><i style="background:${c}"></i>${l}</span>`).join('')}</div>`;

/* ---- DB1 · overview ---- */
function db1(){const data=[11.8,10.9,9.8,8.7,8.1,7.4],W=360,H=230,LM=44,R=8,TP=16,B=198,min=6,max=12;const X=i=>LM+8+i*(W-LM-R-16)/5,Y=v=>B-(v-min)/(max-min)*(B-TP);
 const pts=data.map((v,i)=>[X(i),Y(v)]);const path=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
 const grid=[6,8,10,12].map(v=>`<line x1="${LM}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}" stroke="${DBC.grid}"/><text x="0" y="${Y(v)+4}" class="ax" text-anchor="start">${v} ${t('pcs')}</text>`).join('');
 const months=MTH[L===1?1:0].slice(0,6).map((m,i)=>`<text x="${X(i)}" y="${B+22}" text-anchor="middle" class="cx">${L===2?(i+1)+'月':m}</text>`).join('');
 const chart=`<svg class="dbsvg" viewBox="0 0 ${W} ${H}" role="img">${grid}<path d="${path} L${X(5)} ${B} L${X(0)} ${B} Z" fill="rgba(42,120,76,.08)"/><path class="ln" d="${path}" fill="none" stroke="${DBC.green}" stroke-width="2.5" stroke-linejoin="round"/>${pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="${DBC.green}" stroke="#fff" stroke-width="2"/>`).join('')}<text x="${X(0)+8}" y="${Y(11.8)-6}" class="vl">11.8</text><text x="${X(5)+2}" y="${Y(7.4)-10}" text-anchor="end" class="vl">7.4 ${t('pcs')}</text>${months}</svg>`;
 const qs=[['db_q1','db_q1p','D2'],['db_q2','db_q2p','D3'],['db_q3','db_q3p','D3'],['db_q4','db_q4p','D5'],['db_q5','db_q5p','D6']];
 return dbHead(1,'1. Waste &amp; Behavior Overview',t('db1sub'))+`<div class="dbkpis">${kpi(t('db_k1'),'1,250',t('people'),t('db_k1n'))}${kpi(t('db_k2'),'8,450',t('pcs'),t('db_k2n'))}${kpi(t('db_k3'),'32.5','%',t('db_k3n'))}${kpi(t('db_k4'),'฿85,400','',t('db_k4n'))}</div>
 <div class="dbrow">${card(t('db_trend'),t('db_trendSub'),chart,'grow2')}${card(t('db_qTitle'),'',`<div class="qlist">${qs.map(([a,b,to])=>`<button class="qrow" data-a="go" data-to="${to}"><span><b>${t(a)}</b><small>${t(b)}</small></span><i>›</i></button>`).join('')}</div>${apply(t('db1apply'))}`)}</div>`}

/* ---- DB2 · waste composition ---- */
function db2(){const seg=[['db_w1',40,DBC.blue],['db_w2',25,DBC.orange],['db_w3',15,DBC.teal],['db_w4',12,DBC.yellow],['db_w5',8,DBC.pink]];let a=-90,arcs='';const R=80,r=50,cx=110,cy=110;
 seg.forEach(([k,v,c],i)=>{const a2=a+v*3.6,lg=v>50?1:0,p=d=>[cx+Math.cos(d*Math.PI/180),cy+Math.sin(d*Math.PI/180)],o1=[cx+R*Math.cos(a*Math.PI/180),cy+R*Math.sin(a*Math.PI/180)],o2=[cx+R*Math.cos(a2*Math.PI/180),cy+R*Math.sin(a2*Math.PI/180)],i1=[cx+r*Math.cos(a2*Math.PI/180),cy+r*Math.sin(a2*Math.PI/180)],i2=[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)];
  arcs+=`<path class="arc" style="--d:${i*90}ms" d="M${o1} A${R} ${R} 0 ${lg} 1 ${o2} L${i1} A${r} ${r} 0 ${lg} 0 ${i2} Z" fill="${c}" stroke="#fff" stroke-width="2"/>`;a=a2});
 const donut=`<div class="donutwrap"><svg viewBox="0 0 220 220" class="donut">${arcs}<text x="110" y="108" text-anchor="middle" class="dn">40%</text><text x="110" y="130" text-anchor="middle" class="ax">${t('db_w1')}</text></svg><div class="dleg">${seg.map(([k,v,c])=>`<div><i style="background:${c}"></i><span>${t(k)}</span><b>${v}%</b></div>`).join('')}</div></div>`;
 return dbHead(2,'2. Waste Consumption Analytics',t('db2sub'))+`<div class="dbrow">${card('Waste Composition',t('db2cSub'),donut+note('warn',t('db_example'),t('db2ex')),'grow1')}${card(t('db2map'),'',map2(t('db_found'),t('db_fix'),[[t('db2r1'),t('db2f1')],[t('db2r2'),t('db2f2')],[t('db2r3'),t('db2f3')],[t('db2r4'),t('db2f4')],[t('db2r5'),t('db2f5')]])+apply(t('db2apply')),'grow1')}</div>`}

/* ---- DB3 · behaviour ---- */
function db3(){const cats=[t('db_b1'),t('db_b2'),t('db_b3'),t('db_b4')];
 const chart=legend([[DBC.blue,t('db_normal')],[DBC.green,t('db_withApp')]])+vbars(cats,[{color:DBC.blue,data:[20,38,30,28]},{color:DBC.green,data:[80,72,64,45]}],100,[0,25,50,75,100]);
 const bars=hbars([[t('db_x1'),35],[t('db_x2'),30],[t('db_x3'),15],[t('db_x4'),12],[t('db_x5'),8]],40,DBC.green);
 return dbHead(3,'3. Behavioral Analytics',t('db3sub'))+`<div class="dbrow">${card('Behavior Change Analysis',t('db3cSub'),chart,'grow2')}<div class="dbcol"><section class="dbcard big g"><p class="kl g">${t('db_best')}</p><b class="bt">${t('db_bestT')}</b><p class="bn g mono">+60 pp</p><p class="dbs">${t('db_bestN')}</p></section><section class="dbcard big w"><p class="kl warn">${t('db_worst')}</p><b class="bt">${t('db_worstT')}</b><p class="bn warn mono">45%</p><p class="dbs">${t('db_worstN')}</p></section></div></div>
 <div class="dbrow">${card('Behavioral Barriers',t('db3bSub'),bars,'grow1')}${card(t('db3map'),'',map2(t('db_cause'),t('db_sysfix'),[[t('db3r1'),t('db3f1')],[t('db3r2'),t('db3f2')],[t('db3r3'),t('db3f3')],[t('db3r4'),t('db3f4')],[t('db3r5'),t('db3f5')]]),'grow1')}</div>`}

/* ---- DB4 · segmentation ---- */
function db4(){const sg=[['db_s1','Eco-conscious Traveler','db_s1d',25,DBC.blue],['db_s2','Reward-driven Traveler','db_s2d',35,DBC.orange],['db_s3','Convenience-driven Traveler','db_s3d',30,DBC.teal],['db_s4','Low-engagement Traveler','db_s4d',10,DBC.yellow]];
 const nat=[['n_KR',93,'db_n_kr'],['n_JP',90,'db_n_jp'],['n_TH',80,'db_n_th'],['n_CN',72,'db_n_cn'],['n_VN',58,'db_n_vn']];
 const bar=`<div class="segbar">${sg.map(([k,e,d,v,c],i)=>`<i style="flex:${v};background:${c};--d:${i*90}ms">${v}%</i>`).join('')}</div><div class="segs">${sg.map(([k,e,d,v,c])=>`<div class="seg4"><p class="kl"><i style="background:${c}"></i>${t(k)}</p><b>${e}</b><p class="dbs">${t(d)}</p><p class="sv mono">${v}%</p></div>`).join('')}</div>`;
 return dbHead(4,'4. Tourist Segmentation',t('db4sub'))+`<div class="dbrow">${card('Tourist Behavioral Segments',t('db4cSub'),bar,'grow1')}</div><div class="dbrow">${card(t('db4map'),'',map2(t('db_group'),'Personalized Solution',[[t('db_s1')+' (25%)',t('db4f1')],[t('db_s2')+' (35%)',t('db4f2')],[t('db_s3')+' (30%)',t('db4f3')],[t('db_s4')+' (10%)',t('db4f4')]]),'grow2')}${card(t('db4nat'),t('db4natSub'),`<div class="natl">${nat.map(([n,v,d])=>`<div class="natr"><span>${t(n)}</span><b class="mono ${v<60?'warn':'g'}">${v}%</b><small>${t(d)}</small></div>`).join('')}</div><p class="g b" style="font-size:12px;margin:8px 0">${t('db4fair')}</p>`+note('blue',t('db_privacy'),t('db_privacyT')),'grow1')}</div>`}

/* ---- DB5 · gamification ---- */
function db5(){const chart=vbars([t('db_r1'),t('db_r2'),'Workshop',t('db_r4'),t('db_r5')],[{color:DBC.green,data:[78,64,71,58,52]}],100,[0,25,50,75,100]);
 const fun=[['db_f1',1000,null],['db_f2',850,85],['db_f3',720,85],['db_f4',700,97],['db_f5',540,77]];
 const funnel=`<div class="funnel">${fun.map(([k,v,p])=>`<div class="fr"><span>${t(k)}</span><div class="trk"><i data-w="${v/10}" style="background:${DBC.green}"><b>${nf(v)} ${t('people')}</b></i></div><em class="${p&&p<80?'warn':''}">${p?p+'%':''}</em></div>`).join('')}</div>${note('warn','',t('db5drop'))}`;
 const ab=`<p class="dbs" style="margin-top:-2px">${t('db5ab')}</p><div class="two"><div class="abc on"><p class="kl g">${t('db_gA')}</p><b class="mono">62%</b><small>${t('db_done')}</small><p>฿0.90 / ${t('db_perItem')}</p></div><div class="abc"><p class="kl">${t('db_gB')}</p><b class="mono">71%</b><small>${t('db_done')}</small><p>฿1.35 / ${t('db_perItem')}</p></div></div>${note('green','',t('db5abRes'))}`;
 const more=[[t('db_m1'),t('db_m1v')],[t('db_m2'),t('db_m2v')],[t('db_m3'),'58%'],[t('db_m4'),t('db_m4v')]];
 return dbHead(5,'5. Gamification &amp; Reward Analytics',t('db5sub'))+`<div class="dbrow">${card('Reward Effectiveness',t('db5rSub'),chart,'grow1')}${card('Mission Engagement Funnel',t('db5fSub'),funnel,'grow1')}</div><div class="dbrow">${card(`A/B Testing <span class="pill b">${t('db_testing')}</span>`,'',ab,'grow1')}${card(t('db5more'),'',`<div class="kvl">${more.map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>`,'grow1')}</div>`}

/* ---- DB6 · geospatial (concept map) ---- */
function db6(){const spots=[['db_p1',420,9.2,0,DBC.hot,116,180,150],['db_p2',380,8.6,1,DBC.hot,100,330,230],['db_p3',290,6.9,1,DBC.mid,88,470,120],['db_p4',210,5.4,1,DBC.mid,64,250,300],['db_p5',150,3.8,2,DBC.low,80,560,280]];
 const map=`<svg class="dbsvg map" viewBox="0 0 680 380" role="img"><rect width="680" height="380" rx="14" fill="#EEF2EF"/><path d="M0 250 C120 230 200 260 330 220 S560 170 680 190" stroke="#CFE3F5" stroke-width="22" fill="none"/><path d="M60 0 L120 380 M300 0 L280 380 M0 90 L680 120 M0 330 L680 300 M520 0 L600 380" stroke="#fff" stroke-width="7"/><rect x="190" y="80" width="200" height="190" fill="none" stroke="#C9B48A" stroke-width="3" stroke-dasharray="8 6" rx="4"/>
 ${spots.map(([k,,,,c,w,x,y],i)=>`<circle class="spot" style="--d:${i*80}ms" cx="${x}" cy="${y}" r="${w/2}" fill="${c}" fill-opacity=".85"/><text x="${x}" y="${y+4}" text-anchor="middle" class="ml">${t(k)}</text>`).join('')}
 ${[[400,250],[520,330],[610,250]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="${DBC.blue}" stroke="#fff" stroke-width="2"/>`).join('')}${[[230,360],[650,150]].map(([x,y])=>`<rect x="${x-6}" y="${y-6}" width="12" height="12" rx="2" fill="${DBC.mute}"/>`).join('')}</svg>
 ${legend([[DBC.hot,t('db_hi')],[DBC.mid,t('db_md')],[DBC.low,t('db_lo')],[DBC.blue,t('db_refill')],[DBC.mute,t('db_bin')]])}`;
 const tbl=`<table class="dbt"><tr><th>${t('db_area')}</th><th>${t('db_tour')}</th><th>${t('db_ppl')}</th><th>${t('db_refill')}</th></tr>${spots.map(([k,n,v,r,c])=>`<tr><td><i style="background:${c}"></i>${t(k)}</td><td class="mono">${n}</td><td class="mono b">${v}</td><td class="mono ${r?'':'hot'}">${r}</td></tr>`).join('')}</table>${note('warn',t('db_sys'),t('db6sug'))}${note('green',t('db_dataUsed'),t('db6data'))}`;
 return dbHead(6,'6. Geospatial Waste Analytics',t('db6sub'))+`<div class="dbrow">${card('Waste Hotspot Analysis',t('db6mSub'),map,'grow2')}${card(t('db6tbl'),'',tbl,'grow1')}</div>`}

/* ---- DB7 · community BI ---- */
function db7(){const chart=vbars([t('db_d1'),t('db_d2'),t('db_d3'),'Workshop',t('db_d5')],[{color:DBC.green,data:[920,680,810,430,560]}],1000,[0,250,500,750,1000],v=>v>=1000?'1K':String(v));
 return dbHead(7,'7. Community Business Intelligence',t('db7sub'),[t('db_month'),t('db_allComm')])+`<div class="dbkpis k3">${kpi(t('db7k1'),'฿85,400','',t('db7k1n'))}${kpi(t('db7k2'),'24',t('db_unitShop'),t('db7k2n'))}${kpi(t('db7k3'),'540',t('piece'),t('db7k3n'))}</div>
 <div class="dbrow">${card(t('db7chart'),t('db7chartSub'),chart,'grow1')}${card(t('db7map'),'',map2(t('db_found2'),t('db_opp'),[[t('db7r1'),t('db7f1')],[t('db7r2'),t('db7f2')],[t('db7r3'),t('db7f3')],[t('db7r4'),t('db7f4')],[t('db7r5'),t('db7f5')]])+apply(t('db7apply')),'grow1')}</div>`}

function dashPage(i){return dbShell(i,[db1,db2,db3,db4,db5,db6,db7][i-1]())}
