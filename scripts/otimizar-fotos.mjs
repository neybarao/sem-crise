// Gera as versões leves das fotos em public/fotos a partir dos originais em photos/.
// Rode "npm run fotos" depois de trocar ou incluir um original.
import { mkdir, readdir, rm } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE = 'photos';
const OUTPUT = 'public/fotos';
const WIDTHS = [480, 800, 1248];

await rm(OUTPUT, { recursive: true, force: true });
await mkdir(OUTPUT, { recursive: true });

for (const file of await readdir(SOURCE)) {
  const { name } = path.parse(file);
  await Promise.all(
    WIDTHS.flatMap((width) => {
      const resized = sharp(path.join(SOURCE, file)).resize({ width });
      const target = path.join(OUTPUT, `${name}-${width}`);
      return [
        resized.clone().avif({ quality: 68 }).toFile(`${target}.avif`),
        resized.clone().webp({ quality: 80 }).toFile(`${target}.webp`),
      ];
    }),
  );
}
