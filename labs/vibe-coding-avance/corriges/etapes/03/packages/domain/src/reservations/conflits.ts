import { type Instant, partiesLocales, versMs } from '../time';
import type { CodeRefus, Demande, Espace, Reservation, Verdict } from '../types';
import { chevauche } from './chevauchement';

const refus = (code: CodeRefus, message: string): Verdict => ({ ok: false, code, message });
const enMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

/**
 * La règle des conflits de réservation (spec : specs/conflits/spec.md).
 * Contrôles dans l'ordre : durée, passé, horaires, places, puis occupation ou capacité.
 */
export function verifierDemande(espace: Espace, existantes: Reservation[], demande: Demande, maintenant: Instant): Verdict {
  if (versMs(demande.fin) <= versMs(demande.debut)) return refus('DUREE_INVALIDE', 'La fin doit être après le début.');
  if (versMs(demande.debut) < versMs(maintenant)) return refus('DANS_LE_PASSE', 'On ne réserve pas dans le passé.');

  const debut = partiesLocales(demande.debut, espace.fuseau);
  const fin = partiesLocales(demande.fin, espace.fuseau);
  const finMinutes = fin.date === debut.date ? fin.minutesDuJour : fin.minutesDuJour === 0 ? 24 * 60 : -1;
  if (
    !espace.ouverture.jours.includes(debut.jourSemaine) ||
    finMinutes < 0 ||
    debut.minutesDuJour < enMinutes(espace.ouverture.debut) ||
    finMinutes > enMinutes(espace.ouverture.fin)
  ) {
    return refus('HORS_HORAIRES', `${espace.nom} est ouvert de ${espace.ouverture.debut} à ${espace.ouverture.fin} (heure locale), les jours ouvrés.`);
  }

  if (!Number.isInteger(demande.places) || demande.places < 1 || demande.places > espace.capacite) {
    return refus('PLACES_INVALIDES', `Entre 1 et ${espace.capacite} places pour ${espace.nom}.`);
  }

  const actives = existantes.filter((r) => r.espaceId === espace.id && r.statut === 'confirmee' && chevauche(r, demande));
  if (!espace.partage) {
    return actives.length > 0 ? refus('CRENEAU_OCCUPE', `${espace.nom} est déjà réservé sur ce créneau.`) : { ok: true };
  }

  // Occupation au pire moment : elle ne peut augmenter qu'au début d'une réservation (ou de la demande).
  const instants = [demande.debut, ...actives.map((r) => r.debut).filter((d) => versMs(d) > versMs(demande.debut))];
  const pire = Math.max(...instants.map((t) => actives.filter((r) => versMs(r.debut) <= versMs(t) && versMs(t) < versMs(r.fin)).reduce((s, r) => s + r.places, 0)));
  if (pire + demande.places > espace.capacite) {
    return refus('CAPACITE_DEPASSEE', `Il reste ${Math.max(0, espace.capacite - pire)} place(s) sur ce créneau, ${demande.places} demandée(s).`);
  }
  return { ok: true };
}
