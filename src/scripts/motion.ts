import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const all = <T extends Element>(selector: string) => gsap.utils.toArray<T>(selector);

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', (context) => {
  // as mãos se afastam com o scroll, o fio estica junto e arrebenta aos 30% do hero
  const scrub = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.hand-wrap--left', { xPercent: -30, ease: 'none', scrollTrigger: scrub });
  gsap.to('.hand-wrap--right', { xPercent: 30, ease: 'none', scrollTrigger: scrub });
  // 44vw de fio mais 16.5vw (30% de 55vw) de cada lado
  gsap.to('.thread', { scaleX: 1.75, ease: 'none', scrollTrigger: scrub });
  gsap.to('.thread i', {
    scaleX: 0,
    duration: 0.16,
    ease: 'power4.out',
    scrollTrigger: { trigger: '.hero', start: '30% top', toggleActions: 'play none none reverse' },
  });

  // projetos: o painel entra inteiro, nunca recortado, e começa assim que a borda de cima aparece na tela
  const panels = all<HTMLElement>('.panel');
  const hidden = (panel: Element) => (panel as HTMLElement).style.opacity === '0';
  gsap.set(panels, { opacity: 0, y: 20 });
  ScrollTrigger.batch(panels, {
    start: 'top bottom',
    once: true,
    onEnter: (targets) =>
      gsap.to(targets.filter(hidden), {
        opacity: 1,
        y: 0,
        duration: 0.2,
        ease: 'power4.out',
        stagger: 0.03,
        clearProps: 'opacity,transform',
      }),
  });
  // quem chega pelo teclado vê o painel na hora, sem animação
  const onFocus = (event: FocusEvent) => {
    const panel = (event.target as Element).closest('.panel');
    if (panel && hidden(panel)) gsap.set(panel, { clearProps: 'opacity,transform', overwrite: true });
  };
  addEventListener('focusin', onFocus);

  all<HTMLElement>('.stamped').forEach((title) => {
    gsap.from(title, {
      scale: 1.15,
      opacity: 0,
      duration: 0.18,
      ease: 'power4.out',
      scrollTrigger: { trigger: title, start: 'top 80%', once: true },
    });
  });

  // a aranha desce tensa na ponta do fio, para firme e balança um pouco pelo topo
  const swing = gsap.to('.drop', {
    keyframes: { rotation: [0, 2, -1.3, 0.8, -0.4, 0], easeEach: 'sine.inOut' },
    duration: 2.6,
    paused: true,
  });
  const thread = () => document.querySelector<HTMLElement>('.drop i')!.offsetHeight;
  gsap
    .timeline({
      defaults: { ease: 'none' },
      onComplete: () => swing.restart(),
      scrollTrigger: {
        trigger: '#contato',
        start: 'top 85%',
        end: 'clamp(bottom bottom)',
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    })
    .from('.drop i', { scaleY: 0 }, 0)
    .from('.spider', { y: () => -thread() }, 0);

  document.fonts.ready.then(() => ScrollTrigger.refresh());

  Promise.all(all<HTMLImageElement>('.hand img').map((img) => img.decode().catch(() => {}))).then(() => {
    if (root.classList.contains('anim')) context.add(enterHero);
  });

  return () => removeEventListener('focusin', onFocus);
});

function enterHero() {
  const hands = all<HTMLElement>('.hand');
  const pose = (hand: HTMLElement) => {
    const m = new DOMMatrix(getComputedStyle(hand).transform);
    return { x: m.e, y: m.f, rotation: (Math.atan2(m.b, m.a) * 180) / Math.PI };
  };

  // html.anim é o quadro inicial e o CSS sem ela é o final: mede um, solta a classe e anima até o outro
  const poses = hands.map(pose);
  const { clipPath } = getComputedStyle(document.querySelector('.thread')!);
  root.classList.remove('anim');

  // mãos, fio e nome usam a mesma curva: o fio continua preso às pontas e o nome abre entre elas
  const part = { duration: 0.95, ease: 'expo.out' };
  const PART = 0.15;
  const timeline = gsap.timeline({ onComplete: stopListening });
  hands.forEach((hand, i) => timeline.from(hand, { ...poses[i], ...part, clearProps: 'transform' }, PART));
  timeline
    .fromTo('.thread, .hero h1', { clipPath }, { clipPath: 'inset(0% 0%)', ...part, clearProps: 'clipPath' }, PART)
    .from('.hero .stamp', { scale: 1.15, opacity: 0, duration: 0.18, ease: 'power4.out', clearProps: 'all' }, PART + 0.3);

  // qualquer gesto conclui a entrada
  const gestures = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
  const finish = () => timeline.progress(1);
  function stopListening() {
    gestures.forEach((name) => removeEventListener(name, finish));
  }
  gestures.forEach((name) => addEventListener(name, finish, { passive: true }));
}
