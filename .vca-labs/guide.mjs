// Guide PDF des ateliers « Vibe Coding avancé pour développeurs » (Docaposte Institute).
//   node .vca-labs/guide.mjs   → .vca-labs/html/guide.html
//                              + labs/vibe-coding-avance/Guide-des-ateliers-Vibe-Coding-avance.pdf (+ copie dans escale-vibe/)
// Source unique : README.md du dépôt et ateliers/*/README.md (en-tête **Objectif.** / **Livrables.**, sections ## :
// Étapes, Critères, Si vous êtes bloqué + toute section propre à un atelier). Impression : Chrome via playwright-core.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const ICI = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1'));
const RACINE = path.resolve(ICI, '..');
const LABS = path.join(RACINE, 'labs', 'vibe-coding-avance');
const DEPOT = path.join(LABS, 'escale-vibe');
const SORTIE_HTML = path.join(ICI, 'html', 'guide.html');
const SORTIE_PDF = path.join(LABS, 'Guide-des-ateliers-Vibe-Coding-avance.pdf');
const VERSION = 'Version du 29 novembre 2026';

// ─── Mini Markdown (titres, listes, blocs de code, tableaux, `code`, **gras**, *italique*, liens) ──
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
    if (/^```/.test(l)) {
      const buf = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++;
      out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`);
      continue;
    }
    if (l.startsWith('>')) {
      const buf = [];
      while (i < lines.length && lines[i].startsWith('>')) buf.push(lines[i++].replace(/^> ?/, ''));
      out.push(`<blockquote>${md(buf.join('\n'))}</blockquote>`);
      continue;
    }
    if (l.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]);
      const cells = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const head = cells(rows[0]);
      const body = rows.slice(2).map(cells);
      out.push(`<table><thead><tr>${head.map((h) => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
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
      while (i < lines.length && isItem(lines[i]) && /^\s*\d+\. /.test(lines[i]) === ordered) {
        items.push(lines[i].replace(/^\s*(-|\d+\.) /, ''));
        i++;
      }
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag}>${items.map((it) => `<li><div>${inline(it)}</div></li>`).join('')}</${tag}>`);
      continue;
    }
    const buf = [];
    while (i < lines.length && lines[i].trim() && !isItem(lines[i]) && !/^(#|\||```|>)/.test(lines[i])) buf.push(lines[i++]);
    out.push(`<p>${inline(buf.join(' '))}</p>`);
  }
  return out.join('\n');
}

const sections = (src) => {
  const map = {};
  for (const part of src.split(/^## /m).slice(1)) {
    const nl = part.indexOf('\n');
    map[part.slice(0, nl).trim()] = part.slice(nl + 1).trim();
  }
  return map;
};

// ─── Lecture des ateliers ───────────────────────────────────────────────────
const TON = { '1': 'pink', '2': 'navy', '3': 'teal', '4': 'violet', '5': 'green', '6': 'violet', '7': 'yellow', P: 'coral' };
const ateliers = fs
  .readdirSync(path.join(DEPOT, 'ateliers'))
  .filter((d) => /^(atelier-\d\d|projet)/.test(d))
  .sort()
  .map((dossier) => {
    const src = fs.readFileSync(path.join(DEPOT, 'ateliers', dossier, 'README.md'), 'utf8').replace(/\r\n/g, '\n');
    const titre = src.match(/^# (?:Atelier (\d+)|Projet final) · (.+)$/m);
    const meta = src.match(/^\*\*([^*]+)\*\* · (.+)$/m);
    const tete = src.split(/^## /m)[0];
    return {
      n: titre[1] ?? 'P',
      titre: titre[2],
      duree: meta[1],
      module: meta[2],
      objectif: tete.match(/^\*\*Objectif\.\*\* (.+)$/m)?.[1] ?? '',
      livrables: tete.match(/^\*\*Livrables\.\*\* (.+)$/m)?.[1] ?? '',
      s: sections(src),
    };
  });

const COTE = ['Critères', 'Si vous êtes bloqué', 'Points de reprise', 'Bonus', 'Ce que la PR doit montrer'];
const pageAtelier = (a) => {
  const principales = Object.keys(a.s).filter((k) => !COTE.includes(k));
  const criteres = a.s['Critères'] ? md(a.s['Critères']).replace(/<li><div>/g, '<li><span class="box"></span><div>') : '';
  return `
<section class="atelier t-${TON[a.n]}">
  <header>
    <div class="num"><span>${a.n === 'P' ? 'PROJET' : 'ATELIER'}</span><b>${a.n}</b></div>
    <div class="ttl">
      <div class="mod">${inline(a.module)}</div>
      <h2>${inline(a.titre)}</h2>
      <div class="chips"><span class="chip">⏱ ${inline(a.duree)}</span><span class="chip">Copilot · Claude Code · Codex</span></div>
      ${a.livrables ? `<div class="files"><strong>Livrables.</strong> ${inline(a.livrables)}</div>` : ''}
    </div>
  </header>
  <div class="obj"><div class="cap">Objectif</div><p>${inline(a.objectif)}</p></div>
  <div class="grid">
    <div class="main">${principales.map((k) => `<h3>${inline(k)}</h3>${md(a.s[k])}`).join('')}</div>
    <aside>
      ${criteres ? `<div class="done"><div class="cap">C’est terminé quand…</div>${criteres}</div>` : ''}
      ${a.s['Ce que la PR doit montrer'] ? `<div class="done"><div class="cap">La PR doit montrer</div>${md(a.s['Ce que la PR doit montrer'])}</div>` : ''}
      ${a.s['Points de reprise'] ? `<div class="eco"><div class="cap">Points de reprise</div>${md(a.s['Points de reprise'])}</div>` : ''}
      ${a.s.Bonus ? `<div class="bonus"><div class="cap">Bonus</div>${md(a.s.Bonus)}</div>` : ''}
      ${a.s['Si vous êtes bloqué'] ? `<div class="help"><div class="cap">Bloqué ?</div>${md(a.s['Si vous êtes bloqué'])}</div>` : ''}
      ${a.n === 'P' ? '' : '<div class="notes"><div class="cap">Mes notes</div></div>'}
    </aside>
  </div>
</section>`;
};

const readme = sections(fs.readFileSync(path.join(DEPOT, 'README.md'), 'utf8').replace(/\r\n/g, '\n'));
const logo = `<div class="logo"><div><span class="dap">DOCAPOSTE<svg viewBox="0 0 30 20" width="30" height="20"><rect x="0" y="2" width="30" height="3.4" rx="1.7"/><rect x="6" y="8.3" width="24" height="3.4" rx="1.7"/><rect x="12" y="14.6" width="18" height="3.4" rx="1.7"/></svg></span><span class="inst">Institute</span></div></div>`;

const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Guide des ateliers · Vibe Coding avancé</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&family=Open+Sans:ital,wght@0,400;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap">
<style>${fs.readFileSync(path.join(ICI, 'guide.css'), 'utf8')}
blockquote { margin: 4px 0 8px; padding: 2.4mm 4mm; background: #f3f6fc; border-left: 4px solid var(--blue); border-radius: 0 8px 8px 0; }
blockquote p { margin: 2px 0; }</style></head><body>
<section class="cover">
  ${logo}
  <div class="kicker">Formation · 3 jours · classe virtuelle</div>
  <h1>Vibe Coding<br><span>avancé</span></h1>
  <p class="sub">Guide des 7 ateliers individuels et du projet final · fil rouge Escale</p>
  <div class="who">Houssem Eddine LASSOUED · Docaposte Institute</div>
  <div class="foot">${VERSION} · dépôt <code>escale-vibe</code> · github.com/houssemeddinelassoued/escale-vibe</div>
</section>
<section class="intro">
  <h2>Mode d’emploi</h2>
  <p>Pendant trois jours, vous faites évoluer <strong>Escale</strong>, un réseau fictif d’espaces de coworking (domaine TypeScript, API Node, interface React), avec l’agent de votre choix : <strong>GitHub Copilot</strong>, <strong>Claude Code</strong> ou <strong>Codex</strong>. Chaque atelier ajoute une brique au même dépôt et se valide par son contrat (<code>npm run test:atelierN</code>), rouge au départ. En retard ? <code>npm run reprise -- N</code>. Les ateliers sont <strong>individuels</strong> : minuteur affiché, points d’étape dans le Chat. Bloqué plus de 10 minutes ? Un message dans le Chat, et le formateur vient voir votre écran partagé.</p>
  <h3>Démarrer</h3>${md(readme['Démarrer'])}
  <h3>Commandes</h3>${md(readme.Commandes)}
  <h3>Les ateliers</h3>${md(readme['Les ateliers'].split('\n---')[0])}
  <h3>Trois règles</h3>
  <ul><li><div><strong>Le contrat ne se modifie pas</strong> : <code>tests/acceptance/</code> est vérifié par <code>npm run garde</code>. On corrige le code, jamais le test.</div></li>
  <li><div><strong>Un commit par étape</strong> : c’est votre filet quand l’agent dérape.</div></li>
  <li><div><strong>Le journal</strong> : <code>JOURNAL.md</code> garde vos mesures ; il nourrit les restitutions (2 ou 3 volontaires) et votre plan d’action.</div></li></ul>
</section>
${ateliers.map(pageAtelier).join('\n')}
<section class="annexe">
  <h2>Annexe · La couche commune aux trois outils</h2>
  <p class="small">Relevé du 28 novembre 2026 : ces emplacements évoluent, vérifiez la documentation de votre version.</p>
  <table><thead><tr><th></th><th>GitHub Copilot</th><th>Claude Code</th><th>Codex</th></tr></thead><tbody>
    <tr><td><strong>Instructions</strong></td><td><code>AGENTS.md</code> (+ <code>.github/copilot-instructions.md</code>)</td><td><code>CLAUDE.md</code> (peut importer <code>@AGENTS.md</code>)</td><td><code>AGENTS.md</code></td></tr>
    <tr><td><strong>Skills</strong></td><td><code>.agents/skills/</code> ou <code>.github/skills/</code></td><td><code>.claude/skills/</code></td><td><code>.agents/skills/</code></td></tr>
    <tr><td><strong>Commandes</strong></td><td><code>.github/prompts/*.prompt.md</code></td><td><code>.claude/commands/*.md</code></td><td>skills appelées par leur nom</td></tr>
    <tr><td><strong>Sous-agents</strong></td><td><code>.github/agents/*.agent.md</code></td><td><code>.claude/agents/*.md</code></td><td><code>.codex/agents/*.toml</code></td></tr>
    <tr><td><strong>Hooks</strong></td><td><code>.github/hooks/*.json</code></td><td><code>.claude/settings.json</code></td><td><code>.codex/hooks.json</code> (bêta)</td></tr>
    <tr><td><strong>Permissions</strong></td><td><code>.vscode/settings.json</code> (autoApprove)</td><td><code>.claude/settings.json</code> (allow / deny)</td><td><code>.codex/config.toml</code> (approval_policy, sandbox_mode)</td></tr>
    <tr><td><strong>MCP</strong></td><td><code>.vscode/mcp.json</code></td><td><code>.mcp.json</code></td><td><code>.codex/config.toml</code></td></tr>
    <tr><td><strong>Mode plan</strong></td><td>agent Plan du Chat</td><td><kbd>Maj+Tab</kbd> → plan mode</td><td>lecture seule + « propose un plan »</td></tr>
  </tbody></table>
  <div class="two">
    <div><h3>Explorer · Planifier · Coder · Commiter</h3>
      <ol><li><div><strong>Explorer</strong> : « lis …, n’écris rien, résume ».</div></li><li><div><strong>Planifier</strong> : fichiers, étapes, tests, risques, questions ; attendre la validation.</div></li><li><div><strong>Coder</strong> : une étape du plan, tests après chaque fichier.</div></li><li><div><strong>Commiter</strong> : diff lu, message qui dit pourquoi.</div></li></ol>
      <h3>Déboguer avec un agent</h3>
      <p>Erreur complète, pas un résumé · un test qui échoue · « 3 hypothèses classées, sans corriger » · vérifier · corriger. Trois essais sans progrès : dernier commit, session neuve, meilleure demande.</p>
    </div>
    <div><h3>Lire un diff généré</h3>
      <ul><li><span class="box"></span><div>Périmètre : <code>git diff --stat</code> d’abord</div></li><li><span class="box"></span><div>Aucun test existant modifié</div></li><li><span class="box"></span><div>Dépendances : demandées, existantes, vérifiées</div></li><li><span class="box"></span><div>Aucune erreur avalée (<code>catch {}</code>)</div></li><li><span class="box"></span><div>Le temps via <code>time.ts</code>, le fuseau de l’espace</div></li><li><span class="box"></span><div>Aucun secret, aucune URL en dur</div></li><li><span class="box"></span><div>Je peux expliquer chaque ligne</div></li></ul>
      <h3>Avant d’installer un plugin</h3>
      <p>Qui maintient · hooks et scripts · réseau et jetons des serveurs MCP · version épinglée · essai à part · désinstallation propre.</p>
    </div>
  </div>
</section>
</body></html>`;

fs.mkdirSync(path.dirname(SORTIE_HTML), { recursive: true });
fs.writeFileSync(SORTIE_HTML, html);
console.log('html', path.relative(RACINE, SORTIE_HTML), `${ateliers.length} ateliers`);

const require = createRequire('C:/Users/ASUS/AppData/Local/Temp/ia134pw/');
const { chromium } = require('playwright-core');
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const p = await b.newPage();
await p.goto(`file:///${SORTIE_HTML.split(path.sep).join('/')}`, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.pdf({ path: SORTIE_PDF, format: 'A4', printBackground: true, preferCSSPageSize: true });
await b.close();
fs.copyFileSync(SORTIE_PDF, path.join(DEPOT, path.basename(SORTIE_PDF))); // aussi publié dans le dépôt GitHub
const pages = (fs.readFileSync(SORTIE_PDF, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
console.log('pdf', path.relative(RACINE, SORTIE_PDF), `${pages} pages (+ copie dans escale-vibe/)`);
