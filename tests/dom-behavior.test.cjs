const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const transitCode = fs.readFileSync(path.join(root, 'transit-data.js'), 'utf8');
const appCode = fs.readFileSync(path.join(root, 'guidebook.js'), 'utf8');
const PREFS = 'fukuoka-guidebook-preferences-v2';
const WEATHER = 'fukuoka-guidebook:weather:v1';
const STATE = 'fukuoka-guidebook-v1';

function boot(existingPrefs, saved = {}) {
  const dom = new JSDOM(html, {
    url: 'https://zhanbin8223-crypto.github.io/fukuoka-guidebook/',
    runScripts: 'outside-only',
    pretendToBeVisual: true
  });
  if (existingPrefs) dom.window.localStorage.setItem(PREFS, existingPrefs);
  for (const [key, value] of Object.entries(saved)) dom.window.localStorage.setItem(key, value);
  dom.window.eval(transitCode);
  dom.window.eval(appCode);
  return dom;
}

test('booking checkbox moves pending to completed, fades and persists after reload', () => {
  const app = boot();
  try {
    const document = app.window.document;
    const list = document.querySelector('.book-list');
    assert.equal(list.children.length, 10);
    assert.equal(list.children[0].dataset.reservation, 'flights');
    assert.equal(list.children[9].dataset.reservation, 'teamlab');
    const orange = document.querySelector('[data-reservation="daidai"]');
    const checkbox = orange.querySelector('.reservation-check');
    assert.equal(checkbox.checked, false);
    checkbox.click();
    assert.equal(checkbox.checked, true);
    assert.equal(orange.classList.contains('is-complete'), true);
    assert.equal(list.children[0].dataset.reservation, 'flights');
    const prefs = app.window.localStorage.getItem(PREFS);
    assert.equal(JSON.parse(prefs).reservations.daidai, true);
    const reload = boot(prefs);
    try {
      const updated = reload.window.document.querySelector('[data-reservation="daidai"]');
      assert.equal(updated.querySelector('.reservation-check').checked, true);
      assert.equal(updated.classList.contains('is-complete'), true);
      assert.equal(reload.window.document.querySelector('.book-list').children[0].dataset.reservation, 'flights');
      updated.querySelector('.reservation-check').click();
      assert.equal(updated.querySelector('.reservation-check').checked, false);
      assert.equal(reload.window.document.querySelector('.book-list').children[0].dataset.reservation, 'flights');
    } finally { reload.window.close(); }
  } finally { app.window.close(); }
});

test('all 54 stop IDs survive, active legs reroute, and dinner alternative switches', () => {
  const app = boot();
  try {
    const doc = app.window.document;
    assert.equal(doc.querySelectorAll('.stop-row').length, 54);
    // Ikura and the unselected mountain branch are initially inactive.
    assert.equal(doc.querySelectorAll('.leg-details').length, 52);
    assert.equal(doc.querySelector('[data-stop-id="d6-s9"] .leg-details'), null);
    assert.equal(doc.querySelectorAll('.reservation-check').length, 10);
    for(const stop of ['d6-s5', 'd6-s6']) doc.querySelector('[data-stop-id="'+stop+'"] .skip-button').click();
    const adjusted = doc.querySelector('[data-stop-id="d6-s4"] .leg-details');
    assert.equal(adjusted.dataset.to, 'd6-s7');
    const select = doc.querySelector('#dinner-choice');
    select.value = 'alternate';
    select.dispatchEvent(new app.window.Event('change',{bubbles:true}));
    assert.equal(doc.querySelector('[data-stop-id="d6-s11"]').hidden, true);
    assert.equal(doc.querySelector('[data-stop-id="d6-s9"]').hidden, false);
    assert.equal(doc.querySelector('[data-stop-id="d6-s8"] .leg-details').dataset.to, 'd6-s9');
    assert.match(doc.querySelector('[data-stop-id="d3-s1"] .leg-details').textContent, /西鉄二日市/);
  } finally { app.window.close(); }
});

test('hotel addresses and notes can be stored without overwriting other saved stops', () => {
  const app = boot();
  try {
    const doc=app.window.document;
    const blossom=doc.querySelector('.hotel-address[data-hotel="blossom"]');
    assert.match(blossom.value,/博多駅 筑紫口/);
    const memo=doc.querySelector('[data-stop-id="d3-s1"] .stop-memo');
    memo.value='請提早到天神轉西鐵';
    memo.dispatchEvent(new app.window.Event('input',{bubbles:true}));
    const saved=JSON.parse(app.window.localStorage.getItem('fukuoka-guidebook-v1'));
    assert.equal(saved['d3-s1'].memo,'請提早到天神轉西鐵');
    assert.equal(doc.querySelector('[data-stop-id="d3-s1"] .print-memo').textContent,'個人備註：請提早到天神轉西鐵');
  } finally { app.window.close(); }
});

test('weather choices are independent and leave the restored layout and notes intact', () => {
  const app = boot();
  const doc = app.window.document;
  const row = id => doc.querySelector('[data-stop-id="' + id + '"]');
  const select = (day, value) => {
    const node = doc.getElementById('weather-' + day);
    node.value = value;
    node.dispatchEvent(new app.window.Event('change', { bubbles: true }));
  };
  try {
    assert.equal(doc.querySelectorAll('.experience-guide').length, 2);
    assert.ok(doc.getElementById('save-offline'));
    assert.equal(doc.getElementById('weather-4').value, 'clear');
    assert.equal(doc.getElementById('weather-6').value, 'rain');
    assert.match(row('d6-s1').querySelector('.leg-details').textContent, /東口⑤.*10:18/);
    assert.equal(row('d6-s2').hidden, true);
    row('d4-s4').querySelector('.stop-check').click();
    const memo = row('d4-s4').querySelector('.stop-memo');
    memo.value = '保留這則備註';
    memo.dispatchEvent(new app.window.Event('input', { bubbles: true }));
    select(4, 'rain');
    assert.equal(row('d4-s4').hidden, true);
    assert.match(row('d4-s3').querySelector('.leg-details').textContent, /關門聯絡船回門司港/);
    assert.equal(doc.getElementById('weather-6').value, 'rain');
    select(6, 'clear');
    assert.match(row('d6-s1').querySelector('.leg-details').textContent, /西口①.*09:30/);
    assert.match(row('d6-s2').querySelector('.leg-details').textContent, /12:15/);
    assert.equal(row('d6-s3').hidden, true);
    assert.equal(doc.querySelectorAll('#day-3 [data-weather-choice]').length, 0);
    const store = app.window.localStorage;
    const reloaded = boot(store.getItem(PREFS), { [WEATHER]: store.getItem(WEATHER), [STATE]: store.getItem(STATE) });
    try {
      const reopened = reloaded.window.document;
      assert.equal(reopened.getElementById('weather-4').value, 'rain');
      assert.equal(reopened.getElementById('weather-6').value, 'clear');
      const reRow = reopened.querySelector('[data-stop-id="d4-s4"]');
      assert.equal(reRow.querySelector('.stop-check').checked, true);
      assert.equal(reRow.querySelector('.stop-memo').value, '保留這則備註');
    } finally { reloaded.window.close(); }
  } finally { app.window.close(); }
});
