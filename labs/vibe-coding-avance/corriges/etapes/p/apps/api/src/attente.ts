import { partiesLocales, rafraichir } from '@escale/domain';
import type { Contexte } from './contexte';

/** Constate les expirations, promeut les suivants et les notifie (notification simulée). */
export function rafraichirEtNotifier(ctx: Contexte): void {
  const maintenant = ctx.maintenant();
  const { espaces, reservations, inscriptions, notifications } = ctx.magasin;
  for (const i of rafraichir(espaces, reservations, inscriptions, maintenant)) {
    const espace = espaces.find((e) => e.id === i.espaceId);
    if (!espace || !i.expireLe) continue;
    const creneau = partiesLocales(i.debut, espace.fuseau);
    const limite = partiesLocales(i.expireLe, espace.fuseau);
    notifications.push({
      a: i.membreId,
      message: `Une place s’est libérée : ${espace.nom}, le ${creneau.date} à ${creneau.heure}. Confirmez avant ${limite.heure}.`,
      le: maintenant,
    });
  }
}
