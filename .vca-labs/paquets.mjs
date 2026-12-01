// Construit les points de reprise et les empreintes du dépôt escale-vibe (Vibe Coding avancé).
//
//   node .vca-labs/paquets.mjs
//
// Source unique : labs/vibe-coding-avance/corriges/etapes/<étape>/ (arborescence du dépôt, en surcouche).
//  1. Complète l'étape 04 : copie de la skill regle-metier dans .claude/skills/ (GÉNÉRÉE, ne pas éditer à la main).
//  2. Écrit escale-vibe/reprises/fin-<étape>.paquet (02, 03a, 03, 04, 05, 06, p1, p2, p3) : gzip + base64
//     d'un JSON { etape, fichiers: { chemin: contenu } }, illisible pour un agent qui fouille le dépôt.
//     L'étape « p » (projet complet) n'est PAS publiée : c'est le corrigé du formateur.
//  3. Écrit escale-vibe/reprises/mesure.paquet (le module d'origine de la tâche de l'Atelier 7).
//  4. Écrit escale-vibe/scripts/empreintes.json (le contrat vérifié par npm run garde).

import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const labs = join(racine, 'labs', 'vibe-coding-avance');
const depot = join(labs, 'escale-vibe');
const etapes = join(labs, 'corriges', 'etapes');
export const ORDRE = ['02', '03a', '03', '04', '05', '06', 'p1', 'p2', 'p3'];

function lister(dossier) {
  const fichiers = [];
  for (const nom of readdirSync(dossier)) {
    const complet = join(dossier, nom);
    if (statSync(complet).isDirectory()) fichiers.push(...lister(complet));
    else fichiers.push(complet);
  }
  return fichiers;
}
const versPosix = (p) => p.split(sep).join('/');
const lireLf = (f) => readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const emballer = (objet) => `${gzipSync(Buffer.from(JSON.stringify(objet), 'utf8'), { level: 9 }).toString('base64').match(/.{1,100}/g).join('\n')}\n`;

// 1. Skill pour Claude Code (copie de .agents/skills)
const skill = join(etapes, '04', '.agents', 'skills', 'regle-metier');
const copieClaude = join(etapes, '04', '.claude', 'skills', 'regle-metier');
rmSync(copieClaude, { recursive: true, force: true });
mkdirSync(dirname(copieClaude), { recursive: true });
cpSync(skill, copieClaude, { recursive: true });
console.log('étape 04 : .claude/skills/regle-metier copiée depuis .agents/skills');

// 2. Paquets de reprise
const dossierReprises = join(depot, 'reprises');
mkdirSync(dossierReprises, { recursive: true });
for (const etape of ORDRE) {
  const source = join(etapes, etape);
  if (!existsSync(source)) throw new Error(`étape manquante : ${source}`);
  const fichiers = {};
  for (const f of lister(source)) fichiers[versPosix(relative(source, f))] = lireLf(f);
  writeFileSync(join(dossierReprises, `fin-${etape}.paquet`), emballer({ etape, fichiers }));
  console.log(`reprises/fin-${etape}.paquet : ${Object.keys(fichiers).length} fichier(s)`);
}

// 3. Module d'origine de la tâche de mesure (Atelier 7)
const mesure = join(depot, 'tests', 'mesure', 'facturation-legacy.ts');
writeFileSync(join(dossierReprises, 'mesure.paquet'), `${gzipSync(Buffer.from(lireLf(mesure), 'utf8'), { level: 9 }).toString('base64').match(/.{1,100}/g).join('\n')}\n`);
console.log('reprises/mesure.paquet : tests/mesure/facturation-legacy.ts');

// 4. Empreintes du contrat
const proteges = [
  ...lister(join(depot, 'tests', 'acceptance')),
  join(depot, 'vitest.config.ts'),
  join(depot, 'playwright.config.ts'),
  join(depot, 'scripts', 'atelier1.mjs'),
  join(depot, 'scripts', 'contrat.mjs'),
  join(depot, 'tests', 'mesure', 'facturation.test.ts'),
  join(depot, 'tests', 'mesure', 'vitest.config.ts'),
];
const empreintes = {};
for (const f of proteges.sort()) empreintes[versPosix(relative(depot, f))] = createHash('sha256').update(lireLf(f)).digest('hex');
writeFileSync(join(depot, 'scripts', 'empreintes.json'), `${JSON.stringify(empreintes, null, 2)}\n`);
console.log(`scripts/empreintes.json : ${Object.keys(empreintes).length} fichiers du contrat`);
