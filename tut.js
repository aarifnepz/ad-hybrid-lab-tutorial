{
  document.querySelectorAll('.cb').forEach(function (b) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = 'Copy';
    btn.addEventListener('click', function () {
      var txt = b.querySelector('pre').textContent;
      var done = function (ok) {
        btn.textContent = ok ? 'Copied' : 'Select & copy';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1500);
      };
      try { navigator.clipboard.writeText(txt).then(function () { done(true); }, function () { done(false); }); }
      catch (e) { done(false); }
    });
    b.appendChild(btn);
  });
}
