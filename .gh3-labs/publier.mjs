// Publie (ou met à jour) le dépôt modèle public github.com/houssemeddinelassoued/covoit-copilot
// à partir de labs/gh300-github-copilot/covoit-copilot (sans node_modules ni export).
//
//   node .gh3-labs/publier.mjs "message de commit"            → montre les changements, ne pousse pas
//   node .gh3-labs/publier.mjs "message de commit" --pousser  → commit + push (crée le dépôt au premier passage)
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ICI = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1'));
const SOURCE = path.resolve(ICI, '..', 'labs', 'gh300-github-copilot', 'covoit-copilot');
const NOM = 'houssemeddinelassoued/covoit-copilot';
const DESCRIPTION = 'Covoit : dépôt d’entraînement GitHub Copilot (certification GH-300). Node.js sans dépendance, bugs et failles volontaires.';
const EXCLUS = new Set(['node_modules', 'export', '.git']);

const [message] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const pousser = process.argv.includes('--pousser');
if (!message) {
  console.error('usage : node .gh3-labs/publier.mjs "message de commit" [--pousser]');
  process.exit(1);
}
const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const existe = (() => {
  try {
    run('gh', ['repo', 'view', NOM, '--json', 'name']);
    return true;
  } catch {
    return false;
  }
})();

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'covoit-publi-'));
const depot = path.join(tmp, 'depot');
if (existe) {
  run('git', ['clone', '-q', `https://github.com/${NOM}.git`, 'depot'], tmp);
  for (const f of run('git', ['ls-files', '-z'], depot).split('\0').filter(Boolean)) fs.rmSync(path.join(depot, f));
} else {
  fs.mkdirSync(depot);
  run('git', ['init', '-q', '-b', 'main'], depot);
}
const copier = (de, vers) => {
  for (const e of fs.readdirSync(de, { withFileTypes: true })) {
    if (EXCLUS.has(e.name)) continue;
    const a = path.join(de, e.name);
    const b = path.join(vers, e.name);
    if (e.isDirectory()) {
      fs.mkdirSync(b, { recursive: true });
      copier(a, b);
    } else fs.copyFileSync(a, b);
  }
};
copier(SOURCE, depot);
run('git', ['add', '-A'], depot);
const etat = run('git', ['status', '--short'], depot);
if (!etat.trim()) {
  console.log('Rien à publier : le dépôt GitHub est déjà à jour.');
  process.exit(0);
}
console.log(etat);
if (!pousser) {
  console.log(`(aperçu seulement : relancer avec --pousser pour publier sur ${NOM})`);
  process.exit(0);
}
run('git', ['commit', '-q', '-m', message], depot);
if (existe) run('git', ['push', '-q', 'origin', 'HEAD'], depot);
else run('gh', ['repo', 'create', NOM, '--public', '--description', DESCRIPTION, '--source', depot, '--push'], depot);
run('gh', ['repo', 'edit', NOM, '--template', '--add-topic', 'github-copilot', '--add-topic', 'gh-300', '--add-topic', 'training']);
console.log(`→ publié : https://github.com/${NOM} (dépôt modèle)`);
