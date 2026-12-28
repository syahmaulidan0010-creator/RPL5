/* Navbar: penanda meluncur, animasi tombol menu, dan transisi antar bagian */
(() => {
  const header = document.querySelector('.site-header');
  const menu = document.getElementById('navMenu');
  const toggle = document.getElementById('menuToggle');
  if (!header || !menu) return;

  const links = [...menu.querySelectorAll('a')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clean = path => path.replace(/\.html$/, '').replace(/\/index$/, '/');

  /* halaman terpisah: tandai menu yang sedang dibuka */
  const here = clean(location.pathname);
  links.forEach(link => {
    const url = new URL(link.href);
    if (!url.hash && clean(url.pathname) === here) link.classList.add('active');
    if (here.endsWith('/profil-siswa') && url.hash === '#students') link.classList.add('active');
  });

  const pill = document.createElement('i');
  pill.className = 'nav-pill';
  pill.setAttribute('aria-hidden', 'true');
  menu.prepend(pill);

  const move = target => {
    const link = target || menu.querySelector('a.active');
    if (!link) { pill.style.opacity = '0'; return; }
    pill.style.opacity = '1';
    pill.style.width = `${link.offsetWidth}px`;
    pill.style.height = `${link.offsetHeight}px`;
    pill.style.translate = `${link.offsetLeft}px ${link.offsetTop}px`;
  };
  move();
  requestAnimationFrame(() => pill.classList.add('siap'));
  links.forEach(link => {
    link.addEventListener('pointerenter', () => move(link));
    link.addEventListener('focus', () => move(link));
    new MutationObserver(() => move()).observe(link, { attributes: true, attributeFilter: ['class'] });
  });
  menu.addEventListener('pointerleave', () => move());
  addEventListener('resize', () => move());
  document.fonts?.ready.then(() => move());

  /* tombol menu di HP */
  if (toggle) {
    const veil = document.createElement('div');
    veil.className = 'nav-tirai';
    header.prepend(veil);
    const close = () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    };
    new MutationObserver(() => {
      const open = menu.classList.contains('open');
      header.classList.toggle('menu-buka', open);
      toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    }).observe(menu, { attributes: true, attributeFilter: ['class'] });
    toggle.addEventListener('click', () => {
      toggle.classList.remove('denyut');
      void toggle.offsetWidth;
      toggle.classList.add('denyut');
    });
    veil.addEventListener('click', close);
    addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
    links.forEach(link => link.addEventListener('click', close));
  }

  /* pindah bagian di halaman yang sama: isi muncul halus */
  links.forEach(link => link.addEventListener('click', () => {
    const url = new URL(link.href);
    if (!url.hash || clean(url.pathname) !== here || calm) return;
    const section = document.querySelector(url.hash);
    const box = section?.querySelector(':scope > .container, :scope > .hero-content') || section;
    box?.animate(
      [{ opacity: 0.15, translate: '0 34px' }, { opacity: 1, translate: '0 0' }],
      { duration: 700, delay: 180, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }
    );
  }));
})();
