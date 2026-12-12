import { test } from 'node:test';
import assert from 'node:assert/strict';
import { notifier } from '../src/legacy/notifications.js';

test('notifier prévient les passagers du trajet', (t, done) => {
  notifier('T1', (err, n) => {
    assert.equal(err, null);
    assert.equal(n, 2);
    done();
  });
});

test('notifier signale un trajet inconnu', (t, done) => {
  notifier('T9', (err) => {
    assert.match(err.message, /introuvable/);
    done();
  });
});
