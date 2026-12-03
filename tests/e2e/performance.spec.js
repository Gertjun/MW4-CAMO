import { test, expect } from '@playwright/test';

test('WP7.11: vergelijk dezelfde catalogus, lege en volle synthetische voortgang', async ({ page }, testInfo) => {
  test.setTimeout(120000);
  await page.route(/^https?:\/\/(?!127\.0\.0\.1:4173\/)/, route=>route.abort());
  const paths = { baseline:'/.perf-baseline/', candidate:'/' };
  const measure = async (variant, populated) => {
    const base=paths[variant];
    const url=base+'perf-fixture.html';
    const html='<!doctype html><html lang="nl"><meta charset="utf-8"><link rel="stylesheet" href="'+base+'css/base.css"><link rel="stylesheet" href="'+base+'css/app.css"><body><main id="app-root" class="app-root"></main></body></html>';
    await page.route('**'+url, route=>route.fulfill({contentType:'text/html',body:html}));
    const requestPaths=[];
    const count = req => {
      const url = new URL(req.url());
      if (url.origin === 'http://127.0.0.1:4173') {
        // Normaliseer alleen de vaste baseline-prefix, behoud resourcepad en type.
        requestPaths.push({path:url.pathname.replace(/^\/.perf-baseline\//,'/'),type:req.resourceType()});
      }
    };
    page.on('request',count);
    try {
      await page.goto(url,{waitUntil:'load'});
      await page.evaluate(()=>document.fonts.ready);
      const result=await page.evaluate(async ({base,populated})=>{
        const start=performance.now();
        const {app}=await import(base+'js/app.js');
        const {WEAPONS,camosOf,PRESTIGE_CAMOS,MASTERY_CAMOS}=await import(base+'js/catalog.js');
        const importMs=performance.now()-start;
        const data=app.initialData();
        if(populated) {
          for(const [i,w] of WEAPONS.entries()) for(const [j,c] of [...camosOf(w),...PRESTIGE_CAMOS].entries()){
            data.progress.push({id:w.id+':'+c.id,weaponId:w.id,camoId:c.id,done:(i+j)%3!==0,doneAt:'2026-01-01',createdAt:1,updatedAt:2});
          }
          for(const c of MASTERY_CAMOS) data.progress.push({id:'mastery:'+c.id,weaponId:'mastery',camoId:c.id,done:false,doneAt:null,createdAt:1,updatedAt:2});
          data.pins=WEAPONS.slice(0,5).map(w=>({id:w.id,pinned:true,createdAt:1,updatedAt:2}));
          data.loadouts=Array.from({length:100},(_,i)=>({id:'synthetic-'+i,name:'Testloadout '+i,primary:{weaponId:WEAPONS[i%WEAPONS.length].id,attachments:[]},secondary:{weaponId:null,attachments:[]},notes:'Synthetisch',createdAt:1,updatedAt:2}));
        }
        const root=document.querySelector('#app-root');
        const ctx={data,screen:'overview',go:()=>{},update:()=>{throw Error('Unexpected write in benchmark');}};
        const timed=fn=>{const t=performance.now();fn();void root.offsetHeight;return performance.now()-t;};
        const overviewMs=timed(()=>app.render(root,ctx));
        const total=root.querySelector('[aria-label="Totale voortgang"][role="progressbar"]').getAttribute('aria-valuenow');
        ctx.screen='camos';
        const gridMs=timed(()=>app.render(root,ctx));
        const gridNodes=root.querySelectorAll('*').length;
        const cards=root.querySelectorAll('article.weapon').length;
        const warmMs=timed(()=>app.render(root,ctx));
        const detailMs=timed(()=>root.querySelector('#card-han-86 .weapon-head').click());
        const detailChecks=root.querySelectorAll('#card-han-86 .weapon-body input[type="checkbox"]').length;
        const filterMs=timed(()=>[...root.querySelectorAll('.chip')].find(x=>x.textContent==='Assault').click());
        const filtered=root.querySelectorAll('article.weapon').length;
        const listMs=timed(()=>{const sel=root.querySelector('#layout');sel.value='list';sel.dispatchEvent(new Event('change'));});
        const listRows=root.querySelectorAll('tbody tr:has(th[scope="row"])').length;
        ctx.screen='loadouts';
        const loadoutMs=timed(()=>app.render(root,ctx));
        const loadouts=root.querySelectorAll('article.loadout').length;
        return {importMs,overviewMs,gridMs,warmMs,detailMs,filterMs,listMs,loadoutMs,gridNodes,cards,detailChecks,filtered,listRows,loadouts,total,records:data.progress.length};
      },{base,populated});
      await page.evaluate(async()=>{ await Promise.all([...document.images].filter(i=>i.loading!=='lazy').map(i=>i.decode().catch(()=>{}))); });
      return {...result,requests:requestPaths.length,requestPaths};
    } finally {page.off('request',count);await page.unroute('**'+url);}
  };
  const all=[];
  for(const populated of [false,true]){
    const results={baseline:[],candidate:[]};
    for(let i=0;i<5;i++){
      for(const variant of i%2===0?['baseline','candidate']:['candidate','baseline']){
        const r=await measure(variant,populated);
        expect(r.cards).toBe(35);expect(r.detailChecks).toBe(18);
        expect(r.filtered).toBe(r.listRows);expect(r.loadouts).toBe(populated?100:0);
        expect(r.records).toBe(populated?639:0);
        results[variant].push(r);
      }
    }
    const a=results.baseline[0], b=results.candidate[0];
    for(const sample of [...results.baseline,...results.candidate]){
      for(const k of ['total','cards','detailChecks','filtered','listRows','loadouts','records'])expect(sample[k],k).toBe(a[k]);
    }
    const pathCounts = rows => Object.fromEntries([...new Set(rows.flatMap(r=>r.requestPaths.map(p=>p.type+' '+p.path)))].sort().map(key=>{
      const counts=rows.map(r=>r.requestPaths.filter(p=>p.type+' '+p.path===key).length).sort((a,b)=>a-b);
      return [key,{min:counts[0],median:counts[2],max:counts[4]}];
    }));
    const baselinePaths=pathCounts(results.baseline),candidatePaths=pathCounts(results.candidate);
    const requestDiff=[...new Set([...Object.keys(baselinePaths),...Object.keys(candidatePaths)])].filter(k=>(baselinePaths[k]?.median||0)!==(candidatePaths[k]?.median||0)).map(k=>({resource:k,baseline:baselinePaths[k]?.median||0,candidate:candidatePaths[k]?.median||0}));
    const summary={};
    for(const variant of ['baseline','candidate']){
      summary[variant]={};
      for(const k of Object.keys(a).filter(k=>typeof a[k]==='number')){
        const vals=results[variant].map(r=>r[k]).sort((a,b)=>a-b);
        summary[variant][k]={min:vals[0],median:vals[2],max:vals[4]};
      }
    }
    const reviewRequired=Object.keys(summary.baseline).filter(k=>(k.endsWith('Ms') && summary.candidate[k].median>summary.baseline[k].median*1.1)||(k==='requests'&&summary.candidate[k].median>summary.baseline[k].median));
    all.push({populated,summary,reviewRequired,requestDiff,raw:results});
  }
  console.log('WP7.11 PERF '+JSON.stringify({browser:testInfo.project.name,results:all.map(({raw,...r})=>r)}));
  await testInfo.attach('performance-evidence',{body:JSON.stringify(all,null,2),contentType:'application/json'});
});
