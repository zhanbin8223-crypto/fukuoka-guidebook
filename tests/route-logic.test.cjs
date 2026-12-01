const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const core = require('../guidebook.js');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../transit-data.js'), 'utf8'), context);
const legs = Array.from(context.window.FUKUOKA_TRANSIT.legs);
const optional = new Set(['d1-s4', 'd2-s8', 'd3-s11', 'd4-s7', 'd4-s8', 'd6-s5', 'd6-s6']);
const stops = legs.map(leg => ({ id: leg.from, day: Number(leg.from[1]), name: leg.origin,
  optional: optional.has(leg.from), dinner: leg.from === 'd6-s11' ? 'primary' : leg.from === 'd6-s9' ? 'alternate' : '' }));
const prefs = () => core.cleanPrefs({});

test('old check-ins and notes survive migration', () => {
  const state = core.cleanState({ 'd1-s1': { done: true, time: '12/8 15:30', memo: '護照放前袋' } }, stops);
  assert.equal(state['d1-s1'].done, true);
  assert.equal(state['d1-s1'].time, '12/8 15:30');
  assert.equal(state['d1-s1'].memo, '護照放前袋');
});

test('skip only applies to optional stops, and cannot leave them completed', () => {
  const state = core.cleanState({ 'd1-s1': { skipped: true }, 'd1-s4': { done: true, skipped: true } }, stops);
  assert.equal(state['d1-s1'].skipped, false);
  assert.equal(state['d1-s4'].done, false);
  assert.equal(core.daySequence(stops, 1, state, prefs()).length, 4);
});

test('skipping the last stop returns to tonight’s hotel without crossing days', () => {
  const state = { 'd1-s4': { skipped: true } };
  const sequence = core.daySequence(stops, 1, state, prefs());
  const route = core.routeFor(sequence.at(-1), null, legs, stops);
  assert.equal(sequence.at(-1).id, 'd1-s5');
  assert.equal(route.to, null);
  assert.match(route.origin, /いろは 博多本店.*14-27/);
  assert.equal(route.destination, '中洲住宿區');
});

test('optional Day 1 dinner connects by walking and honors custom hotel settings', () => {
  const route = legs.find(leg => leg.from === 'd1-s3');
  const settings = core.cleanPrefs({ hotels: { nakasu: '確認信上的日文地址' } });
  const url = new URL(core.mapLink(route, settings).href);
  assert.equal(route.to, 'd1-s5');
  assert.equal(url.searchParams.get('travelmode'), 'walking');
  assert.equal(url.searchParams.get('origin'), '確認信上的日文地址');
  assert.match(url.searchParams.get('destination'), /いろは 博多本店.*14-27/);
});

test('skipping two Beppu add-ons connects lunch directly to the departure station', () => {
  const state = { 'd6-s5': { skipped: true }, 'd6-s6': { skipped: true } };
  const sequence = core.daySequence(stops, 6, state, prefs());
  const i = sequence.findIndex(stop => stop.id === 'd6-s4');
  const route = core.routeFor(sequence[i], sequence[i + 1], legs, stops);
  assert.equal(route.to, 'd6-s7');
  assert.match(route.origin, /地獄蒸/);
  assert.match(route.destination, /別府駅/);
  assert.equal(route.changed, true);
  assert.equal(route.steps.some(text => /竹瓦|東洋軒/.test(text)), false);
});

test('dinner selection changes route and progress; it never creates two dinners', () => {
  const settings = core.cleanPrefs({ dinner: 'alternate' });
  const sequence = core.daySequence(stops, 6, {}, settings);
  assert.equal(sequence.length, 10);
  assert.equal(sequence.some(stop => stop.id === 'd6-s11'), false);
  assert.equal(sequence.at(-1).id, 'd6-s9');
  const i = sequence.findIndex(stop => stop.id === 'd6-s8');
  const route = core.routeFor(sequence[i], sequence[i + 1], legs, stops);
  assert.equal(route.to, 'd6-s9');
  assert.match(route.destination, /いくら/);
  assert.equal(core.routeFor(sequence.at(-1), null, legs, stops), null);
});

test('skipping dinner add-on targets the Christmas venue, not its later return station', () => {
  const sequence = core.daySequence(stops, 4, { 'd4-s7': { skipped: true } }, prefs());
  const i = sequence.findIndex(stop => stop.id === 'd4-s6');
  const route = core.routeFor(sequence[i], sequence[i + 1], legs, stops);
  assert.equal(route.to, 'd4-s8');
  assert.equal(route.destination, '福岡市役所西側ふれあい広場');
  assert.notEqual(route.destination, '天神駅');
});

test('verified hotel defaults enable routing while local overrides and unresolved hotels remain correct', () => {
  const leg = legs.find(leg => leg.from === 'd1-s2');
  const verified = new URL(core.mapLink(leg, prefs()).href);
  assert.match(verified.searchParams.get('destination'), /中洲川端駅/);
  const toTokyu = new URL(core.mapLink(legs.find(item => item.from === 'd4-s4'), prefs()).href);
  assert.match(toTokyu.searchParams.get('destination'), /JR博多駅/);
  const toBeppu = new URL(core.mapLink(legs.find(item => item.from === 'd5-s5'), prefs()).href);
  assert.match(toBeppu.searchParams.get('destination'), /別府駅/);
  const blossom = new URL(core.mapLink(legs.find(item => item.from === 'd6-s7'), prefs()).href);
  assert.match(blossom.searchParams.get('destination'), /博多駅 筑紫口/);
  const settings = core.cleanPrefs({ hotels: { nakasu: '確認信上的日文地址' } });
  const url = new URL(core.mapLink(leg, settings).href);
  assert.equal(url.searchParams.get('origin'), '福岡空港 国際線旅客ターミナル');
  assert.equal(url.searchParams.get('destination'), '確認信上的日文地址');
  assert.equal(url.searchParams.get('travelmode'), 'transit');
  assert.equal(core.mapLink(legs[0], settings), null);
});

test('Japan midnight determines the trip day, regardless of device timezone', () => {
  assert.equal(core.japanDate(new Date('2026-12-07T14:59:59Z')), '2026-12-07');
  assert.equal(core.japanDate(new Date('2026-12-07T15:00:00Z')), '2026-12-08');
});

test('all 52 IDs are unique and every normal route stays within its day', () => {
  assert.equal(legs.length, 52);
  assert.equal(new Set(legs.map(leg => leg.from)).size, 52);
  legs.forEach(leg => { if (leg.to) assert.equal(leg.from.slice(0, 2), leg.to.slice(0, 2)); });
  const beppu = legs.find(leg => leg.from === 'd6-s2');
  const url = new URL(core.mapLink(beppu, prefs()).href);
  assert.match(url.searchParams.get('destination'), /大分県別府市/);
  assert.equal(url.searchParams.get('destination').includes('福岡'), false);
});

test('malformed imported fields cannot become state keys or unchecked preferences', () => {
  const raw = JSON.parse('{"__proto__":{"polluted":true},"d1-s1":{"done":"true","memo":123,"timestamp":"broken"}}');
  const state = core.cleanState(raw, stops);
  assert.equal(Object.getPrototypeOf(state), null);
  assert.equal(state['d1-s1'].done, false);
  assert.equal(state['d1-s1'].memo, '');
  assert.equal(state['d1-s1'].timestamp, '');
  assert.equal(state.__proto__, undefined);
  assert.equal(core.cleanPrefs({ dinner: 'both' }).dinner, 'primary');
});

test('reminder completion survives backup round trips, without publishing personal completion', () => {
  const current = core.cleanPrefs({ reservations: { flights: false, daidai: true } });
  const restored = core.importPreferences(JSON.parse(JSON.stringify(current)), prefs());
  assert.equal(restored.reservations.flights, false);
  assert.equal(restored.reservations.daidai, true);
  assert.equal(restored.reservations.hotels, false);
  assert.equal(restored.reservations.sonic, false);
});

test('older or partial backups do not erase newer checklist choices', () => {
  const current = core.cleanPrefs({ dinner: 'alternate', hotels: { blossom: '已確認的JR飯店地址' },
    luggage: { 5: '隔日取件' }, reservations: { flights: false, sonic: true } });
  const old = core.importPreferences({ dinner: 'alternate', hotels: { nakasu: '自己的地址' } }, current);
  assert.deepEqual(old.reservations, current.reservations);
  assert.equal(old.hotels.nakasu, '自己的地址');
  const partial = core.importPreferences({ reservations: { sonic: false, teamlab: 'true', unknown: true } }, current);
  assert.equal(partial.reservations.flights, false);
  assert.equal(partial.reservations.sonic, false);
  assert.equal(partial.reservations.teamlab, false);
  assert.equal(partial.reservations.unknown, undefined);
  assert.equal(partial.dinner, 'alternate');
  assert.equal(partial.hotels.blossom, '已確認的JR飯店地址');
  assert.equal(partial.luggage[5], '隔日取件');
  const cleared = core.importPreferences({ hotels: { blossom: '' }, luggage: { 5: '' } }, current);
  assert.equal(cleared.hotels.blossom, '');
  assert.equal(cleared.luggage[5], '');
  assert.deepEqual(cleared.reservations, current.reservations);
});

test('completed reminders move below pending items and undo restores original order', () => {
  const items = ['flights', 'hotels', 'rakutenchi', 'daidai', 'sonic', 'teamlab'].map(id => ({ id }));
  const settings = prefs();
  const before = core.reservationOrder(items, settings).map(item => item.id);
  assert.deepEqual(before, ['flights', 'hotels', 'rakutenchi', 'daidai', 'sonic', 'teamlab']);
  settings.reservations.sonic = true;
  assert.deepEqual(core.reservationOrder(items, settings).map(item => item.id),
    ['flights', 'hotels', 'rakutenchi', 'daidai', 'teamlab', 'sonic']);
  settings.reservations.sonic = false;
  assert.deepEqual(core.reservationOrder(items, settings).map(item => item.id), before);
  assert.deepEqual(items.map(item => item.id), ['flights', 'hotels', 'rakutenchi', 'daidai', 'sonic', 'teamlab']);
});
