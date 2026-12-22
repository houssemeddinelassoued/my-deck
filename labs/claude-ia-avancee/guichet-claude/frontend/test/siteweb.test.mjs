// [A3.1] Le champ site_web : saisi dans le formulaire, affiché dans le tableau de bord.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { COLONNES } from '../dist/colonnes.js';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('[A3.1] le formulaire a un champ site_web', () => {
  assert.match(html, /<input[^>]*name="site_web"/, 'ajoutez <input name="site_web"> dans le formulaire (frontend/index.html)');
});

test('[A3.1] le tableau de bord affiche site_web', () => {
  assert.ok(COLONNES.some(([cle]) => cle === 'site_web'), 'ajoutez site_web à COLONNES (frontend/src/colonnes.ts)');
});
