import type { Espace } from '@escale/domain';
import { useCallback, useEffect, useState } from 'react';
import { type Creneau, ErreurApi, MOI, api } from './api';

export function Creneaux({ espace, date }: { espace: Espace; date: string }) {
  const [creneaux, setCreneaux] = useState<Creneau[] | null>(null);
  const [message, setMessage] = useState<{ ok: boolean; texte: string } | null>(null);
  const [indispo, setIndispo] = useState<string | null>(null);

  const charger = useCallback(() => {
    setIndispo(null);
    api
      .disponibilites(espace.id, date)
      .then((d) => setCreneaux(d.creneaux))
      .catch((e: unknown) => {
        setCreneaux([]);
        if (e instanceof ErreurApi && e.code === 'ROUTE_INCONNUE') setIndispo('Les disponibilités ne sont pas encore servies par l’API (Atelier 2).');
        else setIndispo(e instanceof Error ? e.message : 'Erreur inconnue');
      });
  }, [espace.id, date]);

  useEffect(() => {
    setMessage(null);
    charger();
  }, [charger]);

  async function reserver(c: Creneau) {
    try {
      await api.reserver({ espaceId: espace.id, membreId: MOI, debut: c.debut, fin: c.fin, places: 1 });
      setMessage({ ok: true, texte: `Réservé : ${espace.nom}, ${c.heure}.` });
      charger();
    } catch (e) {
      setMessage({ ok: false, texte: e instanceof Error ? e.message : 'Réservation impossible.' });
    }
  }

  if (indispo) return <p className="info">{indispo}</p>;
  if (!creneaux) return <p className="info">Chargement…</p>;
  if (creneaux.length === 0) return <p className="info">Fermé ce jour-là.</p>;

  return (
    <section>
      <h2>
        {espace.nom} · {date}
      </h2>
      {message ? (
        <p className={message.ok ? 'succes' : 'erreur'} role="status">
          {message.texte}
        </p>
      ) : null}
      <ul className="creneaux">
        {creneaux.map((c) => (
          <li key={c.debut} data-testid={`creneau-${c.heure}`}>
            <span className="heure">{c.heure}</span>
            <span className="places">{c.placesLibres > 0 ? `${c.placesLibres} place(s) libre(s)` : 'Complet'}</span>
            <button type="button" disabled={c.placesLibres <= 0} onClick={() => reserver(c)}>
              Réserver
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
