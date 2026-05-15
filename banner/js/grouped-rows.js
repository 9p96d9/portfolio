(function () {
  'use strict';

  var CATS       = ['food', 'drink', 'life', 'other'];
  var RING_SPACING = 180;   // px between ring centers (vertical)
  var R_ACTIVE     = 700;   // cylinder radius for active ring
  var R_INACTIVE   = 560;   // cylinder radius for inactive rings
  var CARD_W       = 120;   // card width px
  var CARD_H       = 120;   // card height px
  var HW           = CARD_W / 2;
  var HH           = CARD_H / 2;
  var activeIdx = 0;
  var ringRotY  = [0, 0, 0, 0];
  var ringData  = [];        // { el, cards[], count }
  var drag      = null;
  var velocity  = 0;
  var inertiaId = null;
  var autoRotating = false;

  var scene    = document.getElementById('scene3d');
  var stage    = document.getElementById('stage3d');
  var catItems = Array.prototype.slice.call(
    document.querySelectorAll('.cat-list__item')
  );
  var nowPreview = document.getElementById('nowPreview');
  var nowInfo    = document.getElementById('nowInfo');
  var dots       = Array.prototype.slice.call(
    document.querySelectorAll('.ring-dot')
  );

  /* ── build ─────────────────────────────────────────────────── */

  function buildRings() {
    var srcItems = Array.prototype.slice.call(
      document.querySelectorAll('#contentid li')
    );
    var bycat = { food: [], drink: [], life: [], other: [] };
    srcItems.forEach(function (li) {
      for (var i = 0; i < CATS.length; i++) {
        if (li.classList.contains(CATS[i])) {
          bycat[CATS[i]].push(li);
          break;
        }
      }
    });

    CATS.forEach(function (cat, idx) {
      var items = bycat[cat];
      var ring  = document.createElement('div');
      ring.className = 'ring3d';
      ring.dataset.cat = cat;
      ring.dataset.idx = String(idx);

      items.forEach(function (li, i) {
        var card = document.createElement('div');
        card.className = 'card3d card3d--banner';
        card.dataset.cat  = cat;
        card.dataset.slot = String(i);
        card.style.cssText =
          'width:' + CARD_W + 'px;height:' + CARD_H + 'px;' +
          'margin-left:' + (-HW) + 'px;margin-top:' + (-HH) + 'px;';
        card.innerHTML = li.innerHTML;
        ring.appendChild(card);
      });

      scene.appendChild(ring);
      ringData.push({
        el:    ring,
        cards: Array.prototype.slice.call(ring.querySelectorAll('.card3d')),
        count: items.length
      });
    });
  }

  /* ── transform helpers ──────────────────────────────────────── */

  function setRingTransform(idx) {
    var d      = ringData[idx];
    var isAct  = idx === activeIdx;
    var R      = isAct ? R_ACTIVE : R_INACTIVE;
    var yOff   = idx * RING_SPACING;
    var ry     = ringRotY[idx];
    var step   = 360 / d.count;

    d.el.style.transform =
      'translateY(' + yOff + 'px) rotateY(' + ry + 'deg)';
    d.el.classList.toggle('active', isAct);

    d.cards.forEach(function (card, i) {
      var angle = i * step;
      card.style.transform =
        'rotateY(' + angle + 'deg) translateZ(' + R + 'px)';

      if (isAct) {
        var viewAngle = ((angle + ry) % 360 + 360) % 360;
        if (viewAngle > 180) viewAngle = 360 - viewAngle;
        var opacity = 1 - 0.75 * (viewAngle / 180);
        card.style.opacity = Math.max(0.25, opacity).toFixed(2);
      } else {
        card.style.opacity = '';  // ring-level opacity (CSS) handles inactive
      }
    });
  }

  function updateAllRings() {
    for (var i = 0; i < ringData.length; i++) setRingTransform(i);
  }

  /* ── camera & active state ──────────────────────────────────── */

  function setActive(newIdx) {
    activeIdx = newIdx;
    scene.style.transform = 'translateY(' + (-activeIdx * RING_SPACING) + 'px)';
    updateAllRings();
    syncCatListY();
    updateCatList();
    updateNowShowing();
    updateDots();
  }

  function syncCatListY() {
    var stageH  = stage.offsetHeight;
    var centerY = stageH / 2;
    catItems.forEach(function (item, idx) {
      var y = centerY + (idx - activeIdx) * RING_SPACING;
      item.style.top = y + 'px';
    });
  }

  function updateCatList() {
    catItems.forEach(function (item, idx) {
      item.classList.toggle('active', idx === activeIdx);
    });
  }

  function updateDots() {
    dots.forEach(function (dot, idx) {
      dot.classList.toggle('active', idx === activeIdx);
    });
  }

  /* ── now showing ────────────────────────────────────────────── */

  function getFrontCard(ringIdx) {
    var d    = ringData[ringIdx];
    var step = 360 / d.count;
    var best = d.cards[0];
    var bestDist = Infinity;
    d.cards.forEach(function (card, i) {
      var angle = i * step;
      var v = ((angle + ringRotY[ringIdx]) % 360 + 360) % 360;
      if (v > 180) v = 360 - v;
      if (v < bestDist) { bestDist = v; best = card; }
    });
    return best;
  }

  function updateNowShowing() {
    if (!nowPreview || !nowInfo) return;
    var d         = ringData[activeIdx];
    var frontCard = getFrontCard(activeIdx);
    var img       = frontCard.querySelector('img');
    var link      = frontCard.querySelector('a');
    var slot      = parseInt(frontCard.dataset.slot, 10) + 1;
    var cat       = CATS[activeIdx];

    nowPreview.innerHTML = '';
    if (img) {
      var a    = document.createElement('a');
      a.href   = link ? link.href : '#';
      var cl   = document.createElement('img');
      cl.src   = img.src;
      cl.alt   = img.alt;
      a.appendChild(cl);
      nowPreview.appendChild(a);
    }
    nowInfo.textContent =
      slot + ' / ' + d.count + ' ／ ' + cat + ' ring';
  }

  /* ── auto-rotate (3 s) ──────────────────────────────────────── */

  function startAutoRotate() {
    autoRotating = true;
    var duration  = 3000;
    var startTime = Date.now();
    var SPEED     = 0.45; // deg/frame at 60 fps

    function step() {
      var elapsed = Date.now() - startTime;
      if (elapsed >= duration) { autoRotating = false; return; }
      var t = elapsed / duration;
      var spd = SPEED * (1 - t * t);  // ease-out
      for (var i = 0; i < ringData.length; i++) ringRotY[i] += spd;
      updateAllRings();
      updateNowShowing();
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ── drag / inertia ─────────────────────────────────────────── */

  function startDrag(e) {
    if (autoRotating) return;
    var p = e.touches ? e.touches[0] : e;
    drag = {
      startX:  p.clientX,
      lastX:   p.clientX,
      lastTime: Date.now(),
      startRy: ringRotY[activeIdx]
    };
    velocity = 0;
    if (inertiaId) { cancelAnimationFrame(inertiaId); inertiaId = null; }
    ringData[activeIdx].el.classList.add('dragging');
    stage.classList.add('dragging');
  }

  function onDragMove(e) {
    if (!drag) return;
    var p   = e.touches ? e.touches[0] : e;
    var now = Date.now();
    var dt  = Math.max(1, now - drag.lastTime);
    velocity        = (p.clientX - drag.lastX) / dt * 16;
    drag.lastX      = p.clientX;
    drag.lastTime   = now;
    ringRotY[activeIdx] =
      drag.startRy + (p.clientX - drag.startX) * 0.35;
    setRingTransform(activeIdx);
    updateNowShowing();
  }

  function endDrag() {
    if (!drag) return;
    drag = null;
    ringData[activeIdx].el.classList.remove('dragging');
    stage.classList.remove('dragging');
    startInertia();
  }

  function startInertia() {
    if (Math.abs(velocity) < 0.1) return;
    function step() {
      velocity *= 0.94;
      ringRotY[activeIdx] += velocity;
      setRingTransform(activeIdx);
      updateNowShowing();
      if (Math.abs(velocity) > 0.05) {
        inertiaId = requestAnimationFrame(step);
      }
    }
    inertiaId = requestAnimationFrame(step);
  }

  /* ── wheel (ring switch) ────────────────────────────────────── */

  var wheelAccum = 0;
  var wheelTimer = null;

  stage.addEventListener('wheel', function (e) {
    e.preventDefault();
    wheelAccum += e.deltaY;
    if (wheelTimer) clearTimeout(wheelTimer);
    wheelTimer = setTimeout(function () {
      if (wheelAccum > 40)
        setActive(Math.min(CATS.length - 1, activeIdx + 1));
      else if (wheelAccum < -40)
        setActive(Math.max(0, activeIdx - 1));
      wheelAccum = 0;
    }, 50);
  }, { passive: false });

  /* ── hover (active ring only) ───────────────────────────────── */

  stage.addEventListener('mouseover', function (e) {
    var card = e.target.closest ? e.target.closest('.card3d') : null;
    if (!card || !card.closest('.ring3d.active')) return;
    if (drag) return;
    var slot  = parseInt(card.dataset.slot, 10);
    var step  = 360 / ringData[activeIdx].count;
    var angle = slot * step;
    card.style.transform =
      'rotateY(' + angle + 'deg) translateZ(' + (R_ACTIVE + 12) + 'px)';
    card.style.filter = 'saturate(1.3)';
    card.classList.add('hover');
  });

  stage.addEventListener('mouseout', function (e) {
    var card = e.target.closest ? e.target.closest('.card3d') : null;
    if (!card || !card.closest('.ring3d.active')) return;
    if (card.contains(e.relatedTarget)) return;  // still inside card
    card.classList.remove('hover');
    card.style.filter = '';
    var slot  = parseInt(card.dataset.slot, 10);
    var step  = 360 / ringData[activeIdx].count;
    var angle = slot * step;
    card.style.transform =
      'rotateY(' + angle + 'deg) translateZ(' + R_ACTIVE + 'px)';
  });

  /* ── mouse events ───────────────────────────────────────────── */

  stage.addEventListener('mousedown', startDrag);
  window.addEventListener('mousemove', onDragMove);
  window.addEventListener('mouseup', endDrag);

  /* ── touch events ───────────────────────────────────────────── */

  var touchStartX   = 0;
  var touchStartY   = 0;
  var touchVertical = null;
  var touchDecided  = false;

  stage.addEventListener('touchstart', function (e) {
    if (autoRotating) return;
    var t = e.touches[0];
    touchStartX   = t.clientX;
    touchStartY   = t.clientY;
    touchDecided  = false;
    touchVertical = null;
    drag          = null;
  }, { passive: true });

  stage.addEventListener('touchmove', function (e) {
    if (autoRotating) return;
    var t  = e.touches[0];
    var dx = t.clientX - touchStartX;
    var dy = t.clientY - touchStartY;

    if (!touchDecided && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      touchDecided  = true;
      touchVertical = Math.abs(dy) >= Math.abs(dx);
    }
    if (!touchDecided) return;

    if (!touchVertical) {
      e.preventDefault();
      if (!drag) {
        drag = {
          startX:  touchStartX,
          lastX:   touchStartX,
          lastTime: Date.now(),
          startRy: ringRotY[activeIdx]
        };
        velocity = 0;
        ringData[activeIdx].el.classList.add('dragging');
      }
      var now = Date.now();
      var dt  = Math.max(1, now - drag.lastTime);
      velocity      = (t.clientX - drag.lastX) / dt * 16;
      drag.lastX    = t.clientX;
      drag.lastTime = now;
      ringRotY[activeIdx] =
        drag.startRy + (t.clientX - touchStartX) * 0.35;
      setRingTransform(activeIdx);
      updateNowShowing();
    }
    // vertical: decide on touchend
  }, { passive: false });

  stage.addEventListener('touchend', function (e) {
    if (autoRotating) return;
    if (touchVertical) {
      var t  = e.changedTouches[0];
      var dy = t.clientY - touchStartY;
      if (dy < -30) setActive(Math.min(CATS.length - 1, activeIdx + 1));
      else if (dy > 30) setActive(Math.max(0, activeIdx - 1));
    } else if (drag) {
      ringData[activeIdx].el.classList.remove('dragging');
      startInertia();
      drag = null;
    }
    touchDecided  = false;
    touchVertical = null;
  });

  /* ── click navigation ───────────────────────────────────────── */

  catItems.forEach(function (item, idx) {
    item.addEventListener('click', function () { setActive(idx); });
  });
  dots.forEach(function (dot, idx) {
    dot.addEventListener('click', function () { setActive(idx); });
  });

  /* ── resize ─────────────────────────────────────────────────── */

  window.addEventListener('resize', syncCatListY);

  /* ── init ───────────────────────────────────────────────────── */

  buildRings();

  // Suppress all transitions for first paint
  scene.style.transition = 'none';
  scene.style.transform  = 'translateY(0)';
  for (var _i = 0; _i < ringData.length; _i++) {
    ringData[_i].el.style.transition = 'none';
  }

  setActive(0);

  // Re-enable transitions after two frames (avoids flash)
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      scene.style.transition = '';
      for (var j = 0; j < ringData.length; j++) {
        ringData[j].el.style.transition = '';
      }
      startAutoRotate();
    });
  });

})();
