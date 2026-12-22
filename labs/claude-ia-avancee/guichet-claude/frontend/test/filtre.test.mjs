// [A4.2] Filtrer le tableau de bord par client, côté frontend.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { urlDemandes } from '../dist/requetes.js';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('[A4.2] sans filtre : toutes les demandes', () => {
  assert.equal(urlDemandes(''), '/api/demandes');
  assert.equal(urlDemandes('   '), '/api/demandes');
});

test('[A4.2] avec un filtre : ?client= encodé, espaces retirés', () => {
  assert.equal(urlDemandes('  Atlas Santé '), '/api/demandes?client=Atlas%20Sant%C3%A9');
  assert.equal(urlDemandes('A&B'), '/api/demandes?client=A%26B');
});

test('[A4.2] un champ de filtre dans le tableau de bord', () => {
  assert.match(html, /id="filtre-client"/, 'ajoutez <input id="filtre-client"> au-dessus du tableau (frontend/index.html)');
});
