// Gera o tile de grão estático (src/assets/grain.png). uso: npm run grain
import sharp from 'sharp';

const SIZE = 160;
const px = Buffer.alloc(SIZE * SIZE * 4);
let seed = 7;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (let i = 0; i < px.length; i += 4) px.set([0xe8, 0xe2, 0xd4, rand() > 0.72 ? Math.round(rand() * 20) : 0], i);

const { size } = await sharp(px, { raw: { width: SIZE, height: SIZE, channels: 4 } })
  .png({ palette: true, colours: 8 })
  .toFile('src/assets/grain.png');
console.log(`grain.png ${Math.round(size / 1024)}KB`);
