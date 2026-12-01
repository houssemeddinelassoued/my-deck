import { describe, expect, it } from 'vitest';
import { CATALOGUE } from '../espaces';
import type { Demande, Espace, Reservation } from '../types';
import { verifierDemande } from './conflits';

const MAINTENANT = '2026-12-06T09:00:00.000Z';
const rhone = CATALOGUE.find((e) => e.id === 'rhone') as Espace;
const saone = CATALOGUE.find((e) => e.id === 'saone') as Espace;
// Lundi 7 décembre 2026, heure de Paris = UTC+1
const t = (hhmm: string) => `2026-12-07T${String(Number(hhmm.slice(0, 2)) - 1).padStart(2, '0')}:${hhmm.slice(3)}:00.000Z`;
const resa = (espaceId: string, de: string, a: string, places = 1, statut: Reservation['statut'] = 'confirmee'): Reservation => ({ id: `${de}-${a}`, espaceId, membreId: 'm', debut: t(de), fin: t(a), places, statut });
const dem = (espaceId: string, de: string, a: string, places = 1): Demande => ({ espaceId, membreId: 'moi', debut: t(de), fin: t(a), places });
const code = (v: ReturnType<typeof verifierDemande>) => (v.ok ? 'OK' : v.code);

describe('verifierDemande (spec des conflits)', () => {
  it('refuse au-delà de la capacité au même moment', () => {
    expect(code(verifierDemande(rhone, [resa('rhone', '09:00', '10:00', 6)], dem('rhone', '09:30', '11:00', 4), MAINTENANT))).toBe('CAPACITE_DEPASSEE');
  });

  it('compte le pire moment, pas la somme de tout ce qui chevauche', () => {
    const existantes = [resa('rhone', '09:00', '10:00', 5), resa('rhone', '10:00', '11:00', 5)];
    expect(code(verifierDemande(rhone, existantes, dem('rhone', '09:00', '11:00', 3), MAINTENANT))).toBe('OK');
  });

  it('une réservation qui commence au milieu de la demande compte aussi', () => {
    expect(code(verifierDemande(rhone, [resa('rhone', '10:00', '11:00', 6)], dem('rhone', '09:00', '12:00', 3), MAINTENANT))).toBe('CAPACITE_DEPASSEE');
  });

  it('privatif : semi-ouvert, et occupé si chevauchement', () => {
    expect(code(verifierDemande(saone, [resa('saone', '09:00', '10:00')], dem('saone', '10:00', '11:00'), MAINTENANT))).toBe('OK');
    expect(code(verifierDemande(saone, [resa('saone', '09:00', '10:00')], dem('saone', '09:30', '10:30'), MAINTENANT))).toBe('CRENEAU_OCCUPE');
  });

  it('ignore les annulations et les autres espaces', () => {
    expect(code(verifierDemande(saone, [resa('saone', '09:00', '10:00', 1, 'annulee'), resa('rhone', '09:00', '10:00')], dem('saone', '09:00', '10:00'), MAINTENANT))).toBe('OK');
  });

  it('horaires en heure locale', () => {
    expect(code(verifierDemande(rhone, [], dem('rhone', '08:00', '20:00'), MAINTENANT))).toBe('OK');
    expect(code(verifierDemande(rhone, [], dem('rhone', '07:30', '09:00'), MAINTENANT))).toBe('HORS_HORAIRES');
    expect(code(verifierDemande(rhone, [], dem('rhone', '19:00', '20:30'), MAINTENANT))).toBe('HORS_HORAIRES');
  });

  it('durée, passé, places', () => {
    expect(code(verifierDemande(rhone, [], dem('rhone', '10:00', '10:00'), MAINTENANT))).toBe('DUREE_INVALIDE');
    expect(code(verifierDemande(rhone, [], dem('rhone', '10:00', '11:00'), '2026-12-07T12:00:00.000Z'))).toBe('DANS_LE_PASSE');
    expect(code(verifierDemande(rhone, [], dem('rhone', '10:00', '11:00', 0), MAINTENANT))).toBe('PLACES_INVALIDES');
  });
});
