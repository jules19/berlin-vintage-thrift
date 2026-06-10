/* Berlin Vintage Walks — app logic */
(function () {
  'use strict';

  var D = window.WALK_DATA;
  // localStorage override exists for hermetic testing (see research/NOTES.md)
  var TILE_BASE = localStorage.getItem('bvw-tile-base') || 'https://tile.openstreetmap.org';
  var TILE_URL = TILE_BASE + '/{z}/{x}/{y}.png';
  var AVG_TILE_KB = 16; // realistic OSM average for streets at z13-17

  /* ---------- state ---------- */
  var state = {
    cluster: localStorage.getItem('bvw-cluster') || D.clusters[0].id,
    visited: JSON.parse(localStorage.getItem('bvw-visited') || '{}'),
    downloaded: JSON.parse(localStorage.getItem('bvw-downloaded') || '{}')
  };
  function saveVisited() { localStorage.setItem('bvw-visited', JSON.stringify(state.visited)); }
  function cluster() { return D.clusters.find(function (c) { return c.id === state.cluster; }); }

  /* ---------- helpers ---------- */
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  var KIND_ICON = { shop: '🛍', kilo: '⚖️', charity: '♻️', market: '🎪', story: '📖', food: '☕', resale: '💎' };
  function kindIcon(k) { return KIND_ICON[k] || '📍'; }

  function mapsLink(stop) {
    // Apple Maps deep link works in Safari/iOS standalone; Google fallback via same URL on others
    return 'https://maps.apple.com/?q=' + encodeURIComponent(stop.name + ', ' + stop.address + ', Berlin')
      + '&ll=' + stop.lat + ',' + stop.lng;
  }

  /* ---------- tabs ---------- */
  var tabs = document.querySelectorAll('#tabbar .tab');
  var screens = document.querySelectorAll('.screen');
  var chipRow = document.getElementById('cluster-chips');
  function showScreen(id) {
    screens.forEach(function (s) { s.hidden = (s.id !== id); });
    tabs.forEach(function (t) { t.classList.toggle('active', t.dataset.screen === id); });
    var scr = document.getElementById(id);
    document.getElementById('screen-title').textContent = scr.dataset.title || 'Berlin Vintage Walks';
    chipRow.hidden = !(id === 'screen-map' || id === 'screen-walks');
    if (id === 'screen-map' && map) setTimeout(function () { map.invalidateSize(); }, 60);
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function () { showScreen(t.dataset.screen); });
  });

  /* ---------- cluster chips ---------- */
  function renderChips() {
    chipRow.innerHTML = '';
    D.clusters.forEach(function (c) {
      var chip = el('button', 'chip' + (c.id === state.cluster ? ' active' : ''), esc(c.shortName || c.name));
      if (c.id === state.cluster) chip.style.background = c.color;
      chip.addEventListener('click', function () {
        state.cluster = c.id;
        localStorage.setItem('bvw-cluster', c.id);
        renderChips(); renderMap(); renderWalks(); fitCluster();
      });
      chipRow.appendChild(chip);
    });
  }

  /* ---------- map ---------- */
  var map = null, layerGroup = null;
  function initMap() {
    map = L.map('map', { zoomControl: false, attributionControl: true })
      .setView([52.507, 13.42], 12);
    L.tileLayer(TILE_URL, {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    layerGroup = L.layerGroup().addTo(map);

    document.getElementById('btn-fit').addEventListener('click', fitCluster);
    document.getElementById('btn-locate').addEventListener('click', function () {
      map.locate({ setView: true, maxZoom: 16 });
    });
    map.on('locationfound', function (e) {
      L.circleMarker(e.latlng, { radius: 8, color: '#4a90d9', fillColor: '#4a90d9', fillOpacity: .8 }).addTo(layerGroup);
    });
  }

  function pinHtml(stop, idx, color) {
    var visited = state.visited[stop.id];
    var label = stop.kind === 'story' ? '★' : String(idx);
    return '<div class="pin kind-' + esc(stop.kind) + (visited ? ' visited' : '') +
      (stop.gem ? ' gem' : '') + '" style="background:' + color + '">' + label + '</div>';
  }

  function renderMap() {
    if (!map) return;
    layerGroup.clearLayers();
    var c = cluster();
    // walking route
    if (c.route && c.route.length > 1) {
      L.polyline(c.route, { color: c.color, weight: 4, opacity: .55 }).addTo(layerGroup);
    }
    // transit connector hints to other clusters
    (D.transitLegs || []).forEach(function (t) {
      if (t.fromCluster === c.id || t.toCluster === c.id) {
        L.polyline(t.line, { color: '#8a7fae', weight: 2.5, opacity: .5, dashArray: '2 8' }).addTo(layerGroup);
      }
    });
    var shopIdx = 0;
    c.stops.forEach(function (stop) {
      if (stop.kind !== 'story') shopIdx++;
      var icon = L.divIcon({
        className: '', html: pinHtml(stop, shopIdx, c.color),
        iconSize: [28, 28], iconAnchor: [14, 26]
      });
      L.marker([stop.lat, stop.lng], { icon: icon })
        .addTo(layerGroup)
        .on('click', function () { openSheet(stop, c); });
    });
    renderLegend(c);
  }

  function renderLegend(c) {
    var lg = document.getElementById('map-legend');
    lg.innerHTML = '<div class="lg"><span class="dot" style="background:' + c.color + '"></span><b>' +
      esc(c.name) + '</b></div>' +
      '<div>' + esc(c.distanceKm) + ' · ' + c.stops.filter(function (s) { return s.kind !== 'story'; }).length +
      ' stops · ★ story · ✨ gem</div>' +
      '<div>' + esc(c.start.station) + ' → ' + esc(c.end.station) + '</div>';
  }

  function fitCluster() {
    var c = cluster();
    var pts = c.stops.map(function (s) { return [s.lat, s.lng]; });
    if (pts.length) map.fitBounds(pts, { padding: [40, 40], maxZoom: 16 });
  }

  /* ---------- bottom sheet ---------- */
  var sheet = document.getElementById('sheet');
  var backdrop = document.getElementById('sheet-backdrop');
  var sheetContent = document.getElementById('sheet-content');
  function openSheet(stop, c) {
    var visited = !!state.visited[stop.id];
    var html = '';
    html += '<div class="muted small">' + kindIcon(stop.kind) + ' ' + esc(stop.kindLabel || stop.kind) +
      (stop.price ? ' · ' + esc(stop.price) : '') +
      (stop.gem ? ' · ✨ lesser-known gem' : '') + '</div>';
    html += '<h2>' + esc(stop.name) + '</h2>';
    if (stop.address) html += '<div class="addr">' + esc(stop.address) + '</div>';
    if (stop.hours) html += '<div class="hours">🕐 ' + esc(stop.hours) +
      (stop.hoursNote ? '<br><span class="small">' + esc(stop.hoursNote) + '</span>' : '') + '</div>';
    html += '<div class="desc">' + stop.desc + '</div>';
    if (stop.tip) html += '<div class="tip">💡 <b>Insider:</b> ' + stop.tip + '</div>';
    if (stop.story) html += '<div class="story-block">📖 ' + stop.story + '</div>';
    if (stop.status) html += '<div class="muted small">Verified: ' + esc(stop.status) + '. Hours are approximate — re-check must-visits the week of your trip.</div>';
    html += '<div class="sheet-actions">';
    if (stop.kind !== 'story') {
      html += '<button class="btn ' + (visited ? 'done' : 'primary') + '" id="btn-visited">' +
        (visited ? '✓ Visited' : 'Mark visited') + '</button>';
    }
    html += '<a class="btn" id="btn-nav" target="_blank" rel="noopener" href="' + mapsLink(stop) + '">Navigate ↗</a>';
    html += '</div>';
    sheetContent.innerHTML = html;
    sheet.hidden = false; backdrop.hidden = false;
    var bv = document.getElementById('btn-visited');
    if (bv) bv.addEventListener('click', function () {
      state.visited[stop.id] = !state.visited[stop.id];
      if (!state.visited[stop.id]) delete state.visited[stop.id];
      saveVisited(); renderMap(); renderWalks();
      openSheet(stop, c);
    });
  }
  function closeSheet() { sheet.hidden = true; backdrop.hidden = true; }
  backdrop.addEventListener('click', closeSheet);
  document.getElementById('sheet-handle').addEventListener('click', closeSheet);
  var touchY = null;
  sheet.addEventListener('touchstart', function (e) { touchY = e.touches[0].clientY; }, { passive: true });
  sheet.addEventListener('touchend', function (e) {
    if (touchY !== null && e.changedTouches[0].clientY - touchY > 70 &&
        sheetContent.scrollTop <= 0) closeSheet();
    touchY = null;
  }, { passive: true });

  /* ---------- walks screen ---------- */
  function visitedChip(c) {
    var visitable = c.stops.filter(function (s) { return s.kind !== 'story'; });
    var done = visitable.filter(function (s) { return state.visited[s.id]; }).length;
    if (!done) return '';
    return '<span class="tagchip" style="color:var(--green)">✓ ' + done + '/' + visitable.length + ' visited</span>';
  }
  function renderWalks() {
    var box = document.getElementById('walks-list');
    box.innerHTML = '';
    var c = cluster();
    var head = el('div', 'card');
    head.innerHTML = '<div class="walk-head"><span class="walk-dot" style="background:' + c.color + '"></span>' +
      '<h2>' + esc(c.name) + '</h2></div>' +
      '<div class="muted">' + c.summary + '</div>' +
      '<div class="walk-meta">' +
      '<span class="tagchip">🚶 ' + esc(c.distanceKm) + '</span>' +
      '<span class="tagchip">⏱ ' + esc(c.timeHint) + '</span>' +
      '<span class="tagchip">🚇 ' + esc(c.start.station) + ' → ' + esc(c.end.station) + '</span>' +
      visitedChip(c) +
      '</div>' +
      (c.sundayNote ? '<div class="tip" style="margin-top:10px">📅 ' + c.sundayNote + '</div>' : '');
    box.appendChild(head);

    var list = el('div', 'card');
    var shopIdx = 0;
    c.stops.forEach(function (stop) {
      if (stop.kind !== 'story') shopIdx++;
      var row = el('div', 'stop-row' + (state.visited[stop.id] ? ' visited' : ''));
      var label = stop.kind === 'story' ? '★' : String(shopIdx);
      row.innerHTML =
        '<div class="stop-num" style="background:' + c.color + '">' + label + '</div>' +
        '<div><div class="stop-name">' + esc(stop.name) + (stop.gem ? ' ✨' : '') + '</div>' +
        '<div class="stop-sub"><span class="kind-icon">' + kindIcon(stop.kind) + '</span>' +
        esc(stop.kindLabel || stop.kind) +
        (stop.walkNote ? ' · ' + esc(stop.walkNote) : '') + '</div></div>';
      row.addEventListener('click', function () { openSheet(stop, c); });
      list.appendChild(row);
    });
    box.appendChild(list);

    var go = el('button', 'linkish', 'Show this walk on the map →');
    go.addEventListener('click', function () { showScreen('screen-map'); fitCluster(); });
    box.appendChild(go);
  }

  /* ---------- day planner ---------- */
  function renderDays() {
    var box = document.getElementById('days-list');
    box.innerHTML = '';
    var intro = el('div', 'card');
    intro.innerHTML = '<h2>Which day, which walk?</h2><div class="muted">' + D.dayPlannerIntro + '</div>';
    box.appendChild(intro);
    D.dayPlanner.forEach(function (d) {
      var card = el('div', 'card day-card');
      card.innerHTML = '<h3 class="day-name">' + esc(d.day) + '</h3>' +
        '<div class="muted">' + d.headline + '</div>' +
        '<ul>' + d.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>';
      box.appendChild(card);
    });
  }

  /* ---------- guide / stories ---------- */
  function renderGuide() {
    var box = document.getElementById('guide-list');
    box.innerHTML = '';
    var intro = el('div', 'card story-card');
    intro.innerHTML = '<h2>' + esc(D.guideIntro.title) + '</h2><p>' + D.guideIntro.text + '</p>';
    box.appendChild(intro);
    D.stories.forEach(function (s) {
      var card = el('div', 'card story-card');
      card.innerHTML = '<h3>' + esc(s.title) + '</h3><p>' + s.text + '</p>' +
        (s.where ? '<div class="muted small where">📍 ' + esc(s.where) + '</div>' : '');
      box.appendChild(card);
    });
  }

  /* ---------- more / offline ---------- */
  function tileRange(bounds, z) {
    function lon2x(lon) { return Math.floor((lon + 180) / 360 * Math.pow(2, z)); }
    function lat2y(lat) {
      var r = lat * Math.PI / 180;
      return Math.floor((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * Math.pow(2, z));
    }
    return { x0: lon2x(bounds.w), x1: lon2x(bounds.e), y0: lat2y(bounds.n), y1: lat2y(bounds.s) };
  }
  function clusterBounds(c) {
    var lats = c.stops.map(function (s) { return s.lat; });
    var lngs = c.stops.map(function (s) { return s.lng; });
    var pad = 0.004; // ~400m breathing room
    return {
      n: Math.max.apply(null, lats) + pad, s: Math.min.apply(null, lats) - pad,
      e: Math.max.apply(null, lngs) + pad, w: Math.min.apply(null, lngs) - pad
    };
  }
  function tileList(c) {
    var urls = [];
    var b = clusterBounds(c);
    for (var z = 13; z <= 17; z++) {
      var r = tileRange(b, z);
      for (var x = r.x0; x <= r.x1; x++) for (var y = r.y0; y <= r.y1; y++) {
        urls.push(TILE_BASE + '/' + z + '/' + x + '/' + y + '.png');
      }
    }
    return urls;
  }
  function cityTileList() {
    var b = { n: 52.560, s: 52.455, e: 13.50, w: 13.32 }; // central Berlin
    var urls = [];
    for (var z = 10; z <= 12; z++) {
      var r = tileRange(b, z);
      for (var x = r.x0; x <= r.x1; x++) for (var y = r.y0; y <= r.y1; y++) {
        urls.push(TILE_BASE + '/' + z + '/' + x + '/' + y + '.png');
      }
    }
    return urls;
  }

  function downloadTiles(urls, onProgress) {
    var i = 0, done = 0, failed = 0, POOL = 6;
    return new Promise(function (resolve) {
      function next() {
        if (i >= urls.length) { if (done + failed >= urls.length) resolve({ done: done, failed: failed }); return; }
        var url = urls[i++];
        // no-cors: opaque response; the service worker caches it in its fetch handler
        fetch(url, { mode: 'no-cors' }).then(function () { done++; }).catch(function () { failed++; })
          .finally(function () { onProgress(done + failed, urls.length); next(); });
      }
      for (var k = 0; k < POOL; k++) next();
    });
  }

  function renderMore() {
    var box = document.getElementById('more-content');
    box.innerHTML = '';

    var off = el('div', 'card');
    off.innerHTML = '<h2>Take the maps offline</h2>' +
      '<div class="muted">Download map tiles for each walk over Wi-Fi before you fly. ' +
      'The guide itself (stories, addresses, tips) already works offline once you have opened the app once. ' +
      'Tiles are kept even when the app updates.</div>';
    var cityUrls = cityTileList();
    var cityRow = el('div', 'dl-row');
    cityRow.innerHTML = '<div class="dl-info"><b>Berlin overview</b> <span class="muted small">(zoomed-out city map)</span>' +
      '<div class="muted small">' + cityUrls.length + ' tiles · ~' + Math.round(cityUrls.length * AVG_TILE_KB / 1024 * 10) / 10 + ' MB</div>' +
      '<div class="progress"><div id="prog-city"></div></div></div>' +
      '<button class="btn mini primary" id="dl-city">' + (state.downloaded.city ? '✓ Again' : 'Get') + '</button>';
    off.appendChild(cityRow);
    D.clusters.forEach(function (c) {
      var urls = tileList(c);
      var row = el('div', 'dl-row');
      row.innerHTML = '<div class="dl-info"><b>' + esc(c.shortName || c.name) + '</b>' +
        '<div class="muted small">' + urls.length + ' tiles · ~' + Math.round(urls.length * AVG_TILE_KB / 1024 * 10) / 10 + ' MB</div>' +
        '<div class="progress"><div id="prog-' + c.id + '"></div></div></div>' +
        '<button class="btn mini primary" id="dl-' + c.id + '">' + (state.downloaded[c.id] ? '✓ Again' : 'Get') + '</button>';
      off.appendChild(row);
    });
    box.appendChild(off);

    function wireDl(btnId, progId, urls, key) {
      var btn = document.getElementById(btnId);
      btn.addEventListener('click', function () {
        btn.disabled = true; btn.textContent = '…';
        downloadTiles(urls, function (n, total) {
          document.getElementById(progId).style.width = (n / total * 100) + '%';
        }).then(function (res) {
          state.downloaded[key] = true;
          localStorage.setItem('bvw-downloaded', JSON.stringify(state.downloaded));
          btn.disabled = false;
          btn.textContent = res.failed > urls.length * 0.2 ? '⚠ Retry' : '✓ Done';
        });
      });
    }
    wireDl('dl-city', 'prog-city', cityUrls, 'city');
    D.clusters.forEach(function (c) { wireDl('dl-' + c.id, 'prog-' + c.id, tileList(c), c.id); });

    var tips = el('div', 'card');
    tips.innerHTML = '<h2>Practical Berlin</h2>' +
      D.practicalTips.map(function (t) {
        return '<div style="margin-top:10px"><b>' + esc(t.title) + '</b><div class="muted">' + t.text + '</div></div>';
      }).join('');
    box.appendChild(tips);

    var about = el('div', 'card');
    about.innerHTML = '<h2>About this guide</h2><div class="muted">' + D.meta.about +
      '<br><br>Content version ' + esc(D.meta.version) + ' · researched ' + esc(D.meta.updated) + '.' +
      '<br>Map pins mark the building/block — follow the street address for the door.</div>' +
      '<button class="linkish" id="btn-reset">Reset visited checklist</button>';
    box.appendChild(about);
    about.querySelector('#btn-reset').addEventListener('click', function () {
      if (confirm('Clear all visited marks?')) {
        state.visited = {}; saveVisited(); renderMap(); renderWalks();
      }
    });
  }

  /* ---------- online/offline badge ---------- */
  var badge = document.getElementById('net-badge');
  function netState() { badge.hidden = navigator.onLine; }
  window.addEventListener('online', netState);
  window.addEventListener('offline', netState);

  /* ---------- service worker ---------- */
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(function () { /* file:// or unsupported */ });
  }

  /* ---------- boot ---------- */
  initMap();
  showScreen('screen-map');
  renderChips();
  renderMap();
  renderWalks();
  renderDays();
  renderGuide();
  renderMore();
  netState();
  fitCluster();
})();
