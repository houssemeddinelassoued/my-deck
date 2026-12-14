// Génère les README des labs du dépôt modèle frigomalin-labs à partir des sources du guide PDF.
//   node .dap-labs/depot.mjs
// Source unique : labs/docaposte-dev-ia/guide/*.md (les mêmes que le guide PDF, .dap-labs/guide.mjs).
// Écrit : labs/docaposte-dev-ia/frigomalin-labs/labs/<dossier>/README.md
//         + le tableau des labs dans le README racine (entre <!-- labs:debut --> et <!-- labs:fin -->).
// Les fichiers de départ (labs/<dossier>/fichiers/**, prompt.md…) sont écrits à la main dans le dépôt.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const GUIDE = join(ROOT, 'labs/docaposte-dev-ia/guide');
const REPO = join(ROOT, 'labs/docaposte-dev-ia/frigomalin-labs');
const LABS = join(REPO, 'labs');

// Labs dont les critères sont contrôlés par scripts/verifier.mjs
const VERIFIABLE = new Set(['1.1', '1.2', '2.1', '2.2', '2.3', '3.1', '3.3', '3.4', '3.2', '4.1', '4.2', '5.1', '4.3', '5.2', '6.1', '6.2', '6.3', '8.1', '8.2', 'D', '9.1']);

// Ce que le dépôt fournit en plus des fichiers de labs/<dossier>/ (déjà en place à la racine).
const EN_PLACE = {
  '2.3': ['Dexie (IndexedDB) et `fake-indexeddb` (pour les tests) sont déjà installés.', 'Le catalogue `src/data/recipes.json` donne des noms d’ingrédients à reprendre dans vos produits de test.'],
  '3.1': ['Déjà en place, à compléter : `vite.config.ts` (`base`), `.gitignore`, `.vscode/settings.json`, les scripts de `package.json`.', 'Déjà configurés : `eslint.config.js`, `.prettierrc.json`, Vitest (dans `vite.config.ts`), `playwright.config.ts`.'],
  '4.1': ['`src/ui/tokens.css` contient des jetons **provisoires** : remplacez-les par les vôtres.', 'Dossiers prêts : `design/stitch/mobile/` et `design/stitch/web/`.'],
  '5.1': ['La coquille `src/App.tsx` a déjà un écran « Inventaire » à remplacer.'],
  '5.2': ['`src/data/recipes.json` : 12 recettes, ingrédients avec quantité et unité.'],
  '6.3': ['Icônes fournies : `public/icons/icon-192.png`, `icon-512.png`, `icon-maskable-512.png`.', 'Dossier des rapports : `docs/reports/`.'],
  '8.2': ['`playwright.config.ts` est prêt : projets **mobile 360×800** et **bureau 1280×800**, fuseau Europe/Paris, serveur de prévisualisation.', 'Avant le premier lancement E2E : `npx playwright install chromium`.'],
  '9.1': ['La commande de build, les tests et le E2E existent depuis les labs 3.1 et 8.2.'],
};

// ─── Lecture des sections du guide (une section = un « # Titre » hors bloc de code) ───
function sections(text) {
  const out = [];
  let cur = null;
  let fence = false;
  for (const line of text.replace(/\r/g, '').split('\n')) {
    if (/^```/.test(line)) fence = !fence;
    if (!fence && /^# /.test(line)) {
      cur = { title: line.slice(2).trim(), lines: [] };
      out.push(cur);
    } else if (cur) cur.lines.push(line);
  }
  return out;
}

const files = readdirSync(GUIDE).filter((f) => /^\d\d-.*\.md$/.test(f) && !f.startsWith('00')).sort();
const labs = files.flatMap((f) => sections(readFileSync(join(GUIDE, f), 'utf8')));

const parse = (sec) => {
  const body = sec.lines.join('\n').replace(/<!-- (col|page) -->\n?/g, '');
  const metaLine = body.split('\n').find((l) => /^\|\s*(Lab|Atelier|Quiz)/.test(l));
  const meta = metaLine.split('|').slice(1, -1).map((s) => s.trim());
  const parts = {};
  let key = null;
  let fence = false;
  for (const l of body.split('\n')) {
    if (/^```/.test(l)) fence = !fence;
    const h = !fence && l.match(/^## (.+)$/);
    if (h) {
      key = h[1].trim();
      parts[key] = [];
    } else if (key) parts[key].push(l);
  }
  for (const k of Object.keys(parts)) parts[k] = parts[k].join('\n').trim();
  const [tag, sprint, duree, quand, defi, profils, livrables] = meta;
  const id = tag.startsWith('Quiz') ? 'quiz' : tag.replace(/^(Lab|Atelier)\s+/, '');
  return { id, tag, title: sec.title, sprint, duree, quand, defi, profils, livrables, parts };
};

const parsed = labs.map(parse);
const dirs = readdirSync(LABS).filter((d) => /^\d\d-/.test(d) && statSync(join(LABS, d)).isDirectory()).sort();
const dirOf = (id) =>
  dirs.find((d) => (id === 'quiz' ? /^\d\d-quiz/.test(d) : new RegExp(`^\\d\\d-(lab|atelier)-${id.replace('.', '\\.')}-`).test(d)));

const missing = parsed.filter((p) => !dirOf(p.id)).map((p) => p.id);
if (missing.length) throw new Error(`dossier introuvable pour : ${missing.join(', ')}`);
if (parsed.length !== dirs.length) throw new Error(`${parsed.length} labs dans le guide, ${dirs.length} dossiers`);

const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const hints = (txt) =>
  txt
    .split('\n')
    .filter((l) => /^\d+\.\s/.test(l))
    .map((l, i) => `<details>\n<summary>Coup de pouce ${i + 1}</summary>\n\n${l.replace(/^\d+\.\s+/, '')}\n\n</details>`)
    .join('\n\n');

const checklist = (txt) => txt.replace(/^- /gm, '- [ ] ');

function readme(p, i) {
  const dir = dirOf(p.id);
  const here = join(LABS, dir);
  const label = p.id === 'quiz' ? p.tag : p.tag;
  const out = [];
  out.push(`# ${label} · ${p.title}`, '');
  out.push(`> **${p.sprint}** · ⏱ ${p.duree} · ${p.quand} · Défi : **${p.defi}** · ${p.profils}  `);
  out.push(`> Livrable : ${p.livrables}`, '');

  // Dans ce dépôt
  const repo = [];
  const fich = join(here, 'fichiers');
  const created = existsSync(fich) ? walk(fich).map((f) => relative(fich, f).replace(/\\/g, '/').replace(/(^|\/)_env/g, '$1.env')) : [];
  const notes = readdirSync(here).filter((f) => f.endsWith('.md') && f !== 'README.md');
  const material = readdirSync(here).filter((f) => /\.(ts|json)$/.test(f));
  if (created.length) {
    repo.push('```bash', `npm run lab ${p.id}`, '```', '', 'installe les fichiers de départ, **sans rien écraser** :', '');
    for (const f of created) repo.push(`- \`${f}\``);
    repo.push('');
  }
  for (const l of EN_PLACE[p.id] ?? []) repo.push(`- ${l}`);
  for (const f of material) repo.push(`- Matériel : [\`${f}\`](${f})`);
  for (const f of notes) repo.push(`- À remplir pendant le lab : [\`${f}\`](${f}) (vos prompts et vos notes, versionnés avec le reste)`);
  if (repo.length) out.push('## Dans ce dépôt', '', ...repo, '');

  const order = ['Objectif', 'Point de départ', 'Étapes'];
  for (const k of order) if (p.parts[k]) out.push(`## ${k}`, '', p.parts[k], '');
  const hk = Object.keys(p.parts).find((k) => k.startsWith('Coup de pouce'));
  if (hk) out.push('## Coup de pouce', '', '_Dans l’ordre : n’ouvrez le suivant qu’après avoir cherché._', '', hints(p.parts[hk]), '');
  if (p.parts['Livrable']) {
    out.push('## Critères de réussite', '', checklist(p.parts['Livrable']), '');
    if (VERIFIABLE.has(p.id)) out.push('Contrôle automatique des critères vérifiables :', '', '```bash', `npm run verifier ${p.id}`, '```', '');
  }
  for (const k of ['Astuces', 'Pièges à éviter', 'Bonus', 'Coincé ?']) if (p.parts[k]) out.push(`## ${k}`, '', p.parts[k], '');
  for (const k of Object.keys(p.parts)) if (![...order, hk, 'Livrable', 'Astuces', 'Pièges à éviter', 'Bonus', 'Coincé ?'].includes(k)) throw new Error(`${p.id} : section non gérée « ${k} »`);

  const prev = parsed[i - 1];
  const next = parsed[i + 1];
  const link = (q, txt) => `[${txt}](../${dirOf(q.id)}/README.md)`;
  out.push('---', '');
  out.push([prev ? link(prev, `← ${prev.tag}`) : null, '[Tous les labs](../../README.md#les-labs)', next ? link(next, `${next.tag} →`) : null].filter(Boolean).join(' · '), '');
  return out.join('\n');
}

parsed.forEach((p, i) => {
  writeFileSync(join(LABS, dirOf(p.id), 'README.md'), readme(p, i));
});

// Tableau des labs dans le README racine
const rootPath = join(REPO, 'README.md');
const root = readFileSync(rootPath, 'utf8');
const day = (q) => (q.startsWith('Jour 1') ? 'J1' : 'J2');
const table = [
  '| | Lab | Durée | Défi | Ce que vous produisez | Démarrer |',
  '|---|---|---|---|---|---|',
  ...parsed.map((p) => `| ${day(p.quand)} | [${p.tag} · ${p.title}](labs/${dirOf(p.id)}/README.md) | ${p.duree} | ${p.defi} | ${p.livrables} | ${existsSync(join(LABS, dirOf(p.id), 'fichiers')) ? `\`npm run lab ${p.id}\`` : '—'} |`),
].join('\n');
const next = root.replace(/<!-- labs:debut -->[\s\S]*<!-- labs:fin -->/, `<!-- labs:debut -->\n${table}\n<!-- labs:fin -->`);
if (next === root && !root.includes(table)) throw new Error('marqueurs <!-- labs:debut --> / <!-- labs:fin --> absents du README racine');
writeFileSync(rootPath, next);
console.log(`${parsed.length} README de labs écrits + tableau du README racine`);
