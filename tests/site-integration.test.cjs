const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const js = fs.readFileSync(path.join(root, 'guidebook.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'guidebook.css'), 'utf8');
const dataCode = fs.readFileSync(path.join(root, 'transit-data.js'), 'utf8');

test('the published homepage actually loads the upgraded scripts and stylesheet', () => {
  assert.match(index, /<link[^>]+href="\.\/guidebook\.css\?v=[^"]+"/);
  assert.match(index, /<script[^>]+src="\.\/transit-data\.js\?v=[^"]+"/);
  assert.match(index, /<script[^>]+src="\.\/guidebook\.js\?v=[^"]+"/);
  assert.doesNotMatch(index, /var KEY = 'fukuoka-guidebook-v1'/);
  assert.match(index, /data-guidebook-version="2026-12-01-integrated"/);
});

test('booking overview has 10 checkboxes and can reorder with pale completed styles', () => {
  const items = [...index.matchAll(/<li class="reservation-item" data-reservation="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(items, ['flights','hotels','rakutenchi','daidai','yoshizuka','ikura','sushiei','gyotosakana','sonic','teamlab']);
  assert.equal((index.match(/class="reservation-check"/g)||[]).length, 10);
  assert.equal((index.match(/class="reservation-status /g)||[]).length, 10);
  assert.match(index, /id="reservation-progress"/);
  assert.match(css, /\.reservation-item\.is-complete \.reservation-copy/);
  assert.match(js, /function renderReservations\(\)/);
});

test('every day has a real two-column table with a transport host', () => {
  const tables = [...index.matchAll(/<table class="stops-table">([\s\S]*?)<\/table>/g)].map(m => m[1]);
  assert.equal(tables.length, 7);
  tables.forEach(t => {
    assert.match(t, /<th scope="col">打卡・景點<\/th><th scope="col">備註・交通<\/th>/);
    assert.doesNotMatch(t, /<th[^>]*>分類<\/th>/);
  });
  const stops = [...index.matchAll(/data-stop-id="(d\d-s\d+)"/g)].map(m => m[1]);
  assert.equal(stops.length, 54);
  assert.equal(new Set(stops).size, 54);
  assert.equal((index.match(/class="stop-notes"/g)||[]).length,54);
  assert.equal((index.match(/class="stop-memo"/g)||[]).length,54);
  assert.equal((index.match(/class="leg-host"/g)||[]).length,54);
  const context={window:{}};vm.runInNewContext(dataCode,context);
  const legs=context.window.FUKUOKA_TRANSIT.legs;
  assert.equal(legs.length,54);
  for(const leg of legs) assert.ok(stops.includes(leg.from), 'missing stop for '+leg.from);
});

test('hotel navigation, dinner alternative, storage tools and saved IDs remain wired', () => {
  assert.match(index,/id="dinner-choice"/);
  assert.match(index,/data-dinner="alternate"/);
  assert.match(index,/data-dinner="primary"/);
  for(const id of ['save-offline','offline-status','export-notes','import-notes','import-file','print-guide','storage-status']) {
    assert.ok(index.includes('id="'+id+'"'), 'missing required control: '+id);
  }
  assert.equal((index.match(/class="hotel-address"/g)||[]).length,6);
  assert.match(index,/class="luggage-note"/);
  for(const place of ['中洲住宿區','博多站周邊','別府住宿區']) {
    assert.ok(index.includes(place), 'missing hotel '+place);
  }
  for(const id of ['d1-s4','d2-s8','d3-s11','d4-s7','d4-s8','d6-s5','d6-s6']) {
    assert.match(index,new RegExp('data-stop-id="'+id+'"[^>]+data-optional="true"'));
  }
});
test('public itinerary separates options from private booking state', () => {
  const trip=fs.readFileSync(path.join(root,'trips/fukuoka-2026/trip-data.js'),'utf8');
  for(const page of [index,trip]){
    assert.match(page,/新三浦/);
    assert.match(page,/唐戶市場/);
    assert.match(page,/皿倉山/);
    assert.match(page,/博多魚がし/);
    assert.doesNotMatch(page,/吉塚|水炊き ?橙|已訂|未訂|預訂編號|訂位狀態|CI128|CI111/);
  }
  assert.doesNotMatch(index,/data-stop-id="d2-s5"/);
  assert.match(index,/data-stop-id="d2-s4" data-optional="true"/);
});

test('the home and calendar-enabled journal retain the same new stops and stable IDs', () => {
  const ctx = {window:{}};
  vm.runInNewContext(fs.readFileSync(path.join(root,'trips/fukuoka-2026/trip-data.js'),'utf8'),ctx);
  const sheet = ctx.window.TRIP_DATA.days.flatMap(d => d.stops);
  const ids = [...index.matchAll(/data-stop-id="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(ids.sort(),Array.from(sheet,s=>s.id).sort());
  for (const [id,name] of [['d2-s10','武蔵'],['d4-s1','いとおかし'],['d5-s7','DACOMECCA']]) {
    assert.match(index.match(new RegExp('<tr[^>]+data-stop-id="'+id+'"[\\s\\S]*?<\\/tr>'))[0], new RegExp(name));
    assert.ok(sheet.find(s=>s.id===id).name.includes(name), name);
  }
  assert.match(index,/href="\.\/trips\/fukuoka-2026\/template-view.html"/);
});
