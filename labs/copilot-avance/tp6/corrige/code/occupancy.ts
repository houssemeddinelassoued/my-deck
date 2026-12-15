import type { Slot } from './types.js';

export const OPEN_HOUR = 8;
export const CLOSE_HOUR = 19;
const DAY_MS = 86_400_000;

/** Jour « AAAA-MM-JJ » → minuit UTC. */
const dayStart = (day: string): Date => new Date(`${day}T00:00:00.000Z`);

/** Plages ouvrées (lundi–vendredi, 8h–19h UTC) des jours from…to inclus. */
export function openWindows(from: string, to: string): Slot[] {
  const out: Slot[] = [];
  for (let t = dayStart(from).getTime(); t <= dayStart(to).getTime(); t += DAY_MS) {
    const d = new Date(t);
    const wd = d.getUTCDay();
    if (wd === 0 || wd === 6) continue;
    out.push({ start: new Date(t + OPEN_HOUR * 3_600_000), end: new Date(t + CLOSE_HOUR * 3_600_000) });
  }
  return out;
}

const minutesOf = (a: Slot, b: Slot): number => {
  const start = Math.max(a.start.getTime(), b.start.getTime());
  const end = Math.min(a.end.getTime(), b.end.getTime());
  return end > start ? (end - start) / 60_000 : 0;
};

export interface Occupancy {
  readonly openMinutes: number;
  readonly bookedMinutes: number;
  /** Entre 0 et 1, arrondi à 4 décimales. */
  readonly rate: number;
}

/** Taux d’occupation sur les heures ouvrées. Les réservations d’une salle ne se chevauchent pas. */
export function occupancy(bookings: readonly Slot[], from: string, to: string): Occupancy {
  const windows = openWindows(from, to);
  const openMinutes = windows.length * (CLOSE_HOUR - OPEN_HOUR) * 60;
  const bookedMinutes = windows.reduce((sum, w) => sum + bookings.reduce((s, b) => s + minutesOf(w, b), 0), 0);
  const rate = openMinutes === 0 ? 0 : Math.round((bookedMinutes / openMinutes) * 10_000) / 10_000;
  return { openMinutes, bookedMinutes, rate };
}

/** Nombre de jours de la période, bornes incluses. */
export const spanDays = (from: string, to: string): number => (dayStart(to).getTime() - dayStart(from).getTime()) / DAY_MS + 1;
