// Idioma: manda el elegido con los botones ES y EN; si no hay, el del navegador (catalán, gallego y euskera, en español)
(function () {
  var elegido, otro = document.currentScript.dataset.otro;
  try { elegido = localStorage.getItem('idioma'); } catch (e) {}
  window.IDIOMA = elegido === 'es' || elegido === 'en' ? elegido : /^(es|ca|gl|eu)\b/i.test(navigator.language || '') ? 'es' : 'en';
  if (otro && window.IDIOMA !== document.documentElement.lang && document.referrer.indexOf(location.origin + '/') !== 0)
    location.replace(otro + location.search + location.hash);
  document.addEventListener('click', function (e) {
    var a = e.target.closest('.idiomas a');
    if (a) try { localStorage.setItem('idioma', a.lang); } catch (e) {}
  });
})();
