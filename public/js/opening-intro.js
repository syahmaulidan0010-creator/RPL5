/* Intro teks: RPL 5 SMK Informatika Sumedang, huruf muncul satu per satu */
(() => {
  /* Ingat posisi beranda saat pindah halaman, agar tombol kembali tidak memutar intro lagi. */
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link || link.target === '_blank') return;
    try {
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      sessionStorage.setItem('rpl5-returning-from-page', '1');
      if (url.pathname.includes('/technology-lab/')) {
        sessionStorage.setItem('rpl5-home-scroll-y', String(Math.round(scrollY)));
      }
    } catch {}
  }, true);

  const intro = document.getElementById('openingIntro');
  if (!intro) return;
  if (document.documentElement.classList.contains('rpl5-returning')) {
    intro.classList.add('is-closed');
    return;
  }

  let delay = 0.25;
  intro.querySelectorAll('[data-letters]').forEach(el => {
    const text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.textContent = '';
    text.split(' ').forEach((word, i) => {
      if (i) el.append(' ');
      const wrap = document.createElement('span');
      wrap.className = 'intro-word';
      wrap.setAttribute('aria-hidden', 'true');
      [...word].forEach(ch => {
        const span = document.createElement('span');
        span.className = 'intro-char';
        span.textContent = ch;
        span.style.setProperty('--d', `${delay.toFixed(2)}s`);
        delay += el.classList.contains('intro-title') ? 0.11 : 0.035;
        wrap.append(span);
      });
      el.append(wrap);
    });
    delay += 0.15;
  });

  document.body.classList.add('intro-active');
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    intro.classList.add('is-closing');
    document.body.classList.remove('intro-active');
    setTimeout(() => intro.classList.add('is-closed'), 1100);
  };
  intro.addEventListener('click', close);
  addEventListener('keydown', close, { once: true });
  setTimeout(close, (delay + 0.8) * 1000);
})();
