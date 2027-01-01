import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const all = <T extends Element>(selector: string) => gsap.utils.toArray<T>(selector);

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', (context) => {
  const scrub = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.hand-wrap--left', { xPercent: -30, ease: 'none', scrollTrigger: scrub });
  gsap.to('.hand-wrap--right', { xPercent: 30, ease: 'none', scrollTrigger: scrub });

  // projetos: cada painel é impresso da esquerda para a direita, uma vez
  const panels = all<HTMLElement>('.panel');
  const hidden = (panel: Element) => (panel as HTMLElement).style.clipPath !== '';
  const reveal = (targets: Element[]) =>
    gsap.to(targets.filter(hidden), {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 0.5,
      ease: 'power4.out',
      stagger: 0.08,
      clearProps: 'clipPath',
    });
  gsap.set(panels, { clipPath: 'inset(0% 100% 0% 0%)' });
  ScrollTrigger.batch(panels, { start: 'top 80%', once: true, onEnter: reveal });
  // quem chega pelo teclado vê o painel na hora, sem animação
  const onFocus = (event: FocusEvent) => {
    const panel = (event.target as Element).closest('.panel');
    if (panel && hidden(panel)) gsap.set(panel, { clearProps: 'clipPath', overwrite: true });
  };
  addEventListener('focusin', onFocus);

  all<SVGElement>('.web').forEach((web) => {
    gsap.fromTo(
      web.querySelectorAll('.strand'),
      { strokeDasharray: '1 1', strokeDashoffset: 1 },
      {
        strokeDashoffset: 0,
        ease: 'none',
        stagger: 0.06,
        scrollTrigger: { trigger: web, start: 'top bottom', end: 'bottom 55%', scrub: true },
      },
    );
  });

  all<HTMLElement>('.stamped').forEach((title) => {
    gsap.from(title, {
      scale: 1.15,
      opacity: 0,
      duration: 0.18,
      ease: 'power4.out',
      scrollTrigger: { trigger: title, start: 'top 80%', once: true },
    });
  });

  gsap.from('.drop', {
    yPercent: -100,
    ease: 'none',
    scrollTrigger: { trigger: '.drop', start: 'top bottom', end: 'max', scrub: true },
  });

  document.fonts.ready.then(() => ScrollTrigger.refresh());

  Promise.all(all<HTMLImageElement>('.hand img').map((img) => img.decode().catch(() => {}))).then(() => {
    if (root.classList.contains('anim')) context.add(enterHero);
  });

  return () => removeEventListener('focusin', onFocus);
});

function enterHero() {
  const [left, right] = all<HTMLElement>('.hand');
  const [leftTip, rightTip] = all<SVGElement>('.tip');
  const origin = document.querySelector('.hero')!.getBoundingClientRect();
  const at = (tip: Element) => {
    const { x, y } = tip.getBoundingClientRect();
    return { x: x - origin.x, y: y - origin.y };
  };
  const pose = (hand: HTMLElement) => {
    const m = new DOMMatrix(getComputedStyle(hand).transform);
    return { x: m.e, y: m.f, rotation: (Math.atan2(m.b, m.a) * 180) / Math.PI };
  };

  // mede o quadro inicial (html.anim) e depois o final (só CSS)
  const from = { left: pose(left), right: pose(right), a: at(leftTip), b: at(rightTip) };
  root.classList.remove('anim');
  const to = { a: at(leftTip), b: at(rightTip) };

  const part = { duration: 0.95, ease: 'expo.out' };
  const PART = 0.15;
  const SNAP = 0.3;
  const thread = ({ a, b }: typeof to) => ({ x: a.x, y: a.y, scaleX: b.x - a.x || 1, scaleY: b.y - a.y || 1 });

  // onde as pontas estão quando o fio arrebenta
  const p = gsap.parseEase(part.ease)((SNAP - PART) / part.duration);
  const half = {
    x: gsap.utils.interpolate(from.b.x - from.a.x, to.b.x - to.a.x, p) / 2,
    y: gsap.utils.interpolate(from.b.y - from.a.y, to.b.y - to.a.y, p) / 2,
  };
  const ends = all<SVGPathElement>('.tip path');
  ends.forEach((path, i) => {
    const [x, y] = i ? [-half.x, -half.y] : [half.x, half.y];
    path.setAttribute('d', `M0 0Q${x / 2} ${y / 2 + 14} ${x} ${y}`);
    path.style.strokeDasharray = `${path.getTotalLength()}`;
  });

  const timeline = gsap
    .timeline({ onComplete: stopListening })
    .set('.thread', { visibility: 'visible' }, 0)
    .from(left, { ...from.left, ...part }, PART)
    .from(right, { ...from.right, ...part }, PART)
    .fromTo('.thread path', { ...thread(from), svgOrigin: '0 0' }, { ...thread(to), ...part }, PART)
    .set('.thread', { visibility: 'hidden' }, SNAP)
    .set('.tip', { visibility: 'visible' }, SNAP)
    .to(ends, { strokeDashoffset: (_, path: SVGPathElement) => path.getTotalLength(), duration: 0.25, ease: 'power3.out' }, SNAP)
    .set('.tip', { visibility: 'hidden' }, SNAP + 0.25)
    .fromTo(
      '.hero h1',
      { clipPath: 'inset(0% 50%)' },
      { clipPath: 'inset(0% 0%)', duration: 0.55, ease: 'power4.out', clearProps: 'clipPath' },
      SNAP,
    );

  // qualquer gesto conclui a entrada
  const gestures = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
  const finish = () => timeline.progress(1);
  function stopListening() {
    gestures.forEach((name) => removeEventListener(name, finish));
  }
  gestures.forEach((name) => addEventListener(name, finish, { passive: true }));
}
