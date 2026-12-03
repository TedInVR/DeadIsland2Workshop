// Exercise the actual Create/Duplicate dialogs using public synthetic save data.
const {JSDOM}=require('jsdom');
const fs=require('fs'),cp=require('child_process'),assert=require('assert');
(async()=>{
 const info=JSON.parse(cp.execFileSync(process.env.PYTHON||'python',['test_unclaimed_creation.py','--info'],{encoding:'utf8'}));
 const dom=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'http://127.0.0.1/',runScripts:'dangerously',beforeParse(w){
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
  w.HTMLDialogElement.prototype.close=function(){this.open=false};
  w.fetch=async endpoint=>({ok:true,json:async()=>endpoint==='legal-status'?{accepted:true}:endpoint==='presets'?{presets:[],bindings:{}}:{entries:[],drives:[],profiles:{},errors:[]}});
 }});
 try{
  const w=dom.window,d=w.document;
  await w.legalBoot;w.acceptSave(info,'synthetic.sav');await w.refreshPresets();
  for(const ng of [false,true]){
   const name='Shared Unclaimed Property — '+(ng?'New Game Plus':'Regular');
   d.querySelector('#group').value=name;w.changeWeaponGroup();w.openCreate();
   const options=[...d.querySelectorAll('#newdest option')];
   assert(options.some(o=>o.textContent.includes(name)));
   assert(options.filter(o=>o.textContent.includes('Unclaimed Property')).every(o=>o.textContent.includes('limit unverified')));
   assert.equal(d.querySelector('#newdest').selectedOptions[0].textContent.split(' (')[0],name);
   assert(!d.querySelector('#queueweapon').disabled);
   const destination=Number(d.querySelector('#newdest').value),count=w.eval('additions.length');
   w.queueWeapon();assert.equal(w.eval('additions.length'),count+1);
   assert.equal(w.eval('additions.at(-1).destination'),destination);
   const source=info.weapons.find(x=>x.group===name);w.select(source.key);w.openDuplicate();
   assert.equal(Number(d.querySelector('#newdest').value),destination);
   w.queueWeapon();assert.equal(w.eval('additions.at(-1).clone_source'),source.key);
   assert.equal(w.eval('additions.at(-1).destination'),destination);
  }
  assert.equal(w.eval('additions.length'),4);w.review();
  assert(d.querySelector('#review').textContent.includes('Shared Unclaimed Property — Regular'));
  assert(d.querySelector('#review').textContent.includes('Shared Unclaimed Property — New Game Plus'));
  // No invented 64-slot cap; staged additions/deletions still update counts.
  w.eval('data.destinations.filter(d=>d.capacity===null).forEach(d=>d.count=100)');
  w.openCreate();d.querySelector('#newdest').value=info.destinations.find(x=>x.capacity===null).key;w.updateCreateSpace();
  assert(!d.querySelector('#queueweapon').disabled);assert(d.querySelector('#newspace').textContent.includes('102 weapons'));
  w.eval('additions=Array.from({length:256},()=>({...additions[0]}))');w.updateCreateSpace();
  assert(d.querySelector('#queueweapon').disabled);assert(d.querySelector('#newspace').textContent.includes('256-new-weapon limit'));
  assert.equal(w.eval('freeSlots(data.destinations.find(d=>d.capacity===64))'),0);
  console.log('Unclaimed Property create/duplicate UI checks passed');
 }finally{dom.window.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
