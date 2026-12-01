import { type Inscription, confirmer, estInstantValide, position, trouverEspace, verifierInscription } from '@escale/domain';
import { z } from 'zod';
import { rafraichirEtNotifier } from '../attente';
import type { Contexte } from '../contexte';
import { type Routeur, erreur, json } from '../http';

const SchemaInscription = z.object({
  membreId: z.string().min(1),
  debut: z.string().refine(estInstantValide, 'instant ISO 8601 attendu'),
  fin: z.string().refine(estInstantValide, 'instant ISO 8601 attendu'),
  places: z.number().int(),
});

export function routesListeAttente(r: Routeur, ctx: Contexte): void {
  const vue = (i: Inscription) => ({ ...i, position: position(ctx.magasin.inscriptions, i.id) });
  const trouver = (id: string) => ctx.magasin.inscriptions.find((i) => i.id === id);

  r.route('POST', '/spaces/:id/waitlist', ({ params, corps }) => {
    rafraichirEtNotifier(ctx);
    const espace = trouverEspace(ctx.magasin.espaces, params.id);
    if (!espace) return erreur(404, 'ESPACE_INCONNU', `Aucun espace « ${params.id} ».`);
    const lu = SchemaInscription.safeParse(corps);
    if (!lu.success) return erreur(400, 'REQUETE_INVALIDE', lu.error.issues.map((i) => `${i.path.join('.')} : ${i.message}`).join(' ; '));
    const demande = { espaceId: espace.id, ...lu.data };
    const verdict = verifierInscription(espace, ctx.magasin.reservations, ctx.magasin.inscriptions, demande, ctx.maintenant());
    if (!verdict.ok) return erreur(409, verdict.code, verdict.message);
    const inscription: Inscription = { id: ctx.magasin.prochainId('w'), ...demande, inscritLe: ctx.maintenant(), statut: 'en_attente' };
    ctx.magasin.inscriptions.push(inscription);
    return json(201, vue(inscription));
  });

  r.route('GET', '/waitlist/:id', ({ params }) => {
    rafraichirEtNotifier(ctx);
    const i = trouver(params.id);
    return i ? json(200, vue(i)) : erreur(404, 'INSCRIPTION_INCONNUE', `Aucune inscription « ${params.id} ».`);
  });

  r.route('DELETE', '/waitlist/:id', ({ params }) => {
    const i = trouver(params.id);
    if (!i) return erreur(404, 'INSCRIPTION_INCONNUE', `Aucune inscription « ${params.id} ».`);
    i.statut = 'retiree';
    rafraichirEtNotifier(ctx); // une place tenue peut se libérer
    return { statut: 204 };
  });

  r.route('POST', '/waitlist/:id/confirm', ({ params }) => {
    rafraichirEtNotifier(ctx);
    const i = trouver(params.id);
    if (!i) return erreur(404, 'INSCRIPTION_INCONNUE', `Aucune inscription « ${params.id} ».`);
    const verdict = confirmer(i, ctx.maintenant());
    if (!verdict.ok) return erreur(409, verdict.code, verdict.message);
    i.statut = 'confirmee';
    const reservation = { id: ctx.magasin.prochainId('r'), espaceId: i.espaceId, membreId: i.membreId, debut: i.debut, fin: i.fin, places: i.places, statut: 'confirmee' as const };
    ctx.magasin.reservations.push(reservation);
    return json(201, reservation);
  });

  r.route('GET', '/members/:id/notifications', ({ params }) => {
    rafraichirEtNotifier(ctx);
    return json(
      200,
      ctx.magasin.notifications.filter((n) => n.a === params.id).map(({ message, le }) => ({ message, le })),
    );
  });
}
