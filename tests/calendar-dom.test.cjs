const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');
const root = path.join(__dirname, '..');
const get = path=>fs.readFileSync(require('node:path').join(root,path),'utf8');
const page=get('template/calendar.html');
const source=get('template/calendar.js');
const tripData=get('trips/fukuoka-2026/trip-data.js');
const flush=()=>new Promise(resolve=>setImmediate(resolve));
function boot(url='https://zhanbin8223-crypto.github.io/fukuoka-guidebook/template/calendar.html?trip=fukuoka-2026&stop=d4-s3'){
 const dom=new JSDOM(page,{url,runScripts:'outside-only',pretendToBeVisual:true});
 dom.window.eval(tripData);
 dom.window.eval(source);
 const script=dom.window.document.querySelector('script[src$="/trips/fukuoka-2026/trip-data.js"]');
 assert.ok(script, 'dynamic trip data script was not created');
 script.dispatchEvent(new dom.window.Event('load'));
 return dom;
}
test('calendar form loads a selected trip stop and does not silently modify anything',()=>{
 const dom=boot();
 try{
  const d=dom.window.document;
  assert.equal(d.querySelector('#trip-stop').value,'d4-s3');
  assert.equal(d.querySelector('#event-date').value,'2026-12-11');
  assert.match(d.querySelector('#event-title').value,/唐戶市場/);
  assert.equal(d.querySelector('#calendar-write').disabled,true);
  assert.match(d.querySelector('#auth-status').textContent,/尚未連接/);
  d.querySelector('#trip-stop').value='d1-s1';
  d.querySelector('#trip-stop').dispatchEvent(new dom.window.Event('change',{bubbles:true}));
  assert.equal(d.querySelector('#event-start').value, '', 'Taiwan flight time should not be mistaken for Japan time');
  assert.equal(d.querySelector('#event-date').value,'2026-12-08');
 }finally{dom.window.close();}
});
test('web fallback opens a prefilled event only after explicit click, without saving',()=>{
 const dom=boot();
 try{
  const d=dom.window.document;
  d.querySelector('#event-start').value='13:20';
  d.querySelector('#event-end').value='14:20';
  let opened='';
  dom.window.open=(u)=>{opened=u;};
  d.querySelector('#calendar-prefill').click();
  assert.match(opened,/calendar\.google\.com/);
  const url=new URL(opened);
  assert.equal(url.searchParams.get('ctz'),'Asia/Tokyo');
  assert.match(url.searchParams.get('text'),/唐戶市場/);
  assert.match(url.searchParams.get('dates'),/^20261211T132000\/20261211T142000$/);
  assert.equal(dom.window.localStorage.getItem('travel-journal:calendar-links:fukuoka-2026'),null);
 }finally{dom.window.close();}
});
test('Google OAuth integration lists events, then creates and updates only on confirmed actions',async()=>{
 const dom=boot();
 try{
  const w=dom.window,d=w.document;
  const calls=[];
  const existing={
   id:'linked-event-9', etag:'etag-9', summary:'既有預約（測試）',
   start:{dateTime:'2026-12-11T13:20:00+09:00'},
   end:{dateTime:'2026-12-11T14:20:00+09:00'}, location:'博多',
   description:'舊版備註', status:'confirmed', eventType:'default',
   htmlLink:'https://calendar.google.com/calendar/event?eid=test'
  };
  w.confirm=()=>true;
  w.fetch=async(url,opts={})=>{
   const method=opts.method||'GET';
   calls.push({url:String(url),method,body:opts.body&&JSON.parse(opts.body)});
   if(method==='GET'&&String(url).includes('?timeMin='))return {ok:true,json:async()=>({items:[existing]})};
   if(method==='GET'&&String(url).endsWith('/linked-event-9'))return {ok:true,json:async()=>existing};
   if(method==='POST')return {ok:true,json:async()=>({
    ...opts.body&&JSON.parse(opts.body),id:'created-event-1',etag:'new-etag'
   })};
   if(method==='PATCH')return {ok:true,json:async()=>({
    ...JSON.parse(opts.body),id:'linked-event-9',etag:'next-etag'
   })};
   return {ok:false,status:404,statusText:'not found',json:async()=>({error:{message:'Not found'}})};
  };
  w.google={accounts:{oauth2:{
    initTokenClient:({callback})=>({requestAccessToken:()=>callback({access_token:'fake-token'})}),
    revoke:()=>{}
  }}};
  d.querySelector('#google-client-id').value='123.apps.googleusercontent.com';
  d.querySelector('#calendar-connect').click();
  await flush(); await flush();
  assert.equal(d.querySelector('#calendar-write').disabled,false);
  assert.ok(d.querySelector('#existing-event option[value="linked-event-9"]'));
  assert.equal(calls.filter(c=>c.method!=='GET').length,0);
  d.querySelector('#event-title').value='唐戶市場 新行程';
  d.querySelector('#event-start').value='13:20';
  d.querySelector('#event-end').value='14:20';
  d.querySelector('#calendar-form').dispatchEvent(new w.Event('submit',{cancelable:true}));
  await flush();await flush();
  const post=calls.find(c=>c.method==='POST');
  assert.ok(post,'a new event is created only when submitting');
  assert.equal(post.body.summary,'唐戶市場 新行程');
  assert.equal(post.body.start.timeZone,'Asia/Tokyo');
  assert.equal(post.body.extendedProperties.private.stopId,'d4-s3');
  const linkState=JSON.parse(w.localStorage.getItem('travel-journal:calendar-links:fukuoka-2026'));
  assert.equal(linkState['d4-s3'],'created-event-1');
  // Explicitly select an existing event, then edit THAT event, not the newly created one.
  d.querySelector('#existing-event').value='linked-event-9';
  d.querySelector('#load-existing').click();
  await flush();await flush();
  assert.match(d.querySelector('#calendar-write').textContent,/修改/);
  assert.equal(d.querySelector('#event-title').value,'既有預約（測試）');
  d.querySelector('#event-title').value='更新既有預約（測試）';
  d.querySelector('#calendar-form').dispatchEvent(new w.Event('submit',{cancelable:true}));
  await flush();await flush();
  const patch=calls.find(c=>c.method==='PATCH');
  assert.ok(patch,'existing event should be updated, not recreated');
  assert.ok(patch.url.includes('/linked-event-9?'));
  assert.equal(patch.body.summary,'更新既有預約（測試）');
 }finally{dom.window.close();}
});
test('all-day events are not silently converted to timed events',async()=>{
 const dom=boot();
 try{
  const w=dom.window,d=w.document;
  w.fetch=async(url)=>({
   ok:true,json:async()=>String(url).includes('?timeMin=')
    ?{items:[{id:'hotel-1',summary:'飯店預訂',start:{date:'2026-12-11'},end:{date:'2026-12-12'}}]}
    :{id:'hotel-1',summary:'飯店預訂',start:{date:'2026-12-11'},end:{date:'2026-12-12'}}
  });
  w.google={accounts:{oauth2:{initTokenClient:({callback})=>({requestAccessToken:()=>callback({access_token:'fake'})}),revoke:()=>{}}}};
  d.querySelector('#google-client-id').value='123.apps.googleusercontent.com';
  d.querySelector('#calendar-connect').click();await flush();await flush();
  d.querySelector('#existing-event').value='hotel-1';
  d.querySelector('#load-existing').click();await flush();await flush();
  assert.match(d.querySelector('#operation-status').textContent,/全天/);
  assert.match(d.querySelector('#calendar-write').textContent,/新增/);
 }finally{dom.window.close();}
});
