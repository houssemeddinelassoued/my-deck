// Programme (2 pages A4) de la formation « Vibe Coding avancé pour développeurs » — Docaposte Institute.
//   node .vca-labs/programme.mjs
//     → labs/vibe-coding-avance/Programme-Vibe-Coding-avance.pdf
//     + .vca-labs/html/programme.html (source imprimée)
// Charte docaposte-institute (navy #0B1F5C, bleu électrique #1E22E8, Montserrat / Open Sans).
// Horaires et contenus alignés sur la page Programme du deck (.vca-build/00-open.tsx) et .vca-build/PLAN.md.
// Impression par Chrome headless (aucune dépendance).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ICI = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1'));
const RACINE = path.resolve(ICI, '..');
const SORTIE = path.join(RACINE, 'labs', 'vibe-coding-avance');
const HTML = path.join(ICI, 'html');
fs.mkdirSync(SORTIE, { recursive: true });
fs.mkdirSync(HTML, { recursive: true });

const VERSION = 'Programme · version du 28 novembre 2026';
const C = {
  navy: '#0B1F5C', electric: '#1E22E8', blue: '#0A62D0', teal: '#0E9AAE', green: '#0E9F6E', yellow: '#F2A20C',
  coral: '#E04848', violet: '#7442E0', pink: '#C2369E', ink: '#14213D', muted: '#5B6680', line: '#DCE2EE', ground: '#F4F6FB',
};

// ─── Logo Docaposte Institute (même géométrie que DapLogo du kit) ───────────
const mark = (h, color) =>
  `<svg width="${(h * 58) / 30}" height="${h}" viewBox="0 0 58 30" aria-hidden="true"><rect x="6" y="0" width="40" height="6" rx="3" fill="${color}"/><rect x="16" y="12" width="42" height="6" rx="3" fill="${color}"/><rect x="0" y="24" width="42" height="6" rx="3" fill="${color}"/></svg>`;
const logo = (size, color) => `<div class="dap" style="font-size:${size}px;color:${color}">
  <span class="w">DOCAPOSTE<span class="m" style="left:calc(100% + ${(size * 0.02).toFixed(1)}px);top:${(-size * 0.24).toFixed(1)}px">${mark(size * 0.47, color)}</span></span>
  <span class="i">Institute</span></div>`;

// ─── Contenus ────────────────────────────────────────────────────────────────
const FAITS = [
  ['Durée', '3 jours · 21 h', 'de 9 h à 17 h 15'],
  ['Format', 'Distanciel', 'classe virtuelle Teams ou Zoom'],
  ['Pratique', '7 ateliers + projet final', 'individuels, ≈ 9 h 15 au clavier'],
  ['Outils', 'Copilot · Claude Code · Codex', 'dans VS Code ; Cursor, Antigravity possibles'],
];

const OBJECTIFS = [
  ['Expliquer le moteur', 'génération probabiliste, attention, fenêtre de contexte, et ce qu’ils impliquent au quotidien'],
  ['Vibe-coder avec méthode', 'spec, plan, TDD piloté, git comme filet, revue de diff'],
  ['Construire le harnais', 'du projet : fichiers d’instructions, budget de contexte, permissions'],
  ['Étendre l’agent', 'skills, commandes, hooks, serveurs MCP et plugins portables d’un outil à l’autre'],
  ['Orchestrer plusieurs agents', 'sous-agents à contexte isolé, travail en parallèle, agents cloud jusqu’à la PR'],
  ['Garder la main', 'qualité du code généré, sécurité, dépendances, coûts'],
];

const ATELIERS = [
  [1, 'pink', 'Prototype jetable', 'vibe-coder une maquette, puis la critiquer'],
  [2, 'navy', 'Harnais', 'un AGENTS.md mesuré avant / après'],
  [3, 'teal', 'Spec, plan, TDD', 'la règle des conflits de réservation'],
  [4, 'violet', 'Skill et hook', 'portables entre outils, partagés'],
  [5, 'green', 'MCP', 'l’agent teste l’interface de bout en bout'],
  [6, 'violet', 'Orchestration', '3 sous-agents, 1 pull request'],
  [7, 'yellow', 'Plugin mesuré', 'tokens consommés avant / après'],
  ['P', 'coral', 'Projet final', 'de l’issue à la pull request'],
];

// [heure, module, couleur, titre, contenu, atelier]
const JOURS = [
  {
    t: 'Jour 1', sub: 'Comprendre le moteur, poser le harnais', tone: 'blue',
    slots: [
      ['9:00', '', 'muted', 'Ouverture', 'objectifs, fil rouge Escale, vérification des postes'],
      ['9:30', 'M1', 'blue', 'L’IA sous le capot', 'frise historique de l’IA aux LLM · ML, deep learning, Transformer · tokens et attention · génération probabiliste et température · fenêtre de contexte · hallucinations · boucle agentique · prompt, contexte, harnais'],
      ['11:00', 'M2', 'pink', 'Vibe coding, version pro', 'de Karpathy (2025) à l’ingénierie agentique · spectre d’autonomie · quand vibe-coder, quand s’en garder · panorama Copilot, Claude Code, Codex, Cursor, Antigravity · la couche commune AGENTS.md, SKILL.md, MCP', 'Atelier 1'],
      ['13:30', 'M3', 'navy', 'Le harnais et le contexte', 'anatomie d’un harnais · AGENTS.md, CLAUDE.md et leur portée · budget de contexte et compaction (simulateur) · permissions et bac à sable', 'Atelier 2'],
      ['17:00', '', 'muted', 'Bilan du jour', 'QCM des modules, questions'],
    ],
  },
  {
    t: 'Jour 2', sub: 'Méthode et outillage', tone: 'teal',
    slots: [
      ['9:00', '', 'muted', 'Reprise', 'quiz du Jour 1'],
      ['9:15', 'M4', 'teal', 'Workflow agentique avancé', 'explorer → planifier → coder → commiter · mode plan · spec-driven development (Spec Kit, OpenSpec) · TDD piloté par l’agent · git comme filet · revue de diff · boucle de débogage', 'Atelier 3'],
      ['13:30', 'M5', 'violet', 'Skills, commandes, hooks, plugins', 'SKILL.md et chargement progressif (simulation) · commandes et prompt files · cycle de vie des hooks (simulation : un hook bloque une commande dangereuse) · plugins et marketplaces', 'Atelier 4'],
      ['15:30', 'M6', 'green', 'MCP : brancher des outils', 'architecture client / serveur (simulation) · Context7, Playwright, Chrome DevTools, GitHub MCP · injection de prompt et garde-fous', 'Atelier 5'],
      ['17:15', '', 'muted', 'Bilan du jour', 'QCM des modules, questions'],
    ],
  },
  {
    t: 'Jour 3', sub: 'Orchestrer et livrer', tone: 'violet',
    slots: [
      ['9:00', '', 'muted', 'Reprise', 'quiz du Jour 2'],
      ['9:15', 'M7', 'violet', 'Agents et orchestration', 'sous-agents et contextes isolés · 5 patterns d’orchestration (simulations) · agents parallèles en worktrees · agents cloud jusqu’à la pull request', 'Atelier 6'],
      ['11:30', 'M8', 'yellow', 'L’écosystème open source', 'les projets GitHub les plus étoilés (Superpowers, Spec Kit, Headroom, context-mode, Context7…) · portabilité Claude / Copilot / Codex · lire avant d’installer', 'Atelier 7'],
      ['13:30', 'M9', 'coral', 'Qualité, sécurité, coûts', 'revue du code généré · dépendances inventées (slopsquatting) · secrets · maîtrise des coûts · quand reprendre la main'],
      ['14:15', 'M10', 'navy', 'Projet final', 'de l’issue à la pull request avec le harnais construit · restitution par 2 ou 3 volontaires', 'Projet'],
      ['16:45', '', 'muted', 'Clôture', 'points clés, plan d’action personnel, évaluation'],
    ],
  },
];

// ─── Gabarit ─────────────────────────────────────────────────────────────────
const col = (k) => (k === 'muted' ? C.muted : C[k]);
const pied = (n) => `<footer><span>Docaposte Institute · proposition de Houssem Eddine Lassoued, formateur</span><span>${VERSION} · ${n}/2</span></footer>`;

const page1 = `<section class="page">
  <header class="band">
    <div class="band-top">${logo(17, '#fff')}<span class="pill">Formation · 3 jours · distanciel</span></div>
    <div class="kicker">Proposition de programme de formation</div>
    <h1>Vibe Coding avancé<br>pour développeurs</h1>
    <p class="lede">Du prompt au harnais : agents, skills, MCP et orchestration, avec l’outil que vous utilisez déjà.</p>
    <div class="auteur">Proposition du formateur <strong>Houssem Eddine Lassoued</strong></div>
    <svg class="deco" viewBox="0 0 58 30" aria-hidden="true">${mark(30, 'rgba(255,255,255,.10)').replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>
  </header>
  <div class="faits">${FAITS.map(([k, v, s]) => `<div><div class="k">${k}</div><div class="v">${v}</div><div class="s">${s}</div></div>`).join('')}</div>

  <div class="grid2">
    <div>
      <h2>Objectifs pédagogiques</h2>
      <p class="intro">À l’issue de la formation, le participant sait :</p>
      <ol class="obj">${OBJECTIFS.map(([a, b], i) => `<li><span class="n">${i + 1}</span><span><strong>${a}</strong> : ${b}</span></li>`).join('')}</ol>
      <div class="principe"><strong>La méthode avant l’outil.</strong> Chaque atelier se fait avec GitHub Copilot, Claude Code ou Codex, au choix du participant. On travaille sur ce qui passe d’un outil à l’autre : AGENTS.md, SKILL.md, MCP, plugins.</div>
    </div>
    <div>
      <h2>Public</h2>
      <p>Développeurs et développeuses, tech leads, qui utilisent déjà un assistant de code et veulent passer à un usage agentique maîtrisé. Les bases de la programmation ne sont pas revues.</p>
      <h2>Prérequis</h2>
      <ul>
        <li>Développer couramment ; TypeScript ou JavaScript est un plus.</li>
        <li>Utiliser Git au quotidien (branches, commits, pull requests).</li>
        <li>Un accès actif à au moins un assistant : GitHub Copilot, Claude Code ou Codex.</li>
      </ul>
      <h2>Matériel (distanciel)</h2>
      <ul>
        <li>Poste avec VS Code, Node.js 22, Git et un compte GitHub ; droit d’installer des extensions.</li>
        <li>Micro, caméra et, si possible, un second écran.</li>
      </ul>
    </div>
  </div>

  <h2>Méthode : un fil rouge, sept ateliers, un projet</h2>
  <p class="intro">Fil rouge <strong>Escale</strong>, un service fictif de réservation d’espaces de coworking (React + Vite, API Node, Vitest, Playwright). Un seul dépôt pour les trois jours : chaque atelier, individuel et guidé, ajoute une brique, avec tests de validation et corrigé par étape.</p>
  <div class="ateliers">${ATELIERS.map(([n, t, a, b]) => `<div><span class="num" style="background:${C[t]}">${n}</span><div><div class="at">${a}</div><div class="ab">${b}</div></div></div>`).join('')}</div>
  ${pied(1)}
</section>`;

const page2 = `<section class="page">
  <div class="p2head">${logo(14, C.electric)}<div><div class="kicker dark">Programme détaillé</div><div class="p2t">Vibe Coding avancé pour développeurs · 3 jours · 21 h</div></div></div>
  ${JOURS.map((j) => `<div class="jour">
    <div class="jh" style="border-color:${C[j.tone]}"><span class="jt" style="color:${C[j.tone]}">${j.t}</span><span class="js">${j.sub}</span></div>
    ${j.slots.map(([h, m, t, titre, txt, at]) => `<div class="slot${m ? '' : ' light'}">
      <span class="h">${h}</span>
      <span class="dot" style="background:${col(t)}"></span>
      <div class="sc"><div class="st">${m ? `<span class="m" style="color:${col(t)}">${m}</span>` : ''}${titre}${at ? `<span class="tag" style="color:${col(t)};border-color:${col(t)}">${at}</span>` : ''}</div><div class="sx">${txt}</div></div>
    </div>`).join('')}
  </div>`).join('')}
  <div class="modal">
    <div><h3>Évaluation des acquis</h3><p>Un QCM à la fin de chaque module, un quiz de reprise chaque matin, la validation des ateliers par leurs tests et le projet final.</p></div>
    <div><h3>Déroulé en distanciel</h3><p>Pauses de 15 min matin et après-midi, déjeuner 12 h 30 – 13 h 30. Questions au fil de l’eau dans le Chat ; restitutions par 2 ou 3 volontaires.</p></div>
    <div><h3>Ressources remises</h3><p>Support de cours en PDF, dépôt d’ateliers avec corrigés par étape, guide des ateliers, sélection commentée de plugins open source.</p></div>
  </div>
  ${pied(2)}
</section>`;

const CSS = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
html, body { background: #fff; }
body { font-family: 'Open Sans', sans-serif; color: ${C.ink}; font-size: 9pt; line-height: 1.45; }
.page { width: 210mm; height: 297mm; position: relative; overflow: hidden; padding: 0 14mm 16mm; page-break-after: always; }
.page:last-child { page-break-after: auto; }
h1, h2, h3, .kicker, .v, .at, .jt, .st, .p2t, .num { font-family: 'Montserrat', sans-serif; }
.dap { display: inline-flex; flex-direction: column; align-items: flex-end; font-family: 'Montserrat', sans-serif; line-height: 1; padding-top: .25em; padding-right: 1.02em; }
.dap .w { position: relative; font-weight: 600; letter-spacing: .09em; margin-right: -.09em; white-space: nowrap; }
.dap .m { position: absolute; display: block; }
.dap .m svg { display: block; }
.dap .i { font-weight: 500; font-size: .95em; letter-spacing: .02em; margin-top: -.12em; white-space: nowrap; }
.band { margin: 0 -14mm; padding: 8mm 14mm 9mm; background: linear-gradient(135deg, ${C.navy} 0%, #142C7A 62%, ${C.electric} 130%); color: #fff; position: relative; overflow: hidden; }
.band-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 5mm; }
.pill { font-size: 8pt; font-weight: 600; padding: 1.2mm 3.5mm; border-radius: 99px; background: rgba(255,255,255,.14); border: 1px solid rgba(255,255,255,.28); }
.kicker { font-size: 8pt; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: #9FB4FF; }
.kicker.dark { color: ${C.electric}; }
h1 { font-size: 27pt; font-weight: 800; line-height: 1.08; margin: 2mm 0 3mm; letter-spacing: -.01em; }
.lede { font-size: 11pt; color: #DCE4FF; max-width: 118mm; }
.auteur { display: inline-block; margin-top: 3.5mm; font-size: 9pt; color: #fff; padding: 1.2mm 3.5mm; border-radius: 1.6mm; background: rgba(255,255,255,.12); border-left: 1mm solid #9FB4FF; }
.deco { position: absolute; right: -12mm; bottom: -14mm; width: 92mm; height: auto; }
.faits { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 3mm; margin: -5mm 0 5mm; position: relative; }
.faits > div { background: #fff; border-radius: 3mm; padding: 3mm 3.5mm; box-shadow: 0 2px 10px rgba(11,31,92,.14); border-top: 1mm solid ${C.electric}; }
.faits .k { font-size: 7pt; font-weight: 700; text-transform: uppercase; letter-spacing: .1em; color: ${C.muted}; }
.faits .v { font-size: 9.5pt; font-weight: 700; color: ${C.navy}; line-height: 1.25; margin: .8mm 0; }
.faits .s { font-size: 7.5pt; color: ${C.muted}; line-height: 1.3; }
h2 { font-size: 11pt; font-weight: 800; color: ${C.navy}; margin: 0 0 1.6mm; }
.grid2 h2 + p, .grid2 ul { margin-bottom: 3.6mm; }
.grid2 { display: grid; grid-template-columns: 1.12fr 1fr; gap: 8mm; margin-bottom: 4mm; }
.intro { margin-bottom: 2.4mm; }
ul { list-style: none; }
ul li { position: relative; padding-left: 4mm; margin-bottom: 1mm; }
ul li::before { content: ''; position: absolute; left: 0; top: 1.9mm; width: 1.6mm; height: 1.6mm; border-radius: 99px; background: ${C.electric}; }
.obj { list-style: none; display: flex; flex-direction: column; gap: 1.3mm; margin-bottom: 3mm; }
.obj li { display: flex; gap: 2.6mm; align-items: flex-start; }
.obj .n { flex: none; width: 5.4mm; height: 5.4mm; border-radius: 99px; background: ${C.navy}; color: #fff; font: 700 8pt 'Montserrat', sans-serif; display: flex; align-items: center; justify-content: center; margin-top: .2mm; }
.principe { background: #EFEBFC; border-left: 1.2mm solid ${C.violet}; border-radius: 2mm; padding: 2.6mm 3.4mm; font-size: 8.5pt; }
.principe strong { color: #4B24A8; }
.ateliers { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 2.6mm; }
.ateliers > div { display: flex; gap: 2.4mm; align-items: flex-start; background: ${C.ground}; border-radius: 2.4mm; padding: 2.6mm; }
.num { flex: none; width: 6.4mm; height: 6.4mm; border-radius: 1.8mm; color: #fff; font-weight: 800; font-size: 9pt; display: flex; align-items: center; justify-content: center; }
.at { font-weight: 700; font-size: 8.5pt; color: ${C.navy}; line-height: 1.25; }
.ab { font-size: 7.5pt; color: ${C.muted}; line-height: 1.3; margin-top: .4mm; }
footer { position: absolute; left: 14mm; right: 14mm; bottom: 7mm; display: flex; justify-content: space-between; font-size: 7pt; color: ${C.muted}; border-top: 1px solid ${C.line}; padding-top: 2mm; }
.p2head { display: flex; align-items: center; gap: 7mm; padding: 10mm 0 4mm; border-bottom: 1px solid ${C.line}; margin-bottom: 4mm; }
.p2t { font-size: 12.5pt; font-weight: 800; color: ${C.navy}; margin-top: .6mm; }
.jour { margin-bottom: 3.6mm; }
.jh { display: flex; align-items: baseline; gap: 3mm; border-bottom: .7mm solid; padding-bottom: 1mm; margin-bottom: 1.8mm; }
.jt { font-size: 12pt; font-weight: 800; }
.js { font-size: 9pt; font-weight: 600; color: ${C.muted}; }
.slot { display: grid; grid-template-columns: 11mm 3mm minmax(0, 1fr); gap: 1.6mm; align-items: start; padding: 1.2mm 0; }
.slot + .slot { border-top: 1px dashed ${C.line}; }
.slot .h { font-family: 'JetBrains Mono', monospace; font-size: 8pt; color: ${C.muted}; padding-top: .3mm; }
.slot .dot { width: 2.2mm; height: 2.2mm; border-radius: 99px; margin-top: 1.4mm; }
.st { font-size: 9.3pt; font-weight: 700; color: ${C.ink}; line-height: 1.3; }
.st .m { font-weight: 800; margin-right: 1.6mm; }
.tag { display: inline-block; margin-left: 2mm; font-size: 7pt; font-weight: 700; border: 1px solid; border-radius: 99px; padding: 0 2mm; vertical-align: 1px; }
.sx { font-size: 8.3pt; color: #3A4560; line-height: 1.4; }
.slot.light .st { font-size: 8.6pt; color: ${C.muted}; }
.slot.light .sx { display: inline; }
.slot.light .sc { display: flex; gap: 2mm; align-items: baseline; }
.modal { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 3mm; margin-top: 4mm; }
.modal > div { background: ${C.ground}; border-radius: 2.4mm; padding: 3mm 3.4mm; }
h3 { font-size: 9pt; font-weight: 800; color: ${C.navy}; margin-bottom: 1mm; }
.modal p { font-size: 7.9pt; line-height: 1.4; }
`;

// Espaces insécables de la typographie française (texte uniquement, jamais dans les balises).
const insecables = (h) => h.replace(/>([^<]+)</g, (_, t) => `>${t.replace(/ ([:;!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')}<`);

const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Programme · Vibe Coding avancé pour développeurs</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&family=Open+Sans:ital,wght@0,400;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>${CSS}</style></head><body>${insecables(page1 + page2)}</body></html>`;
const f = path.join(HTML, 'programme.html');
fs.writeFileSync(f, html);
const out = path.join(SORTIE, 'Programme-Vibe-Coding-avance.pdf');
execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--run-all-compositor-stages-before-draw', '--virtual-time-budget=15000',
  `--print-to-pdf=${out}`, `file:///${f.replace(/\\/g, '/')}`,
], { stdio: 'ignore' });
const pages = (fs.readFileSync(out, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
console.log('→', path.relative(RACINE, out), `(${Math.round(fs.statSync(out).size / 1024)} Ko, ${pages} pages)`);
