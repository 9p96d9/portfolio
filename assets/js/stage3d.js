(function () {
  window.Stage3D = function (stageId, opts) {
    var stage = document.getElementById(stageId);
    var world = stage.querySelector('.world3d');
    var baseRx = opts.baseRx || 8;
    var zoom = 1;
    var rx = baseRx, ry = 0;
    var drag = null;

    function apply() {
      world.style.transform =
        'scale(' + zoom + ') rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
    }
    apply();

    function down(e) {
      var p = e.touches ? e.touches[0] : e;
      drag = { sx: p.clientX, sy: p.clientY, bx: ry, by: rx };
      stage.classList.add('dragging');
    }
    function move(e) {
      if (!drag) return;
      var p = e.touches ? e.touches[0] : e;
      ry = drag.bx + (p.clientX - drag.sx) * 0.35;
      rx = Math.max(-30, Math.min(60, drag.by - (p.clientY - drag.sy) * 0.25));
      apply();
    }
    function up() { drag = null; stage.classList.remove('dragging'); }

    stage.addEventListener('mousedown', down);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
    stage.addEventListener('touchstart', down, { passive: true });
    window.addEventListener('touchmove', move, { passive: true });
    window.addEventListener('touchend', up);

    stage.addEventListener('wheel', function (e) {
      e.preventDefault();
      zoom = Math.max(0.4, Math.min(1.8, zoom - e.deltaY * 0.001));
      apply();
    }, { passive: false });

    return {
      reset: function () { rx = baseRx; ry = 0; zoom = 1; apply(); }
    };
  };
})();
