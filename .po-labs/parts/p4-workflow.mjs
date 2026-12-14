import { COL, opener, sec, box, retenir, table, card, fig, kpi, flow, fr } from '../lib.mjs';
const M = COL[4];

const SERIES = [6.5, 5.8, 5.2, 4.9, 4.7, 4.6, 4.5, 9.8, 10.4, 6.1, 4.8, 4.4];
const gx = (i) => 62 + i * 46;
const gy = (v) => 200 - v * 15;
const drift = `
<svg viewBox="0 0 640 245" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans, Arial" font-size="10">
  ${[0, 3, 6, 9, 12].map((v) => `<line x1="52" x2="620" y1="${gy(v)}" y2="${gy(v)}" stroke="#E1E5EE"/><text x="46" y="${gy(v) + 3}" text-anchor="end" fill="#76819A">${v} %</text>`).join('')}
  <line x1="52" x2="620" y1="${gy(7)}" y2="${gy(7)}" stroke="${COL[2]}" stroke-width="1.6" stroke-dasharray="5 4"/><text x="618" y="${gy(7) - 5}" text-anchor="end" fill="${COL[2]}" font-weight="800">seuil d’alerte 7 %</text>
  <path d="${SERIES.map((v, i) => `${i ? 'L' : 'M'}${gx(i)} ${gy(v)}`).join(' ')}" fill="none" stroke="${M}" stroke-width="3" stroke-linejoin="round"/>
  ${SERIES.map((v, i) => `<circle cx="${gx(i)}" cy="${gy(v)}" r="${v > 7 ? 5 : 3.2}" fill="${v > 7 ? COL[2] : M}"/>`).join('')}
  ${SERIES.map((_, i) => `<text x="${gx(i)}" y="218" text-anchor="middle" fill="#76819A">S${i + 1}</text>`).join('')}
  <text x="${gx(7) - 6}" y="${gy(9.8) - 30}" text-anchor="end" fill="${COL[2]}" font-weight="800">Nouveau format de ticket</text><text x="${gx(7) - 6}" y="${gy(9.8) - 18}" text-anchor="end" fill="#414C63">(semaine 8)</text>
  <text x="${gx(9) - 12}" y="${gy(2.2)}" text-anchor="end" fill="#14946B" font-weight="800">Ré-entraînement</text><text x="${gx(9) - 12}" y="${gy(2.2) + 12}" text-anchor="end" fill="#414C63">(semaine 10)</text><line x1="${gx(9) - 8}" y1="${gy(2.2) - 4}" x2="${gx(9)}" y2="${gy(6.1) + 8}" stroke="#14946B" stroke-width="1.2"/>
  <text x="330" y="238" text-anchor="middle" fill="#414C63" font-weight="700">% de champs corrigés par les utilisateurs · 12 semaines après le lancement de B1</text>
</svg>`;

const split = `
<svg viewBox="0 0 640 74" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans, Arial">
  <rect x="0" y="12" width="448" height="34" rx="6" fill="${COL[1]}"/><text x="224" y="34" text-anchor="middle" fill="#fff" font-weight="800" font-size="12">Entraînement · 70 % · 3 500 tickets</text>
  <rect x="452" y="12" width="94" height="34" rx="6" fill="${COL[5]}"/><text x="499" y="34" text-anchor="middle" fill="#fff" font-weight="800" font-size="11">Réglage · 15 %</text>
  <rect x="550" y="12" width="90" height="34" rx="6" fill="${COL[3]}"/><text x="595" y="34" text-anchor="middle" fill="#fff" font-weight="800" font-size="11">Test · 15 %</text>
  <text x="224" y="64" text-anchor="middle" font-size="10" fill="#414C63">le modèle apprend dessus</text><text x="499" y="64" text-anchor="middle" font-size="10" fill="#414C63">750 · on règle</text><text x="595" y="64" text-anchor="middle" font-size="10" fill="#414C63">750 · sujet scellé</text>
</svg>`;

export const p4 = () => `
${opener({
  n: 4,
  title: 'Le workflow d’une feature IA',
  tagline: 'Données, modèle, intégration, UX, production : suivre B1 jusqu’au bout, et voir précisément où le Product Owner décide.',
  sections: [
    ['4.1', 'Les quatre étapes, et la boucle', 'une feature IA n’est jamais « finie »'],
    ['4.2', 'Données', 'définir ce qu’est une bonne réponse'],
    ['4.3', 'Modèle', 'choisir sur preuves, pas sur démo'],
    ['4.4', 'Du POC à la production', 'quatre jalons go / no-go'],
    ['4.5', 'Intégration', 'décider quoi faire du doute'],
    ['4.6', 'Où placer l’humain ?', 'quatre niveaux d’automatisation'],
    ['4.7', 'UX', 'concevoir pour l’erreur'],
    ['4.8', 'Production', 'surveiller, dériver, ré-entraîner'],
  ],
  savoir: [
    'Décrire les quatre étapes d’une feature IA et leur donner un critère de sortie',
    'Définir ce qu’est une « bonne réponse » et protéger le jeu de test',
    'Comparer des candidats avec des seuils fixés avant les essais',
    'Écrire la règle de décision, le repli et le niveau d’automatisation',
    'Choisir des indicateurs de production et un seuil d’alerte',
  ],
  citation: 'Le PO ne construit pas le modèle : il décide des critères qui le jugent.',
})}

<section style="--m:${M}">
${sec('4.1', 'Le workflow d’une feature IA, en quatre étapes', 'p4-1')}
<p>Le fil rouge de cette partie : B1, la lecture automatique des tickets.</p>
${flow(M, [
  ['1 · Données', ['Collecter un échantillon', 'Définir la bonne réponse', 'Annoter, découper']],
  ['2 · Modèle', ['Choisir l’approche', 'Entraîner ou configurer', 'Évaluer sur le jeu de test']],
  ['3 · Intégration', ['Brancher dans le produit', 'Garde-fous et repli', 'Journaliser']],
  ['4 · UX', ['Afficher la confiance', 'Faciliter la correction', 'Recueillir le retour']],
])}
<div class="box retenir" style="--m:${COL[3]}"><span class="t">Et la boucle</span><p>Puis : <b>mesurer en production, récupérer les corrections des utilisateurs, ré-entraîner.</b> Une feature IA n’est jamais « terminée » : elle s’exploite, comme un service.</p></div>
${table(
  ['Étape', 'La question du PO', 'Livrable décidé par le PO'],
  [
    ['1 · Données', 'Quelle est la bonne réponse, et qui en décide ?', 'Guide d’annotation, échantillon représentatif, jeu de test scellé'],
    ['2 · Modèle', 'Sur quelles preuves choisit-on ?', 'Seuils chiffrés fixés avant les essais, candidat retenu'],
    ['3 · Intégration', 'Que fait le produit quand le modèle doute ou tombe en panne ?', 'Règle de décision, repli, journal'],
    ['4 · UX', 'L’utilisateur sait-il ce qui a été deviné, et peut-il corriger vite ?', 'Écrans de vérification et de correction, collecte du retour'],
    ['5 · Production', 'Comment saura-t-on que ça cesse de marcher ?', 'Indicateurs, seuil d’alerte, plan de ré-entraînement'],
  ],
  { tight: true, widths: ['16%', '42%', '42%'] },
)}

${sec('4.2', 'Étape 1 · Données : définir ce qu’est une bonne réponse', 'p4-2')}
<p>Avant tout modèle, il faut des exemples dont on connaît la réponse. <b>Et c’est au PO de dire laquelle.</b></p>
<div class="grid4">
  ${kpi(COL[1], '2,1 M', 'photos de tickets archivées sur 3 ans')}
  ${kpi(COL[4], '5 000', 'échantillon représentatif tiré')}
  ${kpi(COL[5], '15 %', 'de tickets difficiles volontairement inclus')}
  ${kpi(COL[3], '750', 'tickets de test, séparés une fois pour toutes')}
</div>
${fig(split, 'Le découpage des 5 000 tickets annotés.')}
${box('piege', 'Le jeu de test (« golden set »)', '<p>Les 750 tickets de test ne servent qu’à <b>juger</b>. Personne n’y touche pendant le développement : c’est l’examen final, sujet scellé. Si l’équipe s’entraîne dessus, les résultats sont truqués sans le vouloir. Chaque nouvelle version du modèle est jugée sur ce même jeu.</p>')}
<h3>Le guide d’annotation : un document de produit</h3>
<p>Quand deux annotateurs ne sont pas d’accord, <b>ce n’est pas le modèle qui est flou : c’est la définition de la bonne réponse</b>. Le PO rédige et arbitre ce guide.</p>
<pre class="code">montant      = total TTC payé, après remise ; en cas de pourboire manuscrit, inclure le pourboire
date         = date de la transaction (pas la date d’impression)
tva          = somme des TVA ; vide si absente
commerçant   = enseigne, pas raison sociale
illisible    = cocher, ne jamais deviner</pre>
${box('astuce', 'Astuce', '<p>Faites annoter <b>cinquante tickets par deux personnes</b> avant de lancer les 5 000. Les désaccords révèlent tout de suite les trous du guide. Mesurez le taux d’accord : s’il est bas, le problème est la consigne, pas le modèle.</p>')}
</section>

<section style="--m:${M}">
${sec('4.3', 'Étape 2 · Modèle : choisir sur preuves, pas sur démo', 'p4-3')}
<p>Trois candidats évalués sur les 750 tickets du jeu de test. <b>Les seuils ont été fixés avant les essais</b>, pour ne pas les ajuster au résultat qui nous arrange.</p>
${table(
  ['Critère', 'Seuil fixé avant', 'Service OCR acheté', 'LLM vision par API', 'Modèle sur mesure'],
  [
    ['Montant exact', '≥ 95 %', '<span style="color:#D9482B"><b>93 %</b> ✗</span>', '<b>96 %</b> ✓', '<b>97 %</b> ✓'],
    ['Date exacte', '≥ 97 %', '98 % ✓', '98 % ✓', '99 % ✓'],
    ['Temps de réponse', '≤ 5 s', '0,8 s ✓', '3,5 s ✓', '0,3 s ✓'],
    ['Coût par ticket', '≤ 1 centime', '0,2 c ✓', '0,8 c ✓', '0,05 c ✓'],
    ['Disponible en', '≤ 2 mois', 'immédiat ✓', '3 semaines ✓', '<span style="color:#D9482B"><b>5 mois</b> ✗</span>'],
    ['Données traitées en UE', 'obligatoire', 'oui ✓', 'oui, au contrat ✓', 'oui ✓'],
  ],
  { tight: true, widths: ['20%', '15%', '21%', '22%', '22%'] },
)}
${box('po', 'Décision du PO pour le MVP', '<p><b>Le LLM vision</b>, avec masquage des données personnelles avant envoi. Le service acheté échoue sur le critère clé : le montant. Le sur-mesure arrive trop tard, mais sera <b>réévalué dans six mois</b> si le volume et le coût le justifient.</p>')}
<p class="small muted">Un classement n’est pas une décision. Écrivez l’alternative écartée et la condition qui la ferait revenir : cela évite de rouvrir le débat à chaque comité.</p>

${sec('4.4', 'Du POC à la production : quatre jalons, quatre décisions', 'p4-4')}
<p>À chaque jalon, un <b>critère de passage écrit à l’avance</b>. Arrêter est une issue normale, pas un échec.</p>
${table(
  ['Jalon', 'Durée', 'Ce qu’on fait', 'Critère de passage'],
  [
    ['1 · Exploration', '2 semaines', '200 tickets, trois approches essayées à la main. Est-ce seulement possible ?', 'Au moins une approche dépasse 85 % sur le montant'],
    ['2 · POC', '5 semaines', 'Le jeu de test de 750 tickets, les critères chiffrés, le comparatif des candidats', 'Tous les seuils atteints par un candidat'],
    ['3 · Pilote', '2 mois', 'Trois clients volontaires, pré-remplissage avec validation humaine systématique', 'Temps de saisie divisé par deux, moins de 2 % de réclamations'],
    ['4 · Généralisation', 'en continu', 'Tous les clients, tableau de bord, ré-entraînement planifié', 'Revue trimestrielle de la qualité et du coût'],
  ],
  { widths: ['17%', '12%', '40%', '31%'] },
)}
${box('piege', 'Un POC qui marche n’est pas un produit', '<p>Après le POC restent l’intégration, l’UX de l’erreur, la conformité, le support et l’exploitation. <b>Budgétez-les dès le départ</b> : c’est généralement la majeure partie de l’effort.</p>')}
</section>

<section style="--m:${M}">
${sec('4.5', 'Étape 3 · Intégration : décider quoi faire du doute', 'p4-5')}
<p>Le modèle renvoie une réponse et un <b>niveau de confiance</b>. Le produit décide de la suite, selon une règle fixée par le PO, champ par champ.</p>
${table(
  ['Confiance du modèle', 'Ce que fait Spendo', 'Ce que voit l’utilisateur'],
  [
    ['≥ 90 %', 'Pré-remplit le champ', 'La valeur, modifiable, marquée « lu automatiquement »'],
    ['60 à 90 %', 'Pré-remplit et signale', '« À vérifier » : le champ est surligné et la zone du ticket encadrée'],
    ['< 60 % ou incohérent', 'Laisse le champ vide', 'Saisie manuelle, avec la photo affichée à côté'],
    ['Pas de réponse en 5 s, ou service indisponible', 'Bascule en saisie manuelle', 'Le formulaire habituel. <b>L’IA ne bloque jamais une note de frais.</b>'],
  ],
  { tight: true, widths: ['24%', '28%', '48%'] },
)}
<p><b>Le journal</b> : chaque prédiction, sa confiance et la correction de l’utilisateur sont enregistrées. C’est la matière du ré-entraînement et de la surveillance.</p>
${box('piege', 'Piège', '<p>Déléguer les seuils de confiance à l’équipe data « parce que c’est technique ». Un seuil de confiance est une <b>décision de produit</b> : il arbitre entre gain de temps et risque d’erreur silencieuse.</p>')}

${sec('4.6', 'Où placer l’humain ? Quatre niveaux d’automatisation', 'p4-6')}
<p>Ce choix se décide feature par feature, et figure dans la user story.</p>
${table(
  ['Niveau', 'Principe', 'Quand le choisir', 'Exemple Spendo'],
  [
    ['1 · Suggestion', 'L’IA propose, l’humain choisit', 'Erreur coûteuse, ou qui touche une personne', 'B3 : aide au contrôle ; B4 : l’assistant répond, ne valide rien'],
    ['2 · Pré-remplissage', 'L’IA remplit, l’humain valide', 'Gain de temps, erreur visible', '<b>B1</b> : lecture du ticket'],
    ['3 · Automatique contrôlé', 'L’IA décide, l’humain contrôle un échantillon et peut annuler', 'Gros volume, erreur rattrapable', 'B2 une fois la mesure établie'],
    ['4 · Automatique complet', 'Personne ne regarde', 'Erreur sans conséquence', 'Rare ; tri interne sans impact'],
  ],
  { widths: ['17%', '27%', '27%', '29%'] },
)}
${box('retenir', 'Règle de pouce', '<p>Plus l’erreur coûte cher ou touche une personne, <b>plus l’humain reste près de la décision</b>. On monte d’un niveau quand la mesure le justifie, jamais par enthousiasme.</p>')}

${sec('4.7', 'Étape 4 · UX : concevoir pour le moment où l’IA se trompe', 'p4-7')}
<p>Exemple : le ticket de la brasserie, total corrigé à la main. Comparez deux écrans.</p>
<div class="grid2">
  ${card(COL[2], 'Mauvaise UX', '<p>Tous les champs sont pré-remplis de la même façon. <b>Rien n’indique que 170 € a été deviné</b> : l’erreur partira au remboursement.</p>')}
  ${card(COL[3], 'Bonne UX', '<p>« Lu automatiquement : vérifiez le champ surligné avant d’envoyer. » Le champ incertain est surligné et la zone du ticket encadrée. « Mal lu ? Signalez-le : votre correction améliore Spendo. »</p>')}
</div>
<h3>Cinq principes d’UX de l’IA</h3>
<div class="grid3">
  ${card(M, '1 · Dire que c’est l’IA', '<p>L’utilisateur sait ce qui a été deviné.</p>')}
  ${card(M, '2 · Montrer le doute', '<p>La confiance se traduit en surlignage, pas en pourcentage brut.</p>')}
  ${card(M, '3 · Corriger plus vite que saisir', '<p>Sinon, l’IA fait perdre du temps.</p>')}
  ${card(M, '4 · Montrer d’où vient la réponse', '<p>La zone lue, la source citée.</p>')}
  ${card(M, '5 · Recueillir le retour', '<p>Chaque correction est un exemple d’entraînement.</p>')}
  ${card(COL[5], 'À ne pas oublier', '<p>Un état « l’IA est indisponible » conçu, et une façon de contacter un humain.</p>')}
</div>
</section>

<section style="--m:${M}">
${sec('4.8', 'En production : surveiller, détecter la dérive, ré-entraîner', 'p4-8')}
<p>Le meilleur indicateur de qualité de B1 est gratuit : <b>la part des champs corrigés par les utilisateurs</b>.</p>
${fig(drift, 'Un nouveau format de ticket fait doubler les corrections en semaine 8. Le seuil d’alerte déclenche l’analyse, puis un ré-entraînement.')}
<p>Le monde change, le modèle non. On le voit vite… si on le mesure.</p>
${table(
  ['Famille d’indicateurs', 'Exemples pour B1', 'Alerte'],
  [
    ['Qualité', 'Part de champs corrigés, taux de « à vérifier », réclamations', '> 7 % de champs corrigés sur une semaine'],
    ['Adoption', 'Notes créées en photographiant, part des utilisateurs actifs', 'Chute de plus de 10 points'],
    ['Valeur', 'Temps moyen de saisie, tickets support liés', 'Retour au niveau d’avant'],
    ['Coût et performance', 'Nombre d’appels au modèle, coût par ticket, temps de réponse', '> 1 centime ou > 5 s pour 5 % des tickets'],
    ['Risque', 'Alertes de masquage de données, injections détectées, plaintes', 'Toute occurrence'],
  ],
  { tight: true, widths: ['22%', '48%', '30%'] },
)}
<div class="grid2">
  ${card(COL[2], 'Quand la qualité chute', '<ol><li>Vérifier qu’il ne s’agit pas d’un bug d’affichage</li><li>Analyser un échantillon des corrections : quelle nouvelle forme de données ?</li><li>Ajouter ces exemples au jeu d’entraînement (jamais au jeu de test)</li><li>Ré-entraîner, comparer sur le jeu de test figé, déployer</li></ol>')}
  ${card(COL[4], 'Quand le fournisseur change', '<p>Un fournisseur de LLM peut modifier ou retirer une version de modèle. Prévoyez un <b>jeu de non-régression</b> rejoué à chaque changement, et une clause de préavis dans le contrat.</p>')}
</div>

${sec('4.9', 'Qui fait quoi ? Le PO décide des critères', 'p4-9')}
${table(
  ['Décision ou tâche', 'PO', 'Data', 'Dev', 'UX', 'DPO / RSSI', 'Métier'],
  [
    ['Définir la bonne réponse, guide d’annotation', '<b>D</b>', 'C', '', '', '', 'C'],
    ['Fixer les seuils d’acceptation', '<b>D</b>', 'C', '', '', 'C', 'C'],
    ['Choisir et évaluer le modèle', 'A', '<b>R</b>', 'C', '', 'C', ''],
    ['Règle de décision, repli, journal', '<b>D</b>', 'C', '<b>R</b>', 'C', '', ''],
    ['UX de vérification et de correction', 'A', '', 'C', '<b>R</b>', '', 'C'],
    ['Conformité (données, fournisseur, AI Act)', 'A', 'C', 'C', '', '<b>R</b>', ''],
    ['Surveillance et ré-entraînement', 'A', '<b>R</b>', 'C', '', '', ''],
  ],
  { tight: true, widths: ['38%', '9%', '9%', '9%', '9%', '14%', '12%'] },
)}
<p class="small muted"><b>D</b> = décide · <b>R</b> = réalise · <b>A</b> = approuve · <b>C</b> = consulté. Le PO ne construit pas le modèle : il décide des critères qui le jugent.</p>

<h3>Exercice : remettez le workflow de B1 dans l’ordre</h3>
<p>Huit tâches, mélangées. Numérotez-les de 1 à 8 : <i>surveiller et ré-entraîner · lancer un pilote avec trois clients · rédiger le guide d’annotation · comparer les modèles sur le jeu de test · fixer les critères d’acceptation avec le métier · concevoir l’UX de vérification et de correction · annoter un échantillon représentatif · brancher le modèle avec garde-fous et repli.</i></p>
<p class="small muted"><b>Corrigé.</b> 1 fixer les critères d’acceptation avec le métier · 2 rédiger le guide d’annotation · 3 annoter un échantillon représentatif · 4 comparer les modèles sur le jeu de test · 5 brancher le modèle avec garde-fous et repli · 6 concevoir l’UX de vérification et de correction · 7 lancer un pilote avec trois clients · 8 surveiller et ré-entraîner. (5 et 6 peuvent se mener en parallèle.)</p>
${retenir([
  '<b>La bonne réponse se définit</b> : guide d’annotation, échantillon représentatif, jeu de test scellé.',
  '<b>Choisir sur preuves</b> : des seuils fixés avant les essais, mesurés sur le jeu de test.',
  '<b>Des jalons go / no-go</b> : exploration, POC, pilote, généralisation. Arrêter est une issue normale.',
  '<b>Décider quoi faire du doute</b> : seuils de confiance, repli, journal, écrits par le PO.',
  '<b>UX de l’erreur</b> : signaler, montrer le doute, corriger plus vite que saisir.',
  '<b>Jamais terminée</b> : mesurer, détecter la dérive, ré-entraîner.',
])}
</section>
`;
