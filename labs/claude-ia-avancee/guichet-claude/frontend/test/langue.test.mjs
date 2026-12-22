// [A5] Langue et équipe affichées dans le tableau de bord.
import assert from 'node:assert/strict';
import test from 'node:test';
import { COLONNES } from '../dist/colonnes.js';

test('[A5] colonnes Langue et Équipe', () => {
  const cles = COLONNES.map(([cle]) => cle);
  assert.ok(cles.includes('langue'), 'ajoutez langue à COLONNES');
  assert.ok(cles.includes('equipe'), 'ajoutez equipe à COLONNES');
});
