import { creneauxDuJour, estDateValide, trouverEspace } from '@escale/domain';
import { z } from 'zod';
import type { Contexte } from '../contexte';
import { type Routeur, erreur, json } from '../http';

const SchemaDate = z.string().refine(estDateValide);

export function routesDisponibilites(r: Routeur, ctx: Contexte): void {
  r.route('GET', '/spaces/:id/availability', ({ params, query }) => {
    const espace = trouverEspace(ctx.magasin.espaces, params.id);
    if (!espace) return erreur(404, 'ESPACE_INCONNU', `Aucun espace « ${params.id} ».`);
    const date = SchemaDate.safeParse(query.get('date') ?? '');
    if (!date.success) return erreur(400, 'DATE_INVALIDE', 'Paramètre date attendu au format AAAA-MM-JJ (date existante).');
    return json(200, {
      espaceId: espace.id,
      date: date.data,
      fuseau: espace.fuseau,
      creneaux: creneauxDuJour(espace, ctx.magasin.reservations, date.data),
    });
  });
}
