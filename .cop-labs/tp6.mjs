// TP 6 (prolongation) « Livraison orchestrée : de l’Issue à la revue humaine » — GitHub Copilot · Niveau avancé.
//   node .cop-labs/tp6.mjs   → .cop-labs/html/tp6-enonce.html + .cop-labs/html/tp6-guide.html
//                             + labs/copilot-avance/TP6-Enonce-Livraison-orchestree.pdf
//                             + labs/copilot-avance/TP6-Guide-Livraison-orchestree.pdf
//                             + copies slides/copilot-avance/assets/tp6-enonce.pdf et tp6-guide.pdf
//                               (bouton « Labs » du deck, câblé par node .cop-build/build.mjs)
// Sources : labs/copilot-avance/tp6/enonce.md et labs/copilot-avance/tp6/guide/*.md, lus dans l’ordre des noms :
//   00-mode-emploi.md          « # Mode d’emploi » + sections « ## »
//   NN-phase-k.md              « # Phase k · Titre », ligne « | durée | moment | fichiers | », puis Objectif,
//                              Point de départ, [sections libres], Étapes, Indices, Livrable, Pièges à observer,
//                              Bonus, Coincé ?
//   tout autre « # Titre »     fiche en deux colonnes séparées par <!-- col --> (patterns, fonctionnalités, annexes)
// Impression : Chrome via playwright-core (même environnement que guide.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { esc, inline, sections, html2 } from './md.mjs';

const ICI = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1'));
const RACINE = path.resolve(ICI, '..');
const LABS = path.join(RACINE, 'labs', 'copilot-avance');
const SRC = path.join(LABS, 'tp6');
const ASSETS = path.join(RACINE, 'slides', 'copilot-avance', 'assets');
const VERSION = 'Version du 15 décembre 2026 · versions des actions GitHub vérifiées le 15 décembre 2026';
const lire = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');

const CSS_BASE = fs.readFileSync(path.join(ICI, 'guide.css'), 'utf8');
const CSS_TP6 = `
.atelier .num { width: 26mm; }
.atelier .main { font-size: 9.3pt; }
.atelier .main pre { font-size: 7.6pt; line-height: 1.38; }
.atelier .num span { font-size: 6.6pt; }
.hints { margin-top: 2mm; background: #fff8e6; border: 1px solid #f3dca0; border-radius: 8px; padding: 2.4mm 3.4mm; }
.hints .cap { color: #8a5a00; }
.hints ol > li::before { background: #d98a00; content: "i" counter(n); width: 22px; font-size: 7.4pt; }
.fiche { break-before: page; }
.fiche h3 { margin-top: 3.5mm; }
.fiche p { font-size: 8.8pt; }
.fiche pre { font-size: 7.5pt; }
.foot-note { margin-top: 3mm; font-size: 8pt; color: var(--muted); }
/* Énoncé */
.enonce .band { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid var(--navy); padding-bottom: 3mm; margin-bottom: 3mm; }
.enonce .band .k { font: 700 8.5pt "Montserrat"; letter-spacing: .12em; text-transform: uppercase; color: var(--violet); }
.enonce .band h1 { margin: 1.5mm 0 2mm; font-size: 20pt; line-height: 1.12; color: var(--navy); }
.enonce .band h1 span { color: var(--electric); }
.enonce .band .logo .dap { font-size: 13pt; } .enonce .band .logo .inst { font-size: 12pt; }
.enonce .band .logo .dap svg { width: 14px; height: 10px; top: -4px; }
.enonce h2 { font-size: 12pt; color: var(--blue); margin: 4mm 0 1.2mm; break-after: avoid; }
.enonce .obj { margin: 0 0 2mm; }
.enonce table { font-size: 8.5pt; break-inside: avoid; }
.enonce .two { gap: 6mm; }
`;

const logo = `<div class="logo"><div><span class="dap">DOCAPOSTE<svg viewBox="0 0 30 20" width="30" height="20"><rect x="0" y="2" width="30" height="3.4" rx="1.7"/><rect x="6" y="8.3" width="24" height="3.4" rx="1.7"/><rect x="12" y="14.6" width="18" height="3.4" rx="1.7"/></svg></span><span class="inst">Institute</span></div></div>`;
const doc = (titre, corps) => `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${esc(titre)}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&family=Open+Sans:ital,wght@0,400;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap">
<style>${CSS_BASE}${CSS_TP6}</style></head><body>${corps}</body></html>`;

// ─── Énoncé ─────────────────────────────────────────────────────────────────
const en = sections(lire(path.join(SRC, 'enonce.md')));
const titreEnonce = lire(path.join(SRC, 'enonce.md')).match(/^# (.+)$/m)[1];
const enH = (k) => {
  if (!en[k]) throw new Error(`enonce.md : section « ${k} » manquante`);
  return html2(en[k]);
};
const enonce = doc(
  `Énoncé · ${titreEnonce}`,
  `<section class="enonce">
  <div class="band">
    <div>
      <div class="k">Énoncé · prolongation · 60 min · individuel · classe virtuelle</div>
      <h1>TP 6 · Livraison orchestrée<br><span>de l’Issue à la revue humaine</span></h1>
      <div class="chips"><span class="chip">GitHub Copilot · niveau avancé</span><span class="chip">Fil rouge SalleLibre</span><span class="chip">Agents · skills · CI/CD</span></div>
    </div>
    ${logo}
  </div>
  <div class="obj"><div class="cap">En une phrase</div>${enH('En une phrase')}</div>
  <h2>Le contexte</h2>${enH('Le contexte')}
  <h2>Point de départ</h2>${enH('Point de départ')}
  <h2>Le parcours imposé</h2>${enH('Le parcours imposé')}
  <h2>Vos deux choix</h2>${enH('Vos deux choix')}
  <h2>Les règles</h2>${enH('Les règles')}
  <div class="two">
    <div><h2>Ce que vous livrez</h2>${enH('Ce que vous livrez')}<h2>Restitution</h2>${enH('Restitution')}</div>
    <div><h2>Critères d’évaluation (sur 10)</h2>${enH('Critères d’évaluation (sur 10)')}</div>
  </div>
  <div class="foot-note">Houssem Eddine LASSOUED · Docaposte Institute · ${VERSION}. Guide pas à pas : « TP 6 · Guide » (bouton Labs).</div>
</section>`,
);

// ─── Guide ──────────────────────────────────────────────────────────────────
const TON_PHASE = { 1: 'teal', 2: 'blue', 3: 'violet', 4: 'green', 5: 'pink', 6: 'navy' };
const TON_FICHE = ['violet', 'violet', 'teal', 'navy', 'blue', 'coral'];
const CONNUES = ['Objectif', 'Point de départ', 'Étapes', 'Indices', 'Livrable', 'Pièges à observer', 'Bonus', 'Coincé ?'];
const fichiers = fs
  .readdirSync(path.join(SRC, 'guide'))
  .filter((f) => /^\d\d-.+\.md$/.test(f))
  .sort();

let iFiche = 0;
const pages = [];
const sommaire = [];
for (const f of fichiers) {
  const src = lire(path.join(SRC, 'guide', f));
  const titre = src.match(/^# (.+)$/m)?.[1];
  if (!titre) throw new Error(`${f} : titre « # … » manquant`);
  const s = sections(src);
  const bloc = (k) => (s[k] ? html2(s[k]) : '');
  if (/^Mode d’emploi$/.test(titre)) {
    // « <!-- page: Titre --> » ouvre une nouvelle page d’introduction.
    const morceaux = src.replace(/^# .+$/m, '').split(/^<!-- page: (.+) -->$/m);
    for (let i = 0; i < morceaux.length; i += 2) {
      const t = i === 0 ? titre : morceaux[i - 1];
      const ss = sections(morceaux[i]);
      pages.push(
        `<section class="intro"><h2>${inline(t)}</h2>${Object.keys(ss)
          .map((k) => `<h3>${inline(k)}</h3>${html2(ss[k])}`)
          .join('')}${i > 0 ? '@@SOMMAIRE@@<div class="notes"><div class="cap">Mes notes : pattern, fonctionnalité, numéro d’Issue</div></div>' : ''}</section>`,
      );
    }
    continue;
  }
  const ph = titre.match(/^Phase (\d) · (.+)$/);
  if (ph) {
    const n = Number(ph[1]);
    const ligne = src.match(/^\| ([^|]+) \| ([^|]+) \| ([^|]+) \|$/m);
    if (!ligne) throw new Error(`${f} : ligne « | durée | moment | fichiers | » manquante`);
    for (const k of ['Objectif', 'Étapes', 'Livrable', 'Pièges à observer']) if (!s[k]) throw new Error(`${f} : section « ${k} » manquante`);
    const cles = Object.keys(s);
    const iEt = cles.indexOf('Étapes');
    const libres = (avant) =>
      cles
        .filter((k, i) => !CONNUES.includes(k) && (avant ? i < iEt : i > iEt))
        .map((k) => `<h3>${inline(k)}</h3>${bloc(k)}`)
        .join('');
    sommaire.push([`Phase ${n}`, ph[2], ligne[1].trim()]);
    pages.push(`
<section class="atelier t-${TON_PHASE[n]}">
  <header>
    <div class="num"><span>PHASE</span><b>${n}</b></div>
    <div class="ttl">
      <div class="mod">TP 6 · Livraison orchestrée</div>
      <h2>${inline(ph[2])}</h2>
      <div class="chips"><span class="chip">⏱ ${esc(ligne[1].trim())}</span><span class="chip">${esc(ligne[2].trim())}</span><span class="chip">Individuel</span></div>
      <div class="files">${inline(ligne[3].trim())}</div>
    </div>
  </header>
  <div class="obj"><div class="cap">Objectif</div>${bloc('Objectif')}</div>
  <div class="grid">
    <div class="main">
      ${s['Point de départ'] ? `<h3>Point de départ</h3>${bloc('Point de départ')}` : ''}
      ${libres(true)}
      <h3>Étapes</h3><div class="steps">${bloc('Étapes')}</div>
      ${s.Indices ? `<div class="hints"><div class="cap">Indices · dans l’ordre, seulement si besoin</div>${bloc('Indices')}</div>` : ''}
      ${libres(false)}
    </div>
    <aside>
      <div class="done"><div class="cap">C’est terminé quand…</div>${bloc('Livrable').replace(/<li><div>/g, '<li><span class="box"></span><div>')}</div>
      <div class="traps"><div class="cap">Pièges à observer</div>${bloc('Pièges à observer')}</div>
      ${s.Bonus ? `<div class="bonus"><div class="cap">Bonus</div>${bloc('Bonus')}</div>` : ''}
      ${s['Coincé ?'] ? `<div class="help"><div class="cap">Coincé ?</div>${bloc('Coincé ?')}</div>` : ''}
    </aside>
  </div>
</section>`);
    continue;
  }
  // Fiche deux colonnes (patterns, fonctionnalités, annexes).
  const ax = titre.match(/^Annexe ([A-Z]) · (.+)$/);
  const [tete, ...reste] = titre.split(' · ');
  const lettre = ax ? ax[1] : tete === 'Patterns' ? 'P' : tete === 'Fonctionnalités' ? 'F' : tete[0];
  const kicker = ax ? `Annexe ${ax[1]} · cheat sheet` : `Fiche · ${tete}`;
  const titreAff = ax ? ax[2] : reste.join(' · ') || tete;
  const corps = src.replace(/^# .+$/m, '').trim();
  const [g, d = ''] = corps.split(/^<!-- col -->$/m);
  sommaire.push([ax ? `Annexe ${ax[1]}` : tete, titreAff, '']);
  pages.push(`
<section class="annexe fiche t-${TON_FICHE[iFiche++ % TON_FICHE.length]}">
  <div class="ahead"><div class="lt">${esc(lettre)}</div><div><div class="k">${esc(kicker)}</div><h2>${inline(titreAff)}</h2></div></div>
  <div class="two"><div>${html2(g)}</div><div>${html2(d)}</div></div>
</section>`);
}

const toc = `<table class="toc"><tbody>${sommaire
  .map(([a, b, c]) => `<tr><td style="width:24mm">${esc(a)}</td><td>${inline(b)}</td><td style="width:16mm;color:var(--muted)">${esc(c)}</td></tr>`)
  .join('')}</tbody></table>`;

const guide = doc(
  'Guide du TP 6 · Livraison orchestrée · GitHub Copilot niveau avancé',
  `<section class="cover">
  ${logo}
  <div class="kicker">Prolongation · TP 6 · 60 min · classe virtuelle</div>
  <h1>Livraison orchestrée<br><span>de l’Issue à la revue humaine</span></h1>
  <p class="sub">Guide du TP · fil rouge SalleLibre<br>Agents, skills, CI/CD · quatre patterns d’orchestration au choix · indices ordonnés, sans corrigé</p>
  <div class="who">Houssem Eddine LASSOUED · Docaposte Institute</div>
  <div class="foot">${VERSION}</div>
</section>
${pages.join('\n').replace('@@SOMMAIRE@@', `<h3>Sommaire</h3>${toc}`)}`,
);

// ─── Impression ─────────────────────────────────────────────────────────────
const SORTIES = [
  { nom: 'tp6-enonce', html: enonce, pdf: path.join(LABS, 'TP6-Enonce-Livraison-orchestree.pdf'), deck: path.join(ASSETS, 'tp6-enonce.pdf') },
  { nom: 'tp6-guide', html: guide, pdf: path.join(LABS, 'TP6-Guide-Livraison-orchestree.pdf'), deck: path.join(ASSETS, 'tp6-guide.pdf') },
];
fs.mkdirSync(path.join(ICI, 'html'), { recursive: true });
const require = createRequire('C:/Users/ASUS/AppData/Local/Temp/ia134pw/');
const { chromium } = require('playwright-core');
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
for (const o of SORTIES) {
  const fHtml = path.join(ICI, 'html', `${o.nom}.html`);
  fs.writeFileSync(fHtml, o.html);
  const p = await b.newPage();
  await p.goto(`file:///${fHtml.split(path.sep).join('/')}`, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: o.pdf, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await p.close();
  fs.mkdirSync(ASSETS, { recursive: true });
  fs.copyFileSync(o.pdf, o.deck);
  console.log('pdf', path.relative(RACINE, o.pdf), '(+ copie', path.relative(RACINE, o.deck) + ')');
}
await b.close();
