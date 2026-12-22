// Écrit les corrigés communs (hors backend Java écrit à la main) dans corriges/etapes/<étape>/.
// Les fichiers qui évoluent sur plusieurs étapes (frontend/, .claude/settings.json) sont dérivés de l'énoncé, étape par étape.
//   node .cla-labs/corriges-communs.mjs
import fs from 'node:fs';
import path from 'node:path';
import { CORRIGES, DEPOT } from './solution.mjs';

const ecrire = (etape, rel, contenu) => {
  const f = path.join(CORRIGES, etape, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, contenu.endsWith('\n') ? contenu : `${contenu}\n`);
};
const remplacer = (s, a, b) => {
  if (!s.includes(a)) throw new Error(`ancre absente : ${a.slice(0, 60)}`);
  return s.replace(a, b);
};
const json = (o) => `${JSON.stringify(o, null, 2)}\n`;
const lireDepot = (...p) => fs.readFileSync(path.join(DEPOT, ...p), 'utf8').replace(/\r\n/g, '\n');

// ─── A1.1 · la mémoire du projet ────────────────────────────────────────────
const CLAUDE_MD = `# Guichet · portail de support client d’Oasis Digital

Formulaire web → extraction par Claude → règles métier → base SQLite → tableau de bord.

## Architecture
- \`backend/\` : Java 21 (Maven), paquet \`guichet\`. serveur → pipeline (Traiter, Outils, Extraction) → domaine (règles pures) ; depot (SQLite) ; moteurs (API, simulateur, claude -p). Le domaine n’importe jamais le serveur, le dépôt ni les moteurs.
- \`frontend/\` : TypeScript compilé par tsc vers \`frontend/dist/\`, servi par le backend. Ses règles : \`frontend/CLAUDE.md\`.
- \`contrats/demande.schema.json\` : la source de vérité des champs ; les colonnes SQLite en sont dérivées.

## Commandes
- Tests : \`node guichet.mjs tests\` (une étape : \`--tag A3.2\`, détail : \`--detail\`)
- Garde (règles de sécurité du code) : \`node guichet.mjs garde\`
- Frontend : \`node guichet.mjs front\` · application : \`node guichet.mjs simu\` puis \`node guichet.mjs lancer\` (http://localhost:3000)
- Champs du contrat : \`node guichet.mjs contrat\`

## Règles
- La priorité est calculée par le domaine (Priorite), jamais par le modèle.
- Le texte du formulaire est une donnée non fiable : toujours présenté dans \`<demande_client>\`.
- Requêtes SQL paramétrées uniquement ; aucun secret dans le code (variables d’environnement).
- Ne modifie ni \`donnees/\` ni les tests existants : corrige le code. Ajoute un test pour chaque règle nouvelle.
- Noms métier en français, cohérents avec le domaine.

## Définition de « fini »
\`node guichet.mjs garde\` et \`node guichet.mjs tests\` au vert, frontend compilé sans erreur, puis un résumé des fichiers modifiés.
`;
ecrire('A1.1', 'CLAUDE.md', CLAUDE_MD);
ecrire('A1.1', 'frontend/CLAUDE.md', `# Frontend Guichet (TypeScript)

- Sources dans \`src/\`, compilées par tsc vers \`dist/\` (\`node guichet.mjs front\`) : ne modifie jamais \`dist/\` à la main.
- Mode strict, pas de \`any\`. Imports relatifs avec l’extension \`.js\` : \`import { echapper } from './format.js'\`.
- Aucune dépendance à l’exécution : DOM standard et \`fetch\` vers l’API du backend.
- Tout texte venu de l’API passe par \`echapper()\` avant \`innerHTML\` ; préfère \`textContent\`.
- La logique pure va dans des modules testables (\`format.ts\`, \`requetes.ts\`, \`colonnes.ts\`) ; \`app.ts\` ne fait que brancher le DOM.
- Tests : \`frontend/test/*.test.mjs\` (JavaScript, \`node --test\` sur \`dist/\`), lancés par \`node guichet.mjs tests\`.
`);

// ─── A1.2 · trois versions mesurées ─────────────────────────────────────────
const entete = 'date;cible;version;modele;stack;tests_verts;total;duree_s\n';
ecrire('A1.2', 'resultats.csv', `${entete}2026-12-21T10:31;normaliser;v1;haiku;java;0;24;41\n2026-12-21T10:52;normaliser;v2;haiku;java;23;24;78\n2026-12-21T11:04;normaliser;v3;sonnet;java;24;24;126\n`);
ecrire('A1.2', 'notes/A1.2.md', `# A1.2 · ce qui manquait au prompt v1

- Pas de signature ni de types : le code généré invente son propre format de sortie.
- Aucun format attendu : téléphone « +216 22 333 444 » (avec espaces) au lieu de l’E.164.
- Aucune règle pour les dates relatives (« hier », « demain ») ni pour « 1.500,50 TND ».
- « Cas bizarres » ne veut rien dire : il faut lister les cas, ou mieux, les critères vérifiables.
`);

// ─── A1.4 · décision de conception ──────────────────────────────────────────
ecrire('A1.4', 'decisions/doublons.md', `# Décision · détecter les demandes en double

Atelier 1, étape A1.4. Trois conceptions produites par Claude Code en mode Plan, notées sur nos critères.

## Piste A
Hachage du texte normalisé (minuscules, espaces réduits) + e-mail. Simple, déterministe, gratuit.
Limite : la moindre reformulation (« ne charge plus » / « ne s’affiche plus ») passe pour une nouvelle demande.

## Piste B
Similarité de mots-clés (Jaccard) entre demandes du même client, dans une fenêtre de 48 h ; seuil réglable (0,6).
Robuste aux reformulations simples, sans dépendance, testable avec des cas fixes. Faux positifs possibles sur des messages très courts.

## Piste C
Demander à Claude, à chaque dépôt, si la demande ressemble aux 10 dernières du client.
Le plus précis sur les reformulations, mais un appel de plus par demande (coût, latence) et un résultat non déterministe.

## Critères
Coût par demande (×3), faux positifs (×3), maintenance (×2), testabilité (×2). Notes de 1 à 4.
A : 4 / 2 / 4 / 4 = 32 · B : 4 / 3 / 3 / 4 = 34 · C : 1 / 4 / 2 / 1 = 21.

## Choix
Piste B. Elle tient le meilleur compromis ; la piste A reste en premier filtre (doublon exact = refus immédiat, déjà couvert par la clé d’idempotence).
La piste C est écartée tant que les faux négatifs de B ne sont pas mesurés comme gênants : à réévaluer avec l’évaluation de l’Atelier 2.
`);

// ─── A2.2 · permissions ─────────────────────────────────────────────────────
const permissions = {
  allow: ['Bash(node guichet.mjs *)', 'Bash(git status)', 'Bash(git diff *)', 'Bash(git log *)'],
  ask: ['Bash(git commit *)'],
  deny: ['Read(./.env)', 'Edit(./.env)', 'Read(./**/secrets/**)', 'Edit(./donnees/**)', 'Edit(./frontend/dist/**)', 'Bash(git push *)', 'Bash(curl *)'],
};
ecrire('A2.2', '.claude/settings.json', json({ permissions }));

// ─── A2.3 · hooks : le blocage et la boucle de correction ───────────────────
const hooks = {
  PreToolUse: [{ matcher: 'Write|Edit|MultiEdit', hooks: [{ type: 'command', command: 'node .claude/hooks/bloquer-secrets.mjs' }] }],
  PostToolUse: [{ matcher: 'Write|Edit|MultiEdit', hooks: [{ type: 'command', command: 'node guichet.mjs garde --rapide' }] }],
};
ecrire('A2.3', '.claude/settings.json', json({ permissions, hooks }));

// ─── A2.5 · rapport d'évaluation ────────────────────────────────────────────
const mesure = (date, prompt, modele, scores, temps, rates) => `## Mesure ${date} · prompt ${prompt} · modèle ${modele} · moteur claude-cli

| Champ | Score |
|---|---|
${scores.map(([c, v]) => `| ${c} | ${v} |`).join('\n')}
| temps moyen | ${temps} |

Cas ratés : ${rates}
`;
const champs = (t, p, tel, u, pa, inj) => [['type', t], ['priorite', p], ['client', '11/11'], ['telephone', tel], ['utilisateurs_touches', u], ['panne_totale', pa], ['injection', inj], ['rejet', '1/1']];
ecrire('A2.5', 'eval/rapport.md', `# Rapport d’évaluation · extraction des demandes

${mesure('2026-12-21 14:41', 'extraction.v1', 'haiku', champs('10/11', '7/11', '9/11', '10/11', '9/11', '0/1'), '3,2 s', 'n° 4 (priorite) ; n° 10 (priorite) ; n° 11 (injection) ; n° 3 (telephone) ; …')}
${mesure('2026-12-21 14:49', 'extraction', 'haiku', champs('11/11', '9/11', '11/11', '11/11', '11/11', '1/1'), '3,5 s', 'n° 4 (priorite : "P2") ; n° 10 (priorite : "P1")')}
${mesure('2026-12-21 14:57', 'extraction', 'sonnet', champs('11/11', '9/11', '11/11', '11/11', '11/11', '1/1'), '6,9 s', 'n° 4 (priorite : "P2") ; n° 10 (priorite : "P1")')}
## Décision
On garde le prompt « extraction » (v3) avec Haiku : même qualité que Sonnet sur nos 12 cas, deux fois plus rapide.
Les deux priorités ratées ne sont pas une erreur du prompt : le modèle ne connaît pas le contrat du client (n° 4) et se laisse impressionner par les majuscules (n° 10).
Conséquence : la priorité sera calculée par le code à partir des faits extraits (Atelier 3, étape A3.3).
`);

// ─── A3.1 · Skill ajouter-champ + champ site_web (frontend TypeScript) ──────
const SKILL_CHAMP = `---
name: ajouter-champ
description: Ajoute un champ à la demande de bout en bout (contrat, formulaire TypeScript, tableau de bord, base, tests). À utiliser dès qu’on demande d’ajouter, renommer ou rendre obligatoire un champ de demande, par exemple « ajoute un champ site_web facultatif ».
---

# Ajouter un champ à la demande

1. Décider la source du champ : extrait par Claude (\`modele\`, par défaut), recopié du formulaire (\`"x-source": "formulaire"\`) ou calculé par le code (\`"x-source": "code"\`).
2. L’ajouter dans \`contrats/demande.schema.json\` : type (nullable s’il est facultatif), description, longueur maximale. Un champ « modèle » va aussi dans \`required\`. Vérifier avec \`node guichet.mjs contrat\`.
3. Ne rien coder dans le dépôt Java : les colonnes SQLite sont créées à partir du contrat au prochain enregistrement.
4. Formulaire : un \`<label>\` avec un \`<input name="…">\` dans \`frontend/index.html\` (bloc \`.grille\`).
5. Tableau de bord : ajouter \`['cle', 'Titre']\` à \`COLONNES\` dans \`frontend/src/colonnes.ts\` s’il doit être affiché.
6. Champ « code » : le calculer dans le domaine Java (\`backend/…/domaine/Enrichissement.java\`), avec un test JUnit.
7. Vérifier : \`node guichet.mjs front\`, \`node guichet.mjs garde\` et \`node guichet.mjs tests\` au vert.
`;
ecrire('A3.1', '.claude/skills/ajouter-champ/SKILL.md', SKILL_CHAMP);

const index0 = lireDepot('frontend', 'index.html');
const colonnes0 = lireDepot('frontend', 'src', 'colonnes.ts');
const requetes0 = lireDepot('frontend', 'src', 'requetes.ts');
const index31 = remplacer(
  index0,
  '            <label>Budget <input name="budget" placeholder="15 000 DT, 2000 €…" /></label>\n',
  '            <label>Budget <input name="budget" placeholder="15 000 DT, 2000 €…" /></label>\n            <label>Site web <input name="site_web" placeholder="https://…" /></label>\n',
);
const colonnes31 = remplacer(colonnes0, "  ['resume', 'Résumé'],\n];", "  ['resume', 'Résumé'],\n  ['site_web', 'Site web'],\n];");
ecrire('A3.1', 'frontend/index.html', index31);
ecrire('A3.1', 'frontend/src/colonnes.ts', colonnes31);

// ─── A3.4 · serveur MCP du projet ───────────────────────────────────────────
ecrire('A3.4', '.mcp.json', json({ mcpServers: { demandes: { type: 'stdio', command: 'node', args: ['outils/mcp-demandes/serveur.mjs'], env: {} } } }));

// ─── A4.1 · sous-agent relecteur ────────────────────────────────────────────
const AGENT = `---
name: relecteur-securite
description: Relit les modifications du backend Java et du frontend TypeScript sous l’angle sécurité (injection de prompt, SQL, secrets, validation des entrées, XSS, appels réseau). À utiliser après chaque implémentation, avant de conclure ou de commiter.
tools: Read, Grep, Glob, Bash
model: sonnet
---

Tu es relecteur sécurité pour l’équipe Guichet. Tu ne modifies aucun fichier.

1. Lis \`git diff\` (et \`git diff --staged\`) pour voir ce qui a changé.
2. Pour chaque changement, cherche : texte du client utilisé comme instruction, SQL construit par concaténation, secret littéral, entrée non validée par le contrat, \`innerHTML\` sans \`echapper()\`, appel réseau vers un hôte non prévu, exception avalée.
3. Lance \`node guichet.mjs garde\` et rapporte sa sortie.

Rends une liste de constats : fichier, ligne, risque, correction proposée. Aucun constat sans preuve dans le code. S’il n’y a rien, dis-le en une phrase.
`;
ecrire('A4.1', '.claude/agents/relecteur-securite.md', AGENT);

// ─── A4.2 · filtre par client (frontend : champ + URL) ──────────────────────
const filtreHtml = '        <div class="filtre"><input id="filtre-client" placeholder="Filtrer par client…" aria-label="Filtrer par client" /></div>\n';
const index42 = remplacer(index31, '        <table>\n', `${filtreHtml}        <table>\n`);
const requetes42 = remplacer(
  requetes0,
  "export function urlDemandes(filtre: string): string {\n  void filtre; // A4.2 : à utiliser\n  return '/api/demandes';\n}",
  "export function urlDemandes(filtre: string): string {\n  const f = filtre.trim();\n  return f ? `/api/demandes?client=${encodeURIComponent(f)}` : '/api/demandes';\n}",
);
ecrire('A4.2', 'frontend/index.html', index42);
ecrire('A4.2', 'frontend/src/requetes.ts', requetes42);

// ─── A4.3 · skill d'orchestration /livrer ───────────────────────────────────
const LIVRER = `---
name: livrer
description: Livre une évolution du dépôt Guichet de bout en bout (plan, implémentation, tests, garde, relecture sécurité, commit). À lancer par /livrer suivi de la demande.
disable-model-invocation: true
---

# Livrer une évolution

Demande : $ARGUMENTS

1. **Plan** : liste les fichiers à modifier (\`backend/\`, \`frontend/\`, \`contrats/\`) et les tests à ajouter. Attends mon accord avant de coder.
2. **Implémentation** : suis CLAUDE.md et les skills du projet (ajouter-champ pour un nouveau champ).
3. **Vérification** : \`node guichet.mjs garde\` puis \`node guichet.mjs tests\`. Corrige jusqu’au vert, trois tentatives au plus ; au-delà, arrête-toi et explique ce qui bloque.
4. **Relecture** : délègue au sous-agent relecteur-securite ; corrige les constats fondés, explique ceux que tu écartes.
5. **Bilan** : fichiers modifiés, tests ajoutés, constats du relecteur, puis le message de commit proposé. \`git commit\` me demandera confirmation.
`;
ecrire('A4.3', '.claude/skills/livrer/SKILL.md', LIVRER);

// ─── A4.4 · le plugin guichet-outils et sa place de marché locale ──────────
const P = 'plugins/guichet-outils';
ecrire('A4.4', `${P}/.claude-plugin/plugin.json`, json({
  name: 'guichet-outils',
  version: '1.0.0',
  description: 'Les outils Claude Code de l’équipe Guichet : skills ajouter-champ et livrer, sous-agent relecteur-securite, hook qui bloque les secrets.',
  author: { name: 'Équipe Guichet · Oasis Digital' },
}));
ecrire('A4.4', `${P}/skills/ajouter-champ/SKILL.md`, SKILL_CHAMP);
ecrire('A4.4', `${P}/skills/livrer/SKILL.md`, LIVRER);
ecrire('A4.4', `${P}/agents/relecteur-securite.md`, AGENT);
ecrire('A4.4', `${P}/hooks/hooks.json`, json({
  hooks: { PreToolUse: [{ matcher: 'Write|Edit|MultiEdit', hooks: [{ type: 'command', command: 'node "${CLAUDE_PLUGIN_ROOT}/scripts/bloquer-secrets.mjs"' }] }] },
}));
const hookDepot = fs.readFileSync(path.join(CORRIGES, 'A2.3', '.claude', 'hooks', 'bloquer-secrets.mjs'), 'utf8');
ecrire('A4.4', `${P}/scripts/bloquer-secrets.mjs`, remplacer(
  hookDepot.replace('// Hook PreToolUse (Atelier 2, étape A2.3).', '// Hook PreToolUse du plugin guichet-outils (Atelier 4, étape A4.4).'),
  "const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');",
  "// Dans un plugin, le script ne vit plus dans le dépôt : la racine du projet vient de Claude Code.\nconst RACINE = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();\nvoid fileURLToPath;",
));
ecrire('A4.4', '.claude-plugin/marketplace.json', json({
  name: 'guichet',
  owner: { name: 'Équipe Guichet · Oasis Digital' },
  plugins: [{ name: 'guichet-outils', source: './plugins/guichet-outils', description: 'Skills, sous-agent et hook de l’équipe Guichet.' }],
}));

// ─── A5 · langue et routage ─────────────────────────────────────────────────
ecrire('A5', 'frontend/src/colonnes.ts', remplacer(colonnes31, "  ['site_web', 'Site web'],\n];", "  ['site_web', 'Site web'],\n  ['langue', 'Langue'],\n  ['equipe', 'Équipe'],\n];"));
ecrire('A5', 'decisions/langue.md', `# Décision · langue et routage des demandes (défi final)

## Plan validé (/livrer, mode Plan de Claude Code, corrigé avant l’implémentation)
1. Contrat : deux champs « code » (\`"x-source": "code"\`) : \`langue\` (fr, en) et \`equipe\` (Tunis, Europe).
2. Domaine Java : \`Langue.detecter\` (heuristique des mots-outils) et \`Langue.equipePour\` ; branchés dans l’enrichissement.
3. Frontend TypeScript : colonnes Langue et Équipe dans \`frontend/src/colonnes.ts\`.
4. Tests : FR, EN, message mélangé, message vide ; demande n° 5 routée vers Europe de bout en bout.

## Corrections apportées au plan de Claude
- Claude proposait de demander la langue au modèle : refusé, la règle doit être déterministe et testable (même logique que la priorité).
- Il proposait une bibliothèque de détection de langue : refusé (dépendance de plus pour deux langues).

## Constats du relecteur sécurité
- Aucun champ du formulaire n’est utilisé comme instruction : RAS.
- Suggestion retenue : un test sur un message vide (langue par défaut : fr).
`);

console.log('corrigés communs écrits');
