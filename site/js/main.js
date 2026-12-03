/* WeGIA — melhorias progressivas. Sem este arquivo, o site continua funcionando. */
(function () {
  'use strict';
  var semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  /* 1. Revelar elementos ao rolar (todos os navegadores) */
  var seletores = [
    'main > section:not(.apresentacao) h2', 'main > section .rotulo',
    '.oque-paragrafos', '.oque-grade > *', '.para-voce > li', '.instituicoes > li',
    '.grade > li', '.demo-cta', '.ad-painel', '.etapas > li', '.perguntas',
    '.canais > li', '.cta-secao'
  ].join(',');
  if (!semMovimento && 'IntersectionObserver' in window) {
    var revelar = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visivel'); revelar.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll(seletores).forEach(function (el, i) {
      var irmaos = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.setProperty('--atraso', Math.min(irmaos, 5) * 70 + 'ms');
      el.classList.add('revelar');
      revelar.observe(el);
    });
  }

  /* 2. Menu e pontos destacam a parte atual */
  function marcar(links, id) {
    links.forEach(function (a) {
      var ativo = a.getAttribute('href') === '#' + id;
      a.classList.toggle('ativo', ativo);
      if (ativo) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }
  if ('IntersectionObserver' in window) {
    var linksMenu = Array.prototype.slice.call(document.querySelectorAll('.menu-amplo a[href^="#"]:not(.botao), .menu-celular a[href^="#"]'));
    var secoes = document.querySelectorAll('main > section[id]');
    var obsSecao = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) { if (e.isIntersecting) marcar(linksMenu, e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secoes.forEach(function (s) { obsSecao.observe(s); });

    var pontos = Array.prototype.slice.call(document.querySelectorAll('.ad-pontos a'));
    var obsPainel = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) { if (e.isIntersecting) marcar(pontos, e.target.id); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('.ad-painel[id]').forEach(function (p) { obsPainel.observe(p); });
  }

  /* 3. Menu do celular fecha ao escolher um item, com Esc ou ao tocar fora */
  var menu = document.querySelector('.menu-celular details');
  if (menu) {
    menu.addEventListener('click', function (ev) { if (ev.target.closest('a')) menu.open = false; });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
    });
    document.addEventListener('click', function (ev) { if (menu.open && !menu.contains(ev.target)) menu.open = false; });
  }

  /* 5. Galeria com setas e pontos */
  document.querySelectorAll('.prints').forEach(function (trilho) {
    var figuras = trilho.querySelectorAll('figure');
    if (figuras.length < 2) return;
    var controles = document.createElement('div');
    controles.className = 'galeria-controles';
    var ant = botao('galeria-seta galeria-ant', 'Tela anterior', '');
    var prox = botao('galeria-seta galeria-prox', 'Próxima tela', '');
    var pontos = document.createElement('div');
    pontos.className = 'galeria-pontos';
    var bolinhas = Array.prototype.map.call(figuras, function (f, i) {
      var legenda = f.querySelector('figcaption');
      var b = botao('galeria-ponto', 'Ver tela ' + (legenda ? legenda.textContent : i + 1), '');
      b.addEventListener('click', function () { ir(i); });
      pontos.appendChild(b);
      return b;
    });
    controles.append(ant, pontos, prox);
    trilho.after(controles);
    var dica = trilho.parentElement.querySelector('.prints-dica');
    if (dica) dica.hidden = true;

    function atual() { return trilho.clientWidth ? Math.round(trilho.scrollLeft / trilho.clientWidth) : 0; }
    function ir(i) {
      i = Math.max(0, Math.min(figuras.length - 1, i));
      trilho.scrollTo({ left: i * trilho.clientWidth, behavior: semMovimento ? 'auto' : 'smooth' });
    }
    function atualizar() {
      var i = atual();
      bolinhas.forEach(function (b, j) { b.setAttribute('aria-current', j === i ? 'true' : 'false'); });
      ant.disabled = i === 0;
      prox.disabled = i === figuras.length - 1;
    }
    ant.addEventListener('click', function () { ir(atual() - 1); });
    prox.addEventListener('click', function () { ir(atual() + 1); });
    trilho.addEventListener('scroll', function () { window.requestAnimationFrame(atualizar); }, { passive: true });
    trilho.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowRight') { ev.preventDefault(); ir(atual() + 1); }
      if (ev.key === 'ArrowLeft') { ev.preventDefault(); ir(atual() - 1); }
    });
    trilho.tabIndex = 0;
    var painel = trilho.closest('[popover]');
    if (painel) painel.addEventListener('toggle', atualizar);
    window.addEventListener('resize', atualizar);
    atualizar();
  });

  /* 6. Ampliar prints dos módulos */
  var imagens = document.querySelectorAll('.modulo-detalhe img');
  if (imagens.length && typeof HTMLDialogElement === 'function') {
    var caixa = document.createElement('dialog');
    caixa.className = 'ampliar';
    caixa.setAttribute('aria-label', 'Imagem ampliada');
    caixa.innerHTML = '<button type="button" class="fechar ampliar-fechar" aria-label="Fechar imagem">×</button><div class="ampliar-area"><img alt=""></div><p class="ampliar-legenda"></p><p class="ampliar-dica">Toque na imagem para aproximar e arraste para mover.</p>';
    document.body.appendChild(caixa);
    var grande = caixa.querySelector('img');
    var legenda = caixa.querySelector('.ampliar-legenda');
    var area = caixa.querySelector('.ampliar-area');
    grande.addEventListener('click', function (ev) {
      var zoom = !caixa.classList.contains('zoom');
      var rect = grande.getBoundingClientRect();
      var px = (ev.clientX - rect.left) / rect.width, py = (ev.clientY - rect.top) / rect.height;
      caixa.classList.toggle('zoom', zoom);
      if (zoom) {
        area.scrollLeft = px * area.scrollWidth - area.clientWidth / 2;
        area.scrollTop = py * area.scrollHeight - area.clientHeight / 2;
      }
    });
    caixa.addEventListener('close', function () { caixa.classList.remove('zoom'); });
    var origem = null;
    caixa.querySelector('.ampliar-fechar').addEventListener('click', function () { caixa.close(); });
    caixa.addEventListener('click', function (ev) { if (ev.target === caixa) caixa.close(); });
    caixa.addEventListener('close', function () { if (origem) origem.focus(); });
    imagens.forEach(function (img) {
      img.classList.add('ampliavel');
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', 'Ampliar: ' + img.alt);
      function abrir() {
        origem = img;
        grande.src = img.currentSrc || img.src;
        grande.alt = img.alt;
        legenda.textContent = img.alt;
        var painel = img.closest('[popover]');
        if (painel && caixa.parentElement !== painel) painel.appendChild(caixa);
        caixa.showModal();
      }
      img.addEventListener('click', abrir);
      img.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); abrir(); }
      });
    });
  }

  function botao(classe, rotulo, texto) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = classe;
    b.setAttribute('aria-label', rotulo);
    b.textContent = texto;
    return b;
  }
})();
