// Botones de las tiendas
document.querySelectorAll('[data-tienda]').forEach(function (b) {
  var url = window.ENLACES[b.dataset.tienda];
  if (!url) return;
  b.href = url;
  b.removeAttribute('aria-disabled');
  b.removeAttribute('role');
  b.querySelector('small').textContent = b.dataset.ya;
});

// La animación de «Cómo se juega» solo se mueve mientras se ve
(function () {
  var v = document.querySelector('.demo video');
  if (!v || !window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  v.muted = true;
  new IntersectionObserver(function (e) {
    if (e[e.length - 1].isIntersecting) { var j = v.play(); if (j) j.catch(function () {}); } else v.pause();
  }).observe(v);
})();
