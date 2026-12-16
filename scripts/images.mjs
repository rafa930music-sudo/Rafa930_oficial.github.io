import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const ASSETS_DIR = path.join(PUBLIC_DIR, 'assets');

// List of key images to optimize into avif and webp with multiple widths
const TARGETS = [
  { file: path.join(PUBLIC_DIR, 'mi-foto.jpg'), widths: [480, 960, 1440] },
  { file: path.join(PUBLIC_DIR, 'rafa-930-cara.jpg'), widths: [480, 960, 1440] },
  { file: path.join(ASSETS_DIR, 'colab-incrife.webp'), widths: [480, 960] },
  { file: path.join(ASSETS_DIR, 'colab-ouxxox.webp'), widths: [480, 960] },
  { file: path.join(ASSETS_DIR, 'colab-elnobir.jpg'), widths: [480, 960] },
  { file: path.join(ASSETS_DIR, 'colab-therassam.webp'), widths: [480, 960] },
  { file: path.join(ASSETS_DIR, 'colab-amine.webp'), widths: [480, 960] },
  { file: path.join(ASSETS_DIR, 'colab-salma.webp'), widths: [480, 960] },
  { file: path.join(ASSETS_DIR, 'colab-toliyug.webp'), widths: [480, 960] },
  { file: path.join(ASSETS_DIR, 'colab-derasmenjivar.webp'), widths: [480, 960] }
];

async function processImages() {
  console.log('🖼️ Starting image optimization with Sharp...');
  for (const item of TARGETS) {
    if (!fs.existsSync(item.file)) {
      console.warn(`⚠️ File not found: ${item.file}`);
      continue;
    }
    const ext = path.extname(item.file);
    const basename = path.basename(item.file, ext);
    const dirname = path.dirname(item.file);

    for (const w of item.widths) {
      const avifOut = path.join(dirname, `${basename}-${w}w.avif`);
      const webpOut = path.join(dirname, `${basename}-${w}w.webp`);

      try {
        const image = sharp(item.file).resize({ width: w, withoutEnlargement: true });
        await image.avif({ quality: 80 }).toFile(avifOut);
        await image.webp({ quality: 82 }).toFile(webpOut);
        console.log(`✅ Generated ${w}w variants for ${basename}`);
      } catch (err) {
        console.error(`❌ Error processing ${item.file} at ${w}w:`, err);
      }
    }
  }
  console.log('✨ Image optimization completed!');
}

processImages();
