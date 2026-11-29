import {readdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';

const locales = {
  fr: {lang: 'fr', dir: 'ltr'},
  en: {lang: 'en', dir: 'ltr'},
  ar: {lang: 'ar', dir: 'rtl'}
};

function walk(dir, attributes) {
  for (const entry of readdirSync(dir, {withFileTypes: true})) {
    const path = join(dir, entry.name);

    if (entry.isDirectory()) {
      walk(path, attributes);
    } else if (path.endsWith('.html')) {
      const html = readFileSync(path, 'utf8');
      const next = html.replace(
        /<html lang="fr" dir="ltr">/,
        `<html lang="${attributes.lang}" dir="${attributes.dir}">`
      );

      if (next !== html) {
        writeFileSync(path, next);
      }
    }
  }
}

for (const [locale, attributes] of Object.entries(locales)) {
  walk(join('out', locale), attributes);
}
