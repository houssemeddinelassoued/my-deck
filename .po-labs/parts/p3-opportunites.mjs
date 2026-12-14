import { COL, opener, sec, box, retenir, table, card, fig, kpi, flow, fr } from '../lib.mjs';
const M = COL[3];

// Calculateur de valeur de B1.
const calls = 180000 * 12;
const heures = (min, auto) => (calls * min * (auto / 100)) / 60;
const val = (min, auto, rate = 35) => heures(min, auto) * rate;
const run = (calls * 5) / 1000; // 0,5 centime par lecture

const dot = (id, x, y, c, w = 34) => `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="-11" width="${w}" height="22" rx="11" fill="${c}"/><text y="4" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${id}</text></g>`;
const matrix = `
<svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans, Arial">
  <rect x="60" y="10" width="270" height="140" fill="#F0EBFA"/><rect x="330" y="10" width="270" height="140" fill="#E5F5EE"/>
  <rect x="60" y="150" width="270" height="140" fill="#F3F5F9"/><rect x="330" y="150" width="270" height="140" fill="#FDF3DF"/>
  <text x="72" y="30" font-size="11" font-weight="800" fill="${COL[4]}">PARIS STRATÉGIQUES</text><text x="72" y="44" font-size="9.5" fill="#414C63">forte valeur · faisabilité faible</text>
  <text x="342" y="30" font-size="11" font-weight="800" fill="${M}">QUICK WINS</text><text x="342" y="44" font-size="9.5" fill="#414C63">forte valeur · faisabilité forte</text>
  <text x="72" y="170" font-size="11" font-weight="800" fill="#76819A">PLUS TARD</text><text x="72" y="184" font-size="9.5" fill="#414C63">valeur faible · faisabilité faible</text>
  <text x="342" y="170" font-size="11" font-weight="800" fill="${COL[5]}">À FAIRE SI LA PLACE LE PERMET</text><text x="342" y="184" font-size="9.5" fill="#414C63">valeur faible · faisabilité forte</text>
  <line x1="60" y1="290" x2="600" y2="290" stroke="#12203A" stroke-width="1.5"/><line x1="60" y1="10" x2="60" y2="290" stroke="#12203A" stroke-width="1.5"/>
  <text x="330" y="312" text-anchor="middle" font-size="10.5" font-weight="800" fill="#12203A">FAISABILITÉ →</text>
  <text x="18" y="150" transform="rotate(-90 18 150)" text-anchor="middle" font-size="10.5" font-weight="800" fill="#12203A">VALEUR →</text>
  ${dot('B3', 150, 92, COL[2])}${dot('B1', 470, 62, COL[1])}${dot('B4', 400, 104, COL[4])}${dot('B2', 540, 118, COL[6])}
  ${dot('B7', 380, 222, '#4F6E8A')}${dot('B8', 500, 246, COL[7])}${dot('B10', 568, 214, '#12203A', 40)}
</svg>`;

export const p3 = () => `
${opener({
  n: 3,
  title: 'Identifier et prioriser les opportunités IA',
  tagline: 'Trier un backlog avec des critères explicites, défendre ses choix devant la direction, et oser dire « pas d’IA ».',
  sections: [
    ['3.1', 'Partir du problème', 'pas de la technologie'],
    ['3.2', 'Signaux et anti-signaux', 'le tri en dix secondes'],
    ['3.3', 'Chiffrer la valeur', 'le calculateur de B1'],
    ['3.4', 'Évaluer la faisabilité', 'quatre axes'],
    ['3.5', 'Acheter, appeler ou construire', 'la question structurante'],
    ['3.6', 'Matrice, scoring, top 3', 'une priorisation qui se défend'],
    ['3.7', 'Résister à la pression', 'trois situations de comité'],
  ],
  savoir: [
    'Retrouver le problème caché derrière « il nous faut un chatbot »',
    'Repérer les six signaux d’une bonne opportunité et les anti-signaux',
    'Chiffrer un ordre de grandeur de valeur et de coût en dix minutes',
    'Comparer acheter, appeler un modèle ou construire',
    'Produire un top 3 argumenté, avec un quick win et un pari',
  ],
  citation: 'Prioriser, ce n’est pas choisir l’IA la plus impressionnante : c’est choisir le problème qui en vaut la peine.',
})}

<section style="--m:${M}">
${sec('3.1', '« Il nous faut un chatbot » : partir du problème', 'p3-1')}
<p>La demande arrive souvent sous forme de solution. Votre premier travail est de retrouver le problème.</p>
<div class="quote" style="--m:${COL[2]}">« Les concurrents ont tous un chatbot. Il nous en faut un dans Spendo avant la fin de l’année. »<small>La direction, en comité</small></div>
<h3>Cinq questions pour creuser</h3>
${table(
  ['Question', 'Réponse pour Spendo'],
  [
    ['1. Quel problème, pour qui ?', 'Les salariés ne savent pas ce qui est remboursable : 1 050 tickets support « remboursable ? » par mois.'],
    ['2. Comment est-il résolu aujourd’hui ?', 'Le support répond à la main, en 26 heures en moyenne.'],
    ['3. Que coûte-t-il ?', 'Environ 350 heures de support par mois, et des notes refusées qui irritent les salariés.'],
    ['4. Quelle est la cause ?', 'Le plafond applicable n’est visible nulle part au moment de la saisie.'],
    ['5. Comment saura-t-on que c’est résolu ?', 'Tickets « remboursable ? » divisés par deux en trois mois.'],
  ],
  { tight: true, widths: ['34%', '66%'] },
)}
<div class="grid2">
  ${card(COL[3], 'Solution sans IA, d’abord', '<p>Afficher le plafond de la politique du client directement dans le formulaire de saisie. Quelques jours de travail.</p>')}
  ${card(COL[4], 'Puis, l’IA là où elle apporte plus', '<p>L’assistant B4, pour les questions complexes qui resteront. Mesuré sur l’indicateur n° 5.</p>')}
</div>
${box('retenir', 'À retenir', '<p>Une demande de solution cache un problème. Quand le problème est chiffré, la bonne solution apparaît souvent d’elle-même, et ce n’est pas toujours de l’IA.</p>')}

${sec('3.2', 'Six signaux d’une bonne opportunité IA', 'p3-2')}
<p>Plus une idée coche de signaux, plus elle mérite d’être étudiée. Aucun n’est suffisant seul.</p>
<div class="grid3">
  ${card(COL[1], '1 · Tâche répétitive, gros volume', '<p>Le même geste, des milliers de fois : chaque seconde gagnée se multiplie.</p>')}
  ${card(COL[3], '2 · Documents, texte, images', '<p>B1 tickets, B4 politiques. Là où les règles classiques échouent : le non structuré.</p>')}
  ${card(COL[4], '3 · Des données déjà là', '<p>B2 : 50 000 dépenses classées. Mieux : l’usage produit naturellement les « bonnes réponses ».</p>')}
  ${card(COL[5], '4 · Une erreur rattrapable', '<p>B1 : le salarié corrige le champ. Un humain relit, corrige ou valide avant que l’erreur coûte.</p>')}
  ${card(COL[2], '5 · Des règles qui explosent', '<p>B2 : 412 règles ingérables. La maintenance des règles coûte plus cher que le problème.</p>')}
  ${card(COL[6], '6 · Un irritant mesurable', '<p>Support : 1 050 tickets par mois. Temps perdu, abandons, tickets : on saura prouver le gain.</p>')}
</div>
${box('piege', 'Anti-signaux : on s’arrête et on reformule', '<ul><li><b>Une règle simple suffit</b> (B9 : sous 50 €, on valide).</li><li><b>Zéro erreur tolérée</b> et aucun humain possible dans la boucle.</li><li><b>Aucune donnée</b>, aucun moyen d’en produire.</li><li><b>Une explication exigée</b> pour chaque décision (certaines IA n’en donnent pas de simple).</li><li><b>Un volume trop faible</b> : le gain ne paiera jamais le coût.</li><li><b>« Parce que le concurrent l’a fait »</b> n’est pas un problème.</li></ul>')}

${sec('3.3', 'Chiffrer la valeur : le calculateur de B1', 'p3-3')}
<p>Un ordre de grandeur, pas une promesse. L’objectif est de savoir si l’idée pèse 30 000 € ou 3 millions d’euros, pas de prédire le chiffre exact.</p>
<pre class="code">temps gagné (h/an)  = justificatifs par an × minutes gagnées × part lue sans correction ÷ 60
valeur pour les clients = temps gagné × coût horaire chargé
coût d’exploitation  = lectures par an × coût d’une lecture</pre>
${table(
  ['Hypothèse (B1)', 'Valeur'],
  [
    ['Justificatifs par mois', '180 000, soit 2 160 000 par an'],
    ['Minutes gagnées par justificatif', '3 min'],
    ['Part lue sans correction', '85 %'],
    ['Coût horaire chargé d’un salarié', '35 €/h'],
    ['Coût d’une lecture par le modèle', '0,5 centime'],
  ],
  { tight: true, widths: ['55%', '45%'] },
)}
<div class="grid3">
  ${kpi(COL[1], `${fr(Math.round(heures(3, 85) / 100) * 100)} h`, 'rendues aux salariés clients, par an')}
  ${kpi(COL[3], `${fr(val(3, 85) / 1e6, 1)} M€`, 'de temps valorisé chez les clients, par an')}
  ${kpi(COL[2], `${fr(Math.round(run / 100) * 100)} €`, 'de coût de fonctionnement du modèle, par an')}
</div>
<h3>Sensibilité : que se passe-t-il si mes hypothèses sont fausses ?</h3>
${table(
  ['Minutes gagnées →', '1 min', '2 min', '3 min', '4 min'],
  [60, 70, 85, 95].map((a) => [`Part lue sans correction : ${a} %`, ...[1, 2, 3, 4].map((m) => `${fr(val(m, a) / 1e6, 2)} M€`)]),
  { tight: true },
)}
<p>Même avec les hypothèses les plus prudentes, la valeur reste à plusieurs centaines de milliers d’euros par an : la décision ne dépend pas de la précision du chiffre. <b>Cherchez toujours l’hypothèse qui ferait changer d’avis</b>, et mesurez-la en premier.</p>
<div class="grid2">
  ${card(COL[3], 'Valeur pour qui ?', '<p><b>Pour les clients</b> : du temps rendu aux salariés, des contrôles allégés pour les comptables.<br><b>Pour Spendo</b> : moins de résiliations, un argument commercial, peut-être une offre premium. Attention : le temps rendu aux clients n’est pas un revenu pour Spendo.</p>')}
  ${card(COL[2], 'Ce qu’il faut ajouter au coût', '<p>Le coût de construction : environ <b>3 mois d’équipe</b>. Et la maintenance du modèle (surveillance, ré-entraînement, évolutions du fournisseur). Un POC qui marche n’est pas un produit.</p>')}
</div>
</section>

<section style="--m:${M}">
${sec('3.4', 'Évaluer la faisabilité : quatre axes', 'p3-4')}
<p>Une idée à forte valeur peut être infaisable aujourd’hui. Ce n’est pas un « non » : c’est un « <b>pas encore</b> ».</p>
<div class="grid2">
  ${card(COL[1], 'Données', '<ul><li>Les cinq questions du module 2</li><li>Qui annotera, combien de temps ?</li></ul>')}
  ${card(COL[4], 'Technologie', '<ul><li>Le problème est-il déjà bien résolu ailleurs ?</li><li>Quelle performance minimale exigez-vous ?</li></ul>')}
  ${card(COL[5], 'Intégration', '<ul><li>Où dans le parcours ? Quelle latence ?</li><li>Quels systèmes toucher ?</li></ul>')}
  ${card(COL[2], 'Organisation et risques', '<ul><li>Compétences disponibles, gouvernance</li><li>Acceptabilité pour les utilisateurs</li></ul>')}
</div>
<h3>Maturité des technologies (état fin 2026)</h3>
${table(
  ['Tâche', 'Maturité', 'Remarque'],
  [
    ['Lire des documents (factures, tickets, formulaires)', `<span class="chip" style="--c:${COL[3]}">Mature</span>`, 'Évaluer sur vos propres documents, y compris les pires.'],
    ['Classer, catégoriser', `<span class="chip" style="--c:${COL[3]}">Mature</span>`, 'Demande des exemples étiquetés ; un petit modèle dédié suffit souvent.'],
    ['Prévoir des volumes', `<span class="chip" style="--c:${COL[3]}">Mature</span>`, 'Dépend de la stabilité de l’historique.'],
    ['Assistant sur documents (RAG)', `<span class="chip" style="--c:${COL[5]}">Mature avec garde-fous</span>`, 'Sources citées, « je ne sais pas », tests d’injection.'],
    ['Détecter la fraude', `<span class="chip" style="--c:${COL[5]}">Dépend des données</span>`, 'Peu d’exemples positifs, biais d’historique, enjeux humains.'],
    ['Agents autonomes sur plusieurs étapes', `<span class="chip" style="--c:${COL[2]}">Encore fragile</span>`, 'À cadrer par étapes, avec humain dans la boucle et droits limités.'],
  ],
  { tight: true, widths: ['36%', '22%', '42%'] },
)}
${box('piege', 'Le piège de la démo', '<p>Une démo qui marche sur dix exemples choisis ne prouve rien. <b>La faisabilité se juge sur des centaines de cas réels</b>, y compris les pires : photos floues, tickets étrangers, questions hors périmètre.</p>')}

${sec('3.5', 'Acheter, appeler ou construire ?', 'p3-5')}
<p>La question de faisabilité la plus structurante, et elle est autant une question de produit que de technique. Notes de 1 (faible) à 5 (fort), pour la lecture de tickets de B1.</p>
${table(
  ['Critère', 'Acheter un service spécialisé<br><span class="tiny" style="font-weight:500">API de lecture de tickets et factures</span>', 'Appeler un modèle généraliste<br><span class="tiny" style="font-weight:500">LLM par API, prompts et documents</span>', 'Construire sur mesure<br><span class="tiny" style="font-weight:500">Modèle entraîné par votre équipe data</span>'],
  [
    ['Rapidité de mise en œuvre', '5', '4', '1'],
    ['Différenciation', '1', '3', '5'],
    ['Maîtrise des données', '2', '2', '5'],
    ['Effort de maintenance (5 = lourd)', '1', '3', '5'],
  ],
  { tight: true, widths: ['28%', '24%', '24%', '24%'] },
)}
${box('retenir', 'Règle de pouce', '<p><b>Achetez la commodité</b>, construisez seulement ce qui vous <b>différencie</b>. Un modèle nourri par les données propres à Spendo peut devenir un vrai avantage ; lire un ticket n’en est pas un tant que des services le font déjà bien.</p>')}
<p class="small muted">Quatre questions pour trancher : Qui d’autre fait déjà cela bien ? Nos données donnent-elles un avantage ? Que se passe-t-il si le fournisseur disparaît ou double ses prix ? Quelle équipe maintiendra la solution dans deux ans ?</p>
</section>

<section style="--m:${M}">
${sec('3.6', 'Matrice, scoring et top 3 argumenté', 'p3-6')}
${fig(matrix, 'La matrice valeur × faisabilité des idées IA du backlog de Spendo. B5, B6 et B9 n’y figurent pas : elles ne demandent pas d’IA.')}
<p>La matrice aide à débattre. Le <b>scoring</b> rend le débat explicite : chaque note se justifie en une phrase.</p>
<h3>Une grille de scoring simple</h3>
<p>Cinq critères notés de 1 à 5, pondérés. Pondérations modifiables, à fixer <b>avant</b> de noter.</p>
${table(
  ['Idée', 'Valeur<br>×3', 'Données<br>×2', 'Techno<br>×1', 'Risque maîtrisé<br>×2', 'Effort faible<br>×1', 'Score<br>/45'],
  [
    ['B2 · Proposer la catégorie', 3, 5, 5, 5, 4],
    ['B1 · Lire le ticket photo', 5, 3, 5, 3, 3],
    ['B4 · Assistant politique voyage', 4, 4, 4, 3, 3],
    ['B8 · Résumé mensuel du DAF', 1, 4, 5, 4, 4],
    ['B7 · Prévoir le budget du trimestre', 2, 3, 4, 4, 3],
    ['B3 · Signaler les notes suspectes', 4, 2, 3, 1, 2],
  ].map(([n, v, d, t, r, e]) => [n, v, d, t, r, e, `<b>${v * 3 + d * 2 + t + r * 2 + e}</b>`]),
  { tight: true, widths: ['34%', '10%', '10%', '10%', '14%', '12%', '10%'] },
)}
<p class="small muted">Notes de démonstration, à discuter : elles dépendent de votre contexte. L’intérêt de la grille est de <b>rendre le désaccord visible</b>, pas de produire une vérité.</p>
<h3>Le top 3 proposé pour Spendo</h3>
${table(
  ['Rang', 'Idée', 'Argument', 'Réserve'],
  [
    ['1 · quick win', 'B2 · catégorie de dépense', 'Rapide, risque faible, se nourrit des corrections de B1', 'Mesurer par sous-groupe de clients'],
    ['2', 'B1 · lire le ticket', 'Valeur massive, technologie mature', 'Droits d’usage des données, masquage des données personnelles'],
    ['3', 'B4 · assistant politique voyage', 'Soulage le support, valeur visible', 'Sources citées et passage de main obligatoires'],
    ['Pari', 'B3 · notes suspectes', 'Forte valeur', 'Biais et RGPD : commencer par une <b>aide au contrôle</b> des comptables, jamais une sanction automatique'],
    ['Sans IA, tout de suite', 'B9 · valider sous 50 €<br>B5 · export Sage/Cegid<br>B6 · SSO', 'Une règle paramétrable par client · une intégration classique · un prérequis des grands comptes', '—'],
    ['Plus tard', 'B7 · budget, B8 · résumé, B10 · traduction', 'Peu d’utilisateurs concernés · un rapport standard suffit peut-être · un service existe', 'À revoir si la demande grandit'],
  ],
  { tight: true, widths: ['16%', '24%', '33%', '27%'] },
)}
${box('po', 'Une priorisation vivante', '<p>Ce classement se revoit à chaque revue de sprint : une mesure en production, un avis du DPO ou un nouveau client peuvent le faire bouger. <b>Consignez chaque décision et son motif</b> : dans six mois, personne ne se souviendra pourquoi B3 a été repoussé.</p>')}

${sec('3.7', 'Résister à la pression : trois situations de comité', 'p3-7')}
${table(
  ['Situation', 'Mauvaise réponse', 'Bonne réponse'],
  [
    ['<b>B9</b> : « Valider automatiquement les notes de moins de 50 € »', 'Entraîner un modèle sur les validations des managers, ou demander à un LLM de décider note par note', 'Une règle métier <b>paramétrable par client</b> : simple, explicable, chaque entreprise fixe son seuil. L’IA sert là où les règles échouent, pas là où elles suffisent.'],
    ['<b>Un grand client exige B8</b> (résumé IA) pour renouveler son contrat, alors que B8 est mal classé', 'Le passer en tête sans discuter, ou refuser parce que « le scoring a tranché »', 'Creuser le besoin réel (souvent un rapport standard bien fait), puis <b>re-scorer en ajoutant la valeur du contrat</b>. La pression commerciale est une information de valeur, pas un passe-droit.'],
    ['<b>« Faisons un POC pour voir »</b>', 'Lancer un POC sans critère de réussite', 'Un POC ne dit pas si le besoin est le bon. Écrivez avant : le critère de passage, la date, la décision qui en découle.'],
  ],
  { widths: ['28%', '30%', '42%'] },
)}
${box('astuce', 'Phrases utiles en comité', '<ul><li>« Quel problème, pour qui, et comment le mesure-t-on ? »</li><li>« Quelle est la solution sans IA, et que lui manque-t-il ? »</li><li>« Quelle erreur est acceptable, et que fait le produit quand le modèle doute ? »</li><li>« Qu’est-ce qui nous ferait arrêter ? »</li></ul>')}
${retenir([
  '<b>Partir du problème</b> : une demande de solution cache un problème. Retrouvez-le avec cinq questions.',
  '<b>Six signaux</b> : volume, non structuré, données, erreur rattrapable, règles qui explosent, irritant mesurable.',
  '<b>Chiffrer la valeur</b> pour les clients et pour le produit, coût de fonctionnement compris.',
  '<b>Faisabilité en quatre axes</b> : données, technologie, intégration, organisation. « Pas encore » n’est pas « non ».',
  '<b>Acheter la commodité</b>, construire seulement ce qui vous différencie.',
  '<b>Un score qui se justifie</b> : matrice, scoring, top 3 : chaque note se défend en une phrase.',
])}
</section>
`;
