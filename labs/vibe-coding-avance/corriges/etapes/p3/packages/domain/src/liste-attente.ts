// Liste d'attente (issue #88, spec : specs/liste-attente/spec.md). Module pur : l'heure courante est un paramètre.
import { chevauche } from './reservations/chevauchement';
import { verifierDemande } from './reservations/conflits';
import { type Instant, ajouterMinutes, versMs } from './time';
import type { Demande, Espace, Reservation } from './types';

export const DELAI_CONFIRMATION_MIN = 30;

export type StatutInscription = 'en_attente' | 'promue' | 'confirmee' | 'expiree' | 'retiree';

export interface Inscription {
  id: string;
  espaceId: string;
  membreId: string;
  debut: Instant;
  fin: Instant;
  places: number;
  inscritLe: Instant;
  statut: StatutInscription;
  expireLe?: Instant;
}

export type VerdictInscription = { ok: true } | { ok: false; code: string; message: string };

const memeCreneau = (a: Inscription, b: Inscription) => a.espaceId === b.espaceId && a.debut === b.debut && a.fin === b.fin;
const parOrdre = (a: Inscription, b: Inscription) => versMs(a.inscritLe) - versMs(b.inscritLe);

/** Ce qui occupe un espace : les réservations confirmées, et les places tenues par les inscrits promus. */
export function occupation(reservations: Reservation[], inscriptions: Inscription[], espaceId: string): Reservation[] {
  const tenues: Reservation[] = inscriptions
    .filter((i) => i.espaceId === espaceId && i.statut === 'promue')
    .map((i) => ({ id: `tenue-${i.id}`, espaceId: i.espaceId, membreId: i.membreId, debut: i.debut, fin: i.fin, places: i.places, statut: 'confirmee' }));
  return [...reservations.filter((r) => r.espaceId === espaceId), ...tenues];
}

export function verifierInscription(espace: Espace, reservations: Reservation[], inscriptions: Inscription[], demande: Demande, maintenant: Instant): VerdictInscription {
  if (inscriptions.some((i) => i.membreId === demande.membreId && i.espaceId === espace.id && (i.statut === 'en_attente' || i.statut === 'promue') && chevauche(i, demande))) {
    return { ok: false, code: 'DEJA_INSCRIT', message: 'Vous êtes déjà en liste d’attente sur ce créneau.' };
  }
  if (reservations.some((r) => r.membreId === demande.membreId && r.statut === 'confirmee' && chevauche(r, demande))) {
    return { ok: false, code: 'CONFLIT_MEMBRE', message: 'Vous avez déjà une réservation à ce moment-là.' };
  }
  const verdict = verifierDemande(espace, occupation(reservations, inscriptions, espace.id), demande, maintenant);
  if (verdict.ok) return { ok: false, code: 'CRENEAU_DISPONIBLE', message: 'Ce créneau a de la place : réservez-le directement.' };
  if (verdict.code === 'CAPACITE_DEPASSEE' || verdict.code === 'CRENEAU_OCCUPE') return { ok: true };
  return verdict;
}

/** Position parmi les inscrits encore en attente du même créneau (1 = le prochain). */
export function position(inscriptions: Inscription[], id: string): number | undefined {
  const cible = inscriptions.find((i) => i.id === id);
  if (!cible || cible.statut !== 'en_attente') return undefined;
  const file = inscriptions.filter((i) => i.statut === 'en_attente' && memeCreneau(i, cible)).sort(parOrdre);
  return file.findIndex((i) => i.id === id) + 1;
}

/**
 * Constate les expirations, puis promeut dans l'ordre d'inscription tant que la demande du suivant tient.
 * Modifie les inscriptions ; renvoie celles qui viennent d'être promues (à notifier).
 */
export function rafraichir(espaces: Espace[], reservations: Reservation[], inscriptions: Inscription[], maintenant: Instant): Inscription[] {
  for (const i of inscriptions) {
    if (i.statut === 'promue' && i.expireLe && versMs(maintenant) > versMs(i.expireLe)) i.statut = 'expiree';
  }
  const promues: Inscription[] = [];
  const enAttente = inscriptions.filter((i) => i.statut === 'en_attente').sort(parOrdre);
  const files = new Map<string, Inscription[]>();
  for (const i of enAttente) {
    const cle = `${i.espaceId}|${i.debut}|${i.fin}`;
    files.set(cle, [...(files.get(cle) ?? []), i]);
  }
  for (const file of files.values()) {
    for (const i of file) {
      const espace = espaces.find((e) => e.id === i.espaceId);
      if (!espace) break;
      const verdict = verifierDemande(espace, occupation(reservations, inscriptions, espace.id), i, maintenant);
      if (!verdict.ok) break; // file équitable : on ne saute pas le premier qui ne tient pas
      i.statut = 'promue';
      i.expireLe = ajouterMinutes(maintenant, DELAI_CONFIRMATION_MIN);
      promues.push(i);
    }
  }
  return promues;
}

export function confirmer(inscription: Inscription, maintenant: Instant): VerdictInscription {
  if (inscription.statut === 'expiree' || (inscription.statut === 'promue' && inscription.expireLe && versMs(maintenant) > versMs(inscription.expireLe))) {
    return { ok: false, code: 'EXPIREE', message: 'Le délai de 30 minutes est dépassé.' };
  }
  if (inscription.statut !== 'promue') return { ok: false, code: 'NON_PROMUE', message: 'Aucune place ne vous est encore proposée.' };
  return { ok: true };
}
