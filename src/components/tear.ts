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
