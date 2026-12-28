/* Animasi halus saat pindah tab filter */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.addEventListener('click', event => {
    if (!event.target.closest('.filter-btn, .filter-button')) return;
    requestAnimationFrame(() => {
      let i = 0;
      document.querySelectorAll('.student-card, .frame-card').forEach(card => {
        if (!card.offsetParent || !card.animate) return;
        if (card.classList.contains('reveal')) card.classList.add('visible');
        card.animate(
          [{ opacity: 0, translate: '0 26px', scale: '.94' }, { opacity: 1, translate: '0 0', scale: '1' }],
          { duration: 450, delay: Math.min(i++, 9) * 45, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }
        );
      });
    });
  });
})();
