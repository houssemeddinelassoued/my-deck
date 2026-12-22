// Tests du frontend (JavaScript, node --test) sur le code compilé par tsc dans dist/.
import assert from 'node:assert/strict';
import test from 'node:test';
import { echapper, formaterCellule } from '../dist/format.js';

test('echapper neutralise le HTML', () => {
  assert.equal(echapper('<b>"x" & y</b>'), '&lt;b&gt;&quot;x&quot; &amp; y&lt;/b&gt;');
});

test('une valeur vide devient un tiret', () => {
  assert.deepEqual(formaterCellule('client', ''), { texte: '—', classe: 'nul' });
  assert.deepEqual(formaterCellule('client', null), { texte: '—', classe: 'nul' });
});

test('la priorité est un badge', () => {
  assert.deepEqual(formaterCellule('priorite', 'P1'), { texte: 'P1', classe: 'badge p1', badge: true });
});
