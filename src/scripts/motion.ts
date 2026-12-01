// Animações do site: rolagem suave (Lenis) + revelações no scroll (GSAP).
// Marque qualquer elemento no HTML com:
//   data-reveal           -> aparece subindo quando entra na tela
//   data-reveal-stagger   -> os filhos aparecem um depois do outro
//   data-split            -> letras sobem de dentro de uma máscara (use nos títulos grandes)
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;

if (!reduzido) {
  lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

function iniciar() {
  document.documentElement.classList.add('js');
  if (reduzido) return;

  // links de âncora (#indice etc.) usam a rolagem suave
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const alvo = a.getAttribute('href');
      if (!alvo || alvo === '#') return;
      e.preventDefault();
      lenis?.scrollTo(alvo, { offset: -20 });
    });
  });

  // títulos: letras sobem
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    gsap.from(el.querySelectorAll('.letra'), {
      yPercent: 110,
      duration: 1.1,
      ease: 'expo.out',
      stagger: 0.035,
      delay: Number(el.dataset.delay ?? 0),
    });
  });

  // revelações ao entrar na tela (IntersectionObserver: funciona mesmo
  // quando imagens carregam depois e mudam a altura da página)
  const io = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target as HTMLElement;
        io.unobserve(el);
        if (el.hasAttribute('data-reveal-stagger')) {
          gsap.to(el.children, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.07 });
        } else if (el.hasAttribute('data-fio')) {
          gsap.to(el, { scaleX: 1, duration: 1.4, ease: 'expo.out' });
        } else {
          gsap.to(el, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' });
        }
      });
    },
    { rootMargin: '0px 0px -5% 0px' },
  );
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => { gsap.set(el, { y: 40, opacity: 0 }); io.observe(el); });
  gsap.utils.toArray<HTMLElement>('[data-reveal-stagger]').forEach((el) => { gsap.set(el.children, { y: 24, opacity: 0 }); io.observe(el); });
  gsap.utils.toArray<HTMLElement>('[data-fio]').forEach((el) => { gsap.set(el, { scaleX: 0, transformOrigin: 'left center' }); io.observe(el); });
  // garantia: se algo ficar escondido por qualquer motivo, mostra depois de 4 s
  setTimeout(() => {
    document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-stagger] > *').forEach((el) => {
      if (getComputedStyle(el).opacity === '0' && el.getBoundingClientRect().top < innerHeight) gsap.to(el, { y: 0, opacity: 1, duration: 0.6 });
    });
  }, 4000);

  // figuras com leve parallax
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    gsap.to(el, {
      yPercent: -12,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}

// compatível com as View Transitions do Astro (navegação sem recarregar)
document.addEventListener('astro:page-load', () => {
  lenis?.scrollTo(0, { immediate: true });
  iniciar();
});
document.addEventListener('astro:before-swap', () => {
  ScrollTrigger.getAll().forEach((t) => t.kill());
});
