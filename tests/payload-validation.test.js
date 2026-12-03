import test from 'node:test';
import assert from 'node:assert/strict';
import {validatePayload,getMutationTimestamp} from '../js/payload-validation.js';
import {createVault,PayloadValidationError} from '../js/core/vault-factory.js';
import {createSync} from '../js/core/sync-factory.js';
import {encryptJSON} from '../js/core/crypto.js';
import {app} from '../js/app.js';
function storage(){
 const m=new Map();
 return {get length(){return m.size},key:i=>[...m.keys()][i]??null,getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),snapshot:()=>JSON.stringify([...m])};
}
const pw='synthetic camo password';
const old=()=>({schema:1,progress:[{id:'m4:gold',done:true,updatedAt:10}]});
const wrong=()=>({schema:9,games:[]});
const make=(s,p,validator)=>createVault({storagePrefix:p,kdfIterations:100000,storage:s,validatePayload:validator});

test('WP7.2: schema1–4, oude voortgangs-ID, loadouts, pins en tombstones',()=>{
 assert.equal(validatePayload(app.initialData()),true);
 for(let schema=1;schema<=4;schema++){
   const d={...old(),schema};d.loadouts=[{id:'removed',deleted:true,updatedAt:12},{id:'legacy',name:'Legacy',updatedAt:11}];
   assert.equal(validatePayload(d),true);assert.equal(validatePayload(app.migrate(structuredClone(d))),true);
 }
 const d=app.migrate(old());d.progress.push({id:'unknown:old',done:true,doneAt:'unknown',updatedAt:20});
 assert.equal(validatePayload(d),true,'historische onbekende camo/datum niet verwijderen');
});
test('WP7.2: vreemde app, dubbele records, ongeldige voortgang of loadoutvorm geweigerd',()=>{
 for(const data of [null,[],{},wrong(),{...old(),schema:'1'},{...old(),progress:[...old().progress,...old().progress]},{...old(),progress:[{id:'x',done:'true',updatedAt:1}]},{...old(),pins:{}},{...old(),loadouts:[{id:'lo',name:'Test',updatedAt:1,primary:{attachments:'bad'}}]}]){
  assert.equal(validatePayload(data),false);
 }
});
test('WP7.2: mutatietijd omvat alle collecties en overzichtsvolgorde, niet doneAt of synctijd',()=>{
 assert.equal(getMutationTimestamp({progress:[{updatedAt:1,doneAt:'2026-01-01'}],__pwaSync:{updatedAt:99}}),null);
 assert.equal(getMutationTimestamp({progress:[{updatedAt:2}],pins:[{updatedAt:3}],loadouts:[{updatedAt:4,deleted:true}],overviewOrder:{updatedAt:5}}),5);
});
test('WP7.2 EA06: historische kluis opent, migreert en weigert vreemde restore zonder mutatie',async()=>{
 const s=storage(),legacy=make(s,'camo-legacy');await legacy.create(pw,old());await legacy.flush();const original=s.getItem(legacy.KEYS.vault);await legacy.dispose();
 const v=make(s,'camo-legacy',validatePayload),bad=make(storage(),'camo-wrong');
 try{
  await assert.rejects(v.unlockWithPassword('wrong password'));assert.equal(s.getItem(v.KEYS.vault),original);
  await v.unlockWithPassword(pw);assert.deepEqual(v.getData(),old());
  await v.setData(app.migrate(v.getData()));await v.flush();
  assert.equal(v.getData().schema,4);assert.deepEqual(v.getData().progress,old().progress);
  const before=s.snapshot(),rev=v.getRevision();
  await assert.rejects(v.setData(wrong()),PayloadValidationError);
  await bad.create(pw,wrong());await bad.flush();
  await assert.rejects(v.restoreBackup(bad.getEnvelope(),pw),PayloadValidationError);
  assert.equal(s.snapshot(),before);assert.equal(v.getRevision(),rev);
  v.lock();await v.unlockWithPassword(pw);assert.deepEqual(v.getData().progress,old().progress);
 }finally{await bad.dispose();await v.dispose()}
});
test('WP7.2 EA06: ongeldige bestaande kluis locked, recovery bewaart bytes',async()=>{
 const s=storage(),legacy=make(s,'camo-recovery');await legacy.create(pw,wrong());await legacy.flush();const envelope=legacy.getEnvelope();await legacy.dispose();
 const v=make(s,'camo-recovery',validatePayload);
 try{
  const before=s.snapshot(),rev=v.getRevision();await assert.rejects(v.unlockWithPassword(pw),PayloadValidationError);
  await assert.rejects(v.exportInvalidLocalEnvelope('wrong'));
  assert.deepEqual(await v.exportInvalidLocalEnvelope(pw),envelope);
  assert.equal(s.snapshot(),before);assert.equal(v.getRevision(),rev);assert.equal(v.isUnlocked(),false);
 }finally{await v.dispose()}
});
test('WP7.2 EA06: gemockte sync weigert verkeerde app vóór PUT, daarna geldig samenvoegen',async()=>{
 const s=storage(),v=make(s,'camo-sync',validatePayload),originalFetch=globalThis.fetch;
 try{
  await v.create(pw,app.migrate(old()));await v.flush();
  const env=v.getEnvelope();let remote={...env,payload:await encryptJSON(wrong(),v.getDataKey())};let puts=0;
  globalThis.fetch=async (_url,opts)=>{
   if(opts.method==='PUT'){puts++;return Response.json({content:{sha:'new-sha'}})}
   return Response.json({sha:'remote-sha',encoding:'base64',content:Buffer.from(JSON.stringify(remote)).toString('base64')});
  };
  const sync=createSync({vault:v,appName:'Synthetic camo'});
  const opts={settings:{owner:'fixture',repo:'fixture',branch:'main',path:'camo.json',token:'synthetic'},merge:app.merge,migrate:app.migrate,schemaVersion:4};
  const before=s.snapshot(),rev=v.getRevision();
  await assert.rejects(sync.syncNow(opts),PayloadValidationError);assert.equal(puts,0);assert.equal(s.snapshot(),before);assert.equal(v.getRevision(),rev);
  remote=env;assert.equal(await sync.syncNow(opts),'merged');assert.equal(puts,1);assert.deepEqual(v.getData().progress,old().progress);
 }finally{globalThis.fetch=originalFetch;await v.dispose()}
});
