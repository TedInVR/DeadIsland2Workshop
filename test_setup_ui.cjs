// Public fake service only: no real keys, credentials, saves or network jobs.
const {JSDOM}=require('jsdom');
const fs=require('fs'),assert=require('assert');
async function launch(accepted=false,saved=false){
 const calls=[],sites=[];let keySaved=saved,testError=false;
 const dom=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'http://127.0.0.1/',runScripts:'dangerously',beforeParse(w){
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false};
  w.confirm=()=>true;w.open=url=>sites.push(url);
  w.fetch=async(endpoint,options={})=>{calls.push(endpoint);let value;
   if(endpoint==='legal-status')value={accepted,version:1,sha256:'test',text:'Test agreement'};
   else if(endpoint==='legal-accept')value={accepted:true};
   else if(endpoint==='saves')value={entries:[],drives:[],profiles:{},errors:[]};
   else if(endpoint==='service-status')value={status:'idle',has_key:keySaved,key_saved:keySaved};
   else if(endpoint==='service-key'){assert(JSON.parse(options.body).key);keySaved=true;value={status:'idle',has_key:true,key_saved:true};}
   else if(endpoint==='service-test')value={status:testError?'error':'done',operation:'test',has_key:keySaved,key_saved:keySaved,message:testError?'Access denied':'Connected'};
   else throw Error('Unexpected endpoint: '+endpoint);
   return {ok:true,json:async()=>value};
  };
 }});
 await dom.window.legalBoot;
 return {dom,w:dom.window,d:dom.window.document,calls,sites,deny:()=>{testError=true}};
}
(async()=>{
 const fresh=await launch();
 try{
  const {w,d,calls,sites}=fresh;
  assert(d.querySelector('#agreement-dialog').open);assert(!d.querySelector('#guide-dialog').open);
  d.querySelector('#agreement-check').checked=true;await w.acceptAgreement();
  assert(d.querySelector('#guide-dialog').open,'First acceptance offers the guide automatically');
  w.chooseGuideRoute('garlic');await new Promise(r=>setImmediate(r));
  assert(d.querySelector('#setup-dialog').open);assert(!d.querySelector('#guide-dialog').open);
  assert(!d.querySelector('#setup-account').hidden);assert(d.querySelector('#setup-finish').disabled);
  await w.openSetupSite('home');w.setupPage(1);await w.openSetupSite('contribute');
  assert.deepEqual(sites,['https://garlicsaves.com/','https://garlicsaves.com/contribute']);
  assert(d.querySelector('#setup-get-key').textContent.includes('general save-job API access'));
  w.setupPage(2);d.querySelector('#setup-key').value='synthetic_test_value';w.setupKeyChanged();
  assert(d.querySelector('#setup-finish').disabled);
  await w.setupTestKey();
  assert.equal(d.querySelector('#setup-key').value,'');assert(!d.querySelector('#setup-finish').disabled);
  assert(d.querySelector('#setup-status').textContent.includes('Permission to submit jobs is checked when you decrypt'));
  assert(!calls.some(x=>/decrypt|encrypt|resign/.test(x)),'Setup must never submit a save job');
  w.finishSetup();assert(!d.querySelector('#setup-dialog').open);assert(d.querySelector('#usb-browser').open);
  assert(d.querySelector('#guidebar-text').textContent.includes('Choose your USB save'));
  d.querySelector('#usb-browser').close();await w.openSetup();
  assert(!d.querySelector('#setup-save-key').hidden,'Saved keys skip account creation');
  assert(d.querySelector('#setup-key').placeholder.includes('worker key'));
  fresh.deny();await w.setupTestKey();assert(d.querySelector('#setup-status').textContent.includes('Access denied'));assert(d.querySelector('#setup-finish').disabled);
  assert(d.querySelector('#setup-status').textContent.includes('administrators'));
  w.closeSetup();await w.openSetup();w.setupUseWizard();
  assert(!d.querySelector('#setup-dialog').open);assert(d.querySelector('#guide-dialog').textContent.includes('Open Decrypted Save'));
 }finally{fresh.dom.window.close()}
 const returning=await launch(true,true);
 try{assert(!returning.d.querySelector('#guide-dialog').open,'Existing users must not be interrupted on startup');await returning.w.openSetup();assert(!returning.d.querySelector('#setup-save-key').hidden);returning.w.closeSetup();}
 finally{returning.dom.window.close()}
 console.log('First-use account/key setup and returning-user checks passed');
})().catch(e=>{console.error(e);process.exitCode=1});
