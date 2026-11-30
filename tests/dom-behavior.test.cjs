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

function boot(existingPrefs) {
  const dom = new JSDOM(html, {
    url: 'https://zhanbin8223-crypto.github.io/fukuoka-guidebook/',
    runScripts: 'outside-only',
    pretendToBeVisual: true
  });
  if (existingPrefs) dom.window.localStorage.setItem(PREFS, existingPrefs);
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
    assert.equal(list.children[0].dataset.reservation, 'daidai');
    assert.equal(list.children[9].dataset.reservation, 'rakutenchi');
    const orange = document.querySelector('[data-reservation="daidai"]');
    const checkbox = orange.querySelector('.reservation-check');
    assert.equal(checkbox.checked, false);
    checkbox.click();
    assert.equal(checkbox.checked, true);
    assert.equal(orange.classList.contains('is-complete'), true);
    assert.equal(list.children[0].dataset.reservation, 'yoshizuka');
    const prefs = app.window.localStorage.getItem(PREFS);
    assert.equal(JSON.parse(prefs).reservations.daidai, true);
    const reload = boot(prefs);
    try {
      const updated = reload.window.document.querySelector('[data-reservation="daidai"]');
      assert.equal(updated.querySelector('.reservation-check').checked, true);
      assert.equal(updated.classList.contains('is-complete'), true);
      assert.equal(reload.window.document.querySelector('.book-list').children[0].dataset.reservation, 'yoshizuka');
      updated.querySelector('.reservation-check').click();
      assert.equal(updated.querySelector('.reservation-check').checked, false);
      assert.equal(reload.window.document.querySelector('.book-list').children[0].dataset.reservation, 'daidai');
    } finally { reload.window.close(); }
  } finally { app.window.close(); }
});

test('all 53 travel legs render, skippable stops reroute, dinner alternative switches', () => {
  const app = boot();
  try {
    const doc = app.window.document;
    assert.equal(doc.querySelectorAll('.stop-row').length, 53);
    // The unselected Ikura alternative is intentionally inactive, so 52 legs are shown.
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
    assert.match(blossom.value,/博多駅東2-2-4/);
    const memo=doc.querySelector('[data-stop-id="d3-s1"] .stop-memo');
    memo.value='請提早到天神轉西鐵';
    memo.dispatchEvent(new app.window.Event('input',{bubbles:true}));
    const saved=JSON.parse(app.window.localStorage.getItem('fukuoka-guidebook-v1'));
    assert.equal(saved['d3-s1'].memo,'請提早到天神轉西鐵');
    assert.equal(doc.querySelector('[data-stop-id="d3-s1"] .print-memo').textContent,'個人備註：請提早到天神轉西鐵');
  } finally { app.window.close(); }
});