import { COL, AUTEUR, EMAIL, LINKEDIN, GITHUB, TEL, ANNEE, VERSION, box, sec, table, card } from '../lib.mjs';

const GLOSS = [
  ['Agent', 'LLM capable d’appeler des outils et d’enchaîner plusieurs étapes pour atteindre un objectif.'],
  ['AI Act', 'Règlement européen sur l’IA, qui classe les usages par niveau de risque.'],
  ['AIPD', 'Analyse d’impact relative à la protection des données, requise pour certains traitements à risque.'],
  ['Algorithme', 'Suite d’instructions. En ML, la méthode qui permet au modèle d’apprendre.'],
  ['Annotation', 'Fait d’associer la « bonne réponse » à une donnée, pour entraîner ou tester un modèle.'],
  ['API', 'Interface qui permet à un logiciel d’en appeler un autre, par exemple un modèle d’un fournisseur.'],
  ['Benchmark', 'Jeu d’épreuves standardisé pour comparer des modèles. Il ne remplace jamais un test sur vos propres données.'],
  ['Biais', 'Écart systématique du modèle, souvent hérité des données ou des décisions passées.'],
  ['Boucle de rétroaction', 'Mécanisme où les sorties du modèle influencent les données futures et renforcent son erreur.'],
  ['Chaîne de pensée / raisonnement', 'Étapes intermédiaires générées par un modèle avant sa réponse finale.'],
  ['Classification', 'Tâche qui consiste à ranger une donnée dans une catégorie.'],
  ['Confiance (score de)', 'Le degré de certitude que le modèle associe à sa réponse. À calibrer, jamais à prendre au pied de la lettre.'],
  ['Dérive (drift)', 'Dégradation des performances quand les données de production s’éloignent de celles de l’entraînement.'],
  ['Deep learning', 'Apprentissage par réseaux de neurones profonds.'],
  ['DoD / DoR', 'Definition of Done / of Ready : critères de « fini » et de « prêt à démarrer ».'],
  ['Embedding', 'Représentation numérique d’un texte ou d’une image qui permet de mesurer la ressemblance.'],
  ['Entraînement', 'Phase où le modèle ajuste ses paramètres à partir d’exemples.'],
  ['Exactitude (accuracy)', 'Part de réponses justes, toutes classes confondues.'],
  ['Faux négatif / faux positif', 'Cas manqué / fausse alerte.'],
  ['Fenêtre de contexte', 'Quantité de texte qu’un LLM peut traiter en une fois.'],
  ['Fine-tuning', 'Ré-entraînement partiel d’un modèle sur des exemples spécifiques.'],
  ['Garde-fou (guardrail)', 'Contrôle qui limite ce que le système peut faire ou dire.'],
  ['Golden set', 'Jeu de test scellé, utilisé uniquement pour juger.'],
  ['Hallucination', 'Réponse plausible mais inventée ou fausse, produite avec aplomb.'],
  ['Human in the loop', 'Un humain valide, corrige ou supervise les décisions du système.'],
  ['IA générative', 'Modèles qui produisent du contenu nouveau : texte, image, code, son.'],
  ['Inférence', 'Utilisation du modèle entraîné pour produire une réponse.'],
  ['Injection de prompt', 'Texte malveillant ou piégé qui détourne les consignes d’un LLM.'],
  ['Jailbreak', 'Technique pour contourner les protections d’un modèle et lui faire produire ce qui est interdit.'],
  ['Jeu d’entraînement / de test / de validation', 'Les trois parts des données : apprendre, régler, juger.'],
  ['JSON / sortie structurée', 'Format de sortie imposé au modèle pour être exploité par un programme.'],
  ['Latence', 'Temps de réponse du système.'],
  ['LLM', 'Grand modèle de langage : modèle de génération de texte entraîné sur de très grands corpus.'],
  ['Machine learning', 'Apprentissage automatique à partir d’exemples.'],
  ['MCP', 'Protocole standard pour connecter un modèle à des outils et des sources de données.'],
  ['MLOps', 'Pratiques pour déployer, surveiller et mettre à jour des modèles en production.'],
  ['Modèle', 'Le programme obtenu après l’entraînement, qui produit des prédictions.'],
  ['Modèle de fondation', 'Grand modèle généraliste, adaptable à de nombreuses tâches.'],
  ['Multimodal', 'Capable de traiter plusieurs types de données : texte, image, son.'],
  ['Open weights', 'Modèle dont les paramètres sont publiés, utilisable et hébergeable soi-même selon sa licence.'],
  ['OCR', 'Reconnaissance optique de caractères : lire du texte dans une image.'],
  ['Overfitting', 'Le modèle « apprend par cœur » ses exemples et généralise mal.'],
  ['Paramètres', 'Valeurs internes d’un modèle, ajustées pendant l’entraînement.'],
  ['POC / pilote', 'Preuve de concept, puis déploiement limité à quelques utilisateurs.'],
  ['Précision', 'Parmi les alertes du modèle, la part de bonnes.'],
  ['Prompt', 'La consigne donnée à un modèle génératif.'],
  ['Pseudonymisation', 'Remplacement des identifiants directs par des pseudonymes.'],
  ['RAG', 'Génération augmentée par recherche : le modèle répond à partir de passages retrouvés dans vos documents.'],
  ['Rappel', 'Parmi les cas à trouver, la part trouvée.'],
  ['Red teaming', 'Attaquer volontairement son système pour en trouver les failles.'],
  ['Régression (tâche)', 'Prévoir un nombre. À ne pas confondre avec une régression de version, qui est une dégradation.'],
  ['Ré-entraînement', 'Nouvel entraînement pour intégrer de nouvelles données ou corriger une dérive.'],
  ['RGPD', 'Règlement européen sur la protection des données personnelles.'],
  ['Seuil', 'Valeur au-delà de laquelle le système déclenche une action ou une alerte.'],
  ['Spike', 'Courte étude bornée dans le temps dont le livrable est une décision.'],
  ['Température', 'Réglage qui rend les réponses d’un LLM plus stables ou plus variées.'],
  ['Token', 'Morceau de mot : unité de traitement et de facturation d’un LLM.'],
  ['Transfer learning', 'Réutiliser un modèle entraîné sur une tâche pour en résoudre une autre.'],
  ['Vector store', 'Base qui stocke des embeddings pour retrouver rapidement des passages ressemblants.'],
  ['Zero-shot / few-shot', 'Demander une tâche sans exemple, ou avec quelques exemples dans le prompt.'],
];

const RES = [
  [COL[2], 'Régulation et conformité', [
    ['CNIL', 'Fiches pratiques « intelligence artificielle » et RGPD : cnil.fr, rubrique Intelligence artificielle'],
    ['Règlement (UE) 2024/1689 (AI Act)', 'Texte officiel sur eur-lex.europa.eu ; page de l’AI Office sur digital-strategy.ec.europa.eu'],
    ['NIST AI Risk Management Framework', 'Cadre de gestion des risques de l’IA : nist.gov/itl/ai-risk-management-framework'],
    ['ISO/IEC 42001', 'Norme de système de management de l’IA'],
  ]],
  [COL[4], 'Produit et UX de l’IA', [
    ['People + AI Guidebook (Google PAIR)', 'Principes et schémas de conception pour les produits d’IA : pair.withgoogle.com/guidebook'],
    ['Guidelines for Human-AI Interaction (Microsoft Research)', 'Dix-huit lignes directrices d’interaction avec l’IA'],
    ['Shape of AI', 'Recueil de motifs d’interface pour les produits d’IA : shapeof.ai'],
  ]],
  [COL[1], 'Comprendre et construire', [
    ['Chip Huyen · Designing Machine Learning Systems (O’Reilly)', 'Concevoir, mettre en production et surveiller des systèmes de ML'],
    ['Chip Huyen · AI Engineering (O’Reilly)', 'Construire des applications sur des modèles de fondation'],
    ['Andrew Ng · AI for Everyone (Coursera)', 'Culture IA non technique, accessible aux décideurs'],
    ['Google · Machine Learning Crash Course', 'Cours gratuit pour comprendre les bases du ML'],
  ]],
  [COL[7], 'Sécurité et évaluation', [
    ['OWASP Top 10 for LLM Applications', 'Les principaux risques des applications à base de LLM : owasp.org'],
    ['Guides de prompting des fournisseurs de modèles', 'Les documentations officielles des principaux fournisseurs, à jour de leurs modèles'],
    ['Hugging Face · cours et documentation', 'Pour explorer les modèles ouverts et les jeux de données : huggingface.co'],
  ]],
];

export const p8 = (portrait) => `
<section class="np" id="glossaire" style="--m:${COL[0]}">
  <div class="eyebrow">Annexe A</div>
  <h1 class="disp" style="font-size:26pt;font-weight:800;letter-spacing:-.02em;margin:2pt 0 4pt">Glossaire de ${GLOSS.length} termes</h1>
  <p class="lead">Le vocabulaire de l’IA, expliqué pour un Product Owner. Un terme que vous ne savez pas définir à un collègue est un terme sur lequel vous allez prendre une mauvaise décision.</p>
  <div style="column-count:2;column-gap:16pt;font-size:8.5pt;line-height:1.42">
    ${GLOSS.map(([t, d]) => `<p style="break-inside:avoid;margin:0 0 5pt"><b style="color:${COL[1]}">${t}.</b> ${d}</p>`).join('')}
  </div>
</section>

<section class="np" id="ressources" style="--m:${COL[0]}">
  <div class="eyebrow">Annexe B</div>
  <h1 class="disp" style="font-size:26pt;font-weight:800;letter-spacing:-.02em;margin:2pt 0 4pt">Ressources pour aller plus loin</h1>
  <p class="small muted">Une sélection courte de sources solides. Les titres sont stables ; les adresses précises des pages peuvent évoluer.</p>
  ${RES.map(([c, t, items]) => `<h3 style="--m:${c}">${t}</h3>${table(['Ressource', 'Pourquoi la lire'], items, { tight: true, widths: ['36%', '64%'] }).replace('<thead>', `<thead style="--m:${c}">`)}`).join('')}
  ${box('dated', 'Veille', '<p>Le paysage évolue chaque trimestre : modèles, prix, calendrier réglementaire. Prévoyez <b>une demi-heure par mois</b> de veille et rejouez vos jeux de test à chaque changement de modèle.</p>')}
</section>

<section class="np" id="auteur" style="--m:${COL[0]}">
  <div class="eyebrow">Annexe C</div>
  <h1 class="disp" style="font-size:26pt;font-weight:800;letter-spacing:-.02em;margin:2pt 0 10pt">À propos de l’auteur</h1>
  <div style="display:flex;gap:16pt;align-items:center;margin:4pt 0 12pt">
    <img src="${portrait}" alt="${AUTEUR}" style="width:92pt;height:92pt;border-radius:99pt;object-fit:cover;object-position:50% 20%;box-shadow:0 0 0 3pt #fff,0 0 0 5.5pt ${COL[3]}">
    <div>
      <div class="disp" style="font-size:21pt;font-weight:800;line-height:1.05">${AUTEUR}</div>
      <div style="font-size:11pt;color:#414C63;margin-top:3pt">Expert IA &amp; ingénierie logicielle</div>
      <div style="font-size:9pt;color:#76819A;margin-top:2pt">CEO de National Quantum (IT &amp; IA) · Ingénieur IT et doctorant en IA</div>
    </div>
  </div>
  <p>Développeur senior (Java, Python) depuis dix-huit ans, chercheur et enseignant universitaire, consultant en transformation numérique, je forme depuis huit ans des équipes de développement, de produit et de gestion de projet : <b>plus de 250 formations</b> pour <b>plus de 60 entreprises</b> et environ <b>3 000 participants</b>.</p>
  <p>Mon approche : des exemples concrets, des exercices individuels, des modèles réutilisables dès le lendemain, et une honnêteté constante sur ce que l’IA ne sait pas faire.</p>
  <div class="grid2" style="margin-top:12pt">
    ${card(COL[3], 'Me contacter', `<p style="font-size:9.6pt;line-height:1.7"><b>Courriel</b> · <a href="mailto:${EMAIL}" style="color:${COL[3]};font-weight:700;text-decoration:none">${EMAIL}</a><br><b>LinkedIn</b> · <a href="${LINKEDIN}" style="color:${COL[3]};font-weight:700;text-decoration:none">${LINKEDIN.replace('https://www.', '')}</a><br><b>GitHub</b> · <a href="${GITHUB}" style="color:${COL[3]};font-weight:700;text-decoration:none">${GITHUB.replace('https://', '')}</a>${TEL ? `<br><b>WhatsApp</b> · <a href="https://wa.me/${TEL.replace(/\D/g, '')}" style="color:${COL[3]};font-weight:700;text-decoration:none">${TEL}</a>` : ''}</p>`)}
    ${card(COL[4], 'Vos retours m’intéressent', '<p style="font-size:9.3pt">Une question sur ce guide ? Une story IA que vous voulez faire relire ? Un retour d’expérience six mois après la formation ? Écrivez-moi. Les meilleurs retours nourrissent la prochaine édition de ce guide.</p>')}
  </div>
  ${box('retenir', 'Pour aller plus loin ensemble', '<p>Accompagnement de votre équipe sur un cas réel (cadrage, jeu de test, revue de stories), formations sur mesure pour Product Owners, chefs de projet et développeurs, ateliers de priorisation de backlog : contactez-moi par courriel ou LinkedIn.</p>')}
  <div class="box note" style="margin-top:14pt">
    <span class="t">Droits d’auteur et mentions</span>
    <p style="margin:0 0 5pt"><b>© ${ANNEE} ${AUTEUR}. Tous droits réservés.</b></p>
    <p style="margin:0 0 5pt">Ce guide est offert aux participants de la formation « IA pour Product Owner » pour leur usage personnel et professionnel. Toute reproduction, diffusion ou réutilisation, en tout ou en partie, en dehors de ce cadre, est interdite sans l’autorisation écrite préalable de l’auteur.</p>
    <p style="margin:0 0 5pt">Les modèles à remplir (partie 7) peuvent être copiés et adaptés pour votre usage interne. Les marques citées appartiennent à leurs titulaires. Spendo, ses clients, ses personnes et ses chiffres sont fictifs.</p>
    <p style="margin:0">Les informations techniques, tarifaires et réglementaires sont à jour en décembre ${ANNEE}, sans valeur de conseil juridique : faites valider les points de conformité par votre DPO ou votre conseil juridique. ${VERSION}.</p>
  </div>
</section>
`;
