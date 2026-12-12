// Covoit : les règles des trajets de covoiturage.
import { readFileSync } from 'node:fs';

// Lit la liste des trajets (data/trajets.json par défaut).
export function chargerTrajets(fichier = new URL('../data/trajets.json', import.meta.url)) {
  return JSON.parse(readFileSync(fichier, 'utf8'));
}

// Trajets correspondant au départ et à l'arrivée demandés (accents et majuscules ignorés),
// à partir d'une date incluse, triés par date puis par heure de départ.
export function rechercherTrajets(trajets, { depart, arrivee, apresLe } = {}) {
  const norm = (s) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
  return trajets
    .filter((t) => !depart || norm(t.depart) === norm(depart))
    .filter((t) => !arrivee || norm(t.arrivee) === norm(arrivee))
    .filter((t) => !apresLe || t.date >= apresLe)
    .sort((a, b) => a.date.localeCompare(b.date) || a.heureDepart.localeCompare(b.heureDepart));
}

// Réserve des places pour un passager. Lève une erreur si le trajet est complet.
export function reserverPlace(trajet, nb, passager) {
  if (nb > trajet.placesLibres) throw new Error('complet');
  trajet.placesLibres -= nb;
  trajet.passagers.push({ passager, places: nb });
  return trajet;
}

// Prix payé par chaque passager : le prix total partagé entre les places occupées,
// arrondi au centime. Si aucune place n'est encore occupée, le premier passager
// paierait le prix total.
export function prixParPassager(trajet) {
  const occupees = trajet.placesTotal - trajet.placesLibres;
  return Math.round((trajet.prixTotal / occupees) * 100) / 100;
}

// Durée du trajet en minutes, à partir de deux heures "HH:MM"
