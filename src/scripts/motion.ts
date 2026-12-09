// Subtle motion: reveal on scroll, count-up numbers, flow diagrams drawing in.
// Everything renders its final state without JS; with prefers-reduced-motion
// nothing animates.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const targets = document.querySelectorAll<HTMLElement>('.reveal, .flow, [data-count]');
if (reduce || !('IntersectionObserver' in window)) {
  targets.forEach((el) => el.classList.add('visible'));
} else {
  const countUp = (el: HTMLElement) => {
    const end = Number(el.dataset.count);
    const suffix = el.dataset.suffix ?? '';
    const start = performance.now();
    const dur = 1200;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * eased).toLocaleString('en-US') + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        el.classList.add('visible');
        if (el.dataset.count) countUp(el);
        io.unobserve(el);
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );
  document.documentElement.classList.add('motion');
  targets.forEach((el) => {
    if (el.dataset.count) el.textContent = '0' + (el.dataset.suffix ?? '');
    io.observe(el);
  });
}
