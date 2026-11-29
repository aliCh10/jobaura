import {mkdir, readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataFile = path.join(root, 'src', 'data', 'destinations.json');
const outputDir = path.join(root, 'public', 'destinations');
const timeoutMs = 20_000;
const maxBytes = 20 * 1024 * 1024;
const missingMarker = 'À RENSEIGNER';
const userAgent = 'JobauraDestinationImages/1.0 (on-demand local fetch)';

async function downloadImage(url) {
  const response = await fetch(url, {
    headers: {'User-Agent': userAgent},
    signal: AbortSignal.timeout(timeoutMs)
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const contentType = (response.headers.get('content-type') ?? '').toLowerCase();

  if (!contentType.startsWith('image/')) {
    throw new Error(`type de contenu invalide : ${contentType || 'inconnu'}`);
  }

  const declaredSize = Number(response.headers.get('content-length') ?? 0);

  if (declaredSize > maxBytes) {
    throw new Error('taille maximale dépassée');
  }

  if (!response.body) {
    throw new Error('réponse vide');
  }

  const reader = response.body.getReader();
  const chunks = [];
  let size = 0;

  for (;;) {
    const {done, value} = await reader.read();

    if (done) {
      break;
    }

    size += value.byteLength;

    if (size > maxBytes) {
      await reader.cancel();
      throw new Error('taille maximale dépassée');
    }

    chunks.push(value);
  }

  return Buffer.concat(chunks);
}

async function writeVariant(buffer, width, filename) {
  await sharp(buffer)
    .rotate()
    .resize({width, withoutEnlargement: true})
    .webp({quality: 80})
    .toFile(path.join(outputDir, filename));
}

const destinations = JSON.parse(await readFile(dataFile, 'utf8'));

await mkdir(outputDir, {recursive: true});

let downloaded = 0;
let skipped = 0;
let failed = 0;

for (const destination of destinations) {
  const url =
    typeof destination.imageUrl === 'string' ? destination.imageUrl.trim() : '';

  if (!url || url === missingMarker || !/^https?:\/\/\S+$/i.test(url)) {
    console.log(
      `[ignoré] ${destination.slug} : imageUrl ${destination.imageUrlNote ?? 'vide'}`
    );
    skipped += 1;
    continue;
  }

  try {
    const buffer = await downloadImage(url);

    await writeVariant(buffer, 1600, `${destination.slug}.webp`);
    await writeVariant(buffer, 800, `${destination.slug}-sm.webp`);

    console.log(`[ok] ${destination.slug} : WebP 1600 px et 800 px générés`);
    downloaded += 1;
  } catch (error) {
    console.error(
      `[erreur] ${destination.slug} : ${error instanceof Error ? error.message : String(error)}`
    );
    failed += 1;
  }

  await new Promise((resolve) => setTimeout(resolve, 500));
}

console.log(
  `Terminé : ${downloaded} téléchargée(s), ${skipped} ignorée(s), ${failed} erreur(s).`
);

if (failed > 0) {
  process.exitCode = 1;
}
