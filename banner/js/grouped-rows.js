(function () {
  var CAT_ORDER = ['drink', 'food', 'other'];
  var srcItems = Array.prototype.slice.call(
    document.querySelectorAll('ul.content > li')
  );
  var scene = document.getElementById('scene3d');
  var cardSize = 96;
  var radius = 540;
  var rowH = 130;

  function categoryOf(li) {
    for (var i = 0; i < CAT_ORDER.length; i++) {
      if (li.classList.contains(CAT_ORDER[i])) return CAT_ORDER[i];
    }
    return null;
  }

  var cards = [];
  srcItems.forEach(function (li) {
    var cat = categoryOf(li);
    if (!cat) return; // cosme はスキップ
    var card = document.createElement('div');
    card.className = 'card3d card3d--banner';
    card.dataset.cat = cat;
    card.style.width = cardSize + 'px';
    card.style.height = cardSize + 'px';
    card.style.left = -cardSize / 2 + 'px';
    card.style.top  = -cardSize / 2 + 'px';
    card.innerHTML = li.innerHTML;
    scene.appendChild(card);
    cards.push({ el: card, cat: cat });
  });

  CAT_ORDER.forEach(function (cat, rowIdx) {
    var rowCards = cards.filter(function (c) { return c.cat === cat; });
    var step = 360 / rowCards.length;
    var y = (rowIdx - 1) * rowH;
    rowCards.forEach(function (c, i) {
      var t = 'translateY(' + y + 'px) rotateY(' + (i * step) + 'deg) translateZ(' + radius + 'px)';
      c.el.style.transform = t;
      c.el.dataset.baseTransform = t;
    });
  });

  cards.forEach(function (c) {
    c.el.addEventListener('mouseenter', function () {
      c.el.classList.add('hover');
      c.el.style.transform = c.el.dataset.baseTransform + ' translateZ(50px) scale(1.18)';
    });
    c.el.addEventListener('mouseleave', function () {
      c.el.classList.remove('hover');
      c.el.style.transform = c.el.dataset.baseTransform;
    });
  });

  Stage3D('stage3d', { baseRx: 8 });
})();
