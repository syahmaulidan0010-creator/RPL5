/* Game kuis (berat) baru dimuat saat panel game dibuka, supaya website lebih ringan. */
(() => {
  const overlay = document.getElementById('gameOverlay');
  if (!overlay) return;
  let done = false;
  const load = () => {
    if (done) return;
    done = true;
    ['games/quiz-game.css', 'games/arcade-v4.css', 'games/learning-lab.css'].forEach(href => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      document.head.append(link);
    });
    ['games/learning-lab.js', 'games/quiz-game.js'].forEach(src => {
      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      document.body.append(script);
    });
  };
  /* dimuat begitu panel game dibuka */
  new MutationObserver((list, observer) => {
    if (overlay.classList.contains('open')) { load(); observer.disconnect(); }
  }).observe(overlay, { attributes: true, attributeFilter: ['class'] });
})();
