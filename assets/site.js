/* AD Hybrid Lab: theme toggle, copy buttons, table of contents, progress */
(function () {
  var KEY = 'adlab-done';
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  function doneList() {
    try { var v = JSON.parse(store.get(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; }
  }
  function saveDone(list) { store.set(KEY, JSON.stringify(list)); }

  /* anonymous visit counting with GoatCounter (no cookies, no personal data).
     Set GOATCOUNTER to 'https://<your-code>.goatcounter.com/count'; leave it empty to turn counting off. */
  var GOATCOUNTER = 'https://adhybridlab.goatcounter.com/count';
  if (GOATCOUNTER && /^https?:$/.test(location.protocol)) {
    window.goatcounter = { endpoint: GOATCOUNTER };
    var gc = document.createElement('script');
    gc.async = true;
    gc.src = 'https://gc.zgo.at/count.js';
    document.head.appendChild(gc);
  }
  /* send a named event, e.g. track('complete/stage-3', 'Stage 3 marked complete') */
  function track(path, title) {
    if (!GOATCOUNTER) return;
    var send = function () {
      if (window.goatcounter && window.goatcounter.count) {
        window.goatcounter.count({ path: path, title: title, event: true });
        return true;
      }
      return false;
    };
    if (!send()) setTimeout(send, 1500);
  }

  /* interface strings for each site language */
  var STR = {
    en: { copy: 'Copy', copied: 'Copied', manual: 'Select & copy', copyLabel: 'Copy commands',
          progress: '{n} of 10 stages complete', mark: 'Mark stage {n} complete', marked: '✓ Stage {n} complete',
          visitors: '{n} visitors so far', finished: '{n} learners finished all 10 stages',
          cardDone: '✓ {n} completed', peers: '{n} learners have marked this stage complete' },
    es: { copy: 'Copiar', copied: 'Copiado', manual: 'Selecciona y copia', copyLabel: 'Copiar comandos',
          progress: '{n} de 10 etapas completadas', mark: 'Marcar la etapa {n} como completada', marked: '✓ Etapa {n} completada',
          visitors: '{n} visitantes hasta ahora', finished: '{n} estudiantes terminaron las 10 etapas',
          cardDone: '✓ {n} la completaron', peers: '{n} estudiantes han marcado esta etapa como completada' },
    'pt-br': { copy: 'Copiar', copied: 'Copiado', manual: 'Selecione e copie', copyLabel: 'Copiar comandos',
          progress: '{n} de 10 etapas concluídas', mark: 'Marcar a etapa {n} como concluída', marked: '✓ Etapa {n} concluída',
          visitors: '{n} visitantes até agora', finished: '{n} estudantes concluíram as 10 etapas',
          cardDone: '✓ {n} concluíram', peers: '{n} estudantes marcaram esta etapa como concluída' },
    de: { copy: 'Kopieren', copied: 'Kopiert', manual: 'Markieren und kopieren', copyLabel: 'Befehle kopieren',
          progress: '{n} von 10 Etappen abgeschlossen', mark: 'Etappe {n} als abgeschlossen markieren', marked: '✓ Etappe {n} abgeschlossen',
          visitors: '{n} Besucher bisher', finished: '{n} Lernende haben alle 10 Etappen abgeschlossen',
          cardDone: '✓ {n}-mal abgeschlossen', peers: '{n} Lernende haben diese Etappe als abgeschlossen markiert' },
    fr: { copy: 'Copier', copied: 'Copié', manual: 'Sélectionner et copier', copyLabel: 'Copier les commandes',
          progress: '{n} étapes terminées sur 10', mark: "Marquer l'étape {n} comme terminée", marked: '✓ Étape {n} terminée',
          visitors: '{n} visiteurs à ce jour', finished: '{n} apprenants ont terminé les 10 étapes',
          cardDone: "✓ {n} l'ont terminée", peers: '{n} apprenants ont marqué cette étape comme terminée' },
    tr: { copy: 'Kopyala', copied: 'Kopyalandı', manual: 'Seçip kopyalayın', copyLabel: 'Komutları kopyala',
          progress: '10 aşamadan {n} tanesi tamamlandı', mark: '{n}. aşamayı tamamlandı olarak işaretle', marked: '✓ {n}. aşama tamamlandı',
          visitors: 'Şimdiye kadar {n} ziyaretçi', finished: '{n} öğrenci 10 aşamanın tamamını bitirdi',
          cardDone: '✓ {n} kişi tamamladı', peers: '{n} öğrenci bu aşamayı tamamlandı olarak işaretledi' }
  };
  var lang = (document.documentElement.lang || 'en').toLowerCase();
  var T = STR[lang] || STR[lang.split('-')[0]] || STR.en;
  function t(key, n) { return T[key].replace('{n}', n); }

  /* close the language menu when clicking elsewhere */
  document.addEventListener('click', function (e) {
    document.querySelectorAll('details.langs[open]').forEach(function (d) { if (!d.contains(e.target)) d.removeAttribute('open'); });
  });

  /* report links: include the exact section the reader is looking at */
  document.querySelectorAll('a.report').forEach(function (a) {
    a.addEventListener('click', function () {
      try {
        var u = new URL(a.href);
        var page = u.searchParams.get('page') || '';
        if (location.hash) u.searchParams.set('page', page.split('#')[0] + location.hash);
        a.href = u.toString();
      } catch (e) { /* keep the static link */ }
    });
  });

  /* theme toggle (the initial theme is applied by an inline script in <head>) */
  var tb = document.querySelector('.themebtn');
  if (tb) {
    tb.addEventListener('click', function () {
      var root = document.documentElement;
      var cur = root.getAttribute('data-theme') ||
        (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = cur === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      store.set('adlab-theme', next);
    });
  }

  /* copy buttons on code blocks */
  document.querySelectorAll('.cb').forEach(function (b) {
    var pre = b.querySelector('pre');
    if (!pre) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = T.copy;
    btn.setAttribute('aria-label', T.copyLabel);
    btn.addEventListener('click', function () {
      var done = function (ok) {
        btn.textContent = ok ? T.copied : T.manual;
        setTimeout(function () { btn.textContent = T.copy; }, 1600);
      };
      try { navigator.clipboard.writeText(pre.textContent).then(function () { done(true); }, function () { done(false); }); }
      catch (e) { done(false); }
    });
    b.appendChild(btn);
  });

  /* "On this page" table of contents with scroll highlight */
  var toc = document.getElementById('toc');
  if (toc) {
    var levels = toc.getAttribute('data-levels') || 'h2';
    var heads = Array.prototype.slice.call(document.querySelectorAll('.doc ' + levels.split(',').join(', .doc ')));
    heads = heads.filter(function (h) { return h.id; });
    toc.innerHTML = heads.map(function (h) {
      var sub = h.tagName === 'H3' ? ' class="sub"' : '';
      var text = h.textContent.replace(/</g, '&lt;');
      return '<li><a' + sub + ' href="#' + h.id + '">' + text + '</a></li>';
    }).join('');
    var links = Array.prototype.slice.call(toc.querySelectorAll('a'));
    if ('IntersectionObserver' in window && heads.length) {
      var visible = {};
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
        var first = null;
        for (var i = 0; i < heads.length; i++) { if (visible[heads[i].id]) { first = heads[i].id; break; } }
        if (!first) return;
        links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + first); });
      }, { rootMargin: '-70px 0px -60% 0px' });
      heads.forEach(function (h) { io.observe(h); });
    }
  }

  /* progress: mark stages complete, show ticks */
  function paint() {
    var list = doneList();
    document.querySelectorAll('[data-stage-link]').forEach(function (el) {
      var n = Number(el.getAttribute('data-stage-link'));
      el.classList.toggle('done', list.indexOf(n) !== -1);
    });
    document.querySelectorAll('.card[data-n]').forEach(function (c) {
      var n = Number(c.getAttribute('data-n'));
      var isDone = list.indexOf(n) !== -1;
      c.classList.toggle('done', isDone);
      var t = c.querySelector('.tick');
      if (t) t.hidden = !isDone;
      var num = c.querySelector('.num');
      if (num) num.textContent = isDone ? '✓' : String(n);
    });
    var bar = document.querySelector('.progress .bar i');
    if (bar) {
      var count = list.filter(function (n) { return n >= 1 && n <= 10; }).length;
      bar.style.width = (count * 10) + '%';
      var lbl = document.getElementById('progress-label');
      if (lbl) lbl.textContent = t('progress', count);
    }
    var mark = document.getElementById('mark-done');
    if (mark) {
      var s = Number(mark.getAttribute('data-n'));
      var on = list.indexOf(s) !== -1;
      mark.setAttribute('aria-pressed', on ? 'true' : 'false');
      mark.textContent = on ? t('marked', s) : t('mark', s);
    }
  }
  var mark = document.getElementById('mark-done');
  if (mark) {
    mark.addEventListener('click', function () {
      var s = Number(mark.getAttribute('data-n'));
      var list = doneList();
      var i = list.indexOf(s);
      if (i === -1) list.push(s); else list.splice(i, 1);
      saveDone(list);
      if (i === -1) {
        track('complete/stage-' + s, 'Stage ' + s + ' marked complete');
        var all = list.filter(function (n) { return n >= 1 && n <= 10; }).length === 10;
        if (all) track('complete/all-stages', 'All 10 stages marked complete');
      }
      paint();
    });
  }
  var reset = document.getElementById('progress-reset');
  if (reset) {
    reset.addEventListener('click', function () { saveDone([]); paint(); });
  }
  paint();

  /* public counts from GoatCounter: visitors and stage completions.
     A number stays hidden until it reaches SHOW_FROM, so a new site doesn't show "2 visitors". */
  var SHOW_FROM = 10;
  var COUNTER = GOATCOUNTER.replace(/\/count$/, '/counter/');
  function fmt(n) {
    try { return new Intl.NumberFormat(document.documentElement.lang || 'en').format(n); } catch (e) { return String(n); }
  }
  function countText(key, n) { return T[key].replace('{n}', '<b>' + fmt(n) + '</b>'); }
  function getCount(path, cb) {
    var ck = 'adlab-count:' + path, hit = null;
    try { hit = JSON.parse(sessionStorage.getItem(ck) || 'null'); } catch (e) { /* no storage */ }
    if (hit && Date.now() - hit.t < 3600e3) { cb(hit.n); return; }
    fetch(COUNTER + encodeURIComponent(path) + '.json')
      .then(function (r) { return r.ok ? r.json() : { count: '0' }; })
      .then(function (d) {
        var n = parseInt(String(d.count || '0').replace(/\D/g, ''), 10) || 0;
        try { sessionStorage.setItem(ck, JSON.stringify({ n: n, t: Date.now() })); } catch (e) { /* no storage */ }
        cb(n);
      }, function () { /* offline or blocked: show nothing */ });
  }
  if (GOATCOUNTER && /^https?:$/.test(location.protocol) && window.fetch) {
    /* home page: total visitors and course finishers under the learning path heading */
    var head = document.querySelector('#path .sec-head > div');
    if (head) {
      var line = document.createElement('p');
      line.className = 'community';
      line.hidden = true;
      head.appendChild(line);
      var parts = {};
      var showLine = function () {
        var out = [];
        if (parts.v >= SHOW_FROM) out.push(countText('visitors', parts.v));
        if (parts.f >= SHOW_FROM) out.push(countText('finished', parts.f));
        line.innerHTML = out.join(' · ');
        line.hidden = !out.length;
      };
      getCount('TOTAL', function (n) { parts.v = n; showLine(); });
      getCount('complete/all-stages', function (n) { parts.f = n; showLine(); });
    }
    /* home page cards: how many completed each stage */
    document.querySelectorAll('.card[data-n]').forEach(function (c) {
      var meta = c.querySelector('.meta');
      if (!meta) return;
      getCount('complete/stage-' + c.getAttribute('data-n'), function (k) {
        if (k < SHOW_FROM) return;
        var s = document.createElement('span');
        s.className = 'peers';
        s.innerHTML = ' · ' + countText('cardDone', k);
        meta.appendChild(s);
      });
    });
    /* stage page: next to the "Mark complete" button */
    var markBtn = document.getElementById('mark-done');
    if (markBtn) {
      getCount('complete/stage-' + markBtn.getAttribute('data-n'), function (k) {
        var p = markBtn.parentNode.querySelector('p');
        if (k < SHOW_FROM || !p) return;
        var s = document.createElement('small');
        s.className = 'peers';
        s.innerHTML = countText('peers', k);
        p.appendChild(s);
      });
    }
  }
})();
