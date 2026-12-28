/* Animasi masuk tombol akses cepat */
document.querySelectorAll('.qa').forEach(qa => {
  if (!('IntersectionObserver' in window)) return;
  qa.classList.add('siap');
  new IntersectionObserver((entries, obs) => {
    if (entries[0].isIntersecting) { qa.classList.add('tampil'); obs.disconnect(); }
  }, { threshold: 0.3 }).observe(qa);
});
