document.addEventListener('DOMContentLoaded', function () {
  // menu e abas funcionam sem script (rótulo + rádio). Aqui só o que exige JS.

  var topo = document.getElementById('topo');
  if (topo && topo.classList.contains('topo-flutuante')) {
    var marcar = function () { topo.classList.toggle('solido', window.scrollY > 40); };
    marcar();
    window.addEventListener('scroll', marcar, { passive: true });
  }

  var campo = document.getElementById('buscaCampo');
  if (campo) {
    var forma = campo.closest('.busca');
    var grades = document.querySelectorAll('.produtos');
    grades.forEach(function (g) {
      var vazio = document.createElement('p');
      vazio.className = 'busca-vazia';
      vazio.textContent = 'Nenhum produto encontrado';
      g.appendChild(vazio);
    });
    var semAcento = function (s) {
      return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    };
    var filtrar = function () {
      var termo = semAcento(campo.value.trim());
      forma.classList.toggle('tem-texto', termo.length > 0);
      grades.forEach(function (g) {
        var achou = 0;
        g.querySelectorAll('.card').forEach(function (c) {
          var alvo = semAcento(c.textContent + ' ' + (c.getAttribute('href') || ''));
          var bate = !termo || alvo.indexOf(termo) !== -1;
          c.style.display = bate ? '' : 'none';
          if (bate) achou++;
        });
        g.classList.toggle('sem-resultado', termo.length > 0 && achou === 0);
      });
    };
    campo.addEventListener('input', filtrar);
    campo.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { campo.value = ''; filtrar(); }
    });
    forma.querySelector('.busca-x').addEventListener('click', function () {
      campo.value = ''; filtrar(); campo.focus();
    });
  }

  var cards = document.querySelectorAll('.card');
  if (cards.length) {
    if (!('IntersectionObserver' in window)) {
      cards.forEach(function (c) { c.classList.add('vis'); });
    } else {
      var obs = new IntersectionObserver(function (ent) {
        ent.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('vis'); obs.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.2 });
      cards.forEach(function (c) { obs.observe(c); });
    }
  }
});

/* Seções que chegam: ao rolar, cada parte do site aparece com um leve deslizar.
   A classe só entra com JS; sem ele (ou com "menos movimento") tudo fica visível. */
document.addEventListener('DOMContentLoaded', function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var partes = document.querySelectorAll('main > section:not(.heroi):not(.ficha-cena), main > .wrap, .rodape .rodape-grid');
  if (!partes.length) return;
  var obs = new IntersectionObserver(function (ent) {
    ent.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('revelada'); obs.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  partes.forEach(function (p) {
    // o que já está na tela ao abrir não pisca
    if (p.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    p.classList.add('revela'); obs.observe(p);
  });
});
