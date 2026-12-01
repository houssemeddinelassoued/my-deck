// Export iCalendar (RFC 5545) des réservations d'un membre.
import { type Instant, partiesLocales } from './time';
import type { Espace, Reservation } from './types';

/** Texte iCal : « \ » « ; » « , » échappés, retours à la ligne en « \n ». */
export const echapperIcal = (texte: string): string => texte.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

/** 2026-12-07T08:00:00Z, Europe/Paris → 20261207T090000 */
const dateLocale = (i: Instant, fuseau: string) => {
  const p = partiesLocales(i, fuseau);
  return `${p.date.replace(/-/g, '')}T${p.heure.replace(':', '')}00`;
};
/** 2026-12-06T09:00:00.000Z → 20261206T090000Z */
const dateUtc = (i: Instant) => `${i.slice(0, 19).replace(/[-:]/g, '')}Z`;

export function exporterIcal(reservations: Reservation[], espaces: Espace[], maintenant: Instant): string {
  const lignes = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Escale//Reservations//FR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  for (const r of reservations.filter((x) => x.statut === 'confirmee')) {
    const espace = espaces.find((e) => e.id === r.espaceId);
    if (!espace) continue;
    lignes.push(
      'BEGIN:VEVENT',
      `UID:${r.id}@escale.example`,
      `DTSTAMP:${dateUtc(maintenant)}`,
      `DTSTART;TZID=${espace.fuseau}:${dateLocale(r.debut, espace.fuseau)}`,
      `DTEND;TZID=${espace.fuseau}:${dateLocale(r.fin, espace.fuseau)}`,
      `SUMMARY:${echapperIcal(espace.nom)}`,
      `DESCRIPTION:${echapperIcal(`${r.places} place(s), réservation ${r.id}`)}`,
      'END:VEVENT',
    );
  }
  lignes.push('END:VCALENDAR');
  return `${lignes.join('\r\n')}\r\n`;
}
