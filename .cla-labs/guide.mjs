// Guide PDF des ateliers « Claude · L’IA avancée pour les développeurs » (GoMyCode × Wevioo).
//   node .cla-labs/guide.mjs   → .cla-labs/html/guide.html
//                              + labs/claude-ia-avancee/Guide-des-ateliers-Claude-IA-avancee.pdf (+ copie dans guichet-claude/)
// Sources : guichet-claude/ateliers/A*.md (énoncés, source unique), ateliers/BONUS-docker.md (dans l’annexe E)
// et .cla-labs/guide-annexes.md (annexes A à G). Impression : Chrome via playwright-core.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const ICI = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1'));
const RACINE = path.resolve(ICI, '..');
const LABS = path.join(RACINE, 'labs', 'claude-ia-avancee');
const DEPOT = path.join(LABS, 'guichet-claude');
const SORTIE_HTML = path.join(ICI, 'html', 'guide.html');
const SORTIE_PDF = path.join(LABS, 'Guide-des-ateliers-Claude-IA-avancee.pdf');
const VERSION = 'Version du 29 novembre 2026';
const lire = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const image = (f) => `data:image/png;base64,${fs.readFileSync(f).toString('base64')}`;

// ─── Mini Markdown : titres, listes imbriquées, blocs de code (même dans une liste), tableaux, citations ──
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s) =>
  s
    .split(/(`[^`]+`)/g)
    .map((p) =>
      p.startsWith('`') && p.endsWith('`') && p.length > 1
        ? `<code>${esc(p.slice(1, -1))}</code>`
        : esc(p)
            .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/(^|[\s(«])\*([^*\s][^*]*?)\*(?=[\s).,;:!?»]|$)/g, '$1<em>$2</em>'),
    )
    .join('');

const ITEM = /^( *)([-*]|\d+\.) +/;
const retrait = (l) => l.match(/^ */)[0].length;
const debutBloc = (l) => /^ *(```|#{1,4} |>|\|)/.test(l) || ITEM.test(l);

function md(src) {
  const lignes = src.replace(/\r\n/g, '\n').replace(/\t/g, '    ').split('\n');
  const out = [];
  let i = 0;
  while (i < lignes.length) {
    const l = lignes[i];
    let m;
    if (!l.trim()) {
      i++;
      continue;
    }
    if ((m = l.match(/^( *)```/))) {
      const r = m[1].length;
      const buf = [];
      i++;
      while (i < lignes.length && !/^ *```/.test(lignes[i])) buf.push(lignes[i].slice(Math.min(r, retrait(lignes[i])))), i++;
      i++;
      out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`);
      continue;
    }
    if (/^ *>/.test(l)) {
      const buf = [];
      while (i < lignes.length && /^ *>/.test(lignes[i])) buf.push(lignes[i++].replace(/^ *> ?/, ''));
      out.push(`<blockquote>${md(buf.join('\n'))}</blockquote>`);
      continue;
    }
    if (/^ *\|/.test(l)) {
      const rangs = [];
      while (i < lignes.length && /^ *\|/.test(lignes[i])) rangs.push(lignes[i++].trim());
      const cellules = (r) => r.replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => inline(c.trim().replace(/\\\|/g, '|')));
      const tete = cellules(rangs[0]);
      const corps = rangs.slice(2).map(cellules);
      out.push(`<table><thead><tr>${tete.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${corps.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
      continue;
    }
    if ((m = l.match(/^(#{1,4}) (.+)/))) {
      out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`);
      i++;
      continue;
    }
    if ((m = l.match(ITEM))) {
      const base = m[1].length;
      const ordonnee = /\d/.test(m[2]);
      const items = [];
      for (;;) {
        let j = i;
        while (j < lignes.length && !lignes[j].trim()) j++;
        const mm = j < lignes.length && lignes[j].match(ITEM);
        if (!mm || mm[1].length !== base || /\d/.test(mm[2]) !== ordonnee) break;
        i = j;
        const ci = mm[0].length;
        const corps = [lignes[i].slice(ci)];
        i++;
        while (i < lignes.length) {
          const x = lignes[i];
          if (!x.trim()) {
            let k = i;
            while (k < lignes.length && !lignes[k].trim()) k++;
            if (k < lignes.length && retrait(lignes[k]) >= ci) {
              corps.push('');
              i++;
              continue;
            }
            break;
          }
          if (retrait(x) >= ci) corps.push(x.slice(ci));
          else if (retrait(x) > base) corps.push(x.trimStart());
          else break;
          i++;
        }
        const suite = corps.slice(1).join('\n');
        items.push(`<li><div>${inline(corps[0])}${suite.trim() ? md(suite) : ''}</div></li>`);
      }
      const balise = ordonnee ? 'ol' : 'ul';
      out.push(`<${balise}>${items.join('')}</${balise}>`);
      continue;
    }
    const buf = [];
    while (i < lignes.length && lignes[i].trim() && !debutBloc(lignes[i])) buf.push(lignes[i++].trim());
    out.push(`<p>${inline(buf.join(' '))}</p>`);
  }
  return out
    .join('\n')
    .replace(
      /<p>Réussite : (.+?) · reprise : (.+?)<\/p>/g,
      '<div class="check"><span class="k">Réussite</span><span>$1</span><span class="k r">En retard</span><span>$2</span></div>',
    );
}

// ─── Les énoncés ────────────────────────────────────────────────────────────
const lireEnonce = (fichier) => {
  const src = lire(path.join(DEPOT, 'ateliers', fichier));
  const [tete, ...parts] = src.split(/^## /m);
  const titre = tete.match(/^# (.+)$/m)[1];
  const [etiquette, ...reste] = titre.split(' · ');
  const n = etiquette.match(/\d+/)?.[0];
  return {
    fichier,
    n: n ?? 'B',
    sorte: n ? 'Atelier' : etiquette,
    titre: reste.join(' · '),
    meta: (tete.match(/^> (.+)$/m)?.[1] ?? '').split(' · '),
    sections: parts.map((p) => {
      const nl = p.indexOf('\n');
      return [p.slice(0, nl).trim(), p.slice(nl + 1).trim()];
    }),
  };
};
const ateliers = fs
  .readdirSync(path.join(DEPOT, 'ateliers'))
  .filter((f) => /^A\d\.md$/.test(f))
  .sort()
  .map(lireEnonce);
const bonus = lireEnonce('BONUS-docker.md');

const ETAPE = /^([A-Z]\d+(?:\.\d+)?) · (.+?)(?: \((\d+ min)\))?$/;
const etape = (tete, corps) => {
  const [, id, titre, min] = tete.match(ETAPE);
  return `<div class="step"><div class="step-h"><span class="step-id">${id}</span><h4>${inline(titre)}</h4>${min ? `<span class="min">⏱ ${min}</span>` : ''}</div>${md(corps)}</div>`;
};
const etapes = (corps) => {
  const [avant, ...blocs] = corps.split(/^### /m);
  return (
    md(avant) +
    blocs
      .map((b) => {
        const nl = b.indexOf('\n');
        return etape(b.slice(0, nl).trim(), b.slice(nl + 1));
      })
      .join('')
  );
};
const BOITES = { Objectif: 'obj', Réussite: 'done', 'En cas de souci': 'help', Bonus: 'bonus', Restitution: 'resti', 'À retenir': 'retenir' };
const CAP = { obj: 'Objectif', done: 'C’est réussi quand…', help: 'En cas de souci', bonus: 'Bonus', resti: 'Restitution', retenir: 'À retenir' };
const section = ([nom, corps]) => {
  if (nom === 'Étapes') return etapes(corps);
  if (ETAPE.test(nom)) return etape(nom, corps);
  const b = BOITES[nom];
  if (b) return `<div class="${b === 'obj' ? 'obj' : `box ${b}`}"><div class="cap">${CAP[b]}</div>${md(corps)}</div>`;
  return `<h3>${inline(nom)}</h3>${md(corps)}`;
};
const chips = (meta) => meta.map((c, k) => `<span class="chip${k === 0 ? ' t' : ''}">${inline(c)}</span>`).join('');

const pageAtelier = (a) => `
<section class="atelier" id="atelier-${a.n}">
  <header>
    <div class="num"><span>ATELIER</span><b>${a.n}</b></div>
    <div class="ttl">
      <div class="kick">Fil rouge Guichet · Claude Code · Java + TypeScript</div>
      <h2>${inline(a.titre)}</h2>
      <div class="chips">${chips(a.meta)}<span class="chip">énoncé : ateliers/${a.fichier}</span></div>
    </div>
  </header>
  ${a.sections.map(section).join('\n')}
  ${a.n === '0' ? '' : '<div class="notes"><div class="cap">Mes notes</div></div>'}
</section>`;

// ─── Les annexes ────────────────────────────────────────────────────────────
const annexes = lire(path.join(ICI, 'guide-annexes.md'))
  .replace(/<!--[\s\S]*?-->/g, '')
  .split(/^## Annexe /m)
  .slice(1)
  .map((p) => {
    const nl = p.indexOf('\n');
    const [lettre, ...t] = p.slice(0, nl).trim().split(' · ');
    return { lettre, titre: t.join(' · '), corps: p.slice(nl + 1).trim() };
  });
const lettres = annexes.map((a) => a.lettre).join('');
if (lettres !== 'ABCDEFG') throw new Error(`annexes attendues A à G, trouvées : ${lettres}`);

const bonusHtml = () => `<div class="chips">${chips(bonus.meta)}<span class="chip">énoncé : ateliers/${bonus.fichier}</span></div>
<div class="bonus-src">${bonus.sections.map(section).join('\n')}</div>`;
const pageAnnexe = (a) => `
<section class="annexe ${a.lettre.toLowerCase()}" id="annexe-${a.lettre}">
  <div class="annexe-head"><div class="num"><span>ANNEXE</span><b>${a.lettre}</b></div><div><div class="kick">Annexe ${a.lettre}</div><h2>${inline(a.titre)}</h2></div></div>
  ${a.corps.split('@@BONUS').map(md).join(bonusHtml())}
</section>`;

// ─── Couverture, sommaire, mode d’emploi ────────────────────────────────────
const readme = Object.fromEntries(
  lire(path.join(DEPOT, 'README.md'))
    .split(/^## /m)
    .slice(1)
    .map((p) => [p.slice(0, p.indexOf('\n')).trim(), p.slice(p.indexOf('\n') + 1).trim()]),
);
const logoGmc = image(path.join(RACINE, 'assets', 'gomycode', 'logo-gomycode.png'));
const logoWevioo = image(path.join(RACINE, 'slides', 'claude-ia-avancee-developpeurs', 'assets', 'logos', 'logo-wevioo.png'));

const toc = [
  ...ateliers.map((a) => [`Atelier ${a.n}`, a.titre, a.meta.slice(0, 2).join(' · ')]),
  ...annexes.map((a) => [`Annexe ${a.lettre}`, a.titre, '']),
]
  .map(([k, t, d]) => `<div><b>${k}</b><span>${inline(t)}</span>${d ? `<em>${inline(d)}</em>` : ''}</div>`)
  .join('');

const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Guide des ateliers · Claude, l’IA avancée pour les développeurs</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&family=Open+Sans:ital,wght@0,400;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap">
<style>${fs.readFileSync(path.join(ICI, 'guide.css'), 'utf8')}</style></head><body>
<section class="cover">
  <div class="logos"><img src="${logoGmc}" alt="GoMyCode"><span class="x">×</span><img src="${logoWevioo}" alt="Wevioo"></div>
  <div class="kicker">Formation · 2 jours · présentiel</div>
  <h1>Claude<span>L’IA avancée pour les développeurs</span></h1>
  <p class="sub">Guide des ateliers<br>et annexes A à G</p>
  <div class="tiles"><span>Fil rouge : Guichet</span><span>Backend Java · frontend TypeScript</span><span>6 ateliers individuels + bonus</span><span>21 et 22 décembre 2026</span></div>
  <div class="who">Houssem Eddine LASSOUED<small>Formateur · GoMyCode × Wevioo</small></div>
  <div class="foot">${VERSION} · dépôt <code>guichet-claude</code> · ce guide est aussi à la racine du dépôt</div>
</section>
<section class="intro">
  <h2>Mode d’emploi</h2>
  <p>Pendant deux jours, vous construisez <strong>Guichet</strong>, le portail de support client d’<strong>Oasis Digital</strong>, une ESN fictive qui maintient les applications d’une vingtaine d’entreprises : un formulaire web libre → Claude extrait et qualifie la demande → des garde-fous vérifient → la demande arrive dans une base SQLite, visible dans un tableau de bord. Le backend est en <strong>Java 21</strong>, le frontend en <strong>TypeScript</strong> (avec HTML et CSS). Le fil conducteur : <strong>Claude Code</strong>, dont chaque atelier ajoute une pièce (CLAUDE.md, permissions, hooks, skills, MCP, sous-agents, plugin). Tout est fictif, aucune donnée réelle.</p>
  <div class="toc">${toc}</div>
  <h3>Démarrer</h3>${md(readme['Démarrer'])}
      <h3>Les commandes de tous les jours</h3>
      <table class="cmds"><thead><tr><th>Commande</th><th>Effet</th></tr></thead><tbody>
        <tr><td><code>node guichet.mjs poste</code></td><td>le poste est-il prêt ? (annexe A)</td></tr>
        <tr><td><code>node guichet.mjs tests --tag A1.3 --detail</code></td><td>les tests d’une étape, avec leurs écarts</td></tr>
        <tr><td><code>node guichet.mjs verifier A1.3</code></td><td>l’étape est-elle réussie ?</td></tr>
        <tr><td><code>node guichet.mjs reprise A1.3</code></td><td>se mettre à l’état de fin de A1.3</td></tr>
        <tr><td><code>node guichet.mjs garde</code></td><td>les règles de garde sur votre code</td></tr>
        <tr><td><code>node guichet.mjs budget</code></td><td>la dépense de votre clé API</td></tr>
        <tr><td><code>node guichet.mjs aide</code></td><td>toutes les commandes</td></tr>
      </tbody></table>
  <div class="two">
    <div>
      <h3>Pendant un atelier</h3>
      <ul class="rules">
        <li><div><strong>Individuel</strong>, chacun sur son poste, étape par étape, minuteur affiché.</div></li>
        <li><div><strong>En retard ?</strong> <code>node guichet.mjs reprise A3.2</code> vous place au début de l’étape suivante. Commitez avant.</div></li>
        <li><div><strong>Point d’étape</strong> toutes les 20 minutes ; bloqué plus de 10 minutes, appelez le formateur.</div></li>
        <li><div><strong>Restitution</strong> : 2 ou 3 volontaires montrent leur écran, 2 à 3 minutes chacun.</div></li>
      </ul>
    </div>
    <div>
      <h3>Trois règles</h3>
      <ul class="rules">
        <li><div><strong>La clé API ne va que dans <code>.env</code></strong> : jamais dans le terminal, le code ou un prompt (annexe B).</div></li>
        <li><div><strong>On ne touche pas au test</strong> ni au jeu de référence : on corrige le prompt, le code ou les règles.</div></li>
        <li><div><strong>Un commit par étape</strong> : <code>git add -A &amp;&amp; git commit -m "A1.2"</code>. C’est votre filet quand l’agent dérape.</div></li>
      </ul>
    </div>
  </div>
</section>
${ateliers.map(pageAtelier).join('\n')}
${annexes.map(pageAnnexe).join('\n')}
</body></html>`;

fs.mkdirSync(path.dirname(SORTIE_HTML), { recursive: true });
fs.writeFileSync(SORTIE_HTML, html);
console.log('html', path.relative(RACINE, SORTIE_HTML), `${ateliers.length} ateliers + bonus, annexes ${lettres}`);

const require = createRequire('C:/Users/ASUS/AppData/Local/Temp/ia134pw/');
const { chromium } = require('playwright-core');
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const p = await b.newPage();
await p.goto(`file:///${SORTIE_HTML.split(path.sep).join('/')}`, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
// Un élément plus large que la page fait réduire TOUT le document par Chrome à l’impression : on le signale.
await p.emulateMedia({ media: 'print' });
await p.setViewportSize({ width: 794 - 98, height: 1123 }); // A4 à 96 dpi moins les marges (13 mm × 2)
const trop = await p.evaluate(() =>
  [...document.querySelectorAll('body *')]
    .filter((e) => e.getBoundingClientRect().right > document.documentElement.clientWidth + 1)
    .slice(0, 5)
    .map((e) => `${e.tagName.toLowerCase()}.${e.className} « ${(e.textContent || '').trim().slice(0, 50)} »`),
);
if (trop.length) console.log(`⚠ débordement horizontal (le PDF serait réduit) :\n  ${trop.join('\n  ')}`);
const TEMP_PDF = path.join(os.tmpdir(), `guide-cla-${process.pid}.pdf`);
await p.pdf({
  path: TEMP_PDF,
  format: 'A4',
  printBackground: true,
  preferCSSPageSize: true,
  outline: true,
  tagged: true,
  displayHeaderFooter: true,
  headerTemplate: '<div></div>',
  footerTemplate:
    '<div style="width:100%;padding:0 13mm;font:6.5pt Segoe UI,sans-serif;color:#6e6e7a;display:flex;justify-content:space-between"><span>Guide des ateliers · Claude, l’IA avancée pour les développeurs · GoMyCode × Wevioo</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
});
await b.close();
// Le PDF va à la racine du dépôt participant ET dans le dossier formateur ; un fichier ouvert dans un lecteur PDF est signalé, pas bloquant.
for (const cible of [path.join(DEPOT, path.basename(SORTIE_PDF)), SORTIE_PDF]) {
  try {
    fs.copyFileSync(TEMP_PDF, cible);
  } catch (e) {
    console.log(`⚠ ${path.relative(RACINE, cible)} non remplacé (${e.code}) : fermez-le dans votre lecteur PDF, puis relancez.`);
  }
}
const pages = (fs.readFileSync(TEMP_PDF, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
console.log('pdf', path.relative(RACINE, SORTIE_PDF), `${pages} pages, ${Math.round(fs.statSync(TEMP_PDF).size / 1024)} Ko (+ copie dans guichet-claude/)`);
