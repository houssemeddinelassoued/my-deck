// Guide du participant · « UI et UX design pour les développeurs » (Comundi, 2 jours, à distance).
//   node .uxd-labs/guide.mjs
//     → labs/ui-ux-design-developpeurs/UXD-Guide-participant.pdf
//     → slides/ui-ux-design-developpeurs/assets/guide-uxd.pdf (bouton « Labs » du deck : relancez node .uxd-build/build.mjs)
//     + .uxd-labs/html/guide.html (source imprimée)
// Contenu aligné sur le deck (.uxd-build) : préparation du poste, brief Bouquin, mémos des 8 modules,
// exercices et ateliers pas à pas (Figma, offre gratuite Starter), les 5 comptes rendus de test, modèles à remplir.
// Charte Comundi (themes/comundi.md) : framboise #E50045, Montserrat + Open Sans, une couleur par module.
// Impression : Chrome via playwright-core (même mécanique que .ata-labs/commun.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const ICI = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1'));
const RACINE = path.resolve(ICI, '..');
const DECK = path.join(RACINE, 'slides', 'ui-ux-design-developpeurs');
const SORTIE = path.join(RACINE, 'labs', 'ui-ux-design-developpeurs');
const HTML = path.join(ICI, 'html');
fs.mkdirSync(HTML, { recursive: true });

const data = (file, mime) => `data:${mime};base64,${fs.readFileSync(file).toString('base64')}`;
const logo = data(path.join(RACINE, 'assets', 'comundi', 'logo-comundi.png'), 'image/png');
const portrait = data(path.join(RACINE, 'assets', 'houssem-formateur.png'), 'image/png');
const EMAIL = 'houssemeddine.lassoued@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/houssemeddinelassoued';
const ANNEE = new Date().getFullYear();

// Couleurs des modules (identiques au deck).
const MOD = { 0: '#E50045', 1: '#0D4EA2', 2: '#563B97', 3: '#00A18E', 4: '#F08920', 5: '#E50045', 6: '#0098AE', 7: '#4F6E8A', 8: '#F08920', 9: '#E50045' };
const MODFG = { ...MOD, 4: '#B45A00', 8: '#B45A00' }; // orange trop clair pour du texte

// ─── Styles ──────────────────────────────────────────────────────────────────
const CSS = `
@page { size: A4; margin: 16mm 16mm 18mm; }
* { box-sizing: border-box; }
:root { --ink:#262B33; --soft:#4A5260; --muted:#7A8494; --faint:#B4BBC6; --rule:#E3E6EC; --panel:#F0F2F6;
  --rasp:#E50045; --blue:#0D4EA2; --teal:#00A18E; --green:#2E9E5B; --yellow:#FFC51C; --amber:#E07B12; --coral:#E2562C; --violet:#563B97; --m:#E50045; --mfg:#E50045; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin:0; font-family: 'Open Sans', Arial, sans-serif; font-size: 10pt; line-height: 1.5; color: var(--ink); }
h1, h2, h3, h4, .disp { font-family: Montserrat, Arial, sans-serif; }
h1 { font-size: 30pt; line-height: 1.05; margin: 0 0 8pt; font-weight: 800; letter-spacing: -.02em; }
h2 { font-size: 18pt; line-height: 1.15; margin: 0 0 10pt; display:flex; align-items:center; gap:10pt; break-after: avoid; font-weight: 800; letter-spacing: -.01em; }
h2 .n { flex:none; width: 28pt; height: 28pt; border-radius: 99pt; background: var(--m); color: #fff; display:inline-flex; align-items:center; justify-content:center; font-size: 12.5pt; font-weight: 800; }
h2 .mod { font-size: 9pt; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--mfg); display:block; margin-bottom: 1pt; }
h3 { font-size: 12.5pt; margin: 12pt 0 5pt; color: var(--mfg); break-after: avoid; font-weight: 700; }
h4 { margin: 0 0 3pt; font-size: 10.5pt; font-weight: 700; }
p { margin: 0 0 7pt; }
ul, ol { margin: 0 0 8pt; padding-left: 15pt; } li { margin: 2pt 0; }
ul li::marker { color: var(--m); }
code, .mono { font-family: 'JetBrains Mono', Consolas, monospace; font-size: 8.8pt; background: var(--panel); padding: 0 3pt; border-radius: 3pt; }
.np { break-before: page; }
.keep { break-inside: avoid; }
.eyebrow { font-family: Montserrat, Arial, sans-serif; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; font-size: 8.5pt; color: var(--rasp); }
.muted { color: var(--muted); } .small { font-size: 8.8pt; }
.box { border-radius: 8pt; padding: 8pt 12pt; margin: 8pt 0 10pt; break-inside: avoid; }
.box .t { display:block; font-family: Montserrat, Arial, sans-serif; font-weight:700; font-size: 8.5pt; letter-spacing:.1em; text-transform: uppercase; margin-bottom: 3pt; }
.box p:last-child, .box ul:last-child { margin-bottom: 0; }
.tip { background: #E6EEF8; } .tip .t { color: var(--blue); }
.warn { background: #FCE6E0; } .warn .t { color: #B23A17; }
.ok { background: #E2F3E8; } .ok .t { color: #1F7A44; }
.note { background: #FFF4D1; } .note .t { color: #8A6500; }
.rasp { background: #FDE5EC; } .rasp .t { color: var(--rasp); }
.poste { border: 1.3pt solid var(--m); border-radius: 8pt; padding: 8pt 12pt; margin: 10pt 0; break-inside: avoid; }
.poste .t { display:block; font-family: Montserrat, Arial, sans-serif; font-weight:700; font-size: 8.5pt; letter-spacing:.1em; text-transform: uppercase; color: var(--mfg); margin-bottom: 2pt; }
table { width: 100%; border-collapse: collapse; margin: 6pt 0 10pt; }
tr { break-inside: avoid; } thead, tr:first-child { break-after: avoid; }
th { background: var(--m); color: #fff; text-align: left; font-weight: 600; font-size: 9pt; padding: 4.5pt 7pt; }
td { border-bottom: 1pt solid var(--rule); padding: 4.5pt 7pt; vertical-align: top; }
tr:nth-child(even) td { background: #F7F8FA; }
td.blank { height: 28pt; background: #fff !important; }
td.blank2 { height: 46pt; background: #fff !important; }
.k { font-weight: 700; color: var(--mfg); white-space: nowrap; }
.tight td { padding: 3pt 7pt; } .tight th { padding: 3.5pt 7pt; }
.check { list-style: none; padding-left: 0; } .check li { padding-left: 20pt; position: relative; margin: 4pt 0; }
.check li::before { content: ''; position: absolute; left: 0; top: 2pt; width: 11pt; height: 11pt; border: 1.3pt solid var(--soft); border-radius: 99pt; }
.grid2 { display:grid; grid-template-columns: 1fr 1fr; gap: 10pt; }
.grid3 { display:grid; grid-template-columns: 1fr 1fr 1fr; gap: 9pt; }
.grid4 { display:grid; grid-template-columns: repeat(4, 1fr); gap: 8pt; }
.card { border: 1pt solid var(--rule); border-radius: 8pt; padding: 8pt 10pt; break-inside: avoid; background: #fff; border-top: 4pt solid var(--m); }
.card h4 { color: var(--ink); }
.tag { display:inline-block; font-size: 8pt; font-weight: 700; padding: 1pt 8pt; border-radius: 99pt; background: var(--panel); color: var(--soft); font-family: Montserrat, Arial, sans-serif; }
.fict { font-size: 8pt; color: var(--muted); border: 1pt dashed var(--faint); border-radius: 99pt; padding: 1.5pt 8pt; display: inline-block; }
.row { display:flex; gap: 12pt; align-items: flex-start; }
.line { border-bottom: 1pt solid var(--faint); height: 20pt; }
.lab { border-left: 4pt solid var(--m); padding-left: 12pt; margin: 6pt 0 10pt; }
.lab h3 { margin-top: 0; }
.meta-line { display:flex; gap: 6pt; flex-wrap: wrap; margin: 0 0 6pt; }
.steps { counter-reset: s; list-style: none; padding-left: 0; }
.steps li { counter-increment: s; position: relative; padding-left: 24pt; margin: 5pt 0; }
.steps li::before { content: counter(s); position: absolute; left: 0; top: 0; width: 16pt; height: 16pt; border-radius: 99pt; background: var(--m); color: #fff; font-weight: 700; font-size: 8.5pt; display:flex; align-items:center; justify-content:center; font-family: Montserrat, Arial, sans-serif; }
.kbd { font-weight: 600; font-size: 8.5pt; padding: 0 5pt; border: 1pt solid var(--faint); border-bottom-width: 2pt; border-radius: 4pt; background: #fff; white-space: nowrap; font-family: 'Open Sans', Arial, sans-serif; }
.flow { display:flex; align-items:center; gap: 4pt; margin: 6pt 0 10pt; }
.flow .st { flex: 1; text-align:center; font-size: 8.5pt; font-weight: 600; line-height: 1.25; }
.flow .st i { display:flex; margin: 0 auto 3pt; width: 24pt; height: 24pt; border-radius: 99pt; background: var(--m); color: #fff; align-items:center; justify-content:center; font-style: normal; font-family: Montserrat, Arial, sans-serif; font-weight: 800; font-size: 10pt; }
.flow .st span { display:block; font-weight: 400; color: var(--muted); font-size: 8pt; }
.flow .arr { color: var(--faint); font-size: 13pt; flex: none; }
.persona { border: 1pt solid var(--rule); border-radius: 8pt; padding: 9pt 11pt; break-inside: avoid; }
.persona .hd { display:flex; align-items:center; gap: 9pt; margin-bottom: 6pt; }
.persona .av { width: 32pt; height: 32pt; border-radius: 99pt; color:#fff; display:flex; align-items:center; justify-content:center; font-family: Montserrat, Arial, sans-serif; font-weight: 800; font-size: 11pt; flex: none; }
.persona .q { margin-top: 6pt; padding: 5pt 9pt; border-radius: 6pt; font-family: Montserrat, Arial, sans-serif; font-weight: 600; font-size: 9.5pt; }
.rep { border: 1pt solid var(--rule); border-radius: 8pt; padding: 8pt 11pt; margin: 0 0 8pt; break-inside: avoid; }
.rep .hd { display:flex; justify-content: space-between; align-items: baseline; gap: 8pt; }
.rep .who { font-family: Montserrat, Arial, sans-serif; font-weight: 800; font-size: 11pt; }
.rep .res { display:grid; grid-template-columns: 1fr 1fr 0.5fr; gap: 6pt; margin: 5pt 0; font-size: 9pt; }
.rep .res div { background: var(--panel); border-radius: 5pt; padding: 3pt 7pt; }
.rep .res b { display:block; font-size: 7.5pt; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); }
.fail { color: #B23A17; font-weight: 600; }
.crazy { display:grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(2, 58mm); border: 1.2pt solid var(--faint); border-radius: 6pt; margin: 6pt 0 8pt; }
.crazy div { border-right: 1pt dashed var(--faint); border-bottom: 1pt dashed var(--faint); padding: 4pt 6pt; font-family: Montserrat, Arial, sans-serif; font-weight: 700; font-size: 9pt; color: var(--faint); }
.crazy div:nth-child(4n) { border-right: none; } .crazy div:nth-child(n+5) { border-bottom: none; }
.scale { display:flex; gap: 3pt; margin: 4pt 0 8pt; }
.scale div { flex: 1; border-radius: 5pt; padding: 4pt 6pt; font-size: 8.5pt; line-height: 1.3; color: #fff; }
.scale b { display:block; font-family: Montserrat, Arial, sans-serif; font-size: 13pt; }
.cover { height: 255mm; display:flex; flex-direction:column; }
.cover .top { display:flex; justify-content:space-between; align-items:center; }
.cover .hero { height: 78mm; margin: 9mm 0 8mm; border-radius: 12pt; background: #F6F1F4; position: relative; overflow: hidden; display:flex; align-items:center; justify-content:center; gap: 16mm; }
.cover .ring { position:absolute; border-radius: 999pt; border: 14mm solid rgba(229,0,69,.08); }
.ph { position: relative; width: 34mm; height: 66mm; border-radius: 6mm; background: #fff; box-shadow: 0 0 0 1.6mm #262B33, 0 6pt 16pt rgba(38,43,51,.18); padding: 6mm 3mm 3mm; display:flex; flex-direction: column; gap: 2mm; }
.ph .bar { height: 2.4mm; border-radius: 1.2mm; background: #D7DBE2; }
.ph .img { height: 16mm; border-radius: 2mm; background: #E6E9EE; position: relative; overflow: hidden; }
.ph .img::before, .ph .img::after { content:''; position:absolute; left:-10%; top: 50%; width: 120%; height: .4mm; background: #B4BBC6; transform: rotate(25deg); }
.ph .img::after { transform: rotate(-25deg); }
.ph .btn { margin-top: auto; height: 6mm; border-radius: 2mm; background: #B4BBC6; }
.ph.ui .bar { background: #E3E6EC; } .ph.ui .bar.t { background: #262B33; width: 70%; height: 3mm; }
.ph.ui .img { background: linear-gradient(135deg, #E9A23B, #B5551E); } .ph.ui .img::before, .ph.ui .img::after { display:none; }
.ph.ui .btn { background: #2E8B57; }
.ph.ui .ok { display:inline-block; width: 40%; height: 3mm; border-radius: 99pt; background: #DDF0E4; }
.cover .arrow { font-family: Montserrat, Arial, sans-serif; font-weight: 800; font-size: 28pt; color: var(--rasp); position: relative; }
.cover .band { border-left: 6pt solid var(--rasp); padding-left: 16pt; }
.cover h1 { font-size: 36pt; margin: 6pt 0 10pt; }
.cover .sub { font-size: 12.5pt; color: var(--soft); max-width: 160mm; }
.cover .meta { margin-top: 10mm; display:grid; grid-template-columns: 1fr 1fr 1fr; gap: 9pt; }
.cover .foot { margin-top: auto; display:flex; justify-content: space-between; align-items: flex-end; color: var(--muted); font-size: 9pt; }
.toc { columns: 2; column-gap: 16pt; padding-left: 15pt; } .toc li { break-inside: avoid; margin: 3pt 0; }
.toc li::marker { color: var(--rasp); font-weight: 700; }
.chip { display:inline-flex; align-items:center; justify-content:center; width: 15pt; height: 15pt; border-radius: 99pt; color:#fff; font-size: 7.5pt; font-weight: 800; font-family: Montserrat, Arial, sans-serif; margin-right: 4pt; vertical-align: 1pt; }
.sw { display:inline-block; width: 9pt; height: 9pt; border-radius: 99pt; vertical-align: -1pt; margin-right: 3pt; }
`;

// ─── Petits gabarits ─────────────────────────────────────────────────────────
const BOX = (kind, title, html) => `<div class="box ${kind}"><span class="t">${title}</span>${html}</div>`;
const K = (t) => `<span class="kbd">${t}</span>`;
const blank = (cols, n, cls = 'blank') => Array.from({ length: n }, () => `<tr>${Array.from({ length: cols }, () => `<td class="${cls}"></td>`).join('')}</tr>`).join('');
const steps = (items) => `<ol class="steps">${items.map((s) => `<li>${s}</li>`).join('')}</ol>`;
const checks = (items) => `<ul class="check">${items.map((s) => `<li>${s}</li>`).join('')}</ul>`;
const modVars = (n) => `style="--m:${MOD[n]};--mfg:${MODFG[n]}"`;
// Section header for a module: number chip + eyebrow + title.
const H2 = (n, eyebrow, title) => `<h2><span class="n">${n}</span><span><span class="mod">${eyebrow}</span>${title}</span></h2>`;
const POSTE = (html) => `<div class="poste"><span class="t">À votre poste, après la formation</span>${html}</div>`;
const RETENIR = (items) => BOX('rasp', 'Ce qu’il faut retenir', `<ul>${items.map((s) => `<li>${s}</li>`).join('')}</ul>`);
const LAB = (title, meta, objective, deliver, stepsList, crit, bonus) => `
<div class="lab">
  <h3>${title}</h3>
  <div class="meta-line">${meta.map((m) => `<span class="tag">${m}</span>`).join('')}</div>
  <p><b>Objectif</b> · ${objective}</p>
  <p><b>Livrable</b> · ${deliver}</p>
  ${steps(stepsList)}
  ${bonus ? `<p class="small"><b>Bonus</b> · ${bonus}</p>` : ''}
  ${crit ? `<p class="small" style="margin-bottom:2pt"><b>Critères de réussite</b></p>${checks(crit)}` : ''}
</div>`;
const insecables = (html) =>
  html.replace(/>([^<]+)</g, (mm, t) => '>' + t.replace(/ ([?!:;»%])/g, '\u00A0$1').replace(/« /g, '«\u00A0').replace(/(\d) (h|min|s|px|ms|%)\b/g, '$1\u00A0$2') + '<');

// ─── Données fictives (identiques au deck) ──────────────────────────────────
const REPORTS = [
  { who: 'Claire, 67 ans', ctx: 'Android, police agrandie', t1: 'Réussie avec difficulté · 2 min 40', t2: 'Échec : cherche dans « Profil »', seq: '3 / 7', obs: ['15 s sur l’accueil : « Où est-ce que je tape ? »', 'Panneau de retrait : « Jaurès, c’est la rue Jaurès ? C’est loin ? »', 'Confirmation relue deux fois : « Donc c’est réservé ? Quand est-ce que j’y vais ? »'] },
  { who: 'Yanis, 24 ans', ctx: 'iPhone, dans le tram', t1: 'Réussie · 38 s', t2: 'Réussie · 20 s', seq: '6 / 7', obs: ['« Disponible, ça veut dire en rayon maintenant, ou réservable ? »', 'Voudrait réserver depuis la liste, sans ouvrir la fiche', 'Ne lit pas la confirmation, ferme l’appli'] },
  { who: 'Mounir, 41 ans', ctx: 'Réserve pour ses enfants', t1: 'Réussie · 1 min 30', t2: 'Réussie · 45 s', seq: '5 / 7', obs: ['Cherche un filtre « Jeunesse » : n’en trouve pas', 'Choisit la médiathèque centrale sans lire : « C’était coché ? »', '« L’annexe, c’est celle près de l’école ? »'] },
  { who: 'Sophie, 35 ans', ctx: 'Basse vision, zoom système', t1: 'Réussie · 2 min', t2: 'Échec : ne trouve pas « Mes prêts »', seq: '3 / 7', obs: ['« Le gris du résumé, je ne le lis pas »', 'Texte agrandi : le bouton Réserver passe sous la barre d’onglets', '« Le point vert, ça veut dire quoi ? »'] },
  { who: 'Lucien, 72 ans', ctx: 'Petit smartphone, peu d’usage', t1: 'Échec : abandon après 3 min', t2: 'Non passée', seq: '2 / 7', obs: ['Touche « Nouveautés » en pensant chercher', 'Ne reconnaît pas le champ de recherche (« C’est un titre ? »)', '« Je préfère téléphoner à la médiathèque. »'] },
];
const res = (t) => (/^(Échec|Non passée)/.test(t) ? `<span class="fail">${t}</span>` : t);

const PHONE_WF = `<div class="ph"><div class="bar" style="width:55%"></div><div class="bar" style="height:5mm;border-radius:2.5mm"></div><div class="img"></div><div class="bar"></div><div class="bar" style="width:70%"></div><div class="btn"></div></div>`;
const PHONE_UI = `<div class="ph ui"><div class="bar t"></div><div class="bar" style="height:5mm;border-radius:2.5mm;background:#F0F2F6;box-shadow:inset 0 0 0 .3mm #D7DBE2"></div><div class="img"></div><div class="bar" style="background:#262B33;width:80%"></div><span class="ok"></span><div class="btn"></div></div>`;

// ─── Corps du guide ──────────────────────────────────────────────────────────
const body = `
<section class="cover">
  <div class="top">
    <img src="${logo}" alt="Comundi" style="height:46pt;width:46pt">
    <span class="tag">Formation · 2 jours (14 h) · à distance</span>
  </div>
  <div class="hero">
    <div class="ring" style="width:150mm;height:150mm;right:-40mm;top:-50mm"></div>
    <div class="ring" style="width:70mm;height:70mm;left:-20mm;bottom:-30mm;border-width:8mm"></div>
    ${PHONE_WF}<span class="arrow">→</span>${PHONE_UI}
  </div>
  <div class="band">
    <div class="eyebrow">Formation Comundi · Design d’interface · classe virtuelle</div>
    <h1>UI et UX design<br>pour les développeurs</h1>
    <div class="sub">Guide du participant : la préparation de votre poste, le brief de Bouquin, les repères de chaque module, les exercices et ateliers pas à pas dans Figma, les comptes rendus de test et les modèles à remplir.</div>
  </div>
  <div class="meta">
    <div class="card" style="--m:var(--blue)"><h4>Format</h4>Deux jours en classe virtuelle. Exercices et ateliers <b>individuels</b>, chacun sur son poste, sur son propre prototype.</div>
    <div class="card" style="--m:var(--teal)"><h4>Outil gratuit</h4>Figma, offre gratuite <b>Starter</b>, dans le navigateur ou l’application. Optionnel : l’appli Figma sur téléphone.</div>
    <div class="card" style="--m:var(--rasp)"><h4>Vos livrables</h4>Les wireframes de Bouquin, un prototype cliquable, un plan de test, une analyse et votre prototype v2.</div>
  </div>
  <div class="foot"><span>Formateur : Houssem Eddine Lassoued · Comundi</span><span class="fict">La médiathèque, l’appli Bouquin, les personnes et les données sont fictives.</span></div>
</section>

<section class="np">
  <h2>Sommaire</h2>
  <ol class="toc">
    <li>Avant la formation : préparer votre poste</li><li>Le programme des deux jours</li><li>Le fil rouge : l’appli Bouquin</li><li>Votre carnet de bord</li>
    <li>Module 1 · Introduction au design UI et UX</li><li>Module 2 · Principes de base du design</li><li>Module 3 · Les outils de design</li>
    <li>Module 4 · Atelier 1 · Création de wireframes</li><li>Module 5 · Prototypage</li><li>Module 6 · Tests utilisateurs</li>
    <li>Module 7 · Intégrer le design dans le développement</li><li>Module 8 · Atelier 2 · Test et itération</li>
    <li>Votre plan d’action</li><li>Vocabulaire et ressources</li>
  </ol>

  <h2 style="margin-top:14pt"><span class="n">1</span>Avant la formation : préparer votre poste</h2>
  <p>Comptez 10 minutes. Tout est gratuit. Si un compte bloque, écrivez à l’assistance technique (voir ci-dessous) avant le premier jour.</p>
  ${checks([
    `<b>Un compte Figma gratuit</b> (offre Starter) : sur <b>figma.com</b>, ${K('Commencer gratuitement')}, avec une adresse e-mail ou un compte Google.`,
    '<b>Un navigateur à jour</b> (Chrome, Edge ou Firefox), ou l’application Figma pour ordinateur.',
    `<b>Un brouillon prêt</b> : dans Figma, ${K('Brouillons')} › ${K('+ Nouveau fichier de design')}, nommé « Bouquin · Prénom ».`,
    '<b>Un document personnel</b> pour vos notes et votre plan de test (Word, Google Docs, OneNote…).',
    '<b>Idéalement deux écrans</b> : la classe virtuelle sur l’un, Figma sur l’autre. Un micro et, si possible, une caméra.',
    '<i>Optionnel</i> : l’application <b>Figma</b> sur votre téléphone (iOS, Android), pour essayer votre prototype le jour 2.',
  ])}
  ${BOX('warn', 'Sécurité et confidentialité', '<p>Votre brouillon Figma est personnel. N’y importez <b>ni captures, ni maquettes, ni données réelles</b> de vos projets ou de vos clients : pendant la formation, on travaille uniquement sur Bouquin, une appli fictive.</p>')}
  ${BOX('tip', 'Pensez-y d’ici là', 'Choisissez un écran d’une application que vous développez (ou que vous utilisez) et qui vous agace : formulaire, liste, tableau de bord… Nous y reviendrons à chaque « À votre poste ».')}
  <p class="small muted">Assistance technique en distanciel, 5 j / 7 : <b>digitalearning@comundi.fr</b>.</p>
</section>

<section class="np">
  <h2><span class="n">2</span>Le programme des deux jours</h2>
  <div class="grid2">
    <table class="tight"><tr><th colspan="2">Jour 1 · Introduction et fondamentaux</th></tr>
      <tr><td class="k">9:00</td><td>Accueil, objectifs, le fil rouge</td></tr>
      <tr><td class="k">9:30</td><td><span class="chip" style="background:${MOD[1]}">1</span>Introduction au design UI et UX</td></tr>
      <tr><td class="k">10:30</td><td class="muted"><i>Pause</i></td></tr>
      <tr><td class="k">10:45</td><td><span class="chip" style="background:${MOD[2]}">2</span>Principes de base du design</td></tr>
      <tr><td class="k">12:30</td><td class="muted"><i>Déjeuner</i></td></tr>
      <tr><td class="k">13:30</td><td><span class="chip" style="background:${MOD[3]}">3</span>Outils de design : Figma, Sketch, XD</td></tr>
      <tr><td class="k">14:45</td><td class="muted"><i>Pause</i></td></tr>
      <tr><td class="k">15:00</td><td><span class="chip" style="background:${MOD[4]}">4</span>Atelier 1 · Création de wireframes</td></tr>
      <tr><td class="k">16:45</td><td>Bilan du jour 1 · fin à 17 h</td></tr>
    </table>
    <table class="tight"><tr><th colspan="2">Jour 2 · Prototypage et tests utilisateurs</th></tr>
      <tr><td class="k">9:00</td><td>Reprise et quiz flash</td></tr>
      <tr><td class="k">9:15</td><td><span class="chip" style="background:${MOD[5]}">5</span>Prototypage</td></tr>
      <tr><td class="k">10:45</td><td class="muted"><i>Pause</i></td></tr>
      <tr><td class="k">11:00</td><td><span class="chip" style="background:${MOD[6]}">6</span>Tests utilisateurs</td></tr>
      <tr><td class="k">12:30</td><td class="muted"><i>Déjeuner</i></td></tr>
      <tr><td class="k">13:30</td><td><span class="chip" style="background:${MOD[7]}">7</span>Intégrer le design dans le développement</td></tr>
      <tr><td class="k">14:40</td><td class="muted"><i>Pause</i></td></tr>
      <tr><td class="k">14:55</td><td><span class="chip" style="background:${MOD[8]}">8</span>Atelier 2 · Test utilisateur et itération</td></tr>
      <tr><td class="k">16:40</td><td>Plan d’action et évaluation · fin à 17 h</td></tr>
    </table>
  </div>
  <h3 style="color:var(--rasp)">Les objectifs</h3>
  <ul>
    <li>Comprendre les principes essentiels du design UI et UX pour concevoir des interfaces fonctionnelles et attractives.</li>
    <li>Savoir utiliser les outils de design, créer des wireframes et des prototypes adaptés aux besoins des utilisateurs.</li>
    <li>Intégrer les bonnes pratiques UX dans le développement, en améliorant l’expérience par des tests et des itérations.</li>
  </ul>
  <h3 style="color:var(--rasp)">Comment nous travaillons</h3>
  <div class="grid4">
    <div class="card" style="--m:var(--violet)"><h4>Votez, vérifiez</h4>Des QCM : vous répondez à voix haute ou dans le Chat. Les pièges sont voulus.</div>
    <div class="card" style="--m:var(--blue)"><h4>Observez</h4>Des démonstrations en partage d’écran, dans Figma et dans le code.</div>
    <div class="card" style="--m:var(--teal)"><h4>Entraînez-vous</h4>De courts exercices : trier, classer, critiquer une interface.</div>
    <div class="card" style="--m:#F08920"><h4>Concevez</h4>Deux ateliers individuels, guidés pas à pas, avec minuteur et livrable.</div>
  </div>
  ${BOX('tip', 'Classe virtuelle', '<p>Micro coupé hors échanges, caméra si possible. Les questions sont bienvenues à tout moment, au micro ou dans le Chat. Aux restitutions, deux ou trois volontaires partagent leur écran : personne n’est obligé.</p>')}
  <p class="small muted">Les acquis sont évalués par le formateur à partir des mises en situation réalisées pendant la formation : vos wireframes (atelier 1), votre analyse et votre prototype v2 (atelier 2).</p>
</section>

<section class="np">
  <h2><span class="n">3</span>Le fil rouge : l’appli Bouquin</h2>
  <p>La médiathèque de <b>Val-d’Orme</b> (ville fictive) veut une appli simple, <b>Bouquin</b>, pour ses lecteurs : <b>trouver un livre, le réserver, choisir où le récupérer</b>. Vous la concevez de bout en bout pendant les deux jours.</p>
  <h3 style="color:var(--rasp)">La tâche principale</h3>
  <p style="font-family:Montserrat,Arial,sans-serif;font-weight:600;font-size:11pt">« Réserver <i>L’Étranger</i> d’Albert Camus et le récupérer à l’annexe Jaurès. »</p>
  <div class="flow" style="--m:${MOD[4]}">
    <div class="st"><i>1</i>Accueil<span>je cherche</span></div><span class="arr">→</span>
    <div class="st"><i>2</i>Recherche<span>« camus »</span></div><span class="arr">→</span>
    <div class="st"><i>3</i>Résultats<span>je choisis</span></div><span class="arr">→</span>
    <div class="st"><i>4</i>Fiche du livre<span>disponible ?</span></div><span class="arr">→</span>
    <div class="st"><i>5</i>Lieu de retrait<span>Jaurès</span></div><span class="arr">→</span>
    <div class="st"><i>6</i>Confirmation<span>c’est réservé</span></div>
  </div>
  ${BOX('warn', 'Et si le livre est indisponible ?', '<p>Fiche du livre → « Rejoindre la liste d’attente » → notification quand il revient. Un chemin alternatif à dessiner aussi, comme l’état « Aucun résultat ».</p>')}
  <h3 style="color:var(--rasp)">Les personas</h3>
  <div class="grid2">
    <div class="persona">
      <div class="hd"><span class="av" style="background:var(--teal)">CM</span><div><h4 style="margin:0">Claire, 67 ans</h4><span class="small muted">Retraitée, ancienne institutrice · Android, police agrandie</span></div></div>
      <div class="grid2" style="gap:6pt"><div><b class="small" style="color:var(--green)">Ce qu’elle veut</b><ul class="small"><li>Réserver les nouveautés avant qu’elles partent</li><li>Retirer à l’annexe Jaurès, près de chez elle</li></ul></div>
      <div><b class="small" style="color:var(--coral)">Ce qui l’agace</b><ul class="small"><li>Les petits caractères</li><li>Les menus cachés</li><li>La peur de « faire une bêtise »</li></ul></div></div>
      <div class="q" style="background:#DFF4F1;color:#00705F">« Je veux être sûre que c’est bien réservé. »</div>
    </div>
    <div class="persona">
      <div class="hd"><span class="av" style="background:var(--blue)">YB</span><div><h4 style="margin:0">Yanis, 24 ans</h4><span class="small muted">Alternant en informatique · iPhone, dans le tram</span></div></div>
      <div class="grid2" style="gap:6pt"><div><b class="small" style="color:var(--green)">Ce qu’il veut</b><ul class="small"><li>Trouver vite une BD ou un manuel</li><li>Savoir tout de suite si c’est disponible</li></ul></div>
      <div><b class="small" style="color:var(--coral)">Ce qui l’agace</b><ul class="small"><li>Les étapes en trop</li><li>Créer encore un compte</li><li>Attendre un chargement</li></ul></div></div>
      <div class="q" style="background:#E6EEF8;color:var(--blue)">« Si ce n’est pas en deux gestes, je laisse tomber. »</div>
    </div>
  </div>
  <h3 style="color:var(--rasp)">Les contenus réels, à utiliser dans vos écrans</h3>
  <div class="grid2">
    <table class="tight"><tr><th colspan="2">Résultats de la recherche « camus »</th></tr>
      <tr><td><b>L’Étranger</b> · Albert Camus · 1942</td><td style="color:var(--green);font-weight:600">Disponible</td></tr>
      <tr><td><b>La Peste</b> · Albert Camus · 1947</td><td style="color:var(--coral);font-weight:600">Indisponible</td></tr>
      <tr><td><b>Le Premier Homme</b> · Albert Camus · 1994</td><td style="color:var(--green);font-weight:600">Disponible</td></tr>
      <tr><td><b>Noces</b> · Albert Camus · 1939</td><td style="color:var(--green);font-weight:600">Disponible</td></tr>
    </table>
    <table class="tight"><tr><th>Lieux de retrait</th></tr>
      <tr><td><b>Médiathèque centrale</b><br><span class="small muted">12 place du Marché · ouverte jusqu’à 19 h</span></td></tr>
      <tr><td><b>Annexe Jaurès</b><br><span class="small muted">3 avenue Jaurès · la plus proche de chez vous</span></td></tr>
    </table>
  </div>
  <p class="small"><b>Fiche du livre</b> · <i>L’Étranger</i>, Albert Camus · Roman · 1942 · Disponible : 2 exemplaires · bouton « Réserver ». <b>Confirmation</b> · « Réservation confirmée » · Retrait : Annexe Jaurès · À partir du mardi 10 décembre · « Nous vous prévenons par SMS dès que le livre vous attend. » · bouton « Retour à l’accueil ».</p>
</section>

<section class="np">
  <h2><span class="n">4</span>Votre carnet de bord</h2>
  <p>À la fin de chaque module, notez une idée à retenir et une chose à essayer dans votre propre projet. Ce carnet alimente votre plan d’action final.</p>
  <table>
    <tr><th style="width:24%">Module</th><th>Une idée que je retiens</th><th style="width:36%">Ce que j’essaierai dans mon projet</th></tr>
    ${[
      [1, 'Introduction UI et UX'],
      [2, 'Principes de base'],
      [3, 'Outils de design'],
      [4, 'Atelier 1 · Wireframes'],
      [5, 'Prototypage'],
      [6, 'Tests utilisateurs'],
      [7, 'Design et développement'],
      [8, 'Atelier 2 · Test et itération'],
    ]
      .map(([n, t]) => `<tr><td class="k" style="white-space:normal;color:${MODFG[n]}"><span class="chip" style="background:${MOD[n]}">${n}</span>${t}</td><td class="blank2"></td><td class="blank2"></td></tr>`)
      .join('')}
  </table>
</section>

<section class="np" ${modVars(1)}>
  ${H2(1, 'Module 1 · Jour 1', 'Introduction au design UI et UX')}
  <div class="grid2">
    <div class="card"><h4>L’UX · l’expérience utilisateur</h4>Toute l’expérience d’une personne avec un produit : trouver, comprendre, réussir sa tâche, être rassurée. Elle commence avant l’écran et se poursuit après.</div>
    <div class="card"><h4>L’UI · l’interface utilisateur</h4>La partie visible et interactive : mise en page, typographie, couleurs, composants, états. Une belle UI ne sauve pas une mauvaise UX.</div>
  </div>
  <h3>Les cinq plans de Jesse James Garrett</h3>
  <p>On construit de l’<b>abstrait au concret</b> ; chaque plan s’appuie sur le précédent.</p>
  <table class="tight">
    <tr><th style="width:20%">Plan</th><th>La question</th><th style="width:34%">Dans Bouquin</th></tr>
    <tr><td class="k">Stratégie</td><td>Pourquoi ce produit ? Pour qui ?</td><td>Des lecteurs de 20 à 80 ans réservent seuls</td></tr>
    <tr><td class="k">Périmètre</td><td>Quelles fonctions, quels contenus ?</td><td>Chercher, réserver, choisir le retrait</td></tr>
    <tr><td class="k">Structure</td><td>Comment s’enchaînent les écrans ?</td><td>Le parcours en six étapes</td></tr>
    <tr><td class="k">Squelette</td><td>Où va chaque élément sur l’écran ?</td><td>Les wireframes (atelier 1)</td></tr>
    <tr><td class="k">Surface</td><td>À quoi cela ressemble-t-il ?</td><td>La maquette : couleurs, typo, images</td></tr>
  </table>
  <h3>Pourquoi un développeur est concerné</h3>
  <ul>
    <li>Un message d’erreur, un état de chargement, l’ordre des champs, le bouton Retour : ce sont des <b>décisions UX</b>, souvent prises dans le code, sans maquette.</li>
    <li>Corriger un problème d’usage coûte bien moins cher sur un wireframe qu’après la mise en production.</li>
    <li>Le design se fait <b>en boucle</b> : comprendre, concevoir, prototyper, tester, puis recommencer.</li>
  </ul>
  ${RETENIR(['L’<b>UX</b>, c’est toute l’expérience ; l’<b>UI</b>, sa partie visible et interactive.', 'On construit de l’<b>abstrait au concret</b> : stratégie, périmètre, structure, squelette, surface.', 'Le développeur prend des décisions d’expérience <b>tous les jours</b>.'])}
  ${POSTE('Prenez un écran que vous avez codé récemment. Listez ses états : chargement, vide, erreur, succès. Lesquels ont été conçus… et lesquels improvisés ?')}
</section>

<section class="np" ${modVars(2)}>
  ${H2(2, 'Module 2 · Jour 1', 'Principes de base du design')}
  <h3 style="margin-top:0">Les principes de la Gestalt : le cerveau groupe avant de lire</h3>
  <table class="tight">
    <tr><th style="width:22%">Principe</th><th>Ce qu’il dit</th><th style="width:40%">Dans une interface</th></tr>
    <tr><td class="k">Proximité</td><td>Ce qui est proche est perçu comme lié.</td><td>Un libellé plus près de son champ que du champ voisin.</td></tr>
    <tr><td class="k">Similarité</td><td>Ce qui se ressemble a la même fonction ; ce qui diffère attire l’œil.</td><td>Une action principale unique ; les secondaires se ressemblent.</td></tr>
    <tr><td class="k">Région commune</td><td>Un fond ou un cadre délimite un groupe.</td><td>La carte d’un livre : tout ce qui est dessus le concerne.</td></tr>
    <tr><td class="k">Continuité</td><td>L’œil prolonge les lignes et les rangées.</td><td>Une couverture coupée au bord : on peut faire défiler.</td></tr>
    <tr><td class="k">Figure et fond</td><td>On distingue un premier plan d’un arrière-plan.</td><td>Le panneau de retrait sur la fiche assombrie.</td></tr>
  </table>
  <h3>La hiérarchie visuelle : d’abord quoi, ensuite quoi faire</h3>
  <p>Six leviers : la <b>taille</b> (le plus grand se lit en premier), la <b>graisse</b>, la <b>couleur et le contraste</b>, l’<b>espace</b> (l’isolement met en valeur), la <b>position</b> (en haut à gauche, lu d’abord) et le <b>regroupement</b>. Sans repère fort, l’œil balaie en <b>F</b> (pages denses : listes, résultats) ou en <b>Z</b> (pages peu denses : accueil).</p>
  <h3>Espacer avec un système : la grille de 8</h3>
  <p>Des espacements choisis dans une échelle, pas au pixel près : <code>4 · 8 · 12 · 16 · 24 · 32 · 48 · 64</code>. Sur mobile, une grille de 4 colonnes avec des marges de 16 à 24 px.</p>
  <div class="grid2">
    <div>
      <h3>La typographie</h3>
      <ul>
        <li><b>Deux familles au plus</b>, avec une grande hauteur d’x ; la police système est un très bon choix.</li>
        <li>Une <b>échelle typographique</b> : chaque niveau = le précédent × un rapport (1,2 ; 1,25 ; 1,333…).</li>
        <li>Texte courant de <b>16 px</b> au moins, <b>45 à 75 caractères</b> par ligne, interligne de <b>1,4 à 1,6</b>.</li>
        <li>Aligné à gauche, jamais justifié à l’écran.</li>
      </ul>
    </div>
    <div>
      <h3>La couleur</h3>
      <ul>
        <li>Des <b>rôles avant des goûts</b> : action et marque, accent, texte, fond, états (succès, alerte, erreur).</li>
        <li>La règle <b>60 · 30 · 10</b> : dominante, secondaire, accent.</li>
        <li><b>Jamais la couleur seule</b> pour porter une information (WCAG 1.4.1) : couleur + icône + texte.</li>
      </ul>
    </div>
  </div>
  <h3>Le contraste : une règle mesurable (WCAG 2.2)</h3>
  <table class="tight">
    <tr><th style="width:30%">Niveau</th><th style="width:18%">Rapport minimal</th><th>S’applique à</th></tr>
    <tr><td class="k">AA · texte normal</td><td><b>4,5 : 1</b></td><td>Texte courant (moins de 24 px, ou moins de 18,5 px en gras)</td></tr>
    <tr><td class="k">AA · grand texte, composants</td><td><b>3 : 1</b></td><td>Grand texte, bordures de champs, icônes porteuses de sens</td></tr>
    <tr><td class="k">AAA · texte normal</td><td><b>7 : 1</b></td><td>Niveau renforcé</td></tr>
  </table>
  <p class="small">Le gris clair « élégant » est le défaut d’accessibilité le plus répandu. Vérifiez-le : outils de développement du navigateur, ou un plugin de contraste dans Figma.</p>
  ${RETENIR(['<b>Gestalt</b> : l’espacement, la similarité et les régions créent les groupes avant toute lecture.', '<b>Hiérarchie</b> : taille, graisse, contraste, espace et position disent quoi voir en premier.', '<b>Typographie et couleur</b> : une échelle, des rôles, et un contraste mesuré.'])}
  ${POSTE('Passez l’écran principal de votre appli au contrôleur de contraste de votre navigateur (outils de développement → Accessibilité) et notez trois corrections possibles.')}
</section>

<section class="np" ${modVars(3)}>
  ${H2(3, 'Module 3 · Jour 1', 'Les outils de design : Figma, Sketch, Adobe XD')}
  <table class="tight">
    <tr><th style="width:18%"></th><th>Figma</th><th>Sketch</th><th>Adobe XD</th><th>Penpot</th></tr>
    <tr><td class="k">Plateforme</td><td>Navigateur, Windows, macOS</td><td>macOS (+ web pour consulter)</td><td>Windows, macOS</td><td>Navigateur</td></tr>
    <tr><td class="k">À plusieurs</td><td>Temps réel</td><td>Oui, sur abonnement</td><td>Limité</td><td>Temps réel</td></tr>
    <tr><td class="k">Prototypage</td><td>Avancé : variables, conditions</td><td>Liens, transitions</td><td>Liens, auto-animate</td><td>Liens, transitions</td></tr>
    <tr><td class="k">Vers le code</td><td>Dev Mode (payant), inspection</td><td>Inspection web</td><td>Partage pour les devs</td><td>Inspection CSS incluse</td></tr>
    <tr><td class="k">Coût</td><td>Gratuit (Starter) puis par poste</td><td>Abonnement ou licence Mac</td><td>Plus vendu seul</td><td>Gratuit, open source</td></tr>
    <tr><td class="k">Statut</td><td style="color:var(--green);font-weight:600">Actif, très diffusé</td><td style="color:var(--green);font-weight:600">Actif</td><td style="color:var(--coral);font-weight:600">Maintenance</td><td style="color:var(--green);font-weight:600">Actif</td></tr>
  </table>
  <p class="small muted">Offres et statuts vérifiés en novembre ${ANNEE} ; ils évoluent vite. L’offre Starter de Figma limite notamment le nombre de fichiers de design partagés : votre brouillon personnel suffit pour la formation.</p>
  <h3>Les concepts de Figma, en langage de développeur</h3>
  <table class="tight">
    <tr><th style="width:26%">Dans Figma</th><th style="width:30%">Dans le code</th><th>À retenir</th></tr>
    <tr><td class="k">Frame</td><td>Un conteneur (<code>div</code>, <code>section</code>)</td><td>Un écran, une carte, un bouton : tout est frame.</td></tr>
    <tr><td class="k">Auto layout</td><td>Flexbox</td><td>Direction, espacement (<code>gap</code>), marges (<code>padding</code>), alignement.</td></tr>
    <tr><td class="k">Composant + variantes</td><td>Composant + props</td><td>Un bouton avec ses états : défaut, survol, désactivé…</td></tr>
    <tr><td class="k">Instance</td><td>Une utilisation du composant</td><td>On change le libellé, pas la structure.</td></tr>
    <tr><td class="k">Variables</td><td>Design tokens (variables CSS)</td><td>Avec des modes : clair, sombre.</td></tr>
  </table>
  <h3>Les raccourcis utiles</h3>
  <div class="grid2">
    <table class="tight">
      <tr><td>Frame</td><td>${K('F')}</td></tr><tr><td>Rectangle · Ellipse</td><td>${K('R')} · ${K('O')}</td></tr><tr><td>Texte</td><td>${K('T')}</td></tr>
      <tr><td>Plume</td><td>${K('P')}</td></tr><tr><td>Dupliquer</td><td>${K('Ctrl + D')}</td></tr><tr><td>Grouper</td><td>${K('Ctrl + G')}</td></tr>
    </table>
    <table class="tight">
      <tr><td>Auto layout</td><td>${K('Maj + A')}</td></tr><tr><td>Créer un composant</td><td>${K('Ctrl + Alt + K')}</td></tr><tr><td>Tout afficher</td><td>${K('Maj + 1')}</td></tr>
      <tr><td>Mesurer un écart</td><td>${K('Alt')} au survol</td></tr><tr><td>Actions rapides</td><td>${K('Ctrl + /')}</td></tr><tr><td>Lancer le prototype</td><td>${K('Ctrl + Alt + Entrée')}</td></tr>
    </table>
  </div>
  <p class="small muted">Sur Mac : ${K('⌘')} à la place de ${K('Ctrl')}, ${K('⌥')} à la place de ${K('Alt')}. Tous les raccourcis : menu Aide › Raccourcis clavier.</p>
  ${LAB(
    'Exercice · Un bouton, un composant, des variables',
    ['Individuel', '20 min', 'Figma'],
    'manipuler les quatre concepts clés avant l’atelier : frame, auto layout, composant, variable.',
    'dans votre brouillon « Bouquin · Prénom », une page « Prise en main » avec un composant Bouton à deux variantes et deux variables de couleur.',
    [
      `Créez une page « Prise en main », puis une frame téléphone (${K('F')}, préréglage iPhone ou Android).`,
      `Tapez un texte « Réserver » (${K('T')}), puis ${K('Maj + A')} : marges 12 / 24, rayon 12, fond vert.`,
      `${K('Ctrl + Alt + K')} : c’est un composant. Ajoutez une variante (« + » sur le composant) : État = Désactivé, fond gris.`,
      'Placez trois instances dans une auto layout verticale, espacement 16. Changez le libellé d’une instance.',
      'Panneau de droite, sans sélection › Variables locales : créez <code>primaire</code> et <code>texte</code>, appliquez-les au bouton.',
    ],
    ['Le bouton s’adapte à son libellé (auto layout)', 'Un composant avec 2 variantes', 'Des couleurs issues de variables'],
    'dans l’onglet Prototype, reliez la variante Défaut à une variante Survol « Au survol » : le bouton réagit dans la présentation.',
  )}
  ${RETENIR(['<b>Figma</b> domine ; Sketch reste sur Mac ; <b>XD est en maintenance</b> ; Penpot est l’alternative libre.', '<b>Frame</b> = conteneur ; <b>auto layout</b> = flexbox ; <b>composant + variantes</b> = composant + props.', '<b>Variables</b> = design tokens, avec des modes (clair, sombre).'])}
  ${POSTE('Ouvrez une maquette Figma de votre projet en lecture : repérez ses composants, ses variables et ses auto layouts. Lesquels existent déjà dans votre code ?')}
</section>

<section class="np" ${modVars(4)}>
  ${H2(4, 'Module 4 · Atelier 1 · Jour 1', 'Création de wireframes')}
  <div class="grid3">
    <div class="card"><h4>Esquisse</h4>Des idées, très vite, sans s’y attacher. <span class="muted">Quelques minutes par écran · papier, crayon.</span></div>
    <div class="card"><h4>Wireframe</h4>La structure : quels éléments, dans quel ordre, quel parcours. <span class="muted">Une demi-heure par écran · Figma, en gris.</span></div>
    <div class="card"><h4>Maquette</h4>L’apparence finale : couleurs, typo, images, états. <span class="muted">Plusieurs heures par écran · design system.</span></div>
  </div>
  <h3>Les conventions du wireframe</h3>
  <ul>
    <li><b>Des gris</b> seulement : on discute structure, pas couleur.</li>
    <li>Une <b>boîte barrée</b> = une image ; des <b>barres</b> pour le texte courant…</li>
    <li>… mais de <b>vrais libellés</b> pour les boutons, les champs, les titres : jamais de « Lorem ipsum ».</li>
    <li>Des <b>annotations</b> à côté : ce qui est cliquable, où cela mène, d’où vient la donnée.</li>
  </ul>
  <h3>Crazy 8s : huit idées en huit minutes</h3>
  <p>Un écran : <b>la fiche du livre</b>. Une minute par case, sans gomme ; la quantité avant la qualité. Variez : bouton en haut, en bas, liste, carte… Puis entourez vos deux meilleures idées. <span class="muted">Pas de papier ? Une frame Figma découpée en 8, outil Plume uniquement.</span></p>
  <div class="crazy">${Array.from({ length: 8 }, (_, i) => `<div>${i + 1}</div>`).join('')}</div>
</section>

<section class="np" ${modVars(4)}>
  ${LAB(
    'Atelier 1 · Étape A · Le parcours, l’accueil, les résultats',
    ['Individuel', '30 min', 'Figma', 'Brief Bouquin (section 3)'],
    'poser le parcours et les deux premiers écrans de Bouquin en basse fidélité, en gris.',
    'une page « Atelier 1 · Wireframes » : le parcours en six étapes, et deux frames téléphone : Accueil et Résultats.',
    [
      'Créez la page « Atelier 1 · Wireframes ».',
      'En haut de la page, écrivez le parcours : six étiquettes reliées par des flèches (Accueil → … → Confirmation).',
      'Frame « Accueil » : salutation, recherche, carte « Mes prêts », nouveautés, barre d’onglets.',
      'Frame « Résultats » : la recherche avec la requête, les filtres, quatre résultats (couverture, titre, auteur, disponibilité).',
      'Annotez à côté, en petit : ce qui est cliquable, où cela mène.',
    ],
    ['Uniquement des gris', 'De vrais libellés pour boutons et champs', 'Les listes en auto layout'],
    'faites de la ligne de résultat un composant, et utilisez quatre instances.',
  )}
  ${BOX('tip', 'Si vous bloquez', `<ul><li><b>La liste ne s’aligne pas ?</b> Sélectionnez les lignes, ${K('Maj + A')} : auto layout vertical, espacement 16.</li><li><b>Vous fignolez ?</b> Pas d’icônes détaillées ni d’ombres : un wireframe doit rester rapide à changer.</li><li><b>En retard ?</b> Faites d’abord les écrans grossièrement, puis détaillez.</li></ul>`)}
  ${LAB(
    'Atelier 1 · Étape B · La fiche, le retrait, la confirmation',
    ['Individuel', '25 min', 'Figma', 'Personas Claire et Yanis'],
    'compléter le parcours, y compris le cas où le livre est indisponible.',
    'trois frames de plus (Fiche du livre, Choix du retrait, Confirmation) et la variante « Fiche · indisponible », annotées.',
    [
      'Frame « Fiche du livre » : couverture, titre, auteur, disponibilité, et le bouton principal en bas, à portée de pouce.',
      'Frame « Choix du retrait » : un panneau qui monte sur la fiche, avec les deux lieux et leurs horaires.',
      'Frame « Confirmation » : ce qui est réservé, où, à partir de quand, et la suite.',
      'Dupliquez la fiche → « Fiche · indisponible » : quel message, quel bouton ?',
      'Relisez avec les yeux de Claire, puis avec ceux de Yanis : notez une amélioration pour chacun.',
    ],
    ['Une action principale par écran', 'Le cas « indisponible » est prévu', 'La confirmation dit quoi, où, quand'],
    'dessinez l’état « Aucun résultat » de la recherche : que propose-t-on ?',
  )}
</section>

<section class="np" ${modVars(4)}>
  <h3 style="margin-top:0">Auto-vérification de vos wireframes</h3>
  <div class="grid2">
    ${checks(['Le parcours complet, en six étapes', 'Quatre écrans et la variante « indisponible »', 'Uniquement des gris', 'De vrais libellés, pas de « Lorem »', 'Une seule action principale par écran'])}
    ${checks(['Titre, disponibilité, action : hiérarchie claire', 'Les éléments liés sont groupés', 'Cibles tactiles d’au moins 44 px', 'Frames et calques nommés', 'Annotations : ce qui est cliquable'])}
  </div>
  <p class="small">Score : ____ / 10 · <b>moins de 5</b> : reprenez les critères un par un · <b>5 à 7</b> : bonne base, complétez avant le jour 2 · <b>8 et plus</b> : prêts pour le prototype !</p>
  ${BOX('tip', 'Pourquoi 44 px ?', '<p>Les recommandations d’Apple : 44 × 44 points ; celles de Material : 48 × 48 dp. Le WCAG 2.2 fixe un minimum de 24 × 24 px (niveau AA).</p>')}
  <h3>Restitution : deux ou trois volontaires</h3>
  <p>Partage d’écran, deux minutes chacun : votre parcours, un choix dont vous êtes fier, un doute. Les autres répondent au micro ou dans le Chat avec <b>un point fort</b> (ce qui aide vraiment Claire ou Yanis), <b>une piste</b> (réalisable) ou <b>une question</b> (celle qu’un utilisateur se poserait). On critique l’écran, pas la personne.</p>
  <h3>Mes notes sur l’atelier 1</h3>
  <table><tr><th style="width:30%">Écran</th><th>Ce que j’améliorerais</th></tr>${['Accueil', 'Résultats', 'Fiche du livre', 'Choix du retrait', 'Confirmation'].map((e) => `<tr><td class="k">${e}</td><td class="blank"></td></tr>`).join('')}</table>
  ${RETENIR(['<b>Parcours d’abord</b>, écrans ensuite : chaque étape devient un écran ou un état.', '<b>Esquisser large</b> (Crazy 8s), puis choisir.', 'Un wireframe : <b>gris, vrais libellés, annotations</b>.', 'Penser aux <b>chemins alternatifs</b> : indisponible, aucun résultat, erreur.'])}
  ${POSTE('Avant de coder votre prochain écran, faites-en un wireframe de dix minutes, et montrez-le à quelqu’un. Les questions arrivent plus tôt, et coûtent moins cher.')}
</section>

<section class="np" ${modVars(5)}>
  ${H2(5, 'Module 5 · Jour 2', 'Prototypage')}
  <h3 style="margin-top:0">Quel prototype, pour quelle question ?</h3>
  <table class="tight">
    <tr><th style="width:22%">Prototype</th><th>Ce qu’il permet de tester</th><th style="width:36%">Sa limite</th></tr>
    <tr><td class="k">Papier</td><td>Le parcours, le vocabulaire, l’ordre des étapes</td><td>Il faut un « humain-ordinateur » qui change les feuilles</td></tr>
    <tr><td class="k">Wireframes cliquables</td><td>La navigation, la compréhension des écrans</td><td>Pas l’esthétique ni la confiance</td></tr>
    <tr><td class="k">Haute fidélité</td><td>Le détail : libellés, états, micro-interactions, désirabilité</td><td>On s’y attache ; les testeurs commentent la couleur</td></tr>
    <tr><td class="k">Codé (HTML, React)</td><td>Les vraies données, la performance, l’accessibilité</td><td>Plus long ; tentation de le livrer tel quel</td></tr>
  </table>
  <h3>L’anatomie d’une interaction dans Figma</h3>
  <div class="grid4">
    <div class="card"><h4>Déclencheur</h4>Au clic, au survol, au glissement, après un délai…</div>
    <div class="card"><h4>Action</h4>Naviguer vers, ouvrir en superposition, retour, faire défiler…</div>
    <div class="card"><h4>Destination</h4>La frame d’arrivée, ou la variante d’un composant.</div>
    <div class="card"><h4>Animation</h4>Instantané, fondu, glisser, Smart Animate ; durée et courbe.</div>
  </div>
  <h3>Des animations courtes et utiles</h3>
  <ul>
    <li><b>150 à 300 ms</b> pour un retour d’action ; <b>300 à 500 ms</b> pour un changement d’écran ; une sortie douce (<i>ease-out</i>) plutôt qu’une courbe linéaire.</li>
    <li>Une animation explique (d’où vient le panneau, où va l’élément) ; elle ne décore pas.</li>
    <li>Respectez le <b>mouvement réduit</b> (<code>prefers-reduced-motion</code>) et évitez tout clignotement.</li>
  </ul>
  <h3>Partager et tester le prototype</h3>
  <p>Bouton ${K('▶ Présenter')} pour jouer le parcours ; ${K('Partager')} › copier le lien du prototype pour un testeur ; l’appli Figma sur téléphone pour l’essayer en conditions réelles.</p>
  ${LAB(
    'Exercice guidé · Rendre vos wireframes cliquables',
    ['Individuel', '35 min', 'Figma', 'Appli Figma sur téléphone (optionnel)'],
    'transformer vos écrans d’hier en un prototype qui déroule le parcours principal, testable sur téléphone.',
    'une page « Prototype v1 » : vos écrans légèrement habillés, reliés de l’accueil à la confirmation, avec retour et panneau de retrait.',
    [
      'Dupliquez la page de l’atelier 1 → « Prototype v1 ». Ajoutez 2 ou 3 variables : couleur primaire, texte, rayon.',
      'Onglet Prototype : point de départ sur « Accueil ».',
      'Reliez Accueil → Résultats → Fiche (au clic, glisser vers la gauche).',
      'Flèche de retour : action « Retour ». Bouton « Réserver » : ouvrir « Choix du retrait » en superposition, en bas.',
      'Choix d’un lieu → Confirmation ; « Retour à l’accueil » → Accueil. Testez en ▶, puis sur téléphone.',
    ],
    ['Le parcours complet se joue en ▶', 'Le retour fonctionne partout', 'Le retrait s’ouvre en superposition'],
    'reliez aussi la variante « Fiche · indisponible » : « Rejoindre la liste d’attente » → une confirmation adaptée.',
  )}
  ${BOX('warn', 'Cinq pièges du prototype', '<ul><li><b>Le chemin heureux seul</b> : pas d’erreur, pas d’indisponible, le test ne trouvera rien.</li><li><b>Trop beau, trop tôt</b> : les testeurs commentent les couleurs au lieu du parcours.</li><li><b>Des liens morts</b> : un clic sans effet, le testeur pense avoir échoué.</li><li><b>Du faux texte</b> : « Lorem ipsum » ne se comprend pas ; les vrais contenus, si.</li><li><b>S’attacher</b> : un prototype est jetable ; on le jette quand il a répondu.</li></ul>')}
  ${RETENIR(['Un prototype <b>répond à une question</b> ; on choisit sa fidélité en conséquence.', 'Une interaction : <b>déclencheur, action, destination, animation</b>.', 'Animations <b>courtes et utiles</b>, et le mouvement réduit respecté.', 'Prévoir les <b>chemins alternatifs</b> et éviter les liens morts.'])}
  ${POSTE('Avant votre prochaine fonctionnalité, prototypez le parcours en 30 minutes et faites-le essayer à un collègue. Notez où il hésite.')}
</section>

<section class="np" ${modVars(6)}>
  ${H2(6, 'Module 6 · Jour 2', 'Tests utilisateurs')}
  <p>Vous n’êtes pas votre utilisateur : vous connaissez trop bien votre produit. On <b>observe</b> ce que les gens font ; on ne leur demande pas s’ils aiment.</p>
  <h3>Quelle méthode, pour quelle question ?</h3>
  <table class="tight">
    <tr><th>Votre question</th><th style="width:30%">La méthode</th><th style="width:20%">Combien de personnes</th></tr>
    <tr><td>Le parcours de réservation est-il compréhensible ?</td><td>Test modéré à voix haute</td><td>5 par profil</td></tr>
    <tr><td>Où clique-t-on d’abord pour prolonger un prêt ?</td><td>Test du premier clic</td><td>20 à 50</td></tr>
    <tr><td>Les rubriques du menu sont-elles bien nommées ?</td><td>Tri de cartes, test d’arborescence</td><td>15 à 30</td></tr>
    <tr><td>Quelle version du bouton fait réserver le plus ?</td><td>Test A/B en production</td><td>Des centaines, voire plus</td></tr>
    <tr><td>Les lecteurs sont-ils satisfaits de l’appli ?</td><td>Questionnaire SUS</td><td>20 et plus</td></tr>
  </table>
  ${BOX('tip', 'Pourquoi cinq testeurs ?', '<p>Selon les travaux de Nielsen et Landauer, cinq personnes d’un même profil révèlent déjà la grande majorité des problèmes majeurs. Mieux vaut trois tours de cinq testeurs, avec une correction entre chaque tour, qu’un seul tour de quinze.</p>')}
  <h3>Le plan de test, sur une page</h3>
  <table class="tight">
    <tr><td class="k" style="width:20%">Objectifs</td><td>Les 2 ou 3 questions auxquelles le test doit répondre.</td></tr>
    <tr><td class="k">Participants</td><td>Qui ? Combien ? Comment les recruter ? (pas vos collègues de projet)</td></tr>
    <tr><td class="k">Scénarios</td><td>3 à 5 tâches réalistes, formulées sans donner la solution.</td></tr>
    <tr><td class="k">Mesures</td><td>Réussite, temps, erreurs, citations, une note de facilité (1 à 7).</td></tr>
    <tr><td class="k">Matériel</td><td>Lien du prototype, outil de visio, grille d’observation, enregistrement.</td></tr>
    <tr><td class="k">Consentement</td><td>Accord écrit pour l’enregistrement ; données personnelles minimales (RGPD).</td></tr>
  </table>
  <h3>Rédiger un scénario qui ne donne pas la solution</h3>
  <table class="tight">
    <tr><th style="width:45%">À éviter</th><th>Mieux</th></tr>
    <tr><td>« Cliquez sur “Réserver ce livre”. »</td><td>« Vous voulez lire L’Étranger ce week-end. Faites en sorte de pouvoir le récupérer près de chez vous. »</td></tr>
    <tr><td>« Trouvez la rubrique “Mes prêts” et utilisez la fonction de prolongation. »</td><td>« Votre livre est à rendre jeudi, mais vous ne l’avez pas fini. Voyez ce que vous pouvez faire. »</td></tr>
    <tr><td>« Est-ce que vous aimez cette page d’accueil ? »</td><td>« Vous ouvrez l’appli pour la première fois. Que pouvez-vous y faire ? » (puis on observe)</td></tr>
  </table>
  <h3>Animer la séance à voix haute, à distance</h3>
  <ul>
    <li>Le testeur partage son écran et <b>pense à voix haute</b> ; vous vous taisez, vous notez.</li>
    <li>Relances neutres : « Qu’est-ce que vous cherchez ? », « Qu’attendiez-vous ? », « Que feriez-vous chez vous ? ».</li>
    <li>On ne l’aide pas, on ne se justifie pas : c’est le prototype qu’on teste, pas la personne.</li>
    <li>Une séance : 30 à 45 minutes, dont 5 d’accueil et 5 de questions finales.</li>
  </ul>
</section>

<section class="np" ${modVars(6)}>
  <h3 style="margin-top:0">Analyser : regrouper, compter, qualifier</h3>
  <p>Chaque hésitation, échec ou citation devient une observation ; les observations semblables forment un <b>problème</b> ; chaque problème reçoit un <b>nombre de testeurs</b> et une <b>gravité</b>.</p>
  <div class="scale">
    <div style="background:#9AA3B0"><b>0</b>Pas un problème</div>
    <div style="background:#7D99AD"><b>1</b>Cosmétique</div>
    <div style="background:#E0A500"><b>2</b>Mineur</div>
    <div style="background:#E07B12"><b>3</b>Majeur</div>
    <div style="background:#E2562C"><b>4</b>Bloquant</div>
  </div>
  <p class="small muted">Échelle de gravité de Nielsen. Puis on place les problèmes dans une matrice impact / effort : <b>gains rapides</b> (fort impact, peu d’effort) d’abord, puis <b>grands chantiers</b> ; les <b>petits plus</b> si le temps le permet ; on oublie le reste.</p>
  <h3>Les dix heuristiques de Nielsen, illustrées par Bouquin</h3>
  <table class="tight">
    ${[
      ['Visibilité de l’état du système', 'Réservation en cours… confirmée'],
      ['Correspondance avec le monde réel', '« Prêt », « retour », pas « transaction »'],
      ['Contrôle et liberté', 'Annuler une réservation, revenir'],
      ['Cohérence et standards', 'Le retour en haut à gauche, partout'],
      ['Prévention des erreurs', 'Pas de bouton « Réserver » si indisponible'],
      ['Reconnaître plutôt que se souvenir', 'Les dernières recherches proposées'],
      ['Flexibilité et efficacité', 'Réserver en un geste depuis la liste'],
      ['Esthétique et minimalisme', 'Pas d’information inutile sur la fiche'],
      ['Comprendre et corriger les erreurs', '« Il manque 3 chiffres à votre carte »'],
      ['Aide et documentation', 'Où est l’annexe ? Un lien vers la carte'],
    ]
      .map(([h, ex], i) => `<tr><td class="k" style="width:6%">${i + 1}</td><td style="width:44%"><b>${h}</b></td><td>${ex}</td></tr>`)
      .join('')}
  </table>
  <h3>Mesurer</h3>
  <p><b>Taux de réussite</b> par tâche · <b>temps</b> par tâche · <b>erreurs</b> et détours · <b>facilité perçue</b> après chaque tâche (« Cette tâche était… » de 1, très difficile, à 7, très facile) · les <b>citations</b>, mot pour mot.</p>
  ${RETENIR(['On <b>observe</b> ce que les gens font ; on ne leur demande pas s’ils aiment.', '<b>5 testeurs par profil</b>, puis on corrige et on reteste.', 'Des <b>scénarios réalistes</b> qui ne donnent pas la solution.', 'Analyser : <b>regrouper, compter, qualifier</b> la gravité, prioriser.'])}
  ${POSTE('Ce mois-ci, observez une personne extérieure à votre projet utiliser une fonction que vous avez livrée. Trente minutes, une tâche, et vous vous taisez.')}
</section>

<section class="np" ${modVars(7)}>
  ${H2(7, 'Module 7 · Jour 2', 'Intégrer le design dans le développement')}
  <h3 style="margin-top:0">Collaborer tôt, pas seulement à la recette</h3>
  <p>Une revue design + développement à chaque étape : au wireframe (faisabilité, données), à la maquette (composants existants, états), au prototype (interactions), puis à la recette. Les questions posées tôt coûtent moins cher.</p>
  <h3>Les design tokens : le même vocabulaire des deux côtés</h3>
  <p>Une variable Figma <code>couleur/primaire</code> devient <code>--couleur-primaire</code> en CSS. Les tokens peuvent s’exporter au format <b>DTCG</b> (JSON, designtokens.org), puis être transformés pour le web, iOS ou Android.</p>
  <div class="grid2">
    <table class="tight"><tr><th>Auto layout (Figma)</th><th>CSS</th></tr>
      <tr><td>Horizontal · Vertical</td><td><code>flex-direction: row | column</code></td></tr>
      <tr><td>Espacement entre éléments</td><td><code>gap</code></td></tr>
      <tr><td>Marges intérieures</td><td><code>padding</code></td></tr>
      <tr><td>Alignement</td><td><code>align-items</code>, <code>justify-content</code></td></tr>
      <tr><td>Remplir le conteneur</td><td><code>flex: 1</code> ou <code>width: 100%</code></td></tr>
      <tr><td>Adapter au contenu</td><td><code>width: fit-content</code></td></tr>
    </table>
    <div>
      <h4>Le panneau d’inspection</h4>
      <p class="small">En lecture, sélectionnez un calque : mesures, couleurs, typographie et extrait de CSS. Le <b>Dev Mode</b> (payant) ajoute les annotations, les variables nommées et la comparaison de versions. Ne copiez pas le CSS généré tel quel : reprenez les <b>tokens</b> et vos <b>composants</b>.</p>
      <h4>Le responsive</h4>
      <p class="small">Demandez le comportement entre deux tailles d’écran : ce qui s’étire, ce qui passe à la ligne, ce qui disparaît. Une maquette mobile et une maquette bureau ne disent rien de l’entre-deux.</p>
    </div>
  </div>
  <h3>Les états que la maquette oublie</h3>
  <p>Pour chaque écran, demandez : <b>chargement</b> · <b>vide</b> (« Aucun livre pour “camu”. Vouliez-vous dire “Camus” ? ») · <b>erreur</b> (« Impossible de charger les résultats. Vos filtres sont conservés. » + Réessayer) · <b>contenu long</b> (titres de deux lignes, noms à rallonge) · <b>hors ligne</b> (« Réserver » désactivé, avec une explication) · <b>désactivé</b>, <b>survol</b>, <b>focus</b>.</p>
  <h3>L’accessibilité se joue dans le code</h3>
  <table class="tight">
    <tr><td class="k" style="width:24%">HTML sémantique</td><td><code>&lt;button&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;h1&gt;</code>…<code>&lt;h3&gt;</code>, <code>&lt;label&gt;</code> : le lecteur d’écran comprend la page.</td></tr>
    <tr><td class="k">Clavier</td><td>Tout se fait au clavier, dans un ordre logique, focus toujours visible.</td></tr>
    <tr><td class="k">Alternatives</td><td><code>alt</code> utile sur les images informatives, <code>alt=""</code> sur les décoratives.</td></tr>
    <tr><td class="k">Contraste et couleur</td><td>4,5 : 1 pour le texte, jamais la couleur seule.</td></tr>
    <tr><td class="k">Mouvement</td><td><code>prefers-reduced-motion</code> respecté, pas de clignotement.</td></tr>
  </table>
  <p class="small muted">Le cadre : WCAG 2.2 (niveau AA) ; en France, le RGAA. L’accessibilité numérique est une obligation légale pour de nombreux services, publics et privés.</p>
</section>

<section class="np" ${modVars(7)}>
  <h3 style="margin-top:0">Exercice · Revue de code accessibilité : les cinq défauts</h3>
  <table class="tight">
    <tr><th style="width:28%">Défaut</th><th style="width:34%">Dans le fragment</th><th>Correction</th></tr>
    <tr><td class="k">Image sans alternative</td><td><code>&lt;img src="couverture-etranger.jpg"&gt;</code></td><td><code>alt=""</code> si le titre suit, sinon un texte utile.</td></tr>
    <tr><td class="k">Champ sans libellé</td><td><code>placeholder="Rechercher"</code> seul</td><td>Un <code>&lt;label&gt;</code> associé (visible ou non).</td></tr>
    <tr><td class="k">La couleur seule</td><td>Un point vert ● pour « disponible »</td><td>Le mot « Disponible » à côté du point.</td></tr>
    <tr><td class="k">Une div cliquable</td><td><code>&lt;div onclick="reserver()"&gt;</code></td><td>Un vrai <code>&lt;button&gt;</code> : clavier et lecteur d’écran inclus.</td></tr>
    <tr><td class="k">Focus supprimé</td><td><code>.btn:focus { outline: none; }</code></td><td>Un style <code>:focus-visible</code> bien contrasté.</td></tr>
  </table>
  <h3>La passation (handoff) : la liste à vérifier</h3>
  <p>Avant de coder un écran, passez la maquette au crible. Ce qui manque devient une question, pas une supposition.</p>
  <div class="grid2">
    ${checks(['Frames et composants nommés', 'Variables utilisées, pas de valeurs en dur', 'Tous les états dessinés', 'Comportement responsive décrit', 'Contenus réels, y compris longs'])}
    ${checks(['Interactions et animations précisées', 'Ressources exportables (SVG)', 'Ordre de tabulation, libellés, alt', 'Messages d’erreur rédigés', 'Questions ouvertes listées'])}
  </div>
  <p class="small">Score : ____ / 10 · <b>moins de 5</b> : pas encore, une revue à deux s’impose · <b>5 à 7</b> : presque, listez les questions restantes · <b>8 et plus</b> : prête, bon développement !</p>
  ${BOX('note', 'L’IA dans la chaîne design → code', '<p>Les assistants génèrent un premier jet d’écran ou de composant à partir d’une maquette ou d’une description, et des outils relient Figma à l’éditeur de code. Utile pour aller vite ; mais le code produit se relit (sémantique, accessibilité, tokens) comme celui d’un collègue. Pas de maquette confidentielle dans un outil non autorisé par votre organisation.</p>')}
  ${RETENIR(['<b>Collaborer tôt</b> : revue à chaque étape, pas seulement à la recette.', '<b>Tokens et composants</b> : le même vocabulaire dans Figma et dans le code.', 'Demander les <b>états oubliés</b> et le <b>responsive</b>.', 'L’<b>accessibilité</b> se code : sémantique, clavier, alternatives.'])}
  ${POSTE('Proposez une revue design + développement de trente minutes sur la prochaine fonctionnalité, avec la liste de passation en support.')}
</section>

<section class="np" ${modVars(8)}>
  ${H2(8, 'Module 8 · Atelier 2 · Jour 2', 'Test utilisateur et itération')}
  <p>Chacun sur son poste, sur son propre prototype. Les retours de testeurs sont fournis : cinq séances menées sur un prototype de Bouquin proche du vôtre.</p>
  <div class="flow">
    <div class="st"><i>A</i>Planifier<span>15 min · votre plan de test</span></div><span class="arr">→</span>
    <div class="st"><i>B</i>Analyser<span>25 min · cinq comptes rendus</span></div><span class="arr">→</span>
    <div class="st"><i>C</i>Itérer<span>35 min · votre prototype v2</span></div><span class="arr">→</span>
    <div class="st" style="--m:var(--rasp)"><i>✓</i>Restituer<span>12 min · 2 ou 3 volontaires</span></div>
  </div>
  <h3>Les comptes rendus des cinq testeurs</h3>
  <p class="small"><b>Tâche 1</b> : réserver <i>L’Étranger</i> à l’annexe la plus proche. <b>Tâche 2</b> : prolonger un prêt qui arrive à échéance. <b>Facilité perçue</b> : de 1 (très difficile) à 7 (très facile).</p>
  <div class="grid2" style="gap:8pt">${REPORTS.map(
    (r) => `<div class="rep">
    <div class="hd"><span class="who">${r.who}</span><span class="small muted">${r.ctx}</span></div>
    <div class="res"><div><b>Tâche 1</b>${res(r.t1)}</div><div><b>Tâche 2</b>${res(r.t2)}</div><div><b>Facilité</b>${r.seq}</div></div>
    <ul class="small" style="margin-bottom:0">${r.obs.map((o) => `<li>${o}</li>`).join('')}</ul>
  </div>`,
  ).join('')}</div>
</section>

<section class="np" ${modVars(8)}>
  ${LAB(
    'Atelier 2 · Étape A · Votre plan de test',
    ['Individuel', '15 min', 'Votre document', 'Votre prototype'],
    'préparer un test que vous pourriez mener demain, sur votre prototype.',
    'dans votre document (ou ci-dessous) : un plan de test d’une page.',
    [
      'Écrivez deux questions auxquelles le test doit répondre.',
      'Profils : qui recruter, combien (5 par profil), comment.',
      'Trois scénarios réalistes : réserver ; un livre indisponible ; retrouver où récupérer sa réservation.',
      'Mesures : réussite, temps, erreurs, facilité perçue (1 à 7).',
      'Passez vous-même le scénario 1 à voix haute dans votre prototype, chronomètre en main : notez deux hésitations.',
    ],
    ['2 objectifs formulés en questions', '3 scénarios qui ne donnent pas la solution', 'Des mesures pour chaque scénario'],
    'rédigez la phrase d’accueil et le texte de consentement à l’enregistrement.',
  )}
  <table>
    <tr><th style="width:24%">Rubrique</th><th>Mon plan de test</th></tr>
    ${['Objectif 1 (une question)', 'Objectif 2 (une question)', 'Profils, nombre, recrutement', 'Scénario 1', 'Scénario 2', 'Scénario 3', 'Mesures', 'Mes deux hésitations'].map((r) => `<tr><td class="k" style="white-space:normal">${r}</td><td class="blank"></td></tr>`).join('')}
  </table>
</section>

<section class="np" ${modVars(8)}>
  ${LAB(
    'Atelier 2 · Étape B · Analyser les cinq comptes rendus',
    ['Individuel', '25 min', 'Comptes rendus ci-dessus', 'Tableur, document ou FigJam'],
    'passer des observations aux problèmes, et choisir les trois à corriger en priorité.',
    'un tableau : observations → problème → nombre de testeurs → gravité (0 à 4) → piste, et votre top 3.',
    [
      'Lisez les cinq comptes rendus ; soulignez chaque hésitation, échec ou citation.',
      'Regroupez les observations semblables : une ligne par problème.',
      'Pour chaque problème : combien de testeurs ? Quelle gravité (0 à 4) ?',
      'Ajoutez la vérification « à froid » : quelle heuristique de Nielsen est en jeu ?',
      'Choisissez votre top 3 : grave, fréquent, et corrigeable dans votre prototype.',
    ],
    ['Observations regroupées en problèmes', 'Fréquence et gravité pour chacun', 'Un top 3 argumenté'],
    'placez vos problèmes dans la matrice impact / effort, en estimant l’effort côté code.',
  )}
  <table>
    <tr><th style="width:30%">Problème</th><th style="width:14%">Testeurs (sur 5)</th><th style="width:12%">Gravité (0–4)</th><th style="width:14%">Heuristique</th><th>Piste de correction</th></tr>
    ${blank(5, 7)}
  </table>
  <p><b>Mon top 3</b> : 1. __________________________ 2. __________________________ 3. __________________________</p>
</section>

<section class="np" ${modVars(8)}>
  ${LAB(
    'Atelier 2 · Étape C · Itérer : votre prototype v2',
    ['Individuel', '35 min', 'Figma', 'Votre tableau d’analyse'],
    'corriger vos trois problèmes prioritaires dans le prototype, et garder la trace de chaque changement.',
    'une page « Prototype v2 » jouable en ▶, et une frame « Journal des changements » : problème → modification → comment le vérifier.',
    [
      'Dupliquez « Prototype v1 » → « Prototype v2 ».',
      'Corrigez le problème 1, puis rejouez le parcours en ▶.',
      'Corrigez les problèmes 2 et 3, de la même façon.',
      'Ajoutez une frame « Journal des changements » : trois lignes, problème → modification → comment le vérifier.',
      'Rejouez tout le parcours sur téléphone si possible : aucune régression ?',
    ],
    ['Les 3 corrections sont visibles et jouables', 'Le journal des changements est rempli', 'Le parcours complet marche toujours'],
    'ajoutez l’accès à « Mes prêts » et le bouton « Prolonger » : la tâche 2 des testeurs.',
  )}
  <h3>Mon journal des changements</h3>
  <table>
    <tr><th style="width:30%">Problème</th><th>Modification</th><th style="width:30%">Comment je le vérifierai</th></tr>
    ${blank(3, 3, 'blank2')}
  </table>
  <h3>Restitution avant / après : deux ou trois volontaires</h3>
  <p>Trois minutes chacun, en partage d’écran : un problème, votre modification, comment vous la vérifieriez. Rétroaction au micro : un point fort, une piste, et une question : « Comment le testerais-tu ? »</p>
  ${RETENIR(['Un test se <b>prépare</b> : objectifs, profils, scénarios, mesures.', 'On analyse des <b>faits</b> : regrouper, compter, qualifier.', 'On corrige le <b>plus grave et le plus fréquent</b> d’abord.', 'Chaque version garde un <b>journal</b>, et se reteste.'])}
  ${POSTE('Menez votre premier vrai test : votre v2, votre plan de test, trois personnes de votre entourage, trente minutes chacune. Puis une v3.')}
</section>

<section class="np">
  <h2><span class="n">13</span>Votre plan d’action</h2>
  <p>Trois actions concrètes pour le mois qui vient. Reprenez votre carnet de bord (section 4).</p>
  <table>
    <tr><th style="width:22%">Horizon</th><th>Ce que je ferai</th><th style="width:24%">Avec qui</th></tr>
    <tr><td class="k">Dès lundi<br><span class="small muted" style="font-weight:400">une habitude</span></td><td class="blank2"></td><td class="blank2"></td></tr>
    <tr><td class="k">Ce mois-ci<br><span class="small muted" style="font-weight:400">un test</span></td><td class="blank2"></td><td class="blank2"></td></tr>
    <tr><td class="k">Avec l’équipe<br><span class="small muted" style="font-weight:400">un rituel</span></td><td class="blank2"></td><td class="blank2"></td></tr>
  </table>
  <p class="small muted">Pistes : un wireframe de dix minutes avant de coder · le contrôle du contraste · la liste des états de chaque écran · votre v2 testée avec trois personnes · une revue design + développement · la liste de passation · des tokens partagés entre Figma et le code.</p>

  <h2 style="margin-top:14pt"><span class="n">14</span>Vocabulaire et ressources</h2>
  <table class="tight">
    <tr><th style="width:24%">Terme</th><th>Définition</th></tr>
    <tr><td class="k">Wireframe</td><td>Schéma en gris de la structure d’un écran, avec de vrais libellés.</td></tr>
    <tr><td class="k">Maquette</td><td>L’apparence finale d’un écran : couleurs, typographie, images.</td></tr>
    <tr><td class="k">Prototype</td><td>Une simulation cliquable du parcours, pour tester avant de coder.</td></tr>
    <tr><td class="k">Persona</td><td>Un utilisateur type, issu d’observations réelles, qui aide à trancher.</td></tr>
    <tr><td class="k">Parcours (user flow)</td><td>L’enchaînement des étapes pour accomplir une tâche.</td></tr>
    <tr><td class="k">Auto layout</td><td>La mise en page automatique de Figma, l’équivalent de flexbox.</td></tr>
    <tr><td class="k">Composant, variante</td><td>Un élément réutilisable et ses déclinaisons (états, tailles).</td></tr>
    <tr><td class="k">Design token</td><td>Une décision de design nommée (couleur, espacement), partagée avec le code.</td></tr>
    <tr><td class="k">Design system</td><td>Les tokens, composants et règles d’usage d’un produit.</td></tr>
    <tr><td class="k">Heuristique</td><td>Un principe d’ergonomie qui sert à évaluer une interface.</td></tr>
    <tr><td class="k">Handoff</td><td>La passation de la maquette au développement.</td></tr>
    <tr><td class="k">WCAG, RGAA</td><td>Le référentiel international d’accessibilité, et sa déclinaison française.</td></tr>
  </table>
  <div class="grid3">
    <div class="card" style="--m:var(--violet)"><h4>Livres</h4><ul class="small" style="margin:0"><li>Steve Krug · <i>Don’t Make Me Think</i></li><li>Don Norman · <i>The Design of Everyday Things</i></li><li>A. Wathan et S. Schoger · <i>Refactoring UI</i></li><li>Jon Yablonski · <i>Laws of UX</i></li></ul></div>
    <div class="card" style="--m:var(--blue)"><h4>Sites de référence</h4><ul class="small" style="margin:0"><li>nngroup.com · Nielsen Norman Group</li><li>lawsofux.com · les lois de l’UX</li><li>w3.org/WAI · WCAG 2.2</li><li>accessibilite.numerique.gouv.fr · RGAA</li></ul></div>
    <div class="card" style="--m:var(--teal)"><h4>Systèmes et outils</h4><ul class="small" style="margin:0"><li>m3.material.io · Material Design 3</li><li>developer.apple.com/design · HIG</li><li>help.figma.com · aide de Figma</li><li>designtokens.org · format des tokens</li></ul></div>
  </div>
</section>

<section class="np">
  <h2>Contact et droits d’auteur</h2>
  <div class="row" style="align-items:center;gap:18pt;margin:10pt 0 16pt">
    <img src="${portrait}" alt="Houssem Eddine Lassoued" style="width:84pt;height:84pt;border-radius:999pt;object-fit:cover;object-position:50% 20%;box-shadow:0 0 0 3pt #fff,0 0 0 5.5pt var(--rasp)">
    <div>
      <div class="disp" style="font-size:22pt;font-weight:800;line-height:1.05">Houssem Eddine Lassoued</div>
      <div class="muted" style="font-size:11pt;margin-top:3pt">Auteur et formateur · Comundi</div>
    </div>
  </div>
  <div class="grid3">
    <div class="card" style="--m:var(--rasp)"><h4>Courriel du formateur</h4><a href="mailto:${EMAIL}" style="color:var(--rasp);text-decoration:none;font-weight:600;font-size:9pt">${EMAIL}</a></div>
    <div class="card" style="--m:var(--rasp)"><h4>LinkedIn</h4><a href="${LINKEDIN}" style="color:var(--rasp);text-decoration:none;font-weight:600;font-size:9pt">${LINKEDIN.replace('https://www.', '')}</a></div>
    <div class="card" style="--m:var(--blue)"><h4>Assistance Comundi</h4><span style="font-size:9pt"><b>digitalearning@comundi.fr</b><br>5 j / 7, pour le distanciel</span></div>
  </div>
  <div class="box note" style="margin-top:16pt">
    <span class="t">Droits d’auteur</span>
    <p style="margin:0 0 6pt"><b>© ${ANNEE} Houssem Eddine Lassoued. Tous droits réservés.</b></p>
    <p style="margin:0 0 6pt">L’auteur détient les droits sur le contenu de ce guide : textes, exercices, cas pratiques (Bouquin), comptes rendus de test, modèles et schémas.</p>
    <p style="margin:0">Il est destiné aux participants de la formation « UI et UX design pour les développeurs ». Toute reproduction, diffusion ou réutilisation, en tout ou en partie, est interdite sans l’autorisation écrite préalable de l’auteur.</p>
  </div>
  <p class="small muted" style="margin-top:10pt">Les marques et logos de tiers (Comundi, Figma, Sketch, Adobe, Penpot, Apple, Google) restent la propriété de leurs titulaires. Les offres et statuts des outils cités ont été vérifiés en novembre ${ANNEE} et peuvent changer. La médiathèque de Val-d’Orme, l’appli Bouquin, les personas et les testeurs sont fictifs.</p>
</section>
`;

// ─── Impression PDF (Chrome via playwright-core) ─────────────────────────────
const page = (title, b) => `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&family=Open+Sans:ital,wght@0,400;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>${CSS}</style></head><body>${b}</body></html>`;

let chromium;
for (const base of [import.meta.url, process.env.PW_BASE, 'C:/Users/ASUS/AppData/Local/Temp/ia134pw/package.json'].filter(Boolean)) {
  try {
    ({ chromium } = createRequire(base)('playwright-core'));
    break;
  } catch {}
}
if (!chromium) throw new Error('playwright-core introuvable : npm i playwright-core dans un dossier de travail, puis PW_BASE=<ce dossier>/package.json');
const br = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const pg = await br.newPage();
const f = path.join(HTML, 'guide.html');
fs.writeFileSync(f, page('Guide du participant · UI et UX design pour les développeurs', insecables(body)));
await pg.goto(`file:///${f.replace(/\\/g, '/')}`, { waitUntil: 'networkidle' });
await pg.evaluate(() => document.fonts.ready);
const pdf = await pg.pdf({
  format: 'A4',
  printBackground: true,
  displayHeaderFooter: true,
  headerTemplate: '<span></span>',
  footerTemplate: `<div style="font-family:Arial,sans-serif;font-size:7.5px;line-height:1.5;color:#7A8494;width:100%;padding:0 16mm;display:flex;justify-content:space-between;align-items:flex-end"><span><b style="color:#E50045">Comundi</b> · UI et UX design pour les développeurs · Guide du participant<br>Auteur et formateur : Houssem Eddine Lassoued · © ${ANNEE} Tous droits réservés</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
  margin: { top: '16mm', bottom: '18mm', left: '16mm', right: '16mm' },
});
await br.close();
for (const out of [path.join(SORTIE, 'UXD-Guide-participant.pdf'), path.join(DECK, 'assets', 'guide-uxd.pdf')]) {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  try {
    fs.writeFileSync(out, pdf);
    console.log('→', path.relative(RACINE, out), `(${Math.round(pdf.length / 1024)} Ko)`);
  } catch (e) {
    if (e.code !== 'EBUSY') throw e;
    console.warn('⚠ fichier ouvert dans un lecteur, NON mis à jour :', path.relative(RACINE, out));
  }
}
console.log('Bouton « Labs » du deck : relancez node .uxd-build/build.mjs');
