/* ---------- one-chapter-per-page router ----------
   Keeps a single DOM: shows only the blocks of the active page, hides the rest.
   A "page" is start | ch1..ch13 | help. Chapter blocks carry data-ch; other
   routable blocks carry data-pg. Chrome (nav, progress, footer, pager) stays. */
(function () {
  const ORDER = ['start', 'ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'ch7', 'ch8', 'ch9', 'ch10', 'ch11', 'ch12', 'ch13', 'help'];
  const blocks = [...document.querySelectorAll('[data-ch],[data-pg]')];
  const navLinks = [...document.querySelectorAll('#nav a')];
  const pager = document.getElementById('pager');
  const pageOf = el => el.getAttribute('data-ch') || el.getAttribute('data-pg');

  // short label per page, taken from the nav link that targets it
  const LABEL = {};
  navLinks.forEach(a => { LABEL[a.getAttribute('href').slice(1)] = a.textContent.trim(); });

  function resolve() {
    const h = location.hash.replace('#', '');
    if (!h) return {page: 'start', to: null};
    if (ORDER.includes(h)) return {page: h, to: null};
    const el = document.getElementById(h);          // sub-anchor (e.g. #kit)
    if (el) { const b = el.closest('[data-ch],[data-pg]'); if (b) return {page: pageOf(b), to: h}; }
    return {page: 'start', to: null};
  }

  function render() {
    const {page, to} = resolve();
    blocks.forEach(b => { b.hidden = pageOf(b) !== page; });
    navLinks.forEach(a => {
      const on = a.getAttribute('href') === '#' + page;
      a.classList.toggle('on', on);
      if (on) a.scrollIntoView({block: 'nearest', inline: 'center'});
    });
    const i = ORDER.indexOf(page);
    const prev = i > 0 ? ORDER[i - 1] : null;
    const next = i < ORDER.length - 1 ? ORDER[i + 1] : null;
    pager.innerHTML =
      (prev ? '<a class="btn line" href="#' + prev + '">فصل قبل: ' + LABEL[prev] + '</a>' : '<span></span>') +
      (next ? '<a class="btn teal" href="#' + next + '">فصل بعد: ' + LABEL[next] + '</a>' : '<span></span>');
    const t = to && document.getElementById(to);
    if (t && !t.hidden) t.scrollIntoView(); else window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', render);
  render();
})();
