/* Intro RPL 5: cincin logo, huruf dari depan, lalu lingkaran membuka beranda */
(() => {
  /* Ingat posisi beranda saat pindah halaman, agar tombol kembali tidak memutar intro lagi. */
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link || link.target === '_blank') return;
    try {
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      sessionStorage.setItem('rpl5-returning-from-page', '1');
    } catch {}
  }, true);

  const intro = document.getElementById('openingIntro');
  if (!intro) return;
  if (document.documentElement.classList.contains('rpl5-returning')) {
    intro.classList.add('selesai');
    return;
  }
  const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.body.classList.add('intro-active');
  intro.querySelectorAll('[data-huruf]').forEach(el => {
    const teks = el.dataset.huruf;
    el.setAttribute('aria-label', teks);
    [...teks].forEach((c, i) => {
      const s = document.createElement('span');
      s.textContent = c === ' ' ? '\u00a0' : c;
      s.style.setProperty('--d', (+el.dataset.mulai + i * +el.dataset.jeda) + 's');
      el.append(s);
    });
  });
  /* titik cahaya yang berkumpul, lalu melesat saat keluar */
  const cv = intro.querySelector('canvas'), ctx = cv.getContext('2d');
  const w = cv.width = innerWidth, h = cv.height = innerHeight;
  const titik = Array.from({ length: innerWidth < 700 ? 60 : 130 }, () => ({ a: Math.random() * 6.283, r: Math.random() * Math.hypot(w, h) / 2 + 60, v: Math.random() * .5 + .15, s: Math.random() * 1.6 + .4 }));
  let cepat = false, hidup = true;
  (function gambar() {
    if (!hidup || tenang) return;
    ctx.clearRect(0, 0, w, h);
    titik.forEach(t => {
      const lama = t.r;
      t.r += cepat ? t.r * .09 + 2 : -t.v;
      if (t.r < 40) t.r = Math.hypot(w, h) / 2;
      const x = Math.cos(t.a), y = Math.sin(t.a);
      ctx.strokeStyle = 'rgba(191,219,254,.75)';
      ctx.lineWidth = t.s;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(w / 2 + x * lama, h / 2 + y * lama);
      ctx.lineTo(w / 2 + x * t.r + .1, h / 2 + y * t.r);
      ctx.stroke();
    });
    requestAnimationFrame(gambar);
  })();
  const angka = intro.querySelector('.muat b'), awal = performance.now();
  (function hitung(now) {
    const p = Math.min(1, Math.max(0, (now - awal - 1000) / 2200));
    angka.textContent = Math.round(p * 100) + '%';
    if (p < 1 && hidup) requestAnimationFrame(hitung);
  })(awal);
  let tutup = false;
  const keluar = () => {
    if (tutup) return;
    tutup = true; cepat = true;
    intro.classList.add('keluar');
    document.body.classList.remove('intro-active');
    setTimeout(() => { hidup = false; intro.classList.add('selesai'); }, 1600);
  };
  intro.addEventListener('click', keluar);
  addEventListener('keydown', keluar, { once: true });
  setTimeout(keluar, 3500);
})();
