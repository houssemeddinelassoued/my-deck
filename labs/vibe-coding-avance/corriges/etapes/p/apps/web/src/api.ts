import type { Espace, Instant, Reservation } from '@escale/domain';

/** Le membre connecté (pas d'authentification dans la formation). */
export const MOI = 'm-moi';

export interface Creneau {
  debut: Instant;
  fin: Instant;
  /** heure locale de l'espace, « 09:00 » */
  heure: string;
  placesLibres: number;
}

export interface Disponibilites {
  espaceId: string;
  date: string;
  fuseau: string;
  creneaux: Creneau[];
}

export class ErreurApi extends Error {
  constructor(
    public statut: number,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}

async function appeler<T>(chemin: string, init?: RequestInit): Promise<T> {
  const r = await fetch(`/api${chemin}`, { headers: { 'content-type': 'application/json' }, ...init });
  if (r.status === 204) return undefined as T;
  const corps = await r.json().catch(() => ({}));
  if (!r.ok) throw new ErreurApi(r.status, corps.code ?? 'INCONNU', corps.message ?? `Erreur ${r.status}`);
  return corps as T;
}

export const api = {
  sante: () => appeler<{ ok: boolean; maintenant: Instant }>('/health'),
  espaces: () => appeler<Espace[]>('/spaces'),
  disponibilites: (espaceId: string, date: string) => appeler<Disponibilites>(`/spaces/${encodeURIComponent(espaceId)}/availability?date=${date}`),
  reserver: (corps: { espaceId: string; membreId: string; debut: Instant; fin: Instant; places: number }) =>
    appeler<Reservation>('/reservations', { method: 'POST', body: JSON.stringify(corps) }),
  inscrire: (espaceId: string, corps: { membreId: string; debut: Instant; fin: Instant; places: number }) =>
    appeler<{ id: string; position: number }>(`/spaces/${encodeURIComponent(espaceId)}/waitlist`, { method: 'POST', body: JSON.stringify(corps) }),
};
