// Covoit : notifications aux passagers. Code historique, écrit avec des rappels (callbacks).
// Lab 4 : à moderniser en async/await.
var trajets = require_trajets();

function require_trajets() {
  return { T1: { id: 'T1', passagers: ['karim', 'ana'] }, T2: { id: 'T2', passagers: [] } };
}

function lireTrajet(id, cb) {
  setImmediate(function () {
    var t = trajets[id];
    if (!t) return cb(new Error('trajet introuvable : ' + id));
    cb(null, t);
  });
}

function lirePassagers(trajet, cb) {
  setImmediate(function () {
    cb(null, trajet.passagers.slice());
  });
}

function envoyer(passagers, cb) {
  setImmediate(function () {
    cb(null);
  });
}

// Prévient tous les passagers d'un trajet. Rappel : cb(erreur, nombreDeMessagesEnvoyés).
export var notifier = function (id, cb) {
  lireTrajet(id, function (err, t) {
    if (err) return cb(err);
    lirePassagers(t, function (err, ps) {
      if (err) return cb(err);
      envoyer(ps, function (err) {
        cb(err, ps.length);
      });
    });
  });
};
