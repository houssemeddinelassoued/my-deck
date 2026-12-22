// Point d'entrée du frontend : branche le formulaire et le tableau de bord sur l'API du backend Java.
import { COLONNES } from './colonnes.js';
import { echapper, formaterCellule } from './format.js';
import { urlDemandes } from './requetes.js';

type Demande = Record<string, unknown> & { id: string; type: string; priorite: string };
type Reference = { id: number; formulaire: Record<string, string> };

const $ = <T extends HTMLElement = HTMLElement>(s: string): T => {
  const el = document.querySelector<T>(s);
  if (!el) throw new Error(`élément introuvable : ${s}`);
  return el;
};

function cellule(cle: string, valeur: unknown): HTMLTableCellElement {
  const td = document.createElement('td');
  const c = formaterCellule(cle, valeur);
  if (c.badge) {
    const b = document.createElement('span');
    b.className = c.classe ?? '';
    b.textContent = c.texte;
    td.append(b);
  } else {
    td.textContent = c.texte;
    if (c.classe) td.className = c.classe;
  }
  return td;
}

async function charger(): Promise<void> {
  try {
    const filtre = document.querySelector<HTMLInputElement>('#filtre-client')?.value ?? '';
    const rep = await fetch(urlDemandes(filtre));
    const demandes = (await rep.json()) as Demande[];
    $('#entetes').replaceChildren(...COLONNES.map(([, titre]) => Object.assign(document.createElement('th'), { textContent: titre })));
    $('#lignes').replaceChildren(
      ...demandes.map((d) => {
        const tr = document.createElement('tr');
        tr.append(...COLONNES.map(([cle]) => cellule(cle, d[cle])));
        return tr;
      }),
    );
    $('#vide').hidden = demandes.length > 0;
    $('#etat').textContent = `${demandes.length} demande(s)`;
  } catch {
    $('#etat').textContent = 'API injoignable';
  }
}

function afficherRetour(classe: string, html: string): void {
  const r = $('#retour');
  r.className = `retour ${classe}`;
  r.innerHTML = html;
  r.hidden = false;
}

$<HTMLFormElement>('#formulaire').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const donnees = Object.fromEntries(new FormData(ev.target as HTMLFormElement).entries());
  afficherRetour('attente', 'Analyse en cours…');
  try {
    const rep = await fetch('/api/demandes', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(donnees) });
    const corps = (await rep.json()) as { demande?: Demande; nouvelle?: boolean; erreur?: string; reponse_brute?: string };
    if (rep.status === 201 && corps.demande) {
      const d = corps.demande;
      afficherRetour('ok', `${corps.nouvelle ? 'Demande enregistrée' : 'Demande déjà connue'} : <strong>${echapper(d.id)}</strong> · ${echapper(d.type)} · ${echapper(d.priorite)}`);
      await charger();
    } else if (rep.status === 501) {
      afficherRetour('info', `${echapper(corps.erreur)}<br><em>Réponse brute du moteur :</em> ${echapper(corps.reponse_brute ?? '—')}`);
    } else {
      afficherRetour('erreur', echapper(corps.erreur ?? `Erreur ${rep.status}`));
    }
  } catch {
    afficherRetour('erreur', 'API injoignable : l’application est-elle lancée ?');
  }
});

$('#rafraichir').addEventListener('click', () => void charger());
document.querySelector('#filtre-client')?.addEventListener('input', () => void charger());

// Pré-remplissage avec les demandes de référence (servies par le backend).
fetch('/api/references')
  .then((r) => (r.ok ? (r.json() as Promise<Reference[]>) : []))
  .then((refs) => {
    const choix = $<HTMLSelectElement>('#exemple');
    for (const d of refs) {
      const o = document.createElement('option');
      o.value = String(d.id);
      o.textContent = `n° ${d.id} · ${d.formulaire.entreprise || '(incomplète)'} · ${d.formulaire.message.slice(0, 50)}…`;
      choix.append(o);
    }
    choix.addEventListener('change', () => {
      const d = refs.find((x) => String(x.id) === choix.value);
      if (!d) return;
      for (const [k, v] of Object.entries(d.formulaire)) {
        const champ = document.querySelector<HTMLInputElement | HTMLTextAreaElement>(`#formulaire [name="${k}"]`);
        if (champ) champ.value = v;
      }
    });
  })
  .catch(() => {});

void charger();
