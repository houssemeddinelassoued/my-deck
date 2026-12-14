import { COL, sec, box, retenir, table, card, kpi, fr } from '../lib.mjs';
const M = COL[7];

const sheet = (id, title, rows, note) => `
<div class="sheet" style="--m:${M}">
  <div class="st"><span>${title}</span><span class="chip" style="--c:${M}">${id}</span></div>
  ${rows.map(([k, hint]) => `<div class="row"><b>${k}</b><div class="l">${hint ?? ''}</div></div>`).join('')}
  ${note ? `<p class="small muted" style="margin:5pt 0 0">${note}</p>` : ''}
</div>`;

export const p7b = () => `
<section style="--m:${M}">
${sec('7.3', 'Douze modèles à remplir', 'p7-3')}
<p>À copier dans votre outil habituel (Jira, Azure DevOps, Notion, Confluence). Chaque modèle tient sur une page. Les indications en gris sont des exemples tirés de Spendo.</p>
${sheet('M1', 'Fiche d’opportunité IA', [
  ['Idée / demande', 'B1 · lire automatiquement les tickets'],
  ['Demandeur et problème d’origine', 'Salariés · 4 min de saisie par justificatif'],
  ['Problème mesuré (qui, quoi, combien)', '180 000 justificatifs/mois × 4 min'],
  ['Solution sans IA envisagée', 'Saisie assistée par historique…'],
  ['Famille de modèle', 'Voir et lire'],
  ['Signaux / anti-signaux', '5 / 6 signaux · aucun anti-signal'],
  ['Valeur estimée (clients, produit)', '≈ 3 M€ de temps/an · hypothèses : …'],
  ['Coût estimé (construire + exploiter)', '3 mois d’équipe + ≈ 11 k€/an'],
  ['Faisabilité (données, techno, intégration, orga)', '3 / 5 / 4 / 3'],
  ['Risques majeurs et parades', 'Données personnelles → masquage'],
  ['Niveau d’automatisation visé', '2 · pré-remplissage'],
  ['Décision (go · spike · reporter · stop) et date', ''],
])}
${sheet('M2', 'Grille de scoring', [
  ['Critères et poids', 'Valeur ×3 · Données ×2 · Techno ×1 · Risque maîtrisé ×2 · Effort faible ×1'],
  ['Idée A · notes (V, D, T, R, E) + une phrase par note', ''],
  ['Idée B · notes + une phrase par note', ''],
  ['Idée C · notes + une phrase par note', ''],
  ['Les 3 notes les plus discutables', ''],
  ['Classement et décision', ''],
], 'Fixez les poids <b>avant</b> de noter. Faites noter par deux personnes séparément, puis comparez les écarts.')}
</section>

<section style="--m:${M}">
${sheet('M3', 'Canevas de user story IA · 8 blocs', [
  ['1 · Story et succès', 'En tant que … je veux … afin de … · Succès : …'],
  ['2 · Comportement IA', 'propose / pré-remplit / décide · Niveau d’automatisation : 1-4'],
  ['3 · Données', 'Entrées · sources · données personnelles (lesquelles, masquées ?) · droit d’usage validé par …'],
  ['4 · Performance', 'Métrique · seuil · jeu de test (nom, taille) · aucun sous-groupe sous …'],
  ['5 · Doute et repli', 'Seuils de confiance · saisie manuelle · panne · délai maximal'],
  ['6 · UX', 'L’utilisateur sait que … · correction en … gestes · retour recueilli par …'],
  ['7 · Garde-fous', 'Biais vérifiés sur … · sécurité : injection, cloisonnement · AI Act : niveau …'],
  ['8 · Mesure en production', 'Indicateurs : qualité, adoption, valeur, coût · seuil d’alerte · ré-entraînement : …'],
  ['Critères d’acceptation', '≥ 6 dont 2 statistiques et 1 scénario de doute ou de panne'],
  ['Découpage', 'Spike → tranche 1 → …'],
])}
${sheet('M4', 'Guide d’annotation', [
  ['Objet annoté', 'Un ticket de caisse photographié'],
  ['Champs à renseigner', 'montant · date · TVA · commerçant · illisible'],
  ['Définition de chaque champ', 'montant = total TTC payé, après remise…'],
  ['Cas limites et règle', 'Pourboire manuscrit · ticket coupé · ticket étranger · duplicata'],
  ['Cas « je ne sais pas » (ne jamais deviner)', 'Cocher « illisible »'],
  ['Exemples annotés (au moins 10, dont 3 difficiles)', ''],
  ['Taux d’accord entre annotateurs visé', '≥ 95 % sur 50 tickets doubles'],
  ['Qui arbitre les désaccords, et sous quel délai', 'Le PO · 48 h'],
])}
</section>

<section style="--m:${M}">
${sheet('M5', 'Plan du jeu de test (golden set)', [
  ['Objet et version', 'Jeu de test v1 · 750 tickets'],
  ['Constitution', 'Tirage représentatif de la production + 15 % de cas difficiles'],
  ['Sous-groupes à mesurer', 'Pays · type de ticket · qualité de photo'],
  ['Règles d’étanchéité', 'Aucun accès par l’équipe de développement · jamais utilisé pour entraîner'],
  ['Qui le détient, où, accès', ''],
  ['Quand on le renouvelle', 'Trimestriel, ou à chaque changement de contexte'],
  ['Jeux complémentaires', 'Hors périmètre · injections · non-régression'],
])}
${sheet('M6', 'Charte du spike', [
  ['Question à laquelle on répond', 'Une approche atteint-elle ≥ 85 % sur le montant ?'],
  ['Durée bornée et équipe', '2 semaines · 1 dev + 1 data'],
  ['Candidats comparés', 'OCR acheté · LLM vision · modèle sur mesure'],
  ['Jeu d’essai', '200 tickets, dont 30 difficiles'],
  ['Critères de décision fixés avant', ''],
  ['Livrable', 'Une recommandation chiffrée : continuer / changer d’approche / arrêter'],
  ['Décision prise par et date', ''],
])}
${sheet('M7', 'Règle de décision (confiance → comportement)', [
  ['Champ ou sortie concerné', 'Montant'],
  ['Seuil haut · comportement', '≥ 90 % · pré-rempli, marqué « lu automatiquement »'],
  ['Zone intermédiaire · comportement', '60-90 % · surligné « à vérifier »'],
  ['Seuil bas · comportement', '< 60 % · champ vide, photo affichée'],
  ['Délai maximal · repli', '5 s · saisie manuelle'],
  ['Incohérence détectée · comportement', 'Revue humaine'],
  ['Ce qui est journalisé', 'Prédiction · confiance · correction'],
  ['Validé par (PO, métier) · date de révision', ''],
])}
</section>

<section style="--m:${M}">
${sheet('M8', 'Fiche du modèle (« model card » allégée)', [
  ['Nom, version, date', ''],
  ['Rôle dans le produit', 'Lecture de tickets · niveau d’automatisation 2'],
  ['Fournisseur ou équipe, hébergement', 'Données traitées en UE'],
  ['Données d’entraînement ou de configuration', 'Sources · période · droit d’usage'],
  ['Performance mesurée (jeu de test, date)', 'Montant 96 % · date 98 % · …'],
  ['Performance par sous-groupe', ''],
  ['Limites connues et usages interdits', 'Tickets manuscrits peu fiables'],
  ['Risques et mesures (biais, sécurité, vie privée)', ''],
  ['Responsable, contact, revue prévue', ''],
])}
${sheet('M9', 'Tableau de bord de production', [
  ['Qualité', 'Part de champs corrigés · alerte > 7 %'],
  ['Adoption', 'Notes créées en photographiant · alerte : −10 points'],
  ['Valeur', 'Temps moyen de saisie · tickets support liés'],
  ['Coût et performance', 'Coût par ticket · temps de réponse p95'],
  ['Risque', 'Alertes de masquage · injections détectées · plaintes'],
  ['Fréquence de revue et responsable', 'Hebdomadaire · PO'],
  ['Action à chaque alerte', 'Qui, quoi, délai'],
])}
${sheet('M10', 'Note de décision', [
  ['Contexte et problème', ''],
  ['Options étudiées (y compris « ne rien faire »)', ''],
  ['Critères de choix et leur poids', ''],
  ['Décision', ''],
  ['Raisons principales', ''],
  ['Conséquences et risques acceptés', ''],
  ['Ce qui nous ferait revenir sur cette décision', ''],
  ['Décideur, personnes consultées, date', ''],
], 'Une page, écrite au moment de la décision : dans six mois, elle évite de rouvrir le débat.')}
</section>

<section style="--m:${M}">
${sheet('M11', 'Check-list gouvernance IA (avant sprint)', [
  ['Données identifiées, droit d’usage validé', 'DPO · ☐'],
  ['Données personnelles minimisées ou pseudonymisées', 'DPO / RSSI · ☐'],
  ['Fournisseur, hébergement, réutilisation validés', 'RSSI / achats · ☐'],
  ['Niveau AI Act déterminé', 'Juridique · ☐ minimal · ☐ limité · ☐ haut risque'],
  ['AIPD nécessaire ? (évaluation de personnes, grande échelle)', 'DPO · ☐ oui · ☐ non'],
  ['Utilisateurs informés qu’une IA intervient', 'UX · ☐'],
  ['Décision touchant une personne : revue humaine possible', 'Métier · ☐'],
  ['Taux d’erreur acceptable fixé avec le métier', 'Métier · ☐'],
  ['Comportement en cas d’erreur ou de panne défini', 'Équipe · ☐'],
  ['Résultats vérifiés par sous-groupe', 'Data · ☐'],
])}
${sheet('M12', 'Plan de communication de la feature', [
  ['Qui est concerné et comment', 'Utilisateurs · support · clients · direction'],
  ['Ce que l’IA fait, et ne fait pas (en 3 phrases)', ''],
  ['Comment signaler une erreur', ''],
  ['Formation du support : réponses types aux cinq objections', ''],
  ['Calendrier : pilote → généralisation', ''],
  ['Indicateur de succès partagé (une seule phrase)', ''],
])}

${sec('7.4', 'Questions à poser', 'p7-4')}
<h3>À l’équipe data, avant de s’engager</h3>
<ol>
  <li>De quels exemples disposons-nous, et qui en connaît la « bonne réponse » ?</li>
  <li>Quelle est la performance d’une solution <b>naïve</b> (règles, valeur la plus fréquente) ? Le modèle doit au moins la battre.</li>
  <li>Sur quel jeu de test jugerons-nous, et qui le garde scellé ?</li>
  <li>Quels sous-groupes mesure-t-on séparément ?</li>
  <li>Quelle confiance le modèle donne-t-il, et est-elle <b>calibrée</b> (une confiance de 90 % correspond-elle à 90 % de réussite) ?</li>
  <li>Quelles sont les erreurs les plus fréquentes, et les plus graves ? Peut-on les voir ?</li>
  <li>Que se passe-t-il avec un cas jamais vu ?</li>
  <li>Combien coûte une prédiction, et comment évolue ce coût avec le volume ?</li>
  <li>Comment détectera-t-on la dérive, et quand ré-entraînera-t-on ?</li>
  <li>Qui maintient ça dans un an, si la personne qui l’a construit part ?</li>
</ol>
<h3>Au fournisseur d’un service ou d’un modèle</h3>
${table(
  ['Thème', 'Question'],
  [
    ['Données', 'Où sont traitées et stockées mes données ? Pendant combien de temps ? Sont-elles réutilisées pour entraîner vos modèles ? Comment les supprimer, et le prouver ?'],
    ['Sous-traitance', 'Quels sous-traitants, dans quels pays ? Quelles garanties pour les transferts hors UE ?'],
    ['Sécurité', 'Certifications, tests d’intrusion, gestion des clés, journalisation, protection contre l’injection de consignes ?'],
    ['Qualité', 'Quelle performance sur mon type de données ? Puis-je tester sur mon jeu de test avant de signer ?'],
    ['Évolution', 'Préavis avant modification ou retrait d’une version de modèle ? Puis-je figer une version ?'],
    ['Disponibilité', 'Engagement de service (SLA), pénalités, limites de débit, comportement en cas de panne ?'],
    ['Coûts', 'Prix à l’usage, paliers, frais cachés, évolution tarifaire garantie ?'],
    ['Conformité', 'Rôle au sens de l’AI Act et du RGPD ? Documentation fournie ? Accord de traitement des données ?'],
    ['Sortie', 'Comment récupérer mes données, mes configurations, mes évaluations si je change de fournisseur ?'],
  ],
  { tight: true, widths: ['16%', '84%'] },
)}
</section>

<section style="--m:${M}">
<h3 style="margin-top:0">À la direction, avant de lancer un projet</h3>
<ul>
  <li>Quel problème, concrètement, voulons-nous résoudre, et quel gain mesurable attendons-nous ?</li>
  <li>Quelle erreur de l’IA sommes-nous prêts à accepter, et laquelle jamais ?</li>
  <li>Qui est responsable quand le modèle se trompe ?</li>
  <li>Quel budget d’exploitation (pas seulement de construction) sommes-nous prêts à engager ?</li>
  <li>Que fait-on si le POC échoue ? (« Arrêter » doit être une réponse acceptable.)</li>
</ul>

${sec('7.5', 'Métriques et coûts : les formules à garder', 'p7-5')}
${table(
  ['Métrique', 'Formule ou définition', 'Pour quoi faire'],
  [
    ['Précision', 'VP ÷ (VP + FP)', 'Parmi les alertes, la part de bonnes'],
    ['Rappel', 'VP ÷ (VP + FN)', 'Parmi les cas à trouver, la part trouvée'],
    ['Exactitude', '(VP + VN) ÷ total', 'Classes équilibrées, erreurs d’égal coût'],
    ['F1', '2 × précision × rappel ÷ (précision + rappel)', 'Comparer deux modèles d’un chiffre'],
    ['Taux de reprise manuelle', 'Champs corrigés ÷ champs pré-remplis', 'Lecture de documents'],
    ['Taux de déflexion', 'Demandes résolues sans humain ÷ demandes totales', 'Assistants, support'],
    ['Fidélité aux sources (groundedness)', 'Réponses entièrement appuyées sur un passage cité ÷ réponses', 'Assistants à base de documents'],
    ['Taux de refus justifié', 'Questions hors périmètre où il répond « je ne sais pas » ÷ questions hors périmètre', 'Éviter les inventions'],
    ['Taux d’override', 'Décisions de l’IA modifiées par un humain ÷ décisions', 'Niveaux 2 et 3 d’automatisation'],
    ['Latence p95', 'Temps de réponse dépassé par 5 % des requêtes', 'Expérience utilisateur'],
    ['Coût par tâche', '(coût modèle + infrastructure + humain) ÷ tâches', 'Valeur nette'],
  ],
  { tight: true, widths: ['25%', '42%', '33%'] },
)}
<p class="small muted">VP = vrais positifs · FP = faux positifs · FN = faux négatifs · VN = vrais négatifs.</p>
<h3>Estimer le coût d’un LLM en trois lignes</h3>
<pre class="code">coût d’une requête = (tokens en entrée × prix entrée) + (tokens en sortie × prix sortie)
coût mensuel       = coût d’une requête × requêtes par mois
tokens en entrée   = consigne + documents retrouvés + historique + question</pre>
${table(
  ['Hypothèse illustrative (B4)', 'Valeur'],
  [
    ['Entrée par question', '3 000 tokens (consigne + 3 passages de politique)'],
    ['Sortie par question', '300 tokens'],
    ['Prix illustratifs', '1 € par million de tokens en entrée · 4 € par million en sortie'],
    ['Coût d’une question', '3 000 × 1 € ÷ 1 M + 300 × 4 € ÷ 1 M = 0,0042 €, soit ≈ 0,4 centime'],
    ['10 000 questions par mois', '≈ 42 € par mois de modèle'],
  ],
  { tight: true, widths: ['38%', '62%'] },
)}
${box('dated', 'À vérifier', '<p>Les prix des modèles baissent et changent de structure régulièrement (par palier, avec mise en cache, par version). Les valeurs ci-dessus sont <b>illustratives</b> : prenez les tarifs publiés par votre fournisseur le jour de l’estimation.</p>')}
${box('piege', 'Le modèle est rarement le principal poste de coût', '<p>Ajoutez : l’annotation et le jeu de test, la recherche (index, stockage), l’évaluation continue, la surveillance, les <b>heures humaines de relecture</b>, la conformité, le support. Pour beaucoup de projets, le temps d’équipe pèse bien plus que la facture du modèle.</p>')}
</section>

<section style="--m:${M}">
${sec('7.6', 'Les quinze pièges classiques', 'p7-6')}
${table(
  ['#', 'Piège', 'Symptôme', 'Parade'],
  [
    ['1', 'Partir de la technologie', '« Il faut un chatbot »', 'Cinq questions pour retrouver le problème'],
    ['2', 'Juger sur une démo', 'Dix exemples choisis réussissent', 'Jeu de test de centaines de cas, dont les pires'],
    ['3', 'Promettre 100 %', 'La story n’est jamais « faite »', 'Seuils statistiques + comportement quand il doute'],
    ['4', 'Seuils fixés après les essais', 'On ajuste le critère au résultat', 'Seuils écrits avant les essais'],
    ['5', 'Tricher avec le jeu de test', 'Résultats excellents puis décevants en production', 'Jeu scellé, jamais utilisé pour entraîner'],
    ['6', 'Moyenne sans sous-groupes', 'Bon score global, clients mécontents', 'Mesurer par pays, taille de client, type'],
    ['7', 'Oublier le doute', 'Le modèle devine sans le dire', 'Règle de décision par seuil de confiance, UX du doute'],
    ['8', 'Déléguer les seuils à la data', '« C’est technique »', 'Un seuil est une décision de produit'],
    ['9', 'Ignorer la gouvernance', 'Blocage tardif par le DPO ou le RSSI', 'Check-list avant sprint, embarquer tôt'],
    ['10', 'Données sans droit d’usage', 'Modèle entraîné sur des données interdites', 'Question 5 posée dès l’idée'],
    ['11', 'POC éternel', 'Pas de décision, pas de date', 'Jalons avec critère de passage et date d’arrêt'],
    ['12', 'Négliger l’exploitation', 'Plus personne ne regarde la qualité', 'Tableau de bord + alerte dans la DoD'],
    ['13', 'Mettre un choix technique dans la story', '« Il utilise GPT »', 'Un résultat observable, le modèle se choisit sur preuves'],
    ['14', 'Automatiser trop haut trop vite', 'Une erreur touche une personne', 'Monter d’un niveau seulement quand la mesure le justifie'],
    ['15', 'IA partout', 'Un modèle pour une règle de montant', '« Pas d’IA » comme option par défaut à battre'],
  ],
  { tight: true, widths: ['5%', '27%', '31%', '37%'] },
)}

${sec('7.7', 'FAQ de comité : douze objections, douze réponses', 'p7-7')}
${table(
  ['Question', 'Réponse type'],
  [
    ['« Pourquoi ne pas utiliser ChatGPT directement ? »', 'Pour un usage individuel, pourquoi pas, avec un compte entreprise. Pour un produit : il faut un cadre de données (réutilisation, localisation), des sources fiables, des tests, du repli et un coût maîtrisé.'],
    ['« Et s’il hallucine ? »', 'On conçoit pour : sources obligatoires et citées, « je ne sais pas » autorisé, jeu de questions piégées rejoué à chaque version, niveau 1 d’automatisation.'],
    ['« Combien de temps pour un POC ? »', 'Cinq semaines après une exploration de deux, si les données sont prêtes. Et le POC ne représente qu’une part de l’effort : l’intégration et l’exploitation viennent après.'],
    ['« On n’a pas de data scientist. »', 'Beaucoup de cas se traitent en appelant un modèle existant. Il faut surtout un PO, un développeur, un jeu de test, et un regard sur la qualité. Un expert externe ponctuel suffit souvent au démarrage.'],
    ['« Peut-on tout automatiser ? »', 'Non, et on ne doit pas. Le niveau d’automatisation dépend du coût de l’erreur : plus elle touche une personne, plus l’humain reste proche.'],
    ['« Quel est le retour sur investissement ? »', 'Un ordre de grandeur, avec hypothèses explicites : volume × temps gagné × part sans correction × coût horaire, moins coûts de construction et d’exploitation. On le mesure au pilote.'],
    ['« Et le RGPD ? »', 'Base légale, minimisation, information, revue humaine des décisions qui affectent une personne. Le DPO est consulté dès qu’il y a des données personnelles.'],
    ['« Open source ou propriétaire ? »', 'Question de maîtrise des données, de coût et de compétences. On compare sur nos critères, sur notre jeu de test, avec une porte de sortie.'],
    ['« Attendons un meilleur modèle. »', 'Les modèles progressent, mais le jeu de test, la règle de décision, l’UX et le suivi restent à faire. Construisez-les maintenant : changer de modèle sera alors une simple comparaison.'],
    ['« Les concurrents le font déjà. »', 'Quel problème de nos clients résolvent-ils, avec quel résultat mesuré ? Nous copions une valeur, pas une technologie.'],
    ['« L’IA va-t-elle remplacer des postes ? »', 'Elle transforme des tâches. On doit dire clairement lesquelles, former, et associer les équipes dès le cadrage : l’adoption en dépend.'],
    ['« Comment sait-on que ça marche ? »', 'Un indicateur de succès écrit avant, un jeu de test figé, un tableau de bord de production, un seuil d’alerte, et un critère d’arrêt.'],
  ],
  { tight: true, widths: ['30%', '70%'] },
)}
</section>

<section style="--m:${M}">
${sec('7.8', 'Votre plan à 30, 60 et 90 jours', 'p7-8')}
<div class="grid3">
  ${card(COL[1], 'Jours 1 à 30 · voir clair', '<ul><li>Passer le backlog au crible : six signaux, anti-signaux, liste des idées sans IA</li><li>Choisir <b>une</b> idée, la creuser (cinq questions, valeur, diagnostic de données)</li><li>Embarquer data, DPO et RSSI une heure</li><li>Écrire la story en huit blocs et la passer en refinement</li></ul>')}
  ${card(COL[3], 'Jours 31 à 60 · prouver', '<ul><li>Constituer le jeu de test et le guide d’annotation</li><li>Mener un spike de deux semaines avec critères écrits à l’avance</li><li>Décider : continuer, changer d’approche ou arrêter (note de décision)</li><li>Concevoir l’UX du doute</li></ul>')}
  ${card(COL[4], 'Jours 61 à 90 · piloter', '<ul><li>Pilote avec 2 ou 3 utilisateurs ou clients volontaires</li><li>Tableau de bord et seuil d’alerte actifs</li><li>Première revue : qualité, coût, valeur</li><li>Mettre à jour la DoR et la DoD de l’équipe</li></ul>')}
</div>
${box('astuce', 'Comment démarrer cette semaine', '<p><b>Une heure suffit.</b> Prenez votre backlog, déroulez les six signaux sur dix items, et repérez ceux qui n’ont <b>pas</b> besoin d’IA. C’est généralement ce qui produit le gain le plus rapide, et cela vous donne déjà un résultat à montrer.</p>')}

<h3>Check-list avant un comité IA</h3>
<div class="grid2">
  <div class="card" style="--c:${COL[1]}"><div class="h4">Le fond</div><ul style="list-style:none;padding-left:0"><li>☐ Le problème est chiffré (qui, quoi, combien)</li><li>☐ Une solution sans IA a été envisagée</li><li>☐ La valeur et le coût sont des ordres de grandeur écrits</li><li>☐ Les cinq questions de données ont une réponse</li><li>☐ L’erreur acceptable est définie avec le métier</li></ul></div>
  <div class="card" style="--c:${COL[3]}"><div class="h4">La décision</div><ul style="list-style:none;padding-left:0"><li>☐ Le niveau d’automatisation est choisi</li><li>☐ Le DPO et le RSSI sont consultés</li><li>☐ Le critère d’arrêt est écrit</li><li>☐ La demande au comité est formulée en une phrase</li><li>☐ Le prochain jalon a une date et un critère de passage</li></ul></div>
</div>
</section>
`;
