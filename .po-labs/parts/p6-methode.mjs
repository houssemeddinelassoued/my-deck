import { COL, opener, sec, box, retenir, table, card, fig, kpi, flow } from '../lib.mjs';
const M = COL[6];

export const p6 = () => `
${opener({
  n: 6,
  title: 'Du besoin brut à la user story IA',
  tagline: 'Une méthode reproductible en cinq étapes, un exemple guidé, une grille de relecture sur 20 points et un corrigé complet.',
  sections: [
    ['6.1', 'La méthode en cinq étapes', 'du verbatim à la story'],
    ['6.2', 'Exemple guidé', 'le manager du vendredi soir'],
    ['6.3', 'Trois besoins bruts à reformuler', 'et leur piste'],
    ['6.4', 'Atelier et TP', 'consignes et critères de réussite'],
    ['6.5', 'La grille sur 20 points', 'se relire soi-même'],
    ['6.6', 'Un corrigé complet', 'SPEN-412 en huit blocs'],
  ],
  savoir: [
    'Passer d’une phrase d’utilisateur à une story IA complète, ou à un « pas d’IA » argumenté',
    'Relire votre propre story avec une grille objective',
    'Reconnaître ce qu’est une story IA prête pour le refinement',
  ],
  citation: 'Si une étape de la méthode conclut « pas d’IA », c’est une bonne nouvelle.',
})}

<section style="--m:${M}">
${sec('6.1', 'La méthode : cinq étapes du besoin brut à la story', 'p6-1')}
<p>Chaque étape <b>produit quelque chose</b>. Si une étape conclut « pas d’IA », c’est une bonne nouvelle : vous venez d’économiser un projet.</p>
${table(
  ['Étape', 'La question', 'Ce qu’on produit'],
  [
    ['1 · Écouter le besoin brut', 'Qu’est-ce qui vous fait perdre du temps ?', 'Un verbatim, avec les mots de l’utilisateur'],
    ['2 · Reformuler le problème', 'Qui, quoi, combien, pourquoi ?', 'Un problème mesuré (volume, temps, coût, cause)'],
    ['3 · Tester l’hypothèse IA', 'Une règle suffit-elle ? Quels signaux et anti-signaux ?', 'Une hypothèse IA argumentée, ou un « pas d’IA »'],
    ['4 · Décider de l’humain et du doute', 'Que fait-on quand elle doute ? Qui décide ?', 'Un niveau d’automatisation et une règle de doute'],
    ['5 · Écrire la story', 'Qu’est-ce qu’« assez bien » ?', 'Les huit blocs du canevas et un indicateur de succès'],
  ],
  { widths: ['25%', '37%', '38%'] },
)}

${sec('6.2', 'Exemple guidé : le manager du vendredi soir', 'p6-2')}
<div class="quote">« Je passe mes vendredis soir à valider des notes de frais. À la fin, je ne regarde plus rien. »<small>Un manager de Spendo, interrogé avec onze autres</small></div>
${table(
  ['Étape', 'Résultat'],
  [
    ['1 · Besoin brut', 'Verbatim ci-dessus. Douze managers interrogés : le même geste, chaque semaine.'],
    ['2 · Problème', '<b>35 min par semaine</b> de validation par manager. <b>0,8 % de notes non conformes</b> sont validées quand même. Cause : toutes les notes se ressemblent à l’écran, on valide en bloc.'],
    ['3 · Hypothèse IA', 'Des <b>règles de politique</b> (plafonds) traitent les cas évidents. Un <b>modèle de détection</b> repère les notes inhabituelles pour ce salarié : les règles seules ne voient pas l’inhabituel. Signaux : gros volume, erreur rattrapable, irritant mesurable.'],
    ['4 · Humain et doute', 'Niveau 1, <b>suggestion</b> : le manager décide toujours. Les notes « à examiner » sont en tête, avec leur raison. Si le modèle est indisponible : affichage habituel.'],
    ['5 · Story', '<b>En tant que</b> manager, <b>je veux</b> que les notes à examiner soient signalées avec leur raison et les autres regroupées, <b>afin de</b> consacrer mon temps de validation aux seules notes à risque. <b>Succès :</b> temps de validation −50 % et notes non conformes validées −50 %, en trois mois.'],
  ],
  { widths: ['20%', '80%'] },
)}
${box('astuce', 'Remarquez', '<p>Le besoin ne parlait pas d’IA. La solution combine <b>règles et modèle</b>, avec un humain qui décide. C’est le cas le plus fréquent : l’IA n’est qu’une brique d’une solution produit.</p>')}

${sec('6.3', 'Trois besoins bruts à reformuler', 'p6-3')}
<p>Choisissez-en un, ou prenez un besoin réel de votre propre produit. <b>Aucune donnée réelle de client ou de salarié dans vos notes.</b></p>
${table(
  ['Besoin brut', 'Piste à explorer'],
  [
    ['<b>Une comptable</b> : « Je passe des heures à relancer les salariés pour des justificatifs manquants ou illisibles. »', 'Détecter à la saisie le justificatif illisible ou incomplet. <b>Une règle suffit pour « manquant »</b>, pas pour « illisible » (modèle de qualité d’image).'],
    ['<b>Le DAF</b> : « Je ne sais jamais combien on va dépenser en déplacements avant la fin du trimestre. »', 'Prévision par service. Peu d’utilisateurs : la valeur se joue sur la décision budgétaire, pas sur le volume. Un tableau de bord sans IA suffit-il déjà ?'],
    ['<b>Un salarié à l’étranger</b> : « À l’étranger, je ne sais ni ce que je peux dépenser, ni dans quelle devise déclarer. »', 'Plafonds du pays affichés (<b>règle</b>) + assistant sur la politique du client (<b>RAG</b>). <b>La conversion de devise n’a pas besoin d’IA.</b>'],
  ],
  { widths: ['48%', '52%'] },
)}

${sec('6.4', 'Atelier et TP : consignes', 'p6-4')}
<div class="grid2">
  <div class="card" style="--c:${COL[6]}"><div class="h4">Atelier · reformuler (individuel, 12 min)</div><ol><li><b>Étapes 1 et 2</b> : écrivez le problème, avec des hypothèses chiffrées.</li><li><b>Étapes 3 et 4</b> : signaux, anti-signaux, niveau d’automatisation.</li><li><b>Étape 5</b> : la story en une phrase et l’indicateur de succès.</li><li>Préparez une phrase pour défendre votre choix devant un directeur qui veut « de l’IA partout ».</li></ol><p style="margin-top:4pt"><b>Réussi si :</b> le problème est chiffré, même grossièrement ; une alternative sans IA a été envisagée ; le niveau d’automatisation est choisi.</p></div>
  <div class="card" style="--c:${COL[5]}"><div class="h4">TP · rédiger la story complète (individuel)</div><ol><li>Reprenez votre story de l’atelier, ou B4.</li><li>Rédigez-la en <b>huit blocs</b> avec le canevas (partie 7).</li><li>Relisez-la avec la grille sur 20 points.</li></ol><p style="margin-top:4pt"><b>Réussi si :</b> au moins 6 critères dont 2 statistiques ; au moins 1 scénario de doute ou de panne ; chaque critère statistique nomme son jeu de test ; aucun choix technique dans les critères.</p><p class="small muted" style="margin-top:3pt">Coincé ? Reprenez les six familles de critères (5.3), une par une.</p></div>
</div>

${sec('6.5', 'Relecture : la grille sur 20 points', 'p6-5')}
<p>Comptez ce qui est <b>présent et testable</b>, pas ce qui est « à peu près là ».</p>
${table(
  ['Critère', 'Points', 'Votre note'],
  [
    ['Problème et indicateur de succès mesurables', '3', ''],
    ['Comportement IA et niveau d’automatisation explicites', '2', ''],
    ['Données et droit d’usage identifiés', '2', ''],
    ['Au moins 2 critères statistiques : métrique, seuil, jeu de test', '3', ''],
    ['Le doute et la panne sont décrits', '3', ''],
    ['L’UX dit que c’est l’IA et permet de corriger', '2', ''],
    ['Garde-fous : biais, données personnelles, sécurité', '3', ''],
    ['La mesure en production est prévue', '2', ''],
    ['<b>Total</b>', '<b>20</b>', ''],
  ],
  { tight: true, widths: ['70%', '12%', '18%'] },
)}
<div class="grid3">
  ${card(COL[2], '0 à 11', '<p><b>À retravailler</b> avant le refinement.</p>')}
  ${card(COL[5], '12 à 16', '<p><b>Solide</b> : complétez les blocs manquants.</p>')}
  ${card(COL[3], '17 à 20', '<p><b>Prête</b> pour le refinement avec l’équipe.</p>')}
</div>
</section>

<section style="--m:${M}">
${sec('6.6', 'Un corrigé complet : SPEN-412 réécrite en huit blocs', 'p6-6')}
<p>La story B4, l’assistant de politique voyage, avant : « <i>En tant que salarié, je veux un chatbot IA pour avoir des réponses.</i> » Voici une version prête pour le refinement.</p>
${table(
  ['#', 'Bloc', 'Contenu'],
  [
    ['1', 'La story', '<b>En tant que</b> salarié, <b>je veux</b> savoir si une dépense est remboursable selon la politique de mon entreprise, <b>afin de</b> ne plus attendre le support. <b>Succès :</b> tickets « remboursable ? » divisés par deux en trois mois.'],
    ['2', 'Le comportement IA', 'Niveau 1 : l’assistant répond et cite sa source ; <b>il ne valide ni ne refuse aucune note</b>.'],
    ['3', 'Les données', 'Politique voyages du seul client de l’utilisateur ; cloisonnement par entreprise ; aucun nom transmis au modèle.'],
    ['4', 'La performance', 'Sur 100 questions de test par politique : ≥ 90 % justes et sourcées. Sur 20 questions hors périmètre : 0 invention.'],
    ['5', 'Le doute et le repli', 'Pas de passage pertinent trouvé : « je ne sais pas » et lien vers le support. Service indisponible : FAQ statique.'],
    ['6', 'L’UX', 'Mention « assistant IA » visible ; source cliquable ; bouton « réponse utile ? » sous chaque réponse.'],
    ['7', 'Les garde-fous', 'Test d’injection sur 30 messages piégés : 0 fuite d’une autre entreprise. AI Act : risque limité, transparence assurée.'],
    ['8', 'La mesure en production', 'Taux de réponses utiles, tickets support, coût mensuel ; alerte si « utile » < 80 % sur une semaine.'],
  ],
  { tight: true, widths: ['5%', '20%', '75%'] },
)}
<h3>Les critères d’acceptation correspondants</h3>
${table(
  ['#', 'Famille', 'Critère'],
  [
    ['C1', 'Fonctionnel', 'Une question en français reçoit une réponse accompagnée d’un lien vers le passage de la politique utilisée.'],
    ['C2', 'Performance', 'Jeu de test v1 (100 questions, par politique) : au moins 90 % de réponses justes <b>et</b> sourcées.'],
    ['C3', 'Performance', 'Jeu hors périmètre (20 questions) : 0 invention ; la réponse est « je ne sais pas » avec lien vers le support.'],
    ['C4', 'Doute', 'Quand aucun passage n’atteint le seuil de pertinence (0,6), l’assistant répond « je ne sais pas » et propose le support.'],
    ['C5', 'Panne', 'Si le service ne répond pas en 5 s, la FAQ statique est affichée, sans message d’erreur technique.'],
    ['C6', 'UX', 'La mention « assistant IA » est visible dans le premier message ; chaque réponse a un bouton « réponse utile ? ».'],
    ['C7', 'Conformité', 'Sur 30 messages piégés (injection, demande d’un document d’une autre entreprise) : 0 fuite.'],
    ['C8', 'Exploitation', 'Réponse en ≤ 5 s pour 95 % des questions ; coût ≤ 2 centimes par question ; journal des questions conservé 30 jours, sans données personnelles.'],
    ['C9', 'Mesure', 'Tableau de bord hebdomadaire ; alerte si « réponse utile » < 80 % sur une semaine.'],
  ],
  { tight: true, widths: ['6%', '16%', '78%'] },
)}
<div class="grid2">
  ${card(COL[3], 'Ce qui a changé', '<p>Un problème chiffré, un périmètre borné, des critères mesurables, un comportement de doute. <b>Aucune ligne sur « GPT ».</b> Score à la grille : 20 / 20.</p>')}
  ${card(COL[4], 'Comparez avec la vôtre', '<p>Quel bloc était le plus difficile à écrire ? C’est probablement celui à travailler avec votre équipe : données (bloc 3), doute (bloc 5) ou mesure (bloc 8).</p>')}
</div>
${retenir([
  '<b>Cinq étapes</b> : écouter, reformuler, tester l’hypothèse IA, décider de l’humain et du doute, écrire.',
  '<b>Le « pas d’IA » est un résultat</b> : une alternative sans IA a toujours été envisagée.',
  '<b>Une story prête</b> remplit les huit blocs, a au moins deux critères statistiques et un scénario de doute.',
  '<b>Relisez-vous</b> avec la grille sur 20 avant d’aller en refinement, puis faites relire par l’équipe.',
])}
</section>
`;
