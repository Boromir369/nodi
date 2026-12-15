// Jazyk podla prehliadaca (slovencina aj pre cestinu), da sa prepnut odkazom hore alebo ?lang=sk|en.
// Vyber sa neuklada do telefonu ani do cookies, prenasa sa v adrese odkazov.
(function () {
  const q = new URLSearchParams(location.search);
  const all = s => document.querySelectorAll(s);
  function show(l, keep) {
    all('[data-lang]').forEach(e => { e.hidden = e.dataset.lang !== l; });
    document.documentElement.lang = l;
    document.title = document.querySelector(`[data-lang="${l}"][data-title]`).dataset.title;
    all('video').forEach(v => v.pause());
    if (keep) all('a[data-in]').forEach(a => {
      const [path, hash] = a.getAttribute('href').split('#');
      a.setAttribute('href', path.split('?')[0] + '?lang=' + l + (hash ? '#' + hash : ''));
    });
  }
  const ql = q.get('lang');
  const pref = (navigator.languages || [navigator.language || 'en']).map(x => x.slice(0, 2));
  const known = ql === 'sk' || ql === 'en';
  show(known ? ql : pref.some(x => x === 'sk' || x === 'cs') ? 'sk' : 'en', known);
  all('[data-set]').forEach(a => { a.onclick = e => { e.preventDefault(); show(a.dataset.set, true); }; });
  // po prepnuti jazyka treba znova najst miesto na stranke (#instalacia)
  if (location.hash) { const t = [...all(`[data-id="${CSS.escape(location.hash.slice(1))}"]`)].find(e => e.offsetParent); if (t) t.scrollIntoView({ behavior: 'instant' }); }
  all('a[data-jump]').forEach(a => { a.onclick = e => {
    e.preventDefault(); a.closest('[data-lang]').querySelector(`[data-id="${a.dataset.jump}"]`).scrollIntoView();
  }; });

  // Displej v uvode: klik na upozornenie ho ukaze na displeji.
  all('.hero-demo').forEach(demo => {
    const image = demo.querySelector('svg image'), svg = demo.querySelector('svg');
    const text = demo.querySelector('.pick p'), buttons = [...demo.querySelectorAll('button')];
    const dir = 'img/' + demo.closest('[data-lang]').dataset.lang + '/';
    let touched = false;
    function pick(b) {
      image.setAttribute('href', dir + b.dataset.img + '.png');
      text.textContent = b.dataset.say;
      svg.setAttribute('aria-label', b.textContent + ': ' + b.dataset.say);
      buttons.forEach(x => x.setAttribute('aria-pressed', x === b));
    }
    buttons.forEach(b => { new Image().src = dir + b.dataset.img + '.png'; b.onclick = () => { touched = true; pick(b); }; });
    // jediny pohyb bez kliknutia: hodiny a po chvili niekto vola
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!calm) { pick(buttons[buttons.length - 1]); setTimeout(() => { if (!touched) pick(buttons[0]); }, 1400); }
  });
})();
