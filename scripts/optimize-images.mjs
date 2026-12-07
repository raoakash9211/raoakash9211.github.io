import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const imgDir = path.resolve('assets/images');
const files = fs.readdirSync(imgDir).filter((f) => /\.(jpe?g|png)$/i.test(f));

for (const file of files) {
  const srcPath = path.join(imgDir, file);
  const webpPath = path.join(imgDir, file.replace(/\.(jpe?g|png)$/i, '.webp'));
  const isPng = file.toLowerCase().endsWith('.png');
  const pipeline = sharp(srcPath).rotate();

  if (file.startsWith('hero_') || file.startsWith('blog_') || file.startsWith('facility_')) {
    pipeline.resize({ width: 1400, withoutEnlargement: true });
  } else {
    pipeline.resize({ width: 900, withoutEnlargement: true });
  }

  await pipeline
    .webp({ quality: isPng ? 90 : 82, alphaQuality: 95, effort: 5 })
    .toFile(webpPath);

  const origSize = fs.statSync(srcPath).size;
  const webpSize = fs.statSync(webpPath).size;
  console.log(`${file} -> ${path.basename(webpPath)} (${Math.round(origSize / 1024)}KB -> ${Math.round(webpSize / 1024)}KB)`);
}
