import { overlaps } from './overlap.js';
import type { Slot } from './types.js';

export interface WaitlistEntry extends Slot {
  readonly id: string;
  readonly roomId: string;
  readonly ownerId: string;
  readonly subject: string;
  readonly createdAt: Date;
}

export interface Promotions {
  readonly promoted: WaitlistEntry[];
  readonly purged: WaitlistEntry[];
}

/**
 * Après une annulation : parcourt les entrées d’une salle dans l’ordre d’inscription (FIFO).
 * Début passé → purgée (Q4). Créneau entièrement libre → promue, et il devient occupé
 * pour les suivantes (gloutonne, Q3). Fonction pure.
 */
export function selectPromotions(entries: readonly WaitlistEntry[], taken: readonly Slot[], now: Date): Promotions {
  const busy: Slot[] = [...taken];
  const promoted: WaitlistEntry[] = [];
  const purged: WaitlistEntry[] = [];
  const fifo = [...entries].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  for (const e of fifo) {
    if (e.start < now) purged.push(e);
    else if (!busy.some((s) => overlaps(s, e))) {
      promoted.push(e);
      busy.push(e);
    }
  }
  return { promoted, purged };
}
