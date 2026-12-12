// Test d'intégration : le serveur HTTP de bout en bout, sur un port libre.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { creerServeur } from '../src/server.js';
import { chargerTrajets } from '../src/trajets.js';

test('GET /trajets filtre par départ', async () => {
  const serveur = creerServeur(chargerTrajets()).listen(0);
  try {
    const { port } = serveur.address();
    const res = await fetch(`http://localhost:${port}/trajets?depart=Nantes`);
    assert.equal(res.status, 200);
    const liste = await res.json();
    assert.deepEqual(liste.map((t) => t.id), ['T3']);
  } finally {
    serveur.close();
  }
});

test('POST /reservations refuse un trajet complet', async () => {
  const serveur = creerServeur(chargerTrajets()).listen(0);
  try {
    const { port } = serveur.address();
    const res = await fetch(`http://localhost:${port}/reservations`, {
      method: 'POST',
      body: JSON.stringify({ trajetId: 'T3', passager: 'ana', nombre: 1 }),
    });
    assert.equal(res.status, 409);
  } finally {
    serveur.close();
  }
});
