import { COL, opener, sec, box, retenir, table, card, fig, kpi, flow } from '../lib.mjs';
const M = COL[1];

const nested = `
<svg viewBox="0 0 760 300" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans, Arial">
  <circle cx="150" cy="150" r="140" fill="#E8EEFC" stroke="${M}" stroke-width="1.5"/>
  <circle cx="150" cy="178" r="104" fill="#D3DEFA" stroke="${M}" stroke-width="1.5"/>
  <circle cx="150" cy="204" r="70" fill="#B9CBF6" stroke="${M}" stroke-width="1.5"/>
  <circle cx="150" cy="226" r="40" fill="${M}"/>
  <text x="150" y="30" text-anchor="middle" font-size="13" font-weight="800" fill="#12203A">Intelligence artificielle</text>
  <text x="150" y="88" text-anchor="middle" font-size="13" font-weight="800" fill="#12203A">Machine learning</text>
  <text x="150" y="150" text-anchor="middle" font-size="12.5" font-weight="800" fill="#12203A">Deep learning</text>
  <text x="150" y="222" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">IA</text>
  <text x="150" y="235" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">générative</text>
  <g font-size="11" fill="#414C63">
    <line x1="300" y1="30" x2="262" y2="30" stroke="#B7BFCE"/><text x="310" y="34" font-weight="800" fill="#12203A">Intelligence artificielle</text><text x="310" y="49">Toute machine qui réalise une tâche « intelligente », même avec des</text><text x="310" y="62">règles écrites à la main. Ex. : un moteur anti-doublons.</text>
    <line x1="300" y1="100" x2="236" y2="92" stroke="#B7BFCE"/><text x="310" y="104" font-weight="800" fill="#12203A">Machine learning</text><text x="310" y="119">Le système apprend à partir d’exemples. Ex. : B2, proposer la catégorie</text><text x="310" y="132">d’une dépense à partir de 50 000 dépenses déjà classées.</text>
    <line x1="300" y1="172" x2="222" y2="158" stroke="#B7BFCE"/><text x="310" y="176" font-weight="800" fill="#12203A">Deep learning</text><text x="310" y="191">Réseaux de neurones profonds : excellents sur les images, le son, le</text><text x="310" y="204">texte. Ex. : B1, lire un ticket photographié.</text>
    <line x1="300" y1="238" x2="186" y2="232" stroke="#B7BFCE"/><text x="310" y="242" font-weight="800" fill="#12203A">IA générative</text><text x="310" y="257">Produit du contenu nouveau : texte, image, code. Les LLM en font partie.</text><text x="310" y="270">Ex. : B8, rédiger le résumé mensuel du DAF.</text>
  </g>
</svg>`;

export const p1 = () => `
${opener({
  n: 1,
  title: 'Comprendre l’IA',
  tagline: 'Le vocabulaire minimal pour dialoguer d’égal à égal avec une équipe data, et pour ne plus confondre « une IA » avec « la bonne IA ».',
  sections: [
    ['1.1', 'Règles ou exemples ?', 'ce qui change vraiment'],
    ['1.2', 'Entraînement et inférence', 'deux moments de vie'],
    ['1.3', 'Huit familles de modèles', 'huit questions'],
    ['1.4', 'Comment pense un LLM', 'tokens, RAG, agents'],
    ['1.5', 'Prédictif ou génératif', 'deux projets très différents'],
    ['1.6', 'Cas d’usage en production', 'la décision autour du modèle'],
  ],
  savoir: [
    'Expliquer en une phrase la différence entre IA, machine learning, deep learning et IA générative',
    'Rattacher chaque besoin du backlog à la bonne famille de modèles',
    'Dire pourquoi un LLM « prédit » au lieu de « savoir », et ce que cela implique pour votre produit',
    'Choisir entre prompt, RAG et fine-tuning pour un cas donné',
  ],
  citation: 'On ne choisit pas « une IA » : on choisit la question à laquelle on veut une réponse.',
})}

<section style="--m:${M}">
${sec('1.1', 'Écrire des règles… ou apprendre d’exemples ?', 'p1-1')}
<p class="lead">Le besoin B2 : proposer automatiquement la catégorie d’une dépense. Il y a deux façons de s’y prendre, et elles ne produisent pas les mêmes projets.</p>
<div class="grid2">
  ${card(COL[2], 'Programmer des règles', '<p><code>si le commerçant contient « SNCF » → Transport</code><br><code>si le commerçant contient « Ibis » → Hébergement</code><br>… 412 règles plus tard.</p><p style="margin-top:4pt"><b>Prévisible et explicable</b>, mais chaque règle est écrite et maintenue à la main. Le système ne sait rien de ce qu’on ne lui a pas dit.</p>')}
  ${card(M, 'Apprendre à partir d’exemples', '<p>50 000 dépenses déjà classées par les comptables.<br><code>Trainline 34,50 €</code> → <i>Transport · confiance 92 %</i><br><code>Brasserie, 19h40</code> → <i>Repas · confiance 71 %</i></p><p style="margin-top:4pt"><b>Généralise aux cas nouveaux</b>, avec un niveau de confiance. Mais il peut se tromper, et il faut des exemples en quantité et en qualité.</p>')}
</div>
${box('retenir', 'Définition de travail', '<p>Une IA « moderne » est un système qui <b>apprend à partir de données</b> à produire une prédiction ou un contenu. Elle ne suit pas des règles écrites : elle généralise… et peut donc se tromper.</p>')}

<h3>Quatre termes, des poupées russes</h3>
${fig(nested, 'Chaque terme est un cas particulier du précédent. Utilisez le plus précis : il change le projet, les données et les coûts.')}
${box('piege', 'Piège', '<p>Quand quelqu’un dit « on va faire de l’IA », demandez : <b>quel type de modèle, apprenant de quelles données, pour répondre à quelle question ?</b> Si personne ne sait répondre, le projet n’est pas prêt.</p>')}
</section>

<section style="--m:${M}">
${sec('1.2', 'Deux moments dans la vie d’un modèle', 'p1-2')}
<p>Comprendre cette distinction évite la moitié des malentendus avec l’équipe data.</p>
${flow(M, [
  ['1 · Entraînement', ['Données historiques et leurs « bonnes réponses »', 'Le modèle ajuste ses paramètres', 'Coûteux, ponctuel, fait par l’équipe data']],
  ['2 · Inférence', ['Une nouvelle donnée arrive (une dépense)', 'Le modèle renvoie une prédiction et un score de confiance', 'Rapide, à chaque usage, payé à la requête ou au serveur']],
  ['3 · Surveillance', ['Le monde change, le modèle non', 'On mesure la qualité en production', 'On ré-entraîne quand la qualité dérive']],
])}
<div class="grid3">
  ${card(COL[2], 'Il ne sait que ce qu’il a vu', '<p>Un nouveau type de dépense, un nouveau pays, un nouveau format de ticket : sans exemples, il devine.</p>')}
  ${card(COL[5], 'Il répond toujours', '<p>Même quand il ne sait pas. D’où l’importance du <b>score de confiance</b> et de la règle qui décide quoi en faire.</p>')}
  ${card(COL[4], 'Il vieillit', '<p>Les usages évoluent et les données dérivent. Une feature IA n’est jamais « terminée » : elle s’exploite.</p>')}
</div>
${box('po', 'Décision du PO', '<p>Le PO ne choisit pas l’algorithme. Il décide <b>quelle erreur est acceptable</b>, <b>ce que fait le produit quand le modèle doute</b> et <b>qui paie le ré-entraînement</b>. Ces trois décisions se prennent avant le premier sprint.</p>')}

${sec('1.3', 'Huit familles de modèles, huit questions', 'p1-3')}
<p>On ne choisit pas « une IA » : on choisit la <b>question</b> à laquelle on veut une réponse. Dans 90 % des cas, une de ces huit familles convient.</p>
${table(
  ['Famille', 'La question posée', 'Exemples généraux', 'Dans Spendo', 'Ce que le PO doit demander'],
  [
    ['Classer', 'Dans quelle case ?', 'Anti-spam, tri des demandes, scoring de crédit', 'B2 · catégorie de dépense', 'Combien d’exemples par classe ? Que coûte une mauvaise case ?'],
    ['Prévoir un nombre', 'Combien, quand ?', 'Ventes du mois, délai de livraison, risque de départ', 'B7 · budget du trimestre', 'Quelle marge d’erreur tolérée, à quel horizon ?'],
    ['Détecter l’inhabituel', 'Qu’est-ce qui sort de l’ordinaire ?', 'Fraude à la carte, panne machine, intrusion réseau', 'B3 · notes suspectes', 'Quel taux de fausses alertes la charge de contrôle supporte-t-elle ?'],
    ['Regrouper', 'Qui se ressemble ?', 'Segments clients, thèmes dans des verbatims', 'Profils de voyageurs', 'Que fait-on d’un groupe une fois trouvé ?'],
    ['Recommander', 'Quoi proposer à qui ?', 'Produits, contenus, prochaine action commerciale', 'Hôtel conforme à la politique', 'Quel indicateur prouve la valeur : clics ou panier moyen ?'],
    ['Voir et lire', 'Que contient ce document ?', 'Lecture de factures, contrôle qualité visuel', 'B1 · lire le ticket photo', 'Quels champs, quel taux de reprise manuelle ?'],
    ['Comprendre le texte', 'De quoi parle ce message ?', 'Sentiment, extraction d’entités, routage d’e-mails', 'Router les tickets support', 'Quelles catégories, validées par qui ?'],
    ['Générer', 'Écris, résume, réponds', 'Assistant conversationnel, rédaction, synthèse', 'B4 assistant · B8 résumé', 'Sur quelles sources ? Que fait-il s’il ne sait pas ?'],
  ],
  { widths: ['13%', '16%', '24%', '17%', '30%'] },
)}
${box('astuce', 'Astuce', '<p>Pour chaque idée du backlog, finissez la phrase : « <b>L’IA doit répondre à la question…</b> ». Si vous ne trouvez pas de question claire, c’est le besoin qui n’est pas clair, pas l’IA qui manque.</p>')}
</section>

<section style="--m:${M}">
${sec('1.4', 'Comment « pense » un LLM : il prédit le mot suivant', 'p1-4')}
<p>ChatGPT, Mistral, Claude, Gemini et leurs équivalents fonctionnent tous de la même façon : un <b>token</b> (un morceau de mot) après l’autre, en choisissant le suivant parmi des candidats pondérés par leur probabilité.</p>
${table(
  ['Début de phrase', 'Candidats suivants (probabilité)', 'Choix'],
  [
    ['« Le déjeuner client du 12 mars… »', 'est (46 %) · a (21 %) · sera (17 %) · coûte (16 %)', 'est'],
    ['« … est remboursable… »', 'remboursable (38 %) · plafonné (27 %) · refusé (20 %) · délicieux (15 %)', 'remboursable'],
    ['« … dans la limite de… »', '45 € (38 %) · 30 € (30 %) · votre contrat (20 %) · mars (12 %)', '45 €'],
  ],
  { tight: true, widths: ['30%', '55%', '15%'] },
)}
<p>La phrase finale est fluide, plausible, sûre d’elle. Mais d’où vient « 45 € » ? <b>De nulle part</b> : c’est la suite la plus probable, pas un fait vérifié. C’est la racine des hallucinations (partie 2).</p>
<div class="grid2">
  ${card(COL[2], 'Il prédit, il ne sait pas', '<p>Il produit la suite la plus probable apprise sur des milliards de textes. Le vrai et le plausible se ressemblent.</p>')}
  ${card(COL[5], 'La température', '<p>Basse : réponses stables et prévisibles (pour un assistant sur la politique voyage). Haute : plus de variété, plus de dérapages (pour trouver des idées de noms).</p>')}
</div>

<h3>Les notions à connaître, en une phrase chacune</h3>
${table(
  ['Notion', 'Définition pour un PO', 'Conséquence produit'],
  [
    ['Token', 'Morceau de mot, unité de calcul et de facturation. En français, un mot vaut environ 1,5 à 2 tokens.', 'Le coût et la latence croissent avec la taille de ce qu’on envoie et de ce qu’on reçoit.'],
    ['Fenêtre de contexte', 'La quantité de texte que le modèle peut « avoir sous les yeux » en une fois (consigne, documents, historique).', 'Elle borne ce qu’on peut lui donner. Plus on en met, plus c’est cher et plus il peut manquer l’essentiel.'],
    ['Prompt', 'La consigne donnée au modèle, avec son contexte et ses exemples.', 'C’est du code de produit : il se versionne, se teste, se relit.'],
    ['RAG', 'Génération augmentée par recherche : on retrouve les bons passages de vos documents et on les donne au modèle pour qu’il réponde à partir d’eux.', 'Réponses fondées sur vos sources, citables, mises à jour sans ré-entraîner. Qualité = qualité de la recherche et des documents.'],
    ['Fine-tuning', 'Ré-entraînement partiel d’un modèle sur vos exemples pour fixer un style ou une tâche étroite.', 'Utile pour un format ou un ton constants. Peu adapté pour « connaître vos faits », qui changent.'],
    ['Multimodal', 'Un modèle qui lit ou produit texte, image, son.', 'B1 : lire directement la photo du ticket, sans OCR séparé.'],
    ['Modèle de raisonnement', 'Variante qui « réfléchit » plus longtemps avant de répondre.', 'Meilleur sur les problèmes complexes, mais plus lent et plus cher. Pas nécessaire pour classer un ticket.'],
    ['Agent', 'Un LLM qui peut appeler des outils (rechercher, lire une base, écrire) et enchaîner plusieurs étapes.', 'Plus de puissance, plus de risques : droits d’accès, actions irréversibles, boucles. Autonomie à doser (partie 4).'],
    ['Appel de fonction / MCP', 'Façon standard de donner à un modèle accès à vos outils et à vos données.', 'Le périmètre des outils exposés est une décision de sécurité autant que de produit.'],
  ],
  { widths: ['16%', '44%', '40%'] },
)}

<h3>Prompt, RAG ou fine-tuning ?</h3>
${table(
  ['Besoin', 'Prompt seul', 'RAG', 'Fine-tuning'],
  [
    ['Reformuler, résumer, classer avec des consignes claires', '<b>Oui</b>, point de départ', 'Inutile', 'Rarement'],
    ['Répondre à partir de documents qui changent (politiques, FAQ)', 'Non : il inventera', '<b>Oui</b>', 'Non'],
    ['Imposer un format ou un ton très stable à grande échelle', 'Souvent suffisant', 'Non', '<b>Oui</b> si le prompt ne suffit plus'],
    ['Tâche étroite, énorme volume, coût par requête à réduire', 'Cher à l’échelle', 'Selon le cas', '<b>Oui</b>, ou petit modèle dédié'],
    ['Citer ses sources, dire « je ne sais pas »', 'Fragile', '<b>Oui</b>, avec seuil de pertinence', 'Non'],
  ],
  { tight: true, widths: ['40%', '20%', '20%', '20%'] },
)}
${box('retenir', 'Règle de pouce', '<p>On commence par <b>prompt + exemples</b>, on ajoute du <b>RAG</b> dès que la réponse dépend de vos documents, et on ne pense au <b>fine-tuning</b> qu’après avoir mesuré que les deux premiers ne suffisent pas.</p>')}

${sec('1.5', 'IA prédictive ou IA générative : deux projets très différents', 'p1-5')}
${table(
  ['', 'Prédictive (ML « classique »)', 'Générative (LLM)'],
  [
    ['Ce qu’elle produit', 'Une étiquette, un score, un nombre', 'Du texte, une image, du code, un plan'],
    ['Ce qu’il faut avoir', 'Vos données historiques, souvent étiquetées', 'Un modèle déjà entraîné + vos documents et vos consignes'],
    ['Le travail principal', 'Entraîner, puis ré-entraîner un modèle', 'Appeler une API, écrire des prompts, brancher des sources'],
    ['Mesurer la qualité', 'Métriques nettes : précision, rappel, erreur moyenne', 'Plus subjectif : grilles, relecture, jeux de tests'],
    ['Coût', 'Surtout au départ : données, entraînement', 'Surtout à l’usage : on paie chaque requête'],
    ['Risque typique', 'Erreur de classement, biais des données', 'Hallucination, fuite de données, injection de consignes'],
  ],
  { widths: ['20%', '40%', '40%'] },
)}
${box('astuce', 'Astuce', '<p>Le bon outil dépend de la sortie attendue. Un LLM peut <b>classer</b>… mais un petit modèle dédié sera souvent plus fiable, plus rapide et moins cher. Ne laissez pas l’effet de mode choisir à votre place.</p>')}
</section>

<section style="--m:${M}">
${sec('1.6', 'Des cas d’usage qui tournent déjà en production', 'p1-6')}
<p>Chaque fois, le cœur du travail produit n’est pas le modèle : <b>c’est la décision autour</b>.</p>
${table(
  ['Cas d’usage', 'Famille', 'La décision du PO'],
  [
    ['Bloquer les paiements frauduleux', 'Détecter l’inhabituel', 'Bloquer à tort un client sur 500, ou laisser passer une fraude ?'],
    ['« Vous aimerez aussi »', 'Recommander', 'Quel indicateur prouve la valeur : les clics ou le panier moyen ?'],
    ['Lire les déclarations de sinistre', 'Voir et lire + texte', 'Quels champs, et quel taux de reprise manuelle est acceptable ?'],
    ['Anticiper les résiliations', 'Classer', 'Que fait-on concrètement d’un client « à risque » ?'],
    ['Assistant de réponse aux usagers (service public)', 'Générer sur documents', 'Quand l’assistant passe-t-il la main à un agent humain ?'],
    ['Prévoir les volumes de colis', 'Prévoir un nombre', 'À quel horizon, avec quelle marge d’erreur tolérée ?'],
  ],
  { widths: ['32%', '20%', '48%'] },
)}

<h3>Exercice : rangez le backlog de Spendo</h3>
<p>Pour chacune des dix demandes B1 à B10 (page « Le fil rouge »), choisissez la famille de modèles qui répond à la question, ou notez « pas besoin d’IA ». Deux minutes, individuellement, avant de lire le corrigé.</p>
<p class="small muted"><b>Corrigé.</b> Voir et lire : B1. Classer : B2. Détecter l’inhabituel : B3. Générer sur documents (RAG) : B4. Prévoir un nombre : B7. Générer : B8 (mais un rapport standard suffit peut-être). Comprendre le texte : B10 (un service de traduction existe). <b>Pas d’IA</b> : B5 (intégration), B6 (standard SSO), B9 (une règle de montant).</p>

${retenir([
  '<b>Apprendre plutôt que programmer</b> : le modèle généralise à partir d’exemples. Il est utile… et faillible.',
  '<b>Une famille = une question</b> : classer, prévoir, détecter, regrouper, recommander, lire, comprendre, générer.',
  '<b>Un modèle apprend sur le passé et vieillit</b> : il se surveille en production.',
  '<b>Un LLM prédit, il ne sait pas</b> : plausible n’est pas vrai. Pour parler de vos règles, donnez-lui vos documents (RAG).',
  '<b>« Pas d’IA » est une option</b> : une règle simple ou une intégration règle souvent le problème mieux et moins cher.',
])}
</section>
`;
