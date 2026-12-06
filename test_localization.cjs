// Synthetic fixtures only. Language changes must not change save payloads or identifiers.
const {JSDOM}=require('jsdom'),fs=require('fs'),assert=require('assert'),cp=require('child_process');
const tick=()=>new Promise(r=>setImmediate(r));
(async()=>{
 const calls=[],confirms=[];
 const dom=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'http://127.0.0.1/',runScripts:'dangerously',beforeParse(w){
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false};
  w.confirm=s=>{confirms.push(s);return true};
  w.fetch=async(endpoint,opts={})=>{calls.push({endpoint,opts});return{ok:true,json:async()=>endpoint==='legal-status'?{accepted:true}:endpoint==='presets'?{presets:[],bindings:{}}:endpoint==='service-status'?{status:'idle',has_key:false}:{entries:[],profiles:{},drives:[],errors:[]}}};
 }});
 const w=dom.window,d=w.document;
 try{
  await w.legalBoot;
  const info=JSON.parse(cp.execFileSync(process.env.PYTHON||'python',['test_unclaimed_creation.py','--info'],{encoding:'utf8'}));
  w.acceptSave(info,'synthetic.sav');await tick();
  const originalData=w.eval('JSON.stringify(data)'),payload=w.eval('JSON.stringify(editPayload())');
  const rarities=[...d.querySelector('#rarity').options].map(o=>o.value);
  const groupValues=[...d.querySelector('#group').options].map(o=>o.value);
  d.querySelector('#setup-key').value='PRIVATE_SYNTHETIC_KEY';
  d.querySelector('#profile-name').value='Legendary Custom Name';
  await w.eval("I18N.choose('fr')");await tick();
  assert.equal(d.documentElement.lang,'fr');assert(d.querySelector('[onclick="openGuide()"]').textContent.includes('Me guider'));
  assert.equal(d.querySelector('#setup-key').value,'PRIVATE_SYNTHETIC_KEY');assert.equal(d.querySelector('#profile-name').value,'Legendary Custom Name');
  assert.deepEqual([...d.querySelector('#rarity').options].map(o=>o.value),rarities);assert(d.querySelector('#rarity').textContent.includes('Légendaire'));
  assert.deepEqual([...d.querySelector('#group').options].map(o=>o.value),groupValues);
  assert.equal(w.eval('JSON.stringify(data)'),originalData);assert.equal(w.eval('JSON.stringify(editPayload())'),payload);
  const frenchCatalog=JSON.parse(fs.readFileSync('fr.json','utf8')),gameCatalog=JSON.parse(fs.readFileSync('catalog.json','utf8'));
  for(const item of [...gameCatalog.weapons,...gameCatalog.upgrades])assert(Object.hasOwn(frenchCatalog,item.name),'Missing name: '+item.name);
  const first=info.weapons[0];w.select(first.key);await tick();assert.equal(d.querySelector('#name').textContent,frenchCatalog[first.name]);
  d.querySelector('#search').value=frenchCatalog[first.name].toLowerCase();w.renderList();await tick();assert(d.querySelector('.weapon-copy strong').textContent.startsWith(frenchCatalog[first.name]));assert.equal(d.querySelector('.weapon-copy strong').title,first.name);
  d.querySelector('#search').value=first.name.toLowerCase();w.renderList();assert(d.querySelector('.weapon-copy strong'));
  d.querySelector('#search').value='';w.renderList();w.openCreate();await tick();
  d.querySelector('#newsearch').value='hache';w.renderWeaponChoices();await tick();assert(d.querySelector('#newtype').options.length>0);assert(d.querySelector('#newtype').textContent.includes('Hache'));const selectedPath=d.querySelector('#newtype').value;assert(gameCatalog.weapons.some(x=>x.path===selectedPath));
  d.querySelector('#newsearch').value='axe';w.renderWeaponChoices();assert(d.querySelector('#newtype').options.length>0);
  d.querySelector('#newweapon').close();assert.equal(w.eval('JSON.stringify(data)'),originalData);assert.equal(w.eval('JSON.stringify(editPayload())'),payload);
  w.openGuide();await tick();assert(d.querySelector('#guide-text').textContent.includes('Comment voulez-vous'));
  w.confirm('Opening another save will discard your staged edits. Continue?');assert(confirms.at(-1).includes('abandonnera'));
  const node=d.createElement('p');d.body.append(node);node.textContent='GarlicSaves is processing your save. Waited 5m 18s. Last server response: 20:09:50. Keep Workshop open. Job: TEST-ID';await tick();assert(node.textContent.includes('traite votre sauvegarde'));assert(node.textContent.includes('TEST-ID'));assert(node.textContent.includes('Dernière réponse'));
  await w.eval("I18N.choose('en')");await tick();assert(node.textContent.startsWith('GarlicSaves is processing'));assert.equal(d.querySelector('#rarity').options[4].textContent,'Legendary');assert.equal(d.querySelector('[onclick="openGuide()"]').textContent,'Guide Me');
  assert.equal(w.localStorage.getItem('workshop-language'),'en');
  assert(calls.filter(c=>c.endpoint==='language').length===2);assert(!calls.some(c=>/service-(encrypt|decrypt|resign)/.test(c.endpoint)));
  const embedded=JSON.parse(d.querySelector('#fr-catalog').textContent);assert.deepEqual(embedded,JSON.parse(fs.readFileSync('fr.json','utf8')));
  assert.equal(embedded[fs.readFileSync('USAGE_TERMS.md','utf8').replace(/\r\n/g,'\n')],fs.readFileSync('USAGE_TERMS-fr.md','utf8').replace(/\r\n/g,'\n'));
  console.log('French switching, dynamic messages, confirmations, preferences, catalog parity and payload preservation passed');
 }finally{dom.window.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
