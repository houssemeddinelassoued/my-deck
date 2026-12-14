// Guide PDF complet des Labs « Développeurs · Boostez vos performances grâce à l’IA » (Docaposte Institute).
//   node .dap-labs/guide.mjs   → .dap-labs/html/guide.html
//                               + labs/docaposte-dev-ia/Guide-des-Labs-Boostez-vos-performances-IA.pdf
//                               + slides/docaposte-dev-ia/assets/guide-labs-boostez-ia.pdf (copie pour le bouton « Labs » du deck)
// Source unique : labs/docaposte-dev-ia/guide/
//   00-intro.md      pages d’intro (séparées par <!-- page -->, deux colonnes par <!-- col -->)
//   10…70-*.md       les labs, un fichier par module ; chaque lab commence par « # Titre » + une ligne de méta :
//                    | Lab 1.1 | Sprint · module | 15 min | Jour 1 · matin | Type de défi | Profil | `fichiers` |
//                    puis ## Objectif, Point de départ, Étapes, (sections libres), Livrable, Astuces, Pièges à éviter, Bonus, Coincé ?
//   annexe-*.md      cheat sheets « # Annexe A · Titre », deux colonnes séparées par <!-- col -->
// Impression : Chrome via playwright-core (marges @page, numérotation « n / N » en marge CSS), signets et métadonnées (pypdf).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';

const ICI = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1'));
const RACINE = path.resolve(ICI, '..');
const LABS = path.join(RACINE, 'labs', 'docaposte-dev-ia');
const SRC = path.join(LABS, 'guide');
const SORTIE_HTML = path.join(ICI, 'html', 'guide.html');
const NOM_PDF = 'Guide-des-Labs-Boostez-vos-performances-IA.pdf';
const SORTIE_PDF = path.join(LABS, NOM_PDF);
const SORTIE_DECK = path.join(RACINE, 'slides', 'docaposte-dev-ia', 'assets', 'guide-labs-boostez-ia.pdf');
const TITRE = 'Guide des Labs · Boostez vos performances grâce à l’IA';
const AUTEUR = 'Houssem Eddine LASSOUED · Docaposte Institute';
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
const TON = (a) => (GENRE(a) === 'Atelier' ? 'teal' : GENRE(a) === 'Quiz' ? 'pink' : /^Jour 2/.test(a.moment) ? 'violet' : 'blue');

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

const TON_ANX = ['navy', 'blue', 'violet', 'teal', 'pink', 'coral'];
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
const parJour = [
  ['Jour 1', (a) => /^Jour 1/.test(a.moment)],
  ['Jour 2', (a) => /^Jour 2/.test(a.moment)],
];
// 1 page par lab : couverture + intro + sommaire, puis les labs dans l’ordre des fichiers, puis les annexes.
const PREMIER_LAB = 1 + pagesIntro.length + 2;
const pageDe = (a) => PREMIER_LAB + labs.indexOf(a);
const sommaire = `<table class="toc"><tbody>${parJour
  .map(([nom, test]) => `<tr class="sep"><td colspan="5">${nom}</td></tr>${labs.filter(test).map((a) => `<tr><td>${esc(a.tag.replace(/^Lab /, ''))}</td><td>${inline(a.titre)}</td><td>${esc(a.duree)}</td><td>${esc(a.defi)}</td><td class="pg">${pageDe(a)}</td></tr>`).join('')}`)
  .join('')}<tr class="sep"><td colspan="5">Annexes</td></tr>${annexes.map((x, i) => `<tr><td>${x.lettre}</td><td colspan="3">${inline(x.titre)}</td><td class="pg">${PREMIER_LAB + labs.length + i}</td></tr>`).join('')}</tbody></table>`;

// ─── Document ───────────────────────────────────────────────────────────────
const logo = `<div class="logo"><div><span class="dap">DOCAPOSTE<svg viewBox="0 0 30 20" width="30" height="20"><rect x="0" y="2" width="30" height="3.4" rx="1.7"/><rect x="6" y="8.3" width="24" height="3.4" rx="1.7"/><rect x="12" y="14.6" width="18" height="3.4" rx="1.7"/></svg></span><span class="inst">Institute</span></div></div>`;
const DATE = '10 décembre 2026';
const nbLabs = labs.filter((a) => GENRE(a) === 'Lab').length;
const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${TITRE}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&family=Open+Sans:ital,wght@0,400;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap">
<style>${fs.readFileSync(path.join(ICI, 'guide.css'), 'utf8')}</style></head><body>
<section class="cover">
  ${logo}
  <div class="kicker">Formation · 2 jours · classe virtuelle</div>
  <h1>Boostez vos performances<br><span>grâce à l’IA</span></h1>
  <p class="sub">Le guide complet des Labs · ${nbLabs} labs, ${labs.length - nbLabs} ateliers et quiz, fil rouge FrigoMalin<br>Étapes, astuces et pièges à éviter · ${annexes.length} cheat sheets en annexe</p>
  <div class="who">${AUTEUR}</div>
  <div class="foot">Version du ${DATE} · aligné sur le support de formation · les noms d’options de VS Code et de Copilot évoluent vite : en cas d’écart, fiez-vous à l’écran</div>
</section>
${pagesIntro.map(pageIntro).join('\n')}
<section class="intro"><h2>Sommaire</h2>${sommaire}<div class="notes"><div class="cap">Mes notes</div></div></section>
${labs.map(pageLab).join('\n')}
${annexes.map(pageAnnexe).join('\n')}
</body></html>`;

fs.mkdirSync(path.dirname(SORTIE_HTML), { recursive: true });
fs.writeFileSync(SORTIE_HTML, html);
console.log('html', path.relative(RACINE, SORTIE_HTML), `${labs.length} labs/ateliers, ${pagesIntro.length} pages d’intro, ${annexes.length} annexes`);

let chromium;
for (const base of [import.meta.url, process.env.PW_BASE, 'C:/Users/ASUS/AppData/Local/Temp/ia134pw/package.json'].filter(Boolean)) {
  try {
    ({ chromium } = createRequire(base)('playwright-core'));
    break;
  } catch {}
}
if (!chromium) throw new Error('playwright-core introuvable : PW_BASE=<dossier>/package.json');
const br = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const pg = await br.newPage();
await pg.goto(`file:///${SORTIE_HTML.split(path.sep).join('/')}`, { waitUntil: 'networkidle' });
await pg.evaluate(() => document.fonts.ready);
const pdf = await pg.pdf({ preferCSSPageSize: true, printBackground: true, outline: true, tagged: true });
await br.close();

const brut = path.join(ICI, 'html', 'brut.pdf');
const final = path.join(ICI, 'html', 'final.pdf');
fs.writeFileSync(brut, pdf);
const meta = spawnSync('python', [path.join(ICI, 'meta.py'), brut, final, TITRE, AUTEUR], { encoding: 'utf8' });
if (meta.status !== 0) console.warn('métadonnées non écrites :', meta.stderr || meta.error);
const octets = meta.status === 0 ? fs.readFileSync(final) : pdf;
try {
  fs.writeFileSync(SORTIE_PDF, octets);
  console.log('→', path.relative(RACINE, SORTIE_PDF), `(${Math.round(octets.length / 1024)} Ko)`);
} catch (e) {
  if (e.code !== 'EBUSY') throw e;
  console.warn('⚠ fichier ouvert dans un lecteur, NON mis à jour :', SORTIE_PDF);
}
try {
  fs.mkdirSync(path.dirname(SORTIE_DECK), { recursive: true });
  fs.writeFileSync(SORTIE_DECK, octets);
  console.log('→', path.relative(RACINE, SORTIE_DECK), '(copie pour le bouton « Labs » du deck, à câbler dans .dap-build/build.mjs)');
} catch (e) {
  console.warn('⚠ copie dans le deck non faite :', e.message);
}
