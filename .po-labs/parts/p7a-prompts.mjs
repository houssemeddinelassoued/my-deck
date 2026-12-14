import { COL, opener, sec, box, retenir, table, card, prompt } from '../lib.mjs';
const M = COL[7];
const P = (id, titre, quand, texte, pourquoi) => prompt({ id, titre, quand, texte: texte.trim(), pourquoi });

export const p7a = () => `
${opener({
  n: 7,
  title: 'La boîte à outils du PO',
  tagline: 'Des prompts prêts à copier, des modèles à remplir, des questions à poser, des chiffres à garder en tête, et un plan à 90 jours.',
  sections: [
    ['7.1', 'Bien écrire un prompt de PO', 'anatomie et hygiène des données'],
    ['7.2', '20 prompts prêts à l’emploi', 'découverte, cadrage, rédaction, pilotage'],
    ['7.3', '12 modèles à remplir', 'fiche d’opportunité, canevas, jeu de test…'],
    ['7.4', 'Questions à poser', 'à l’équipe data, au fournisseur, à la direction'],
    ['7.5', 'Métriques et coûts', 'formules et ordres de grandeur'],
    ['7.6', 'Les 15 pièges classiques', 'symptôme, parade'],
    ['7.7', 'FAQ de comité', '12 réponses types'],
    ['7.8', 'Plan à 30, 60, 90 jours', 'et check-list avant comité'],
  ],
  savoir: [
    'Utiliser un assistant IA pour accélérer votre travail de PO sans exposer de données sensibles',
    'Sortir en réunion avec le bon modèle de document sous la main',
    'Répondre aux dix objections les plus fréquentes sur l’IA',
    'Lancer un plan d’action de 90 jours réaliste',
  ],
  citation: 'Un bon prompt est une bonne user story : un contexte, une tâche, un format, un critère de réussite.',
})}

<section style="--m:${M}">
${sec('7.1', 'Bien écrire un prompt de PO', 'p7-1')}
<p>Utiliser un assistant IA pour votre propre travail de PO est un excellent terrain d’entraînement : vous vivez ce que vivront vos utilisateurs, avec les mêmes limites. Un bon prompt suit six éléments.</p>
${table(
  ['Élément', 'Question', 'Exemple'],
  [
    ['1 · Rôle', 'Qui doit répondre ?', '« Tu es un Product Owner senior, expert des produits B2B. »'],
    ['2 · Contexte', 'Que faut-il savoir sur la situation ?', '« Spendo est un SaaS de notes de frais pour PME et ETI… »'],
    ['3 · Tâche', 'Que faut-il produire, précisément ?', '« Reformule ce besoin en problème mesuré. »'],
    ['4 · Format', 'Sous quelle forme ?', '« Tableau à trois colonnes, puis une synthèse de cinq lignes. »'],
    ['5 · Contraintes', 'Que faut-il éviter, quel ton ?', '« N’invente aucun chiffre : écris “à confirmer”. »'],
    ['6 · Critère de réussite', 'À quoi reconnaît-on une bonne réponse ?', '« Chaque critère doit être testable par deux lecteurs. »'],
  ],
  { tight: true, widths: ['18%', '32%', '50%'] },
)}
<div class="grid2">
  ${card(COL[3], 'Cinq bonnes habitudes', '<ol><li><b>Donnez des exemples</b> du résultat attendu (deux suffisent).</li><li><b>Demandez des questions</b> : « Pose-moi les questions dont tu as besoin avant de répondre. »</li><li><b>Itérez</b> : critiquez la première réponse, demandez une seconde version.</li><li><b>Faites justifier</b> : « Explique ton raisonnement en trois points. »</li><li><b>Vérifiez</b> : les chiffres, les sources, les citations. Toujours.</li></ol>')}
  ${card(COL[2], 'À ne jamais coller dans un outil non validé', '<ul><li>Données personnelles (noms, e-mails, numéros, santé)</li><li>Secrets commerciaux, prix et contrats clients</li><li>Code propriétaire, clés, mots de passe</li><li>Verbatims d’entretiens non anonymisés</li><li>Tout document soumis à une clause de confidentialité</li></ul><p style="margin-top:4pt">Anonymisez (« Client A », « Salarié 1 ») ou utilisez l’outil validé par votre organisation.</p>')}
</div>
${box('piege', 'Piège', '<p>Un assistant produit <b>toujours</b> une réponse fluide, même quand il ne sait pas. Traitez ses sorties comme celles d’un stagiaire brillant mais pressé : utiles pour un premier jet, jamais publiées sans relecture.</p>')}
${box('dated', 'À vérifier', '<p>Les prompts ci-dessous fonctionnent avec les principaux assistants conversationnels. Leurs performances et leurs limites évoluent vite : <b>testez sur un cas dont vous connaissez la réponse</b> avant de faire confiance sur un cas nouveau.</p>')}

${sec('7.2', 'Vingt prompts prêts à l’emploi', 'p7-2')}
<p>Remplacez les éléments entre accolades <code>{…}</code>. Les prompts sont groupés en quatre familles. Collez-les tels quels, ou adaptez-les à votre contexte.</p>
<h3>A · Découverte et problème</h3>
${P('P1', 'Reformuler un besoin brut en problème', 'Découverte', `
Tu es un Product Owner senior. Voici un besoin exprimé tel quel par un utilisateur :
« {verbatim} »

Contexte produit : {produit en deux phrases}.

1. Reformule le besoin en un problème mesurable : qui, quoi, combien, pourquoi.
2. Liste les chiffres qui me manquent pour le mesurer, et comment les obtenir.
3. Propose trois causes possibles, de la plus probable à la moins probable.
4. Propose une solution SANS IA, et une avec IA. Pour chacune : avantage, limite.

N'invente aucun chiffre : écris « à confirmer ».`, 'Elle impose de chiffrer avant de proposer, et oblige à envisager une solution sans IA.')}
${P('P2', 'Synthétiser des entretiens utilisateurs', 'Découverte', `
Voici les notes de {n} entretiens, anonymisées (Utilisateur 1, 2…) :
{notes}

Produis :
- les 5 irritants les plus cités, avec le nombre d'entretiens concernés ;
- 3 verbatims représentatifs par irritant (citations exactes) ;
- ce que les utilisateurs font AUJOURD'HUI pour contourner chaque irritant ;
- ce qui fait désaccord entre utilisateurs.
Ne déduis rien qui ne soit pas dans les notes.`, 'Les verbatims exacts évitent que le modèle ne paraphrase et n’invente.')}
${P('P3', 'Arbre des causes (5 pourquoi)', 'Découverte', `
Problème observé : {description chiffrée}.
Mène la méthode des 5 pourquoi, en proposant à chaque niveau deux causes plausibles. À la fin,
- classe les causes par « facile à traiter » / « difficile » ;
- dis lesquelles se traitent sans IA ;
- propose pour chaque cause un indicateur qui permettrait de la vérifier.`)}
${P('P4', 'Hypothèses et expériences', 'Découverte', `
Hypothèse de départ : « Si {action}, alors {résultat attendu}, parce que {raison}. »
Écris : 1. les trois hypothèses les plus risquables sous-jacentes ; 2. pour chacune, l'expérience la moins chère pour la tester (durée ≤ 2 semaines) ; 3. le résultat qui nous ferait ARRÊTER, chiffré.`)}
<h3>B · Cadrage d’une opportunité IA</h3>
${P('P5', 'Signaux et anti-signaux d’une idée IA', 'Cadrage', `
Idée : « {idée du backlog} ». Contexte : {produit, volumes, utilisateurs}.
Évalue l'idée sur les six signaux (volume ; documents/texte/images ; données déjà disponibles ; erreur rattrapable ; règles qui explosent ; irritant mesurable) et les six anti-signaux (règle simple suffisante ; zéro erreur tolérée ; aucune donnée ; explication exigée ; volume faible ; effet de mode).
Réponds sous forme de tableau : critère / oui-non-à vérifier / justification en une phrase.
Conclus par : « IA », « pas d'IA » ou « à reformuler », et la première question à poser.`)}
${P('P6', 'Diagnostic de données en cinq questions', 'Cadrage', `
Pour la feature « {description} », réponds aux cinq questions, sur la base de ce que je te décris : {données disponibles}.
1) existent-elles ? 2) sont-elles étiquetées ? 3) sont-elles représentatives ? 4) sont-elles de qualité ? 5) a-t-on le droit de les utiliser ?
Pour chaque : Oui / En partie / Non / À vérifier, la raison, et l'action à mettre au backlog. Termine par la personne à consulter (DPO, data, métier).`)}
${P('P7', 'Scoring argumenté de plusieurs idées', 'Priorisation', `
Voici {n} idées de mon backlog : {liste}.
Critères et poids : valeur ×3, données ×2, technologie ×1, risque maîtrisé ×2, effort faible ×1 (notes de 1 à 5).
Produis le tableau de scoring avec UNE phrase de justification par note, puis le classement.
Signale les 3 notes les plus discutables et ce qui les ferait changer. Je les corrigerai ensuite.`, 'Une phrase par note : elle rend le désaccord visible et contestable.')}
${P('P8', 'Pré-mortem d’une feature IA', 'Cadrage', `
Imagine que notre feature « {description} » a été lancée il y a six mois et que c'est un échec retentissant.
Liste les 10 raisons les plus probables de cet échec, réparties en : données, modèle, produit/UX, sécurité-conformité, organisation, coûts.
Pour chacune : la probabilité (faible/moyenne/forte), le signe précoce, et l'action préventive à mettre dans le backlog.`, 'Le pré-mortem fait exprimer des craintes qu’on n’ose pas dire en réunion.')}
${P('P9', 'Acheter, appeler ou construire', 'Cadrage', `
Besoin : « {besoin} ». Contraintes : {données sensibles ? budget ? délai ?}.
Compare trois options : acheter un service spécialisé, appeler un modèle généraliste par API, construire un modèle sur mesure.
Tableau : rapidité, coût de départ, coût à l'usage, maîtrise des données, différenciation, risque fournisseur, effort de maintenance.
Recommande une option pour un MVP en justifiant, puis dis ce qui te ferait changer d'avis.`)}
</section>

<section style="--m:${M}">
<h3 style="margin-top:0">C · Rédaction de stories et de critères</h3>
${P('P10', 'Rédiger une user story IA en huit blocs', 'Rédaction', `
Rédige une user story IA avec les huit blocs : 1 story + indicateur de succès ; 2 comportement IA et niveau d'automatisation ; 3 données et droit d'usage ; 4 performance (métrique, seuil, jeu de test, sous-groupes) ; 5 doute et repli ; 6 UX ; 7 garde-fous ; 8 mesure en production.
Besoin : {problème chiffré}. Utilisateur : {rôle}. Niveau d'automatisation souhaité : {1 à 4}.
Pour tout ce que je n'ai pas précisé, écris « À DÉCIDER » plutôt que d'inventer, et liste ces points à la fin.`, '« À décider » transforme les trous en questions pour l’équipe.')}
${P('P11', 'Rendre des critères testables', 'Rédaction', `
Voici des critères d'acceptation : {critères}.
Pour chacun : dis s'il est testable (deux lecteurs concluraient la même chose ?). S'il ne l'est pas, réécris-le avec : ce qu'on mesure, sur quel jeu de test, à partir de quel seuil.
Signale tout choix technique déguisé (nom de modèle, de bibliothèque), et propose le résultat observable à la place.`)}
${P('P12', 'Critique sévère d’une story (red team)', 'Relecture', `
Voici une user story IA : {story}.
Joue le rôle d'un data scientist exigeant, d'un DPO et d'un développeur sceptique. Pour chacun, liste les trois problèmes les plus graves.
Puis note la story sur 20 avec cette grille : problème mesurable 3 · comportement IA 2 · données 2 · ≥2 critères statistiques 3 · doute et panne 3 · UX 2 · garde-fous 3 · mesure en production 2. Justifie chaque point manquant.`)}
${P('P13', 'Découper en tranches', 'Rédaction', `
Feature : {description}. Découpe-la en 4 à 5 tranches successives : un spike borné à 2 semaines en premier, puis des tranches réduisant le périmètre (un champ, un seuil élevé, peu de clients).
Pour chaque tranche : ce qu'elle livre, ce qu'on apprend, le critère de passage chiffré à la suivante.`)}
${P('P14', 'Scénarios Given / When / Then', 'Rédaction', `
À partir de cette règle de décision : {seuils de confiance et comportements}, écris les scénarios Given / When / Then (en français) pour : confiance élevée, intermédiaire, faible, service indisponible, délai dépassé, donnée incohérente.
Un scénario par cas, une assertion observable par « Alors ».`)}
${P('P15', 'Jeu de cas limites pour le jeu de test', 'Test', `
Pour la fonctionnalité « {description} », propose 30 cas de test difficiles et variés : cas normaux, limites, ambigus, hors périmètre, pièges (tentatives d'injection de consignes), cas qui touchent des sous-groupes différents (pays, taille de client, langue).
Tableau : n° / entrée / sortie attendue / ce que le cas vérifie. Les cas sont SYNTHÉTIQUES : aucune donnée réelle.`, 'Un point de départ à compléter avec des cas réels : jamais à utiliser seul pour juger un modèle.')}
<h3>D · Pilotage et communication</h3>
${P('P16', 'Analyser les retours et tickets', 'Pilotage', `
Voici {n} retours d'utilisateurs sur notre feature IA, anonymisés : {retours}.
Classe-les en catégories (erreur de lecture, mauvaise UX, doute mal expliqué, hors périmètre, autre), compte-les, et cite 2 exemples par catégorie.
Dis si cela ressemble à une dérive des données (nouveau format, nouveau cas) ou à un défaut de produit. Propose les trois actions les plus rentables.`)}
${P('P17', 'Notes de version lisibles', 'Communication', `
Voici la liste technique des changements de la version {n} : {liste}.
Écris les notes de version pour des utilisateurs non techniques : 3 à 5 puces « Ce qui change pour vous », un paragraphe « Ce que fait l'IA et ses limites » (honnête, sans jargon), et une ligne « Comment signaler un problème ».`)}
${P('P18', 'Synthèse d’une page pour la direction', 'Communication', `
Écris une synthèse d'une page pour un comité de direction sur la décision : {décision à prendre}.
Plan : 1) le problème en chiffres, 2) la recommandation, 3) valeur attendue et coût (ordres de grandeur, hypothèses explicites), 4) risques et parades, 5) ce que nous demandons, 6) comment nous saurons que ça marche et ce qui nous ferait arrêter.
Ton factuel, aucune promesse de 100 % de réussite. Maximum 350 mots.`)}
${P('P19', 'Préparer un refinement', 'Pilotage', `
Voici la story IA que je présente demain : {story}.
Prépare : les 10 questions que l'équipe va poser (data, dev, UX, sécurité), mes réponses probables, ce que je dois avoir décidé AVANT la réunion, et les trois points que je dois obtenir de la réunion (décision, estimation, risque levé).`)}
${P('P20', 'Post-mortem d’un incident IA', 'Pilotage', `
Incident : {description factuelle, date, impact}. Chronologie : {éléments}.
Rédige un post-mortem sans recherche de coupable : résumé, impact (utilisateurs, coût), chronologie, causes (techniques, produit, organisation), ce qui a bien fonctionné, 5 actions correctives avec responsable proposé et échéance, et les indicateurs qui auraient dû nous alerter plus tôt.`)}
${retenir([
  'Un bon prompt est <b>spécifique</b> : rôle, contexte, tâche, format, contraintes, critère de réussite.',
  '<b>Demandez « À décider » ou « à confirmer »</b> plutôt que de laisser le modèle inventer.',
  '<b>Anonymisez</b> avant de coller, ou utilisez un outil validé par votre organisation.',
  '<b>Relisez et vérifiez</b> : l’assistant accélère, il ne décide pas à votre place.',
])}
</section>
`;
