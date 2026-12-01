import { chevauche } from './reservations/chevauchement';
import { type Instant, ajouterMinutes, partiesLocales, versInstant } from './time';
import type { Espace, Reservation } from './types';

export interface Creneau {
  debut: Instant;
  fin: Instant;
  /** heure locale de l'espace, « 09:00 » */
  heure: string;
  placesLibres: number;
}

const enMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};
const enHeure = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

/** Les créneaux d'une heure d'un espace pour une date locale, avec les places libres. */
export function creneauxDuJour(espace: Espace, reservations: Reservation[], date: string): Creneau[] {
  const jour = partiesLocales(versInstant(date, '12:00', espace.fuseau), espace.fuseau).jourSemaine;
  if (!espace.ouverture.jours.includes(jour)) return [];

  const confirmees = reservations.filter((r) => r.espaceId === espace.id && r.statut === 'confirmee');
  const creneaux: Creneau[] = [];
  const fermeture = enMinutes(espace.ouverture.fin);
  for (let m = enMinutes(espace.ouverture.debut); m + 60 <= fermeture; m += 60) {
    const heure = enHeure(m);
    const debut = versInstant(date, heure, espace.fuseau);
    const creneau = { debut, fin: ajouterMinutes(debut, 60) };
    const qui = confirmees.filter((r) => chevauche(r, creneau));
    const placesLibres = espace.partage ? Math.max(0, espace.capacite - qui.reduce((s, r) => s + r.places, 0)) : qui.length > 0 ? 0 : espace.capacite;
    creneaux.push({ ...creneau, heure, placesLibres });
  }
  return creneaux;
}
