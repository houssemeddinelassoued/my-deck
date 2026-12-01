import { describe, expect, it } from 'vitest';
import { CATALOGUE } from './espaces';
import { echapperIcal, exporterIcal } from './ical';

describe('iCal', () => {
  it('échappe les caractères réservés', () => {
    expect(echapperIcal('Salle A, étage 2; côté \\ cour')).toBe('Salle A\\, étage 2\\; côté \\\\ cour');
  });

  it('écrit les heures locales avec TZID', () => {
    const ics = exporterIcal(
      [{ id: 'r1', espaceId: 'rhone', membreId: 'm', debut: '2026-07-07T07:00:00.000Z', fin: '2026-07-07T08:30:00.000Z', places: 2, statut: 'confirmee' }],
      CATALOGUE,
      '2026-07-01T10:00:00.000Z',
    );
    expect(ics).toContain('DTSTART;TZID=Europe/Paris:20260707T090000\r\n'); // été : UTC+2
    expect(ics).toContain('DTEND;TZID=Europe/Paris:20260707T103000\r\n');
    expect(ics).toContain('DTSTAMP:20260701T100000Z\r\n');
  });
});
