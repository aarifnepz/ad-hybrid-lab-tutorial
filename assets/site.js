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
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy commands');
    btn.addEventListener('click', function () {
      var done = function (ok) {
        btn.textContent = ok ? 'Copied' : 'Select & copy';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1600);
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
      if (lbl) lbl.textContent = count + ' of 10 stages complete';
    }
    var mark = document.getElementById('mark-done');
    if (mark) {
      var s = Number(mark.getAttribute('data-n'));
      var on = list.indexOf(s) !== -1;
      mark.setAttribute('aria-pressed', on ? 'true' : 'false');
      mark.textContent = on ? '✓ Stage ' + s + ' complete' : 'Mark stage ' + s + ' complete';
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
      paint();
    });
  }
  var reset = document.getElementById('progress-reset');
  if (reset) {
    reset.addEventListener('click', function () { saveDone([]); paint(); });
  }
  paint();
})();
