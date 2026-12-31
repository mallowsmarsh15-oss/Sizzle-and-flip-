import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const src=fs.readFileSync(new URL('./index.html',import.meta.url),'utf8').split('<script>')[1].split('</script>')[0];
const statsKey='sizzleFlipV2Stats';
function game(data={},search='',deny=false) {
 const el=()=>({hidden:false,style:{},classList:{add(){},remove(){}},getContext:()=>({setTransform(){}}),getBoundingClientRect:()=>({width:960,height:540}),addEventListener(){},setAttribute(){},append(){},querySelector(){return this},insertAdjacentHTML(){},replaceChildren(){},childNodes:[],querySelectorAll:()=>[]});
 const nodes={};
 const storage={getItem(k){if(deny)throw Error();return data[k]},setItem(k,v){if(deny)throw Error();data[k]=v}};
 const requests=[];
 const context={fetch:(url,opts)=>{requests.push({url,opts});return Promise.resolve({ok:true})},Image:class{},location:{search},URLSearchParams,localStorage:storage,document:{getElementById:id=>nodes[id]??=el(),createElement:el,addEventListener(){}},devicePixelRatio:1,window:{},performance,addEventListener(){},requestAnimationFrame(){},setTimeout(){},clearTimeout(){},console};
 // Expose game functions only inside this test, without modifying the shipped runtime.
 vm.runInNewContext(src.replace(/\}\)\(\);\s*$/, 'globalThis.api={startLevel,launch,update,win,fail,resetRound,state:()=>state,stats:()=>playStats,shared:()=>sharedStats,surveyKind,showComplete,openFeedback,sessionFlips:()=>sessionFlips};})();'),context);
 return {...context.api,nodes,requests,data,rows:()=>JSON.parse(data[statsKey]).rows};
}
const g=game();
g.startLevel(0);
g.launch(200,-120);g.launch(200,-120);
for(let i=0;i<360;i++)g.update(1/60);
assert.equal(g.state(),'failed');
g.fail();g.resetRound();g.resetRound();
assert.equal(g.rows()[1].flips,1);
g.launch(200,-150);g.resetRound();
g.launch(600,-450);g.win();g.win();
g.startLevel(0,true);g.launch(600,-450);g.win();
assert.deepEqual(g.rows()[1],{sessions:1,starts:2,flips:4,misses:1,clears:2,first:1,replays:1,cancels:1});
g.startLevel(99);assert.equal(g.rows()[100].sessions,0);
const g2=game(g.data);g2.startLevel(99);assert.equal(g2.rows()[100].sessions,1);
const off=game({[statsKey]:'{"enabled":false,"rows":{}}'});off.startLevel(0);off.launch(500,-450);off.fail();assert.deepEqual(off.rows(),{});
const blocked=game({},'',true);blocked.startLevel(0);blocked.launch(500,-450);blocked.win();assert.equal(blocked.state(),'won');
const damaged=game({[statsKey]:'bad json'});damaged.startLevel(0);assert.equal(damaged.rows()[1].starts,1);
console.log('Passed gameplay counters, reset, replay, new page, round 100, off, blocked storage and bad data');
const hit=game();hit.startLevel(0);hit.launch(528,-475);
for(let i=0;i<330;i++)hit.update(1/60);
assert.equal(hit.state(),'won');
assert.equal(hit.rows()[1].first,1);
const file={size:80,text:async()=>'round,sessions,starts,flips,misses,clears,first,replays,cancels\r\n1,1,2,5,2,2,1,1,1\r\n'};
const merged=await g.stats().combine([file,file]);
assert.equal(merged[1].flips,10);
assert.equal(merged[1].first,2);
assert.equal(g.rows()[1].flips,4);
await assert.rejects(g.stats().combine([{size:10,text:async()=>'not a report'}]));
await assert.rejects(g.stats().combine([{size:100,text:async()=>(await file.text()).replace('1,1,2','200,1,2')}]));
console.log('Passed simulated landing and CSV aggregation, isolation and validation');

const priv=game();priv.startLevel(0);priv.launch(500,-450);priv.fail();priv.shared().flush();assert.equal(priv.requests.length,0);
priv.shared().setConsent(true);priv.startLevel(0);priv.launch(528,-475);for(let i=0;i<330;i++)priv.update(1/60);priv.shared().flush();
assert.equal(priv.requests.length,1);const request=priv.requests[0];assert.equal(request.opts.credentials,'omit');assert.equal(request.opts.referrerPolicy,'no-referrer');assert.deepEqual(JSON.parse(request.opts.body),{rounds:[[1,1,1,1,0,1,1,0,0]],engagement:[1,1,0,...Array(15).fill(0)]});
priv.startLevel(1);priv.shared().setConsent(false);priv.shared().flush();assert.equal(priv.requests.length,1);
const reloaded=game(priv.data);assert.equal(reloaded.shared().consent,false);
const opted=game({sizzleFlipV2ShareStats:'yes'});assert.equal(opted.shared().consent,false);
console.log('Passed explicit opt-in, new-play-only batching, opt-out and no identifiers');

const zero=game();zero.shared().setConsent(true);zero.shared().feedback('zero',6);
assert.deepEqual(JSON.parse(zero.requests[0].opts.body).engagement,[1,0,0,0,0,0,0,0,0,1,...Array(8).fill(0)]);
zero.shared().feedback('zero',0);assert.equal(zero.requests.length,1);
const no=game();no.shared().feedback('zero',0);assert.equal(no.requests.length,0);
const early=game();early.shared().setConsent(true);early.startLevel(0);
for(let i=0;i<4;i++){early.launch(200,-120);early.resetRound()}
assert.equal(early.sessionFlips(),4);assert.equal(early.surveyKind(0),'zero');assert.equal(early.surveyKind(4),'early');assert.equal(early.surveyKind(5),'early');assert.equal(early.surveyKind(100),'early');
early.shared().feedback('early',1);const e=JSON.parse(early.requests[0].opts.body);assert.equal(e.engagement[0],1);assert.equal(e.engagement[1],1);assert.equal(e.engagement[2],0);assert.equal(e.engagement[11],1);
early.launch(200,-120);early.resetRound();early.shared().flush();assert.equal(JSON.parse(early.requests[1].opts.body).engagement[2],1);
const withdraw=game();withdraw.shared().setConsent(true);withdraw.shared().setConsent(false);withdraw.shared().flush();assert.equal(withdraw.requests.length,0);
console.log('Passed opening funnel, first/fifth flip, quiz branches, skip, withdrawal, no consent and one feedback per page');

const finish=game();finish.nodes.consentYes.onclick();finish.startLevel(0);
for(let i=0;i<6;i++){finish.launch(200,-120);finish.resetRound()}
finish.openFeedback();assert.match(finish.nodes.sessionPanel.innerHTML,/Why didn’t you continue/);assert.match(finish.nodes.sessionPanel.innerHTML,/All was good/);
finish.nodes.feedbackContinue.onclick();
finish.startLevel(99);finish.launch(500,-450);finish.win();finish.showComplete();
assert.match(finish.nodes.sessionPanel.innerHTML,/How was your experience/);
assert.ok(finish.nodes.sessionPanel.innerHTML.indexOf('All was good')<finish.nodes.sessionPanel.innerHTML.indexOf('Skip'));
finish.nodes.feedback6.onclick();assert.match(finish.nodes.sessionPanel.innerHTML,/Thank you for this chance/);
assert.equal(JSON.parse(finish.requests[0].opts.body).engagement[17],1);
assert.equal(JSON.parse(finish.requests[0].opts.body).engagement[16],0);
finish.nodes.thanksBack.onclick();finish.showComplete();assert.match(finish.nodes.sessionPanel.innerHTML,/Thank you for this chance/);assert.equal(finish.requests.length,1);
const skip=game();skip.shared().setConsent(true);skip.shared().feedback('early',7);assert.equal(JSON.parse(skip.requests[0].opts.body).engagement[16],1);
const local=game();local.nodes.consentNo.onclick();local.startLevel(99);local.launch(500,-450);local.win();local.showComplete();local.nodes.feedback6.onclick();assert.match(local.nodes.sessionPanel.innerHTML,/Thank you for this chance/);assert.equal(local.requests.length,0);
console.log('Passed 5+ flip feedback, completion flow, all was good, skip compatibility and opt-out.');
