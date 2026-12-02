/* Shared reader for all new trips. It never rewrites the preserved Fukuoka original. */
(function () {
  'use strict';
  const data = window.TRIP_DATA;
  const root = document.getElementById('trip-root');
  const notice = document.getElementById('reader-notice');
  if (!root || !data || !Array.isArray(data.days) || !data.id) {
    if (root) root.textContent = '找不到這趟旅行的 trip-data.js。請確認資料檔已載入。';
    return;
  }
  const safeId = String(data.id).replace(/[^a-z0-9_-]/gi, '-').slice(0, 80);
  const key = 'travel-journal:' + safeId + ':v1';
  const E = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = String(text);
    return e;
  };
  const validLink = value => {
    try { const u = new URL(String(value), location.href); return ['https:', 'http:'].includes(u.protocol) ? u.href : ''; }
    catch (_) { return ''; }
  };
  const A = (label, url) => {
    const href = validLink(url);
    if (!href) return E('span', 'meta', label);
    const a = E('a', '', label);
    a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';
    return a;
  };
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || '{}') || {}; }
  catch (_) { if (notice) notice.textContent = '此裝置無法讀取之前的紀錄，請先備份。'; }
  let state = {
    checks: saved.checks && typeof saved.checks === 'object' ? saved.checks : {},
    skipped: saved.skipped && typeof saved.skipped === 'object' ? saved.skipped : {},
    notes: saved.notes && typeof saved.notes === 'object' ? saved.notes : {},
    reminders: saved.reminders && typeof saved.reminders === 'object' ? saved.reminders : {},
    choices: saved.choices && typeof saved.choices === 'object' ? saved.choices : {}
  };
  const allStops = data.days.flatMap(day => day.stops || []);
  const reminderItems = Array.isArray(data.reminders) ? data.reminders : [];
  function isDoneReminder(r) { return typeof state.reminders[r.id] === 'boolean' ? state.reminders[r.id] : r.done === true; }
  function write() {
    try {
      localStorage.setItem(key, JSON.stringify(state));
      if (notice) notice.textContent = '已儲存在這部裝置。資料不會自動同步到其他手機。';
    } catch (_) { if (notice) notice.textContent = '無法保存。請使用匯出備份，避免關頁後遺失。'; }
  }
  function textPara(text, cls) { return E('p', cls || '', text || ''); }
  function viewStop(stop, day) {
    if (state.skipped[stop.id]) return false;
    if (stop.choice && day.choice) {
      return stop.choice === (state.choices[day.choice.id] || day.choice.default || day.choice.options[0].value);
    }
    return true;
  }
  function available(day) { return (day.stops || []).filter(stop => viewStop(stop, day)); }
  function classify(stop) {
    const dict = {transport:'交通',food:'餐飲',sight:'景點',stay:'住宿',shop:'購物',other:'其他'};
    return dict[stop.kind] || dict.other;
  }
  function buildHeader() {
    const nav = E('nav','topnav');
    const left = A('◈ 旅行書庫', '../');
    left.className='brand';
    nav.append(left);
    const dates = E('div','nav-days');
    data.days.forEach((day,i) => {
      const link=E('a','', 'Day '+(i+1));
      link.href='#day-'+(i+1); dates.append(link);
    });
    nav.append(dates); root.append(nav);
    const cover = E('header','cover');
    cover.append(E('div','kicker',data.kicker || 'PERSONAL TRAVEL JOURNAL'));
    cover.append(E('h1','',data.title || '我的旅行手冊'));
    cover.append(E('p','sub',data.subtitle || ''));
    cover.append(E('div','edition',(data.startDate || '') + (data.endDate ? ' — '+data.endDate : '')+(data.travelers ? '　·　'+data.travelers+' 人' : '')));
    root.append(cover);
  }
  function buildOverview() {
    const sec=E('section','');
    sec.append(E('h2','section-label','旅程總覽'));
    if (data.introduction) sec.append(textPara(data.introduction,'intro'));
    const t=E('table','overview');
    const thead=E('thead'); const tr=E('tr');
    ['日','日期','行程主題','住宿'].forEach(x=>tr.append(E('th','',x)));
    thead.append(tr);t.append(thead);
    const tbody=E('tbody');
    data.days.forEach((day,i)=>{
      const row=E('tr'); row.append(E('td','', '0'+(i+1)));
      row.append(E('td','',day.dateLabel || day.date || ''));
      const td=E('td');const link=E('a','',day.title || '第'+(i+1)+'天');
      link.href='#day-'+(i+1);td.append(link);row.append(td);
      row.append(E('td','',day.hotel ? day.hotel.name : '—'));tbody.append(row);
    });t.append(tbody);sec.append(t);root.append(sec);
  }
  let reminderHost, reminderCount;
  function buildReminders() {
    const section=E('section');
    section.append(E('h2','section-label','預訂與提醒'));
    reminderCount=E('p','checklist-count');section.append(reminderCount);
    reminderHost=E('ul','reminder-list');section.append(reminderHost);
    root.append(section);
    drawReminders();
  }
  function drawReminders() {
    reminderHost.replaceChildren();
    const pending=reminderItems.filter(r=>!isDoneReminder(r));
    const complete=reminderItems.filter(isDoneReminder);
    reminderCount.textContent='待處理 '+pending.length+' 項　·　已處理 '+complete.length+' 項';
    [...pending,...complete].forEach((r,i)=>{
      const checked=isDoneReminder(r);
      const li=E('li','reminder'+(checked?' is-complete':'')+(!pending.length || i!==pending.length?'':' succeeded-first'));
      const label=E('label');const check=E('input');
      check.type='checkbox';check.checked=checked;check.setAttribute('aria-label','已處理：'+r.title);
      const content=E('span','reminder-copy',r.title || '');
      if (r.status) content.append(E('span','tag',r.status));
      label.append(check,content);li.append(label);
      if (Array.isArray(r.links)) r.links.forEach(link=>li.append(A(link.label || '參考連結',link.url)));
      check.addEventListener('change',()=>{
        state.reminders[r.id]=check.checked;write();drawReminders();
      });
      reminderHost.append(li);
    });
  }
  function buildTools() {
    const sec=E('section','tools');
    const exportBtn=E('button','tool-button','匯出本趟紀錄');
    exportBtn.type='button';
    exportBtn.addEventListener('click',()=>{
      const payload=JSON.stringify({schema:1,tripId:data.id,savedAt:new Date().toISOString(),state},null,2);
      const blob=new Blob([payload],{type:'application/json;charset=utf-8'});
      const url=URL.createObjectURL(blob);
      const a=E('a');a.href=url;a.download=safeId+'-records.json';document.body.append(a);a.click();a.remove();URL.revokeObjectURL(url);
    });
    const importBtn=E('button','tool-button','匯入本趟紀錄');
    importBtn.type='button';
    const file=E('input');file.type='file';file.accept='.json,application/json';file.hidden=true;
    importBtn.addEventListener('click',()=>file.click());
    file.addEventListener('change',async()=>{
      const selected=file.files && file.files[0]; if(!selected)return;
      try {
        if(selected.size > 1024*1024) throw Error('檔案超過 1MB');
        const json=JSON.parse(await selected.text());
        if(json.tripId !== data.id)throw Error('這份備份屬於另一趟旅程');
        if(!json.state || typeof json.state!=='object')throw Error('備份內容格式不符');
        for(const field of ['checks','skipped','notes','reminders','choices']) {
          if(json.state[field]&&typeof json.state[field]==='object'&&!Array.isArray(json.state[field]))state[field]=json.state[field];
        }
        write();drawReminders();drawDays();if(notice)notice.textContent='已匯入本趟旅程紀錄。';
      }catch(err){if(notice)notice.textContent='匯入失敗：'+err.message;}finally{file.value='';}
    });
    const calendar=A('Google 行事曆・新增與修改 ↗', '../../template/calendar.html?trip='+encodeURIComponent(data.id));
    calendar.className='tool-button';
    const printBtn=E('button','tool-button','列印手冊');
    printBtn.type='button';printBtn.addEventListener('click',()=>window.print());
    sec.append(exportBtn,importBtn,file,calendar,printBtn);root.append(sec);
    if(notice){notice.className='storage-note';notice.textContent='勾選與備註只保存在這部裝置；換手機請使用匯出／匯入。';root.append(notice);}
  }
  let daysHost;
  function buildDays(){daysHost=E('div','day-collection');root.append(daysHost);drawDays();}
  function routeTo(stop,next,day) {
    const leg=stop.transit;if(!leg)return null;
    if(leg.to === (next ? next.id : null))return Object.assign({},leg,{adjusted:false});
    const nextInfo=next && next.transit ? next.transit.origin : next ? next.name : (day.hotel && day.hotel.address);
    return {title:next?'行程調整 → '+next.name:'回今晚飯店',
      origin:leg.origin||stop.name,destination:nextInfo||'',kind:'mixed',adjusted:true,
      summary:'因略過加碼或切換備案，此段需重新確認交通。',
      steps:['請依下面起點與終點開啟地圖，核對搭車方向、車站及班次。'],
      warnings:['原先經過已略過景點的乘車步驟不再適用。'],sources:[]};
  }
  function googleRoute(route) {
    if(!route||!route.origin||!route.destination||route.origin===route.destination||['flight','end'].includes(route.kind))return '';
    const params=new URLSearchParams({api:'1',origin:route.origin,destination:route.destination,
      travelmode:route.kind==='walk'?'walking':route.kind==='taxi'?'driving':'transit'});
    return 'https://www.google.com/maps/dir/?'+params.toString();
  }
  function transitDetails(route) {
    if(!route)return null;
    const det=E('details','transit');
    const sum=E('summary','',route.title || '到下一站');det.append(sum);
    if(route.summary)det.append(textPara(route.summary));
    if(Array.isArray(route.steps)&&route.steps.length){
      const ol=E('ol');route.steps.forEach(s=>ol.append(E('li','',s)));det.append(ol);
    }
    if(Array.isArray(route.warnings))route.warnings.forEach(w=>det.append(textPara('注意：'+w,'warning')));
    const links=E('div','linkrow');
    const map=googleRoute(route);
    if(map)links.append(A('這一段地圖導航 ↗',map));
    if(Array.isArray(route.sources))route.sources.forEach(s=>links.append(A((s.label||'官方來源')+' ↗',s.url)));
    if(links.childNodes.length)det.append(links);
    if(route.origin && route.destination)det.append(textPara('起點：'+route.origin+' → 終點：'+route.destination,'meta'));
    if(route.uncertainty)det.append(textPara(route.uncertainty,'meta'));
    return det;
  }
  function renderDay(day,i) {
    const chapter=E('article','chapter');chapter.id='day-'+(i+1);
    const head=E('div','chapter-head');
    // Use one quiet photograph from the day. day.background can override it.
    const hero=day.background === 'none' ? '' : (day.background || (day.photos && day.photos[0] && day.photos[0].src));
    if(hero && typeof hero === 'string') {
      const back=E('img','chapter-backdrop');
      back.src=hero; back.alt=''; back.loading='lazy';
      back.setAttribute('aria-hidden','true');
      head.classList.add('has-photo');
      head.append(back);
    }
    const title=E('div');title.append(E('div','day-number','DAY '+String(i+1).padStart(2,'0')));
    title.append(E('h2','',day.title || '第 '+(i+1)+' 天'));head.append(title);
    head.append(E('p','date',day.dateLabel || day.date || ''));chapter.append(head);
    if(day.highlights)chapter.append(textPara(day.highlights,'day-lead'));
    if(day.hotel){
      const line=E('p','hotel-line');line.append(E('strong','','今晚住宿：'+day.hotel.name));
      if(day.hotel.address)line.append(E('span','muted',day.hotel.address));
      if(day.hotel.bookingUrl)line.append(A('查看住宿資料 ↗',day.hotel.bookingUrl));
      chapter.append(line);
    }
    if(Array.isArray(day.photos)&&day.photos.length){
      const gallery=E('div','gallery');
      day.photos.forEach(photo=>{
        const figure=E('figure');const img=E('img');
        if(photo.src)img.src=photo.src;img.alt=photo.alt||photo.caption||'旅行照片';img.loading='lazy';
        figure.append(img);
        if(photo.caption)figure.append(E('figcaption','',photo.caption));
        gallery.append(figure);
      });
      chapter.append(gallery);
    }
    if(day.choice && Array.isArray(day.choice.options)&&day.choice.options.length){
      const chooser=E('div','choice-line');
      const label=E('label','',day.choice.label||'切換行程');const select=E('select');
      select.id='choice-'+i;label.htmlFor=select.id;
      day.choice.options.forEach(opt=>{const o=E('option','',opt.label);o.value=opt.value;select.append(o);});
      select.value=state.choices[day.choice.id]||day.choice.default||day.choice.options[0].value;
      select.addEventListener('change',()=>{state.choices[day.choice.id]=select.value;write();drawDays();});
      chooser.append(label,select);chapter.append(chooser);
    }
    const active=available(day);
    const finished=active.filter(s=>state.checks[s.id]).length;
    chapter.append(E('div','day-progress','完成 '+finished+' / '+active.length+' 站'));
    const track=E('div','progress-track');const fill=E('div','progress-fill');
    fill.style.width=active.length?Math.round(finished/active.length*100)+'%':'0%';
    track.append(fill);chapter.append(track);
    const header=E('div','stop-head');header.append(E('span','','打卡・景點'),E('span','','備註・交通'));chapter.append(header);
    const list=E('div','stop-list');
    active.forEach((stop,j)=>{
      const item=E('section','stop'+(state.checks[stop.id]?' is-done':''));item.dataset.stopId=stop.id;
      const left=E('div','stop-left');
      const label=E('label');const checkbox=E('input','stop-checkbox');checkbox.type='checkbox';checkbox.checked=!!state.checks[stop.id];
      label.append(checkbox,E('span','','打卡'));left.append(label);
      checkbox.addEventListener('change',()=>{state.checks[stop.id]=checkbox.checked;write();drawDays();});
      left.append(E('div','stop-time',stop.time||''));
      left.append(E('div','stop-title',stop.name||''));
      left.append(E('div','stop-type '+(stop.kind||'other'),classify(stop)));
      if(stop.optional){const skip=E('button','skip','略過加碼');skip.type='button';skip.addEventListener('click',()=>{state.skipped[stop.id]=true;state.checks[stop.id]=false;write();drawDays();});left.append(skip);}
      const right=E('div','stop-right');right.append(E('div','stop-detail',stop.note||''));
      if (Array.isArray(stop.experience) && stop.experience.length) {
        const experience = E('details','stop-detail experience-guide');
        const summary = E('summary'); summary.append(E('strong','','到現場怎麼玩'));
        experience.append(summary);
        stop.experience.forEach(entry => {
          const paragraph = E('p');
          paragraph.append(E('strong','',entry.title), E('br'), document.createTextNode(entry.text || ''));
          if (Array.isArray(entry.links) && entry.links.length) {
            paragraph.append(E('br'));
            entry.links.forEach(([label,url],i) => {
              if (i) paragraph.append(document.createTextNode(' · '));
              paragraph.append(A(label+' ↗',url));
            });
          }
          experience.append(paragraph);
        });
        right.append(experience);
      }
      const route=routeTo(stop,active[j+1],day);const details=transitDetails(route);if(details)right.append(details);
      const memo=E('input','memo');memo.type='text';memo.placeholder='自己的備註／實際花費';memo.value=typeof state.notes[stop.id]==='string'?state.notes[stop.id]:'';
      memo.addEventListener('input',()=>{state.notes[stop.id]=memo.value;write();});
      right.append(memo);
      const eventLink=A('這一站：加入／修改 Google 行事曆 ↗',
        '../../template/calendar.html?trip='+encodeURIComponent(data.id)+'&stop='+encodeURIComponent(stop.id));
      eventLink.className='calendar-link';right.append(eventLink);
      item.append(left,right);list.append(item);
    });
    const skipped=(day.stops||[]).filter(s=>s.optional&&state.skipped[s.id]);
    if(skipped.length){
      const restore=E('div','tools');skipped.forEach(s=>{
        const button=E('button','tool-button','恢復：'+s.name);button.type='button';button.addEventListener('click',()=>{delete state.skipped[s.id];write();drawDays();});
        restore.append(button);
      });list.append(restore);
    }
    chapter.append(list);return chapter;
  }
  function drawDays(){daysHost.replaceChildren();data.days.forEach((d,i)=>daysHost.append(renderDay(d,i)));}
  document.title=(data.title||'旅行手冊')+'｜我的旅行手帳';
  buildHeader();buildOverview();buildReminders();buildTools();buildDays();
  root.append(E('footer','end-note','— 旅途中的細節，留給下一次出發 —'));
})();
