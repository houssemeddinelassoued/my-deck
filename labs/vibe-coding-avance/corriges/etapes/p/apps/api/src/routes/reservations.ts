import { type Reservation, estInstantValide, occupation, trouverEspace, verifierDemande } from '@escale/domain';
import { z } from 'zod';
import { rafraichirEtNotifier } from '../attente';
import type { Contexte } from '../contexte';
import { type Routeur, erreur, json } from '../http';

const SchemaDemande = z.object({
  espaceId: z.string().min(1),
  membreId: z.string().min(1),
  debut: z.string().refine(estInstantValide, 'instant ISO 8601 attendu'),
  fin: z.string().refine(estInstantValide, 'instant ISO 8601 attendu'),
  places: z.number().int(),
});

export function routesReservations(r: Routeur, ctx: Contexte): void {
  r.route('POST', '/reservations', ({ corps }) => {
    const lu = SchemaDemande.safeParse(corps);
    if (!lu.success) return erreur(400, 'REQUETE_INVALIDE', lu.error.issues.map((i) => `${i.path.join('.')} : ${i.message}`).join(' ; '));
    const demande = lu.data;
    const espace = trouverEspace(ctx.magasin.espaces, demande.espaceId);
    if (!espace) return erreur(404, 'ESPACE_INCONNU', `Aucun espace « ${demande.espaceId} ».`);

    rafraichirEtNotifier(ctx);
    // Les places tenues par la liste d'attente (inscrits promus) comptent comme occupées.
    const existantes = occupation(ctx.magasin.reservations, ctx.magasin.inscriptions, espace.id);
    const verdict = verifierDemande(espace, existantes, demande, ctx.maintenant());
    if (!verdict.ok) return erreur(409, verdict.code, verdict.message);

    const reservation: Reservation = { id: ctx.magasin.prochainId('r'), ...demande, statut: 'confirmee' };
    ctx.magasin.reservations.push(reservation);
    return json(201, reservation);
  });

  r.route('GET', '/reservations/:id', ({ params }) => {
    const resa = ctx.magasin.reservations.find((x) => x.id === params.id);
    return resa ? json(200, resa) : erreur(404, 'RESERVATION_INCONNUE', `Aucune réservation « ${params.id} ».`);
  });

  /** Annulation : la réservation reste, avec le statut « annulee » ; la liste d'attente avance. */
  r.route('DELETE', '/reservations/:id', ({ params }) => {
    const resa = ctx.magasin.reservations.find((x) => x.id === params.id);
    if (!resa) return erreur(404, 'RESERVATION_INCONNUE', `Aucune réservation « ${params.id} ».`);
    resa.statut = 'annulee';
    rafraichirEtNotifier(ctx);
    return { statut: 204 };
  });

  r.route('GET', '/members/:id/reservations', ({ params }) =>
    json(
      200,
      ctx.magasin.reservations.filter((x) => x.membreId === params.id),
    ),
  );
}
