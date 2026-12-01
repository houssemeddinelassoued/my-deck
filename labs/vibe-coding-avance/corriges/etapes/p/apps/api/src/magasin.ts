// Stockage en mémoire : suffisant pour la formation, remis à zéro à chaque démarrage.
import type { Espace, Inscription, Instant, Reservation } from '@escale/domain';

export interface Magasin {
  espaces: Espace[];
  reservations: Reservation[];
  /** Liste d'attente (projet final). */
  inscriptions: Inscription[];
  /** Journal des notifications envoyées (simulées). */
  notifications: { a: string; message: string; le: Instant }[];
  prochainId(prefixe: string): string;
}

export function creerMagasin(espaces: Espace[], reservations: Reservation[]): Magasin {
  let compteur = 100;
  return {
    espaces: structuredClone(espaces),
    reservations: structuredClone(reservations),
    inscriptions: [],
    notifications: [],
    prochainId: (prefixe) => `${prefixe}-${++compteur}`,
  };
}
