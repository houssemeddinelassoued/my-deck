// Briques communes du guide « IA pour Product Owner » : styles, encadrés, schémas SVG.
// Identité neutre (non brandée) : encre bleu nuit, vert d'eau, une couleur par partie.
import fs from 'node:fs';

export const AUTEUR = 'Houssem Eddine LASSOUED';
export const EMAIL = 'houssemeddine.lassoued@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/houssemeddinelassoued';
export const GITHUB = 'https://github.com/houssemeddinelassoued';
export const TEL = '+216 96 58 20 28'; // mettre '' pour retirer le téléphone du guide
export const VERSION = 'Édition de décembre 2026';
export const ANNEE = 2026;

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Une couleur par partie.
export const COL = {
  1: '#2F5DD3', // bases
  2: '#D9482B', // limites
  3: '#14946B', // opportunités
  4: '#7448C8', // workflow
  5: '#C7800A', // cadrer
  6: '#0E8C99', // méthode
  7: '#C2345F', // boîte à outils
  0: '#12203A',
};

export const CSS = `
@page { size: A4; margin: 17mm 16mm 19mm;
  @bottom-left { content: "Le guide complet de l’IA pour Product Owner · ${AUTEUR} · © ${ANNEE}"; font: 600 7.3pt 'Plus Jakarta Sans', Arial, sans-serif; color: #7A8599; vertical-align: top; padding-top: 5mm; }
  @bottom-right { content: counter(page) " / " counter(pages); font: 600 7.3pt 'Plus Jakarta Sans', Arial, sans-serif; color: #7A8599; vertical-align: top; padding-top: 5mm; }
}
@page :first { margin: 0; @bottom-left { content: none; } @bottom-right { content: none; } }
* { box-sizing: border-box; }
:root { --ink:#12203A; --soft:#414C63; --muted:#76819A; --faint:#B7BFCE; --rule:#E1E5EE; --panel:#F3F5F9; --paper:#fff;
  --accent:#0E8C99; --blue:#2F5DD3; --coral:#D9482B; --green:#14946B; --violet:#7448C8; --amber:#C7800A; --teal:#0E8C99; --rose:#C2345F;
  --m:#12203A; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin:0; font-family:'Inter', Arial, sans-serif; font-size:9.8pt; line-height:1.52; color:var(--ink); }
h1,h2,h3,h4,.disp { font-family:'Plus Jakarta Sans', Arial, sans-serif; }
h1 { margin:0; }
h2 { font-size:17pt; line-height:1.15; margin:18pt 0 7pt; color:var(--ink); font-weight:800; letter-spacing:-.01em; break-after:avoid; display:flex; gap:9pt; align-items:baseline; }
h2 .no { flex:none; font-size:10pt; font-weight:800; color:#fff; background:var(--m); border-radius:5pt; padding:2pt 6pt; position:relative; top:-2pt; letter-spacing:.02em; }
h2:first-child, .first { margin-top:0; }
h3 { font-size:11.5pt; margin:12pt 0 4pt; color:var(--m); font-weight:800; break-after:avoid; }
h4, .h4 { margin:0 0 2pt; font-size:9.9pt; font-weight:800; font-family:'Plus Jakarta Sans', Arial, sans-serif; }
.h3 { font-family:'Plus Jakarta Sans', Arial, sans-serif; font-size:11.5pt; margin:0 0 4pt; color:var(--m); font-weight:800; }
p { margin:0 0 6.5pt; }
ul,ol { margin:0 0 7pt; padding-left:14pt; } li { margin:1.8pt 0; }
ul li::marker { color:var(--m); } ol li::marker { color:var(--m); font-weight:700; }
a { color:inherit; }
code,.mono { font-family:'JetBrains Mono', Consolas, monospace; font-size:8.5pt; background:var(--panel); padding:0 2.5pt; border-radius:3pt; }
b,strong { font-weight:700; }
.np { break-before:page; }
.keep { break-inside:avoid; }
.muted { color:var(--muted); } .small { font-size:8.6pt; } .tiny { font-size:7.6pt; }
.center { text-align:center; }
.lead { font-size:11.3pt; line-height:1.5; color:var(--soft); margin-bottom:9pt; }
.eyebrow { font-family:'Plus Jakarta Sans',Arial,sans-serif; font-weight:800; letter-spacing:.14em; text-transform:uppercase; font-size:7.6pt; color:var(--m); }

/* — Boîtes — */
.box { border-radius:7pt; padding:7pt 11pt 7pt; margin:8pt 0 9pt; break-inside:avoid; border-left:3.5pt solid var(--c); background:var(--bg); }
.box .t { display:block; font-family:'Plus Jakarta Sans',Arial,sans-serif; font-weight:800; font-size:7.8pt; letter-spacing:.12em; text-transform:uppercase; color:var(--c); margin-bottom:2.5pt; }
.box p:last-child,.box ul:last-child,.box ol:last-child { margin-bottom:0; }
.retenir { --c:var(--m); --bg:color-mix(in srgb, var(--m) 8%, white); }
.astuce { --c:#2F5DD3; --bg:#EAF0FD; }
.piege { --c:#D9482B; --bg:#FCEBE6; }
.ok { --c:#14946B; --bg:#E5F5EE; }
.note { --c:#76819A; --bg:#F3F5F9; }
.po { --c:#7448C8; --bg:#F0EBFA; }
.dated { --c:#C7800A; --bg:#FDF3DF; }

/* — Grilles & cartes — */
.grid2 { display:grid; grid-template-columns:1fr 1fr; gap:9pt; margin:6pt 0 9pt; }
.grid3 { display:grid; grid-template-columns:1fr 1fr 1fr; gap:8pt; margin:6pt 0 9pt; }
.grid4 { display:grid; grid-template-columns:repeat(4,1fr); gap:7pt; margin:6pt 0 9pt; }
.card { border:1px solid var(--rule); border-top:3.5pt solid var(--c, var(--m)); border-radius:7pt; padding:7pt 10pt 7pt; background:#fff; break-inside:avoid; }
.card .h4 { color:var(--c, var(--m)); }
.card p, .card ul { margin-bottom:0; font-size:9pt; }
.card ul { padding-left:12pt; }
.chip { display:inline-block; font-family:'Plus Jakarta Sans',Arial,sans-serif; font-weight:700; font-size:7.6pt; padding:1pt 6pt; border-radius:99pt; background:color-mix(in srgb, var(--c, var(--m)) 14%, white); color:var(--c, var(--m)); letter-spacing:.02em; white-space:nowrap; }
.num { display:inline-flex; align-items:center; justify-content:center; width:15pt; height:15pt; border-radius:99pt; background:var(--c, var(--m)); color:#fff; font:800 8pt 'Plus Jakarta Sans',Arial,sans-serif; flex:none; }

/* — Tableaux — */
table { width:100%; border-collapse:collapse; margin:6pt 0 10pt; font-size:8.8pt; line-height:1.4; break-inside:auto; }
thead th { background:var(--m); color:#fff; text-align:left; font:700 8pt 'Plus Jakarta Sans',Arial,sans-serif; letter-spacing:.04em; padding:4.5pt 7pt; }
thead th:first-child { border-radius:5pt 0 0 0; } thead th:last-child { border-radius:0 5pt 0 0; }
td, th { vertical-align:top; }
tbody td { padding:4.5pt 7pt; border-bottom:1px solid var(--rule); }
tbody tr { break-inside:avoid; }
tbody tr:nth-child(even) td { background:#FAFBFD; }
td.k, th.k { font-weight:700; color:var(--m); }
table.tight tbody td { padding:3pt 7pt; }

/* — Prompts & modèles — */
.prompt { border:1px solid var(--rule); border-radius:7pt; margin:7pt 0 10pt; break-inside:avoid; overflow:hidden; background:#fff; }
.prompt .h { display:flex; align-items:center; gap:7pt; padding:4pt 10pt; background:var(--m); color:#fff; font:800 8pt 'Plus Jakarta Sans',Arial,sans-serif; letter-spacing:.03em; }
.prompt .h .id { background:rgba(255,255,255,.22); border-radius:4pt; padding:0 5pt; font-weight:800; }
.prompt .h .use { margin-left:auto; font-weight:500; opacity:.92; font-size:7.6pt; }
.prompt pre { margin:0; padding:8pt 11pt; white-space:pre-wrap; word-break:break-word; font:400 8.3pt/1.5 'JetBrains Mono', Consolas, monospace; background:#F8F9FC; color:#1B2740; }
.prompt .why { padding:4pt 11pt 6pt; font-size:8.2pt; color:var(--soft); border-top:1px dashed var(--rule); }
pre.code { margin:6pt 0 9pt; padding:8pt 11pt; border-radius:7pt; background:#F3F5F9; font:400 8.3pt/1.5 'JetBrains Mono', Consolas, monospace; white-space:pre-wrap; break-inside:avoid; }
.fill { border-bottom:1px dotted var(--faint); min-height:13pt; }
.sheet { border:1.2px solid var(--m); border-radius:8pt; padding:10pt 13pt; margin:8pt 0 10pt; break-inside:avoid; }
.sheet .st { font:800 10pt 'Plus Jakarta Sans',Arial,sans-serif; color:var(--m); margin-bottom:5pt; display:flex; justify-content:space-between; }
.sheet .row { display:grid; grid-template-columns:34% 1fr; gap:8pt; padding:3.5pt 0; border-top:1px solid var(--rule); font-size:8.8pt; }
.sheet .row:first-of-type { border-top:0; }
.sheet .row b { color:var(--m); }
.sheet .row .l { min-height:15pt; border-bottom:1px dotted var(--faint); color:var(--muted); font-style:italic; }
.quote { border-left:3pt solid var(--m); padding:3pt 0 3pt 11pt; margin:9pt 0; font-size:11pt; line-height:1.45; color:var(--ink); font-weight:600; font-family:'Plus Jakarta Sans',Arial,sans-serif; }
.quote small { display:block; font:500 8pt Inter,Arial,sans-serif; color:var(--muted); margin-top:2pt; }
.kpi { display:flex; flex-direction:column; gap:1pt; padding:7pt 10pt; border-radius:7pt; background:color-mix(in srgb, var(--c, var(--m)) 9%, white); }
.kpi b { font:800 17pt/1 'Plus Jakarta Sans',Arial,sans-serif; color:var(--c, var(--m)); }
.kpi span { font-size:8pt; color:var(--soft); }
.flow { break-inside:avoid; display:flex; align-items:stretch; gap:0; margin:8pt 0 10pt; }
.flow > div { flex:1; background:color-mix(in srgb, var(--c, var(--m)) 9%, white); border-top:3pt solid var(--c, var(--m)); padding:6pt 9pt; font-size:8.4pt; position:relative; }
.flow > div + div { margin-left:11pt; }
.flow > div + div::before { content:'›'; position:absolute; left:-11pt; top:50%; transform:translateY(-50%); width:11pt; text-align:center; font:800 13pt Arial; color:var(--c, var(--m)); }
.flow .h4 { color:var(--c, var(--m)); font-size:9pt; }
.flow ul { margin:2pt 0 0; padding-left:10pt; font-size:8pt; }

/* — Ouverture de partie — */
.opener { break-before:page; break-after:page; height:250mm; display:flex; flex-direction:column; margin:0; padding:0; overflow:hidden; }
.opener .top { background:var(--m); color:#fff; padding:20mm 14mm 13mm; position:relative; overflow:hidden; border-radius:16pt; }
.opener .top .big { position:absolute; right:10mm; top:-6mm; font:800 150pt/1 'Plus Jakarta Sans',Arial,sans-serif; color:rgba(255,255,255,.14); letter-spacing:-.04em; }
.opener .top .eyebrow { color:rgba(255,255,255,.8); }
.opener .top h1 { font-size:29pt; line-height:1.08; font-weight:800; letter-spacing:-.02em; margin:5pt 0 9pt; max-width:140mm; }
.opener .top p { font-size:11.5pt; max-width:132mm; color:rgba(255,255,255,.92); margin:0; }
.opener .bot { padding:10mm 2mm 0; flex:1; }
.opener .bot h3 { margin-top:0; }
.opener .sec { display:flex; gap:9pt; align-items:baseline; padding:4pt 0; border-bottom:1px solid var(--rule); font-size:10pt; }
.opener .sec b { color:var(--m); font:800 9pt 'Plus Jakarta Sans',Arial,sans-serif; width:24pt; flex:none; }
.opener .sec span { color:var(--muted); margin-left:auto; font-size:8.4pt; text-align:right; }

/* — Page de garde — */
.cover { break-after:page; height:297mm; margin:0; padding:0; position:relative; background:#0C1730; color:#fff; overflow:hidden; }
.cover .glow { position:absolute; border-radius:50%; filter:blur(0); }
.cover .in { position:absolute; inset:0; padding:24mm 20mm 18mm; display:flex; flex-direction:column; }

/* — Sommaire — */
.toc a { display:flex; gap:10pt; align-items:baseline; text-decoration:none; padding:5.5pt 0; border-bottom:1px solid var(--rule); }
.toc a b { flex:none; width:22pt; height:22pt; border-radius:6pt; background:var(--c); color:#fff; display:inline-flex; align-items:center; justify-content:center; font:800 10pt 'Plus Jakarta Sans',Arial,sans-serif; }
.toc a .tt { font:800 11pt 'Plus Jakarta Sans',Arial,sans-serif; }
.toc a .ss { display:block; font-size:8.3pt; color:var(--muted); font-weight:400; font-family:Inter,Arial,sans-serif; }
.svgwrap { margin:6pt 0 9pt; break-inside:avoid; }
.svgwrap svg { display:block; width:100%; height:auto; }
.figcap { font-size:7.8pt; color:var(--muted); text-align:center; margin-top:2pt; }
h2 + p, h3 + p, h2 + .lead { break-after:avoid; }
.mini table { font-size:8.1pt; } .mini tbody td { padding:2.6pt 6pt; }
.pill-row { display:flex; gap:5pt; flex-wrap:wrap; margin:4pt 0 7pt; }
`;

// ─── Briques de contenu ─────────────────────────────────────────────────────
export const box = (kind, title, body) => `<div class="box ${kind}"><span class="t">${title}</span>${body}</div>`;
export const retenir = (items) => box('retenir', 'À retenir', `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`);
export const sec = (no, title, id) => `<h2${id ? ` id="${id}"` : ''}><span class="no">${no}</span> <span>${title}</span></h2>`;

export const opener = ({ n, title, tagline, sections, savoir, citation }) => `
<section class="opener" style="--m:${COL[n]}">
  <div class="top"><div class="big">${n}</div><div class="eyebrow">Partie ${n} · ${n <= 6 ? 'Module ' + n + ' de la formation' : 'Bonus'}</div><h1 id="partie-${n}">${title}</h1><p>${tagline}</p></div>
  <div class="bot">
    <div class="grid2" style="gap:18pt;margin-top:0">
      <div><div class="h3">Dans cette partie</div>${sections.map(([no, t, d]) => `<div class="sec"><b>${no}</b>${t}<span>${d ?? ''}</span></div>`).join('')}</div>
      <div><div class="h3">Vous saurez</div><ul>${savoir.map((s) => `<li>${s}</li>`).join('')}</ul></div>
    </div>
    <div class="quote" style="margin-top:16pt">${citation}</div>
  </div>
</section>`;

export const prompt = ({ id, titre, quand, texte, pourquoi }) => `
<div class="prompt"><div class="h"><span class="id">${id}</span>${titre}<span class="use">${quand}</span></div><pre>${esc(texte)}</pre>${pourquoi ? `<div class="why"><b>Pourquoi ça marche.</b> ${pourquoi}</div>` : ''}</div>`;

export const table = (head, rows, { tight = false, widths = [] } = {}) =>
  `<table class="${tight ? 'tight' : ''}"><thead><tr>${head.map((h, i) => `<th${widths[i] ? ` style="width:${widths[i]}"` : ''}>${h}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c, i) => `<td${i === 0 ? ' class="k"' : ''}>${c}</td>`).join('')}</tr>`)
    .join('')}</tbody></table>`;

export const card = (c, title, body) => `<div class="card" style="--c:${c}"><div class="h4">${title}</div>${body}</div>`;
export const kpi = (c, v, l) => `<div class="kpi" style="--c:${c}"><b>${v}</b><span>${l}</span></div>`;
export const fig = (svg, cap) => `<div class="svgwrap">${svg}${cap ? `<div class="figcap">${cap}</div>` : ''}</div>`;
export const flow = (c, steps) => `<div class="flow" style="--c:${c}">${steps.map(([t, items]) => `<div><div class="h4">${t}</div><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`).join('')}</div>`;

export const fr = (n, d = 0) => n.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d }).replace(/ /g, ' ');

// Espaces insécables avant ; : ? ! » et après « (typographie française).
export const insecables = (html) =>
  html
    .replace(/(<(?:style|script|pre)[\s\S]*?<\/(?:style|script|pre)>)|(<[^>]+>)|([^<]+)/g, (m, s, t, txt) => {
      if (s || t) return m;
      return txt
        .replace(/ ([;:!?»%€])/g, ' $1')
        .replace(/« /g, '« ')
        .replace(/(\d) (\d{3})(?!\d)/g, '$1 $2')
        .replace(/(\d) (€|%|min|h|s|Ko|Mo|ms|j|jours|mois|ans)\b/g, '$1 $2');
    });
