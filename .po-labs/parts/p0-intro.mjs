import { COL, AUTEUR, EMAIL, LINKEDIN, GITHUB, TEL, VERSION, box, sec, table, card, kpi, retenir } from '../lib.mjs';

export const cover = (portrait) => {
  const cols = [COL[1], COL[2], COL[3], COL[4], COL[5], COL[6], COL[7], '#F2C14E'];
  const blocks = cols
    .map((c, i) => {
      const x = (i % 4) * 34;
      const y = Math.floor(i / 4) * 34;
      return `<rect x="${x}" y="${y}" width="28" height="28" rx="7" fill="${c}" opacity="${i === 7 ? 1 : 0.95}"/>`;
    })
    .join('');
  return `
<section class="cover">
  <svg style="position:absolute;right:-60mm;top:-40mm" width="520" height="520" viewBox="0 0 520 520"><circle cx="260" cy="260" r="250" fill="none" stroke="#2F5DD3" stroke-opacity=".35" stroke-width="2"/><circle cx="260" cy="260" r="190" fill="none" stroke="#14946B" stroke-opacity=".35" stroke-width="2"/><circle cx="260" cy="260" r="130" fill="none" stroke="#C7800A" stroke-opacity=".4" stroke-width="2"/><circle cx="260" cy="260" r="70" fill="#7448C8" fill-opacity=".28"/></svg>
  <svg style="position:absolute;left:-30mm;bottom:50mm" width="380" height="380" viewBox="0 0 380 380"><circle cx="190" cy="190" r="180" fill="#0E8C99" fill-opacity=".10"/><circle cx="190" cy="190" r="110" fill="#C2345F" fill-opacity=".10"/></svg>
  <div class="in">
    <div style="font:800 15pt 'Plus Jakarta Sans',Arial,sans-serif;color:#9FB2E8;letter-spacing:.01em">Formation « IA pour Product Owner »</div>
    <h1 class="disp" style="font-size:50pt;line-height:1.02;font-weight:800;letter-spacing:-.03em;margin:7mm 0 6mm;max-width:158mm">Le guide complet de l’IA pour <span style="color:#7FE0D4">Product Owner</span></h1>
    <p style="font-size:14pt;line-height:1.45;color:#D7DEF2;max-width:140mm;margin:0">Comprendre ce que l’IA sait faire, prioriser les bons cas d’usage, cadrer des user stories testables et piloter la feature en production. Méthodes, modèles à remplir, prompts prêts à l’emploi.</p>
    <div style="margin-top:12mm"><svg width="130" height="62" viewBox="0 0 130 62">${blocks}</svg></div>
    <div style="margin-top:auto;display:flex;gap:9mm;align-items:center">
      <img src="${portrait}" alt="${AUTEUR}" style="width:30mm;height:30mm;border-radius:50%;object-fit:cover;object-position:50% 20%;box-shadow:0 0 0 1.2mm #0C1730,0 0 0 1.9mm #7FE0D4">
      <div>
        <div class="disp" style="font-size:17pt;font-weight:800;line-height:1.1">${AUTEUR}</div>
        <div style="font-size:9.8pt;color:#B9C4E4;margin:1.5mm 0 3mm">Auteur · formateur et consultant en IA appliquée au produit<br>Ingénieur IT, doctorant en IA · CEO de National Quantum</div>
        <div style="font-size:9pt;color:#E6EBF8;line-height:1.55">${EMAIL}${TEL ? ` · WhatsApp ${TEL}` : ''}<br>${LINKEDIN.replace('https://www.', '')} · ${GITHUB.replace('https://', '')}</div>
      </div>
    </div>
    <div style="margin-top:9mm;font-size:8pt;color:#8C99BD;border-top:1px solid rgba(255,255,255,.18);padding-top:3mm;display:flex;justify-content:space-between"><span>${VERSION}</span><span>© ${new Date().getFullYear()} ${AUTEUR} · Tous droits réservés</span></div>
  </div>
</section>`;
};

const PARTS = [
  [1, 'Comprendre l’IA', 'Familles de modèles, LLM, RAG : le vocabulaire qui change vos décisions'],
  [2, 'Capacités et limites', 'Données, seuils, hallucinations, biais, sécurité, AI Act et RGPD'],
  [3, 'Identifier et prioriser les opportunités', 'Signaux, valeur, faisabilité, acheter ou construire, scoring'],
  [4, 'Le workflow d’une feature IA', 'Données, modèle, intégration, UX, production : où le PO décide'],
  [5, 'Cadrer la user story IA', 'Canevas en huit blocs, critères statistiques, DoR et DoD, découpage'],
  [6, 'Du besoin brut à la story', 'Méthode en cinq étapes, exemple guidé, grille sur 20, corrigé complet'],
  [7, 'La boîte à outils', '20 prompts, 12 modèles à remplir, métriques, coûts, pièges, plan à 90 jours'],
];

export const intro = () => `
<section class="np">
  <div class="eyebrow" style="--m:${COL[0]}">Avant de commencer</div>
  <h2 style="margin-top:3pt;--m:${COL[0]}">Un mot de l’auteur</h2>
  <p class="lead">Un Product Owner n’a pas besoin de savoir entraîner un modèle. Il a besoin de savoir <b>quoi demander, quoi vérifier et quoi refuser</b>.</p>
  <p>Depuis dix-huit ans, je construis des logiciels. Depuis huit ans, je forme des équipes. En accompagnant des Product Owners, des chefs de projet et des équipes produit sur leurs premiers projets d’IA, j’ai vu le même schéma se répéter : la technologie n’est presque jamais ce qui fait échouer une feature IA. Ce qui la fait échouer, c’est un problème mal posé, un seuil de qualité jamais défini, des données dont personne n’avait vérifié le droit d’usage, ou un écran qui ne prévoyait pas le moment où le modèle se trompe.</p>
  <p>Or toutes ces décisions appartiennent au produit. Ce guide rassemble ce que j’aurais voulu qu’on me donne au départ : des repères, des méthodes, des modèles à remplir et des phrases à utiliser en comité. Il prolonge la journée de formation, mais il se lit aussi seul.</p>
  <div class="quote">On ne priorise pas de l’IA. On priorise un problème… que l’IA résout parfois.<small>Le fil conducteur de la formation, et de ce guide</small></div>

  <h2 style="--m:${COL[0]}">Comment utiliser ce guide</h2>
  <div class="grid3">
    ${card(COL[1], 'En 15 minutes', '<p>Lisez les encadrés « À retenir » de chaque partie, puis la partie 7 : checklist d’opportunité, pièges et plan à 90 jours.</p>')}
    ${card(COL[3], 'Avant un comité ou un refinement', '<p>Ouvrez la partie 7. Choisissez le modèle à remplir qui correspond : fiche d’opportunité, scoring, story IA, questions au fournisseur, checklist gouvernance.</p>')}
    ${card(COL[4], 'Pour monter en compétence', '<p>Lisez dans l’ordre, partie par partie. Chaque partie correspond à un module de la formation et reprend le fil rouge Spendo.</p>')}
  </div>
  <div class="grid2">
    ${box('po', 'Pictogrammes', '<p><b>À retenir</b> : l’essentiel d’une section.<br><b>Astuce</b> : un geste concret à reproduire.<br><b>Piège</b> : l’erreur classique.<br><b>Décision du PO</b> : ce qui vous revient, et à personne d’autre.<br><b>À vérifier</b> : une information qui évolue vite.</p>')}
    ${box('dated', 'À vérifier avant usage', '<p>L’IA évolue vite. Les noms d’outils, les tarifs, les limites techniques et le calendrier réglementaire cités ici sont <b>à jour en décembre 2026</b>. Les principes, eux, changent peu : ils font la valeur durable de ce guide.</p>')}
  </div>
  ${box('note', 'Données fictives', '<p>Spendo, ses clients, ses chiffres, Natalie et les personnes citées sont fictifs : ils servent à rendre les raisonnements concrets. Les ordres de grandeur sont réalistes, mais ne remplacent pas vos propres mesures.</p>')}
</section>

<section class="np">
  <h2 style="margin-top:0;--m:${COL[0]}">Sommaire</h2>
  <div class="toc">
    <a href="#fil-rouge" style="--c:${COL[0]}"><b>★</b><span class="tt">Le fil rouge : Spendo et son backlog<span class="ss">Le produit sur lequel tous les exemples s’appuient</span></span></a>
    ${PARTS.map(([n, t, s]) => `<a href="#partie-${n}" style="--c:${COL[n]}"><b>${n}</b><span class="tt">${t}<span class="ss">${s}</span></span></a>`).join('')}
    <a href="#glossaire" style="--c:${COL[0]}"><b>A</b><span class="tt">Glossaire de 60 termes<span class="ss">Le vocabulaire de l’IA, expliqué pour un PO</span></span></a>
    <a href="#ressources" style="--c:${COL[0]}"><b>B</b><span class="tt">Ressources pour aller plus loin<span class="ss">Régulation, UX de l’IA, livres, veille</span></span></a>
    <a href="#auteur" style="--c:${COL[0]}"><b>C</b><span class="tt">À propos de l’auteur et contacts<span class="ss">Questions, retours d’expérience, accompagnement</span></span></a>
  </div>
  <div class="grid3" style="margin-top:16pt">
    ${kpi(COL[1], '3+', 'idées sur 10 du backlog Spendo n’ont pas besoin d’IA')}
    ${kpi(COL[4], '8', 'blocs dans une user story IA complète')}
    ${kpi(COL[7], '20', 'prompts prêts à copier pour votre quotidien de PO')}
  </div>
  <p class="small muted" style="margin-top:6pt">Les titres du sommaire sont cliquables, et le panneau de signets de votre lecteur PDF reprend le plan complet.</p>
</section>

<section class="np" id="fil-rouge" style="--m:${COL[0]}">
  <h2 style="margin-top:0">Le fil rouge : Spendo</h2>
  <p class="lead">Spendo est un SaaS de notes de frais. Vous en êtes la Product Owner, <b>Natalie</b>. La direction veut « de l’IA dans Spendo avant la fin de l’année ». Dix demandes sont dans le backlog, et rien n’est encore priorisé.</p>
  <div class="grid4">
    ${kpi(COL[1], '1 200', 'entreprises clientes (PME et ETI)')}
    ${kpi(COL[3], '85 000', 'salariés utilisateurs')}
    ${kpi(COL[4], '180 000', 'justificatifs déposés par mois')}
    ${kpi(COL[2], '2 100', 'tickets support par mois, dont 1 050 « remboursable ? »')}
  </div>
  <div class="grid2">
    ${card(COL[1], 'Ce que disent les utilisateurs', '<ul><li><b>Salariés</b> : « Je recopie montant, date et TVA de chaque ticket : 4 minutes par justificatif. »</li><li><b>Managers</b> : « Je valide tout en bloc le vendredi soir, je ne regarde plus rien. »</li><li><b>Comptables</b> : « Je contrôle tout à la main, et les doublons passent quand même. »</li><li><b>Support</b> : « La moitié des tickets : “Est-ce que je peux me faire rembourser… ?” »</li></ul>')}
    ${card(COL[3], 'L’équipe et son contexte', '<ul><li>3 développeurs, 1 designer UX</li><li>1 data scientist partagé avec une autre squad</li><li>Un DPO et un RSSI, consultés « quand il faut »</li><li>Une direction qui veut de l’IA, sans avoir dit pour quoi faire</li></ul>')}
  </div>
  <h3>Le backlog de Natalie</h3>
  <div class="mini">${table(
    ['#', 'Demande', 'Demandeur', 'Famille de problème'],
    [
      ['B1', 'Remplir automatiquement montant, date, TVA et commerçant à partir de la photo du ticket', 'Salariés', 'Lire un document (vision + texte)'],
      ['B2', 'Proposer automatiquement la catégorie de dépense', 'Salariés', 'Classer'],
      ['B3', 'Signaler les notes suspectes : doublons, montants anormaux', 'Comptables', 'Détecter l’inhabituel'],
      ['B4', 'Assistant qui répond aux questions sur la politique de voyage', 'Support', 'Générer, sur documents (RAG)'],
      ['B5', 'Export comptable vers Sage et Cegid', 'Comptables', '<b>Pas d’IA</b> : intégration'],
      ['B6', 'Connexion unique (SSO) avec l’annuaire de l’entreprise', 'DSI clientes', '<b>Pas d’IA</b> : standard'],
      ['B7', 'Prévoir le budget déplacements du trimestre par service', 'DAF', 'Prévoir un nombre'],
      ['B8', 'Générer un résumé mensuel des dépenses pour le DAF', 'DAF', 'Générer (à comparer à un rapport standard)'],
      ['B9', 'Valider automatiquement les notes de moins de 50 €', 'Managers', '<b>Pas d’IA</b> : une règle paramétrable'],
      ['B10', 'Traduire les justificatifs étrangers', 'Salariés', 'Comprendre le texte (service existant)'],
    ],
    { tight: true, widths: ['6%', '50%', '14%', '30%'] },
  )}</div>
  ${box('po', 'Votre mission', '<p>Pour chaque idée : <b>faut-il de l’IA ? Laquelle ? Avec quelle valeur, quels risques ?</b> Les parties 1 à 3 vous donnent les outils pour répondre. La partie 3 propose un top 3 argumenté. Indice : au moins trois de ces idées n’ont besoin d’aucune IA.</p>')}
</section>
`;
