window.addEventListener('load', function () {
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var VITESSE_MIN = 10;
  var VITESSE_MAX = 20;
  var calques = [];

  document.querySelectorAll('.calque').forEach(function (img) {
    var l = img.offsetWidth;
var h = img.offsetHeight;
var angle = Math.random() * Math.PI * 2;
var vitesse = VITESSE_MIN + Math.random() * (VITESSE_MAX - VITESSE_MIN);

var c = {
  img: img,
  x: Math.random() * Math.max(0, window.innerWidth - l),
  y: Math.random() * Math.max(0, window.innerHeight - h),

      vx: Math.cos(angle) * vitesse,
      vy: Math.sin(angle) * vitesse,
      saisi: false,
      decX: 0,
      decY: 0
    };
    calques.push(c);

    img.style.left = c.x + 'px';
    img.style.top = c.y + 'px';

    img.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      var b = img.getBoundingClientRect();
      c.decX = e.clientX - b.left;
      c.decY = e.clientY - b.top;
      c.saisi = true;
      img.setPointerCapture(e.pointerId);
      img.classList.add('deplacement');
      img.style.zIndex = Date.now() % 100000;
    });

    img.addEventListener('pointermove', function (e) {
      if (!c.saisi) return;
      c.x = e.clientX - c.decX;
      c.y = e.clientY - c.decY;
      img.style.left = c.x + 'px';
      img.style.top = c.y + 'px';
    });

    img.addEventListener('lostpointercapture', function () {
      c.saisi = false;
      img.classList.remove('deplacement');
    });

    img.addEventListener('dragstart', function (e) {
      e.preventDefault();
    });
  });

  if (reduit) return;

  var dernier = performance.now();

  function boucle(maintenant) {
    var dt = Math.min((maintenant - dernier) / 1000, 0.1);
    dernier = maintenant;

    calques.forEach(function (c) {
      if (c.saisi) return;

      var l = c.img.offsetWidth;
      var h = c.img.offsetHeight;
      var maxX = window.innerWidth - l;
      var maxY = window.innerHeight - h;

      c.x += c.vx * dt;
      c.y += c.vy * dt;

      if (c.x < 0)    { c.x = 0;    c.vx = Math.abs(c.vx); }
      if (c.x > maxX) { c.x = maxX; c.vx = -Math.abs(c.vx); }
      if (c.y < 0)    { c.y = 0;    c.vy = Math.abs(c.vy); }
      if (c.y > maxY) { c.y = maxY; c.vy = -Math.abs(c.vy); }

      c.img.style.left = c.x + 'px';
      c.img.style.top = c.y + 'px';
    });

    requestAnimationFrame(boucle);
  }

  requestAnimationFrame(boucle);
});
