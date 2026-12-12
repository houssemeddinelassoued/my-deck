// Ces tests restent « ignorés » (skip) tant que dureeEnMinutes n'existe pas : lab 1.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as trajets from '../src/trajets.js';

const absente = typeof trajets.dureeEnMinutes !== 'function' && 'dureeEnMinutes est à écrire au lab 1';

test('dureeEnMinutes calcule une durée simple', { skip: absente }, () => {
  assert.equal(trajets.dureeEnMinutes('07:45', '09:00'), 75);
});

test('dureeEnMinutes gère un trajet qui passe minuit (bonus)', { skip: absente }, () => {
  assert.equal(trajets.dureeEnMinutes('23:20', '00:25'), 65);
});
