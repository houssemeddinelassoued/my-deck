import {
  type DesignSystem,
  type Page,
  type SlideMeta,
  type SlideTransition,
  Step,
  Steps,
  useIsActivePage,
  useSlidePageNumber,
} from '@open-slide/core';
import {
  Children,
  type CSSProperties,
  cloneElement,
  createContext,
  Fragment,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import clientLogo_docaposte from '@assets/clients/docaposte.svg';
import clientLogo_technologia from '@assets/clients/technologia.png';
import clientLogo_freelanceProvider from '@assets/clients/freelance-provider.png';
import clientLogo_atos from '@assets/clients/atos.png';
import clientLogo_sogeti from '@assets/clients/sogeti.svg';
import clientLogo_sanofi from '@assets/clients/sanofi.svg';
import clientLogo_nasa from '@assets/clients/nasa.svg';
import clientLogo_skillsoft from '@assets/clients/skillsoft.svg';
import clientLogo_globalKnowledge from '@assets/clients/global-knowledge.svg';
import clientLogo_computacenter from '@assets/clients/computacenter.png';
import clientLogo_esprit from '@assets/clients/esprit.svg';
import clientLogo_studi from '@assets/clients/studi.svg';
import clientLogo_elitek from '@assets/clients/elitek.svg';
import clientLogo_plb from '@assets/clients/plb.svg';
import clientLogo_spark from '@assets/clients/spark.svg';
import clientLogo_weeLearn from '@assets/clients/wee-learn.png';
import clientLogo_gdg from '@assets/clients/gdg.png';
import clientLogo_wecode from '@assets/clients/wecode.png';
import clientLogo_droidcon from '@assets/clients/droidcon.png';
import clientLogo_waves from '@assets/clients/waves.png';
import clientLogo_iace from '@assets/clients/iace.png';
import clientLogo_millenia from '@assets/clients/millenia.png';
import clientLogo_gark from '@assets/clients/gark.png';
import clientLogo_giz from '@assets/clients/giz.svg';
import clientLogo_fuzyo from '@assets/clients/fuzyo.svg';
import clientLogo_shoppmoney from '@assets/clients/shoppmoney.svg';
import clientLogo_tunisieTelecom from '@assets/clients/tunisie-telecom.svg';
import clientLogo_fitec from '@assets/clients/fitec.png';
import clientLogo_omicrone from '@assets/clients/omicrone.png';
import clientLogo_gfa from '@assets/clients/gfa.png';
import clientLogo_sotetel from '@assets/clients/sotetel.png';
import clientLogo_mercyCorps from '@assets/clients/mercy-corps.webp';
import formateur from '@assets/houssem-formateur.png';
import logoIb from '@assets/ib-cegos/logo-ib-cegos.png';
import logoIbBlanc from '@assets/ib-cegos/logo-ib-cegos-blanc.png';
import phReunion from '@assets/ib-cegos/photos/reunion.jpg';
import phAuditoire from '@assets/ib-cegos/photos/auditoire.jpg';
import phPoste from '@assets/ib-cegos/photos/poste-travail.jpg';
import phGroupe from '@assets/ib-cegos/photos/groupe-ecran.jpg';
import phTablette from '@assets/ib-cegos/photos/tablette.jpg';
import phAtelier from '@assets/ib-cegos/photos/atelier.jpg';
import icWebcam from '@assets/ib-cegos/icons/webcam.png';
import icMicro from '@assets/ib-cegos/icons/micro-cadenas.png';
import icTableau from '@assets/ib-cegos/icons/tableau-groupe.png';
import icBulles from '@assets/ib-cegos/icons/bulles.png';
import icSablier from '@assets/ib-cegos/icons/sablier.png';
import icCarnet from '@assets/ib-cegos/icons/carnet.png';
import icCavalier from '@assets/ib-cegos/icons/cavalier.png';
import icCible from '@assets/ib-cegos/icons/cible.png';
import icChrono from '@assets/ib-cegos/icons/chrono.png';
import icPuzzle from '@assets/ib-cegos/icons/puzzle.png';
import icDocument from '@assets/ib-cegos/icons/document.png';
import logoNationalQuantum from '@assets/national-quantum/logo-national-quantum.png';

// Theme « ib-cegos » (themes/ib-cegos.md): white ground, flat teal #009EAA blocks,
// pale-aqua ribbon swirls, Calibri (Carlito fallback), square corners, no shadows.
export const design: DesignSystem = {
  palette: {
    bg: '#FFFFFF',
    text: '#1F1F1F',
    accent: '#009EAA',
    aqua: '#A1EAE6',
    deep: '#004641',
    soft: '#3F4A4C',
    muted: '#6B7A7C',
    faint: '#A7B4B6',
    rule: '#D5E6E7',
    panel: '#E6F6F7',
    card: '#FFFFFF',
    slate: '#6B7A7C',
    blue: '#1F6FB2',
    teal: '#00808A',
    green: '#2E8B57',
    yellow: '#F2C230',
    amber: '#9A6A12',
    coral: '#C8553D',
    violet: '#004641',
    mod1: '#009EAA',
    mod2: '#00808A',
    mod3: '#009EAA',
    mod4: '#00808A',
    mod5: '#009EAA',
    mod6: '#00808A',
    mod7: '#004641',
  },
  // Footer logos (Design panel → Footer logos). `client` is added by the build
  // when slides/<id>/assets/logos/logo-client.(png|svg|jpg|webp) exists.
  logos: { provider: true, nationalQuantum: false },
  labels: {
    aqua: 'Aqua (ruban, icônes)',
    deep: 'Vert profond',
    soft: 'Texte doux',
    muted: 'Texte discret',
    faint: 'Texte estompé',
    rule: 'Filets',
    panel: 'Encarts (teinte)',
    card: 'Cartes',
    slate: 'Ardoise',
    blue: 'Bleu (démo)',
    teal: 'Sarcelle foncée',
    green: 'Vert (succès)',
    yellow: 'Jaune (atelier)',
    amber: 'Ambre (texte sur jaune)',
    coral: 'Brique (piège, alerte)',
    violet: 'Vert profond (QCM)',
    mod1: 'Module 1 · IA responsable',
    mod2: 'Module 2 · Données et architecture',
    mod3: 'Module 3 · Fonctionnalités',
    mod4: 'Module 4 · Prompts et contexte',
    mod5: 'Module 5 · Productivité, tests, sécurité',
    mod6: 'Module 6 · Confidentialité et garde-fous',
    mod7: 'Module 7 · Examen blanc',
    'logos.provider': 'ib Cegos · mon client',
    'logos.nationalQuantum': 'National Quantum',
  },
  fonts: {
    display: '"Calibri Light", Calibri, Carlito, "Segoe UI", system-ui, sans-serif',
    body: 'Calibri, Carlito, "Segoe UI", system-ui, -apple-system, sans-serif',
  },
  typeScale: { hero: 96, body: 30 },
  radius: 0,
};
const CLIENT_LOGOS: [string, string][] = [
  ['docaposte', clientLogo_docaposte],
  ['technologia', clientLogo_technologia],
  ['freelance-provider', clientLogo_freelanceProvider],
  ['atos', clientLogo_atos],
  ['sogeti', clientLogo_sogeti],
  ['sanofi', clientLogo_sanofi],
  ['nasa', clientLogo_nasa],
  ['skillsoft', clientLogo_skillsoft],
  ['global-knowledge', clientLogo_globalKnowledge],
  ['computacenter', clientLogo_computacenter],
  ['esprit', clientLogo_esprit],
  ['studi', clientLogo_studi],
  ['elitek', clientLogo_elitek],
  ['plb', clientLogo_plb],
  ['spark', clientLogo_spark],
  ['wee-learn', clientLogo_weeLearn],
  ['gdg', clientLogo_gdg],
  ['wecode', clientLogo_wecode],
  ['droidcon', clientLogo_droidcon],
  ['waves', clientLogo_waves],
  ['iace', clientLogo_iace],
  ['millenia', clientLogo_millenia],
  ['gark', clientLogo_gark],
  ['giz', clientLogo_giz],
  ['fuzyo', clientLogo_fuzyo],
  ['shoppmoney', clientLogo_shoppmoney],
  ['tunisie-telecom', clientLogo_tunisieTelecom],
  ['fitec', clientLogo_fitec],
  ['omicrone', clientLogo_omicrone],
  ['gfa', clientLogo_gfa],
  ['sotetel', clientLogo_sotetel],
  ['mercy-corps', clientLogo_mercyCorps],
];

// ─── Webfonts (module-level, slide-keyed) ───────────────────────────────────
const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Carlito:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;500;700&display=swap';
const FONT_LINK_ID = 'osd-webfont-__SLIDE_ID__';
if (typeof document !== 'undefined') {
  let link = document.getElementById(FONT_LINK_ID) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.id = FONT_LINK_ID;
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }
  if (link.href !== FONT_HREF) link.href = FONT_HREF;
}

// ─── One press = one step ───────────────────────────────────────────────────
// Holding an arrow key or a presenter-remote button makes the OS auto-repeat
// keydown (and some remotes fire a burst of presses), which the player turns
// into several reveals in a row. This capture-phase guard runs before the
// player's own listener and lets exactly one press through per hold, with a
// short cooldown. Installed once per window by whichever deck loads first —
// keep this block identical in every deck.
if (typeof window !== 'undefined') {
  const w = window as Window & { __osdOnePressGuard?: boolean };
  if (!w.__osdOnePressGuard) {
    w.__osdOnePressGuard = true;
    const NAV_KEYS = new Set(['ArrowRight', 'ArrowDown', ' ', 'PageDown', 'ArrowLeft', 'ArrowUp', 'PageUp']);
    const COOLDOWN_MS = 350;
    const held = new Set<string>();
    let last = Number.NEGATIVE_INFINITY;
    const isTyping = (t: EventTarget | null) =>
      t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    window.addEventListener(
      'keydown',
      (e) => {
        if (!NAV_KEYS.has(e.key) || isTyping(e.target)) return;
        const k = e.code || e.key;
        const now = performance.now();
        if (e.repeat || held.has(k) || now - last < COOLDOWN_MS) {
          e.preventDefault();
          e.stopImmediatePropagation();
          return;
        }
        held.add(k);
        last = now;
      },
      true,
    );
    window.addEventListener('keyup', (e) => held.delete(e.code || e.key), true);
    window.addEventListener('blur', () => held.clear());
  }
}

// ─── Deck identity ──────────────────────────────────────────────────────────
const SLIDE_ID = '__SLIDE_ID__';
const P = '__P__'; // CSS class prefix, unique per deck
const DAY: number = __DAY__;
// Version light: true while the deck page prints « Télécharger › Version light (PDF) »
// (the core patch marks its print root). Pages use it to adapt the cover tag or closing text.
const isLightExport = (): boolean =>
  typeof document !== 'undefined' && !!document.getElementById('os-print-root')?.hasAttribute('data-osd-light');
// Combined 2-day deck: pages after DAY_SPLIT belong to day 2 (0 = single-day deck).
const DAY_SPLIT: number = __DAY_SPLIT__;
const useDay = (): number => {
  const { current } = useSlidePageNumber();
  return DAY_SPLIT > 0 && current > DAY_SPLIT ? 2 : DAY;
};
const COURSE = 'GitHub Copilot · Certification GH-300';
const CODE = 'GH-300';
const AUTHOR = 'Houssem Eddine Lassoued';

const MOD_TITLES: Record<number, string> = {
  1: 'Utiliser Copilot de façon responsable',
  2: 'Données et architecture de Copilot',
  3: 'Les fonctionnalités de Copilot',
  4: 'Prompt engineering et contexte',
  5: 'Productivité, tests et sécurité',
  6: 'Confidentialité, exclusions et garde-fous',
  7: 'Examen blanc',
};
// Module 0 = ouverture, module 9 = clôture.
const LAST_MOD = 7;
const DAY_MODS: Record<number, number[]> = { 1: [1, 2, 3, 4, 5, 6, 7] };
// Official GH-300 weight of each module's domain (skills measured as of August 7, 2026).
const MOD_WEIGHT: Record<number, string> = {
  1: '15–20 %',
  2: '10–15 %',
  3: '25–30 %',
  4: '10–15 %',
  5: '10–15 %',
  6: '10–15 %',
};

// ─── Palette (ib Cegos: one teal, one aqua, square and flat) ───────────────
// @@deck-features v1 — palette driven by the design tokens (Design panel, key D).
// tv('rasp', '#E50045') → var(--osd-accent, #E50045); tints and gradients use
// color-mix, so changing one token recolours its whole family.
const tv = (key: string, fallback: string) =>
  `var(--osd-${key.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()}, ${fallback})`;
const mix = (c: string, pct: number, other = 'white') => `color-mix(in srgb, ${c} ${pct}%, ${other})`;

const C = {
  ink: tv('text', '#1F1F1F'),
  soft: tv('soft', '#3F4A4C'),
  muted: tv('muted', '#6B7A7C'),
  faint: tv('faint', '#A7B4B6'),
  rule: tv('rule', '#D5E6E7'),
  panel: tv('panel', '#E6F6F7'),
  card: tv('card', '#FFFFFF'),
  rasp: tv('accent', '#009EAA'),
  aqua: tv('aqua', '#A1EAE6'),
  deep: tv('deep', '#004641'),
  slate: tv('slate', '#6B7A7C'),
  blue: tv('blue', '#1F6FB2'),
  teal: tv('teal', '#00808A'),
  green: tv('green', '#2E8B57'),
  yellow: tv('yellow', '#F2C230'),
  amber: tv('amber', '#9A6A12'),
  coral: tv('coral', '#C8553D'),
  violet: tv('violet', '#004641'),
};

// Module colours: the template has a single brand colour, alternated teal / dark teal.
const MODC: Record<number, string> = {
  0: C.rasp,
  1: tv('mod1', '#009EAA'),
  2: tv('mod2', '#00808A'),
  3: tv('mod3', '#009EAA'),
  4: tv('mod4', '#00808A'),
  5: tv('mod5', '#009EAA'),
  6: tv('mod6', '#00808A'),
  7: tv('mod7', '#004641'),
  9: C.rasp,
};
const modC = (n: number) => MODC[n] ?? C.rasp;
// Text-safe version of a module colour (orange and cyan are too light as text).
const modFg = (n: number) => mix(modC(n), 78, 'black');

const T = {
  rasp: { bg: mix(C.rasp, 10), bd: mix(C.rasp, 42), fg: mix(C.rasp, 86, 'black') },
  blue: { bg: mix(C.blue, 10), bd: mix(C.blue, 42), fg: mix(C.blue, 92, 'black') },
  teal: { bg: mix(C.teal, 12), bd: mix(C.teal, 50), fg: mix(C.teal, 72, 'black') },
  green: { bg: mix(C.green, 13), bd: mix(C.green, 52), fg: mix(C.green, 74, 'black') },
  yellow: { bg: mix(C.yellow, 22), bd: mix(C.amber, 62), fg: mix(C.amber, 72, 'black') },
  coral: { bg: mix(C.coral, 13), bd: mix(C.coral, 52), fg: mix(C.coral, 80, 'black') },
  violet: { bg: mix(C.violet, 11), bd: mix(C.violet, 45), fg: mix(C.violet, 92, 'black') },
  grey: { bg: mix(C.slate, 13), bd: mix(C.slate, 42), fg: C.soft },
};
type Tone = keyof typeof T;

// Saturated version of each tone (bars, markers, filled buttons).
const STRONG: Record<Tone, string> = {
  rasp: C.rasp,
  blue: C.blue,
  teal: C.teal,
  green: C.green,
  yellow: C.yellow,
  coral: C.coral,
  violet: C.violet,
  grey: C.slate,
};

// No gradients in the template: flat colours.
const G = {
  rasp: C.rasp,
  blue: C.blue,
  green: C.green,
  yellow: C.yellow,
};

const display = 'var(--osd-font-display)';
const body = 'var(--osd-font-body)';
const mono = '"JetBrains Mono", ui-monospace, Consolas, monospace';

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const EASE_OUT = 'cubic-bezier(0, 0, 0.2, 1)';
const EASE_IN = 'cubic-bezier(0.4, 0, 1, 1)';
const EASE_BACK = 'cubic-bezier(0.34, 1.56, 0.64, 1)';

// No card shadows in the template: a hairline border instead.
const SHADOW = 'inset 0 0 0 1.5px var(--osd-rule, #D5E6E7)';
const SHADOW_SM = 'inset 0 0 0 1.5px var(--osd-rule, #D5E6E7)';

// ─── Small helpers ──────────────────────────────────────────────────────────
// CSS custom properties as inline style (React's CSSProperties has no index signature).
const vars = (o: Record<string, string | number>): CSSProperties => {
  const out: Record<string, string | number> = {};
  for (const k of Object.keys(o)) out[`--${k}`] = o[k];
  return out as CSSProperties;
};
// Animation delay for entrance/beat classes.
const dl = (ms: number): CSSProperties => vars({ d: `${ms}ms` });
const cx = (...xs: (string | false | null | undefined)[]) => xs.filter(Boolean).join(' ');
const pad = (n: number) => String(n).padStart(2, '0');
// French number formatting: decimal comma, non-breaking thousands.
const fr = (x: number, digits = 0) => {
  const [i, d] = Math.abs(x).toFixed(digits).split('.');
  const s = i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (d ? `,${d}` : '');
  return x < 0 ? `−${s}` : s;
};

// ─── Stylesheet (collected from every page, injected once at the bottom) ────
const CSS: string[] = [];
const k = (name: string) => `${P}-${name}`;
// Selector matching the page once its n-th click ("beat") has been revealed.
const at = (n: number) => `.${P}-page:has([data-osd-step="revealed"] > .${P}-k${n})`;

// Entrance animations — play each time the page becomes the active page.
const A = {
  in: k('in'),
  fade: k('in-fade'),
  pop: k('in-pop'),
  left: k('in-left'),
  right: k('in-right'),
  down: k('in-down'),
  grow: k('in-grow'),
  growY: k('in-growy'),
  draw: k('in-draw'),
  dot: k('in-dot'),
  // Loops (only run on the active page).
  pulse: k('pulse'),
  march: k('march'),
  float: k('float'),
  spin: k('spin'),
  spinBack: k('spin-back'),
  blink: k('blink'),
  glow: k('glow'),
};

// Beat-driven states — the element changes when the n-th → press is revealed.
const b = {
  on: (n: number) => k(`on${n}`), // rises in
  fade: (n: number) => k(`fd${n}`), // fades in
  pop: (n: number) => k(`pp${n}`), // pops in (scale)
  left: (n: number) => k(`lf${n}`), // slides in from the left
  draw: (n: number) => k(`dr${n}`), // SVG stroke draws (path needs pathLength={1})
  grow: (n: number) => k(`gr${n}`), // scaleX 0 → 1 (bars)
  growY: (n: number) => k(`gy${n}`), // scaleY 0 → 1 (columns)
  dim: (n: number) => k(`dm${n}`), // fades back to 28 %
  off: (n: number) => k(`of${n}`), // disappears
  hi: (n: number) => k(`hi${n}`), // highlight ring + lift
};

CSS.push(`
@keyframes ${P}-rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
@keyframes ${P}-fade{from{opacity:0}to{opacity:1}}
@keyframes ${P}-left{from{opacity:0;transform:translateX(-30px)}to{opacity:1;transform:none}}
@keyframes ${P}-right{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:none}}
@keyframes ${P}-down{from{opacity:0;transform:translateY(-22px)}to{opacity:1;transform:none}}
@keyframes ${P}-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes ${P}-growy{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@keyframes ${P}-draw{from{stroke-dashoffset:1.01}to{stroke-dashoffset:0}}
@keyframes ${P}-pop{0%{opacity:0;transform:scale(.6)}60%{opacity:1;transform:scale(1.05)}100%{opacity:1;transform:scale(1)}}
@keyframes ${P}-dot{0%{opacity:0;transform:scale(0)}60%{opacity:1;transform:scale(1.25)}100%{opacity:1;transform:scale(1)}}
@keyframes ${P}-pulse{0%{opacity:.7;transform:scale(1)}100%{opacity:0;transform:scale(2.4)}}
@keyframes ${P}-march{to{stroke-dashoffset:-24}}
@keyframes ${P}-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes ${P}-spin{to{transform:rotate(360deg)}}
@keyframes ${P}-spin-back{to{transform:rotate(-360deg)}}
@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.25}}
@keyframes ${P}-glow{0%,100%{box-shadow:0 0 0 0 rgba(0,158,170,0)}50%{box-shadow:0 0 0 12px rgba(0,158,170,.18)}}
@keyframes ${P}-sqa{from{opacity:0;transform:translate(-46px,-46px)}to{opacity:1;transform:none}}
@keyframes ${P}-sqb{from{opacity:0;transform:translate(46px,46px)}to{opacity:1;transform:none}}
.${P}-live .${P}-in{animation:${P}-rise 800ms ${EASE} var(--d,0ms) both}
.${P}-live .${P}-in-fade{animation:${P}-fade 900ms ${EASE} var(--d,0ms) both}
.${P}-live .${P}-in-left{animation:${P}-left 800ms ${EASE} var(--d,0ms) both}
.${P}-live .${P}-in-right{animation:${P}-right 800ms ${EASE} var(--d,0ms) both}
.${P}-live .${P}-in-down{animation:${P}-down 800ms ${EASE} var(--d,0ms) both}
.${P}-in-grow{transform-origin:left center}
.${P}-live .${P}-in-grow{animation:${P}-grow 1000ms ${EASE} var(--d,0ms) both}
.${P}-in-growy{transform-origin:center bottom;transform-box:fill-box}
.${P}-live .${P}-in-growy{animation:${P}-growy 1000ms ${EASE} var(--d,0ms) both}
.${P}-live .${P}-in-pop{animation:${P}-pop 700ms ${EASE} var(--d,0ms) both}
.${P}-in-dot{transform-box:fill-box;transform-origin:center}
.${P}-live .${P}-in-dot{animation:${P}-dot 600ms ${EASE} var(--d,0ms) both}
.${P}-in-draw{stroke-dasharray:1 2}
.${P}-live .${P}-in-draw{animation:${P}-draw 1400ms ${EASE} var(--d,0ms) both}
.${P}-pulse{transform-box:fill-box;transform-origin:center;opacity:0}
.${P}-live .${P}-pulse{animation:${P}-pulse 2s ${EASE_OUT} var(--d,0ms) infinite}
.${P}-live .${P}-march{animation:${P}-march 1.2s linear infinite}
.${P}-live .${P}-float{animation:${P}-float 4s ease-in-out var(--d,0ms) infinite}
.${P}-spin,.${P}-spin-back{transform-box:fill-box;transform-origin:center}
.${P}-live .${P}-spin{animation:${P}-spin 40s linear infinite}
.${P}-live .${P}-spin-back{animation:${P}-spin-back 40s linear infinite}
.${P}-live .${P}-blink{animation:${P}-blink 1.4s ease-in-out infinite}
.${P}-live .${P}-glow{animation:${P}-glow 2.4s ease-in-out infinite}
.${P}-live .${P}-sqa{animation:${P}-sqa 1100ms ${EASE} var(--d,0ms) both}
.${P}-live .${P}-sqb{animation:${P}-sqb 1100ms ${EASE} var(--d,0ms) both}
.${P}-live .${P}-sqc{animation:${P}-pop 800ms ${EASE} calc(var(--d,0ms) + 700ms) both}
`);

for (let n = 1; n <= 12; n++) {
  const has = at(n);
  CSS.push(`
.${P}-on${n}{opacity:0;transform:translateY(16px);transition:opacity 500ms ${EASE} var(--d,0ms),transform 700ms ${EASE} var(--d,0ms)}
${has} .${P}-on${n}{opacity:1;transform:none}
.${P}-fd${n}{opacity:0;transition:opacity 550ms ${EASE} var(--d,0ms)}
${has} .${P}-fd${n}{opacity:1}
.${P}-pp${n}{opacity:0;transform:scale(.5);transform-box:fill-box;transform-origin:var(--o,center);transition:opacity 300ms ${EASE} var(--d,0ms),transform 650ms ${EASE_BACK} var(--d,0ms)}
${has} .${P}-pp${n}{opacity:1;transform:none}
.${P}-lf${n}{opacity:0;transform:translateX(-30px);transition:opacity 500ms ${EASE} var(--d,0ms),transform 700ms ${EASE} var(--d,0ms)}
${has} .${P}-lf${n}{opacity:1;transform:none}
.${P}-dr${n}{stroke-dasharray:1 2;stroke-dashoffset:1.01;transition:stroke-dashoffset 1000ms ${EASE} var(--d,0ms)}
${has} .${P}-dr${n}{stroke-dashoffset:0}
.${P}-gr${n}{transform:scaleX(0);transform-origin:left center;transition:transform 900ms ${EASE} var(--d,0ms)}
${has} .${P}-gr${n}{transform:none}
.${P}-gy${n}{transform:scaleY(0);transform-origin:center bottom;transform-box:fill-box;transition:transform 900ms ${EASE} var(--d,0ms)}
${has} .${P}-gy${n}{transform:none}
.${P}-dm${n}{transition:opacity 500ms ${EASE},filter 500ms ${EASE}}
${has} .${P}-dm${n}{opacity:.28;filter:grayscale(.7)}
.${P}-of${n}{transition:opacity 400ms ${EASE} var(--d,0ms)}
${has} .${P}-of${n}{opacity:0}
.${P}-hi${n}{transition:box-shadow 500ms ${EASE},transform 500ms ${EASE}}
${has} .${P}-hi${n}{box-shadow:0 0 0 4px ${C.rasp} !important;transform:translateY(-4px)}
${has} .${P}-hsb${n} + .${P}-hs-tip{opacity:1;transform:none}
${has} .${P}-fl${n}:not(.${P}-unflipped) > .${P}-flip-in{transform:rotateY(180deg)}
`);
}

// ─── Icons (24 × 24, stroke-based) ──────────────────────────────────────────
const dotFill = { fill: 'currentColor', stroke: 'none' } as const;
const ICONS = {
  user: (
    <>
      <circle cx={12} cy={8} r={4} />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
    </>
  ),
  users: (
    <>
      <circle cx={9} cy={8} r={3.5} />
      <path d="M2 20c0-3.6 3-6 7-6s7 2.4 7 6" />
      <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8" />
      <path d="M18 14.2c2.4.7 4 2.6 4 5.8" />
    </>
  ),
  bot: (
    <>
      <rect x={4} y={8} width={16} height={12} rx={3} />
      <path d="M12 8V4.5" />
      <circle cx={12} cy={3.5} r={1.2} />
      <circle cx={9} cy={14} r={1.3} {...dotFill} />
      <circle cx={15} cy={14} r={1.3} {...dotFill} />
      <path d="M2 12.5v3M22 12.5v3" />
    </>
  ),
  brain: (
    <>
      <path d="M9.5 4A3 3 0 0 0 6.6 6.3 3 3 0 0 0 4.3 11a3 3 0 0 0 1.4 4.7A3 3 0 0 0 9 20a2.4 2.4 0 0 0 3-.8V5.3A2.4 2.4 0 0 0 9.5 4z" />
      <path d="M14.5 4a3 3 0 0 1 2.9 2.3 3 3 0 0 1 2.3 4.7 3 3 0 0 1-1.4 4.7A3 3 0 0 1 15 20a2.4 2.4 0 0 1-3-.8" />
    </>
  ),
  tool: (
    <path d="M14.6 6.4a4.2 4.2 0 0 0-5.3 5.3L3.5 17.5a1.8 1.8 0 0 0 2.6 2.6l5.8-5.8a4.2 4.2 0 0 0 5.3-5.3l-2.7 2.7-2.6-.6-.6-2.6z" />
  ),
  database: (
    <>
      <ellipse cx={12} cy={5} rx={8} ry={3} />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
      <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  doc: (
    <>
      <path d="M6 2.5h8l5 5V21.5H6z" />
      <path d="M14 2.5v5h5" />
      <path d="M9 13h7M9 17h7" />
    </>
  ),
  mail: (
    <>
      <rect x={3} y={5} width={18} height={14} rx={2} />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </>
  ),
  calendar: (
    <>
      <rect x={3} y={5} width={18} height={16} rx={2} />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  search: (
    <>
      <circle cx={11} cy={11} r={7} />
      <path d="M20.5 20.5l-4.5-4.5" />
    </>
  ),
  chat: <path d="M4 4.5h16v11.5H10l-6 4.5z" />,
  gear: (
    <>
      <circle cx={12} cy={12} r={3.2} />
      <circle cx={12} cy={12} r={7} />
      <path d="M12 1.5V5M12 19v3.5M1.5 12H5M19 12h3.5M4.6 4.6l2.4 2.4M17 17l2.4 2.4M4.6 19.4L7 17M17 7l2.4-2.4" />
    </>
  ),
  shield: <path d="M12 2.5l8 3v6c0 5-3.4 8.8-8 10.5-4.6-1.7-8-5.5-8-10.5v-6z" />,
  shieldCheck: (
    <>
      <path d="M12 2.5l8 3v6c0 5-3.4 8.8-8 10.5-4.6-1.7-8-5.5-8-10.5v-6z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
  lock: (
    <>
      <rect x={5} y={11} width={14} height={10} rx={2} />
      <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
    </>
  ),
  key: (
    <>
      <circle cx={8} cy={15} r={4.5} />
      <path d="M11.2 11.8L20 3M16.5 6.5l3 3M14.5 8.5l2 2" />
    </>
  ),
  cloud: <path d="M7 19h10.5a4.5 4.5 0 0 0 .6-9A6.5 6.5 0 0 0 5.6 11.6 3.8 3.8 0 0 0 7 19z" />,
  chart: (
    <>
      <path d="M4 3.5V20h16.5" />
      <path d="M8.5 16v-4M12.5 16V8M16.5 16v-6" />
    </>
  ),
  trend: (
    <>
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M15 7h6v6" />
    </>
  ),
  target: (
    <>
      <circle cx={12} cy={12} r={9} />
      <circle cx={12} cy={12} r={5} />
      <circle cx={12} cy={12} r={1.6} {...dotFill} />
    </>
  ),
  bolt: <path d="M13 2.5L4.5 14H11l-1 7.5L18.5 10H12z" />,
  clock: (
    <>
      <circle cx={12} cy={12} r={9} />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  x: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  alert: (
    <>
      <path d="M12 3.5l9.5 17h-19z" />
      <path d="M12 10v4.5" />
      <circle cx={12} cy={17.6} r={1} {...dotFill} />
    </>
  ),
  bulb: (
    <>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.8 10.6c.6.6.8 1.3.8 2.4h6c0-1.1.2-1.8.8-2.4A6 6 0 0 0 12 3z" />
    </>
  ),
  flag: <path d="M5.5 21V4M5.5 4.5h11l-2.2 4 2.2 4h-11" />,
  layers: (
    <>
      <path d="M12 3l9 5-9 5-9-5z" />
      <path d="M3 13l9 5 9-5" />
    </>
  ),
  link: (
    <>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
    </>
  ),
  plug: (
    <>
      <path d="M9 2.5V7M15 2.5V7" />
      <path d="M6 7h12v4a6 6 0 0 1-12 0z" />
      <path d="M12 17v4.5" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7S2 12 2 12z" />
      <circle cx={12} cy={12} r={3} />
    </>
  ),
  loop: (
    <>
      <path d="M20 11a8 8 0 0 0-14.3-4.9L3.5 8.5" />
      <path d="M3.5 3.5v5h5" />
      <path d="M4 13a8 8 0 0 0 14.3 4.9l2.2-2.4" />
      <path d="M20.5 20.5v-5h-5" />
    </>
  ),
  rocket: (
    <>
      <path d="M9.5 14.5l-2-2C8.7 7.6 12.4 3.7 20.5 3.5c-.2 8.1-4.1 11.8-9 13z" />
      <path d="M7.5 12.5l-3.5.5 2.5-4h4M11.5 16.5l-.5 3.5 4-2.5v-4" />
      <path d="M6 18l-2.5 2.5" />
      <circle cx={15} cy={9} r={1.6} />
    </>
  ),
  money: (
    <>
      <circle cx={12} cy={12} r={9} />
      <path d="M15 9.2c-.5-1-1.6-1.6-3-1.6-1.7 0-3 .9-3 2.2 0 3 6 1.6 6 4.6 0 1.3-1.3 2.2-3 2.2-1.4 0-2.5-.6-3-1.6M12 6v1.6M12 16.4V18" />
    </>
  ),
  ticket: (
    <>
      <path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z" />
      <path d="M14.5 7.5v1.5M14.5 11.25v1.5M14.5 15v1.5" />
    </>
  ),
  book: (
    <>
      <path d="M2.5 5h6a3.5 3.5 0 0 1 3.5 3.5V20a2.5 2.5 0 0 0-2.5-2.5h-7z" />
      <path d="M21.5 5h-6A3.5 3.5 0 0 0 12 8.5V20a2.5 2.5 0 0 1 2.5-2.5h7z" />
    </>
  ),
  server: (
    <>
      <rect x={3} y={3.5} width={18} height={7} rx={1.6} />
      <rect x={3} y={13.5} width={18} height={7} rx={1.6} />
      <circle cx={7} cy={7} r={1.1} {...dotFill} />
      <circle cx={7} cy={17} r={1.1} {...dotFill} />
    </>
  ),
  cpu: (
    <>
      <rect x={5} y={5} width={14} height={14} rx={2} />
      <rect x={9} y={9} width={6} height={6} rx={1} />
      <path d="M9 1.5V5M15 1.5V5M9 19v3.5M15 19v3.5M1.5 9H5M1.5 15H5M19 9h3.5M19 15h3.5" />
    </>
  ),
  humanCheck: (
    <>
      <circle cx={10} cy={8} r={4} />
      <path d="M3 21c0-4 3-6.6 7-6.6 1.3 0 2.5.3 3.5.8" />
      <path d="M15 18.5l2 2 4.5-4.5" />
    </>
  ),
  route: (
    <>
      <circle cx={6} cy={19} r={2.5} />
      <circle cx={18} cy={5} r={2.5} />
      <path d="M8.5 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5" />
    </>
  ),
  sparkles: (
    <>
      <path d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
    </>
  ),
  map: (
    <>
      <path d="M3 6.5l6-3 6 3 6-3v14l-6 3-6-3-6 3z" />
      <path d="M9 3.5v14M15 6.5v14" />
    </>
  ),
  globe: (
    <>
      <circle cx={12} cy={12} r={9} />
      <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
    </>
  ),
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  archive: (
    <>
      <rect x={3} y={4} width={18} height={5} rx={1} />
      <path d="M5 9v10.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4" />
    </>
  ),
  smile: (
    <>
      <circle cx={12} cy={12} r={9} />
      <path d="M8 14c1 1.5 2.3 2.2 4 2.2s3-.7 4-2.2" />
      <circle cx={9} cy={9.5} r={1.1} {...dotFill} />
      <circle cx={15} cy={9.5} r={1.1} {...dotFill} />
    </>
  ),
  gauge: (
    <>
      <path d="M3.5 18a8.5 8.5 0 1 1 17 0" />
      <path d="M12 18l4.5-6" />
      <circle cx={12} cy={18} r={1.4} {...dotFill} />
    </>
  ),
  org: (
    <>
      <rect x={9} y={2.5} width={6} height={5} rx={1} />
      <rect x={2.5} y={16.5} width={6} height={5} rx={1} />
      <rect x={15.5} y={16.5} width={6} height={5} rx={1} />
      <path d="M12 7.5v4.5M5.5 16.5V12h13v4.5" />
    </>
  ),
  play: <path d="M7 4.5l12.5 7.5L7 19.5z" />,
  pause: <path d="M8.5 5v14M15.5 5v14" />,
  reset: (
    <>
      <path d="M3.5 12a8.5 8.5 0 1 0 2.8-6.3L3.5 8.5" />
      <path d="M3.5 3.5v5h5" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  arrow: <path d="M4.5 12h15M13.5 6l6 6-6 6" />,
  scale: (
    <>
      <path d="M12 3.5v17M6 20.5h12M4 7h16" />
      <path d="M7 7l-3 7a3 3 0 0 0 6 0zM17 7l-3 7a3 3 0 0 0 6 0z" />
    </>
  ),
  truck: (
    <>
      <path d="M2 6h12v10H2zM14 9h4l3 3.5V16h-7" />
      <circle cx={6} cy={17.5} r={2} />
      <circle cx={17} cy={17.5} r={2} />
    </>
  ),
  hand: (
    <path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4a1.5 1.5 0 0 1 3 0v6M14 10V5.5a1.5 1.5 0 0 1 3 0V13c0 4.4-2.6 8-7 8-3 0-4.3-1.4-5.8-3.8L2.8 15a1.6 1.6 0 0 1 2.6-1.8L8 15.5" />
  ),
  pointer: <path d="M5 3.5l13 6.5-5.5 1.8 3.8 6.3-2.6 1.5-3.8-6.3L6 17.5z" />,
  star: <path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" />,
  filter: <path d="M3.5 4.5h17l-6.5 8v6l-4 2v-8z" />,
  inbox: (
    <>
      <path d="M3 13.5l2.5-8.5h13l2.5 8.5V19H3z" />
      <path d="M3 13.5h5l1.5 2.5h5l1.5-2.5h5" />
    </>
  ),
  send: <path d="M21 3L10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z" />,
  note: (
    <>
      <path d="M4 4h16v11l-5 5H4z" />
      <path d="M15 20v-5h5M8 9h8M8 13h4" />
    </>
  ),
  puzzle: (
    <path d="M9 3.5h3.5a2 2 0 1 1 4 0H20v4.5a2 2 0 1 0 0 4V16.5h-3.5a2 2 0 1 0-4 0H9V13a2 2 0 1 1 0-4z" />
  ),
  mic: (
    <>
      <rect x={9} y={2.5} width={6} height={12} rx={3} />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3.5M8.5 21.5h7" />
    </>
  ),
  bell: (
    <>
      <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z" />
      <path d="M10 21a2.2 2.2 0 0 0 4 0" />
    </>
  ),
  kanban: (
    <>
      <rect x={3} y={3.5} width={18} height={17} rx={2} />
      <path d="M9 3.5v17M15 3.5v17" />
      <path d="M5 7h2M11 7h2M17 7h2M5 10.5h2M11 10.5h2M5 14h2" />
    </>
  ),
  gantt: (
    <>
      <path d="M3.5 3.5V20.5h17" />
      <path d="M7 7h6M10 11h7M8 15h5" strokeWidth={3} />
    </>
  ),
  megaphone: (
    <>
      <path d="M3.5 10v4h3l8 5V5l-8 5z" />
      <path d="M6.5 14l1.5 5.5h3L9.8 15.6M18 9a4 4 0 0 1 0 6" />
    </>
  ),
  bike: (
    <>
      <circle cx={5.5} cy={16} r={3.8} />
      <circle cx={18.5} cy={16} r={3.8} />
      <path d="M5.5 16l4-7h6.5l2.5 7M9.5 9L12 16h3.5M8 6h3M14.5 5.5h2.5l-1 3.5" />
    </>
  ),
  arm: (
    <>
      <path d="M4 20.5h9" />
      <path d="M8.5 20.5V16l-2-6 7-4 3.5 3.5" />
      <circle cx={6.5} cy={10} r={1.6} />
      <circle cx={13.5} cy={6} r={1.6} />
      <path d="M17 9.5l3 1-1 3M17 9.5l1 3.2" />
    </>
  ),
  list: <path d="M9 6h11.5M9 12h11.5M9 18h11.5M4 6h.5M4 12h.5M4 18h.5" strokeWidth={2.4} />,
  wand: (
    <>
      <path d="M4 20L15 9M13 7l4 4" />
      <path d="M18 2.5v3M16.5 4h3M20.5 8v2.5M19.2 9.2h2.6M9 3v2.5M7.8 4.2h2.4" />
    </>
  ),
  heart: <path d="M12 20s-7.5-4.6-9-9.5C2 6.9 4.3 4 7.3 4c2 0 3.6 1.2 4.7 2.8C13.1 5.2 14.7 4 16.7 4c3 0 5.3 2.9 4.3 6.5-1.5 4.9-9 9.5-9 9.5z" />,
  video: (
    <>
      <rect x={2.5} y={6} width={13} height={12} rx={2} />
      <path d="M15.5 10.5l6-3.5v10l-6-3.5" />
    </>
  ),
  store: (
    <>
      <path d="M3.5 9.5l1.5-5h14l1.5 5" />
      <path d="M3.5 9.5a2.8 2.8 0 0 0 5.6 0 2.8 2.8 0 0 0 5.8 0 2.8 2.8 0 0 0 5.6 0" />
      <path d="M5 12.5v8h14v-8M10 20.5v-5h4v5" />
    </>
  ),
  leaf: (
    <>
      <path d="M12 21v-6" />
      <path d="M12 15l-6.5-2 1.6-2.2L3.5 8l3.6-.6L6 3.8l3.6 1.6L12 2.5l2.4 2.9L18 3.8l-1.1 3.6 3.6.6-3.6 2.8 1.6 2.2z" />
    </>
  ),
  image: (
    <>
      <rect x={3} y={4} width={18} height={16} rx={2} />
      <circle cx={8.5} cy={9.5} r={1.8} />
      <path d="M21 16l-5-5-9 9" />
    </>
  ),
  scan: (
    <>
      <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" />
      <path d="M4 12h16" />
    </>
  ),
  split: (
    <>
      <path d="M12 21v-7" />
      <path d="M12 14L6 8M12 14l6-6" />
      <path d="M4 11V6h5M20 11V6h-5" />
    </>
  ),
  checkCircle: (
    <>
      <circle cx={12} cy={12} r={9} />
      <path d="M8 12.5l2.8 2.8L16.5 9.5" />
    </>
  ),
  table: (
    <>
      <rect x={3} y={4} width={18} height={16} rx={2} />
      <path d="M3 9.5h18M3 15h18M9 9.5V20" />
    </>
  ),
  folder: <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z" />,
  download: <path d="M12 3.5v12M7 10.5l5 5 5-5M4 20.5h16" />,
  copy: (
    <>
      <rect x={8} y={8} width={12.5} height={12.5} rx={2} />
      <path d="M16 8V5a1.5 1.5 0 0 0-1.5-1.5h-9A1.5 1.5 0 0 0 4 5v9a1.5 1.5 0 0 0 1.5 1.5H8" />
    </>
  ),
  keyboard: (
    <>
      <rect x={2.5} y={6} width={19} height={12} rx={2} />
      <path d="M6 10h.5M9.5 10h.5M13 10h.5M16.5 10h1M6 14h12" strokeWidth={2.4} />
    </>
  ),
  hourglass: <path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9" />,
  git: (
    <>
      <circle cx={6} cy={6} r={2.4} />
      <circle cx={6} cy={18} r={2.4} />
      <circle cx={18} cy={9} r={2.4} />
      <path d="M6 8.4v7.2M18 11.4c0 3.5-3.5 4.6-9.6 4.6" />
    </>
  ),
  terminal: (
    <>
      <rect x={2.5} y={4} width={19} height={16} rx={1} />
      <path d="M6.5 9l3.5 3-3.5 3M12.5 15.5h5" />
    </>
  ),
  stethoscope: (
    <>
      <path d="M6 3v6a4 4 0 0 0 8 0V3" />
      <path d="M10 13v2a5 5 0 0 0 10 0v-2" />
      <circle cx={20} cy={11} r={2} />
    </>
  ),
  phone: (
    <>
      <rect x={6} y={2} width={12} height={20} rx={2.5} />
      <path d="M11 18h2" />
    </>
  ),
  monitor: (
    <>
      <rect x={3} y={4} width={18} height={12} rx={2} />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
  layout: (
    <>
      <rect x={3} y={3} width={18} height={18} rx={2} />
      <path d="M3 9h18M9 9v12" />
    </>
  ),
  type: <path d="M4 7V5h16v2M9 19h6M12 5v14" />,
  palette: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8z" />
      <circle cx={7.5} cy={10.5} r={1.2} {...dotFill} />
      <circle cx={11} cy={7} r={1.2} {...dotFill} />
      <circle cx={15.5} cy={8.5} r={1.2} {...dotFill} />
    </>
  ),
  grid: (
    <>
      <rect x={3} y={3} width={7} height={7} rx={1} />
      <rect x={14} y={3} width={7} height={7} rx={1} />
      <rect x={3} y={14} width={7} height={7} rx={1} />
      <rect x={14} y={14} width={7} height={7} rx={1} />
    </>
  ),
  component: <path d="M12 2.5l3 3-3 3-3-3zM18.5 9l3 3-3 3-3-3zM5.5 9l3 3-3 3-3-3zM12 15.5l3 3-3 3-3-3z" />,
  frame: <path d="M7 3v18M17 3v18M3 7h18M3 17h18" />,
  pen: (
    <>
      <path d="M12 19l7-7 3 3-7 7-3-3z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      <path d="M2 2l7.6 7.6" />
      <circle cx={11} cy={11} r={2} />
    </>
  ),
  ruler: (
    <>
      <path d="M3 17L17 3l4 4L7 21z" />
      <path d="M7 13l2 2M10 10l2 2M13 7l2 2" />
    </>
  ),
  access: (
    <>
      <circle cx={12} cy={4.5} r={1.6} />
      <path d="M5 8l7 1.5L19 8M12 9.5V14l-3 7M12 14l3 7" />
    </>
  ),
  contrast: (
    <>
      <circle cx={12} cy={12} r={9} />
      <path d="M12 3a9 9 0 0 1 0 18z" {...dotFill} />
    </>
  ),
  cursor: <path d="M5 3l14 7-6 2-2 6z" />,
  thumbUp: <path d="M7 11v9H4v-9zM7 11l4-8a2 2 0 0 1 2.5 2.2L13 9h5.5a2 2 0 0 1 2 2.4l-1.4 7A2 2 0 0 1 17.2 20H7" />,
};
type IconName = keyof typeof ICONS;

const Icon = ({
  name,
  size = 32,
  color = 'currentColor',
  sw = 2,
  style,
  cls,
}: {
  name: IconName;
  size?: number;
  color?: string;
  sw?: number;
  style?: CSSProperties;
  cls?: string;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={sw}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cls}
    style={{ color, flex: 'none', display: 'block', ...style }}
    aria-hidden
  >
    {ICONS[name]}
  </svg>
);

// Icon on a tinted square tile (brand squares).
const IconTile = ({
  name,
  tone = 'blue',
  size = 64,
  solid = false,
  cls,
  style,
}: {
  name: IconName;
  tone?: Tone;
  size?: number;
  solid?: boolean;
  cls?: string;
  style?: CSSProperties;
}) => (
  <div
    className={cls}
    style={{
      flex: 'none',
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.2),
      background: solid ? STRONG[tone] : T[tone].bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...style,
    }}
  >
    <Icon name={name} size={Math.round(size * 0.56)} color={solid ? (tone === 'yellow' ? C.ink : '#fff') : T[tone].fg} />
  </div>
);

// ─── Brand: ib Cegos ribbons, logo, line icons, photos ──────────────────────
// The four ribbon shapes of the template (themes/ib-cegos.md). preserveAspectRatio
// none + non-scaling-stroke: stretch to any box, constant stroke width.
const RIBBONS = {
  loop: { vb: '0 0 207.96 308.12', d: 'M200.26 284.12C154.55 204.31 11.31 246.07 36.33 288.58 58.16 325.66 150.48 259.36 128.31 193.72 116.25 158.02 50.11 142.71 28.36 119.75 7.97 98.23 8.74 83.42 8.92 0.02' },
  wave: { vb: '0 0 288.41 237.61', d: 'M4.43 209.55C117.17 274.65 152.7 157.28 97.24 106.78 55.18 68.48 107.53-6.47 177.77 57.9 215.63 92.05 281.64 75.17 279.49 0.26' },
  arc: { vb: '0 0 464.32 393.12', d: 'M8.82 0.96C29.42 190.15 199.86 307.4 317.74 307.4 435.62 307.4 477.77 226.59 444.39 219.75 416.03 213.94 406.86 250.68 406.86 393.11' },
  curl: { vb: '0 0 244.77 354.06', d: 'M18.59 349.65C-10.94 298.1 29.41 217.43 104.33 162.66 125.77 146.98 150.8 132.67 175.39 125.08 207.82 115.07 223.55 128.49 223.55 128.49 242.42 139.29 239.31 168.27 216.73 175.08 191.08 182.81 127.2 160.05 139.58 114.48 153.39 67.96 190.13 44.88 233.21 6.64' },
} as const;

const Ribbon = ({
  kind,
  left,
  top,
  width,
  height,
  stroke = 26,
  color = C.aqua,
  anim = true,
  d = 0,
}: {
  kind: keyof typeof RIBBONS;
  left: number;
  top: number;
  width: number;
  height: number;
  stroke?: number;
  color?: string;
  anim?: boolean;
  d?: number;
}) => (
  <svg
    viewBox={RIBBONS[kind].vb}
    preserveAspectRatio="none"
    className={anim ? k('ribbon') : undefined}
    style={{ position: 'absolute', left, top, width, height, overflow: 'visible', pointerEvents: 'none', ...dl(d) }}
    aria-hidden
  >
    <path d={RIBBONS[kind].d} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="butt" vectorEffect="non-scaling-stroke" />
  </svg>
);
CSS.push(`
@keyframes ${P}-ribbon{from{opacity:0;transform:translateY(-14px)}to{opacity:1;transform:none}}
.${P}-live .${P}-ribbon{animation:${P}-ribbon 1100ms ${EASE} var(--d,0ms) both}
`);

// Stacked « ib / cegos » logo — never redrawn. Width ≈ 233 (cover), 261 (split), 253 (teal).
const Logo = ({ width = 233, white = false, style }: { width?: number; white?: boolean; style?: CSSProperties }) => (
  <img src={white ? logoIbBlanc : logoIb} alt="ib Cegos" style={{ width, height: 'auto', display: 'block', ...style }} />
);

// Template line icons (transparent PNG), coloured with a CSS mask.
const IB_ICONS = {
  webcam: icWebcam,
  micro: icMicro,
  tableau: icTableau,
  bulles: icBulles,
  sablier: icSablier,
  carnet: icCarnet,
  cavalier: icCavalier,
  cible: icCible,
  chrono: icChrono,
  puzzle: icPuzzle,
  document: icDocument,
};
type IbIcon = keyof typeof IB_ICONS;
const LineIcon = ({ name, size = 92, color = C.aqua }: { name: IbIcon; size?: number; color?: string }) => (
  <span
    aria-hidden
    style={{
      width: size,
      height: size,
      flex: 'none',
      display: 'block',
      background: color,
      WebkitMaskImage: `url(${IB_ICONS[name]})`,
      maskImage: `url(${IB_ICONS[name]})`,
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center',
      maskPosition: 'center',
    }}
  />
);

// Template photos (hard-edged, object-fit cover).
const PHOTOS = {
  reunion: phReunion,
  auditoire: phAuditoire,
  poste: phPoste,
  groupe: phGroupe,
  tablette: phTablette,
  atelier: phAtelier,
};
type PhotoId = keyof typeof PHOTOS;
const Photo = ({
  id,
  x,
  y,
  w,
  h,
  pos = '50% 50%',
  dark = 0,
  shadow = false,
  cls,
  style,
}: {
  id: PhotoId;
  x: number;
  y: number;
  w: number;
  h: number;
  pos?: string;
  dark?: number;
  shadow?: boolean;
  cls?: string;
  style?: CSSProperties;
}) => (
  <div className={cls} style={{ position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', boxShadow: shadow ? '0 6px 18px rgba(0,0,0,.35)' : undefined, ...style }}>
    <img src={PHOTOS[id]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, display: 'block' }} />
    {dark ? <div style={{ position: 'absolute', inset: 0, background: `rgba(0,0,0,${dark})` }} /> : null}
  </div>
);

// Small square brand marker (headers, bullets).
const Mark = ({ size = 16, color = C.rasp }: { size?: number; color?: string }) => (
  <span style={{ flex: 'none', display: 'inline-block', width: size, height: size, background: color }} />
);
const RingDot = ({ size = 22, color = C.rasp }: { size?: number; color?: string }) => <Mark size={Math.round(size * 0.7)} color={color} />;

// ─── Frame: header (module + day progress), footer (logo + page), beats ─────
// Invisible click markers: each beat is a <Step> whose reveal state drives the
// page's CSS (via :has), so one → press can animate SVG, cards, colours…
const Beats = ({ count }: { count: number }) => (
  <div aria-hidden style={{ position: 'absolute', left: 0, top: 0, width: 0, height: 0 }}>
    <Steps>
      {Array.from({ length: count }, (_, i) => (
        <Step key={i} duration={0}>
          <i className={k(`k${i + 1}`)} />
        </Step>
      ))}
    </Steps>
  </div>
);

// Number of beats revealed on the enclosing page (for React-driven visuals).
// Attach `ref` to any element inside the page. Thumbnails report every beat.
const useBeats = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(99);
  useEffect(() => {
    const page = ref.current?.closest(`.${P}-page`);
    if (!page) return;
    const read = () => {
      const marks = page.querySelectorAll(`[data-osd-step] > i[class^="${P}-k"]`);
      if (!marks.length) return setCount(99);
      setCount(page.querySelectorAll(`[data-osd-step="revealed"] > i[class^="${P}-k"]`).length);
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(page, { attributes: true, subtree: true, attributeFilter: ['data-osd-step'] });
    return () => mo.disconnect();
  }, []);
  return [ref, count] as const;
};

const KINDS = {
  qcm: { label: 'QCM', tone: 'violet' as Tone, icon: 'check' as IconName },
  exercice: { label: 'Exercice', tone: 'green' as Tone, icon: 'pointer' as IconName },
  atelier: { label: 'Atelier', tone: 'yellow' as Tone, icon: 'pen' as IconName },
  cas: { label: 'Fil rouge', tone: 'teal' as Tone, icon: 'book' as IconName },
  demo: { label: 'Démo', tone: 'blue' as Tone, icon: 'play' as IconName },
  synthese: { label: 'Synthèse', tone: 'grey' as Tone, icon: 'star' as IconName },
};
type Kind = keyof typeof KINDS;

const KindBadge = ({ kind }: { kind: Kind }) => {
  const kd = KINDS[kind];
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '5px 16px 5px 12px',
        borderRadius: 0,
        background: STRONG[kd.tone],
        color: kd.tone === 'yellow' ? C.ink : '#fff',
        fontFamily: display,
        fontWeight: 700,
        fontSize: 17,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
      }}
    >
      <Icon name={kd.icon} size={19} sw={2.5} />
      {kd.label}
    </span>
  );
};

const ProgSq = ({ n, mod }: { n: number; mod: number }) => {
  const now = n === mod;
  const past = mod > n;
  // Click = jump to the module's opening page (MOD_START, appended by the build);
  // only the live page reacts. data-inspector-ui: the editor inspector lets the click through.
  const live = useIsActivePage();
  const target = MOD_START[n];
  const tip = `Module ${n} · ${MOD_TITLES[n] ?? ''}`;
  const go = (e: { stopPropagation: () => void; preventDefault: () => void }) => {
    e.stopPropagation();
    e.preventDefault();
    if (!live || target === undefined || typeof window === 'undefined') return;
    window.dispatchEvent(new CustomEvent('open-slide:goto', { detail: { index: target } }));
  };
  return (
    <span
      role="button"
      tabIndex={-1}
      className={k('chip')}
      data-inspector-ui=""
      data-tip={tip}
      aria-label={tip}
      onClick={go}
      onPointerDown={(e) => e.stopPropagation()}
      style={{
        position: 'relative',
        cursor: live && target !== undefined ? 'pointer' : 'default',
        width: 36,
        height: 36,
        borderRadius: 0,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: display,
        fontWeight: 700,
        fontSize: 17,
        background: now ? modC(n) : past ? mix(modC(n), 16) : 'transparent',
        color: now ? '#fff' : past ? modFg(n) : C.faint,
        boxShadow: now || past ? 'none' : `inset 0 0 0 2px ${mix(modC(n), 35)}`,
      }}
    >
      {n}
    </span>
  );
};

CSS.push(`
.${P}-chip{transition:transform .15s ease, filter .15s ease}
.${P}-live .${P}-chip:hover{transform:translateY(-2px);filter:brightness(1.06)}
.${P}-chip::after{content:attr(data-tip);position:absolute;top:calc(100% + 12px);right:0;z-index:50;
  padding:10px 16px;border-radius:0;background:${C.ink};color:#fff;white-space:nowrap;
  font:600 19px/1.2 var(--osd-font-body);letter-spacing:0;text-transform:none;box-shadow:0 14px 30px -12px rgba(0,0,0,.45);
  opacity:0;transform:translateY(-4px);pointer-events:none;transition:opacity .15s ease, transform .15s ease}
.${P}-chip::before{content:'';position:absolute;top:calc(100% + 4px);right:12px;z-index:50;
  border:8px solid transparent;border-bottom-color:${C.ink};border-top:0;
  opacity:0;pointer-events:none;transition:opacity .15s ease}
.${P}-live .${P}-chip:hover::after{opacity:1;transform:none}
.${P}-live .${P}-chip:hover::before{opacity:1}
`);

// Two-day deck: the day's module chips, clickable, each in its module colour.
const Progress = ({ mod }: { mod: number }) => {
  const day = useDay();
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ fontFamily: body, fontWeight: 700, fontSize: 17, letterSpacing: '0.12em', color: C.muted, marginRight: 10 }}>
        {CODE}
      </span>
      {DAY_MODS[day].map((n) => (
        <ProgSq key={n} n={n} mod={mod} />
      ))}
    </div>
  );
};

const Header = ({ mod, label, kind }: { mod: number; label?: string; kind?: Kind }) => (
  <div
    style={{
      position: 'absolute',
      left: 120,
      right: 120,
      top: 42,
      height: 40,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, minWidth: 0 }}>
      <Mark size={16} color={modC(mod)} />
      <span
        style={{
          fontFamily: display,
          fontWeight: 700,
          fontSize: 19,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: modFg(mod),
          whiteSpace: 'nowrap',
        }}
      >
        {label ?? (mod >= 1 && mod <= LAST_MOD ? `Module ${mod} · ${MOD_TITLES[mod]}` : mod === 0 ? 'Ouverture' : 'Clôture')}
      </span>
      {kind ? <KindBadge kind={kind} /> : null}
    </div>
    <Progress mod={mod} />
  </div>
);

// Footer logos — each toggled in the Design panel (design.logos), live via
// --osd-logo-<key>: flex | none. All off → the strip and its rules disappear.
// @@client-logo: the build swaps the next line for an import when
// slides/<id>/assets/logos/logo-client.(png|svg|jpg|webp) exists.
const CLIENT_LOGO: string | null = null;
const FOOTER_LOGOS: { key: string; node: ReactNode }[] = [
  ...(CLIENT_LOGO
    ? [{ key: 'client', node: <img src={CLIENT_LOGO} alt="Client" style={{ height: 36, width: 'auto', display: 'block' }} /> }]
    : []),
  { key: 'provider', node: <img src={logoIb} alt="ib Cegos" style={{ height: 44, width: 'auto', display: 'block' }} /> },
  {
    key: 'national-quantum',
    node: <img src={logoNationalQuantum} alt="National Quantum" style={{ height: 34, width: 'auto', display: 'block' }} />,
  },
];
const FooterLogos = () => (
  <>
    {FOOTER_LOGOS.map((l) => (
      <span key={l.key} style={{ display: `var(--osd-logo-${l.key}, flex)`, alignItems: 'center', gap: 20 }}>
        {l.node}
        <span style={{ width: 1.5, height: 26, background: C.rule }} />
      </span>
    ))}
  </>
);

const Footer = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        left: 120,
        right: 120,
        bottom: 26,
        height: 46,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <FooterLogos />
        <span style={{ fontSize: 19, fontWeight: 600, color: C.soft }}>{AUTHOR}</span>
        <span style={{ width: 1.5, height: 26, background: C.rule }} />
        <span style={{ fontSize: 19, color: C.muted }}>{COURSE}</span>
      </div>
      <span style={{ fontFamily: mono, fontSize: 19, color: C.muted, letterSpacing: '0.04em' }}>
        {pad(current)} / {pad(total)}
      </span>
    </div>
  );
};

const Frame = ({
  mod,
  label,
  kind,
  beats = 0,
  chrome = true,
  bg,
  children,
}: {
  mod: number;
  label?: string;
  kind?: Kind;
  beats?: number;
  chrome?: boolean;
  bg?: string;
  children: ReactNode;
}) => {
  const live = useIsActivePage();
  return (
    <div
      className={cx(k('page'), live && k('live'))}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: bg ?? 'var(--osd-bg)',
        color: 'var(--osd-text)',
        fontFamily: body,
        fontSize: 'var(--osd-size-body)',
      }}
    >
      {chrome ? (
        <>
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 16, background: modC(mod) }} />
          <Ribbon kind="curl" left={1812} top={-70} width={92} height={150} stroke={16} color={mix(C.aqua, 60)} />
        </>
      ) : null}
      {chrome ? <Header mod={mod} label={label} kind={kind} /> : null}
      {children}
      {chrome ? <Footer /> : null}
      {beats > 0 ? <Beats count={beats} /> : null}
    </div>
  );
};

// ─── Typography ─────────────────────────────────────────────────────────────
const Title = ({
  children,
  top = 104,
  size = 56,
  w = 1640,
  cls,
}: {
  children: ReactNode;
  top?: number;
  size?: number;
  w?: number;
  cls?: string;
}) => (
  <h2
    className={cls}
    style={{
      position: 'absolute',
      left: 120,
      top,
      margin: 0,
      maxWidth: w,
      fontFamily: display,
      fontWeight: 400,
      fontSize: size,
      lineHeight: 1.1,
      letterSpacing: 0,
      color: C.ink,
    }}
  >
    {children}
  </h2>
);

const Lede = ({ children, top = 192, w = 1520, cls }: { children: ReactNode; top?: number; w?: number; cls?: string }) => (
  <p
    className={cls}
    style={{
      position: 'absolute',
      left: 120,
      top,
      margin: 0,
      maxWidth: w,
      fontSize: 30,
      lineHeight: 1.45,
      color: C.soft,
    }}
  >
    {children}
  </p>
);

// Absolutely positioned container.
const Box = ({
  x,
  y,
  w,
  h,
  cls,
  style,
  children,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  cls?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) => (
  <div className={cls} style={{ position: 'absolute', left: x, top: y, width: w, height: h, ...style }}>
    {children}
  </div>
);

// Yellow marker highlight (brand yellow).
const Hl = ({ children, c = 'rgba(161, 234, 230, 0.95)' }: { children: ReactNode; c?: string }) => (
  <mark style={{ background: `linear-gradient(transparent 58%, ${c} 58%)`, color: 'inherit', padding: '0 3px' }}>
    {children}
  </mark>
);

const Strong = ({ children, c = C.rasp }: { children: ReactNode; c?: string }) => (
  <strong style={{ fontWeight: 600, color: c }}>{children}</strong>
);

// Uppercase condensed label.
const Eyebrow = ({ children, c = C.rasp, size = 20, cls, style }: { children: ReactNode; c?: string; size?: number; cls?: string; style?: CSSProperties }) => (
  <div
    className={cls}
    style={{
      fontFamily: display,
      fontWeight: 700,
      fontSize: size,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: c,
      ...style,
    }}
  >
    {children}
  </div>
);

// Square-marker bullet.
const Bullet = ({
  children,
  tone = 'rasp',
  size = 30,
  cls,
  style,
}: {
  children: ReactNode;
  tone?: Tone;
  size?: number;
  cls?: string;
  style?: CSSProperties;
}) => (
  <div className={cls} style={{ display: 'flex', gap: 20, alignItems: 'flex-start', fontSize: size, lineHeight: 1.4, ...style }}>
    <span
      style={{
        flex: 'none',
        width: Math.round(size * 0.42),
        height: Math.round(size * 0.42),
        marginTop: Math.round((size * 1.4 - size * 0.42) / 2),
        borderRadius: 0,
        background: STRONG[tone],
      }}
    />
    <span>{children}</span>
  </div>
);

// Numbered square badge.
const Num = ({ n, tone = 'rasp', size = 48, cls, style }: { n: number | string; tone?: Tone; size?: number; cls?: string; style?: CSSProperties }) => (
  <span
    className={cls}
    style={{
      flex: 'none',
      width: size,
      height: size,
      borderRadius: 999,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: STRONG[tone],
      color: tone === 'yellow' ? C.ink : '#fff',
      fontFamily: display,
      fontWeight: 700,
      fontSize: Math.round(size * 0.58),
      lineHeight: 1,
      ...style,
    }}
  >
    {n}
  </span>
);

// Small tag / pill.
const Tag = ({ children, tone = 'rasp', size = 22, cls, style }: { children: ReactNode; tone?: Tone; size?: number; cls?: string; style?: CSSProperties }) => (
  <span
    className={cls}
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: `${Math.round(size * 0.25)}px ${Math.round(size * 0.6)}px`,
      borderRadius: 0,
      background: T[tone].bg,
      color: T[tone].fg,
      boxShadow: `inset 0 0 0 1.5px ${T[tone].bd}`,
      fontSize: size,
      fontWeight: 600,
      lineHeight: 1.2,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {children}
  </span>
);

// ─── Cards & callouts ───────────────────────────────────────────────────────
const Card = ({
  tone = 'rasp',
  icon,
  title,
  children,
  bar = true,
  pad: p = 30,
  size = 26,
  cls,
  style,
}: {
  tone?: Tone;
  icon?: IconName;
  title?: ReactNode;
  children?: ReactNode;
  bar?: boolean;
  pad?: number;
  size?: number;
  cls?: string;
  style?: CSSProperties;
}) => (
  <div
    className={cls}
    style={{
      position: 'relative',
      boxSizing: 'border-box',
      background: C.card,
      borderRadius: 'var(--osd-radius)',
      boxShadow: SHADOW,
      padding: p,
      paddingTop: bar ? p + 6 : p,
      display: 'flex',
      flexDirection: 'column',
      ...style,
    }}
  >
    {bar ? (
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          right: 0,
          height: 7,
          borderRadius: 0,
          background: tone === 'rasp' ? G.rasp : STRONG[tone],
        }}
      />
    ) : null}
    {icon || title ? (
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: children ? 14 : 0 }}>
        {icon ? <IconTile name={icon} tone={tone} size={60} /> : null}
        {title ? (
          <div style={{ fontFamily: display, fontWeight: 700, fontSize: 29, lineHeight: 1.15, color: C.ink }}>{title}</div>
        ) : null}
      </div>
    ) : null}
    {children ? <div style={{ fontSize: size, lineHeight: 1.45, color: C.soft }}>{children}</div> : null}
  </div>
);

const Callout = ({
  title = 'À retenir',
  tone = 'yellow',
  icon = 'bulb',
  children,
  size = 28,
  cls,
  style,
}: {
  title?: ReactNode;
  tone?: Tone;
  icon?: IconName;
  children: ReactNode;
  size?: number;
  cls?: string;
  style?: CSSProperties;
}) => (
  <div
    className={cls}
    style={{
      display: 'flex',
      gap: 22,
      alignItems: 'flex-start',
      boxSizing: 'border-box',
      background: T[tone].bg,
      borderLeft: `8px solid ${STRONG[tone]}`,
      borderRadius: 0,
      padding: '20px 28px',
      ...style,
    }}
  >
    <Icon name={icon} size={38} color={T[tone].fg} style={{ marginTop: 2 }} />
    <div>
      {title ? (
        <div
          style={{
            fontFamily: display,
            fontWeight: 700,
            fontSize: 24,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: T[tone].fg,
            marginBottom: 2,
          }}
        >
          {title}
        </div>
      ) : null}
      <div style={{ fontSize: size, lineHeight: 1.4, color: C.ink }}>{children}</div>
    </div>
  </div>
);

// Pull quote.
const Quote = ({ children, by, cls, style }: { children: ReactNode; by?: ReactNode; cls?: string; style?: CSSProperties }) => (
  <div className={cls} style={{ position: 'relative', paddingLeft: 84, ...style }}>
    <span
      style={{ position: 'absolute', left: 0, top: -18, fontFamily: display, fontWeight: 800, fontSize: 120, lineHeight: 1, color: C.rasp }}
    >
      “
    </span>
    <div style={{ fontFamily: display, fontWeight: 600, fontSize: 38, lineHeight: 1.25, color: C.ink }}>{children}</div>
    {by ? <div style={{ marginTop: 14, fontSize: 24, color: C.muted }}>{by}</div> : null}
  </div>
);

// ─── Diagram primitives ─────────────────────────────────────────────────────
// SVG arrow; drawn on beat `n` when given (line draws, then the head fades in).
const Arrow = ({
  x1,
  y1,
  x2,
  y2,
  color = C.faint,
  w = 4,
  n,
  d = 0,
  head = 18,
  curve = 0,
  dashed = false,
  cls,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  w?: number;
  n?: number;
  d?: number;
  head?: number;
  curve?: number;
  dashed?: boolean;
  cls?: string;
}) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const mx = (x1 + x2) / 2 - (dy / len) * curve;
  const my = (y1 + y2) / 2 + (dx / len) * curve;
  const tx = curve ? x2 - mx : dx;
  const ty = curve ? y2 - my : dy;
  const tl = Math.hypot(tx, ty) || 1;
  const ex = tx / tl;
  const ey = ty / tl;
  const bx = x2 - ex * head;
  const by = y2 - ey * head;
  const hw = head * 0.6;
  const path = curve ? `M ${x1} ${y1} Q ${mx} ${my} ${bx} ${by}` : `M ${x1} ${y1} L ${bx} ${by}`;
  const pts = `${x2},${y2} ${bx - ey * hw},${by + ex * hw} ${bx + ey * hw},${by - ex * hw}`;
  return (
    <g className={cls}>
      {dashed ? (
        <path
          d={path}
          fill="none"
          stroke={color}
          strokeWidth={w}
          strokeLinecap="round"
          strokeDasharray="10 14"
          className={cx(A.march, n ? b.fade(n) : undefined)}
          style={dl(d)}
        />
      ) : (
        <path
          d={path}
          pathLength={1}
          fill="none"
          stroke={color}
          strokeWidth={w}
          strokeLinecap="round"
          className={n ? b.draw(n) : undefined}
          style={dl(d)}
        />
      )}
      <polygon points={pts} fill={color} className={n ? b.fade(n) : undefined} style={dl(d + 450)} />
    </g>
  );
};

// Horizontal arrow for flex rows (HTML).
const FlowArrow = ({ w = 72, color = C.faint, dashed = false, cls }: { w?: number; color?: string; dashed?: boolean; cls?: string }) => (
  <svg width={w} height={28} viewBox={`0 0 ${w} 28`} className={cls} style={{ flex: 'none', display: 'block' }}>
    <path
      d={`M3 14 H${w - 10}`}
      stroke={color}
      strokeWidth={4}
      strokeLinecap="round"
      strokeDasharray={dashed ? '10 14' : undefined}
      className={dashed ? A.march : undefined}
    />
    <path d={`M${w - 17} 5 L${w - 4} 14 L${w - 17} 23`} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// A dot travelling along an SVG path forever (only rendered on the active page).
const FlowDot = ({ path, dur = 2.4, begin = 0, r = 7, color = C.rasp }: { path: string; dur?: number; begin?: number; r?: number; color?: string }) => {
  const live = useIsActivePage();
  if (!live) return null;
  return (
    <circle r={r} fill={color}>
      <animateMotion path={path} dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
    </circle>
  );
};

// Chat bubble with avatar.
const Avatar = ({ who = 'user', size = 56 }: { who?: 'user' | 'agent' | 'human' | 'system'; size?: number }) => {
  const m = {
    user: { bg: T.grey.bg, fg: C.soft, icon: 'user' as IconName },
    agent: { bg: C.rasp, fg: '#fff', icon: 'bot' as IconName },
    human: { bg: C.green, fg: '#fff', icon: 'humanCheck' as IconName },
    system: { bg: T.yellow.bg, fg: T.yellow.fg, icon: 'gear' as IconName },
  }[who];
  return (
    <div
      style={{
        flex: 'none',
        width: size,
        height: size,
        borderRadius: 999,
        background: m.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Icon name={m.icon} size={Math.round(size * 0.55)} color={m.fg} />
    </div>
  );
};

const Bubble = ({
  who = 'user',
  name,
  children,
  size = 26,
  w,
  cls,
  style,
}: {
  who?: 'user' | 'agent' | 'human' | 'system';
  name?: string;
  children: ReactNode;
  size?: number;
  w?: number;
  cls?: string;
  style?: CSSProperties;
}) => {
  const right = who === 'user';
  const bg = { user: C.card, agent: T.rasp.bg, human: T.green.bg, system: T.yellow.bg }[who];
  return (
    <div className={cls} style={{ display: 'flex', flexDirection: right ? 'row-reverse' : 'row', gap: 16, alignItems: 'flex-start', ...style }}>
      <Avatar who={who} size={52} />
      <div
        style={{
          maxWidth: w,
          background: bg,
          borderRadius: right ? '20px 6px 20px 20px' : '6px 20px 20px 20px',
          boxShadow: SHADOW_SM,
          padding: '14px 22px',
          fontSize: size,
          lineHeight: 1.4,
          color: C.ink,
        }}
      >
        {name ? (
          <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: C.muted, marginBottom: 4 }}>
            {name}
          </div>
        ) : null}
        {children}
      </div>
    </div>
  );
};

// Light code block (JSON, tool calls…). Colour tokens with <Jk>/<Js>/<Jn>/<Jc>.
const Code = ({
  children,
  title,
  size = 24,
  cls,
  style,
}: {
  children: ReactNode;
  title?: string;
  size?: number;
  cls?: string;
  style?: CSSProperties;
}) => (
  <div
    className={cls}
    style={{
      boxSizing: 'border-box',
      background: '#F7FAFC',
      boxShadow: `inset 0 0 0 1.5px ${C.rule}`,
      borderRadius: 0,
      padding: '20px 26px',
      fontFamily: mono,
      fontSize: size,
      lineHeight: 1.55,
      color: C.ink,
      whiteSpace: 'pre',
      ...style,
    }}
  >
    {title ? (
      <div style={{ fontFamily: body, fontSize: 20, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: C.muted, marginBottom: 8 }}>
        {title}
      </div>
    ) : null}
    {children}
  </div>
);
const Jk = ({ children }: { children: ReactNode }) => <span style={{ color: '#1A65A3' }}>{children}</span>;
const Js = ({ children }: { children: ReactNode }) => <span style={{ color: '#2B7A33' }}>{children}</span>;
const Jn = ({ children }: { children: ReactNode }) => <span style={{ color: '#B3432B' }}>{children}</span>;
const Jc = ({ children }: { children: ReactNode }) => <span style={{ color: C.faint }}>{children}</span>;

// Number that counts up when the page becomes active.
const CountUp = ({
  to,
  dur = 1600,
  delay = 0,
  digits = 0,
  prefix = '',
  suffix = '',
}: {
  to: number;
  dur?: number;
  delay?: number;
  digits?: number;
  prefix?: string;
  suffix?: string;
}) => {
  const live = useIsActivePage();
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!live) {
      setV(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now() + delay;
    const tick = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - t0) / dur));
      setV(to * (1 - (1 - p) ** 3));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    setV(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [live, to, dur, delay]);
  return (
    <>
      {prefix}
      {fr(v, digits)}
      {suffix}
    </>
  );
};

// Big statistic block.
const Stat = ({
  value,
  label,
  tone = 'rasp',
  size = 120,
  cls,
  style,
}: {
  value: ReactNode;
  label: ReactNode;
  tone?: Tone;
  size?: number;
  cls?: string;
  style?: CSSProperties;
}) => (
  <div className={cls} style={style}>
    <div style={{ fontFamily: display, fontWeight: 700, fontSize: size, lineHeight: 1, color: tone === 'yellow' ? C.amber : STRONG[tone] }}>
      {value}
    </div>
    <div style={{ marginTop: 12, fontSize: 26, lineHeight: 1.4, color: C.soft }}>{label}</div>
  </div>
);

// ─── Interactive controls ───────────────────────────────────────────────────
// Every interactive element is a <button>/<input> or carries data-osd-interactive,
// so clicking it never turns the page.
const Btn = ({
  children,
  onClick,
  tone = 'rasp',
  ghost = false,
  icon,
  disabled = false,
  size = 24,
  style,
}: {
  children?: ReactNode;
  onClick?: () => void;
  tone?: Tone;
  ghost?: boolean;
  icon?: IconName;
  disabled?: boolean;
  size?: number;
  style?: CSSProperties;
}) => (
  <button
    type="button"
    data-osd-interactive
    disabled={disabled}
    onClick={(e) => {
      e.currentTarget.blur();
      onClick?.();
    }}
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      flex: 'none',
      whiteSpace: 'nowrap',
      fontFamily: body,
      fontWeight: 600,
      fontSize: size,
      lineHeight: 1.1,
      padding: `${Math.round(size * 0.55)}px ${Math.round(size * 1.05)}px`,
      borderRadius: 0,
      border: 'none',
      boxShadow: ghost ? `inset 0 0 0 2px ${STRONG[tone]}` : '0 0 0 0 transparent',
      background: ghost ? '#fff' : STRONG[tone],
      color: ghost ? T[tone].fg : tone === 'yellow' ? C.ink : '#fff',
      cursor: disabled ? 'default' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      transition: 'transform 150ms ease, opacity 200ms ease',
      ...style,
    }}
  >
    {icon ? <Icon name={icon} size={Math.round(size * 1.05)} sw={2.4} /> : null}
    {children}
  </button>
);

const Toggle = ({
  on,
  onChange,
  label,
  tone = 'rasp',
  size = 26,
}: {
  on: boolean;
  onChange: (v: boolean) => void;
  label: ReactNode;
  tone?: Tone;
  size?: number;
}) => (
  <button
    type="button"
    data-osd-interactive
    data-osd-toggle
    onClick={(e) => {
      e.currentTarget.blur();
      onChange(!on);
    }}
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      background: 'none',
      border: 'none',
      padding: 0,
      cursor: 'pointer',
      fontFamily: body,
      fontSize: size,
      color: C.ink,
      textAlign: 'left',
    }}
  >
    <span
      style={{
        flex: 'none',
        position: 'relative',
        width: 66,
        height: 38,
        borderRadius: 999,
        background: on ? STRONG[tone] : '#CBD4DB',
        transition: 'background 250ms ease',
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: 5,
          left: on ? 33 : 5,
          width: 28,
          height: 28,
          borderRadius: 999,
          background: '#fff',
          boxShadow: '0 0 0 1.5px rgba(0,0,0,.12)',
          transition: `left 250ms ${EASE}`,
        }}
      />
    </span>
    <span>{label}</span>
  </button>
);

// Segmented control: one button per case of a simulation.
type SegOpt<V extends string> = V | readonly [V, ReactNode];
const Seg = <V extends string,>({
  options,
  value,
  onChange,
  tone = 'rasp',
  size = 19,
  style,
}: {
  options: readonly SegOpt<V>[];
  value: V;
  onChange: (v: V) => void;
  tone?: Tone;
  size?: number;
  style?: CSSProperties;
}) => (
  <div data-osd-interactive style={{ display: 'inline-flex', gap: 4, padding: 5, borderRadius: 0, background: C.panel, boxShadow: `inset 0 0 0 1.5px ${C.rule}`, ...style }}>
    {options.map((o) => {
      const [v, lab] = (typeof o === 'string' ? [o, o] : o) as readonly [V, ReactNode];
      const on = v === value;
      return (
        <button
          key={v}
          type="button"
          data-osd-interactive
          onClick={(e) => {
            e.stopPropagation();
            e.currentTarget.blur();
            onChange(v);
          }}
          style={{
            border: 'none',
            cursor: 'pointer',
            fontFamily: body,
            fontWeight: 600,
            fontSize: size,
            lineHeight: 1.1,
            padding: `${Math.round(size * 0.48)}px ${Math.round(size * 0.72)}px`,
            borderRadius: 0,
            background: on ? STRONG[tone] : 'transparent',
            color: on ? (tone === 'yellow' ? C.ink : '#fff') : C.soft,
            boxShadow: on ? '0 0 0 0 transparent' : 'none',
            transition: 'background 200ms ease, color 200ms ease',
            whiteSpace: 'nowrap',
          }}
        >
          {lab}
        </button>
      );
    })}
  </div>
);

CSS.push(`
.${P}-range{-webkit-appearance:none;appearance:none;height:14px;border-radius:0;outline:none;cursor:pointer;margin:0;
  background:linear-gradient(90deg,var(--rc) var(--pct),#DCE3E8 var(--pct))}
.${P}-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:42px;height:42px;border-radius:0;background:#fff;
  border:6px solid var(--rc);box-shadow:0 4px 14px rgba(0,0,0,.2);cursor:grab}
.${P}-range::-moz-range-thumb{width:32px;height:32px;border-radius:0;background:#fff;border:6px solid var(--rc);cursor:grab}
`);

// Styled slider. Arrow keys adjust it while focused (the player ignores inputs).
const Range = ({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  w = 600,
  tone = 'rasp',
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  w?: number;
  tone?: Tone;
}) => (
  <input
    type="range"
    data-osd-interactive
    className={k('range')}
    min={min}
    max={max}
    step={step}
    value={value}
    onChange={(e) => onChange(Number(e.target.value))}
    style={{ width: w, ...vars({ pct: `${((value - min) / (max - min)) * 100}%`, rc: STRONG[tone] }) }}
  />
);

// Interaction hint shown on exercise pages.
const Hint = ({ children, cls, style }: { children: ReactNode; cls?: string; style?: CSSProperties }) => (
  <div className={cls} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 22, color: C.muted, ...style }}>
    <Icon name="pointer" size={24} color={C.rasp} />
    <span>{children}</span>
  </div>
);

// ─── QCM ────────────────────────────────────────────────────────────────────
// Click an option → instant feedback (✓ / piège + why). → reveals the correct
// answer (beat 1), then the explanation (beat 2). Use inside <QcmPage>.
type OptProps = { ok?: boolean; why: ReactNode; children: ReactNode; i?: number };
type QcmState = { tried: number[]; sel: number[]; last: number | null; done: boolean; multi: boolean; click: (i: number) => void };
const QcmCtx = createContext<QcmState | null>(null);
const LETTERS = 'ABCDEF';

CSS.push(`
.${P}-q-opt{display:flex;align-items:center;gap:22px;width:100%;min-height:92px;box-sizing:border-box;padding:10px 22px 10px 14px;
  border:none;border-radius:0;background:#fff;box-shadow:inset 0 0 0 2px ${C.rule},0 0 0 0 transparent;
  font-family:${body};font-size:28px;line-height:1.3;color:${C.ink};text-align:left;cursor:pointer;
  transition:box-shadow 300ms ${EASE},background-color 300ms ${EASE},transform 200ms ${EASE}}
.${P}-q-opt:hover{box-shadow:inset 0 0 0 3px ${T.rasp.bd},0 0 0 0 transparent;transform:translateX(4px)}
.${P}-q-letter{flex:none;width:58px;height:58px;display:flex;align-items:center;justify-content:center;border-radius:0;
  background:${T.grey.bg};color:${C.soft};font-family:${display};font-weight:700;font-size:32px;transition:all 300ms ${EASE}}
.${P}-q-mark{flex:none;width:52px;height:52px;border-radius:999px;display:flex;align-items:center;justify-content:center;
  opacity:0;transform:scale(.4);transition:opacity 300ms ${EASE},transform 500ms ${EASE_BACK}}
.${P}-q-opt[data-sel="1"]{box-shadow:inset 0 0 0 3px ${C.rasp};background:${T.rasp.bg}}
.${P}-q-opt[data-sel="1"] .${P}-q-letter{background:${C.rasp};color:#fff}
.${P}-q[data-done="1"] .${P}-q-opt[data-ok="1"],${at(1)} .${P}-q-opt[data-ok="1"],.${P}-q-opt[data-tried="1"][data-ok="1"]{
  background:${T.green.bg};box-shadow:inset 0 0 0 3px ${C.green}}
.${P}-q[data-done="1"] .${P}-q-opt[data-ok="1"] .${P}-q-letter,${at(1)} .${P}-q-opt[data-ok="1"] .${P}-q-letter,.${P}-q-opt[data-tried="1"][data-ok="1"] .${P}-q-letter{background:${C.green};color:#fff}
.${P}-q[data-done="1"] .${P}-q-opt[data-ok="1"] .${P}-q-ok,${at(1)} .${P}-q-opt[data-ok="1"] .${P}-q-ok,.${P}-q-opt[data-tried="1"][data-ok="1"] .${P}-q-ok{opacity:1;transform:none}
.${P}-q-opt[data-tried="1"][data-ok="0"],.${P}-q[data-done="1"] .${P}-q-opt[data-sel="1"][data-ok="0"]{background:${T.coral.bg};box-shadow:inset 0 0 0 3px ${C.coral}}
.${P}-q-opt[data-tried="1"][data-ok="0"] .${P}-q-letter,.${P}-q[data-done="1"] .${P}-q-opt[data-sel="1"][data-ok="0"] .${P}-q-letter{background:${C.coral};color:#fff}
.${P}-q-opt[data-tried="1"][data-ok="0"] .${P}-q-ko,.${P}-q[data-done="1"] .${P}-q-opt[data-sel="1"][data-ok="0"] .${P}-q-ko{opacity:1;transform:none}
.${P}-q-opt[data-last="1"]{transform:translateX(6px)}
.${P}-q-explain{opacity:0;transform:translateY(14px);transition:opacity 500ms ${EASE},transform 700ms ${EASE}}
.${P}-q[data-done="1"] .${P}-q-explain,${at(2)} .${P}-q-explain{opacity:1;transform:none}
.${P}-q-auto{display:none}
${at(1)} .${P}-q-idle{display:none}
${at(1)} .${P}-q-auto{display:block;animation:${P}-rise 450ms ${EASE} both}
`);

const Opt = ({ ok = false, children, i = 0 }: OptProps) => {
  const q = useContext(QcmCtx);
  if (!q) return null;
  return (
    <button
      type="button"
      data-osd-interactive
      className={k('q-opt')}
      data-ok={ok ? '1' : '0'}
      data-tried={q.tried.includes(i) ? '1' : '0'}
      data-sel={q.sel.includes(i) ? '1' : '0'}
      data-last={q.last === i ? '1' : '0'}
      onClick={(e) => {
        e.currentTarget.blur();
        q.click(i);
      }}
    >
      <span className={k('q-letter')}>{LETTERS[i]}</span>
      <span style={{ flex: 1 }}>{children}</span>
      <span style={{ position: 'relative', width: 52, height: 52, flex: 'none' }}>
        <span className={cx(k('q-mark'), k('q-ok'))} style={{ position: 'absolute', inset: 0, background: C.green }}>
          <Icon name="check" size={30} color="#fff" sw={3} />
        </span>
        <span className={cx(k('q-mark'), k('q-ko'))} style={{ position: 'absolute', inset: 0, background: C.coral }}>
          <Icon name="x" size={28} color="#fff" sw={3} />
        </span>
      </span>
    </button>
  );
};

const Qcm = ({
  q,
  explain,
  multi = false,
  top = 232,
  children,
}: {
  q: ReactNode;
  explain: ReactNode;
  multi?: boolean;
  top?: number;
  children: ReactNode;
}) => {
  const opts = Children.toArray(children).filter(isValidElement) as ReactElement<OptProps>[];
  const [tried, setTried] = useState<number[]>([]);
  const [sel, setSel] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [last, setLast] = useState<number | null>(null);
  const okIdx = opts.flatMap((o, i) => (o.props.ok ? [i] : []));
  const done = multi ? checked : okIdx.some((i) => tried.includes(i));
  const click = (i: number) => {
    if (multi && !checked) {
      setSel((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
      return;
    }
    setLast(i);
    setTried((t) => (t.includes(i) ? t : [...t, i]));
  };
  const reset = () => {
    setTried([]);
    setSel([]);
    setChecked(false);
    setLast(null);
  };
  const lastOpt = last !== null ? opts[last] : null;
  const goodSel = sel.filter((i) => okIdx.includes(i)).length;
  const badSel = sel.length - goodSel;
  const okLetters = okIdx.map((i) => LETTERS[i]).join(' et ');
  return (
    <QcmCtx.Provider value={{ tried, sel, last, done, multi, click }}>
      <div className={k('q')} data-done={done ? '1' : '0'}>
        <div style={{ position: 'absolute', left: 120, top, width: 1060 }}>
          <div style={{ fontSize: 36, fontWeight: 600, lineHeight: 1.3, color: C.ink }}>{q}</div>
          {multi ? (
            <div style={{ marginTop: 10, fontSize: 22, fontWeight: 600, color: C.violet, letterSpacing: '0.04em' }}>
              PLUSIEURS RÉPONSES POSSIBLES
            </div>
          ) : null}
          <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 16 }}>
            {opts.map((o, i) => cloneElement(o, { i, key: i }))}
          </div>
          {multi && !checked ? (
            <div style={{ marginTop: 22 }}>
              <Btn tone="violet" icon="check" disabled={!sel.length} onClick={() => setChecked(true)}>
                Valider ma sélection
              </Btn>
            </div>
          ) : null}
        </div>
        <div
          style={{
            position: 'absolute',
            left: 1236,
            top,
            width: 564,
            height: 940 - top,
            boxSizing: 'border-box',
            background: C.card,
            borderRadius: 'var(--osd-radius)',
            boxShadow: SHADOW,
            padding: '30px 34px',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          {lastOpt === null && !(multi && checked) ? (
            <div className={k('q-idle')}>
              <Eyebrow c={C.violet}>À vous de jouer</Eyebrow>
              <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 14, fontSize: 25, lineHeight: 1.35, color: C.soft }}>
                <div style={{ display: 'flex', gap: 14 }}>
                  <Num n={1} tone="violet" size={36} /> Annoncez votre réponse : A, B, C ou D.
                </div>
                <div style={{ display: 'flex', gap: 14 }}>
                  <Num n={2} tone="violet" size={36} /> {multi ? 'Les réponses majoritaires sont cochées, puis validées.' : 'La réponse majoritaire est cliquée.'}
                </div>
                <div style={{ display: 'flex', gap: 14 }}>
                  <Num n={3} tone="violet" size={36} /> Cliquez les autres options pour découvrir les pièges.
                </div>
              </div>
            </div>
          ) : null}
          {lastOpt === null && !(multi && checked) ? (
            <div className={k('q-auto')}>
              <Eyebrow c={C.green}>
                ✓ Bonne{okIdx.length > 1 ? 's' : ''} réponse{okIdx.length > 1 ? 's' : ''} : {okLetters}
              </Eyebrow>
              {okIdx.length === 1 ? (
                <div style={{ marginTop: 8, fontSize: 24, lineHeight: 1.4, color: C.ink }}>{opts[okIdx[0]].props.why}</div>
              ) : (
                <div style={{ marginTop: 8, fontSize: 24, lineHeight: 1.4, color: C.ink }}>
                  Cliquez chaque option pour voir pourquoi elle est juste… ou piégée.
                </div>
              )}
            </div>
          ) : null}
          {multi && checked ? (
            <div>
              <Eyebrow c={badSel === 0 && goodSel === okIdx.length ? C.green : C.coral}>
                {badSel === 0 && goodSel === okIdx.length ? 'Sans faute !' : 'Presque…'}
              </Eyebrow>
              <div style={{ marginTop: 6, fontSize: 24, color: C.soft }}>
                {goodSel} bonne{goodSel > 1 ? 's' : ''} case{goodSel > 1 ? 's' : ''} sur {okIdx.length}
                {badSel ? ` · ${badSel} piège${badSel > 1 ? 's' : ''} coché${badSel > 1 ? 's' : ''}` : ''}. Cliquez une option pour l’explication.
              </div>
            </div>
          ) : null}
          {lastOpt ? (
            <div key={last ?? -1} className={A.in} style={{ animationDuration: '450ms' } as CSSProperties}>
              <Eyebrow c={lastOpt.props.ok ? C.green : C.coral}>
                {lastOpt.props.ok ? `✓ ${LETTERS[last ?? 0]} — Bonne réponse` : `✗ ${LETTERS[last ?? 0]} — Piège !`}
              </Eyebrow>
              <div style={{ marginTop: 8, fontSize: 24, lineHeight: 1.4, color: C.ink }}>{lastOpt.props.why}</div>
            </div>
          ) : null}
          <div className={k('q-explain')} style={{ marginTop: 'auto', background: T.violet.bg, borderRadius: 0, padding: '18px 22px' }}>
            <Eyebrow c={T.violet.fg} size={22}>
              L’essentiel
            </Eyebrow>
            <div style={{ marginTop: 6, fontSize: 23, lineHeight: 1.4, color: C.ink }}>{explain}</div>
          </div>
          <button
            type="button"
            data-osd-interactive
            onClick={(e) => {
              e.currentTarget.blur();
              reset();
            }}
            style={{
              position: 'absolute',
              right: 18,
              top: 18,
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              color: C.faint,
              padding: 6,
            }}
            title="Recommencer"
          >
            <Icon name="reset" size={26} />
          </button>
        </div>
      </div>
    </QcmCtx.Provider>
  );
};

const QcmPage = ({
  mod,
  n,
  title,
  q,
  explain,
  multi,
  children,
}: {
  mod: number;
  n: number;
  title: string;
  q: ReactNode;
  explain: ReactNode;
  multi?: boolean;
  children: ReactNode;
}) => (
  <Frame mod={mod} kind="qcm" beats={2}>
    <Title>
      <span style={{ color: C.violet }}>QCM {n}</span> · {title}
    </Title>
    <Qcm q={q} explain={explain} multi={multi}>
      {children}
    </Qcm>
  </Frame>
);

// ─── Flip card (click to reveal; optional beat `flipAt` flips it too) ───────
CSS.push(`
.${P}-flip{perspective:1800px;cursor:pointer}
.${P}-flip-in{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform 750ms ${EASE}}
.${P}-flipped > .${P}-flip-in{transform:rotateY(180deg)}
.${P}-flip-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-sizing:border-box;
  border-radius:0;display:flex;flex-direction:column}
.${P}-flip:hover > .${P}-flip-in{box-shadow:none}
`);

const FlipCard = ({
  front,
  back,
  w,
  h,
  flipAt,
  tone = 'rasp',
  backTone = 'green',
  cls,
  style,
}: {
  front: ReactNode;
  back: ReactNode;
  w: number;
  h: number;
  flipAt?: number;
  tone?: Tone;
  backTone?: Tone;
  cls?: string;
  style?: CSSProperties;
}) => {
  const [state, setState] = useState<boolean | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const toggle = () => {
    const page = ref.current?.closest(`.${P}-page`);
    const beatOn = flipAt ? !!page?.querySelector(`[data-osd-step="revealed"] > .${P}-k${flipAt}`) : false;
    const visual = state ?? beatOn;
    setState(!visual);
  };
  return (
    <div
      ref={ref}
      role="button"
      data-osd-interactive
      onClick={toggle}
      className={cx(k('flip'), flipAt ? k(`fl${flipAt}`) : null, state === true && k('flipped'), state === false && k('unflipped'), cls)}
      style={{ width: w, height: h, ...style }}
    >
      <div className={k('flip-in')}>
        <div
          className={k('flip-face')}
          style={{ background: C.card, boxShadow: `${SHADOW}, inset 0 7px 0 ${STRONG[tone]}`, padding: '30px 30px 24px' }}
        >
          {front}
          <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 20, color: C.faint }}>
            <Icon name="loop" size={20} /> Cliquez pour retourner
          </div>
        </div>
        <div
          className={k('flip-face')}
          style={{
            transform: 'rotateY(180deg)',
            background: T[backTone].bg,
            boxShadow: `inset 0 0 0 3px ${STRONG[backTone]}`,
            padding: '28px 30px',
          }}
        >
          {back}
        </div>
      </div>
    </div>
  );
};

// ─── Draggable chip (matrices, sorting games) ───────────────────────────────
const Drag = ({
  x,
  y,
  w,
  tone = 'rasp',
  children,
  size = 24,
}: {
  x: number;
  y: number;
  w?: number;
  tone?: Tone;
  children: ReactNode;
  size?: number;
}) => {
  const [pos, setPos] = useState({ x, y });
  const [drag, setDrag] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const st = useRef<{ px: number; py: number; x: number; y: number; s: number } | null>(null);
  return (
    <div
      ref={ref}
      role="button"
      data-osd-interactive
      onPointerDown={(e) => {
        const el = ref.current;
        const parent = el?.offsetParent as HTMLElement | null;
        if (!el || !parent) return;
        const s = parent.getBoundingClientRect().width / parent.offsetWidth || 1;
        st.current = { px: e.clientX, py: e.clientY, x: pos.x, y: pos.y, s };
        el.setPointerCapture(e.pointerId);
        setDrag(true);
        e.preventDefault();
      }}
      onPointerMove={(e) => {
        const s = st.current;
        if (!s) return;
        setPos({ x: s.x + (e.clientX - s.px) / s.s, y: s.y + (e.clientY - s.py) / s.s });
      }}
      onPointerUp={() => {
        st.current = null;
        setDrag(false);
      }}
      onDoubleClick={() => setPos({ x, y })}
      style={{
        position: 'absolute',
        left: pos.x,
        top: pos.y,
        width: w,
        zIndex: drag ? 20 : 3,
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '12px 18px 12px 14px',
        background: C.card,
        borderRadius: 0,
        boxShadow: drag ? `0 0 0 3px ${STRONG[tone]}, 0 0 0 0 transparent` : `inset 5px 0 0 ${STRONG[tone]}, ${SHADOW_SM}`,
        fontSize: size,
        fontWeight: 500,
        lineHeight: 1.25,
        color: C.ink,
        cursor: drag ? 'grabbing' : 'grab',
        touchAction: 'none',
        userSelect: 'none',
        transform: drag ? 'scale(1.04)' : 'none',
        transition: drag ? 'transform 120ms ease' : `transform 200ms ease, left 0ms, top 0ms`,
      }}
    >
      {children}
    </div>
  );
};

// ─── Workshop timer (keeps running when you navigate away and back) ─────────
type TimerRec = { total: number; left: number; t0: number | null; base: number };
const TIMERS = new Map<string, TimerRec>();
const timerLeft = (r: TimerRec) => (r.t0 === null ? r.left : Math.max(0, r.left - (Date.now() - r.t0) / 1000));
// Durations re-set from the presenter view (« Minuteurs ») live in localStorage,
// per deck; other windows hear the storage event, this window the custom one.
const OVERRIDES_KEY = `osd-timers:${SLIDE_ID}`;
const OVERRIDES_EVENT = 'osd-timers';
const readOverride = (id: string): number | null => {
  try {
    const n = JSON.parse(window.localStorage.getItem(OVERRIDES_KEY) ?? 'null')?.[id];
    return typeof n === 'number' && n > 0 ? n : null;
  } catch {
    return null;
  }
};

const Timer = ({
  id,
  minutes,
  label = 'Minuteur',
  compact = false,
  cls,
  style,
}: {
  id: string;
  minutes: number;
  label?: string;
  compact?: boolean;
  cls?: string;
  style?: CSSProperties;
}) => {
  const key = `${SLIDE_ID}:${id}`;
  let rec = TIMERS.get(key);
  if (!rec) {
    rec = { total: minutes * 60, left: minutes * 60, t0: null, base: minutes };
    TIMERS.set(key, rec);
  }
  const r = rec;
  const [, tick] = useState(0);
  const [override, setOverride] = useState<number | null>(() => readOverride(id));
  useEffect(() => {
    const sync = () => setOverride(readOverride(id));
    window.addEventListener('storage', sync);
    window.addEventListener(OVERRIDES_EVENT, sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener(OVERRIDES_EVENT, sync);
    };
  }, [id]);
  const mins = override ?? minutes;
  if (r.base !== mins) {
    // Re-timed from the presenter view: shift the duration, keep what has elapsed.
    const d = (mins - r.base) * 60;
    r.total = Math.max(0, r.total + d);
    r.left = Math.max(0, r.left + d);
    r.base = mins;
  }
  const running = r.t0 !== null;
  useEffect(() => {
    if (!running) return;
    const h = window.setInterval(() => tick((x) => x + 1), 250);
    return () => window.clearInterval(h);
  }, [running]);
  const left = timerLeft(r);
  if (running && left <= 0) {
    r.left = 0;
    r.t0 = null;
  }
  const refresh = () => tick((x) => x + 1);
  const start = () => {
    if (r.t0 === null && timerLeft(r) > 0) r.t0 = Date.now();
    refresh();
  };
  const pause = () => {
    if (r.t0 !== null) {
      r.left = timerLeft(r);
      r.t0 = null;
    }
    refresh();
  };
  const reset = () => {
    r.total = mins * 60;
    r.left = mins * 60;
    r.base = mins;
    r.t0 = null;
    refresh();
  };
  const addMin = () => {
    r.left = timerLeft(r) + 60;
    if (r.t0 !== null) r.t0 = Date.now();
    r.total = Math.max(r.total, r.left);
    refresh();
  };
  const subMin = () => {
    r.left = Math.max(0, timerLeft(r) - 60);
    if (r.t0 !== null) r.t0 = Date.now();
    r.total = Math.max(r.left, r.total - 60);
    refresh();
  };
  const secs = Math.ceil(left);
  const frac = r.total ? left / r.total : 0;
  const color = secs === 0 ? C.coral : secs <= 60 ? C.amber : C.rasp;
  const clock = (big: boolean) => {
    const S = big ? 150 : 104;
    const R = big ? 62 : 42;
    const L = 2 * Math.PI * R;
    return (
      <svg width={S} height={S} viewBox={`0 0 ${S} ${S}`} style={{ flex: 'none' }}>
        <circle cx={S / 2} cy={S / 2} r={R} fill="none" stroke={C.panel} strokeWidth={big ? 12 : 10} />
        <circle
          cx={S / 2}
          cy={S / 2}
          r={R}
          fill="none"
          stroke={color}
          strokeWidth={big ? 12 : 10}
          strokeLinecap="round"
          strokeDasharray={`${L * frac} ${L}`}
          transform={`rotate(-90 ${S / 2} ${S / 2})`}
          style={{ transition: 'stroke-dasharray 250ms linear, stroke 300ms' }}
        />
        <g transform={`translate(${S / 2 - (big ? 22 : 16)} ${S / 2 - (big ? 22 : 16)}) scale(${big ? 44 / 24 : 32 / 24})`}>
          <g fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            {ICONS.clock}
          </g>
        </g>
      </svg>
    );
  };
  const time = (size: number) => (
    <div
      className={secs === 0 ? A.blink : undefined}
      style={{ fontFamily: display, fontWeight: 700, fontSize: size, lineHeight: 1, color, fontVariantNumeric: 'tabular-nums' }}
    >
      {pad(Math.floor(secs / 60))}:{pad(secs % 60)}
    </div>
  );
  // Icon-only buttons: Btn pads for text, so give them a square padding; the row wraps rather than leaving the card.
  const sq: CSSProperties = { padding: compact ? 9 : 12 };
  const buttons = compact ? (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 8, marginLeft: 'auto' }}>
      {running ? <Btn icon="pause" onClick={pause} size={19} style={sq} /> : <Btn icon="play" onClick={start} size={19} disabled={secs === 0} style={sq} />}
      <Btn icon="minus" ghost onClick={subMin} size={19} style={sq} />
      <Btn icon="plus" ghost onClick={addMin} size={19} style={sq} />
      <Btn icon="reset" ghost tone="grey" onClick={reset} size={19} style={sq} />
    </div>
  ) : (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {running ? (
        <Btn icon="pause" onClick={pause} size={19}>
          Pause
        </Btn>
      ) : (
        <Btn icon="play" onClick={start} size={19} disabled={secs === 0}>
          Démarrer
        </Btn>
      )}
      <Btn ghost onClick={subMin} size={19}>
        −1 min
      </Btn>
      <Btn ghost onClick={addMin} size={19}>
        +1 min
      </Btn>
      <Btn icon="reset" ghost tone="grey" onClick={reset} size={19} style={sq} />
    </div>
  );
  const card: CSSProperties = {
    boxSizing: 'border-box',
    background: C.card,
    borderRadius: 'var(--osd-radius)',
    boxShadow: SHADOW,
  };
  if (compact) {
    // One row, ~140 px tall: ring · label + time · buttons.
    return (
      <div className={cls} data-osd-timer={id} data-osd-timer-minutes={minutes} data-osd-timer-label={label} style={{ ...card, display: 'flex', alignItems: 'center', gap: 22, padding: '18px 26px', ...style }}>
        {clock(false)}
        <div style={{ minWidth: 190 }}>
          <Eyebrow c={secs === 0 ? C.coral : C.muted} size={20}>
            {secs === 0 ? 'Temps écoulé !' : label}
          </Eyebrow>
          {time(68)}
        </div>
        {buttons}
      </div>
    );
  }
  return (
    <div
      className={cls}
      data-osd-timer={id}
      data-osd-timer-minutes={minutes}
      data-osd-timer-label={label}
      style={{ ...card, width: 'max-content', minWidth: 480, padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 18, ...style }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        {clock(true)}
        <div>
          <Eyebrow c={C.muted} size={20}>
            {label}
          </Eyebrow>
          {time(92)}
          {secs === 0 ? <div style={{ fontSize: 22, fontWeight: 600, color: C.coral }}>Temps écoulé !</div> : null}
        </div>
      </div>
      {buttons}
    </div>
  );
};

// ─── Live poll (show of hands → click to tally) ─────────────────────────────
const PollCtx = createContext<{ c: Record<string, number>; add: (id: string, d: number) => void } | null>(null);

const Poll = ({ children, cls, style }: { children: ReactNode; cls?: string; style?: CSSProperties }) => {
  const [c, setC] = useState<Record<string, number>>({});
  const add = (id: string, d: number) => setC((o) => ({ ...o, [id]: Math.max(0, (o[id] ?? 0) + d) }));
  return (
    <PollCtx.Provider value={{ c, add }}>
      <div className={cls} style={{ display: 'flex', flexDirection: 'column', gap: 12, ...style }}>
        {children}
      </div>
    </PollCtx.Provider>
  );
};

// Click the row to add a vote; the small − button removes one.
const PollRow = ({ id, label, tone = 'rasp', icon }: { id: string; label: ReactNode; tone?: Tone; icon?: IconName }) => {
  const ctx = useContext(PollCtx);
  const n = ctx?.c[id] ?? 0;
  const max = Math.max(1, ...Object.values(ctx?.c ?? {}));
  return (
    <div style={{ display: 'flex', gap: 10, height: 76 }}>
      <button
        type="button"
        data-osd-interactive
        onClick={(e) => {
          e.currentTarget.blur();
          ctx?.add(id, 1);
        }}
        style={{
          position: 'relative',
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          padding: '0 24px 0 18px',
          border: 'none',
          borderRadius: 0,
          background: C.card,
          boxShadow: `inset 0 0 0 1.5px ${C.rule}`,
          cursor: 'pointer',
          fontFamily: body,
          fontSize: 26,
          color: C.ink,
          textAlign: 'left',
          overflow: 'hidden',
        }}
      >
        <span
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: `${(n / max) * 100}%`,
            background: T[tone].bg,
            boxShadow: n ? `inset -4px 0 0 ${STRONG[tone]}` : 'none',
            transition: `width 450ms ${EASE}`,
          }}
        />
        {icon ? <Icon name={icon} size={30} color={T[tone].fg} style={{ position: 'relative' }} /> : null}
        <span style={{ position: 'relative', flex: 1 }}>{label}</span>
        <span
          style={{
            position: 'relative',
            fontFamily: display,
            fontWeight: 700,
            fontSize: 40,
            color: n ? T[tone].fg : C.faint,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {n}
        </span>
      </button>
      <button
        type="button"
        data-osd-interactive
        title="Retirer un vote"
        onClick={(e) => {
          e.currentTarget.blur();
          ctx?.add(id, -1);
        }}
        style={{
          flex: 'none',
          width: 52,
          border: 'none',
          borderRadius: 0,
          background: C.panel,
          color: C.muted,
          cursor: 'pointer',
          fontSize: 30,
          fontWeight: 600,
        }}
      >
        −
      </button>
    </div>
  );
};

// ─── Interactive checklist with live score ──────────────────────────────────
const CheckCtx = createContext<{ on: Record<string, number>; toggle: (id: string, w: number) => void } | null>(null);

const Checklist = ({ children, cls, style }: { children: ReactNode; cls?: string; style?: CSSProperties }) => {
  const [on, setOn] = useState<Record<string, number>>({});
  const toggle = (id: string, w: number) =>
    setOn((o) => {
      const n = { ...o };
      if (id in n) delete n[id];
      else n[id] = w;
      return n;
    });
  return (
    <CheckCtx.Provider value={{ on, toggle }}>
      <div className={cls} style={style}>
        {children}
      </div>
    </CheckCtx.Provider>
  );
};

const CheckItem = ({ id, w = 1, children, size = 27, tone = 'green' }: { id: string; w?: number; children: ReactNode; size?: number; tone?: Tone }) => {
  const ctx = useContext(CheckCtx);
  const on = !!ctx && id in ctx.on;
  return (
    <button
      type="button"
      data-osd-interactive
      onClick={(e) => {
        e.currentTarget.blur();
        ctx?.toggle(id, w);
      }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 18,
        width: '100%',
        boxSizing: 'border-box',
        padding: '12px 18px',
        border: 'none',
        borderRadius: 0,
        background: on ? T[tone].bg : C.card,
        boxShadow: on ? `inset 0 0 0 2.5px ${STRONG[tone]}` : `inset 0 0 0 1.5px ${C.rule}`,
        cursor: 'pointer',
        fontFamily: body,
        fontSize: size,
        lineHeight: 1.3,
        color: C.ink,
        textAlign: 'left',
        transition: `all 250ms ${EASE}`,
      }}
    >
      <span
        style={{
          flex: 'none',
          width: 36,
          height: 36,
          borderRadius: 0,
          background: on ? STRONG[tone] : '#fff',
          boxShadow: on ? 'none' : `inset 0 0 0 2.5px ${C.faint}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {on ? <Icon name="check" size={24} color="#fff" sw={3} /> : null}
      </span>
      <span style={{ flex: 1 }}>{children}</span>
      {w !== 1 ? <span style={{ fontFamily: mono, fontSize: 20, color: C.muted }}>×{w}</span> : null}
    </button>
  );
};

// Live score: `levels` sorted ascending by `min`; the highest reached applies.
const CheckScore = ({
  max,
  levels,
  label = 'Score',
  style,
}: {
  max: number;
  levels: { min: number; text: string; tone: Tone }[];
  label?: string;
  style?: CSSProperties;
}) => {
  const ctx = useContext(CheckCtx);
  const score = ctx ? Object.values(ctx.on).reduce((a, x) => a + x, 0) : 0;
  const lv = levels.filter((l) => score >= l.min).pop() ?? levels[0];
  return (
    <div
      style={{
        boxSizing: 'border-box',
        background: C.card,
        borderRadius: 'var(--osd-radius)',
        boxShadow: SHADOW,
        padding: '26px 30px',
        ...style,
      }}
    >
      <Eyebrow c={C.muted} size={20}>
        {label}
      </Eyebrow>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 6 }}>
        <span style={{ fontFamily: display, fontWeight: 700, fontSize: 96, lineHeight: 1, color: STRONG[lv.tone] === C.yellow ? C.amber : STRONG[lv.tone] }}>
          {score}
        </span>
        <span style={{ fontFamily: display, fontWeight: 600, fontSize: 40, color: C.faint }}>/ {max}</span>
      </div>
      <div style={{ marginTop: 14, height: 14, borderRadius: 0, background: C.panel, overflow: 'hidden' }}>
        <div
          style={{
            width: `${Math.min(100, (score / max) * 100)}%`,
            height: '100%',
            background: STRONG[lv.tone],
            transition: `width 500ms ${EASE}`,
          }}
        />
      </div>
      <div style={{ marginTop: 16, fontSize: 26, lineHeight: 1.35, fontWeight: 600, color: T[lv.tone].fg }}>{lv.text}</div>
    </div>
  );
};

// ─── Hotspots (« repérez les failles ») ─────────────────────────────────────
// Numbered pins sit on the interface; their explanations open in a panel BESIDE it,
// never over it. Several can be open at once, so clicking every pin shows every
// explanation; « Tout afficher » opens them all. Wrap the pins in a <HotspotBoard>.
CSS.push(`
@keyframes ${P}-hs-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.${P}-hs-card{animation:${P}-hs-in 450ms ${EASE} both}
`);

type HsCtxT = { open: Set<number>; last: number; toggle: (n: number) => void; register: (n: number) => () => void; target: HTMLElement | null };
const HsCtx = createContext<HsCtxT | null>(null);

const HotspotBoard = ({
  x,
  y,
  w,
  cols = 1,
  gap = 10,
  title = 'Problèmes repérés',
  intro,
  done,
  children,
}: {
  x: number;
  y: number;
  w: number;
  cols?: number;
  gap?: number;
  title?: ReactNode;
  intro?: ReactNode; // shown while nothing is open
  done?: ReactNode; // shown once every pin is open
  children: ReactNode;
}) => {
  const [open, setOpen] = useState<Set<number>>(() => new Set());
  const [ids, setIds] = useState<number[]>([]);
  const [target, setTarget] = useState<HTMLElement | null>(null);
  const [last, setLast] = useState(0); // most recently opened pin: its pin and card are highlighted
  const toggle = (n: number) => {
    setOpen((s) => {
      const t = new Set(s);
      if (t.has(n)) t.delete(n);
      else t.add(n);
      return t;
    });
    setLast(n);
  };
  const regRef = useRef((n: number) => {
    setIds((a) => (a.includes(n) ? a : [...a, n]));
    return () => setIds((a) => a.filter((v) => v !== n));
  });
  const total = ids.length;
  const count = ids.filter((n) => open.has(n)).length;
  const all = total > 0 && count === total;
  return (
    <HsCtx.Provider value={{ open, last, toggle, register: regRef.current, target }}>
      {children}
      <div className={A.right} style={{ position: 'absolute', left: x, top: y, width: w, display: 'flex', flexDirection: 'column', gap: 12, ...dl(250) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Eyebrow c={T.coral.fg} size={19}>
            {title}
          </Eyebrow>
          <span style={{ padding: '3px 14px', borderRadius: 0, background: all ? T.green.bg : T.coral.bg, color: all ? T.green.fg : T.coral.fg, fontFamily: display, fontWeight: 800, fontSize: 19 }}>
            {count} / {total}
          </span>
          <span style={{ flex: 1 }} />
          <Btn
            ghost
            tone="coral"
            size={16}
            onClick={() => {
              setOpen(all ? new Set() : new Set(ids));
              setLast(0);
            }}
          >
            {all ? 'Tout masquer' : 'Tout afficher'}
          </Btn>
        </div>
        {count === 0 && intro ? <div className={A.fade}>{intro}</div> : null}
        <div ref={setTarget} style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap }} />
        {all && done ? <div className={A.pop}>{done}</div> : null}
      </div>
    </HsCtx.Provider>
  );
};

const Hotspot = ({ n, x, y, title, tag, children }: { n: number; x: number; y: number; title: ReactNode; tag?: ReactNode; children: ReactNode }) => {
  const ctx = useContext(HsCtx);
  const register = ctx?.register;
  useEffect(() => register?.(n), [register, n]);
  const open = !!ctx?.open.has(n);
  const active = open && ctx?.last === n;
  return (
    <>
      <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0, zIndex: open ? 6 : 4 }}>
        <button
          type="button"
          data-osd-interactive
          data-osd-hotspot={n}
          aria-pressed={open}
          onClick={(e) => {
            e.currentTarget.blur();
            ctx?.toggle(n);
          }}
          style={{
            position: 'absolute',
            left: -26,
            top: -26,
            width: 52,
            height: 52,
            borderRadius: 999,
            border: `4px solid ${open ? C.coral : '#fff'}`,
            background: open ? '#fff' : C.coral,
            color: open ? C.coral : '#fff',
            fontFamily: display,
            fontWeight: 700,
            fontSize: 28,
            cursor: 'pointer',
            boxShadow: active ? `0 0 0 8px ${mix(C.coral, 28, 'transparent')}, 0 6px 16px -6px rgba(180,60,40,.7)` : '0 6px 16px -6px rgba(180,60,40,.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 0,
            transition: 'background 250ms ease, color 250ms ease, box-shadow 250ms ease',
          }}
        >
          {n}
        </button>
        {open ? null : <span className={A.pulse} style={{ position: 'absolute', left: -26, top: -26, width: 52, height: 52, borderRadius: 999, background: C.coral, zIndex: -1 }} />}
      </div>
      {ctx?.target
        ? createPortal(
            <div
              className={k('hs-card')}
              style={{
                order: n,
                display: open ? 'grid' : 'none',
                gridTemplateColumns: '36px 1fr',
                gap: 12,
                alignItems: 'start',
                boxSizing: 'border-box',
                background: C.card,
                borderRadius: 0,
                boxShadow: active ? `inset 5px 0 0 ${C.coral}, 0 0 0 3px ${C.coral}, ${SHADOW_SM}` : `inset 5px 0 0 ${C.coral}, ${SHADOW_SM}`,
                padding: '9px 16px 9px 18px',
              }}
            >
              <span style={{ width: 36, height: 36, borderRadius: 0, background: C.coral, color: '#fff', fontFamily: display, fontWeight: 700, fontSize: 21, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{n}</span>
              <div>
                {tag ? <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: C.violet }}>{tag}</div> : null}
                <div style={{ fontWeight: 700, fontSize: 21, color: T.coral.fg, lineHeight: 1.25 }}>{title}</div>
                <div style={{ marginTop: 2, fontSize: 19, lineHeight: 1.35, color: C.ink }}>{children}</div>
              </div>
            </div>,
            ctx.target,
          )
        : null}
    </>
  );
};

// ─── Formateur portrait (square photo on an aqua offset block) ──────────────
const Portrait = ({ w = 260, x, y, cls }: { w?: number; x: number; y: number; cls?: string }) => (
  <div className={cls} style={{ position: 'absolute', left: x, top: y, width: w, height: w }}>
    <div style={{ position: 'absolute', left: 22, top: 22, width: w, height: w, background: C.aqua }} />
    <img
      src={formateur}
      alt={AUTHOR}
      style={{ position: 'relative', display: 'block', width: w, height: w, objectFit: 'cover', objectPosition: '50% 20%' }}
    />
  </div>
);

// ─── Section divider: the template's split page (teal panel + photo + content) ─
const SecItem = ({ n, children, mod = 0 }: { n: number; children: ReactNode; mod?: number }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'center', gap: 20, ...dl(700 + n * 140) }}>
    <Mark size={16} color={modC(mod)} />
    <span style={{ fontSize: 30, lineHeight: 1.3, color: C.ink }}>{children}</span>
  </div>
);

const SEC_PHOTO: Record<number, PhotoId> = { 1: 'groupe', 2: 'tablette', 3: 'poste', 4: 'atelier', 5: 'auditoire', 6: 'reunion', 7: 'tablette' };

const Section = ({
  n,
  title,
  sub,
  dur,
  kind,
  children,
}: {
  n: number;
  title: ReactNode;
  sub: ReactNode;
  dur: string;
  kind?: Kind;
  children: ReactNode;
}) => {
  const c = modC(n);
  const weight = MOD_WEIGHT[n];
  return (
    <Frame mod={n} chrome={false}>
      <div className={A.fade} style={{ position: 'absolute', left: 26, top: 0, width: 641, height: 1039, overflow: 'hidden', background: c }}>
        <Ribbon kind="loop" left={0} top={0} width={271} height={461} stroke={26} d={200} />
      </div>
      <Photo id={SEC_PHOTO[n] ?? 'tablette'} x={298} y={41} w={488} h={730} cls={A.right} style={dl(250)} />
      <div className={A.in} style={{ position: 'absolute', left: 128, bottom: 98, color: '#fff', ...dl(400) }}>
        <div style={{ fontFamily: body, fontWeight: 700, fontSize: 26, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.aqua }}>
          {weight ? `Domaine GH-300 · ${weight}` : 'GH-300'}
        </div>
        <div style={{ fontFamily: display, fontWeight: 400, fontSize: 64, lineHeight: 1.1, marginTop: 8 }}>
          {n <= LAST_MOD ? `Module ${n}` : 'Clôture'}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 884, top: 150, width: 916 }}>
        <div className={A.in} style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <Eyebrow size={24} c={modFg(n)}>
            Module {pad(n)}
          </Eyebrow>
          <Tag tone="grey" size={20}>
            <Icon name="clock" size={20} /> {dur}
          </Tag>
          {kind ? <KindBadge kind={kind} /> : null}
        </div>
        <h1
          className={A.in}
          style={{ margin: '24px 0 0', fontFamily: display, fontWeight: 400, fontSize: 72, lineHeight: 1.06, letterSpacing: 0, color: C.ink, ...dl(120) }}
        >
          {title}
        </h1>
        <div className={A.grow} style={{ marginTop: 28, width: 120, height: 8, background: c, ...dl(220) }} />
        <p className={A.in} style={{ margin: '26px 0 0', fontSize: 30, lineHeight: 1.42, color: C.soft, ...dl(260) }}>
          {sub}
        </p>
        <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {Children.map(children, (ch) => (isValidElement(ch) ? cloneElement(ch as ReactElement<{ mod?: number }>, { mod: n }) : ch))}
        </div>
      </div>
      <div style={{ position: 'absolute', right: 82, bottom: 42 }}>
        <Logo width={200} />
      </div>
      <span style={{ position: 'absolute', left: 884, bottom: 48, fontFamily: mono, fontSize: 19, color: C.muted }}>
        <PageNo />
      </span>
    </Frame>
  );
};

const PageNo = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <>
      {pad(current)} / {pad(total)}
    </>
  );
};

// Minimal footer (page number only) for chrome-less pages.
const Footer2 = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <span style={{ position: 'absolute', right: 120, bottom: 48, fontFamily: mono, fontSize: 19, color: C.muted }}>
      {pad(current)} / {pad(total)}
    </span>
  );
};
// ─── Tools & apps (monogram tiles, no vendor logos) ─────────────────────────
const APPS = {
  github: { name: 'GitHub', short: 'GitHub', mono: 'GH', bg: '#24292F' },
  vscode: { name: 'VS Code', short: 'VS Code', mono: 'VS', bg: '#1F6FB2' },
  vs: { name: 'Visual Studio', short: 'Visual Studio', mono: 'VS', bg: '#5C2D91' },
  jetbrains: { name: 'JetBrains', short: 'JetBrains', mono: 'JB', bg: '#1F1F1F' },
  cli: { name: 'Copilot CLI', short: 'CLI', mono: '>_', bg: '#3F4A4C' },
  copilot: { name: 'GitHub Copilot', short: 'Copilot', mono: 'Co', bg: '#004641' },
  teams: { name: 'Teams', short: 'Teams', mono: 'T', bg: '#5B5FC7' },
  zoom: { name: 'Zoom', short: 'Zoom', mono: 'Zm', bg: '#2D8CFF' },
  code: { name: 'Votre code', short: 'Code', mono: '</>', bg: '#3A3F4A' },
  chrome: { name: 'Navigateur', short: 'Navigateur', mono: 'www', bg: '#00808A' },
  ai: { name: 'Modèle d’IA', short: 'IA', mono: 'IA', bg: '#009EAA' },
};
type AppId = keyof typeof APPS;

// No vendor logo files in this deck: every app keeps its monogram tile.
const APP_LOGOS: Partial<Record<AppId, { src: string; crop?: { x: number; y: number; w: number; ar: number } }>> = {};

const AppTile = ({ id, size = 44, cls, style }: { id: AppId; size?: number; cls?: string; style?: CSSProperties }) => {
  const logo = APP_LOGOS[id];
  if (logo) {
    const inner = Math.round(size * 0.7);
    const off = (size - inner) / 2;
    const c = logo.crop;
    const imgW = c ? inner / c.w : inner;
    return (
      <span
        className={cls}
        title={APPS[id].name}
        style={{
          flex: 'none',
          position: 'relative',
          overflow: 'hidden',
          width: size,
          height: size,
          boxSizing: 'border-box',
          borderRadius: Math.round(size * 0.26),
          background: '#fff',
          boxShadow: `inset 0 0 0 ${size >= 60 ? 1.5 : 1}px ${C.rule}, 0 0 0 0 transparent`,
          display: 'inline-flex',
          alignItems: 'center',
          fontSize: Math.round(size * 0.42),
          ...style,
        }}
      >
        {/* zero-width text: gives the tile the same baseline as a monogram tile */}
        <span aria-hidden style={{ width: 0, overflow: 'hidden' }}>{'​'}</span>
        <img
          src={logo.src}
          alt={APPS[id].name}
          style={
            c
              ? { position: 'absolute', width: imgW, height: imgW * c.ar, left: off - c.x * imgW, top: off - c.y * imgW * c.ar, maxWidth: 'none' }
              : { position: 'absolute', left: off, top: off, width: inner, height: inner, objectFit: 'contain' }
          }
        />
      </span>
    );
  }
  return (
  <span
    className={cls}
    style={{
      flex: 'none',
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.26),
      background: APPS[id].bg,
      color: '#fff',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: display,
      fontWeight: 700,
      fontSize: Math.round(size * (APPS[id].mono.length > 2 ? 0.32 : 0.42)),
      letterSpacing: '-0.01em',
      boxShadow: '0 0 0 0 transparent',
      ...style,
    }}
  >
    {APPS[id].mono}
  </span>
  );
};

const AppChip = ({ id, size = 22 }: { id: AppId; size?: number }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontWeight: 600, fontSize: size, color: C.ink, whiteSpace: 'nowrap' }}>
    <AppTile id={id} size={Math.round(size * 1.5)} />
    {APPS[id].short}
  </span>
);

// Application window: title bar with the app tile, then free content.
const AppWin = ({
  id,
  title,
  children,
  pad: p = 22,
  cls,
  style,
}: {
  id: AppId;
  title?: ReactNode;
  children: ReactNode;
  pad?: number;
  cls?: string;
  style?: CSSProperties;
}) => (
  <div className={cls} style={{ boxSizing: 'border-box', background: C.card, borderRadius: 0, boxShadow: SHADOW, overflow: 'hidden', ...style }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 18px', background: C.panel, borderBottom: `1.5px solid ${C.rule}` }}>
      <AppTile id={id} size={30} />
      <span style={{ fontWeight: 700, fontSize: 20, color: C.ink, whiteSpace: 'nowrap' }}>{APPS[id].name}</span>
      {title ? <span style={{ fontSize: 19, color: C.muted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>· {title}</span> : null}
      <span style={{ marginLeft: 'auto', display: 'flex', gap: 7 }}>
        <span style={{ width: 11, height: 11, borderRadius: 0, background: C.faint }} />
        <span style={{ width: 11, height: 11, borderRadius: 0, background: C.faint }} />
        <span style={{ width: 11, height: 11, borderRadius: 0, background: C.faint }} />
      </span>
    </div>
    <div style={{ padding: p }}>{children}</div>
  </div>
);


// What you type.
const PromptBox = ({ children, label = 'Votre demande (prompt)', size = 24, cls, style }: { children: ReactNode; label?: string; size?: number; cls?: string; style?: CSSProperties }) => (
  <div className={cls} style={{ boxSizing: 'border-box', background: C.card, borderRadius: 0, boxShadow: `${SHADOW_SM}, inset 6px 0 0 ${C.rasp}`, padding: '16px 22px 18px 28px', ...style }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
      <Icon name="user" size={22} color={C.rasp} />
      <span style={{ fontFamily: display, fontWeight: 700, fontSize: 19, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.rasp }}>{label}</span>
    </div>
    <div style={{ fontSize: size, lineHeight: 1.45, color: C.ink }}>{children}</div>
  </div>
);

// What the assistant answers.
const AnswerBox = ({ id = 'ai', children, label, size = 23, cls, style }: { id?: AppId; children: ReactNode; label?: string; size?: number; cls?: string; style?: CSSProperties }) => (
  <div className={cls} style={{ boxSizing: 'border-box', background: T.violet.bg, borderRadius: 0, boxShadow: `inset 0 0 0 1.5px ${T.violet.bd}`, padding: '16px 22px 18px', ...style }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
      <AppTile id={id} size={28} />
      <span style={{ fontFamily: display, fontWeight: 700, fontSize: 19, letterSpacing: '0.12em', textTransform: 'uppercase', color: T.violet.fg }}>{label ?? `Réponse · ${APPS[id].short}`}</span>
    </div>
    <div style={{ fontSize: size, lineHeight: 1.45, color: C.ink }}>{children}</div>
  </div>
);

// ─── Cas du module (cas variés : pas d'entreprise fil rouge unique) ───────────
const CasTag = ({ children, cls, style }: { children: ReactNode; cls?: string; style?: CSSProperties }) => (
  <div
    className={cls}
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      padding: '6px 16px 6px 10px',
      borderRadius: 999,
      background: T.teal.bg,
      boxShadow: `inset 0 0 0 1.5px ${T.teal.bd}`,
      color: T.teal.fg,
      fontWeight: 700,
      fontSize: 20,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    <Icon name="book" size={22} sw={2.2} /> Cas · {children}
  </div>
);

// ─── Workflow nodes (same colour code on every diagram of the deck) ─────────
const NK = {
  trigger: { label: 'Déclencheur', tone: 'blue' as Tone, icon: 'bolt' as IconName },
  data: { label: 'Données', tone: 'teal' as Tone, icon: 'database' as IconName },
  step: { label: 'Traitement', tone: 'grey' as Tone, icon: 'gear' as IconName },
  ai: { label: 'Étape IA', tone: 'violet' as Tone, icon: 'sparkles' as IconName },
  cond: { label: 'Condition', tone: 'yellow' as Tone, icon: 'split' as IconName },
  action: { label: 'Action', tone: 'green' as Tone, icon: 'send' as IconName },
  human: { label: 'Validation humaine', tone: 'coral' as Tone, icon: 'humanCheck' as IconName },
  robot: { label: 'Robot RPA', tone: 'blue' as Tone, icon: 'bot' as IconName },
  out: { label: 'Résultat', tone: 'grey' as Tone, icon: 'flag' as IconName },
};
type NodeKind = keyof typeof NK;

// One workflow step: type eyebrow + label (+ optional detail line).
const FlowNode = ({
  kind,
  label,
  sub,
  icon,
  w = 250,
  cls,
  style,
}: {
  kind: NodeKind;
  label: ReactNode;
  sub?: ReactNode;
  icon?: IconName;
  w?: number;
  cls?: string;
  style?: CSSProperties;
}) => {
  const nk = NK[kind];
  return (
    <div
      className={cls}
      style={{
        width: w,
        boxSizing: 'border-box',
        background: C.card,
        borderRadius: 0,
        boxShadow: `${SHADOW_SM}, inset 0 -6px 0 ${STRONG[nk.tone]}`,
        padding: '16px 18px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        ...style,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <IconTile name={icon ?? nk.icon} tone={nk.tone} size={40} solid={kind === 'ai' || kind === 'robot'} />
        <span style={{ fontFamily: display, fontWeight: 700, fontSize: 17, letterSpacing: '0.1em', textTransform: 'uppercase', color: T[nk.tone].fg }}>{nk.label}</span>
      </div>
      <div style={{ fontSize: 24, fontWeight: 600, lineHeight: 1.25, color: C.ink }}>{label}</div>
      {sub ? <div style={{ fontSize: 20, lineHeight: 1.35, color: C.muted }}>{sub}</div> : null}
    </div>
  );
};

// Legend chip for a node kind.
const NodeChip = ({ kind, size = 19 }: { kind: NodeKind; size?: number }) => (
  <Tag tone={NK[kind].tone} size={size}>
    <Icon name={NK[kind].icon} size={size + 1} /> {NK[kind].label}
  </Tag>
);

// A row of nodes joined by arrows. `steps`: node 0 shows at once, node i on beat i
// (the page needs beats = nodes.length - 1). Otherwise nodes enter staggered.
type FlowItem = { kind: NodeKind; label: ReactNode; sub?: ReactNode; icon?: IconName };
const FlowRow = ({
  nodes,
  x,
  y,
  w = 250,
  gap = 60,
  steps = false,
  d = 0,
}: {
  nodes: FlowItem[];
  x: number;
  y: number;
  w?: number;
  gap?: number;
  steps?: boolean;
  d?: number;
}) => (
  <div style={{ position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center' }}>
    {nodes.map((n, i) => (
      <Fragment key={i}>
        {i > 0 ? (
          <div className={steps ? b.fade(i) : A.fade} style={{ width: gap, flex: 'none', display: 'flex', justifyContent: 'center', ...dl(steps ? 0 : d + i * 180) }}>
            <FlowArrow w={gap - 10} />
          </div>
        ) : null}
        <FlowNode {...n} w={w} cls={steps && i > 0 ? b.on(i) : A.in} style={dl(steps ? 150 : d + i * 180)} />
      </Fragment>
    ))}
  </div>
);

// ─── Make-style scenario: round modules joined by a dotted line ─────────────
type BubbleItem = { app?: AppId; icon?: IconName; tone?: Tone; label: ReactNode; sub?: ReactNode };
const Bubble2 = ({ app, icon, tone = 'violet', label, sub, size = 112, cls, style }: BubbleItem & { size?: number; cls?: string; style?: CSSProperties }) => (
  <div className={cls} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: size + 90, flex: 'none', ...style }}>
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        background: icon ? STRONG[tone] : '#fff',
        boxShadow: `0 0 0 6px ${icon ? T[tone].bg : C.panel}, 0 0 0 0 transparent`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {icon ? <Icon name={icon} size={Math.round(size * 0.5)} color={tone === 'yellow' ? C.ink : '#fff'} sw={2.2} /> : app ? <AppTile id={app} size={Math.round(size * 0.66)} style={{ boxShadow: 'none' }} /> : null}
    </div>
    <div style={{ marginTop: 16, textAlign: 'center', fontSize: 23, fontWeight: 700, lineHeight: 1.2, color: C.ink }}>{label}</div>
    {sub ? <div style={{ marginTop: 4, textAlign: 'center', fontSize: 19, lineHeight: 1.3, color: C.muted }}>{sub}</div> : null}
  </div>
);

const Chain = ({
  items,
  x,
  y,
  size = 112,
  gap = 40,
  steps = false,
  d = 0,
}: {
  items: BubbleItem[];
  x: number;
  y: number;
  size?: number;
  gap?: number;
  steps?: boolean;
  d?: number;
}) => (
  <div style={{ position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'flex-start' }}>
    {items.map((it, i) => (
      <Fragment key={i}>
        {i > 0 ? (
          <svg width={gap} height={size} className={steps ? b.fade(i) : A.fade} style={{ flex: 'none', margin: `0 -45px`, position: 'relative', zIndex: 0, ...dl(steps ? 0 : d + i * 200) }}>
            <path d={`M0 ${size / 2} H${gap}`} stroke={C.faint} strokeWidth={5} strokeDasharray="2 10" strokeLinecap="round" className={A.march} />
          </svg>
        ) : null}
        <Bubble2 {...it} size={size} cls={steps && i > 0 ? b.pop(i) : A.pop} style={{ position: 'relative', zIndex: 1, ...dl(steps ? 0 : d + i * 200) }} />
      </Fragment>
    ))}
  </div>
);

// ─── Generic tabs (cases, tools, examples) ──────────────────────────────────
const TabCtx = createContext<{ cur: string; set: (l: string) => void } | null>(null);

const Tabs = ({ initial, children, cls, style }: { initial: string; children: ReactNode; cls?: string; style?: CSSProperties }) => {
  const [cur, set] = useState(initial);
  return (
    <TabCtx.Provider value={{ cur, set }}>
      <div className={cls} style={style}>
        {children}
      </div>
    </TabCtx.Provider>
  );
};

const TabBtn = ({ id, children, tone = 'rasp', icon, app }: { id: string; children?: ReactNode; tone?: Tone; icon?: IconName; app?: AppId }) => {
  const ctx = useContext(TabCtx);
  const on = ctx?.cur === id;
  return (
    <button
      type="button"
      data-osd-interactive
      data-osd-tab={id}
      onClick={(e) => {
        e.currentTarget.blur();
        ctx?.set(id);
      }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        border: 'none',
        cursor: 'pointer',
        padding: app ? '7px 18px 7px 8px' : '10px 18px',
        borderRadius: 0,
        fontFamily: body,
        fontWeight: 600,
        fontSize: 22,
        whiteSpace: 'nowrap',
        background: on ? STRONG[tone] : C.card,
        color: on ? (tone === 'yellow' ? C.ink : '#fff') : C.soft,
        boxShadow: on ? '0 0 0 0 transparent' : `inset 0 0 0 1.5px ${C.rule}`,
        transition: `all 200ms ${EASE}`,
      }}
    >
      {app ? <AppTile id={app} size={34} /> : icon ? <Icon name={icon} size={24} /> : null}
      {children ?? id}
    </button>
  );
};

// Shown only while its tab is selected.
const TabPane = ({ id, children }: { id: string; children: ReactNode }) => {
  const ctx = useContext(TabCtx);
  if (ctx?.cur !== id) return null;
  return (
    <div className={A.fade} style={{ animationDuration: '350ms' } as CSSProperties}>
      {children}
    </div>
  );
};

// Keyboard key / UI element name.
const Kbd = ({ children }: { children: ReactNode }) => (
  <kbd
    style={{
      fontFamily: body,
      fontWeight: 600,
      fontSize: '0.86em',
      padding: '1px 10px',
      borderRadius: 0,
      background: '#fff',
      color: C.ink,
      boxShadow: `inset 0 -3px 0 ${C.rule}, inset 0 0 0 1.5px ${C.faint}`,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </kbd>
);

// ─── Labs mode: GoDeploy (official) or Covoit (our own) ─────────────────────
// Presenter-view switch « Labs : Covoit | GoDeploy » (meta.options godeploy → --osd-opt-godeploy: on | off on <html>).
// Both variants are rendered; a CSS style query shows one. Default (switch off or unknown) = Covoit.
CSS.push(`
.${P}-go{display:none}
.${P}-go-i{display:none}
@container style(--osd-opt-godeploy: on){
  .${P}-go{display:block}.${P}-own{display:none}
  .${P}-go-i{display:inline}.${P}-own-i{display:none}
}
`);
// Block-level: whole pages or panels. `fill` makes both wrappers cover the page (for full-page variants).
const Selon = ({ own, go, fill = false, style }: { own: ReactNode; go: ReactNode; fill?: boolean; style?: CSSProperties }) => {
  const st: CSSProperties = fill ? { position: 'absolute', inset: 0, ...style } : { ...style };
  return (
    <>
      <div className={k('own')} style={st}>
        {own}
      </div>
      <div className={k('go')} style={st}>
        {go}
      </div>
    </>
  );
};
// Inline text variant.
const SelonT = ({ own, go }: { own: ReactNode; go: ReactNode }) => (
  <>
    <span className={k('own-i')}>{own}</span>
    <span className={k('go-i')}>{go}</span>
  </>
);

// ─── Atelier briefing page (individual, guided, timer, deliverable) ─────────
const PanelTitle = ({ icon, children, c = C.rasp }: { icon: IconName; children: ReactNode; c?: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
    <Icon name={icon} size={26} color={c} sw={2.3} />
    <span style={{ fontFamily: display, fontWeight: 700, fontSize: 22, letterSpacing: '0.08em', textTransform: 'uppercase', color: c }}>{children}</span>
  </div>
);

// Numbered step inside a « Pas à pas » panel.
const Do = ({ n, children, tone = 'yellow' }: { n: number | string; children: ReactNode; tone?: Tone }) => (
  <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
    <Num n={n} tone={tone} size={38} style={{ marginTop: 1 }} />
    <div style={{ fontSize: 24, lineHeight: 1.42, color: C.ink }}>{children}</div>
  </div>
);

const AtelierPage = ({
  mod,
  n,
  title,
  objective,
  deliver,
  minutes,
  timerId,
  crit,
  tools = 'VS Code + GitHub Copilot (l’offre Free suffit) · le dépôt Covoit (bouton Labs)',
  kind = 'atelier',
  source,
  children,
}: {
  source?: ReactNode;
  mod: number;
  n: string;
  title: ReactNode;
  objective: ReactNode;
  deliver: ReactNode;
  minutes: number;
  timerId: string;
  crit: ReactNode;
  tools?: ReactNode;
  kind?: Kind;
  children: ReactNode;
}) => (
  <Frame mod={mod} kind={kind}>
    <Title size={46}>
      <span style={{ color: C.amber }}>{n}</span> · {title}
    </Title>
    <div style={{ position: 'absolute', left: 120, top: 196, width: 1040, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className={A.in} style={{ background: C.card, borderRadius: 0, boxShadow: SHADOW, padding: '20px 28px', borderLeft: `8px solid ${C.yellow}` }}>
        <PanelTitle icon="target" c={T.yellow.fg}>
          Objectif
        </PanelTitle>
        <div style={{ fontSize: 26, lineHeight: 1.42, color: C.ink }}>{objective}</div>
      </div>
      <div className={A.in} style={{ background: C.card, borderRadius: 0, boxShadow: SHADOW, padding: '20px 28px', ...dl(140) }}>
        <PanelTitle icon="list">Pas à pas · chacun sur son poste</PanelTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>{children}</div>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 1200, top: 196, width: 600, display: 'flex', flexDirection: 'column', gap: 18 }}>
      {source ? (
        <div className={A.right} style={{ background: C.deep, color: '#fff', padding: '16px 24px', ...dl(60) }}>
          <div style={{ fontFamily: body, fontWeight: 700, fontSize: 18, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.aqua }}>Lab officiel GoDeploy</div>
          <div style={{ marginTop: 4, fontSize: 22, lineHeight: 1.35 }}>{source}</div>
        </div>
      ) : null}
      <div className={A.right} style={{ background: C.card, borderRadius: 0, boxShadow: SHADOW, padding: '18px 24px', ...dl(100) }}>
        <PanelTitle icon="doc">Livrable</PanelTitle>
        <div style={{ fontSize: 23, lineHeight: 1.45, color: C.soft }}>{deliver}</div>
      </div>
      <Timer id={timerId} minutes={minutes} label={n} compact cls={A.right} style={dl(200)} />
      <div className={A.right} style={{ background: C.card, borderRadius: 0, boxShadow: SHADOW, padding: '18px 24px', ...dl(300) }}>
        <PanelTitle icon="checkCircle" c={T.green.fg}>
          Critères de réussite
        </PanelTitle>
        <Checklist style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>{crit}</Checklist>
      </div>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 120, bottom: 84, display: 'flex', alignItems: 'center', gap: 10, fontSize: 20, color: C.muted, ...dl(500) }}>
      <Icon name="puzzle" size={22} color={C.rasp} /> Outils : <span style={{ fontWeight: 600, color: C.soft }}>{tools}</span>
    </div>
  </Frame>
);

// Bonus line (violet) for faster participants.
const Bonus = ({ children, cls, style }: { children: ReactNode; cls?: string; style?: CSSProperties }) => (
  <div className={cls} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', background: T.violet.bg, borderRadius: 0, padding: '12px 16px', fontSize: 22, lineHeight: 1.42, color: C.ink, ...style }}>
    <Icon name="sparkles" size={24} color={T.violet.fg} style={{ marginTop: 3 }} />
    <span>
      <strong style={{ color: T.violet.fg }}>Bonus · </strong>
      {children}
    </span>
  </div>
);

// Small grey « vérifié le … » stamp for perishable facts (offers, limits).
const Verified = ({ children = 'Vérifié en décembre 2026 : revérifiez avant chaque session.', cls, style }: { children?: ReactNode; cls?: string; style?: CSSProperties }) => (
  <div className={cls} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 19, color: C.muted, ...style }}>
    <Icon name="calendar" size={20} color={C.muted} /> {children}
  </div>
);

// Simple table (header row + rows), cells are ReactNodes.
const Table = ({
  head,
  rows,
  cols,
  size = 22,
  cls,
  style,
  hi,
}: {
  head: ReactNode[];
  rows: ReactNode[][];
  cols: string;
  size?: number;
  cls?: string;
  style?: CSSProperties;
  hi?: number;
}) => (
  <div className={cls} style={{ background: C.card, borderRadius: 0, boxShadow: SHADOW, overflow: 'hidden', ...style }}>
    <div style={{ display: 'grid', gridTemplateColumns: cols, background: C.panel }}>
      {head.map((h, i) => (
        <div key={i} style={{ padding: '14px 20px', fontFamily: display, fontWeight: 700, fontSize: size - 1, letterSpacing: '0.06em', textTransform: 'uppercase', color: C.soft }}>
          {h}
        </div>
      ))}
    </div>
    {rows.map((r, ri) => (
      <div key={ri} className={hi ? b.on(hi + ri) : undefined} style={{ display: 'grid', gridTemplateColumns: cols, borderTop: `1.5px solid ${C.rule}` }}>
        {r.map((c, ci) => (
          <div key={ci} style={{ padding: '13px 20px', fontSize: size, lineHeight: 1.35, color: ci === 0 ? C.ink : C.soft, fontWeight: ci === 0 ? 600 : 400 }}>
            {c}
          </div>
        ))}
      </div>
    ))}
  </div>
);

// Numbered take-away row (synthesis pages).
const SynthRow = ({ n, tone, children, d }: { n: number; tone: Tone; children: ReactNode; d: number }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'center', gap: 22, background: C.card, borderRadius: 0, boxShadow: SHADOW_SM, padding: '18px 26px', ...dl(d) }}>
    <Num n={n} tone={tone} size={50} />
    <div style={{ fontSize: 27, lineHeight: 1.35, color: C.ink }}>{children}</div>
  </div>
);

// Blue card on synthesis pages: what to do back at your desk.
const PosteCard = ({ title = 'Dès lundi, à votre poste', top = 270, children }: { title?: string; top?: number; children: ReactNode }) => (
  <div
    className={A.right}
    style={{ position: 'absolute', left: 1250, top, width: 550, boxSizing: 'border-box', background: C.rasp, borderRadius: 0, padding: '28px 32px', color: '#fff', ...dl(500) }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <Icon name="rocket" size={34} color={C.aqua} />
      <span style={{ fontFamily: display, fontWeight: 700, fontSize: 24, letterSpacing: '0.12em', color: '#fff', textTransform: 'uppercase' }}>{title}</span>
    </div>
    <div style={{ marginTop: 18, fontSize: 26, lineHeight: 1.5, color: '#F2F8FC' }}>{children}</div>
  </div>
);

// Synthesis page shell: up to 5 take-aways left, PosteCard right.
const SynthPage = ({ mod, title, poste, children }: { mod: number; title: ReactNode; poste: ReactNode; children: ReactNode }) => (
  <Frame mod={mod} kind="synthese">
    <Title>{title}</Title>
    <div style={{ position: 'absolute', left: 120, top: 250, width: 1080, display: 'flex', flexDirection: 'column', gap: 18 }}>{children}</div>
    <PosteCard>{poste}</PosteCard>
  </Frame>
);

// ─── Transitions: RISE for the house, BLOOM for section dividers ────────────
const HOLD: Keyframe[] = [{ opacity: 1 }, { opacity: 1 }];
export const transition: SlideTransition = {
  duration: 260,
  exit: { duration: 260, easing: EASE_IN, keyframes: HOLD },
  enter: {
    duration: 260,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateY(6px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
  },
};
const BLOOM: SlideTransition = {
  duration: 240,
  exit: { duration: 240, easing: EASE_IN, keyframes: HOLD },
  enter: {
    duration: 240,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'scale(0.97)' },
      { opacity: 1, transform: 'scale(1)' },
    ],
  },
};

