const TEETH = 44;

/** Contorno irregular de papel rasgado para clip-path. A profundidade vem de --tear; a base pode ser reta. */
export function tear(seed: number, base: 'torn' | 'flat' = 'torn') {
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const edge = (y: (depth: string) => string) =>
    Array.from({ length: TEETH + 1 }, (_, i) => `${((i / TEETH) * 100).toFixed(1)}% ${y(rand().toFixed(2))}`);
  const top = edge((d) => `calc(var(--tear) * ${d})`);
  const bottom = base === 'flat' ? ['100% 100%', '0% 100%'] : edge((d) => `calc(100% - var(--tear) * ${d})`).reverse();
  return `polygon(${[...top, ...bottom].join(',')})`;
}

/** Borda de quadro de HQ para clip-path: os cantos vêm do CSS (--tl, --tr, --br, --bl na vertical; --lt, --lb, --rt, --rb na horizontal) e a régua treme até `rough` px. */
export function frame(seed: number, rough = 1.5, steps = 4) {
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const corners = [
    ['var(--lt)', 'var(--tl)'],
    ['(100% - var(--rt))', 'var(--tr)'],
    ['(100% - var(--rb))', '(100% - var(--br))'],
    ['var(--lb)', '(100% - var(--bl))'],
  ];
  const inward = [
    [1, 1],
    [-1, 1],
    [-1, -1],
    [1, -1],
  ];
  const points = corners.flatMap((from, side) => {
    const to = corners[(side + 1) % 4];
    return Array.from({ length: steps }, (_, i) => {
      const t = i / steps;
      const at = (axis: 0 | 1) =>
        `calc(${from[axis]}*${+(1 - t).toFixed(3)} + ${to[axis]}*${+t.toFixed(3)} + ${(inward[side][axis] * rand() * rough).toFixed(1)}px)`;
      return `${at(0)} ${at(1)}`;
    });
  });
  return `polygon(${points.join(',')})`;
}
