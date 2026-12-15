import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { buildServices, createApp } from '../../app.js';
import { escapeText, fold, toICalendar } from '../../domain/icalendar.js';
import { occupancy, openWindows } from '../../domain/occupancy.js';
import { selectPromotions, type WaitlistEntry } from '../../domain/waitlist.js';

const at = (d: number, hh: number, mm = 0) => new Date(Date.UTC(2026, 11, d, hh, mm));
const iso = (d: number, hh: number) => at(d, hh).toISOString();

describe('S · iCal (domaine)', () => {
  it('échappe \\ ; , et les retours à la ligne', () => {
    expect(escapeText('a;b,c\\d\r\nATTENDEE:x')).toBe('a\;b\\,c\\\\d\\nATTENDEE:x');
  });
  it('plie à 75 octets', () => {
    const lines = fold(`SUMMARY:${'é'.repeat(80)}`).split('\r\n');
    expect(lines.length).toBeGreaterThan(1);
    for (const l of lines) expect(new TextEncoder().encode(l).length).toBeLessThanOrEqual(75);
  });
  it('calendrier vide valide', () => {
    expect(toICalendar([], at(1, 8))).toBe('BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//SalleLibre//FR\r\nCALSCALE:GREGORIAN\r\nEND:VCALENDAR\r\n');
  });
});

describe('M · occupation (domaine)', () => {
  it('lundi 7 – vendredi 11 décembre : 5 jours × 660 min', () => {
    expect(openWindows('2026-12-07', '2026-12-13')).toHaveLength(5);
    const r = occupancy([{ start: at(7, 10), end: at(7, 12) }, { start: at(12, 10), end: at(12, 12) }], '2026-12-07', '2026-12-13');
    expect(r).toEqual({ openMinutes: 3300, bookedMinutes: 120, rate: 0.0364 });
  });
  it('ne compte que les heures ouvrées', () => {
    expect(occupancy([{ start: at(7, 6), end: at(7, 9) }], '2026-12-07', '2026-12-07').bookedMinutes).toBe(60);
  });
});

describe('L · liste d’attente, lot 1 (domaine)', () => {
  const e = (id: string, d: number, h1: number, h2: number, order: number): WaitlistEntry => ({
    id, roomId: 'r', ownerId: id, subject: 's', start: at(d, h1), end: at(d, h2), createdAt: at(1, 0, order),
  });
  it('FIFO gloutonne : la première promue occupe le créneau', () => {
    const r = selectPromotions([e('b', 14, 10, 11, 2), e('a', 14, 10, 12, 1)], [], at(14, 8));
    expect(r.promoted.map((x) => x.id)).toEqual(['a']);
  });
  it('promotion seulement si tout le créneau est libre ; passé → purgée ; début = now → promue', () => {
    const r = selectPromotions([e('p', 14, 7, 8, 1), e('q', 14, 10, 12, 2), e('n', 14, 8, 9, 3)], [{ start: at(14, 11), end: at(14, 12) }], at(14, 8));
    expect(r.purged.map((x) => x.id)).toEqual(['p']);
    expect(r.promoted.map((x) => x.id)).toEqual(['n']);
  });
});

describe('HTTP · S et M', () => {
  let app: ReturnType<typeof createApp>;
  let services: ReturnType<typeof buildServices>;
  const tok: Record<string, string> = {};
  const auth = (n: string) => ({ Authorization: `Bearer ${tok[n]}` });
  let room = '';
  beforeEach(async () => {
    services = buildServices({ jwtSecret: 'secret-de-test-assez-long', tokenTtlSeconds: 60 }, () => at(4, 8));
    app = createApp(services);
    for (const [n, r] of [['admin', 'admin'], ['alice', 'membre'], ['bob', 'membre']] as const) {
      await services.auth.register(n, 'motdepasse1', r);
      tok[n] = (await request(app).post('/api/auth/login').send({ name: n, password: 'motdepasse1' })).body.token;
    }
    room = (await request(app).post('/api/rooms').set(auth('admin')).send({ name: 'Atlas, 2e', capacity: 6 })).body.id;
  });

  it('S : 200 text/calendar, seulement mes réservations, objet hostile neutralisé', async () => {
    await request(app).post('/api/bookings').set(auth('alice')).send({ roomId: room, start: iso(7, 10), end: iso(7, 11), subject: 'Point\r\nATTENDEE:mailto:x@y.z' });
    await request(app).post('/api/bookings').set(auth('bob')).send({ roomId: room, start: iso(8, 10), end: iso(8, 11), subject: 'Bob' });
    const res = await request(app).get('/api/bookings/mine.ics').set(auth('alice'));
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toBe('text/calendar; charset=utf-8');
    expect(res.text.match(/BEGIN:VEVENT/g)).toHaveLength(1);
    expect(res.text).toContain('SUMMARY:Point\\nATTENDEE:mailto:x@y.z');
    expect(res.text).toContain('LOCATION:Atlas\\, 2e');
    expect(res.text.split('\r\n').some((l) => l.startsWith('ATTENDEE'))).toBe(false);
    expect(res.text).not.toContain('Bob');
  });
  it('S : 401 sans jeton', async () => {
    expect((await request(app).get('/api/bookings/mine.ics')).status).toBe(401);
  });

  it('M : 200 pour l’admin, sans propriétaire ni objet', async () => {
    await request(app).post('/api/bookings').set(auth('alice')).send({ roomId: room, start: iso(7, 10), end: iso(7, 12), subject: 'Secret' });
    const res = await request(app).get(`/api/rooms/${room}/occupancy`).query({ from: '2026-12-07', to: '2026-12-11' }).set(auth('admin'));
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ roomId: room, from: '2026-12-07', to: '2026-12-11', openMinutes: 3300, bookedMinutes: 120, rate: 0.0364 });
    expect(JSON.stringify(res.body)).not.toMatch(/Secret|alice/);
  });
  it('M : 403 membre, 404 salle inconnue, 400 période inversée, trop longue ou date invalide', async () => {
    const q = { from: '2026-12-07', to: '2026-12-11' };
    expect((await request(app).get(`/api/rooms/${room}/occupancy`).query(q).set(auth('alice'))).status).toBe(403);
    expect((await request(app).get('/api/rooms/inconnue/occupancy').query(q).set(auth('admin'))).status).toBe(404);
    for (const bad of [{ from: '2026-12-11', to: '2026-12-07' }, { from: '2026-12-01', to: '2027-01-15' }, { from: '2026-02-30', to: '2026-03-01' }]) {
      expect((await request(app).get(`/api/rooms/${room}/occupancy`).query(bad).set(auth('admin'))).status).toBe(400);
    }
  });
});
