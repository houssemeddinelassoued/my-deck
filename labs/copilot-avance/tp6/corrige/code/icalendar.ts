import type { Booking } from './types.js';

/** Échappe une valeur TEXT (RFC 5545 §3.3.11) : \ ; , et retours à la ligne. */
export function escapeText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\;')
    .replace(/,/g, '\\,')
    .replace(/\r\n|\r|\n/g, '\\n');
}

/** Plie une ligne à 75 octets (RFC 5545 §3.1) : CRLF + espace. */
export function fold(line: string): string {
  const enc = new TextEncoder();
  const out: string[] = [];
  let cur = '';
  let bytes = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    const max = out.length === 0 ? 75 : 74;
    if (bytes + n > max) {
      out.push(cur);
      cur = '';
      bytes = 0;
    }
    cur += ch;
    bytes += n;
  }
  out.push(cur);
  return out.join('\r\n ');
}

const stamp = (d: Date): string => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

export interface CalendarEntry {
  readonly booking: Booking;
  readonly roomName: string;
}

/** Calendrier iCalendar des réservations données. Fonction pure. */
export function toICalendar(entries: readonly CalendarEntry[], now: Date): string {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//SalleLibre//FR', 'CALSCALE:GREGORIAN'];
  for (const { booking, roomName } of entries) {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${escapeText(booking.id)}@sallelibre`,
      `DTSTAMP:${stamp(now)}`,
      `DTSTART:${stamp(booking.start)}`,
      `DTEND:${stamp(booking.end)}`,
      `SUMMARY:${escapeText(booking.subject)}`,
      `LOCATION:${escapeText(roomName)}`,
      'END:VEVENT',
    );
  }
  lines.push('END:VCALENDAR');
  return `${lines.map(fold).join('\r\n')}\r\n`;
}
