// Guide PDF « Le guide complet de l’IA pour Product Owner » (bonus offert aux participants).
//   node .po-labs/guide.mjs
//     → labs/ia-product-owner/Guide-complet-IA-pour-Product-Owner.pdf
//     + .po-labs/html/guide.html (source imprimée)
// Contenu aligné sur le deck (.po-build) et prolongé : prompts, modèles à remplir, questions, métriques, pièges, FAQ, plan à 90 jours.
// Identité neutre (non brandée). Parties : parts/p0…p8. Impression : Chrome via playwright-core (marges CSS @page, numérotation « n / N »).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import { CSS, insecables, AUTEUR, ANNEE } from './lib.mjs';
import { cover, intro } from './parts/p0-intro.mjs';
import { p1 } from './parts/p1-bases.mjs';
import { p2 } from './parts/p2-limites.mjs';
import { p3 } from './parts/p3-opportunites.mjs';
import { p4 } from './parts/p4-workflow.mjs';
import { p5 } from './parts/p5-cadrer.mjs';
import { p6 } from './parts/p6-methode.mjs';
import { p7a } from './parts/p7a-prompts.mjs';
import { p7b } from './parts/p7b-modeles.mjs';
import { p8 } from './parts/p8-annexes.mjs';

const ICI = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1'));
const RACINE = path.resolve(ICI, '..');
const SORTIE = path.join(RACINE, 'labs', 'ia-product-owner');
const HTML = path.join(ICI, 'html');
fs.mkdirSync(HTML, { recursive: true });
fs.mkdirSync(SORTIE, { recursive: true });

const portrait = `data:image/png;base64,${fs.readFileSync(path.join(RACINE, 'assets', 'houssem-formateur.png')).toString('base64')}`;

const body = [cover(portrait), intro(), p1(), p2(), p3(), p4(), p5(), p6(), p7a(), p7b(), p8(portrait)].join('\n');
const TITRE = 'Le guide complet de l’IA pour Product Owner';
const page = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${TITRE} · ${AUTEUR}</title>
<meta name="author" content="${AUTEUR}"><meta name="keywords" content="IA, Product Owner, user story, priorisation, RGPD, AI Act">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>${CSS}</style></head><body>${insecables(body)}</body></html>`;

let chromium;
for (const base of [import.meta.url, process.env.PW_BASE, 'C:/Users/ASUS/AppData/Local/Temp/ia134pw/package.json'].filter(Boolean)) {
  try {
    ({ chromium } = createRequire(base)('playwright-core'));
    break;
  } catch {}
}
if (!chromium) throw new Error('playwright-core introuvable : PW_BASE=<dossier>/package.json');
const f = path.join(HTML, 'guide.html');
fs.writeFileSync(f, page);
const br = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const pg = await br.newPage();
await pg.goto(`file:///${f.split(path.sep).join('/')}`, { waitUntil: 'networkidle' });
await pg.evaluate(() => document.fonts.ready);
const pdf = await pg.pdf({ preferCSSPageSize: true, printBackground: true, outline: true, tagged: true });
await br.close();
const out = path.join(SORTIE, 'Guide-complet-IA-pour-Product-Owner.pdf');
const brut = path.join(HTML, 'brut.pdf');
fs.writeFileSync(brut, pdf);
// Métadonnées (titre, auteur, mots-clés) : pypdf conserve les signets.
const meta = spawnSync('python', [path.join(ICI, 'meta.py'), brut, brut.replace('brut.pdf', 'final.pdf'), TITRE, AUTEUR], { encoding: 'utf8' });
if (meta.status !== 0) console.warn('métadonnées non écrites :', meta.stderr || meta.error);
const final = meta.status === 0 ? fs.readFileSync(brut.replace('brut.pdf', 'final.pdf')) : pdf;
try {
  fs.writeFileSync(out, final);
  console.log('→', path.relative(RACINE, out), `(${Math.round(final.length / 1024)} Ko)`);
} catch (e) {
  if (e.code !== 'EBUSY') throw e;
  console.warn('⚠ fichier ouvert dans un lecteur, NON mis à jour :', out);
}
// Copie dans le deck : bouton « Bonus » de la barre d'outils (à utiliser APRÈS la formation).
// Après la 1re copie, relancer node .po-build/build.mjs pour câbler meta.bonus.
try {
  const dest = path.join(RACINE, 'slides', 'ia-product-owner', 'assets');
  fs.mkdirSync(dest, { recursive: true });
  fs.writeFileSync(path.join(dest, 'Guide-complet-IA-pour-Product-Owner.pdf'), final);
  console.log('→ slides/ia-product-owner/assets/Guide-complet-IA-pour-Product-Owner.pdf');
} catch (e) {
  console.warn('⚠ copie dans le deck non faite :', e.message);
}
