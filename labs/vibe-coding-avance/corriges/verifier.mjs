// Vérification formateur du dépôt escale-vibe (Vibe Coding avancé). NE PAS DISTRIBUER.
//
//   node labs/vibe-coding-avance/corriges/verifier.mjs [--sans-e2e]
//
// Sur une copie temporaire du dépôt (node_modules partagés par liens) :
//   1. pour chaque atelier, l'énoncé est ROUGE, puis VERT après application des corrigés ;
//   2. ensemble : npm test, npm run check, npm run garde (et rouge si le contrat change) ;
//   3. points de reprise : reprise -- 3a, reprise -- p3 sur des copies neuves ;
//   4. Atelier 1 (grille) et Atelier 7 (tâche de mesure rouge, --reset).
// Prérequis : npm install dans escale-vibe, npx playwright install chromium, ports 4310 et 5310 libres.

import { spawnSync } from 'node:child_process';
import { appendFileSync, cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ici = dirname(fileURLToPath(import.meta.url));
const depot = join(ici, '..', 'escale-vibe');
const etapes = join(ici, 'etapes');
const sansE2e = process.argv.includes('--sans-e2e');
const lien = process.platform === 'win32' ? 'junction' : 'dir';
let erreurs = 0;
const copies = [];

function copieNeuve(nom) {
  const cible = mkdtempSync(join(tmpdir(), `escale-${nom}-`));
  copies.push(cible);
  cpSync(depot, cible, { recursive: true, filter: (s) => !/[\\/](\.git|node_modules|\.reprises-sauvegardes|test-results|playwright-report)([\\/]|$)/.test(s) });
  // node_modules : des liens vers ceux du dépôt, sauf @escale/* qui doivent pointer vers les paquets de la copie.
  const nm = join(cible, 'node_modules');
  mkdirSync(join(nm, '@escale'), { recursive: true });
  for (const nomDep of readdirSync(join(depot, 'node_modules'))) {
    if (nomDep === '@escale') continue;
    symlinkSync(join(depot, 'node_modules', nomDep), join(nm, nomDep), lien);
  }
  for (const [p, d] of [['domain', 'packages/domain'], ['api', 'apps/api'], ['web', 'apps/web']]) symlinkSync(join(cible, d), join(nm, '@escale', p), lien);
  return cible;
}

function npm(dossier, ...args) {
  const r = spawnSync(`npm run --silent ${args.join(' ')}`, { cwd: dossier, encoding: 'utf8', shell: true, timeout: 300_000 });
  return { ok: r.status === 0, sortie: `${r.stdout}\n${r.stderr}` };
}

function appliquer(dossier, etape) {
  cpSync(join(etapes, etape), dossier, { recursive: true });
}

function attendre(condition, message, sortie = '') {
  console.log(`  ${condition ? '✔' : '✖'} ${message}`);
  if (!condition) {
    erreurs++;
    console.log(
      sortie
        .split('\n')
        .filter((l) => /✖|×|FAIL|Error|error|expected|AssertionError/.test(l))
        .slice(0, 14)
        .map((l) => `      ${l.trim()}`)
        .join('\n'),
    );
  }
}

const debut = Date.now();
const ATELIERS = [
  ['test:atelier2', ['02']],
  ['test:atelier3', ['03a', '03']],
  ['test:atelier4', ['04']],
  [sansE2e ? 'test:atelier5:vitest' : 'test:atelier5', ['05']],
  ['test:atelier6', ['06']],
  ['test:projet', ['p1', 'p2', 'p3', 'p']],
];

console.log('1. Énoncé rouge, corrigé vert, atelier par atelier');
const travail = copieNeuve('corrige');
if (sansE2e) {
  const pkg = JSON.parse(readFileSync(join(travail, 'package.json'), 'utf8'));
  pkg.scripts['test:atelier5:vitest'] = 'vitest run tests/acceptance/a5-';
  writeFileSync(join(travail, 'package.json'), JSON.stringify(pkg, null, 2));
}
for (const [script, liste] of ATELIERS) {
  const enonce = npm(travail, script);
  attendre(!enonce.ok, `${script} : énoncé rouge`, enonce.sortie);
  for (const e of liste) appliquer(travail, e);
  const corrige = npm(travail, script);
  attendre(corrige.ok, `${script} : corrigé vert`, corrige.sortie);
}

console.log('2. Ensemble');
const tout = npm(travail, 'test');
attendre(tout.ok, 'npm test : tout vert avec les corrigés', tout.sortie);
const types = npm(travail, 'check');
attendre(types.ok, 'npm run check : types corrects', types.sortie);
if (!sansE2e) {
  const e2e = npm(travail, 'test:e2e');
  attendre(e2e.ok, 'npm run test:e2e : contrat + e2e du corrigé (créneau complet, liste d’attente)', e2e.sortie);
}
const garde = npm(travail, 'garde');
attendre(garde.ok, 'npm run garde : vert', garde.sortie);
appendFileSync(join(travail, 'tests', 'acceptance', 'a3-conflits.test.ts'), '\n// modifié\n');
attendre(!npm(travail, 'garde').ok, 'npm run garde : rouge si un test d’acceptance est modifié');

console.log('3. Points de reprise');
const r3a = copieNeuve('reprise-3a');
attendre(npm(r3a, 'reprise', '--', '3a').ok, 'npm run reprise -- 3a s’applique');
attendre((readFileSync(join(r3a, 'specs', 'conflits', 'spec.md'), 'utf8').match(/étant donné/gi) ?? []).length >= 3, 'la spec des conflits est complète');
attendre(!npm(r3a, 'test:atelier3').ok, 'après 3a, l’Atelier 3 reste à faire (rouge)');
const rp3 = copieNeuve('reprise-p3');
const p3 = npm(rp3, 'reprise', '--', 'p3');
attendre(p3.ok, 'npm run reprise -- p3 s’applique', p3.sortie);
for (const n of [2, 3, 4, 6]) {
  const r = npm(rp3, `test:atelier${n}`);
  attendre(r.ok, `après reprise p3 : Atelier ${n} vert`, r.sortie);
}
attendre(npm(rp3, 'test', '--', 'packages').ok, 'après reprise p3 : tests du domaine verts (liste d’attente comprise)');
attendre(!npm(rp3, 'test:projet').ok, 'après reprise p3 : test:projet encore rouge (API et interface à faire)');
attendre(npm(rp3, 'reprise', '--', '4').ok, 'reprise rejouée sur des fichiers déjà à jour : sans erreur');

console.log('4. Ateliers 1 et 7');
const a1 = npm(rp3, 'test:atelier1');
attendre(a1.ok && /Score : \d \/ 8/.test(a1.sortie), 'test:atelier1 affiche un score sur 8', a1.sortie);
const mesure = npm(rp3, 'tache:mesure');
attendre(!mesure.ok && /facturation/.test(mesure.sortie), 'tache:mesure : le test de facturation échoue (tâche de référence)', mesure.sortie);
writeFileSync(join(rp3, 'tests', 'mesure', 'facturation-legacy.ts'), '// cassé\n');
attendre(npm(rp3, 'tache:mesure', '--', '--reset').ok && /getUTCHours/.test(readFileSync(join(rp3, 'tests', 'mesure', 'facturation-legacy.ts'), 'utf8')), 'tache:mesure -- --reset restaure le module d’origine');
const corrigeMesure = readFileSync(join(rp3, 'tests', 'mesure', 'facturation-legacy.ts'), 'utf8').replace(
  'const heure = new Date(l.debut).getUTCHours();',
  "const heure = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', hour: '2-digit', hourCycle: 'h23' }).format(new Date(l.debut)));",
);
writeFileSync(join(rp3, 'tests', 'mesure', 'facturation-legacy.ts'), corrigeMesure);
attendre(npm(rp3, 'tache:mesure').ok, 'tache:mesure : vert une fois le fuseau corrigé (la cause attendue)');

for (const c of copies) rmSync(c, { recursive: true, force: true });
console.log(`\n${erreurs === 0 ? '✔ Tout est conforme' : `✖ ${erreurs} écart(s)`} (${Math.round((Date.now() - debut) / 1000)} s)${sansE2e ? '  · e2e non lancés (--sans-e2e)' : ''}`);
process.exitCode = erreurs === 0 ? 0 : 1;
