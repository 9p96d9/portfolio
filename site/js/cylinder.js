(function () {
  var srcItems = document.querySelectorAll('ul.web_site > li');
  var scene = document.getElementById('scene3d');
  var n = srcItems.length;
  var radius = 560;
  var step = 360 / n;
  var cardW = 200, cardH = 140;

  srcItems.forEach(function (li, i) {
    var card = document.createElement('div');
    card.className = 'card3d card3d--site';
    card.style.width = cardW + 'px';
    card.style.height = cardH + 'px';
    card.style.left = -cardW / 2 + 'px';
    card.style.top  = -cardH / 2 + 'px';
    card.style.transform =
      'rotateY(' + (i * step) + 'deg) translateZ(' + radius + 'px)';
    card.innerHTML = li.innerHTML;
    card.addEventListener('mouseenter', function () {
      card.classList.add('hover');
      card.style.transform =
        'rotateY(' + (i * step) + 'deg) translateZ(' + (radius + 60) + 'px) scale(1.08)';
    });
    card.addEventListener('mouseleave', function () {
      card.classList.remove('hover');
      card.style.transform =
        'rotateY(' + (i * step) + 'deg) translateZ(' + radius + 'px)';
    });
    scene.appendChild(card);
  });

  Stage3D('stage3d', { baseRx: 8 });
})();
