import { COL, opener, sec, box, retenir, table, card, fig, kpi, flow } from '../lib.mjs';
const M = COL[5];

const BLOCS = [
  ['1', 'La story', COL[1], 'En tant que… je veux… afin de… et l’indicateur de succès', 'En tant que salarié, je veux que le montant, la date et le commerçant soient lus sur la photo de mon ticket, afin de ne plus les saisir. <b>Succès :</b> temps de saisie par note divisé par 2 (4 min → 2 min).'],
  ['2', 'Le comportement IA', COL[4], 'Ce que fait le modèle, et son niveau d’automatisation', 'Niveau 2 : l’IA pré-remplit les champs, le salarié valide avant l’envoi.'],
  ['3', 'Les données', COL[3], 'Entrées, sources, données personnelles, droit d’usage', 'Photos de tickets. Nom et fin de carte masqués avant tout envoi au fournisseur. Droit d’usage validé par le DPO.'],
  ['4', 'La performance', COL[3], 'Métrique, seuil, jeu de test, sous-groupes', 'Jeu de test v1 (750 tickets) : montant exact ≥ 95 %, date ≥ 97 %, montants faux non signalés < 1 %. Aucun sous-groupe (pays, type de ticket) sous 90 %.'],
  ['5', 'Le doute et le repli', COL[5], 'Seuils de confiance, saisie manuelle, panne', '≥ 90 % : pré-rempli. 60 à 90 % : surligné « à vérifier ». < 60 % : champ vide, photo affichée. Pas de réponse en 5 s : saisie manuelle.'],
  ['6', 'L’UX', COL[7], 'Transparence, correction, retour utilisateur', 'Mention « lu automatiquement » ; correction d’un champ sans ressaisir les autres ; bouton « mal lu ? » qui alimente le journal.'],
  ['7', 'Les garde-fous', COL[2], 'Biais, sécurité, RGPD, AI Act', 'Test d’injection sur tickets piégés ; incohérence lignes/total → revue humaine ; AI Act : risque minimal ; résultats par sous-groupe.'],
  ['8', 'La mesure en production', COL[0], 'Indicateurs, seuil d’alerte, ré-entraînement', '% de champs corrigés (alerte > 7 %), temps de saisie, coût par ticket ≤ 1 centime ; revue trimestrielle ou ré-entraînement à l’alerte.'],
];

export const p5 = () => `
${opener({
  n: 5,
  title: 'Cadrer la user story IA',
  tagline: 'Une user story IA se teste comme les autres, à condition d’écrire des critères adaptés à un système probabiliste.',
  sections: [
    ['5.1', 'Pourquoi la story classique ne suffit pas', 'jamais vrai à 100 %'],
    ['5.2', 'Le canevas en huit blocs', 'exemple complet : B1'],
    ['5.3', 'Six familles de critères', 'les classiques + cinq nouvelles'],
    ['5.4', 'Given / When / Then', 'comportement et statistique'],
    ['5.5', 'Choisir la métrique', 'partir du coût de l’erreur'],
    ['5.6', 'Du flou au testable', 'cinq réécritures'],
    ['5.7', 'DoR et DoD, version IA', 'prêt, fini'],
    ['5.8', 'Découper', 'commencer petit, monter par preuves'],
  ],
  savoir: [
    'Remplir les huit blocs d’une story IA sans oublier celui du doute',
    'Écrire des critères statistiques : une métrique, un seuil, un jeu de test nommé',
    'Choisir la métrique qui plafonne l’erreur qui coûte le plus',
    'Adapter votre Definition of Ready et votre Definition of Done',
    'Découper en tranches qui apprennent quelque chose',
  ],
  citation: 'Une story IA se teste comme les autres : il suffit d’écrire ce que « assez bien » veut dire.',
})}

<section style="--m:${M}">
${sec('5.1', 'Pourquoi la user story classique ne suffit pas', 'p5-1')}
<p>La story de B1, écrite comme d’habitude :</p>
<div class="quote" style="--m:${COL[2]}">En tant que salarié, quand je dépose une photo de ticket, je veux que le montant soit lu et rempli correctement, afin de ne plus le saisir.<small>« Rempli correctement » : quand ? sur quels tickets ? avec quelle tolérance ? et si le modèle hésite ?</small></div>
${table(
  ['', 'Feature classique', 'Feature IA'],
  [
    ['Le résultat', 'Critère binaire : ça marche ou pas', '<b>Jamais vrai à 100 %</b> : critère statistique, sur un jeu de test'],
    ['Dans le temps', 'Testé une fois, reste vrai', 'Se dégrade avec le temps (dérive des données)'],
    ['Les cas limites', 'Se listent', 'Se découvrent en production : il faut décrire le <b>comportement quand elle doute</b>'],
    ['Le test', 'Scénarios fixes, résultat déterministe', 'Scénarios de comportement + mesures sur un jeu de test figé'],
    ['La « fin »', 'Livré = terminé', 'Livré = mis sous surveillance'],
  ],
  { widths: ['16%', '38%', '46%'] },
)}

${sec('5.2', 'Le canevas d’une user story IA : huit blocs', 'p5-2')}
<p>Les deux premiers ressemblent à une story classique. <b>Les six suivants sont ce qui la rend livrable.</b> Exemple complet pour B1.</p>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6pt;margin:4pt 0 9pt">
  ${BLOCS.map(([n, t, c, q]) => `<div class="card" style="--c:${c};padding:6pt 8pt"><div style="display:flex;align-items:center;gap:5pt;margin-bottom:2pt"><span class="num" style="--c:${c}">${n}</span><div class="h4" style="font-size:8.7pt;line-height:1.15">${t}</div></div><p style="font-size:7.6pt;line-height:1.35;color:#414C63">${q}</p></div>`).join('')}
</div>
${table(
  ['#', 'Bloc', 'B1 · lecture automatique du ticket'],
  BLOCS.map(([n, t, , , ex]) => [n, t, ex]),
  { tight: true, widths: ['5%', '18%', '77%'] },
)}
</section>

<section style="--m:${M}">
${sec('5.3', 'Six familles de critères d’acceptation', 'p5-3')}
<p>Les critères classiques restent. On en ajoute cinq, propres à l’IA.</p>
${table(
  ['Famille', 'Ce qu’elle couvre', 'Exemple pour B1'],
  [
    ['Fonctionnels', 'Ce que voit et fait l’utilisateur (comme d’habitude)', 'Le montant lu s’affiche dans le champ de la note.'],
    ['Performance', 'Une métrique, un seuil, un jeu de test nommé', 'Montant exact ≥ 95 % sur le jeu de test v1.'],
    ['Doute et repli', 'Ce que fait le produit quand l’IA hésite ou tombe en panne', 'Sous 60 % de confiance : champ vide, photo affichée.'],
    ['UX et transparence', 'Dire que c’est l’IA, montrer le doute, corriger facilement', 'Chaque champ lu porte la mention « lu automatiquement ».'],
    ['Éthique et conformité', 'Biais par sous-groupe, données personnelles, transparence', 'Nom et carte masqués avant tout envoi au fournisseur.'],
    ['Exploitation', 'Latence, coût, journalisation, seuil d’alerte', '≤ 5 s pour 95 % des tickets, ≤ 1 centime par ticket.'],
  ],
  { widths: ['18%', '38%', '44%'] },
)}

${sec('5.4', 'Given / When / Then : deux types de critères', 'p5-4')}
<p>Des <b>scénarios de comportement</b>, testés comme d’habitude, et des <b>critères statistiques</b>, vérifiés à chaque version.</p>
<pre class="code"># Comportement : testable automatiquement, en simulant la confiance
Scénario : confiance élevée
  Étant donné que le modèle lit le montant avec une confiance ≥ 90 %
  Quand le salarié dépose la photo
  Alors le montant est pré-rempli et marqué « lu automatiquement »

Scénario : confiance intermédiaire
  Étant donné que le modèle lit le montant avec une confiance entre 60 % et 90 %
  Quand le salarié dépose la photo
  Alors le champ est surligné « à vérifier » et la zone du ticket encadrée

# Statistique : jeu de test v1, 750 tickets, vérifié à chaque version du modèle
Critère : le montant est exact pour au moins 95 % des tickets
Critère : aucun sous-groupe (pays, type de ticket) n’est sous 90 %
Critère : moins de 1 % de montants faux non signalés</pre>
<div class="grid2">
  ${card(COL[1], 'Comportement', '<p>Testable automatiquement, en simulant la confiance. Il passe ou il casse, comme d’habitude.</p>')}
  ${card(COL[3], 'Statistique', '<p>Vérifié sur le jeu de test figé, à chaque nouvelle version du modèle. <b>Jamais sur trois exemples choisis.</b></p>')}
</div>
${box('po', 'Le critère qui compte', '<p>Un montant faux <b>mais surligné</b> est rattrapé par l’utilisateur. Un montant faux <b>non signalé</b> part au remboursement : c’est lui qu’on plafonne.</p>')}

${sec('5.5', 'Choisir la métrique : partir du coût de l’erreur', 'p5-5')}
<p>« Exactitude » ne suffit presque jamais. Pour chaque idée, posez la question du coût de l’erreur, puis choisissez le critère.</p>
${table(
  ['Idée', 'Question à se poser', 'Critère proposé', 'Pourquoi'],
  [
    ['B1 · lire le ticket', 'Quelle erreur coûte le plus ?', 'Montants faux <b>non signalés</b> < 1 %', 'L’erreur surlignée est rattrapée ; l’erreur silencieuse coûte.'],
    ['B2 · proposer la catégorie', 'Que se passe-t-il si elle est fausse ?', 'Catégorie exacte ≥ 90 %, correction en 1 clic', 'Erreur bénigne et visible : l’exactitude globale suffit.'],
    ['B3 · notes suspectes', 'Rater une fraude ou soupçonner à tort ?', 'Rappel ≥ 80 %, au plus 50 alertes pour 1 000 notes', 'On plafonne la charge des comptables et les salariés soupçonnés.'],
    ['B4 · assistant voyage', 'Pire : ne pas savoir, ou inventer ?', '≥ 90 % de réponses justes et sourcées · 0 invention hors périmètre', 'Mieux vaut « je ne sais pas » qu’une règle inventée.'],
  ],
  { widths: ['18%', '25%', '28%', '29%'] },
)}

${sec('5.6', 'Des critères flous aux critères testables', 'p5-6')}
<p>Un bon critère dit <b>quoi mesurer, sur quoi, et à partir de quel seuil</b> on dit « fait ».</p>
${table(
  ['Critère flou', 'Critère testable'],
  [
    ['Le modèle doit être précis', 'Montant exact ≥ 95 % sur le jeu de test v1 (750 tickets)'],
    ['L’IA doit être rapide', 'Pré-remplissage affiché en ≤ 5 s pour 95 % des tickets'],
    ['Il ne faut pas de biais', 'Écart d’exactitude ≤ 3 points entre tickets français et étrangers'],
    ['L’utilisateur peut corriger', 'Correction d’un champ en un geste, sans ressaisir les autres'],
    ['Les données sont protégées', 'Nom et numéro de carte masqués avant tout envoi, vérifié par un test automatisé'],
  ],
  { tight: true, widths: ['38%', '62%'] },
)}
${box('astuce', 'Le test des deux lecteurs', '<p>Deux personnes qui lisent le critère concluent-elles <b>la même chose</b> ? Si non, il est flou.</p>')}
</section>

<section style="--m:${M}">
${sec('5.7', 'Definition of Ready, Definition of Done : version IA', 'p5-7')}
<p>À ajouter à vos définitions d’équipe. Repérez ce que votre équipe pratique déjà.</p>
<div class="grid2">
  <div class="card" style="--c:${COL[1]}"><div class="h4">Ready · avant d’entrer en sprint</div><ul style="list-style:none;padding-left:0"><li>☐ Problème et indicateur de succès définis</li><li>☐ Données identifiées, droit d’usage validé par le DPO</li><li>☐ Jeu de test constitué et figé</li><li>☐ Seuils fixés avec le métier</li><li>☐ Niveau d’automatisation et règle de doute choisis</li><li>☐ Comportement en cas de panne décrit</li></ul></div>
  <div class="card" style="--c:${COL[3]}"><div class="h4">Done · avant de dire « livré »</div><ul style="list-style:none;padding-left:0"><li>☐ Seuils statistiques atteints sur le jeu de test</li><li>☐ Scénarios de comportement au vert</li><li>☐ Transparence et correction en place dans l’UX</li><li>☐ Résultats vérifiés par sous-groupe</li><li>☐ Journal et tableau de bord actifs, seuil d’alerte réglé</li><li>☐ Fiche du modèle à jour : version, données, limites</li></ul></div>
</div>
<div class="grid3">
  ${card(COL[2], '0 à 6 cases cochées sur 12', '<p>Tout est à construire.</p>')}
  ${card(COL[5], '7 à 10', '<p>Bonne base : complétez la DoD.</p>')}
  ${card(COL[3], '11 à 12', '<p>Prête pour la production.</p>')}
</div>
${box('piege', 'Piège', '<p>Une story IA « Done » sans tableau de bord est une story dont <b>personne ne saura quand elle cesse de marcher</b>.</p>')}

${sec('5.8', 'Découper : commencer petit, monter par preuves', 'p5-8')}
<p>Un champ, un seuil élevé, peu de clients. Chaque tranche livre de la valeur <b>et apprend quelque chose</b>.</p>
${table(
  ['Tranche', 'Contenu', 'Ce qu’on apprend'],
  [
    ['0 · Spike (2 semaines)', 'Tester les trois candidats sur 200 tickets. Durée bornée, livrable : une recommandation chiffrée', 'Est-ce possible ? Lequel retenir ?'],
    ['1 · Premier champ (pilote, 3 clients)', 'Seulement le montant, au seuil de 90 % ; tout le reste reste manuel', 'La première valeur ; le taux réel de corrections'],
    ['2 · Zone d’incertitude', 'La zone 60–90 % devient utile (surlignage) ; les corrections alimentent le journal', 'La qualité de l’UX du doute'],
    ['3 · Élargissement', 'Les autres champs, un par un, chacun avec son seuil', 'Le seuil de chaque champ'],
    ['4 · Exploitation', 'Tableau de bord, alertes, ré-entraînement planifié', 'La condition pour généraliser à tous les clients'],
  ],
  { widths: ['25%', '45%', '30%'] },
)}
${box('retenir', 'Le spike est une story à part entière', '<p>Sa définition de « fait » n’est pas un logiciel livré, mais <b>une décision éclairée</b> : continuer, changer d’approche, ou arrêter.</p>')}

<h3>Exercice : cette story passerait en sprint… et échouerait</h3>
<div class="grid2">
  <div class="card" style="--c:${COL[2]}"><div class="h4">La story B4, écrite à la va-vite</div><p><i>En tant que salarié, je veux un chatbot IA pour avoir des réponses.</i></p><p style="margin-top:3pt"><b>Critères d’acceptation</b><br>– Le chatbot répond à toutes les questions<br>– Les réponses sont rapides<br>– Il utilise GPT</p></div>
  <div class="card" style="--c:${COL[3]}"><div class="h4">Cherchez au moins cinq problèmes</div><p class="small">Solution ou besoin ? Valeur mesurable ? Périmètre ? Critères testables ? Choix technique déguisé ? Qu’est-ce qui manque ? Trois minutes, avant de lire le corrigé ci-dessous.</p></div>
</div>
${table(
  ['Problème', 'Correction'],
  [
    ['Une solution, pas un besoin (« un chatbot IA »)', 'Quel problème ? 1 050 tickets « remboursable ? » par mois.'],
    ['Une valeur non mesurable (« avoir des réponses »)', 'Afin de quoi ? Diviser ces tickets par deux en trois mois.'],
    ['Un périmètre infini (« toutes les questions »)', 'Limiter à la politique de voyage du client, avec hors périmètre listé.'],
    ['Un critère non testable (« rapides »)', '≥ 90 % de réponses justes et sourcées sur 100 questions de test ; réponse en moins de 5 s pour 95 % des cas.'],
    ['Un choix technique déguisé (« il utilise GPT »)', 'Le modèle se choisit sur preuves, pas dans la story.'],
    ['Ce qui manque', 'Sources citées, mention « assistant IA », cloisonnement entre clients, passage à un humain, indicateurs en production.'],
  ],
  { tight: true, widths: ['44%', '56%'] },
)}
${retenir([
  '<b>Une story probabiliste</b> : jamais vraie à 100 %. On décrit un seuil et le comportement quand l’IA doute.',
  '<b>Huit blocs</b> : story, comportement, données, performance, doute, UX, garde-fous, mesure.',
  '<b>Deux types de critères</b> : scénarios de comportement et critères statistiques sur un jeu de test figé.',
  '<b>Le coût de l’erreur dicte la métrique</b> : l’erreur silencieuse est souvent celle à plafonner.',
  '<b>DoR et DoD adaptées</b> : jeu de test et seuils avant le sprint ; tableau de bord avant « livré ».',
  '<b>Découper par preuves</b> : un spike, puis un champ, un seuil élevé, peu de clients.',
])}
</section>
`;
