const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const os = require('node:os');
const cp = require('node:child_process');
const {createHash} = require('node:crypto');
const root=path.resolve(__dirname,'..');
const get=p=>fs.readFileSync(path.join(root,p),'utf8');
const parseTrip=p=>{const context={window:{}};vm.runInNewContext(get(p),context);return context.window.TRIP_DATA;};

test('Fukuoka is a fully independent snapshot of the root guidebook',()=>{
  const live=get('index.html');
  const entry='\n  <a class="print-action" href="./template/calendar.html?trip=fukuoka-2026">Google 行事曆・新增／修改 ↗</a>';
  assert.ok(live.includes(entry),'main site calendar shortcut missing');
  const archiveHashes = {
    'index.html':'f1ec22cc18dcf331d885b657d2b8cbfb57fe5a1b6b948f031f50fc38768d721a',
    'transit-data.js':'91fd5e457f53a23a6148d3dd760ca3d0d7419f844962273058b812f45dc3e1db',
    'sw.js':'37f7e200c9dcadc3daf50ece5dc64a5eaf192863d3b4dada20e9f8703c41727c',
  };
  for(const [file,digest] of Object.entries(archiveHashes)){
    assert.equal(createHash('sha256').update(get('trips/fukuoka-2026/'+file)).digest('hex'),digest,'historical archive changed: '+file);
  }
  for(const file of ['guidebook.css','guidebook.js']) {
    assert.ok(get('trips/fukuoka-2026/'+file).length>1000,'archived asset missing: '+file);
  }
  for(let i=1;i<=10;i++) {
    const name='assets/photos/'+String(i).padStart(2,'0')+'.jpg';
    const original=fs.readFileSync(path.join(root,name));
    const saved=fs.readFileSync(path.join(root,'trips/fukuoka-2026',name));
    assert.ok(original.equals(saved),'photo differs: '+name);
  }
});

test('data-driven Fukuoka model retains 7 days, 54 unique stops, 54 transit legs and 9 photos',()=>{
  const trip=parseTrip('trips/fukuoka-2026/trip-data.js');
  assert.equal(trip.id,'fukuoka-2026');
  assert.equal(trip.days.length,7);
  assert.equal(trip.reminders.length,10);
  const stops=trip.days.flatMap(d=>d.stops);
  assert.equal(stops.length,54);
  assert.equal(new Set(stops.map(s=>s.id)).size,54);
  assert.equal(new Set(trip.reminders.map(r=>r.id)).size,10);
  assert.equal(trip.days.flatMap(d=>d.photos).length,9);
  for(const day of trip.days) {
    for(const stop of day.stops) {
      assert.equal(stop.id[1], String(trip.days.indexOf(day)+1));
      assert.equal(stop.transit.from,stop.id);
      assert.ok(stop.transit.to===null || day.stops.some(x=>x.id===stop.transit.to),'leg crosses days '+stop.id);
      assert.ok(Array.isArray(stop.transit.steps));
      assert.ok(Array.isArray(stop.transit.warnings));
    }
    for(const photo of day.photos){
      assert.match(photo.src,/^\.\/assets\/photos\/\d\d\.jpg$/);
      assert.ok(fs.existsSync(path.join(root,'trips/fukuoka-2026',photo.src)));
    }
  }
});

test('reusable template is shared, but original Fukuoka HTML is not rewritten by it',()=>{
  const original=get('index.html');
  assert.doesNotMatch(original,/template\/guide\.js/);
  const normalizeVersions=html=>html.replace(/(trip-data\.js|template\/guide\.js)\?v=[^"]+/g,'$1');
  assert.equal(normalizeVersions(get('trips/fukuoka-2026/template-view.html')),normalizeVersions(get('trips/_starter/index.html')));
  const reader=get('trips/_starter/index.html');
  assert.match(reader,/src="\.\/trip-data\.js"/);
  assert.match(reader,/src="\.\.\/\.\.\/template\/guide\.js/);
  assert.match(reader,/href="\.\.\/\.\.\/template\/guide\.css/);
  const draft=parseTrip('trips/_starter/trip-data.js');
  assert.equal(draft.id,'new-trip');
  assert.notEqual(draft.id,'fukuoka-2026');
  assert.match(draft.title,/請填入旅程名稱/);
  assert.ok(get('template/guide.css').includes('--paper:#f5f4ed'));
  assert.match(get('template/guide.js'),/travel-journal:/);
  const catalog=JSON.parse(get('trips/catalog.json'));
  assert.equal(catalog[0].id,'fukuoka-2026');
});

test('new-trip command creates a new trip without touching the archive or reusing its ID',()=>{
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'travel-starter-'));
  try{
    fs.mkdirSync(path.join(tmp,'scripts'),{recursive:true});
    fs.mkdirSync(path.join(tmp,'trips','_starter'),{recursive:true});
    fs.copyFileSync(path.join(root,'scripts/new-trip.mjs'),path.join(tmp,'scripts/new-trip.mjs'));
    for(const file of ['index.html','trip-data.js']) {
      fs.copyFileSync(path.join(root,'trips/_starter',file),path.join(tmp,'trips/_starter',file));
    }
    fs.copyFileSync(path.join(root,'trips/catalog.json'),path.join(tmp,'trips/catalog.json'));
    const result=cp.spawnSync(process.execPath,[path.join(tmp,'scripts/new-trip.mjs'),'osaka-2027','大阪之旅'],{cwd:tmp,encoding:'utf8'});
    assert.equal(result.status,0,result.stderr);
    const createdPath=path.join(tmp,'trips','osaka-2027');
    const catalog=JSON.parse(fs.readFileSync(path.join(tmp,'trips','catalog.json'),'utf8'));
    assert.equal(catalog.length,2);
    assert.equal(catalog.at(-1).id,'osaka-2027');
    assert.equal(fs.readFileSync(path.join(createdPath,'index.html'),'utf8'),get('trips/_starter/index.html'));
    const context={window:{}};vm.runInNewContext(fs.readFileSync(path.join(createdPath,'trip-data.js'),'utf8'),context);
    assert.equal(context.window.TRIP_DATA.id,'osaka-2027');
    assert.equal(context.window.TRIP_DATA.title,'大阪之旅');
    const again=cp.spawnSync(process.execPath,[path.join(tmp,'scripts/new-trip.mjs'),'osaka-2027','改名'],{cwd:tmp,encoding:'utf8'});
    assert.notEqual(again.status,0,'Existing trip should never be overwritten');
  }finally{fs.rmSync(tmp,{recursive:true,force:true});}
});
