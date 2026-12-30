/* Menu, the biography copy button and the photograph viewer. */
{
  const closeMenus = () => document.querySelectorAll('.nav.is-open').forEach(n => {
    n.classList.remove('is-open'); n.querySelector('.menu-tile').setAttribute('aria-expanded', 'false'); document.body.classList.remove('locked');
  });
  document.addEventListener('click', ev => {
    const tile = ev.target.closest('.menu-tile');
    if (tile) {
      const n = tile.closest('.nav'), open = n.classList.toggle('is-open');
      tile.setAttribute('aria-expanded', String(open)); document.body.classList.toggle('locked', open); return;
    }
    const link = ev.target.closest('.nav-links a'); if (link) closeMenus();
    const copy = ev.target.closest('.copy');
    if (copy) {
      const text = copy.closest('.kit-copy').querySelector('.bio').textContent;
      const say = w => { copy.textContent = w; setTimeout(() => { copy.textContent = 'Copy this biography'; }, 2200); };
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => say('Copied'), () => say('Select the text to copy it'));
    }
  });
  addEventListener('keydown', ev => { if (ev.key === 'Escape') closeMenus(); });
  /* Photographs open large, with the lens and settings each file recorded. */
  const vw = document.querySelector('.viewer');
  if (vw && vw.showModal) {
    const big = vw.querySelector('img'), stage = vw.querySelector('.vw-stage'), meta = vw.querySelector('.vw-meta'), size = vw.querySelector('.vw-size');
    let set = [], at = 0, from = null;
    const fit = on => { stage.classList.toggle('is-actual', !on); size.textContent = on ? 'Actual size' : 'Fit to screen'; };
    const show = i => {
      at = (i + set.length) % set.length; const a = set[at], small = a.querySelector('img'), src = a.getAttribute('href');
      fit(true); big.src = small.currentSrc || small.src; big.alt = small.alt; big.dataset.full = src;
      const full = new Image(); full.onload = () => { if (big.dataset.full === src) big.src = src; }; full.src = src;
      vw.querySelector('.vw-place').textContent = a.dataset.place;
      const rows = [['Lens', a.dataset.lens], ['Focal length', a.dataset.focal], ['Aperture', a.dataset.aperture], ['Shutter', a.dataset.shutter], ['ISO', a.dataset.iso]].filter(r => r[1]);
      meta.replaceChildren(...rows.map(([k, v]) => { const d = document.createElement('div'), t = document.createElement('dt'), x = document.createElement('dd'); t.textContent = k; x.textContent = v; d.append(t, x); return d; }));
      meta.hidden = !rows.length;
      vw.querySelector('.vw-count').textContent = set.length > 1 ? (at + 1) + ' of ' + set.length : '';
      vw.querySelectorAll('.vw-prev, .vw-next').forEach(b => { b.hidden = set.length < 2; });
    };
    const done = () => { big.removeAttribute('src'); delete big.dataset.full; if (from) { from.focus(); from = null; } };
    document.addEventListener('click', ev => {
      const a = ev.target.closest('.zoom'); if (!a) return;
      ev.preventDefault(); from = a; a.focus(); set = [...a.closest('.page').querySelectorAll('.zoom')]; show(set.indexOf(a)); vw.showModal();
    });
    vw.addEventListener('click', ev => {
      if (ev.target.closest('.vw-close') || ev.target === vw) { vw.close(); done(); }
      else if (ev.target.closest('.vw-prev')) show(at - 1);
      else if (ev.target.closest('.vw-next')) show(at + 1);
      else if (ev.target.closest('.vw-size') || ev.target === big) fit(stage.classList.contains('is-actual'));
    });
    vw.addEventListener('keydown', ev => { if (ev.key === 'ArrowLeft') show(at - 1); if (ev.key === 'ArrowRight') show(at + 1); });
    vw.addEventListener('close', () => done());
  }
}
/* Visitor numbers, through Google Analytics. Nothing is used for adverts. */
{
  const ID = 'G-HB9HS0N2FJ';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
  gtag('js', new Date());
  gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.append(s);
}
