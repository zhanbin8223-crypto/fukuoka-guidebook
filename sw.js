/* Offline snapshot for this guidebook only. Bump VERSION when assets change. */
'use strict';

const VERSION = '2026-12-12-beppu-local-walks-v1';
const SCOPE_URL = new URL(self.registration.scope);
const CACHE_PREFIX = `fukuoka-guidebook-offline:${SCOPE_URL.pathname}:`;
const CACHE_NAME = `${CACHE_PREFIX}${VERSION}`;
const ASSET_URLS = [
  './index.html',
  './travel.html',
  './guidebook.css',
  './guidebook.js',
  './transit-data.js',
  './assets/photos/01.jpg',
  './assets/photos/02.jpg',
  './assets/photos/03.jpg',
  './assets/photos/04.jpg',
  './assets/photos/05.jpg',
  './assets/photos/06.jpg',
  './assets/photos/07.jpg',
  './assets/photos/08.jpg',
  './assets/photos/09.jpg',
  './assets/photos/10.jpg',
].map(path => new URL(path, SCOPE_URL).href);
const INDEX_URL = ASSET_URLS[0];

let pendingSave = null;

function saveTrip() {
  // Reuse an in-flight save, including one started by installation.
  if (!pendingSave) {
    pendingSave = (async () => {
      const cache = await caches.open(CACHE_NAME);
      // addAll rejects if any asset fails; it commits the set atomically.
      // Reload bypasses a stale HTTP-cache copy without caching external URLs.
      await cache.addAll(ASSET_URLS.map(url => new Request(url, {
        cache: 'reload',
        credentials: 'same-origin',
      })));
      return { ok: true, version: VERSION };
    })().finally(() => {
      pendingSave = null;
    });
  }
  return pendingSave;
}

async function getCacheStatus() {
  if (!await caches.has(CACHE_NAME)) {
    return { ok: true, version: VERSION, saved: false };
  }
  const cache = await caches.open(CACHE_NAME);
  const responses = await Promise.all(ASSET_URLS.map(url => cache.match(url)));
  return {
    ok: true,
    version: VERSION,
    saved: responses.every(response => Boolean(response && response.ok)),
  };
}

self.addEventListener('install', event => {
  event.waitUntil(saveTrip().then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function offlineResponse(request) {
  try {
    const cache = await caches.open(CACHE_NAME);
    const url = new URL(request.url);
    // /fukuoka-guidebook/ and its query variants use the saved index.html.
    if (url.pathname === SCOPE_URL.pathname || url.pathname === new URL(INDEX_URL).pathname) {
      return await cache.match(INDEX_URL);
    }
    return await cache.match(request, { ignoreSearch: true });
  } catch (_) {
    return undefined;
  }
}

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) return response;
    return await offlineResponse(request) || response;
  } catch (_) {
    return await offlineResponse(request) || Response.error();
  }
  // Successful network responses deliberately do not overwrite individual
  // cached assets. Only saveTrip replaces the complete offline snapshot.
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== SCOPE_URL.origin || !url.pathname.startsWith(SCOPE_URL.pathname)) return;
  event.respondWith(networkFirst(request));
});

self.addEventListener('message', event => {
  const type = event.data && event.data.type;
  const port = event.ports && event.ports[0];
  if (!port || (type !== 'CACHE_TRIP' && type !== 'GET_CACHE_STATUS')) return;

  event.waitUntil((async () => {
    let reply;
    try {
      reply = type === 'CACHE_TRIP' ? await saveTrip() : await getCacheStatus();
    } catch (error) {
      reply = {
        ok: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
    port.postMessage(reply);
  })());
});
