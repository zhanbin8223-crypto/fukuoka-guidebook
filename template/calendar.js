/* In-browser Calendar bridge: no credentials in GitHub, no event writes without a direct click. */
(function () {
  'use strict';
  const query = new URLSearchParams(location.search);
  const slug = query.get('trip') || 'fukuoka-2026';
  const refs = {
    client: document.getElementById('google-client-id'),
    connect: document.getElementById('calendar-connect'),
    disconnect: document.getElementById('calendar-disconnect'),
    auth: document.getElementById('auth-status'),
    trip: document.getElementById('calendar-trip'),
    back: document.getElementById('trip-back-link'),
    stop: document.getElementById('trip-stop'),
    form: document.getElementById('calendar-form'),
    title: document.getElementById('event-title'),
    date: document.getElementById('event-date'),
    start: document.getElementById('event-start'),
    end: document.getElementById('event-end'),
    location: document.getElementById('event-location'),
    note: document.getElementById('event-note'),
    events: document.getElementById('existing-event'),
    load: document.getElementById('load-existing'),
    write: document.getElementById('calendar-write'),
    prefill: document.getElementById('calendar-prefill'),
    status: document.getElementById('operation-status'),
    link: document.getElementById('existing-link')
  };
  function status(message, auth) {
    if (auth) refs.auth.textContent = message;
    else refs.status.textContent = message;
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    status('旅行代號格式不正確，無法載入。', true);
    return;
  }
  const authKey = 'travel-journal:google-client-id';
  const linkKey = 'travel-journal:calendar-links:' + slug;
  let trip = null, selectedStop = null, accessToken = '', tokenClient = null;
  let allEvents = [], editing = null, eventLinks = {};
  try { eventLinks = JSON.parse(localStorage.getItem(linkKey) || '{}') || {}; }
  catch (_) { eventLinks = {}; }
  refs.client.value = localStorage.getItem(authKey) || '';
  refs.back.href = '../trips/' + slug + '/' + (slug === 'fukuoka-2026' ? 'template-view.html' : '');
  const dataScript = document.createElement('script');
  dataScript.src = '../trips/' + slug + '/trip-data.js';
  dataScript.addEventListener('load', () => {
    if (!window.TRIP_DATA || window.TRIP_DATA.id !== slug) {
      status('資料檔旅行代號不一致，請檢查 trip-data.js。', true); return;
    }
    trip = window.TRIP_DATA;
    refs.trip.textContent = trip.title + '　·　' + trip.startDate + '～' + trip.endDate + '（日本時間）';
    trip.days.forEach((day, i) => {
      const group = document.createElement('optgroup');
      group.label = 'Day ' + (i + 1) + '｜' + (day.date || '') + ' ' + (day.title || '');
      (day.stops || []).forEach(stop => {
        const opt = document.createElement('option');
        opt.value = stop.id;
        opt.textContent = (stop.time || '') + ' ' + (stop.name || stop.id);
        opt.dataset.date = day.date || '';
        group.append(opt);
      });
      refs.stop.append(group);
    });
    const selected = query.get('stop');
    if (selected && Array.from(refs.stop.options).some(opt => opt.value === selected)) refs.stop.value = selected;
    updateForm();
  });
  dataScript.addEventListener('error', () => status('旅程資料載入失敗。請從旅行書庫選擇有效的行程。', true));
  document.head.append(dataScript);

  function stayDate(stopId) {
    return Array.from(refs.stop.options).find(option => option.value === stopId)?.dataset.date || '';
  }
  function activeStop() {
    for (const day of trip.days) {
      const found = (day.stops || []).find(stop => stop.id === refs.stop.value);
      if (found) return found;
    }
    return null;
  }
  function endAfterHour(time) {
    const [h, m] = time.split(':').map(Number);
    if (!Number.isInteger(h) || !Number.isInteger(m) || h > 22) return '';
    return String(h + 1).padStart(2,'0') + ':' + String(m).padStart(2,'0');
  }
  function updateForm() {
    if (!trip) return;
    selectedStop = activeStop();
    if (!selectedStop) return;
    editing = null;
    refs.events.value = '';
    refs.write.textContent = '新增到 Google 行事曆';
    refs.title.value = selectedStop.name.replace(/^[^a-zA-Z\u3400-\u9fff\d]+/u, '').trim();
    refs.date.value = stayDate(selectedStop.id);
    const foundTime = (selectedStop.time || '').match(/(?:^|\D)(\d{1,2}):(\d{2})/);
    // Departure in Taiwan is NOT Japan local time. Require manual input for it.
    const time = selectedStop.name.includes('CI128') ? '' :
      foundTime ? String(foundTime[1]).padStart(2, '0') + ':' + foundTime[2] : '';
    refs.start.value = time;
    refs.end.value = time ? endAfterHour(time) : '';
    refs.location.value = (selectedStop.transit && selectedStop.transit.origin) || '';
    refs.note.value = selectedStop.note || '';
    refs.link.replaceChildren();
    refs.status.textContent = '請確認日本當地日期、開始與結束時間；未填完整時不會建立事件。';
    refreshExisting();
  }
  refs.stop.addEventListener('change', updateForm);
  refs.start.addEventListener('change', () => { if (!editing) refs.end.value = endAfterHour(refs.start.value) || ''; });

  function dateTime(date, time) {
    return date + 'T' + time + ':00+09:00';
  }
  function formData() {
    const date = refs.date.value, start = refs.start.value, end = refs.end.value;
    if (!refs.title.value.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(start) || !/^\d{2}:\d{2}$/.test(end)) {
      throw new Error('請完整填寫事件標題、日期、開始與結束時間（日本時間）。');
    }
    if (end <= start) throw new Error('結束時間必須晚於開始時間；跨日事件請到 Google 行事曆編輯。');
    return {
      summary: refs.title.value.trim(),
      location: refs.location.value.trim(),
      description: refs.note.value.trim(),
      start: {dateTime:dateTime(date,start),timeZone:'Asia/Tokyo'},
      end: {dateTime:dateTime(date,end),timeZone:'Asia/Tokyo'}
    };
  }
  function calendarPrefillUrl() {
    const fields = formData();
    const compact = iso => iso.slice(0, 10).replace(/-/g,'')+'T'+iso.slice(11, 19).replace(/:/g,'');
    const params = new URLSearchParams({
      text: fields.summary,
      dates: compact(fields.start.dateTime) + '/' + compact(fields.end.dateTime),
      ctz: 'Asia/Tokyo',
      details: fields.description,
      location: fields.location
    });
    return 'https://calendar.google.com/calendar/u/0/r/eventedit?' + params;
  }
  refs.prefill.addEventListener('click', () => {
    try { window.open(calendarPrefillUrl(), '_blank', 'noopener,noreferrer'); status('已打開 Google 行事曆預填頁。請在 Google 畫面確認並儲存；本站不會自動新增。'); }
    catch (err) { status(err.message); }
  });

  function japanParts(iso) {
    const date = new Date(iso);
    if (!Number.isFinite(date.getTime())) return null;
    const formatted = new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(date);
    const part = type => formatted.find(p=>p.type===type)?.value;
    const day = part('year')+'-'+part('month')+'-'+part('day');
    return {date:day,time:part('hour')+':'+part('minute')};
  }
  function refreshExisting() {
    refs.events.replaceChildren();
    const opt = document.createElement('option');
    opt.value = ''; opt.textContent = accessToken ? '選擇一筆已存在的事件（不自動修改）' : '請先連接 Google 行事曆';
    refs.events.append(opt);
    const current = refs.date.value;
    const matches = allEvents.filter(ev => {
      if (ev.status === 'cancelled') return false;
      const start = ev.start?.dateTime ? japanParts(ev.start.dateTime)?.date : ev.start?.date;
      return start === current;
    });
    matches.forEach(ev => {
      const option = document.createElement('option');
      option.value = ev.id;
      const start = ev.start?.dateTime ? japanParts(ev.start.dateTime)?.time : '全天';
      option.textContent = start + '　' + (ev.summary || '（未命名）');
      refs.events.append(option);
    });
    refs.events.disabled = !accessToken;
    refs.load.disabled = !accessToken;
    refs.write.disabled = !accessToken;
    const previous = eventLinks[selectedStop?.id || ''];
    if (previous && matches.some(ev => ev.id === previous)) {
      status('這站曾寫入行事曆：請從既有事件選擇並載入，再修改，避免新增重複事件。');
    }
  }
  refs.date.addEventListener('change', () => { editing=null;refs.write.textContent='新增到 Google 行事曆';refreshExisting(); });

  async function api(endpoint, method, body, etag) {
    if (!accessToken) throw new Error('請先連接 Google 行事曆。');
    const headers = {Authorization:'Bearer '+accessToken};
    if (body !== undefined) headers['Content-Type']='application/json';
    if (etag) headers['If-Match']=etag;
    const response = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events'+endpoint,{
      method:method || 'GET', headers, ...(body === undefined?{}:{body:JSON.stringify(body)})
    });
    let result = {};
    try { result = await response.json(); } catch(_) {}
    if (!response.ok) throw new Error('Google Calendar 錯誤 '+response.status+': '+(result.error?.message || response.statusText));
    return result;
  }
  async function refreshEvents() {
    if (!trip) return;
    const until = new Date(trip.endDate+'T00:00:00Z');
    until.setUTCDate(until.getUTCDate()+1);
    const endDate = until.toISOString().slice(0,10);
    const qs = new URLSearchParams({timeMin:trip.startDate+'T00:00:00+09:00',
      timeMax:endDate+'T00:00:00+09:00',timeZone:'Asia/Tokyo',singleEvents:'true',maxResults:'250',showDeleted:'false'});
    const all = [];
    let next = '';
    for(let page=0;page<5;page++){
      if(next)qs.set('pageToken',next);
      const result=await api('?'+qs);
      all.push(...(result.items || []));
      next=result.nextPageToken || '';
      if(!next)break;
    }
    allEvents=all;refreshExisting();
    status('已讀取這趟旅行期間 '+all.length+' 筆事件。只有你明確選擇及送出的事件才會修改。',true);
  }

  async function loadExistingEvent() {
    if (!refs.events.value) {status('請先從既有事件清單選一筆。');return;}
    const event = await api('/'+encodeURIComponent(refs.events.value));
    if (event.eventType && event.eventType!=='default') throw Error('這類特殊事件請直接在 Google 行事曆編輯。');
    if (event.recurrence || event.recurringEventId) throw Error('重複事件請直接在 Google 行事曆編輯，避免改到整個系列。');
    if (event.locked) throw Error('這筆事件被鎖定，請直接在 Google 行事曆處理。');
    if (!event.start?.dateTime || !event.end?.dateTime) {
      throw Error('這是全天或跨日訂房事件，請在 Google 行事曆原頁修改。');
    }
    const start=japanParts(event.start.dateTime),end=japanParts(event.end.dateTime);
    if (!start || !end || start.date!==end.date) throw Error('跨日事件請到 Google 行事曆直接修改。');
    editing=event;
    refs.title.value=event.summary||'';
    refs.date.value=start.date;
    refs.start.value=start.time;
    refs.end.value=end.time;
    refs.location.value=event.location||'';
    refs.note.value=event.description||'';
    refs.write.textContent='修改這筆 Google 事件';
    refs.link.replaceChildren();
    if (event.htmlLink) {
      const a=document.createElement('a');a.href=event.htmlLink;a.target='_blank';a.rel='noopener noreferrer';a.textContent='在 Google 行事曆查看這筆事件 ↗';refs.link.append(a);
    }
    status('已載入「'+(event.summary||'未命名')+'」。儲存會修改這一筆既有事件，不會新增。');
  }
  refs.load.addEventListener('click',async()=>{
    try{await loadExistingEvent();}catch(e){status(e.message);}
  });
  refs.form.addEventListener('submit',async event=>{
    event.preventDefault();
    try{
      const input=formData();
      const action=editing?'更新':'新增';
      if (!accessToken) throw Error('請先連接 Google 行事曆。');
      if (!editing && eventLinks[selectedStop.id]) {
        throw Error('這站曾連結過行事曆事件，請先從既有事件載入，避免重複建立。');
      }
      if (editing) {
        // Fetch the current revision immediately before patching, to avoid silently
        // overwriting another person's or another device's latest changes.
        const current=await api('/'+encodeURIComponent(editing.id));
        if (current.status==='cancelled'||current.locked||current.recurringEventId||current.recurrence)throw Error('事件狀態已變更，請在 Google 行事曆原頁處理。');
        if ((current.attendees||[]).some(a=>!a.self))throw Error('這筆事件有其他受邀人，請到 Google 行事曆修改，確認通知設定。');
        if (current.etag!==editing.etag)throw Error('這筆事件已在別處更新，請重新載入後再修改。');
        if (!window.confirm('確認修改 Google 行事曆上的「'+(current.summary||'未命名')+'」？'))return;
        const updated=await api('/'+encodeURIComponent(editing.id)+'?sendUpdates=none','PATCH',input,current.etag);
        eventLinks[selectedStop.id]=updated.id;localStorage.setItem(linkKey,JSON.stringify(eventLinks));
        editing=updated;
        status('Google 行事曆事件已更新。');
      } else {
        if (!window.confirm('確認新增「'+input.summary+'」到你的 Google 行事曆？請先確認沒有同名預約。'))return;
        const result=await api('?sendUpdates=none','POST',{
          ...input,extendedProperties:{private:{travelJournalId:trip.id,stopId:selectedStop.id}}
        });
        eventLinks[selectedStop.id]=result.id;localStorage.setItem(linkKey,JSON.stringify(eventLinks));
        editing=result;
        refs.write.textContent='修改這筆 Google 事件';
        status('已新增到 Google 行事曆。下次請載入同一事件再修改，避免重複。');
      }
      await refreshEvents();
    }catch(err){status(err.message);}
  });
  refs.client.addEventListener('change', () => {
    const value=refs.client.value.trim();
    if (value) localStorage.setItem(authKey,value);
    else localStorage.removeItem(authKey);
  });
  refs.connect.addEventListener('click',()=>{
    const clientId=refs.client.value.trim();
    if (!/^[0-9a-z_-]+\.apps\.googleusercontent\.com$/i.test(clientId)) {
      status('請輸入 Google Cloud 建立的 OAuth Web Client ID，不能填入 Client Secret。',true);return;
    }
    localStorage.setItem(authKey,clientId);
    if (!window.google?.accounts?.oauth2) {status('Google 登入元件尚未載入。請檢查網路後再按一次。',true);return;}
    tokenClient=window.google.accounts.oauth2.initTokenClient({
      client_id:clientId,
      scope:'https://www.googleapis.com/auth/calendar.events',
      callback:async(response)=>{
        if (response.error || !response.access_token) {
          status('授權未完成：'+(response.error||'未取得存取權杖'),true);return;
        }
        accessToken=response.access_token;
        refs.disconnect.disabled=false;
        refs.write.disabled=false;
        try{await refreshEvents();}
        catch(e){status(e.message,true);}
      }
    });
    // Google access tokens are kept only in memory, never in localStorage.
    tokenClient.requestAccessToken({prompt:'consent'});
  });
  refs.disconnect.addEventListener('click',()=>{
    const old=accessToken; accessToken='';
    if(old && window.google?.accounts?.oauth2)window.google.accounts.oauth2.revoke(old,()=>{});
    allEvents=[];editing=null;
    refs.disconnect.disabled=true;refs.write.disabled=true;
    refs.write.textContent='新增到 Google 行事曆';
    refreshExisting();status('已中斷本次 Google 行事曆連線。',true);
  });
})();
