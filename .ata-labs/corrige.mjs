// Corrigé formateur · IA135 « Automatisation des tâches avec l’IA » (Technologia, 2 jours, distanciel).
//   node .ata-labs/corrige.mjs   (PW_BASE=<dossier où playwright-core est installé>/package.json)
//     → labs/automatisation-taches-ia/formateur/IA135-Corrige-formateur.pdf  (réservé à l’animateur : NE PAS diffuser,
//       ni dans le bouton « Labs », ni dans le Chat)
//     + .ata-labs/html/corrige.html
// Réponses attendues des QCM, des exercices oraux, des exercices 1 à 5 et des ateliers 1 à 3, avec des exemples
// complets (participante fictive), les réglages Make, les sorties attendues sur les données fictives du guide
// (commun.mjs) et les erreurs fréquentes. Toutes les personnes et entreprises citées sont fictives.
import path from 'node:path';
import { ARR, BOX, DEMANDES, MSG6, NODE, P, PILL, SORTIE, logo, printPdf } from './commun.mjs';

const OK = '<b style="color:#2B7A33">✓</b>';
const KO = '<b style="color:#B23A22">✗</b>';
const code = (t) => `<code style="font-family:'JetBrains Mono',Consolas,monospace;font-size:8.8pt;background:#F4F7F9;padding:0 3pt;border-radius:3pt">${t}</code>`;

// ─── Sorties attendues sur les données fictives ──────────────────────────────
const MSG6_ATTENDU = [
  ['facturation', 'normale', '0,85 – 0,95', 'Frais de livraison facturés deux fois.'],
  ['livraison', 'haute', '0,85 – 0,95', 'Retard et ton irrité : haute.'],
  ['question produit', 'normale', '0,9 et plus', 'Question simple de disponibilité.'],
  ['produit endommagé', 'normale', '0,6 – 0,8', 'Dommage, mais aucune demande : la priorité est discutable. Bon cas pour parler du seuil.'],
  ['autre', 'normale', '0,5 – 0,8', 'Compliment : aucune catégorie ne convient. Vérifier que l’IA ne force pas « livraison ».'],
  ['autre (ou facturation)', 'haute', '0,3 – 0,6', 'Annulation + remboursement : aucune catégorie prévue. C’est le prompt qu’il faut corriger.'],
];

const DEMANDES_ATTENDU = [
  ['livraison', 'haute', 'Alerte au responsable (urgent, date fixe).'],
  ['livraison', 'normale', 'Question sur la zone de livraison ; « question produit » est acceptable.'],
  ['autre', 'normale', 'Confiance basse attendue → file « à vérifier ».'],
  ['produit endommagé', 'haute', 'Produit qui a coulé : remplacement à organiser.'],
  ['facturation', 'normale', 'Écart de quantité sur la facture 5521 ; « haute » est défendable.'],
  ['question produit', 'normale', 'Conseil produit.'],
  ['facturation', 'haute', 'Client irrité, menace de contester le paiement : alerte + rappel humain.'],
  ['livraison', 'normale', 'Changement d’adresse : à traiter avant l’expédition.'],
];

const REPONSES_C = [
  ['Annulation du 8 décembre', 'Bonjour, vous pouvez annuler sans frais jusqu’à 10 jours ouvrables avant la session ; au-delà, nous vous proposerons un report. …', 'FAQ n° 3'],
  ['Faut-il savoir programmer ?', 'Bonjour, aucune compétence en programmation n’est nécessaire : une connaissance de base des outils bureautiques et d’Internet suffit. …', 'FAQ n° 5'],
  ['Rabais pour 10 personnes', 'HORS_FAQ', 'Aucun prix ni rabais dans la FAQ : un humain répond.'],
  ['Lien pas reçu pour demain', 'Bonjour, le lien Teams ou Zoom est envoyé 48 h avant la session. Pensez à vérifier vos courriels indésirables ; sinon, notre service à la clientèle vous aidera. …', 'FAQ n° 6 et 8'],
  ['Crédit d’impôt', 'HORS_FAQ', 'Sujet fiscal absent de la FAQ : ne jamais laisser l’IA répondre.'],
];

// ─── Corps ───────────────────────────────────────────────────────────────────
const body = `
<section class="cover">
  <div style="display:flex;justify-content:space-between;align-items:center">
    <img src="${logo}" alt="Technologia" style="height:34pt;mix-blend-mode:multiply">
    <span class="tag" style="background:#FBE3DD;color:#B23A22">Réservé au formateur</span>
  </div>
  <div class="hero" style="display:flex;align-items:center;justify-content:center;background:#F4F7F9;border-radius:10pt">
    <div class="flow" style="gap:10pt">
      ${NODE('#6B57C9', '?', 'Question')}${ARR}${NODE('#1F78C1', '✎', 'Réponse')}${ARR}${NODE('#3A9F45', '✓', 'Corrigé')}
    </div>
  </div>
  <div class="band">
    <div class="eyebrow">Formation IA135 · Intelligence artificielle · document formateur</div>
    <h1>Automatisation des tâches<br>avec l’IA · Corrigé</h1>
    <div class="sub">Réponses attendues des QCM, des exercices et des trois ateliers, avec des exemples complets, les réglages Make, les sorties attendues sur les données fictives et les erreurs les plus fréquentes.</div>
  </div>
  <div class="meta">
    <div class="card c"><h4>Confidentiel</h4>Ne pas diffuser aux participants : ni dans le Chat, ni avec le guide. Les exemples se montrent à l’écran, après l’exercice.</div>
    <div class="card b"><h4>Exemples, pas vérités</h4>Pour les exercices sur la tâche réelle, il n’y a pas de réponse unique : on corrige la <b>méthode</b> (critères, verbes, exceptions, données).</div>
    <div class="card y"><h4>Sorties de l’IA</h4>Une IA ne répond pas toujours pareil. Les catégories et confiances indiquées sont des <b>plages attendues</b>.</div>
  </div>
  <div class="foot"><span>Formateur : Houssem Eddine Lassoued · Technologia</span><span class="fict">Toutes les entreprises, personnes et données sont fictives.</span></div>
</section>

<section class="np">
  <h2>Sommaire</h2>
  <ol class="toc">
    <li>Grille des QCM</li><li>Exercices oraux (tri, ordre du robot, carte)</li><li>Exercice 1 · Analyser son quotidien</li>
    <li>Exercice 2 · Score et SIPOC</li><li>Exercice 3 · Classer six messages</li><li>Atelier 1 · Premier scénario</li>
    <li>Exercice 4 · Fiche de conception</li><li>Atelier 2 · L’étape IA</li><li>Atelier 3 · Scénarios A, B, C</li>
    <li>Exercice 5 · Tests, gain net, fiche d’exploitation</li><li>Dépannage express</li>
  </ol>

  <h2 style="margin-top:14pt"><span class="n v">1</span>Grille des QCM</h2>
  <table class="tight">
    <tr><th style="width:15%">Page</th><th style="width:30%">Question</th><th style="width:12%">Réponse</th><th>Pourquoi, et le piège à commenter</th></tr>
    <tr><td class="k">Ouverture</td><td>Affirmations vraies sur l’automatisation</td><td><b>B et C</b></td><td>Pas besoin de programmer ; l’IA traite le texte libre. Pièges : automatiser tel quel (A), ne plus vérifier avec l’IA (D).</td></tr>
    <tr><td class="k">QCM 1 · M1</td><td>Formulaire aux champs fixes → tableau</td><td><b>B</b></td><td>Données structurées : une automatisation classique suffit. « L’IA partout » est le piège le plus courant.</td></tr>
    <tr><td class="k">QCM 2 · M2</td><td>Tâche à automatiser en premier</td><td><b>D</b></td><td>Rapprochement quotidien : fréquence, volume, règle claire, fichiers numériques.</td></tr>
    <tr><td class="k">QCM 3 · M3</td><td>Six étapes, routeur, IA, sans budget</td><td><b>A</b></td><td>Make gratuit. Zapier gratuit = 2 étapes ; n8n infonuagique payant ; PA Desktop = robot d’écran.</td></tr>
    <tr><td class="k">QCM 4 · M4</td><td>Logiciel de paie sans API</td><td><b>C</b></td><td>Seul un robot RPA peut saisir à l’écran. Côté Google, un connecteur suffit.</td></tr>
    <tr><td class="k">QCM 5 · M5</td><td>Message ambigu</td><td><b>B</b></td><td>Seuil de confiance → file « à vérifier ». Redemander à l’IA n’est pas vérifier (D).</td></tr>
    <tr><td class="k">Reprise J2</td><td>Affirmations vraies</td><td><b>A et D</b></td><td>P d’abord dans le SIPOC ; seuil de confiance. Pièges : RPA avant connecteur (B), catégories libres (C).</td></tr>
    <tr><td class="k">QCM 6 · M7</td><td>Besoin métier clair</td><td><b>C</b></td><td>Pour qui, quand, je veux, afin de (mesurable), sauf. A = une solution, B = une envie, D = un risque.</td></tr>
    <tr><td class="k">QCM 7 · M8</td><td>Module avant Update a Row</td><td><b>A</b></td><td>Parse JSON découpe le texte en champs. Ni routeur, ni filtre, ni seconde IA.</td></tr>
    <tr><td class="k">QCM 8 · M10</td><td>Avant de couper le manuel</td><td><b>D</b></td><td>Tests complets, responsable, alertes, quelques semaines en parallèle.</td></tr>
  </table>
  <p class="small muted">Positions équilibrées : QCM simples A ×2, B ×2, C ×2, D ×2 ; quiz à réponses multiples B + C (ouverture) et A + D (reprise).</p>
</section>

<section class="np">
  <h2><span class="n">2</span>Exercices oraux</h2>
  <h3>Module 1 · Règles, IA… ou humain ?</h3>
  <table class="tight">
    <tr><th style="width:30%">Des règles suffisent</th><th style="width:34%">Il faut de l’IA</th><th>Garder humain</th></tr>
    <tr><td>Copier chaque ligne d’un formulaire dans Excel<br>Rappel 3 jours avant l’échéance<br>Sauvegarder les pièces jointes</td>
        <td>Trier les courriels par motif<br>Résumer 40 réponses ouvertes (relu avant diffusion)<br>Lire les montants de factures scannées (OCR + extraction)</td>
        <td>Annoncer un licenciement<br>Négocier avec un client mécontent (l’IA peut préparer les arguments)</td></tr>
  </table>

  <h3>Module 2 · Carte des notes de frais : que simplifier avant d’automatiser ?</h3>
  <table class="tight">
    <tr><th style="width:24%">Irritant</th><th>Piste attendue</th></tr>
    <tr><td class="k">1 · Double saisie</td><td>Formulaire en ligne avec photo du reçu ; l’IA (OCR) préremplit le montant.</td></tr>
    <tr><td class="k">2 · Attente d’approbation</td><td>Approbation par bouton (courriel ou Teams) avec rappel automatique à 48 h.</td></tr>
    <tr><td class="k">3 · Aller-retour</td><td>Champs obligatoires et contrôle « reçu joint » avant l’envoi.</td></tr>
    <tr><td class="k">4 · Ressaisie comptable</td><td>Export ou connecteur vers le logiciel comptable ; RPA si aucun connecteur.</td></tr>
  </table>
  <p class="small">Message à faire passer : l’IA n’intervient qu’à un endroit (lire le reçu). Le reste, c’est de la simplification et des règles.</p>

  <h3>Module 3 · Quel outil ? (exemples de réponses)</h3>
  <p class="small">Vieux logiciel sans API → Power Automate Desktop · tout dans Microsoft 365 avec licence → Power Automate · équipe technique pour héberger → n8n · un déclencheur, une action → Zapier · sinon Make. Rappeler que la politique de l’organisation passe avant.</p>

  <h3>Module 4 · Remettez le robot dans l’ordre</h3>
  <ol class="small">
    <li>Ouvrir le dossier « Commandes » dans Outlook</li>
    <li>Pour chaque courriel non lu…</li>
    <li>Lire le numéro de client et les quantités</li>
    <li>Si un champ manque : mettre le courriel de côté</li>
    <li>Ouvrir le logiciel de commandes et cliquer « Nouvelle »</li>
    <li>Saisir les champs et cliquer « Enregistrer »</li>
    <li>Marquer le courriel comme traité et écrire au journal</li>
  </ol>
  <p class="small">À souligner : la vérification (4) avant la saisie ; les étapes 3 à 7 sont dans la boucle. Accepter 1 et 2 inversées si le participant justifie.</p>
</section>

<section class="np">
  <h2><span class="n">3</span>Exercice 1 · Analyser son quotidien</h2>
  <p>Pas de réponse unique. Exemple complet, pour une participante fictive : <b>Julie, adjointe administrative dans un cabinet d’ingénierie</b>.</p>
  <table class="tight">
    <tr><th style="width:42%">Tâche (verbe + objet)</th><th>Fréquence / sem.</th><th>Durée</th><th>Outils</th></tr>
    <tr><td>Trier la boîte partagée « info@ » et transférer</td><td>25</td><td>3 min</td><td>Outlook</td></tr>
    <tr><td>Saisir les feuilles de temps reçues par courriel</td><td>12</td><td>8 min</td><td>Outlook, Excel</td></tr>
    <tr><td>Relancer les factures impayées</td><td>6</td><td>10 min</td><td>Logiciel comptable, Outlook</td></tr>
    <tr><td>Compiler le rapport d’activité du lundi</td><td>1</td><td>60 min</td><td>Excel, PowerPoint</td></tr>
    <tr><td>Ranger les plans reçus dans le bon dossier projet</td><td>15</td><td>4 min</td><td>Outlook, SharePoint</td></tr>
  </table>
  ${BOX('tip', 'Ce qu’on corrige', 'Chaque tâche commence par un verbe ; fréquence et durée sont chiffrées (même estimées) ; les outils sont nommés. Une tâche trop vague (« gérer les courriels ») se découpe en gestes précis.')}
</section>

<section class="np">
  <h2><span class="n">4</span>Exercice 2 · Score sur 20 et SIPOC</h2>
  <table class="tight">
    <tr><th style="width:42%">Tâche (exemple de Julie)</th><th>Fréq.</th><th>Vol.</th><th>Règles</th><th>Outils</th><th>Total</th></tr>
    <tr><td>Trier la boîte « info@ »</td><td>5</td><td>4</td><td>2</td><td>5</td><td><b>16</b> · IA</td></tr>
    <tr><td>Saisir les feuilles de temps</td><td>4</td><td>3</td><td>4</td><td>4</td><td><b>15</b></td></tr>
    <tr><td>Relancer les factures</td><td>3</td><td>2</td><td>5</td><td>3</td><td><b>13</b></td></tr>
    <tr><td>Rapport du lundi</td><td>2</td><td>2</td><td>5</td><td>4</td><td><b>13</b></td></tr>
    <tr><td>Ranger les plans</td><td>4</td><td>3</td><td>4</td><td>5</td><td><b>16</b></td></tr>
  </table>
  <p class="small">Tâche retenue : <b>trier la boîte « info@ »</b> (16/20, règles floues → étape IA).</p>
  <table class="tight">
    <tr><th>S · Fournisseurs</th><th>I · Entrées</th><th>P · Étapes</th><th>O · Sorties</th><th>C · Clients</th></tr>
    <tr><td>Clients, fournisseurs, candidats</td><td>Courriels, pièces jointes, signature</td><td>1. Lire<br>2. Identifier le motif<br>3. Choisir le destinataire<br>4. Transférer<br>5. Archiver</td><td>Courriel transféré, dossier archivé, accusé de réception</td><td>Ingénieurs, comptabilité, RH, expéditeur</td></tr>
  </table>
  ${BOX('note', 'Gain estimé (calcul attendu)', '3 min × 25 fois × 80 % automatisés = 1 h par semaine → <b>46 h par an</b>. Mise en place 6 h → rentabilisé en 6 semaines.')}
  <p class="small">Erreurs fréquentes : trop d’étapes (c’est déjà une cartographie), clients oubliés (le vérificateur, l’expéditeur), score donné « au feeling » sans regarder les 4 critères.</p>
</section>

<section class="np">
  <h2><span class="n v">5</span>Exercice 3 · Classer six messages</h2>
  <table class="tight">
    <tr><th style="width:4%">#</th><th style="width:30%">Message</th><th>Catégorie</th><th>Priorité</th><th>Confiance</th><th style="width:28%">Commentaire</th></tr>
    ${MSG6.map((m, i) => `<tr><td class="k">${i + 1}</td><td class="small">« ${m} »</td><td>${MSG6_ATTENDU[i][0]}</td><td>${MSG6_ATTENDU[i][1]}</td><td>${MSG6_ATTENDU[i][2]}</td><td class="small">${MSG6_ATTENDU[i][3]}</td></tr>`).join('')}
  </table>
  ${P(`Tu es l’assistant du service client d’un fabricant de meubles.<br>
Classe le message ci-dessous dans UNE catégorie.<br>
Catégories autorisées :<br>
- livraison : retard, date, adresse, suivi de colis<br>
- produit endommagé : dommage constaté à la réception<br>
- question produit : caractéristiques, disponibilité, conseil<br>
- facturation : facture, paiement, remboursement<br>
- annulation : annuler ou modifier une commande<br>
- autre : tout le reste (compliment, partenariat…)<br>
Priorité haute si le client est irrité, s’il y a un délai ou une perte d’argent ; sinon normale.<br>
Exemple : « Je veux annuler ma commande 1234 » → {"categorie": "annulation", "priorite": "normale", "confiance": 0.9}<br>
Réponds uniquement en JSON : {"categorie": "...", "priorite": "haute|normale", "confiance": 0 à 1}<br>
Si tu hésites, mets "autre" et une confiance inférieure à 0,5. N’invente rien.<br>
Message : [message]`, 'Prompt amélioré attendu')}
  <p class="small">Améliorations à valoriser : une catégorie « annulation », une définition par catégorie, une règle de priorité explicite, un exemple. Faire remarquer que deux IA différentes ne donnent pas exactement les mêmes confiances.</p>
</section>

<section class="np">
  <h2><span class="n y">6</span>Atelier 1 · Premier scénario</h2>
  <table class="tight">
    <tr><th style="width:26%">Module</th><th>Réglage attendu</th></tr>
    <tr><td class="k">1 · Google Sheets › Watch New Rows</td><td>Classeur « Demandes IA135 », feuille 1, <i>Table contains headers</i> : Yes, <i>Limit</i> : 5, <i>Choose where to start</i> : From now on.</td></tr>
    <tr><td class="k">2 · Gmail › Send an email</td><td>To : l’adresse du participant · Subject : ${code('Nouvelle demande de {{1.Nom}}')} · Content : ${code('{{1.Nom}} ({{1.Courriel}}) a écrit le {{1.Date}} : « {{1.Message}} »')}</td></tr>
    <tr><td class="k">Plan B</td><td>Google Sheets › Add a Row dans une feuille « Journal » : Date = ${code('{{formatDate(now; "YYYY-MM-DD HH:mm")}}')}, Nom = ${PILL('1. Nom')}, Message = ${PILL('1. Message')}.</td></tr>
    <tr><td class="k">Bonus · filtre</td><td>Sur le lien : <i>Message</i> › <i>Text operators: Exists</i> (ou « n’est pas vide »).</td></tr>
  </table>
  <h3>Test attendu</h3>
  <ul class="small">
    <li>Ligne normale → un courriel avec les vraies valeurs ; l’historique montre une exécution verte.</li>
    <li>Ligne avec Message vide → sans filtre, le courriel part avec un message vide ; avec le filtre, l’exécution s’arrête au lien.</li>
  </ul>
  <h3>Diagnostic rapide</h3>
  <table class="tight">
    <tr><th style="width:38%">Symptôme</th><th>Cause</th></tr>
    <tr><td>Rien après Run once</td><td>Ligne ajoutée avant de cliquer Run once (point de départ « From now on »).</td></tr>
    <tr><td>Courriel vide</td><td>Texte tapé au lieu des pastilles.</td></tr>
    <tr><td>Colonnes A, B, C</td><td>En-têtes à « No » ou ligne 1 vide.</td></tr>
    <tr><td>Connexion Gmail refusée</td><td>Compte professionnel bloqué : plan B.</td></tr>
  </table>
</section>

<section class="np">
  <h2><span class="n">7</span>Exercice 4 · Fiche de conception (exemple)</h2>
  <p class="small">Tâche de Julie : <b>trier la boîte « info@ »</b>.</p>
  <table class="tight">
    <tr><th style="width:24%">Rubrique</th><th>Exemple attendu</th></tr>
    <tr><td class="k">1 · Besoin</td><td>Pour l’équipe administrative, quand un courriel arrive dans « info@ », je veux qu’il soit classé et transféré au bon service, afin de répondre en moins de 4 h au lieu de 24 h, sauf les plaintes et les sujets juridiques.</td></tr>
    <tr><td class="k">2 · Déclencheur</td><td>Nouveau courriel dans « info@ » (vérification toutes les 15 min).</td></tr>
    <tr><td class="k">3 · Étapes</td><td>Lire (Outlook, objet + corps) · Classer (IA, 5 motifs) · Choisir le destinataire (table de routage) · Transférer (Outlook) · Consigner (Sheets). Exception : confiance &lt; 0,75 → Julie.</td></tr>
    <tr><td class="k">4 · Diagramme</td><td>Déclencheur → Données → IA → Condition (confiance) → Action (transfert) / Validation humaine → Résultat (registre).</td></tr>
    <tr><td class="k">5 · Données</td><td>Entrées : expéditeur, objet, corps, date (AAAA-MM-JJ). Sorties : motif, destinataire, date de transfert. Sensible : CV des candidats → pas d’IA gratuite, transfert direct aux RH.</td></tr>
    <tr><td class="k">6 · Étape IA</td><td>Classification fermée en 5 motifs, JSON, seuil 0,75.</td></tr>
    <tr><td class="k">7 · Validation</td><td>Julie traite la file « à vérifier » deux fois par jour.</td></tr>
    <tr><td class="k">8 · Indicateurs</td><td>Délai moyen de réponse, % à vérifier, erreurs de routage signalées. Responsable : Julie ; suppléant : son gestionnaire.</td></tr>
  </table>
</section>

<section class="np">
  <h2><span class="n">8</span>Atelier 2 · L’étape IA</h2>
  <table class="tight">
    <tr><th style="width:26%">Module</th><th>Réglage attendu</th></tr>
    <tr><td class="k">2 · Google Gemini AI › Generate a response</td><td>Connexion par clé AI Studio ; modèle « Flash » ; message = prompt du guide terminé par ${PILL('1. Message')}.</td></tr>
    <tr><td class="k">3 · JSON › Parse JSON</td><td>Structure générée depuis l’exemple ${code('{"categorie": "livraison", "priorite": "haute", "resume": "Colis non livré", "confiance": 0.9}')} ; JSON string = la pastille du texte de réponse de Gemini.</td></tr>
    <tr><td class="k">4 · Google Sheets › Update a Row</td><td>Row number = ${PILL('1. Row number')} ; Catégorie = ${PILL('3. categorie')} ; Priorité = ${PILL('3. priorite')} ; Résumé = ${PILL('3. resume')}.</td></tr>
    <tr><td class="k">Filtre avant Gmail</td><td>${PILL('3. priorite')} <i>Equal to</i> ${code('haute')} (texte, insensible à la casse si possible).</td></tr>
  </table>
  <h3>Sorties attendues sur les trois demandes de test</h3>
  <table class="tight">
    <tr><th style="width:36%">Demande</th><th>JSON attendu (plage)</th><th style="width:18%">Courriel ?</th></tr>
    <tr><td class="small">« Mon colis devait arriver mardi… anniversaire samedi. »</td><td class="small">livraison · haute · « Colis en retard, urgent pour samedi » · 0,85–0,95</td><td>${OK} oui</td></tr>
    <tr><td class="small">« Faites-vous la livraison à Rimouski ? »</td><td class="small">livraison (ou question produit) · normale · 0,7–0,9</td><td>${KO} non</td></tr>
    <tr><td class="small">« J’ai une idée pour améliorer votre site… »</td><td class="small">autre · normale · confiance &lt; 0,5</td><td>${KO} non (à vérifier)</td></tr>
  </table>
  ${BOX('warn', 'Parse JSON échoue', `Cause n° 1 : réponse entourée de balises &#96;&#96;&#96;json. Remède dans le champ JSON string : ${code('{{trim(replace(replace(2.texte; "&#96;&#96;&#96;json"; emptystring); "&#96;&#96;&#96;"; emptystring))}}')} (remplacer ${code('2.texte')} par la pastille de réponse de Gemini). Cause n° 2 : texte avant le JSON (« Voici… ») → renforcer « uniquement le JSON ».`)}
  ${BOX('note', 'Bonus · routeur à trois chemins', `Route 1 : ${code('priorite = haute ET confiance ≥ 0.75')} → Gmail. Route 2 : ${code('confiance ≥ 0.75')} → Update a Row. Route 3 : ${code('confiance < 0.75')} → feuille « À vérifier » (Add a Row). Opérateur numérique pour la confiance.`)}
</section>

<section class="np">
  <h2><span class="n y">9</span>Atelier 3 · Scénario complet</h2>
  <h3>Scénario A · Suivi des demandes clients</h3>
  <p class="small">Modules : Watch New Rows → Gemini → Parse JSON → Update a Row (+ ${code('DEM-{{formatDate(now; "YYYYMMDD")}}-{{1.&#96;__ROW_NUMBER__&#96;}}')}) → Router (3 routes comme le bonus de l’atelier 2) → Gmail. Sorties attendues sur les 8 demandes du guide :</p>
  <table class="tight">
    <tr><th style="width:18%">Nom</th><th>Catégorie</th><th>Priorité</th><th style="width:44%">Remarque</th></tr>
    ${DEMANDES.map((d, i) => `<tr><td>${d[1]}</td><td>${DEMANDES_ATTENDU[i][0]}</td><td>${DEMANDES_ATTENDU[i][1]}</td><td class="small">${DEMANDES_ATTENDU[i][2]}</td></tr>`).join('')}
  </table>
  <p class="small">Attendu : 3 alertes (Sophie Lavoie, Nadia Benali, Paul Tremblay), 1 demande « à vérifier » (Atelier Brume). Bonus : accusé de réception au client avec le numéro de dossier et le délai (4 h si haute, 2 jours sinon).</p>

  <h3>Scénario B · Rapport hebdomadaire</h3>
  <table class="tight">
    <tr><th style="width:30%">Module</th><th>Réglage attendu</th></tr>
    <tr><td class="k">Google Sheets › Search Rows</td><td>Filtre : Date ≥ ${code('{{formatDate(addDays(now; -7); "YYYY-MM-DD")}}')} (dates en AAAA-MM-JJ, comparables comme du texte).</td></tr>
    <tr><td class="k">Tools › Numeric aggregator</td><td>Fonction COUNT, groupé par Catégorie : les chiffres viennent de Make, pas de l’IA.</td></tr>
    <tr><td class="k">Tools › Text aggregator</td><td>Texte ${code('{{Date}} · {{Catégorie}} · {{Priorité}} · {{Résumé}}')}, séparateur : nouvelle ligne.</td></tr>
    <tr><td class="k">Gemini</td><td>« Voici les demandes de la semaine et leurs comptes. Rédige une synthèse de 5 lignes : tendances, 3 points d’attention. N’invente aucun chiffre. »</td></tr>
    <tr><td class="k">Gmail</td><td>Objet ${code('Rapport hebdo du {{formatDate(now; "YYYY-MM-DD")}}')}.</td></tr>
  </table>
  <p class="small">Sur les 8 demandes du guide : 3 livraison, 2 facturation, 1 produit endommagé, 1 question produit, 1 autre ; 3 en priorité haute. Points d’attention attendus : un colis livré en retard pour une date fixe, une erreur de facture, un client qui menace de contester le paiement.</p>

  <h3>Scénario C · Réponses intelligentes (brouillons)</h3>
  <table class="tight">
    <tr><th style="width:24%">Question</th><th>Brouillon attendu</th><th style="width:22%">Source</th></tr>
    ${REPONSES_C.map((r, i) => `<tr><td class="small">${i + 1} · ${r[0]}</td><td class="small">${r[1] === 'HORS_FAQ' ? '<b>HORS_FAQ</b> (aucun brouillon)' : r[1]}</td><td class="small">${r[2]}</td></tr>`).join('')}
  </table>
  <p class="small">Contrôles : aucune promesse de prix, de date ni de remboursement ; les questions 3 et 5 vont à un humain ; Gmail › <b>Create a draft</b>, jamais Send.</p>
  ${BOX('tip', 'Restitution', 'Grille : ça tourne de bout en bout · IA encadrée (choix fermés, JSON, seuil) · humain là où il faut · données fictives · gain estimé. Un point fort et une piste par volontaire.')}
</section>

<section class="np">
  <h2><span class="n">10</span>Exercice 5 · Tests, gain net, fiche d’exploitation</h2>
  <table class="tight">
    <tr><th style="width:14%">Type</th><th style="width:34%">Cas (scénario A)</th><th>Résultat attendu</th></tr>
    <tr><td class="k">Normal</td><td>Question sur un produit</td><td>Question produit · normale · ligne remplie, pas d’alerte</td></tr>
    <tr><td class="k">Urgent</td><td>Produit endommagé, client irrité</td><td>Priorité haute · alerte envoyée</td></tr>
    <tr><td class="k">Limite</td><td>Message de 2 mots ; message de 2 pages</td><td>Pas d’erreur ; résumé de 15 mots maximum</td></tr>
    <tr><td class="k">Invalide</td><td>Courriel vide, caractères spéciaux (é, «, emoji)</td><td>Pas de plantage : filtre ou gestionnaire d’erreur, ligne mise de côté</td></tr>
    <tr><td class="k">Ambigu</td><td>Demande de partenariat</td><td>Autre · confiance basse · « à vérifier »</td></tr>
  </table>
  ${BOX('note', 'Gain net (exemple de Julie)', 'Brut 46 h/an − vérification de la file (10 min/sem. ≈ 8 h/an) − maintenance (≈ 6 h/an) = <b>32 h nettes par an</b>, soit 70 % du brut. Bonne réponse : le participant soustrait les deux postes et explique d’où viennent ses chiffres.')}
  <h3>Fiche d’exploitation · exemple</h3>
  <table class="tight">
    <tr><th style="width:28%">Rubrique</th><th>Exemple</th></tr>
    <tr><td class="k">But</td><td>Classer et transférer les courriels de « info@ » en moins de 4 h.</td></tr>
    <tr><td class="k">Déclencheur et fréquence</td><td>Nouveau courriel, vérification toutes les 15 min, ≈ 25 par semaine.</td></tr>
    <tr><td class="k">Applications et comptes</td><td>Outlook (compte de service « info@ »), Sheets « Registre info@ », Gemini (offre approuvée).</td></tr>
    <tr><td class="k">Données</td><td>Courriels clients ; CV exclus de l’IA (transfert direct RH).</td></tr>
    <tr><td class="k">Étape IA</td><td>Prompt v3 du 2026-11-20, modèle Flash, seuil 0,75.</td></tr>
    <tr><td class="k">En cas d’erreur</td><td>Alerte à Julie ; repasser au tri manuel ; vérifier la connexion Outlook en premier.</td></tr>
    <tr><td class="k">Responsables</td><td>Julie (responsable), Marc (suppléant).</td></tr>
    <tr><td class="k">Historique</td><td>v1 test · v2 seuil 0,7 → 0,75 · v3 catégorie « annulation » ajoutée.</td></tr>
  </table>
</section>

<section class="np">
  <h2><span class="n">11</span>Dépannage express</h2>
  <table class="tight">
    <tr><th style="width:34%">Problème signalé</th><th>Réponse rapide</th></tr>
    <tr><td>« Make me demande une région »</td><td>Garder celle proposée par défaut.</td></tr>
    <tr><td>« AI Studio refuse mon compte Google pro »</td><td>Compte Google personnel, données fictives uniquement.</td></tr>
    <tr><td>Erreur 429 / quota Gemini</td><td>Quota gratuit atteint : attendre une minute, espacer les tests ; Run once plutôt que planification.</td></tr>
    <tr><td>« Mon scénario consomme tous mes crédits »</td><td>Planification désactivée ; filtrer juste après le déclencheur.</td></tr>
    <tr><td>Update a Row écrit sur la mauvaise ligne</td><td>Row number pris dans le module 1, pas une valeur tapée.</td></tr>
    <tr><td>Dates inversées (04/12)</td><td>${code('formatDate(…; "YYYY-MM-DD")')} partout, colonne Sheets au format texte.</td></tr>
    <tr><td>La confiance arrive comme « 0,8 » texte</td><td>Demander un nombre avec un point dans le prompt ; ${code('parseNumber()')} si besoin.</td></tr>
    <tr><td>Tout est bloqué à 10 min de la fin</td><td>Importer le blueprint corrigé du formateur (… › Import Blueprint) et faire tester les cas.</td></tr>
  </table>
  ${BOX('warn', 'Avant chaque session', 'Revérifier les noms des modules Make (Gemini, Parse JSON, aggregators) et les offres gratuites (Make, Zapier, n8n, Gemini) : ils changent souvent. Réexporter ses blueprints corrigés (atelier 1, atelier 2, scénarios A, B, C).')}
</section>
`;

await printPdf('corrige.html', 'IA135 · Corrigé formateur', body, 'IA135 · Automatisation des tâches avec l’IA · Corrigé formateur · CONFIDENTIEL', [
  path.join(SORTIE, 'formateur', 'IA135-Corrige-formateur.pdf'),
]);
console.log('Document formateur : ne pas le placer dans le bouton « Labs » ni dans le Chat.');
