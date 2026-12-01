const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'..');
const files=p=>fs.readFileSync(path.join(root,p),'utf8');
const templatePage=files('trips/fukuoka-2026/template-view.html');
const tripData=files('trips/fukuoka-2026/trip-data.js');
const renderer=files('template/guide.js');

function boot(persist){
  const dom=new JSDOM(templatePage,{
    url:'https://zhanbin8223-crypto.github.io/fukuoka-guidebook/trips/fukuoka-2026/template-view.html',
    runScripts:'outside-only',
    pretendToBeVisual:true
  });
  if(persist)dom.window.localStorage.setItem('travel-journal:fukuoka-2026:v1',persist);
  dom.window.eval(tripData);
  dom.window.eval(renderer);
  return dom;
}

test('paper-style data reader renders every day and active Fukuoka stop',()=>{
  const dom=boot();
  try{
    const d=dom.window.document;
    assert.equal(d.querySelectorAll('.chapter').length,7);
    assert.equal(d.querySelectorAll('.reminder').length,10);
    assert.equal(d.querySelectorAll('.gallery figure').length,9);
    assert.equal(d.querySelectorAll('.chapter-head.has-photo .chapter-backdrop').length,6); // image-backed title; Day 7 has no image
    assert.equal(d.querySelectorAll('.stop').length,53); // The unselected Ikura alternative is hidden.
    assert.equal(d.querySelectorAll('.transit').length,53);
    assert.equal(d.querySelector('h1').textContent,'福岡・別府 7 日');
    assert.equal(d.querySelectorAll('.stop-right .stop-detail').length,53);
    assert.equal(d.querySelectorAll('.reminder.is-complete').length,0);
  }finally{dom.window.close();}
});

test('new trip checkboxes move reminders to the bottom, fade and persist',()=>{
  const dom=boot();
  try{
    const d=dom.window.document;
    const root=d.querySelector('.reminder-list');
    const first=Array.from(root.children).find(node=>node.textContent.includes('博多魚がし'));
    assert.match(first.textContent,/博多魚がし/);
    first.querySelector('input').click();
    assert.match(root.firstElementChild.textContent,/航班/);
    const moved=Array.from(root.querySelectorAll('.reminder')).find(node=>node.textContent.includes('博多魚がし'));
    assert.ok(moved,'Completed reminder remains in the list');
    assert.equal(moved.classList.contains('is-complete'),true);
    assert.equal(moved.querySelector('input').checked,true);
    const persisted=dom.window.localStorage.getItem('travel-journal:fukuoka-2026:v1');
    const reload=boot(persisted);
    try{
      assert.equal(reload.window.document.querySelectorAll('.reminder.is-complete').length,1);
      assert.match(reload.window.document.querySelector('.reminder-list').firstElementChild.textContent,/航班/);
    }finally{reload.window.close();}
  }finally{dom.window.close();}
});

test('change the dinner choice and skip an optional stop without affecting another trip ID',()=>{
  const dom=boot();
  try{
    const d=dom.window.document;
    const chooser=d.querySelector('#choice-5');
    assert.equal(chooser.value,'primary');
    chooser.value='alternate';
    chooser.dispatchEvent(new dom.window.Event('change',{bubbles:true}));
    assert.equal(d.querySelectorAll('.stop').length,53);
    assert.ok(d.querySelector('.stop[data-stop-id="d6-s9"]'));
    assert.equal(d.querySelector('.stop[data-stop-id="d6-s11"]'),null);
    const skip=d.querySelector('.stop[data-stop-id="d6-s5"] .skip');
    skip.click();
    assert.equal(d.querySelector('.stop[data-stop-id="d6-s5"]'),null);
    assert.match(d.querySelector('.chapter#day-6').textContent,/恢復：/);
    assert.equal(dom.window.localStorage.getItem('fukuoka-guidebook-v1'),null);
  }finally{dom.window.close();}
});
