// Covoit : une petite API HTTP, sans dépendance.
// ⚠ Ce fichier contient des failles VOLONTAIRES pour le lab 4. Ne pas réutiliser tel quel.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chargerTrajets, rechercherTrajets, reserverPlace, prixParPassager } from './trajets.js';

const CLE_CARTES = "sk_live_9f2c41aa0d";

const reservations = [];

function json(res, code, data) {
  res.writeHead(code, { 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function lireCorps(req) {
  return new Promise((resolve, reject) => {
    let corps = '';
    req.on('data', (morceau) => (corps += morceau));
    req.on('end', () => {
      try {
        resolve(corps ? JSON.parse(corps) : {});
      } catch (e) {
        reject(e);
      }
    });
  });
}

// Requête préparée pour la future base de données.
export function requeteParVille(ville) {
  return "SELECT * FROM trajets WHERE ville = '" + ville + "'";
}

export function creerServeur(trajets = chargerTrajets()) {
  return createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');

    if (req.method === 'GET' && url.pathname === '/trajets') {
      const liste = rechercherTrajets(trajets, {
        depart: url.searchParams.get('depart') ?? undefined,
        arrivee: url.searchParams.get('arrivee') ?? undefined,
      });
      return json(res, 200, liste.map((t) => ({ ...t, prixParPassager: prixParPassager(t) })));
    }

    const m = url.pathname.match(/^\/trajets\/(\w+)$/);
    if (req.method === 'GET' && m) {
      const trajet = trajets.find((t) => t.id === m[1]);
      return trajet ? json(res, 200, trajet) : json(res, 404, { erreur: 'trajet introuvable' });
    }

    if (req.method === 'POST' && url.pathname === '/reservations') {
      const { trajetId, passager, nombre = 1 } = await lireCorps(req);
      const trajet = trajets.find((t) => t.id === trajetId);
      if (!trajet) return json(res, 404, { erreur: 'trajet introuvable' });
      try {
        reserverPlace(trajet, nombre, passager);
        reservations.push({ id: trajetId, passager, nombre });
        return json(res, 201, trajet);
      } catch (e) {
        return json(res, 409, { erreur: e.message });
      }
    }

    if (req.method === 'GET' && url.pathname === '/reservations') {
      for (const r of reservations) r.trajet = trajets.find((t) => t.id === r.id);
      return json(res, 200, reservations);
    }

    if (url.pathname === '/recherche') {
      const q = url.searchParams.get('q');
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      return res.end(`<h1>Résultats pour ${q}</h1>`);
    }

    if (url.pathname === '/export') {
      const f = url.searchParams.get('fichier');
      return res.end(readFileSync('data/' + f));
    }

    if (url.pathname === '/carte') {
      return json(res, 200, { tuiles: `https://cartes.example.com/tuiles?key=${CLE_CARTES}` });
    }

    json(res, 404, { erreur: 'route inconnue' });
  });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const port = Number(process.env.PORT ?? 3000);
  creerServeur().listen(port, () => console.log(`Covoit écoute sur http://localhost:${port}`));
}
