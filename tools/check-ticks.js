/* Tick check: run with a local server on :8766 (python3 -m http.server 8766), then: node tools/check-ticks.js
   Ticks lessons on each page type and compares the live page with a reloaded one. Any DIFF means the page needs a refresh to show progress. */
// Full-completion test: tick EVERY visible lesson on the page, compare live vs reloaded; then back-button test.
const {chromium}=require("playwright");(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});
const pages=['language.html?l=bash&v=1','language.html?l=bash&v=3','language.html?l=cmd&v=1','language.html?l=cmd&v=2','tool.html?t=packettracer','tool.html?t=jira','level.html?l=im4','level.html?l=l3','level.html?l=adv-im4','level.html?l=im12','level.html?l=im2','comptia.html?d=6#network','course.html?c=itil'];
const snap=()=>p.evaluate(()=>{const m=document.querySelector('main')||document.body;return (m.innerText+'|'+[...m.querySelectorAll('.is-done,.done,.on,.is-done-head')].length+'|'+[...m.querySelectorAll('[style*="width"]')].map(e=>e.style.width).join(','))});
for(const u of pages){await p.goto('http://localhost:8766/'+u);await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(700);
 const n=await p.locator('a.lc .lc-check:visible').count();
 for(let i=0;i<n;i++){const c=p.locator('a.lc:not(.done) .lc-check:visible').first(); if(!await c.count())break; await c.click();await p.waitForTimeout(120);}
 const live=await snap(); await p.reload(); await p.waitForTimeout(800); const after=await snap();
 if(live===after) console.log('OK full',n,u); else { const a=live.split('\n'),c=after.split('\n'); const d=[];for(let i=0;i<Math.max(a.length,c.length);i++) if(a[i]!==c[i]) d.push(JSON.stringify(a[i])+' -> '+JSON.stringify(c[i])); console.log('DIFF full',u,d.slice(0,4).join(' || ').slice(0,500)); }
}
// back button: page -> lesson -> mark done -> back
for(const [u,k] of [['language.html?l=bash','lang.bash.1.2'],['tool.html?t=packettracer','packettracer.0.2'],['level.html?l=im4','im4.30'],['comptia.html?d=1#network','np.1.2']]){
 await p.goto('http://localhost:8766/'+u);await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(600);
 await p.goto('http://localhost:8766/lesson.html?n='+k);await p.waitForTimeout(500);await p.click('text=Mark as done');await p.waitForTimeout(300);
 await p.goBack();await p.waitForTimeout(1200);const live=await snap();await p.reload();await p.waitForTimeout(800);const after=await snap();
 console.log(live===after?'OK back':'DIFF back',u);
}
await b.close()})()
