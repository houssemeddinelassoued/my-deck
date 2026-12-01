import { describe, expect, it } from 'vitest';
import { CATALOGUE } from './espaces';
import { type Inscription, confirmer, occupation, position, rafraichir, verifierInscription } from './liste-attente';
import type { Espace, Reservation } from './types';

const MAINTENANT = '2026-12-06T09:00:00.000Z';
const rhone = CATALOGUE.find((e) => e.id === 'rhone') as Espace;
const DEBUT = '2026-12-07T09:00:00.000Z'; // lundi 10:00 à Paris
const FIN = '2026-12-07T10:00:00.000Z';
const resa = (id: string, membreId: string, places: number): Reservation => ({ id, espaceId: 'rhone', membreId, debut: DEBUT, fin: FIN, places, statut: 'confirmee' });
const ins = (id: string, membreId: string, places = 1, statut: Inscription['statut'] = 'en_attente'): Inscription => ({ id, espaceId: 'rhone', membreId, debut: DEBUT, fin: FIN, places, inscritLe: MAINTENANT, statut });
const demande = (membreId: string, places = 1) => ({ espaceId: 'rhone', membreId, debut: DEBUT, fin: FIN, places });

describe('liste d’attente · domaine', () => {
  it('accepte une inscription sur un créneau complet, refuse sur un créneau libre', () => {
    expect(verifierInscription(rhone, [resa('r1', 'm-a', 8)], [], demande('m-x'), MAINTENANT)).toEqual({ ok: true });
    expect(verifierInscription(rhone, [resa('r1', 'm-a', 4)], [], demande('m-x'), MAINTENANT)).toMatchObject({ ok: false, code: 'CRENEAU_DISPONIBLE' });
  });

  it('refuse le doublon et le conflit avec une réservation du membre', () => {
    const complet = [resa('r1', 'm-a', 8)];
    expect(verifierInscription(rhone, complet, [ins('i1', 'm-x')], demande('m-x'), MAINTENANT)).toMatchObject({ code: 'DEJA_INSCRIT' });
    expect(verifierInscription(rhone, complet, [], demande('m-a'), MAINTENANT)).toMatchObject({ code: 'CONFLIT_MEMBRE' });
  });

  it('les places promues comptent dans l’occupation', () => {
    expect(occupation([resa('r1', 'm-a', 6)], [ins('i1', 'm-x', 2, 'promue')], 'rhone').reduce((s, r) => s + r.places, 0)).toBe(8);
  });

  it('donne la position parmi les inscrits encore en attente', () => {
    const liste = [ins('i1', 'm-a', 1, 'promue'), ins('i2', 'm-b'), ins('i3', 'm-c')];
    expect([position(liste, 'i1'), position(liste, 'i2'), position(liste, 'i3')]).toEqual([undefined, 1, 2]);
  });

  it('promeut dans l’ordre tant que ça tient, puis s’arrête', () => {
    const reservations = [resa('r1', 'm-a', 6)]; // 2 places libres
    const liste = [ins('i1', 'm-x', 1), ins('i2', 'm-y', 2), ins('i3', 'm-z', 1)];
    const promues = rafraichir(CATALOGUE, reservations, liste, MAINTENANT);
    expect(promues.map((i) => i.id)).toEqual(['i1']);
    expect(liste.map((i) => i.statut)).toEqual(['promue', 'en_attente', 'en_attente']);
    expect(liste[0].expireLe).toBe('2026-12-06T09:30:00.000Z');
  });

  it('expire après 30 minutes et passe au suivant', () => {
    const liste = [ins('i1', 'm-x', 2, 'promue'), ins('i2', 'm-y', 2)];
    liste[0].expireLe = '2026-12-06T09:30:00.000Z';
    const promues = rafraichir(CATALOGUE, [resa('r1', 'm-a', 6)], liste, '2026-12-06T09:31:00.000Z');
    expect(liste[0].statut).toBe('expiree');
    expect(promues.map((i) => i.id)).toEqual(['i2']);
  });

  it('confirme seulement une inscription promue, dans le délai', () => {
    const p = { ...ins('i1', 'm-x', 1, 'promue'), expireLe: '2026-12-06T09:30:00.000Z' };
    expect(confirmer(p, '2026-12-06T09:30:00.000Z')).toEqual({ ok: true });
    expect(confirmer(p, '2026-12-06T09:31:00.000Z')).toMatchObject({ code: 'EXPIREE' });
    expect(confirmer(ins('i2', 'm-y'), MAINTENANT)).toMatchObject({ code: 'NON_PROMUE' });
  });
});
