/**
 * Aparición suave al hacer scroll para los elementos con `data-reveal`.
 * Solo se ocultan los que están fuera de pantalla: lo visible al cargar no
 * parpadea y, sin JavaScript, todo se ve igual.
 */
let observer: IntersectionObserver | undefined;

export function initReveal() {
  observer?.disconnect();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  observer = new IntersectionObserver((entries) => {
    let order = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target as HTMLElement;
      observer?.unobserve(el);
      el.style.opacity = '';
      el.animate(
        [
          { opacity: 0, translate: '0 20px' },
          { opacity: 1, translate: '0 0' },
        ],
        {
          duration: 550,
          // Escalonado entre los que entran a la vez
          delay: Math.min(order++, 5) * 70,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'backwards',
        },
      );
    }
  });

  for (const el of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
    if (el.getBoundingClientRect().top < window.innerHeight) continue;
    el.style.opacity = '0';
    observer.observe(el);
  }
}
