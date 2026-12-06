// Animaciones ligadas al scroll, sin dependencias.
// - [data-reveal] y [data-words]: reciben .is-in al entrar en pantalla (una sola vez).
// - [data-scroll]: reciben --p (0 a 1) según su avance en la pantalla.
//     view  (por defecto): 0 cuando asoma por abajo, 1 cuando sale por arriba.
//     exit : 0 con su borde superior arriba del todo, 1 cuando ya salió.
//     focus: 0 cuando su borde superior cruza data-start (fracción de alto), 1 en data-end.
// - [data-stack]: cada hijo recibe --o (0 a 1), cuánto lo tapa el siguiente.
// Solo usa transform y opacity en CSS, escucha el scroll de forma pasiva y
// calcula en requestAnimationFrame solo lo que está cerca de la pantalla.

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

function reveals() {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal], [data-words]');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0 },
  );
  els.forEach((el) => io.observe(el));
}

const clamp = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

function scrubs() {
  const items = [...document.querySelectorAll<HTMLElement>('[data-scroll]')];
  const stacks = [...document.querySelectorAll<HTMLElement>('[data-stack]')];
  if (!items.length && !stacks.length) return;

  const active = new Set<HTMLElement>();
  let vh = window.innerHeight;
  let queued = false;

  const progress = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    const mode = el.dataset.scroll;
    if (mode === 'exit') return -r.top / Math.max(1, r.height);
    if (mode === 'focus') {
      const s = parseFloat(el.dataset.start ?? '0.9') * vh;
      const e = parseFloat(el.dataset.end ?? '0.3') * vh;
      return (s - r.top) / (s - e);
    }
    return (vh - r.top) / (vh + r.height);
  };

  const frame = () => {
    queued = false;
    for (const el of active) {
      if (el.hasAttribute('data-stack')) {
        const kids = [...el.children] as HTMLElement[];
        kids.forEach((kid, i) => {
          const next = kids[i + 1];
          if (!next) return;
          const a = kid.firstElementChild!.getBoundingClientRect();
          const b = next.getBoundingClientRect();
          kid.style.setProperty('--o', clamp((a.bottom - b.top) / a.height).toFixed(3));
        });
      } else {
        el.style.setProperty('--p', clamp(progress(el)).toFixed(4));
      }
    }
  };
  const queue = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(frame);
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) active.add(el);
        else active.delete(el);
      }
      queue();
    },
    { rootMargin: '25% 0px 25% 0px' },
  );
  [...items, ...stacks].forEach((el) => io.observe(el));

  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener(
    'resize',
    () => {
      vh = window.innerHeight;
      queue();
    },
    { passive: true },
  );
  queue();
}

reveals();
if (!reduce.matches) scrubs();
