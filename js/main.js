(function () {
  'use strict';

  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Échappe le contenu injecté (sécurité si vous copiez du texte externe) */
  function esc(str) {
    var d = document.createElement('div');
    d.textContent = str == null ? '' : String(str);
    return d.innerHTML;
  }

  /* ---------- Année du footer ---------- */
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Thème clair / sombre ---------- */
  $('#themeBtn').addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#14110f' : '#faf6f1');
  });

  /* ---------- Menu mobile ---------- */
  var menuBtn = $('#menuBtn'), nav = $('#nav');
  function closeMenu() {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') closeMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- En-tête : bordure au scroll ---------- */
  var header = $('.site-header');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Services ---------- */
  $('#services-grid').innerHTML = SERVICES.map(function (s) {
    return '<article class="service reveal"><span class="service-num" aria-hidden="true">' + esc(s.icon) + '</span>' +
      '<h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></article>';
  }).join('');

  /* ---------- Compétences ---------- */
  $('#skills').innerHTML = SKILLS.map(function (g) {
    return '<article class="skill-card reveal"><h3>' + esc(g.group) + '</h3>' +
      g.items.map(function (s) {
        return '<div class="skill"><div class="skill-top"><span>' + esc(s.name) + '</span><span>' + Number(s.level) + '%</span></div>' +
          '<div class="meter"><i data-w="' + Number(s.level) + '"></i></div></div>';
      }).join('') +
      (g.tags ? '<ul class="tags">' + g.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
      '</article>';
  }).join('');

  /* ---------- Projets + filtres ---------- */
  var cats = ['Tous'].concat(PROJECTS.map(function (p) { return p.category; })
    .filter(function (c, i, a) { return a.indexOf(c) === i; }));
  var filters = $('#filters'), grid = $('#projects'), pager = $('#pager');
  var PER_PAGE = 4, currentCat = 'Tous', currentPage = 1;

  filters.innerHTML = cats.map(function (c, i) {
    return '<button type="button" class="chip" data-cat="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' + esc(c) + '</button>';
  }).join('');

  function renderPager(total) {
    if (total <= 1) { pager.innerHTML = ''; return; }
    var h = '<button type="button" class="pg pg-arrow" data-page="' + (currentPage - 1) + '" aria-label="Page pr\u00e9c\u00e9dente"' + (currentPage === 1 ? ' disabled' : '') + '>\u2190</button>';
    for (var n = 1; n <= total; n++) {
      h += '<button type="button" class="pg" data-page="' + n + '" aria-label="Page ' + n + '"' + (n === currentPage ? ' aria-current="page"' : '') + '>' + n + '</button>';
    }
    h += '<button type="button" class="pg pg-arrow" data-page="' + (currentPage + 1) + '" aria-label="Page suivante"' + (currentPage === total ? ' disabled' : '') + '>\u2192</button>';
    pager.innerHTML = h;
  }

  function renderProjects(cat, page) {
    currentCat = cat;
    var all = PROJECTS.filter(function (p) { return cat === 'Tous' || p.category === cat; });
    var total = Math.max(1, Math.ceil(all.length / PER_PAGE));
    currentPage = Math.min(Math.max(page || 1, 1), total);
    var list = all.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);
    grid.scrollLeft = 0;
    renderPager(total);
    grid.innerHTML = list.map(function (p, i) {
      var thumb = p.image
        ? '<span class="phone"><img src="' + esc(p.image) + '" alt="Capture d\u2019\u00e9cran du site ' + esc(p.title) + '" loading="lazy"></span>'
        : esc(p.title.charAt(0));
      var bg = 'background:linear-gradient(135deg,' + esc(p.thumb[0]) + ',' + esc(p.thumb[1]) + ')';
      return '<article class="card" style="animation-delay:' + (i * 70) + 'ms">' +
        '<div class="card-thumb' + (p.image ? ' has-shot' : '') + '" style="' + bg + '"' + (p.image ? '' : ' aria-hidden="true"') + '>' + thumb + '</div>' +
        '<div class="card-body"><h3>' + esc(p.title) + '</h3><p>' + esc(p.description) + '</p>' +
        '<ul class="tags">' + p.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
        (p.link ? '<a class="card-link" href="' + esc(p.link) + '" target="_blank" rel="noopener">Voir le projet →</a>' : '') +
        '</div></article>';
    }).join('');
  }
  filters.addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    filters.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c === b)); });
    renderProjects(b.dataset.cat, 1);
  });
  pager.addEventListener('click', function (e) {
    var b = e.target.closest('.pg');
    if (!b || b.disabled) return;
    renderProjects(currentCat, parseInt(b.dataset.page, 10));
    var sec = document.getElementById('projets');
    if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  renderProjects('Tous', 1);

  /* ---------- Clients : carrousel défilant (liste dupliquée pour une boucle continue) ---------- */
  function clientItem(c, hidden) {
    var inner = c.logo
      ? '<img src="' + esc(c.logo) + '" alt="' + (hidden ? '' : 'Logo ' + esc(c.name)) + '">'
      : '<div class="wordmark"' + (hidden ? '' : ' role="img" aria-label="' + esc(c.name) + '"') + '><b>' + esc(c.wordmark[0]) + '</b><small>' + esc(c.wordmark[1]) + '</small></div>';
    return '<li class="client"' + (hidden ? ' aria-hidden="true"' : '') + '><div class="client-logo' + (c.dark ? ' dark' : '') + '">' + inner + '</div>' +
      '<span>' + esc(c.name) + '</span></li>';
  }
  var half = CLIENTS.map(function (c) { return clientItem(c, false); }).join('') +
             CLIENTS.map(function (c) { return clientItem(c, true); }).join('');
  var halfHidden = CLIENTS.map(function (c) { return clientItem(c, true); }).join('') +
                   CLIENTS.map(function (c) { return clientItem(c, true); }).join('');
  $('#clients-grid').innerHTML = half + halfHidden;

  /* ---------- Parcours ---------- */
  $('#timeline').innerHTML = EXPERIENCE.map(function (x) {
    return '<li class="reveal"><time>' + esc(x.period) + '</time><h3>' + esc(x.role) + '</h3>' +
      '<p class="where">' + esc(x.where) + '</p><p>' + esc(x.text) + '</p></li>';
  }).join('');

  /* ---------- Formation & certifications ---------- */
  $('#edu').innerHTML = EDUCATION.map(function (x) {
    return '<li class="reveal"><time>' + esc(x.period) + '</time><b>' + esc(x.title) + '</b><span>' + esc(x.where) + '</span></li>';
  }).join('');

  /* ---------- Apparition au scroll, jauges et compteurs ---------- */
  function countUp(el) {
    var target = Number(el.dataset.count), t0 = null;
    if (reduceMotion) { el.textContent = target; return; }
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / 1200, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.classList.add('in');
        el.querySelectorAll('.meter i').forEach(function (m) { m.style.width = m.dataset.w + '%'; });
        el.querySelectorAll('[data-count]').forEach(countUp);
        io.unobserve(el);
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) {
      el.classList.add('in');
      el.querySelectorAll('.meter i').forEach(function (m) { m.style.width = m.dataset.w + '%'; });
      el.querySelectorAll('[data-count]').forEach(function (c) { c.textContent = c.dataset.count; });
    });
  }

  /* ---------- Lien actif dans la navigation ---------- */
  var links = document.querySelectorAll('.nav a[href^="#"]:not(.nav-cta), .tabbar a');
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Questionnaire par étapes : ouvre le client mail (aucun serveur requis) ---------- */
  var CONTACT_EMAIL = 'team.digitaleid@gmail.com';
  var quiz = $('#quiz'), steps = [].slice.call(quiz.querySelectorAll('.qstep'));
  var qCount = $('#quizCount'), qBar = $('#quizBar'), qErr = $('#quizErr');
  var qBack = $('#quizBack'), qNext = $('#quizNext'), qDone = $('#quizDone');
  var cur = 0, lastSummary = '';

  function picked(name) {
    return [].slice.call(quiz.querySelectorAll('input[name="' + name + '"]:checked')).map(function (i) {
      if (i.hasAttribute('data-other')) {
        var t = quiz.elements[name + '_autre'].value.trim();
        return t ? 'Autre : ' + t : 'Autre';
      }
      return i.value;
    });
  }
  function phoneOk(v) {
    var d = v.replace(/[^\d]/g, '');
    return /^[+\d\s().-]+$/.test(v.trim()) && d.length >= 8 && d.length <= 15;
  }
  function showStep(n, focus) {
    cur = n;
    steps.forEach(function (s, i) { s.hidden = i !== n; });
    qCount.textContent = 'Étape ' + (n + 1) + ' sur ' + steps.length;
    qBar.style.width = ((n + 1) / steps.length * 100) + '%';
    qBack.hidden = n === 0;
    qNext.textContent = n === steps.length - 1 ? 'Recevoir mon devis' : 'Suivant →';
    qErr.textContent = '';
    if (focus) { var lg = steps[n].querySelector('legend'); lg.focus({ preventScroll: true }); }
  }
  function validate(n) {
    var name = n === 0 ? 'besoin' : 'raison';
    if (n < 2) {
      var checked = quiz.querySelectorAll('input[name="' + name + '"]:checked');
      if (!checked.length) { qErr.textContent = 'Choisis au moins une option pour continuer.'; return false; }
      var other = quiz.querySelector('input[name="' + name + '"][data-other]:checked');
      if (other && !quiz.elements[name + '_autre'].value.trim()) {
        qErr.textContent = 'Précise ton choix dans le champ ci-dessus.';
        quiz.elements[name + '_autre'].focus();
        return false;
      }
      return true;
    }
    var tel = quiz.elements.tel;
    if (!phoneOk(tel.value)) {
      qErr.textContent = 'Entre un numéro valide (8 à 15 chiffres), par exemple +221 77 000 00 00.';
      tel.focus();
      return false;
    }
    return true;
  }
  function buildSummary() {
    var tel = quiz.elements.tel.value.trim().replace(/\s+/g, ' ');
    return {
      besoin: picked('besoin'), raison: picked('raison'), tel: tel,
      text: 'Bonjour,\n\nJe souhaite recevoir un devis.\n\n' +
        'Besoin : ' + picked('besoin').join(', ') + '\n' +
        'Objectif : ' + picked('raison').join(', ') + '\n' +
        'Numéro pour le devis : ' + tel + '\n\n' +
        '(Demande envoyée depuis le portfolio Digital ID)'
    };
  }

  /* Cases « Autre » : affichent un champ libre */
  quiz.addEventListener('change', function (e) {
    var i = e.target;
    if (i.type !== 'checkbox') return;
    qErr.textContent = '';
    if (i.hasAttribute('data-other')) {
      var field = i.closest('.qstep').querySelector('.qother');
      field.hidden = !i.checked;
      if (i.checked) field.querySelector('input').focus();
    }
  });

  quiz.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate(cur)) return;
    if (cur < steps.length - 1) { showStep(cur + 1, true); return; }
    var sum = buildSummary();
    lastSummary = sum.text;
    var subject = 'Demande de devis — ' + sum.besoin.join(', ');
    var href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(sum.text);
    $('#quizMail').setAttribute('href', href);
    $('#quizRecap').innerHTML =
      '<li><span>Besoin</span><b>' + sum.besoin.map(esc).join(', ') + '</b></li>' +
      '<li><span>Objectif</span><b>' + sum.raison.map(esc).join(', ') + '</b></li>' +
      '<li><span>Numéro</span><b>' + esc(sum.tel) + '</b></li>';
    $('#quizCopied').textContent = '';
    quiz.hidden = true;
    qDone.hidden = false;
    $('#quizDoneTitle').focus({ preventScroll: true });
    window.location.href = href;
  });

  qBack.addEventListener('click', function () { if (cur > 0) showStep(cur - 1, true); });

  $('#quizCopy').addEventListener('click', function () {
    var out = $('#quizCopied');
    function ok() { out.textContent = 'Récapitulatif copié.'; }
    function ko() { out.textContent = 'Copie impossible ici : écris-nous à ' + CONTACT_EMAIL + '.'; }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(lastSummary).then(ok, ko);
      else ko();
    } catch (err) { ko(); }
  });

  $('#quizReset').addEventListener('click', function () {
    quiz.reset();
    quiz.querySelectorAll('.qother').forEach(function (f) { f.hidden = true; });
    qDone.hidden = true;
    quiz.hidden = false;
    showStep(0, true);
  });

  showStep(0, false);
})();
