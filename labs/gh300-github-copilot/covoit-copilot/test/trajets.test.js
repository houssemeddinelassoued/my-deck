import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chargerTrajets, rechercherTrajets, reserverPlace, prixParPassager } from '../src/trajets.js';

const trajet = (champs = {}) => ({ id: 'X', depart: 'Lyon', arrivee: 'Grenoble', date: '2027-01-11', heureDepart: '08:00', heureArrivee: '09:00', placesTotal: 3, placesLibres: 3, prixTotal: 24, passagers: [], ...champs });

test('chargerTrajets lit les 8 trajets de démonstration', () => {
  assert.equal(chargerTrajets().length, 8);
});

test('rechercherTrajets ignore accents et majuscules', () => {
  const res = rechercherTrajets(chargerTrajets(), { depart: 'saint-etienne' });
  assert.deepEqual(res.map((t) => t.id), ['T5']);
});

test('rechercherTrajets trie par date', () => {
  const res = rechercherTrajets(chargerTrajets(), { depart: 'Lyon', arrivee: 'Grenoble' });
  assert.deepEqual(res.map((t) => t.id), ['T1', 'T6']);
});

test('reserverPlace décrémente les places libres et ajoute le passager', () => {
  const t = reserverPlace(trajet(), 2, 'ana');
  assert.equal(t.placesLibres, 1);
  assert.deepEqual(t.passagers, [{ passager: 'ana', places: 2 }]);
});

test('reserverPlace refuse un trajet complet', () => {
  assert.throws(() => reserverPlace(trajet({ placesLibres: 1 }), 2, 'ana'), /complet/);
});

test('prixParPassager partage le prix entre les places occupées', () => {
  assert.equal(prixParPassager(trajet({ placesLibres: 1 })), 12);
  assert.equal(prixParPassager(trajet({ placesTotal: 4, placesLibres: 1, prixTotal: 20 })), 6.67);
});

test('prixParPassager renvoie le prix total quand aucune place n’est encore occupée', () => {
  assert.equal(prixParPassager(trajet()), 24);
});
