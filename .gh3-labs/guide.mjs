// Guide des labs + fiche de révision « GitHub Copilot · Certification GH-300 » (ib Cegos, 1 jour).
//   node .gh3-labs/guide.mjs
//     → labs/gh300-github-copilot/Guide-des-labs-GH300.pdf        (+ copie slides/gh300-github-copilot/assets/guide-labs-gh300.pdf : bouton « Labs »)
//     → labs/gh300-github-copilot/Fiche-de-revision-GH300.pdf     (+ copie …/assets/revision-gh300.pdf : bouton « Bonus »)
//     → slides/gh300-github-copilot/assets/covoit-copilot.zip     (le dépôt des labs, bouton « Labs »)
// Sources : labs/gh300-github-copilot/guide/ (00-intro.md, 10-labs.md, annexe-*.md, même format que .dap-labs),
//           labs/gh300-github-copilot/revision/domaines.md (un bloc « # Domaine N · … » par page, colonnes <!-- col -->),
//           .gh3-build/exam.json (la banque de l’examen blanc, partagée avec le deck).
// Puis relancer node .gh3-build/build.mjs pour câbler les boutons Labs et Bonus.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';

const ICI = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1'));
const RACINE = path.resolve(ICI, '..');
const LABS = path.join(RACINE, 'labs', 'gh300-github-copilot');
const SRC = path.join(LABS, 'guide');
const DECK_ASSETS = path.join(RACINE, 'slides', 'gh300-github-copilot', 'assets');
const TITRE = 'Guide des labs · GitHub Copilot · Certification GH-300';
const TITRE_REV = 'Fiche de révision · GitHub Copilot · Certification GH-300';
const AUTEUR = 'Houssem Eddine LASSOUED · ib Cegos';
const lire = (f) => fs.readFileSync(path.join(SRC, f), 'utf8').replace(/\r\n/g, '\n');

// ─── Mini Markdown (titres, listes imbriquées, blocs de code, tableaux, `code`, **gras**) ──
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s) => {
  // Les `code` sont mis de côté avant le gras / l’italique, pour qu’un **gras `avec du code`** reste valide.
  const codes = [];
  const sans = s.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(`<code>${esc(c)}</code>`) - 1}\u0000`);
  return esc(sans)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(«\u0000])\*([^*\s][^*]*?)\*(?=[\s).,;:!?»\u0000]|$)/g, '$1<em>$2</em>')
    .replace(/\u0000(\d+)\u0000/g, (_, i) => codes[Number(i)]);
};

function md(src) {
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;
  const isItem = (l) => /^(\s*)(-|\d+\.) /.test(l);
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) {
      i++;
      continue;
    }
    const fence = l.match(/^(\s*)```(\w*)/);
    if (fence) {
      const ind = fence[1].length;
      const buf = [];
      i++;
      while (i < lines.length && !/^\s*```/.test(lines[i])) buf.push(lines[i++].slice(ind));
      i++;
      out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`);
      continue;
    }
    if (l.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]);
      const cells = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const head = cells(rows[0]);
      const body = rows.slice(2).map(cells);
      out.push(
        `<table><thead><tr>${head.map((h) => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${body
          .map((r) => `<tr>${r.map((c) => `<td>${c === '☐' ? '<span class="box"></span>' : inline(c)}</td>`).join('')}</tr>`)
          .join('')}</tbody></table>`,
      );
      continue;
    }
    const h = l.match(/^(#{1,4}) (.+)/);
    if (h) {
      out.push(`<h${h[1].length + 1}>${inline(h[2])}</h${h[1].length + 1}>`);
      i++;
      continue;
    }
    if (isItem(l)) {
      const ordered = /^\s*\d+\. /.test(l);
      const items = [];
      while (i < lines.length) {
        if (!lines[i].trim()) {
          let j = i;
          while (j < lines.length && !lines[j].trim()) j++;
          if (j < lines.length && /^(-|\d+\.) /.test(lines[j]) && /^\d+\. /.test(lines[j]) === ordered) {
            i = j;
            continue;
          }
          break;
        }
        const m = lines[i].match(/^(\s*)(-|\d+\.) (.*)/);
        if (!m || m[1].length > 0) break;
        const body = [m[3]];
        i++;
        while (i < lines.length && (lines[i].startsWith('   ') || (!lines[i].trim() && i + 1 < lines.length && lines[i + 1].startsWith('   ')))) {
          body.push(lines[i].replace(/^ {3}/, ''));
          i++;
        }
        items.push(body.join('\n'));
      }
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag}>${items.map((it) => `<li><div>${md(it).replace(/^<p>([\s\S]*?)<\/p>/, '$1')}</div></li>`).join('')}</${tag}>`);
      continue;
    }
    const buf = [];
    while (i < lines.length && lines[i].trim() && !isItem(lines[i]) && !/^(#|\||\s*```)/.test(lines[i])) buf.push(lines[i++]);
    out.push(`<p>${inline(buf.join(' '))}</p>`);
  }
  return out.join('\n');
}

// Découpe « ## Titre » ; un « ## » dans un bloc de code ne compte pas.
const sections = (src) => {
  const map = {};
  let cur = null;
  let fence = false;
  for (const l of src.split('\n')) {
    if (/^\s*```/.test(l)) fence = !fence;
    const h = !fence && l.match(/^## (.+)$/);
    if (h) map[(cur = h[1].trim())] = [];
    else if (cur) map[cur].push(l);
  }
  for (const k of Object.keys(map)) map[k] = map[k].join('\n').trim();
  return map;
};

// Découpe un fichier en blocs « # Titre » (hors blocs de code).
const blocs = (src) => {
  const out = [];
  let fence = false;
  for (const l of src.split('\n')) {
    if (/^\s*```/.test(l)) fence = !fence;
    if (!fence && /^# /.test(l)) out.push([l]);
    else if (out.length) out[out.length - 1].push(l);
  }
  return out.map((b) => b.join('\n'));
};

const html2 = (s) =>
  md(s)
    .replace(/<li><div>☐ /g, '<li><span class="box"></span><div>')
    .replace(/&lt;(\/?)kbd&gt;/g, '<$1kbd>');

// ─── Lecture des labs ───────────────────────────────────────────────────────
const fichiersLabs = fs.readdirSync(SRC).filter((f) => /^[1-9]\d-.*\.md$/.test(f)).sort();
const labs = [];
for (const f of fichiersLabs) {
  for (const b of blocs(lire(f))) {
    const titre = b.match(/^# (.+)$/m)[1].trim();
    const ligne = b.match(/^\|([^|]+)\|([^|]+)\|([^|]+)\|([^|]+)\|([^|]+)\|([^|]+)\|([^|]+)\|$/m);
    if (!ligne) throw new Error(`${f} « ${titre} » : ligne de méta (7 colonnes) manquante`);
    const [tag, module, duree, moment, defi, profil, fichiers] = ligne.slice(1).map((c) => c.trim());
    labs.push({ tag, module, duree, moment, defi, profil, fichiers, titre, s: sections(b), f });
  }
}
const GENRE = (a) => a.tag.split(' ')[0];
const TON = (a) => (/^Après-midi/.test(a.moment) ? 'navy' : 'teal');

const bloc = (a, k) => (a.s[k] ? html2(a.s[k]) : '');
const CONNUES = ['Objectif', 'Point de départ', 'Étapes', 'Livrable', 'Astuces', 'Pièges à éviter', 'Bonus', 'Coincé ?'];
const extras = (a, ou) => {
  const cles = Object.keys(a.s);
  const iEtapes = cles.indexOf('Étapes');
  return cles
    .filter((k, i) => !CONNUES.includes(k) && (ou === 'avant' ? i < iEtapes : i > iEtapes))
    .map((k) => `<h3${/coup de pouce|indices/i.test(k) ? ' class="hint"' : ''}>${inline(k)}</h3><div class="${/coup de pouce|indices/i.test(k) ? 'hintlist' : ''}">${bloc(a, k)}</div>`)
    .join('');
};
const pageLab = (a) => {
  const [petit, ...reste] = a.tag.split(' ');
  const grand = reste.join(' ');
  return `
<section class="atelier t-${TON(a)}">
  <header>
    <div class="num"><span>${esc(petit)}</span><b${grand.length > 4 ? ' class="long"' : ''}>${esc(grand)}</b></div>
    <div class="ttl">
      <div class="mod">${esc(a.module)}</div>
      <h2>${inline(a.titre)}</h2>
      <div class="chips"><span class="chip">⏱ ${esc(a.duree)}</span><span class="chip">${esc(a.moment)}</span><span class="chip defi">${esc(a.defi)}</span><span class="chip">${esc(a.profil)}</span></div>
      <div class="files">${inline(a.fichiers)}</div>
    </div>
  </header>
  <div class="obj"><div class="cap">Objectif</div>${bloc(a, 'Objectif')}</div>
  <div class="grid">
    <div class="main">
      <h3>Point de départ</h3>${bloc(a, 'Point de départ')}
      ${extras(a, 'avant')}
      <h3>Étapes</h3><div class="steps">${bloc(a, 'Étapes')}</div>
      ${extras(a, 'apres')}
    </div>
    <aside>
      <div class="done"><div class="cap">C’est terminé quand…</div>${bloc(a, 'Livrable').replace(/<li><div>/g, '<li><span class="box"></span><div>')}</div>
      ${a.s.Astuces ? `<div class="tips"><div class="cap">Astuces</div>${bloc(a, 'Astuces')}</div>` : ''}
      ${a.s['Pièges à éviter'] ? `<div class="traps"><div class="cap">Pièges à éviter</div>${bloc(a, 'Pièges à éviter')}</div>` : ''}
      ${a.s.Bonus ? `<div class="bonus"><div class="cap">Bonus</div>${bloc(a, 'Bonus')}</div>` : ''}
      ${a.s['Coincé ?'] ? `<div class="help"><div class="cap">Coincé ?</div>${bloc(a, 'Coincé ?')}</div>` : ''}
    </aside>
  </div>
</section>`;
};

// ─── Intro (pages) et annexes ───────────────────────────────────────────────
const colonnes = (src) => {
  const [g, d] = src.split(/^<!-- col -->$/m);
  return d === undefined ? html2(g) : `<div class="two"><div>${html2(g)}</div><div>${html2(d)}</div></div>`;
};
const pagesIntro = lire('00-intro.md')
  .split(/^<!-- page -->$/m)
  .map((p) => p.trim())
  .filter(Boolean);
const pageIntro = (p) => {
  const t = p.match(/^# (.+)\n/);
  return `<section class="intro">${t ? `<h2>${inline(t[1])}</h2>` : ''}${colonnes(t ? p.slice(t[0].length) : p)}</section>`;
};

const TON_ANX = ['teal', 'navy', 'violet', 'teal'];
const annexes = fs
  .readdirSync(SRC)
  .filter((f) => /^annexe-[a-z]\.md$/.test(f))
  .sort()
  .map((f, i) => {
    const src = lire(f);
    const t = src.match(/^# Annexe ([A-Z]) · (.+)$/m);
    if (!t) throw new Error(`${f} : titre « # Annexe X · … » manquant`);
    const corps = src.replace(/^# .+$/m, '').trim();
    const [g, d = ''] = corps.split(/^<!-- col -->$/m);
    return { lettre: t[1], titre: t[2], ton: TON_ANX[i % TON_ANX.length], g: html2(g), d: html2(d) };
  });
const pageAnnexe = (x) => `
<section class="annexe t-${x.ton}">
  <div class="ahead"><div class="lt">${x.lettre}</div><div><div class="k">Annexe ${x.lettre} · cheat sheet</div><h2>${inline(x.titre)}</h2></div></div>
  <div class="two"><div>${x.g}</div><div>${x.d}</div></div>
</section>`;

// ─── Sommaire ───────────────────────────────────────────────────────────────
const parMoment = [
  ['Matin', (a) => /^Matin/.test(a.moment)],
  ['Après-midi', (a) => /^Après-midi/.test(a.moment)],
];
// Couverture + intro + sommaire, puis 1 page par lab, les annexes et la grille de réponses.
const PREMIER_LAB = 1 + pagesIntro.length + 2;
const pageDe = (a) => PREMIER_LAB + labs.indexOf(a);
const PAGE_GRILLE = PREMIER_LAB + labs.length + annexes.length;
const sommaire = `<table class="toc"><tbody>${parMoment
  .map(([nom, test]) => `<tr class="sep"><td colspan="5">${nom}</td></tr>${labs.filter(test).map((a) => `<tr><td>${esc(a.tag)}</td><td>${inline(a.titre)}</td><td>${esc(a.duree)}</td><td>${esc(a.defi)}</td><td class="pg">${pageDe(a)}</td></tr>`).join('')}`)
  .join('')}<tr class="sep"><td colspan="5">Annexes</td></tr>${annexes
  .map((x, i) => `<tr><td>${x.lettre}</td><td colspan="3">${inline(x.titre)}</td><td class="pg">${PREMIER_LAB + labs.length + i}</td></tr>`)
  .join('')}<tr><td>—</td><td colspan="3">Grille de réponses de l’examen blanc</td><td class="pg">${PAGE_GRILLE}</td></tr></tbody></table>`;

// ─── Charte ib Cegos (logo réel, ruban) ─────────────────────────────────────
const dataUri = (f, type) => `data:${type};base64,${fs.readFileSync(f).toString('base64')}`;
const LOGO = dataUri(path.join(RACINE, 'assets', 'ib-cegos', 'logo-ib-cegos.png'), 'image/png');
const RUBAN = `<svg class="ribbon" viewBox="0 0 207.96 308.12" preserveAspectRatio="none"><path d="M200.26 284.12C154.55 204.31 11.31 246.07 36.33 288.58 58.16 325.66 150.48 259.36 128.31 193.72 116.25 158.02 50.11 142.71 28.36 119.75 7.97 98.23 8.74 83.42 8.92 0.02" fill="none" stroke="#A1EAE6" stroke-width="5"/></svg>`;
const couverture = (kicker, titre, sous, sub) => `
<section class="cover">
  <div class="band"></div><img class="logoimg" src="${LOGO}" alt="ib Cegos">
  ${RUBAN}
  <div class="inner">
    <div class="kicker">${kicker}</div>
    <h1>${titre}<br><span>${sous}</span></h1>
    <p class="sub">${sub}</p>
    <div class="who">${AUTEUR}</div>
  </div>
  <div class="foot">Version du ${DATE} · compétences mesurées au 7 août 2026 · les noms d’options de VS Code et de Copilot évoluent vite : en cas d’écart, fiez-vous à l’écran et à docs.github.com</div>
</section>`;
const DATE = '11 décembre 2026';
const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Carlito:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap">';
const CSS = fs.readFileSync(path.join(ICI, 'guide.css'), 'utf8');

// ─── Grille de réponses de l'examen blanc ───────────────────────────────────
const EXAM = JSON.parse(fs.readFileSync(path.join(RACINE, '.gh3-build', 'exam.json'), 'utf8'));
const ligneGrille = (n) => `<div class="row"><b>${n}</b>${'ABCD'.split('').map((l) => `<span>${l}</span>`).join('')}<i></i></div>`;
const grille = `
<section class="grille">
  <h2>Grille de réponses · examen blanc</h2>
  <p class="small">Entourez une lettre par question, ajoutez « ? » en marge quand vous doutez. Au corrigé : un point par bonne réponse, notez les numéros manqués.</p>
  <div class="cols"><div>${EXAM.slice(0, 25).map((q) => ligneGrille(q.n)).join('')}</div><div>${EXAM.slice(25).map((q) => ligneGrille(q.n)).join('')}</div></div>
  <div class="score"><div><div class="cap">Mon score</div>…… / 50</div><div><div class="cap">Numéros manqués</div></div><div><div class="cap">Mes deux domaines à revoir</div></div></div>
</section>`;

const nbLabs = labs.length;
const guide = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${TITRE}</title>${FONTS}<style>${CSS}</style></head><body>
${couverture('Certification Microsoft GH-300 · 1 jour · classe virtuelle', 'GitHub Copilot', 'Le guide des labs', `${nbLabs} labs sur le dépôt Covoit · étapes, coups de pouce, pièges à éviter<br>${annexes.length} fiches mémo en annexe · la grille de réponses de l’examen blanc`)}
${pagesIntro.map(pageIntro).join('\n')}
<section class="intro"><h2>Sommaire</h2>${sommaire}<div class="notes"><div class="cap">Mes notes</div></div></section>
${labs.map(pageLab).join('\n')}
${annexes.map(pageAnnexe).join('\n')}
${grille}
</body></html>`;

// ─── Fiche de révision (bonus) ──────────────────────────────────────────────
const MODS = { 1: 'IA responsable', 2: 'Données et architecture', 3: 'Fonctionnalités', 4: 'Prompts et contexte', 5: 'Productivité, tests, sécurité', 6: 'Confidentialité, garde-fous' };
const domaines = blocs(fs.readFileSync(path.join(LABS, 'revision', 'domaines.md'), 'utf8').replace(/\r\n/g, '\n')).map((b) => {
  const t = b.match(/^# (.+)$/m)[1];
  const [titre, poids] = t.split(/ · (?=[\d–]+ %$)/);
  const corps = b.replace(/^# .+$/m, '').trim();
  const [g, d = ''] = corps.split(/^<!-- col -->$/m);
  return `<section class="dom"><div class="dhead"><div class="k">${esc(poids ?? '')}</div><h2>${inline(titre)}</h2></div><div class="two"><div>${html2(g)}</div><div>${html2(d)}</div></div></section>`;
});
const L = 'ABCD';
const qa = (q) => `<div class="q"><div class="n">${q.n}</div><div><div class="m">Module ${q.mod} · ${esc(MODS[q.mod])}</div><div class="qt">${inline(q.q)}</div>${q.opts
  .map((o, i) => `<div class="${i === q.ok ? 'ok' : 'no'}">${L[i]}. ${inline(o)}${i === q.ok ? ' ✓' : ''}</div>`)
  .join('')}<div class="why">${inline(q.why)}</div></div></div>`;
const revision = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${TITRE_REV}</title>${FONTS}<style>${CSS}</style></head><body>
${couverture('Certification Microsoft GH-300 · à garder après la formation', 'GitHub Copilot', 'La fiche de révision', 'L’essentiel des six domaines de l’examen<br>Les 50 questions de l’examen blanc, corrigées et expliquées')}
${domaines.join('\n')}
<section class="qa"><h2>L’examen blanc corrigé · questions 1 à 50</h2>${EXAM.map(qa).join('')}</section>
</body></html>`;

// ─── Impression ─────────────────────────────────────────────────────────────
fs.mkdirSync(path.join(ICI, 'html'), { recursive: true });
let chromium;
for (const base of [import.meta.url, process.env.PW_BASE, 'C:/Users/ASUS/AppData/Local/Temp/ia134pw/package.json'].filter(Boolean)) {
  try {
    ({ chromium } = createRequire(base)('playwright-core'));
    break;
  } catch {}
}
if (!chromium) throw new Error('playwright-core introuvable : PW_BASE=<dossier>/package.json');
const br = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });

const imprimer = async (html, nom, titre, sujet, copie) => {
  const fHtml = path.join(ICI, 'html', `${nom}.html`);
  fs.writeFileSync(fHtml, html);
  const pg = await br.newPage();
  await pg.goto(`file:///${fHtml.split(path.sep).join('/')}`, { waitUntil: 'networkidle' });
  await pg.evaluate(() => document.fonts.ready);
  const pdf = await pg.pdf({ preferCSSPageSize: true, printBackground: true, outline: true, tagged: true });
  await pg.close();
  const brut = path.join(ICI, 'html', `${nom}-brut.pdf`);
  const final = path.join(ICI, 'html', `${nom}-final.pdf`);
  fs.writeFileSync(brut, pdf);
  const meta = spawnSync('python', [path.join(ICI, 'meta.py'), brut, final, titre, AUTEUR, sujet], { encoding: 'utf8' });
  if (meta.status !== 0) console.warn('métadonnées non écrites :', meta.stderr || meta.error);
  const octets = meta.status === 0 ? fs.readFileSync(final) : pdf;
  const dest = path.join(LABS, `${nom}.pdf`);
  fs.writeFileSync(dest, octets);
  fs.mkdirSync(DECK_ASSETS, { recursive: true });
  fs.writeFileSync(path.join(DECK_ASSETS, copie), octets);
  console.log('→', path.relative(RACINE, dest), `(${Math.round(octets.length / 1024)} Ko) + assets/${copie}`);
};
await imprimer(guide, 'Guide-des-labs-GH300', TITRE, 'Guide des labs de la formation GitHub Copilot (GH-300), dépôt Covoit', 'guide-labs-gh300.pdf');
await imprimer(revision, 'Fiche-de-revision-GH300', TITRE_REV, 'Fiche de révision et examen blanc corrigé (GH-300)', 'revision-gh300.pdf');
await br.close();

// ─── Le dépôt Covoit en zip (sans node_modules ni export) ───────────────────
const DEPOT = path.join(LABS, 'covoit-copilot');
const zip = path.join(DECK_ASSETS, 'covoit-copilot.zip');
fs.rmSync(zip, { force: true });
const py = `import os, sys, zipfile
src, dst = sys.argv[1], sys.argv[2]
with zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) as z:
    for root, dirs, files in os.walk(src):
        dirs[:] = [d for d in dirs if d not in ('node_modules', 'export', '.git')]
        for f in files:
            p = os.path.join(root, f)
            z.write(p, os.path.join('covoit-copilot', os.path.relpath(p, src)))
`;
const z = spawnSync('python', ['-c', py, DEPOT, zip], { encoding: 'utf8' });
if (z.status !== 0) throw new Error(`zip : ${z.stderr}`);
fs.copyFileSync(zip, path.join(LABS, 'covoit-copilot.zip'));
console.log('→', path.relative(RACINE, zip), `(${Math.round(fs.statSync(zip).size / 1024)} Ko)`);
