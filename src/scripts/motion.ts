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

  // projetos: cada painel é carimbado inteiro, nunca recortado, assim que a borda de cima aparece na tela
  const panels = all<HTMLElement>('.panel');
  const stamps = new Map(panels.map((panel) => [panel as Element, stampPanel(panel)]));
  ScrollTrigger.batch(panels, {
    start: 'top bottom',
    once: true,
    onEnter: (targets) =>
      targets.forEach((panel, i) => {
        const stamp = stamps.get(panel)!;
        if (!stamp.progress()) stamp.delay(i * 0.04).restart(true);
      }),
  });
  // quem chega pelo teclado vê o painel na hora, sem animação
  const onFocus = (event: FocusEvent) => {
    const panel = (event.target as Element).closest('.panel');
    if (panel) stamps.get(panel)!.progress(1);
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

  document.fonts.ready.then(() => ScrollTrigger.refresh());

  Promise.all(all<HTMLImageElement>('.hand img').map((img) => img.decode().catch(() => {}))).then(() => {
    if (root.classList.contains('anim')) context.add(enterHero);
  });

  return () => removeEventListener('focusin', onFocus);
});

// primeiro a folha bate, depois a tinta assenta: a sombra do InduTime sai de trás do papel e o selo do Jester Vision bate por cima
function stampPanel(panel: HTMLElement) {
  const timeline = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } });
  timeline.from(panel, { scale: 1.03, opacity: 0, duration: 0.16, clearProps: 'transform,opacity' });

  // recorte só do lado de fora do papel: revela a sombra e não encosta no texto
  const sheet = panel.querySelector('.panel--indutime article');
  if (sheet) {
    const [shut, open] = ['inset(0px 0px 0px 0px)', 'inset(0px -12px -12px 0px)'];
    timeline.fromTo(sheet, { clipPath: shut }, { clipPath: open, duration: 0.2, clearProps: 'clipPath' }, 0.12);
  }

  const seal = panel.querySelector('.stamp');
  if (seal) {
    timeline
      .fromTo(seal, { scale: 1.4, opacity: 0 }, { scale: 0.96, opacity: 1, duration: 0.14 }, 0.16)
      .to(seal, { scale: 1, duration: 0.14, ease: 'power2.out', clearProps: 'transform,opacity' });
  }
  return timeline;
}

// Um fio só, do hero ao contato, preso ao scroll: quando a página para, ele para.
// O fio do hero arrebenta e, no mesmo ponto, este começa a descer pela margem, dobra na borda do contato e termina com a aranha.
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const [rail, turn, line] = all<HTMLElement>('.rail, .turn, .line');
  const down = () => rail.offsetHeight;
  const across = () => turn.offsetWidth;
  const drop = () => line.offsetHeight;

  // Na descida ela recolhe as pernas ao longo do fio e fica do tamanho da margem: não cobre texto nem sai da janela.
  // Recolhida, ocupa até 62 das 240 unidades do desenho para cada lado do fio.
  const small = () => {
    const outside = rail.parentElement!.clientWidth - rail.offsetLeft;
    const margin = parseFloat(getComputedStyle(document.querySelector('#stack .sheet')!).paddingRight);
    return Math.min(outside, margin - outside) / ((62 / 240) * turn.parentElement!.offsetWidth);
  };

  const swing = gsap.to([line, '.spider'], {
    keyframes: { rotation: [0, 2, -1.3, 0.8, -0.4, 0], easeEach: 'sine.inOut' },
    duration: 2.6,
    paused: true,
  });

  // a duração de cada trecho é o comprimento dele, então a ponta anda em velocidade constante
  const timeline = gsap
    .timeline({
      defaults: { ease: 'none' },
      onComplete: () => void (swing.isActive() || swing.restart()),
      scrollTrigger: {
        trigger: '.hero',
        start: '30% top',
        endTrigger: '#contato',
        end: 'clamp(bottom bottom)',
        scrub: 0.4,
        invalidateOnRefresh: true,
      },
    })
    .fromTo(rail, { scaleY: 0 }, { scaleY: 1, duration: down() }, 0)
    .fromTo('.spider', { x: across, y: () => -drop() - down() }, { y: () => -drop(), duration: down() }, 0)
    .addLabel('edge')
    .fromTo(turn, { scaleX: 0 }, { scaleX: 1, duration: across() }, 'edge')
    .to('.spider', { x: 0, duration: across() }, 'edge')
    .addLabel('hang')
    .fromTo(line, { scaleY: 0 }, { scaleY: 1, duration: drop() }, 'hang')
    .to('.spider', { y: 0, duration: drop() }, 'hang')
    // chegando ao contato ela cresce e abre as pernas
    .fromTo('.spider > svg', { scale: small }, { scale: 1, duration: across() + drop() }, 'edge');

  // o passo: pernas vizinhas se movem em sentidos opostos, uma passada a cada 1/40 da descida
  const STEPS = 40;
  all<SVGGElement>('.spider .leg').forEach((leg, i) => {
    const fold = Number(leg.dataset.fold);
    const step = i % 4 === 0 || i % 4 === 3 ? 3 : -3;
    const svgOrigin = leg.dataset.hip;
    timeline
      .fromTo(
        leg,
        { svgOrigin, rotation: fold - step },
        { rotation: fold + step, duration: down() / STEPS, ease: 'sine.inOut', repeat: STEPS - 1, yoyo: true },
        0,
      )
      .to(leg, { rotation: 0, duration: across() + drop() }, 'edge');
  });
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
