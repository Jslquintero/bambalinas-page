(() => {
  const elementos = Array.from(document.querySelectorAll('.revelar'));
  if (!elementos.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  try {
    document.documentElement.classList.add('js');

    for (const elemento of elementos) {
      if (elemento.getBoundingClientRect().top < window.innerHeight * 0.92) {
        elemento.classList.add('visible');
      }
    }

    const observador = new IntersectionObserver((entradas) => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue;
        entrada.target.classList.add('visible');
        observador.unobserve(entrada.target);
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    for (const elemento of elementos) {
      if (!elemento.classList.contains('visible')) observador.observe(elemento);
    }
  } catch {
    document.documentElement.classList.remove('js');
  }
})();
