// Mini-plan interactif pour visites Marzipano (thème iad).
// Lit window.PLAN_CONFIG et window.TOUR (exposé par index.js).
(function () {
  var cfg = window.PLAN_CONFIG, tour = window.TOUR;
  if (!cfg || !tour) return;
  var NS = 'http://www.w3.org/2000/svg';

  var box = document.createElement('div');
  box.id = 'iadPlan';
  box.innerHTML =
    '<div class="iad-plan-head"><span class="iad-plan-title"></span>' +
    '<button type="button" class="iad-plan-toggle" aria-label="Réduire le plan">–</button></div>' +
    '<div class="iad-plan-body"><div class="iad-plan-stage"><img alt="Plan du bien"><svg></svg></div>' +
    '<div class="iad-plan-floors"></div></div>';
  document.body.appendChild(box);

  var title = box.querySelector('.iad-plan-title');
  var img = box.querySelector('img');
  var svg = box.querySelector('svg');
  var floorsEl = box.querySelector('.iad-plan-floors');
  var toggle = box.querySelector('.iad-plan-toggle');

  toggle.addEventListener('click', function () {
    var c = box.classList.toggle('collapsed');
    toggle.textContent = c ? '+' : '–';
    toggle.setAttribute('aria-label', c ? 'Afficher le plan' : 'Réduire le plan');
  });

  var sceneById = {};
  tour.scenes.forEach(function (s) { sceneById[s.data.id] = s; });

  var floorIds = Object.keys(cfg.floors);
  var shownFloor = null, markers = {}, cone = null;

  if (floorIds.length > 1) {
    floorIds.forEach(function (fid) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = cfg.floors[fid].short || fid;
      b.dataset.floor = fid;
      b.addEventListener('click', function () { showFloor(fid); });
      floorsEl.appendChild(b);
    });
  }

  function el(name, attrs) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  function showFloor(fid) {
    if (shownFloor === fid) return;
    shownFloor = fid;
    var f = cfg.floors[fid];
    title.textContent = f.label;
    img.src = f.image;
    svg.setAttribute('viewBox', '0 0 ' + f.width + ' ' + f.height);
    svg.innerHTML = '';
    markers = {};
    cone = el('path', { 'class': 'iad-plan-cone' });
    svg.appendChild(cone);
    Object.keys(cfg.scenes).forEach(function (id) {
      var p = cfg.scenes[id];
      if (p.floor !== fid || !sceneById[id]) return;
      var g = el('g', { 'class': 'iad-plan-marker', transform: 'translate(' + p.x + ',' + p.y + ')' });
      g.appendChild(el('circle', { r: 16, 'class': 'hit' }));
      g.appendChild(el('circle', { r: 7, 'class': 'dot' }));
      var t = el('title', {}); t.textContent = sceneById[id].data.name; g.appendChild(t);
      g.addEventListener('click', function () { tour.switchScene(sceneById[id]); });
      svg.appendChild(g);
      markers[id] = g;
    });
    Array.prototype.forEach.call(floorsEl.children, function (b) {
      b.classList.toggle('active', b.dataset.floor === fid);
    });
  }

  var last = '';
  function update() {
    var scene = tour.viewer.scene();
    var entry = null;
    tour.scenes.forEach(function (s) { if (s.scene === scene) entry = s; });
    if (entry) {
      var id = entry.data.id, p = cfg.scenes[id];
      if (p) {
        var view = entry.view;
        var yaw = view.yaw() * 180 / Math.PI;
        var w = view.width ? view.width() : window.innerWidth;
        var h = view.height ? view.height() : window.innerHeight;
        var hfov = 2 * Math.atan(Math.tan(view.fov() / 2) * (w / Math.max(h, 1))) * 180 / Math.PI;
        hfov = Math.min(hfov, 150);
        var key = id + '|' + yaw.toFixed(1) + '|' + hfov.toFixed(1);
        if (key !== last) {
          last = key;
          if (shownFloor !== p.floor) showFloor(p.floor);
          for (var m in markers) markers[m].classList.toggle('active', m === id);
          var head = (yaw + p.offset) * Math.PI / 180, half = hfov / 2 * Math.PI / 180, R = 70;
          var a1 = head - half, a2 = head + half;
          var x1 = p.x + R * Math.sin(a1), y1 = p.y - R * Math.cos(a1);
          var x2 = p.x + R * Math.sin(a2), y2 = p.y - R * Math.cos(a2);
          cone.setAttribute('d', 'M' + p.x + ',' + p.y + ' L' + x1.toFixed(1) + ',' + y1.toFixed(1) +
            ' A' + R + ',' + R + ' 0 ' + (hfov > 180 ? 1 : 0) + ' 1 ' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' Z');
          cone.style.display = '';
        }
      } else if (cone) {
        cone.style.display = 'none';
      }
    }
    requestAnimationFrame(update);
  }
  showFloor(floorIds[0]);
  requestAnimationFrame(update);
})();
