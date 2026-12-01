import { exporterIcal } from '@escale/domain';
import type { Contexte } from '../contexte';
import type { Routeur } from '../http';

export function routesIcal(r: Routeur, ctx: Contexte): void {
  // Issue #57 : les réservations confirmées d'un membre, pour son agenda.
  r.route('GET', '/members/:id/reservations.ics', ({ params }) => ({
    statut: 200,
    type: 'text/calendar; charset=utf-8',
    entetes: { 'content-disposition': `attachment; filename="escale-${params.id}.ics"` },
    texte: exporterIcal(
      ctx.magasin.reservations.filter((x) => x.membreId === params.id),
      ctx.magasin.espaces,
      ctx.maintenant(),
    ),
  }));
}
