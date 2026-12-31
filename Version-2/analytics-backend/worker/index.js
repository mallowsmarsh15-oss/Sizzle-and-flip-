const fields=['sessions','starts','flips','misses','clears','first','replays','cancels'];
// Stable metric codes: opening, attempted, five flips, seven outcomes for each quiz.
const metricNames=['opened','attempted','five_flips','zero_browsing','zero_unclear','zero_load','zero_interest','zero_time','zero_other','zero_skip','early_controls','early_hard','early_easy','early_bug','early_time','early_other','early_skip','early_good'];
const reasonLabels=[['Just browsing','Did not understand how to play','Game did not load or respond','Game did not look interesting','Did not have time','Other reason','Skipped'],['Controls were difficult','Rounds were too hard','Too easy or repetitive','Lagged or had a bug','Ran out of time','Other reason','All was good','Skipped']];
const validEngagement=a=>Array.isArray(a)&&(a.length===17||a.length===metricNames.length)&&a.every(v=>v===0||v===1)&&a.slice(3).reduce((n,v)=>n+v,0)<=1;
const engagementInsert='INSERT INTO engagement(metric,count) VALUES(?,?) ON CONFLICT(metric) DO UPDATE SET count=min(1000000000, engagement.count+excluded.count)';
const allowedOrigin=o=>{
 if(o==='https://mallowsmarsh15-oss.github.io')return true;
 try{const u=new URL(o);return u.origin===o&&u.protocol==='https:'&&/^(?:[a-z0-9-]+\.)+(?:itch\.zone|itch\.io)$/.test(u.hostname)&&!u.port}catch{return false}
};
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'};
const res=(body,status=200,extra={})=>new Response(body,{status,headers:{...headers,...extra}});
const cors=o=>({'Access-Control-Allow-Origin':o,'Vary':'Origin','Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type'});
const owner=(req,env)=>Boolean(env.OWNER_EMAIL&&req.headers.get('oai-authenticated-user-email')?.toLowerCase()===env.OWNER_EMAIL.toLowerCase()&&req.headers.get('oai-authenticated-user-id'));
const valid=rows=>Array.isArray(rows)&&rows.length>0&&rows.length<=100&&new Set(rows.map(r=>r?.[0])).size===rows.length&&rows.every(r=>Array.isArray(r)&&r.length===9&&r.every(Number.isSafeInteger)&&r[0]>=1&&r[0]<=100&&r.slice(1).every(n=>n>=0&&n<=1000)&&r.slice(1).some(n=>n>0));
async function readBounded(req){
 const reader=req.body?.getReader();if(!reader)throw Error();
 let size=0,chunks=[];
 try{while(true){const {value,done}=await reader.read();if(done)break;size+=value.byteLength;if(size>12000){await reader.cancel();throw Error()}chunks.push(value)}}finally{reader.releaseLock()}
 const bytes=new Uint8Array(size);let pos=0;for(const c of chunks){bytes.set(c,pos);pos+=c.byteLength}
 return JSON.parse(new TextDecoder().decode(bytes));
}
const insert='INSERT INTO totals(round,'+fields.join(',')+') VALUES('+Array(9).fill('?').join(',')+') ON CONFLICT(round) DO UPDATE SET '+fields.map(k=>k+'=min(1000000000, totals.'+k+'+excluded.'+k+')').join(',');
const hit=(r)=>r.flips?Math.round(r.clears/r.flips*100):null;
function dashboard(rows,enabled,engagement){
 const t=Object.fromEntries(fields.map(k=>[k,rows.reduce((n,r)=>n+Number(r[k]),0)]));
 const fmt=n=>Number(n).toLocaleString('en-US');
 const rate=r=>hit(r)===null?'—':hit(r)+'%';
 const get=i=>Number(engagement[metricNames[i]]||0);
 const views=get(0),attempted=get(1),five=get(2);
 const percent=(a,b)=>b?Math.round(a/b*100)+'%':'—';
 const surveys=reasonLabels.map((labels,g)=>{
  const counts=labels.map((_,i)=>get(g?(i===6?17:i===7?16:10+i):3+i)),total=counts.reduce((n,v)=>n+v,0);
  return `<section><div class="row"><h2>${g?'Played at least once — experience feedback':'Why didn’t you try the game?'}</h2><span>${fmt(total)} selections including skips</span></div>
  ${labels.map((label,i)=>`<div class="row reason"><span>${label}</span><strong>${fmt(counts[i])}</strong></div><div class="bar"><div class="fill" style="width:${total?counts[i]/total*100:0}%"></div></div>`).join('')}</section>`;
 }).join('');
 const hardest=rows.filter(r=>r.flips>=10).sort((a,b)=>hit(a)-hit(b)).slice(0,5);
 return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Sizzle &amp; Flip · Analytics</title><style>
 *{box-sizing:border-box}body{margin:0;background:#14191e;color:#f7ead8;font:16px system-ui,sans-serif}main{max-width:1150px;margin:auto;padding:clamp(18px,4vw,48px)}h1{font-size:clamp(28px,5vw,46px);margin:6px 0}h2{font-size:20px;margin:0 0 14px}.brand{color:#ffc66a;font-weight:700;letter-spacing:.08em}p{color:#c0bab0;line-height:1.55}.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:12px;margin:24px 0}.tile,section{background:#242b32;border:1px solid #3a434b;border-radius:16px;padding:18px}.tile strong{display:block;font-size:32px;color:#ffca70;margin:8px 0 4px}.row{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}a{color:#1e1a13;background:#ffca70;text-decoration:none;padding:12px 16px;border-radius:10px;font-weight:700;display:inline-block}section{margin:16px 0}.scroll{overflow:auto}table{border-collapse:collapse;width:100%;min-width:650px;font-variant-numeric:tabular-nums}th,td{padding:12px 8px;text-align:right;border-bottom:1px solid #41484e}th:first-child,td:first-child{text-align:left}th{color:#d6c8b0}.bar{height:9px;background:#454e57;border-radius:8px;min-width:90px}.fill{height:100%;border-radius:8px;background:#ffca70}.notice{font-size:14px;color:#c0bab0}.pill{border:1px solid #58636d;border-radius:20px;padding:6px 12px;font-size:14px}footer{font-size:14px;color:#bdb8af;margin-top:20px}.reason{margin-top:12px}.funnel{display:grid;gap:11px}.funnel .row{margin-top:6px}.pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:12px}.pair section{margin:0}.pair .bar{height:7px}
 </style><main><div class="row"><div><div class="brand">SIZZLE &amp; FLIP / V2</div><h1>Gameplay analytics</h1></div><span class="pill">${enabled?'Collection enabled':'Collection paused'}</span></div>
 <p>Anonymous, opt-in totals from supported game hosts. No player accounts or identifiers are counted.</p>
 <section><div class="row"><h2>Engagement funnel</h2><a href="/engagement.csv">Export engagement CSV</a></div>
 <div class="stats">${[['Game opened',fmt(views)],['Attempted at least once',fmt(attempted)],['Attempt conversion',percent(attempted,views)],['Made at least 5 flips',fmt(five)]].map(([k,v])=>`<div class="tile">${k}<strong>${v}</strong></div>`).join('')}</div>
 <div class="funnel">${[['Opened',views],['First attempt',attempted],['5+ attempts',five]].map(([k,v])=>`<div class="row"><span>${k}</span><strong>${fmt(v)}</strong></div><div class="bar"><div class="fill" style="width:${views?Math.min(100,v/views*100):0}%"></div></div>`).join('')}</div>
 <p class="notice">Opened with consent but no reported attempt: ${fmt(Math.max(0,views-attempted))}. Attempted fewer than 5 times: ${fmt(Math.max(0,attempted-five))}. These are live differences, including sessions still in progress. Counts are consenting game loads, not unique people or store-page clicks. Old play data predates this funnel.</p></section>
 <div class="pair">${surveys}</div>
 <div class="stats">${[['Started round sessions',fmt(t.sessions)],['Flips',fmt(t.flips)],['Round clears',fmt(t.clears)],['Hit rate',rate(t)]].map(([k,v])=>`<div class="tile">${k}<strong>${v}</strong></div>`).join('')}</div>
 <section><h2>Difficulty watch</h2>${hardest.length?hardest.map(r=>`<div class="row"><span>Round ${r.round} · ${fmt(r.flips)} flips</span><span>${rate(r)}</span></div><div class="bar"><div class="fill" style="width:${Math.min(100,hit(r))}%"></div></div><p></p>`).join(''):'<p>Round difficulty will appear here after at least 10 reported flips on a round.</p>'}</section>
 <section><div class="row"><h2>All rounds</h2><div><a href="/">Refresh</a> <a href="/report.csv">Export CSV</a></div></div>
 ${rows.length?`<div class="scroll"><table><thead><tr><th>Round</th><th>Starts</th><th>Flips</th><th>Misses</th><th>Clears</th><th>First try</th><th>Replays</th><th>Cancelled</th><th>Hit rate</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.round}</td>${['starts','flips','misses','clears','first','replays','cancels'].map(k=>'<td>'+fmt(r[k])+'</td>').join('')}<td>${rate(r)}</td></tr>`).join('')}</tbody></table></div>`:'<p>No reports received yet. When an opted-in player plays, their counters will appear here.</p>'}</section>
 <footer>Sessions count page loads with a started round. Counts are best-effort and anonymous, so unique players, retention and exact drop-off cannot be determined. Cancelled and unfinished flips are included in the hit-rate denominator. Reports from public clients can be falsified.</footer></main></html>`;
}
export default {async fetch(req,env){
 const path=new URL(req.url).pathname;
 if(path==='/collect'){
  const o=req.headers.get('Origin');
  if(!allowedOrigin(o))return res(null,403);
  const c=cors(o);
  if(req.method==='OPTIONS')return res(null,204,c);
  if(req.method!=='POST')return res(null,405,c);
  if(env.COLLECTION_ENABLED!=='true')return res(null,503,c);
  if(!/^text\/plain(?:;|$)/i.test(req.headers.get('Content-Type')||''))return res(null,415,c);
  let payload;try{payload=await readBounded(req)}catch{return res(null,400,c)}
  // Legacy clients still submit round arrays. New clients send an exact numeric envelope.
  let rows,eng;
  if(Array.isArray(payload)){rows=payload;eng=Array(metricNames.length).fill(0);if(!valid(rows))return res(null,400,c)}
  else{
   if(!payload||typeof payload!=='object'||Object.keys(payload).sort().join(',')!=='engagement,rounds'||!validEngagement(payload.engagement)||!Array.isArray(payload.rounds)||payload.rounds.length>0&&!valid(payload.rounds)||!payload.rounds.length&&!payload.engagement.some(Boolean))return res(null,400,c);
   rows=payload.rounds;eng=payload.engagement;
  }
  try{
   const batch=rows.map(r=>env.DB.prepare(insert).bind(...r));
   eng.forEach((v,i)=>{if(v)batch.push(env.DB.prepare(engagementInsert).bind(metricNames[i],v))});
   await env.DB.batch(batch);return res(null,204,c)
  }catch{return res(null,503,c)}
 }
 if(path!=='/'&&path!=='/report.csv'&&path!=='/engagement.csv')return res(null,404);
 if(req.method!=='GET')return res(null,405);
 if(!owner(req,env)){
  if(path==='/')return res('<!doctype html><title>Private report</title><p>Private developer report. <a href="/signin-with-chatgpt" target="_top">Sign in with ChatGPT</a></p>',401,{'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'"});
  return res(null,403);
 }
 try{
  const {results}=await env.DB.prepare('SELECT * FROM totals ORDER BY round').all();
  if(path==='/report.csv')return res(['round,'+fields.join(','),...results.map(r=>[r.round,...fields.map(k=>r[k])].join(','))].join('\r\n'),200,{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="sizzle-v2-report.csv"'});
  const e=await env.DB.prepare('SELECT metric,count FROM engagement').all();
  const engagement=Object.fromEntries(e.results.map(r=>[r.metric,r.count]));
  if(path==='/engagement.csv')return res(['metric,count',...metricNames.map(k=>k+','+Number(engagement[k]||0))].join('\r\n'),200,{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="sizzle-v2-engagement.csv"'});
  return res(dashboard(results,env.COLLECTION_ENABLED==='true',engagement),200,{'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'self'; base-uri 'none'"});
 }catch{return res('Report unavailable',503)}
}};
