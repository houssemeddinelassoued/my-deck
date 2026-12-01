import { describe, expect, it } from 'vitest';
import { creneauxDuJour } from './disponibilites';
import { CATALOGUE } from './espaces';
import type { Espace, Reservation } from './types';

const espace = (id: string) => CATALOGUE.find((e) => e.id === id) as Espace;
const r = (espaceId: string, debut: string, fin: string, places = 1, statut: Reservation['statut'] = 'confirmee'): Reservation => ({ id: 'x', espaceId, membreId: 'm', debut, fin, places, statut });

describe('creneauxDuJour', () => {
  it('commence à une demi-heure si l’espace ouvre à 08:30', () => {
    const c = creneauxDuJour(espace('croix-rousse'), [], '2026-12-07');
    expect(c.map((x) => x.heure)).toEqual(['08:30', '09:30', '10:30', '11:30', '12:30', '13:30', '14:30', '15:30', '16:30', '17:30']);
  });

  it('ne compte que les réservations de cet espace', () => {
    const c = creneauxDuJour(espace('rhone'), [r('saone', '2026-12-07T08:00:00Z', '2026-12-07T09:00:00Z')], '2026-12-07');
    expect(c.every((x) => x.placesLibres === 8)).toBe(true);
  });

  it('ne descend jamais sous zéro', () => {
    const c = creneauxDuJour(espace('rhone'), [r('rhone', '2026-12-07T08:00:00Z', '2026-12-07T09:00:00Z', 9)], '2026-12-07');
    expect(c.find((x) => x.heure === '09:00')?.placesLibres).toBe(0);
  });
});
