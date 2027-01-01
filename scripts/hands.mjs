// Gera as mãos do hero a partir das gravuras em domínio público (ver src/assets/hero/CREDITS.md).
// uso: npm run hands
import sharp from 'sharp';

const OUT = 'src/assets/hero/';
const BONE = [0xe8, 0xe2, 0xd8];
const WIDTH = 2000;

// src: recorte IIIF (x,y,largura,altura) do original. turn: giro em graus.
// outline: contorno no papel em volta do braço, em px do recorte já girado, para tirar as figuras vizinhas.
// levels: [papel, tinta] em 0-255. Acima de papel fica transparente, abaixo de tinta fica opaco.
// A esquerda é mais carregada no original: os níveis dela foram abertos até o peso do traço empatar com a direita.
const hands = [
  {
    name: 'hand-left',
    src: 'https://iiif.micr.io/EPPJA/780,880,640,1560/max/0/default.jpg',
    turn: -90,
    levels: [168, 42],
    outline: [[150, 60], [420, 60], [520, 180], [760, 250], [1020, 320], [1100, 220], [1230, 180], [1340, 178], [1372, 192], [1400, 203], [1445, 290], [1475, 370], [1475, 440], [1380, 500], [1180, 560], [900, 570], [520, 540], [150, 540]],
  },
  {
    name: 'hand-right',
    src: 'https://iiif.micr.io/CdWqO/300,1300,2300,4550/max/0/default.jpg',
    turn: 73,
    levels: [165, 70],
    outline: [[296, 1480], [700, 1180], [1200, 1120], [1620, 1400], [2260, 1560], [3100, 1630], [3560, 1790], [3950, 1740], [3950, 2520], [3260, 2570], [2500, 2340], [1760, 2030], [1400, 2120], [800, 2130], [500, 2090], [330, 1940], [296, 1800]],
  },
];

for (const { name, src, turn, levels: [paper, ink], outline } of hands) {
  const res = await fetch(src);
  if (!res.ok) throw new Error(`${name}: ${res.status} ao baixar ${src}`);

  const turned = await sharp(Buffer.from(await res.arrayBuffer())).rotate(turn, { background: '#fff' }).toBuffer();
  const { width, height } = await sharp(turned).metadata();
  const svg = `<svg width="${width}" height="${height}"><polygon fill="#fff" points="${outline.join(' ')}"/></svg>`;
  const mask = await sharp(Buffer.from(svg)).extractChannel('alpha').raw().toBuffer();
  const gray = await sharp(turned).grayscale().extractChannel(0).raw().toBuffer();

  const rgba = Buffer.alloc(width * height * 4);
  for (let i = 0; i < gray.length; i++) {
    const a = Math.min(1, Math.max(0, (paper - gray[i]) / (paper - ink)));
    rgba.set([...BONE, Math.round(a * mask[i])], i * 4);
  }

  const xs = outline.map(([x]) => x), ys = outline.map(([, y]) => y);
  const left = Math.min(...xs), top = Math.min(...ys);
  const art = sharp(rgba, { raw: { width, height, channels: 4 } })
    .extract({ left, top, width: Math.max(...xs) - left, height: Math.max(...ys) - top });

  for (const w of [WIDTH, WIDTH / 2]) {
    const file = `${OUT}${name}${w === WIDTH ? '' : '-small'}.avif`;
    const avif = await art.clone().resize(w).avif({ quality: 23, effort: 7 }).toFile(file);
    console.log(file, `${avif.width}x${avif.height}`, `${Math.round(avif.size / 1024)}KB`);
  }
  const webp = await art.clone().resize(WIDTH).webp({ quality: 30, alphaQuality: 5, effort: 6 }).toFile(`${OUT}${name}.webp`);
  console.log(`${OUT}${name}.webp`, `${Math.round(webp.size / 1024)}KB`);
}
