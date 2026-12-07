(function () {
  'use strict';

  const STATE_KEY = 'fukuoka-guidebook-v1';
  const PREFS_KEY = 'fukuoka-guidebook-preferences-v2';
  const RESERVATION_DEFAULTS = {
    flights: false, hotels: false, rakutenchi: false, daidai: false, yoshizuka: false,
    ikura: false, sushiei: false, gyotosakana: false, sonic: false, teamlab: false
  };
  const HOTEL_KEYS = ['nakasu', 'hakata-tokyu', 'beppu-sky', 'blossom'];
  const HOTEL_NAMES = {
    '中洲住宿區': 'nakasu',
    '博多站周邊': 'hakata-tokyu',
    '別府住宿區': 'beppu-sky',
    '博多站周邊住宿': 'blossom'
  };
  // Public map defaults use nearby stations; specific lodging locations can be entered locally.
  const HOTEL_DEFAULTS = {
    nakasu: '中洲川端駅 福岡',
    'hakata-tokyu': 'JR博多駅 福岡',
    'beppu-sky': '別府駅 大分',
    blossom: '博多駅 筑紫口'
  };
  const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const shortText = (value, max) => typeof value === 'string' ? value.slice(0, max) : '';

  function cleanState(raw, stops) {
    const result = Object.create(null);
    if (!isObject(raw)) return result;
    stops.forEach(stop => {
      const item = raw[stop.id];
      if (!isObject(item)) return;
      const skipped = stop.optional && item.skipped === true;
      const stamp = typeof item.timestamp === 'string' && Number.isFinite(Date.parse(item.timestamp))
        ? new Date(item.timestamp).toISOString() : '';
      result[stop.id] = {
        done: !skipped && item.done === true,
        time: shortText(item.time, 80),
        timestamp: stamp,
        memo: shortText(item.memo, 2000),
        skipped
      };
    });
    return result;
  }

  function cleanPrefs(raw) {
    const result = { dinner: 'primary', hotels: Object.create(null), luggage: Object.create(null),
      reservations: { ...RESERVATION_DEFAULTS } };
    if (!isObject(raw)) return result;
    if (raw.dinner === 'alternate') result.dinner = 'alternate';
    HOTEL_KEYS.forEach(key => { result.hotels[key] = shortText(raw.hotels && raw.hotels[key], 300).trim(); });
    for (let day = 1; day <= 6; day++) result.luggage[day] = shortText(raw.luggage && raw.luggage[day], 500);
    if (isObject(raw.reservations)) Object.keys(RESERVATION_DEFAULTS).forEach(key => {
      if (Object.hasOwn(raw.reservations, key) && typeof raw.reservations[key] === 'boolean') {
        result.reservations[key] = raw.reservations[key];
      }
    });
    return result;
  }

  function reservationOrder(items, prefs) {
    return items.filter(item => !prefs.reservations[item.id])
      .concat(items.filter(item => prefs.reservations[item.id]));
  }

  function importPreferences(raw, current) {
    const imported = cleanPrefs(current);
    if (!isObject(raw)) return imported;
    if (raw.dinner === 'primary' || raw.dinner === 'alternate') imported.dinner = raw.dinner;
    if (isObject(raw.hotels)) HOTEL_KEYS.forEach(key => {
      if (Object.hasOwn(raw.hotels, key) && typeof raw.hotels[key] === 'string') {
        imported.hotels[key] = shortText(raw.hotels[key], 300).trim();
      }
    });
    if (isObject(raw.luggage)) for (let day = 1; day <= 6; day++) {
      if (Object.hasOwn(raw.luggage, day) && typeof raw.luggage[day] === 'string') {
        imported.luggage[day] = shortText(raw.luggage[day], 500);
      }
    }
    if (isObject(raw.reservations)) {
      Object.keys(RESERVATION_DEFAULTS).forEach(key => {
        if (Object.hasOwn(raw.reservations, key) && typeof raw.reservations[key] === 'boolean') {
          imported.reservations[key] = raw.reservations[key];
        }
      });
    }
    return imported;
  }

  function weatherAllows(stop, prefs) {
    const wx = prefs.weather;
    if (!wx) return true;
    return !(stop.id === 'd4-s4' && wx[4] === 'rain') &&
      !(stop.id === 'd6-s2' && wx[6] === 'rain') &&
      !(stop.id === 'd6-s3' && wx[6] === 'clear');
  }

  function isActive(stop, state, prefs) {
    return weatherAllows(stop, prefs) && !(state[stop.id] && state[stop.id].skipped) && (!stop.dinner || stop.dinner === prefs.dinner);
  }

  function daySequence(stops, day, state, prefs) {
    return stops.filter(stop => stop.day === day && isActive(stop, state, prefs));
  }

  function japanDate(date) {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(date);
    const get = type => parts.find(part => part.type === type).value;
    return get('year') + '-' + get('month') + '-' + get('day');
  }

  function routeFor(stop, next, legs, stops) {
    const exact = legs.find(leg => leg.from === stop.id && leg.to === (next ? next.id : null));
    if (exact) return { ...exact };
    const original = legs.find(leg => leg.from === stop.id);
    if (!original) return null;
    if (original.to === (next ? next.id : null)) return { ...original };
    const nextLeg = next && legs.find(leg => leg.from === next.id);
    const incoming = next && legs.find(leg => leg.to === next.id);
    const finalLeg = legs.find(leg => leg.to === null && leg.from.startsWith('d' + stop.day + '-') &&
      (!stops.find(item => item.id === leg.from).dinner || stops.find(item => item.id === leg.from).dinner === stop.dinner));
    const destination = incoming ? incoming.destination : nextLeg ? nextLeg.origin : finalLeg && finalLeg.destination;
    if (!destination) return null;
    return {
      from: stop.id, to: next ? next.id : null, kind: 'mixed', changed: true,
      title: next ? '調整後 → ' + next.name : '調整後 → 今晚飯店',
      origin: original.origin, destination,
      summary: '已依略過加碼或晚餐選擇，更新這一段的起點與終點。',
      steps: ['用下方路線連結確認這一段；選擇實際出發時間，再核對車站、方向與轉乘。'],
      warnings: ['這一段已變更，不沿用原先經過被略過景點的乘車步驟。'],
      sources: [], uncertainty: '調整後的班次、車資與轉乘時間請以地圖及營運單位當日資訊確認。',
      mapReady: true
    };
  }

  function mapLink(leg, prefs) {
    if (!leg || ['flight', 'end'].includes(leg.kind)) return null;
    let hotelCount = 0;
    let unresolved = false;
    function place(value) {
      const key = HOTEL_NAMES[value];
      if (!key) return value;
      hotelCount++;
      const address = hotelLocation(key, prefs);
      if (!address) { unresolved = true; return value; }
      return address;
    }
    const origin = place(leg.origin);
    const destination = place(leg.destination);
    if (unresolved || (!leg.mapReady && !hotelCount)) return null;
    if (!origin || !destination || origin === destination) return null;
    const mode = leg.kind === 'walk' ? 'walking' : leg.kind === 'taxi' ? 'driving' : 'transit';
    const query = new URLSearchParams({ api: '1', origin, destination, travelmode: mode });
    return { href: 'https://www.google.com/maps/dir/?' + query, mode };
  }

  function hotelLocation(key, prefs) {
    return prefs.hotels[key] || HOTEL_DEFAULTS[key] || '';
  }

  const core = { cleanState, cleanPrefs, reservationOrder, importPreferences, isActive, daySequence, japanDate, routeFor, mapLink };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof document === 'undefined') return;

  const rows = Array.from(document.querySelectorAll('.stop-row'));
  const stops = rows.map(row => {
    const label = row.querySelector('.stop-check').getAttribute('aria-label') || '';
    return { id: row.dataset.stopId, day: Number(row.querySelector('.stop-check').dataset.day),
      optional: row.dataset.optional === 'true', dinner: row.dataset.dinner || '',
      name: label.replace(/^(完成|打卡)：/, '').trim(), row };
  });
  const data = window.FUKUOKA_TRANSIT || { legs: [], verifiedAt: '' };
  const dayWeather = { 4: 'clear', 6: 'rain' };
  const weatherKey = 'fukuoka-guidebook:weather:v1';
  try {
    const stored = JSON.parse(localStorage.getItem(weatherKey) || '{}');
    for (const day of [4, 6]) {
      if (stored && ['clear', 'rain'].includes(stored[day])) dayWeather[day] = stored[day];
    }
  } catch (_) {}
  const branchLeg = (from, to, title, origin, destination, steps, sources, mapReady = true) =>
    ({ from, to, title, origin, destination, steps, kind: 'mixed', summary: '晴雨備案・日本時間',
       warnings: [], sources, uncertainty: '請以當日運行和站牌為準。', mapReady, verifiedAt: '2026/12/07' });
  const jr = {label: 'JR 九州市內時刻', url: 'https://www.jrkyushu-timetable.jp/'};
  const ferry = {label: '關門聯絡船', url: 'https://www.kanmon-kisen.co.jp/route/kanmon.html'};
  const bus = (n, file) => ({label: '龜之井巴士 ' + n, url: 'https://kamenoibus.com/scheduled_tt/pdf/202603/' + file + '.pdf'});
  const weatherLegs = [
    branchLeg('d4-s3', 'd4-s5', '不經皿倉山：門司港 → 博多', 'JR 門司港駅', 'JR 博多駅', ['如果還在唐戶，先搭關門聯絡船回門司港，約 5 分鐘。', '從 JR 門司港往博多，有直達班次就不換車；否則依看板在小倉轉乘，不用在八幡下車。'], [ferry, jr]),
    branchLeg('d6-s1', 'd6-s2', '別府站西口① → 鶴見岳', '別府駅西口', '別府ロープウェイ', ['西口① 搭 09:30 的 36 號，09:52 抵纜車站。'], [bus(36, '36e')]),
    branchLeg('d6-s1', 'd6-s3', '別府站東口⑤ → 血池地獄', '別府駅東口', '血の池地獄', ['東口⑤ 搭 10:18 的 26／26A，10:48 抵血池。'], [bus('26／26A', '26e')]),
    branchLeg('d6-s2', 'd6-s4', '鶴見岳 → 別府站西口 → 鐵輪', '別府ロープウェイ', '地獄蒸し工房 鉄輪', ['11:20 從纜車站搭車，11:43 抵別府站西口。', '西口③ 搭 12:15 的 7 號，12:32 抵鐵輪②。'], [bus(36, '36e'), bus(7, '7e')]),
    branchLeg('d6-s4', 'd6-s7', '鐵輪① → 別府站西口 → Sonic', '鉄輪バス停', '別府駅西口', ['鐵輪① 搭車頭顯示 5 號的 14:58 班，15:14 下車。', '取行李後搭 16:18 Sonic 自由席；沒搭上可改 16:52。'], [bus(5, '5-41e'), jr])
  ];
  const storageStatus = document.getElementById('storage-status');
  const offlineStatus = document.getElementById('offline-status');
  let storageProblem = '';
  function readStored(key) {
    try { return JSON.parse(localStorage.getItem(key) || '{}'); }
    catch (error) {
      storageProblem = '無法讀取這部裝置的保存資料。原資料未覆寫；請先匯出目前備註備份。';
      return {};
    }
  }
  let state = cleanState(readStored(STATE_KEY), stops);
  let prefs = cleanPrefs(readStored(PREFS_KEY));
  let storageBlocked = Boolean(storageProblem);
  const reservationList = document.querySelector('.book-list');
  const reservations = Array.from(document.querySelectorAll('.reservation-item')).map(row => ({
    id: row.dataset.reservation, row, check: row.querySelector('.reservation-check'),
    badge: row.querySelector('.reservation-status'),
    originalStatus: row.querySelector('.reservation-status').textContent,
    originalBadgeClass: row.querySelector('.reservation-status').className
  }));

  function status(message, error) {
    storageStatus.textContent = message;
    storageStatus.dataset.state = error ? 'error' : 'saved';
  }
  function save() {
    if (storageBlocked) { status(storageProblem, true); return false; }
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
      status('勾選與個人備註已保存在這部裝置；可匯出備份帶到另一部手機。', false);
      return true;
    } catch (error) {
      status('目前變更只保留在這個頁面，尚未保存到裝置。請按「備註備份」下載後再關閉。', true);
      return false;
    }
  }
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function externalLink(label, href) {
    const a = element('a', '', label);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  }
  function checkTime(item) {
    if (!item.done) return '';
    if (!item.timestamp) return item.time ? '已打卡 ' + item.time : '已打卡';
    return '已打卡 ' + new Intl.DateTimeFormat('zh-TW', {
      timeZone: 'Asia/Tokyo', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false
    }).format(new Date(item.timestamp)) + '（日本）';
  }
  function renderReservations() {
    reservations.forEach(item => {
      const complete = prefs.reservations[item.id] === true;
      item.check.checked = complete;
      item.row.classList.toggle('is-complete', complete);
      item.badge.textContent = complete ? '✓ 已處理' : item.originalStatus;
      item.badge.className = complete ? 'reservation-status booked-badge' : item.originalBadgeClass;
    });
    const ordered = reservationOrder(reservations, prefs);
    if (ordered.some((item, index) => reservationList.children[index] !== item.row)) {
      ordered.forEach(item => reservationList.append(item.row));
    }
    const done = reservations.filter(item => prefs.reservations[item.id]).length;
    const progress = document.getElementById('reservation-progress');
    if (progress) progress.textContent = '待處理 ' + (reservations.length - done) + ' 項 · 已處理 ' + done + ' 項';
  }
  function applyRows() {
    stops.forEach(stop => {
      const item = state[stop.id] || {};
      const row = stop.row;
      row.hidden = !weatherAllows(stop, { weather: dayWeather }) || Boolean(stop.dinner && stop.dinner !== prefs.dinner);
      row.classList.toggle('done', item.done === true);
      row.classList.toggle('is-skipped', item.skipped === true);
      const check = row.querySelector('.stop-check');
      check.checked = item.done === true;
      check.disabled = item.skipped === true;
      const time = row.querySelector('.check-time');
      if (time) time.textContent = item.skipped ? '本次略過' : checkTime(item);
      const memo = row.querySelector('.stop-memo');
      memo.maxLength = 2000;
      if (document.activeElement !== memo) memo.value = item.memo || '';
      let printMemo = row.querySelector('.print-memo');
      if (!printMemo) { printMemo = element('p', 'print-memo'); memo.after(printMemo); }
      printMemo.textContent = item.memo ? '個人備註：' + item.memo : '';
      const skip = row.querySelector('.skip-button');
      if (skip) {
        skip.textContent = item.skipped ? '恢復這一站' : '略過加碼';
        skip.setAttribute('aria-pressed', String(item.skipped === true));
        skip.setAttribute('aria-label', (item.skipped ? '恢復：' : '略過：') + stop.name);
      }
    });
    document.getElementById('dinner-choice').value = prefs.dinner;
  }
  function renderProgress() {
    document.querySelectorAll('.day-progress').forEach(bar => {
      const sequence = daySequence(stops, Number(bar.dataset.day), state, { ...prefs, weather: dayWeather });
      const done = sequence.filter(stop => state[stop.id] && state[stop.id].done).length;
      bar.querySelector('.done-count').textContent = done;
      bar.querySelector('.total-count').textContent = sequence.length;
      const fill = bar.querySelector('.progress-fill');
      fill.style.width = (sequence.length ? Math.round(done * 100 / sequence.length) : 0) + '%';
      const track = bar.querySelector('.progress-bar');
      track.setAttribute('role', 'progressbar');
      track.setAttribute('aria-label', '第' + bar.dataset.day + '天完成進度');
      track.setAttribute('aria-valuemin', '0');
      track.setAttribute('aria-valuemax', String(sequence.length));
      track.setAttribute('aria-valuenow', String(done));
    });
  }
  function renderLegs() {
    for (let day = 1; day <= 7; day++) {
      const sequence = daySequence(stops, day, state, { ...prefs, weather: dayWeather });
      stops.filter(stop => stop.day === day).forEach(stop => {
        const host = stop.row.querySelector('.leg-host');
        const wasOpen = Boolean(host.querySelector('details[open]'));
        host.replaceChildren();
        const index = sequence.findIndex(item => item.id === stop.id);
        if (index === -1) {
          if (state[stop.id] && state[stop.id].skipped) host.append(element('p', 'leg-meta', '已略過；上一站的交通已改接下一個保留的地點。'));
          return;
        }
        const leg = routeFor(stop, sequence[index + 1], [...weatherLegs, ...data.legs], stops);
        if (!leg) { host.append(element('p', 'leg-warning', '交通資料尚未載入，請重新連線開啟手冊。')); return; }
        const details = element('details', 'leg-details');
        details.open = wasOpen;
        details.dataset.from = stop.id;
        details.dataset.to = leg.to || 'end';
        details.append(element('summary', '', leg.title));
        details.append(element('p', '', leg.summary));
        if (leg.steps.length) {
          const list = element('ol', 'leg-steps');
          leg.steps.forEach(text => list.append(element('li', '', text)));
          details.append(list);
        }
        leg.warnings.forEach(text => details.append(element('p', 'leg-warning', text)));
        const map = mapLink(leg, prefs);
        if (map) {
          const links = element('div', 'leg-links');
          links.append(externalLink(map.mode === 'walking' ? '開啟這一段步行路線 ↗' : map.mode === 'driving' ? '查看這一段車程 ↗' : '開啟這一段大眾運輸 ↗', map.href));
          details.append(links);
          details.append(element('p', 'leg-meta', '起點：' + new URL(map.href).searchParams.get('origin') + ' → 終點：' + new URL(map.href).searchParams.get('destination')));
        } else if (leg.from === 'd4-s1') {
          const transfer = element('div', 'leg-links');
          const parts = [
            { from: 'hotel-bag-1', kind: 'walk', origin: leg.origin, destination: '中洲住宿區', mapReady: true },
            { from: 'hotel-bag-2', kind: 'subway', origin: '中洲住宿區', destination: '博多站周邊', mapReady: true }
          ];
          parts.forEach((part, i) => {
            const link = mapLink(part, prefs);
            if (link) transfer.append(externalLink(i ? '再前往博多站周邊' : '先回中洲飯店取行李', link.href));
          });
          details.append(transfer);
        } else if (leg.kind !== 'end' && (HOTEL_NAMES[leg.origin] || HOTEL_NAMES[leg.destination])) {
          details.append(element('p', 'leg-meta', '請在「今晚住宿／行李」填入飯店正式名稱或地址，再啟用這段導航。'));
        }
        let uncertainty = leg.uncertainty;
        const hotelKeys = [HOTEL_NAMES[leg.origin], HOTEL_NAMES[leg.destination]].filter(Boolean);
        if (hotelKeys.length && hotelKeys.every(key => hotelLocation(key, prefs))) {
          const customized = hotelKeys.some(key => prefs.hotels[key] && prefs.hotels[key] !== HOTEL_DEFAULTS[key]);
          const addressNote = customized
            ? '導航採用你在本機填入的飯店名稱／地址；若更換住宿，請重新確認出口與步行路線。'
            : '飯店地址已依你提供的住宿連結及官方網站核對（2026/11/29）。';
          uncertainty = uncertainty.replace('飯店正式名稱、分店與地址待依訂房憑證核對；不提供猜測定位。', addressNote);
        }
        if (uncertainty) details.append(element('p', 'leg-meta', uncertainty));
        if (leg.sources.length) {
          const sources = element('div', 'leg-links leg-sources');
          leg.sources.forEach(source => sources.append(externalLink(source.label + ' ↗', source.url)));
          details.append(sources);
          details.append(element('p', 'leg-meta', '資料查核：' + (leg.verifiedAt || data.verifiedAt) + '；實際班次與運行請看官方當日資訊。'));
        }
        host.append(details);
      });
    }
  }
  function applyPreferences() {
    document.querySelectorAll('.hotel-address').forEach(input => { input.value = hotelLocation(input.dataset.hotel, prefs); });
    document.querySelectorAll('.luggage-note').forEach(input => { input.value = prefs.luggage[input.dataset.day] || ''; });
  }
  function refresh() { applyRows(); renderProgress(); renderLegs(); renderReservations(); }

  reservations.forEach(item => item.check.addEventListener('change', () => {
    prefs.reservations[item.id] = item.check.checked;
    save(); renderReservations();
    // Keep keyboard focus on the same control after its row moves.
    item.check.focus({ preventScroll: true });
  }));

  stops.forEach(stop => {
    stop.row.querySelector('.stop-check').addEventListener('change', event => {
      const item = state[stop.id] || {};
      item.done = event.target.checked;
      item.timestamp = item.done ? new Date().toISOString() : '';
      item.time = '';
      state[stop.id] = item;
      save(); applyRows(); renderProgress();
    });
    stop.row.querySelector('.stop-memo').addEventListener('input', event => {
      state[stop.id] = { ...state[stop.id], memo: event.target.value };
      save();
      stop.row.querySelector('.print-memo').textContent = event.target.value ? '個人備註：' + event.target.value : '';
    });
    const skip = stop.row.querySelector('.skip-button');
    if (skip) skip.addEventListener('click', () => {
      const item = state[stop.id] || {};
      item.skipped = !item.skipped;
      if (item.skipped) { item.done = false; item.timestamp = ''; item.time = ''; }
      state[stop.id] = item;
      save(); refresh();
    });
  });
  document.getElementById('dinner-choice').addEventListener('change', event => {
    prefs.dinner = event.target.value === 'alternate' ? 'alternate' : 'primary';
    save(); refresh();
  });
  document.querySelectorAll('.hotel-address').forEach(input => input.addEventListener('change', () => {
    prefs.hotels[input.dataset.hotel] = input.value.trim();
    save(); applyPreferences(); renderLegs();
  }));
  document.querySelectorAll('.luggage-note').forEach(input => input.addEventListener('input', () => {
    prefs.luggage[input.dataset.day] = input.value;
    save();
  }));

  document.getElementById('export-notes').addEventListener('click', () => {
    const payload = { format: 'fukuoka-guidebook', version: 2, trip: '2026-12-08',
      exportedAt: new Date().toISOString(), stops: state, preferences: prefs };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = element('a');
    link.href = url; link.download = 'fukuoka-notes-' + japanDate(new Date()) + '.json';
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    status('備份已準備下載，包含預訂提醒勾選、打卡、個人備註、住宿與行李設定。請確認檔案已下載完成。', false);
  });
  const importFile = document.getElementById('import-file');
  document.getElementById('import-notes').addEventListener('click', () => importFile.click());
  importFile.addEventListener('change', async () => {
    const file = importFile.files[0];
    if (!file) return;
    try {
      if (file.size > 1024 * 1024) throw new Error('檔案太大，請選擇本手冊匯出的備份。');
      const payload = JSON.parse(await file.text());
      const modern = isObject(payload) && payload.format === 'fukuoka-guidebook';
      if (modern && (payload.trip !== '2026-12-08' || payload.version !== 2)) throw new Error('這不是本次福岡之旅的相容備份。');
      const raw = modern ? payload.stops : payload;
      if (!isObject(raw) || (!modern && !stops.some(stop => isObject(raw[stop.id])))) throw new Error('找不到可匯入的福岡行程資料。');
      const imported = cleanState(raw, stops);
      state = Object.assign(Object.create(null), state, imported);
      if (modern) prefs = importPreferences(payload.preferences, prefs);
      storageBlocked = false;
      const saved = save();
      applyPreferences(); refresh();
      if (saved) status('已匯入備註與打卡；同一站使用備份內容，其餘站保留。', false);
    } catch (error) { status('匯入失敗：' + (error.message || '檔案格式不正確。'), true); }
    finally { importFile.value = ''; }
  });

  function updateToday() {
    const date = japanDate(new Date());
    const day = date >= '2026-12-08' && date <= '2026-12-14' ? Number(date.slice(-2)) - 7 : 0;
    document.querySelectorAll('.day-chapter').forEach(section => {
      const today = section.id === 'day-' + day;
      section.classList.toggle('today', today);
      const tag = section.querySelector('.today-tag');
      if (tag) tag.hidden = !today;
    });
    document.querySelectorAll('.day-nav-link').forEach(link => {
      if (link.getAttribute('href') === '#day-' + day) link.setAttribute('aria-current', 'date');
      else link.removeAttribute('aria-current');
    });
    const banner = document.getElementById('today-banner');
    banner.hidden = !day;
    if (day) banner.textContent = '今天是 Day ' + day + '（日本時間 12/' + (day + 7) + '）';
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) updateToday(); });
  setInterval(updateToday, 60000);

  function askWorker(worker, type) {
    return new Promise((resolve, reject) => {
      const channel = new MessageChannel();
      const timer = setTimeout(() => { channel.port1.close(); reject(new Error('保存逾時，請在網路穩定時重試。')); }, 20000);
      channel.port1.onmessage = event => { clearTimeout(timer); channel.port1.close(); resolve(event.data); };
      worker.postMessage({ type }, [channel.port2]);
    });
  }
  const offlineButton = document.getElementById('save-offline');
  offlineButton.addEventListener('click', async () => {
    if (!('serviceWorker' in navigator)) {
      offlineStatus.textContent = '這個瀏覽器不支援離線保存；可使用「列印手冊」另存 PDF。';
      return;
    }
    offlineButton.disabled = true;
    offlineStatus.textContent = '正在保存行程、照片與交通說明……';
    try {
      const registration = await navigator.serviceWorker.register('./sw.js');
      const ready = await Promise.race([
        navigator.serviceWorker.ready,
        new Promise((_, reject) => setTimeout(() => reject(new Error('離線功能尚未準備好，請稍後重試。')), 20000))
      ]);
      const result = await askWorker(registration.active || ready.active, 'CACHE_TRIP');
      if (!result || !result.ok) throw new Error(result && result.error || '保存失敗。');
      offlineStatus.textContent = '離線手冊已保存。斷網可看行程、照片、交通與備註；地圖導航、最新班次仍需網路。';
    } catch (error) { offlineStatus.textContent = '尚未完成離線保存：' + error.message; }
    finally { offlineButton.disabled = false; }
  });
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistration('./').then(async registration => {
      if (!registration || !registration.active) return;
      const result = await askWorker(registration.active, 'GET_CACHE_STATUS');
      if (result && result.ok && result.saved) offlineStatus.textContent = '這部裝置已有離線手冊；出發前可再按「離線保存」更新。地圖與即時資訊需網路。';
    }).catch(() => {});
  }

  let printDetails = [];
  window.addEventListener('beforeprint', () => {
    printDetails = Array.from(document.querySelectorAll('.leg-details, .stay-note')).map(node => [node, node.open]);
    printDetails.forEach(([node]) => { node.open = true; });
  });
  window.addEventListener('afterprint', () => { printDetails.forEach(([node, open]) => { node.open = open; }); });
  document.getElementById('print-guide').addEventListener('click', () => window.print());

  function renderWeather() {
    document.querySelectorAll('[data-weather-day]').forEach(node => {
      node.hidden = dayWeather[node.dataset.weatherDay] !== node.dataset.weatherShow;
    });
    document.querySelectorAll('[data-weather-choice]').forEach(node => {
      node.value = dayWeather[node.dataset.weatherChoice];
    });
  }
  document.querySelectorAll('[data-weather-choice]').forEach(node => node.addEventListener('change', () => {
    if (!['clear', 'rain'].includes(node.value)) return;
    dayWeather[node.dataset.weatherChoice] = node.value;
    try { localStorage.setItem(weatherKey, JSON.stringify(dayWeather)); } catch (_) {}
    renderWeather(); refresh();
  }));
  renderWeather(); applyPreferences(); refresh(); updateToday();
  if (storageProblem) status(storageProblem, true);
})();
