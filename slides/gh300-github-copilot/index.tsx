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
import guideUrl from './assets/guide-labs-gh300.pdf?url';
import depotUrl from './assets/covoit-copilot.zip?url';
import revisionUrl from './assets/revision-gh300.pdf?url';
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
  logos: {
    provider: true,
    nationalQuantum: false,
  },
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
  typeScale: {
    hero: 96,
    body: 30,
  },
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
const FONT_LINK_ID = 'osd-webfont-gh300-github-copilot';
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
const SLIDE_ID = 'gh300-github-copilot';
const P = 'gh3'; // CSS class prefix, unique per deck
const DAY: number = 1;
// Version light: true while the deck page prints « Télécharger › Version light (PDF) »
// (the core patch marks its print root). Pages use it to adapt the cover tag or closing text.
const isLightExport = (): boolean =>
  typeof document !== 'undefined' && !!document.getElementById('os-print-root')?.hasAttribute('data-osd-light');
// Combined 2-day deck: pages after DAY_SPLIT belong to day 2 (0 = single-day deck).
const DAY_SPLIT: number = 0;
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

// ═══ 00-open ═══════════════════════════════════════════════════════════

// ─── Ouverture : les 6 clés d'un démarrage réussi (ib Cegos) ─────────────────
// 1 Accueillir · 2 Règles du jeu · 3 Qui est en salle · 4 Objectifs · 5 Première activité · 6 Parcours

// Cover: the template's cover layout (teal block, loop ribbon, photo, dark logo).
const OP_Cover: Page = () => {
  const light = isLightExport();
  return (
    <Frame mod={0} chrome={false}>
      <div className={A.fade} style={{ position: 'absolute', left: 46, top: 26, width: 1423, height: 1030, background: C.rasp, overflow: 'hidden' }}>
        <Ribbon kind="loop" left={86} top={0} width={377} height={409} stroke={26} d={300} />
      </div>
      <Photo id="reunion" x={976} y={397} w={899} h={597} cls={A.right} style={dl(350)} />
      <div style={{ position: 'absolute', right: 58, top: 83 }}>
        <Logo width={233} />
      </div>
      <div style={{ position: 'absolute', left: 128, top: 470, width: 820, color: '#fff' }}>
        <div className={A.in} style={{ display: 'flex', alignItems: 'center', gap: 16, ...dl(200) }}>
          <span style={{ fontFamily: body, fontWeight: 700, fontSize: 26, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.aqua }}>
            Certification Microsoft · GH-300
          </span>
        </div>
        <h1 className={A.in} style={{ margin: '18px 0 0', fontFamily: display, fontWeight: 400, fontSize: 104, lineHeight: 1, letterSpacing: 0, ...dl(320) }}>
          GitHub Copilot
        </h1>
        <div className={A.in} style={{ marginTop: 18, fontFamily: display, fontSize: 46, lineHeight: 1.15, ...dl(440) }}>
          Utiliser l’IA pour le codage
          <br />
          et la programmation<br />{''}<br /><span style={{ fontSize: '41px' }}>Animée par Houssem Eddine LASSOUED</span>
        </div>
      </div>
      <div className={A.fade} style={{ position: 'absolute', left: 82, bottom: 70, display: 'flex', gap: 40, fontFamily: body, fontWeight: 700, fontSize: 24, color: '#fff', ...dl(700) }}>
        <span>Durée : 1 jour (7 h)</span>
        <span>Classe virtuelle</span>
        <span style={{ color: C.aqua }}>{light ? 'Version light · sans exercices ni examen blanc' : 'MSGH300'}</span>
      </div>
    </Frame>
  );
};

// ─── Clé 1 · Avant de démarrer (règles de la classe virtuelle) ──────────────
const AvRow = ({ icon, why, what, i }: { icon: IbIcon; why: string; what: string; i: number }) => (
  <div className={A.left} style={{ position: 'absolute', left: 171, top: 190 + i * 142, display: 'flex', alignItems: 'center', gap: 28, ...dl(300 + i * 120) }}>
    <LineIcon name={icon} size={92} />
    <div style={{ fontSize: 32, lineHeight: 1.3 }}>
      <div style={{ color: '#fff' }}>{why}</div>
      <div style={{ color: C.aqua, fontWeight: 700 }}>{what}</div>
    </div>
  </div>
);

const OP_Avant: Page = () => (
  <Frame mod={0} chrome={false}>
    <div className={A.fade} style={{ position: 'absolute', left: 84, top: 79, width: 1037, height: 972, background: C.rasp }} />
    <AvRow i={0} icon="webcam" why="Caméra allumée si possible" what="on garde le lien, même à distance" />
    <AvRow i={1} icon="micro" why="Micro coupé hors des échanges" what="ouvrez-le pour parler, à tout moment" />
    <AvRow i={2} icon="bulles" why="Les questions se posent au micro" what="le Chat sert aux liens et aux fichiers" />
    <AvRow i={3} icon="tableau" why="Deux écrans, c’est l’idéal" what="la formation d’un côté, VS Code de l’autre" />
    <AvRow i={4} icon="chrono" why="Des pauses réelles, à heure fixe" what="loin de l’écran : on en a besoin" />
    <div className={A.in} style={{ position: 'absolute', left: 1185, top: 178, ...dl(150) }}>
      <h1 style={{ margin: 0, fontFamily: body, fontWeight: 700, fontSize: 58, lineHeight: 1.1, color: C.ink }}>Avant de démarrer</h1>
      <div style={{ marginTop: 10, fontSize: 28, color: C.soft }}>Une classe virtuelle qui fonctionne</div>
    </div>
    <Photo id="poste" x={1030} y={382} w={806} h={538} shadow cls={A.right} style={dl(400)} />
  </Frame>
);

// ─── Clé 1 · Informations pratiques ─────────────────────────────────────────
const InfoCol = ({ icon, title, d, children }: { icon: IbIcon; title: string; d: number; children: ReactNode }) => (
  <div className={A.in} style={{ boxSizing: 'border-box', height: 560, padding: '34px 34px 30px', background: C.card, boxShadow: `${SHADOW}, inset 0 6px 0 ${C.rasp}`, ...dl(d) }}>
    <LineIcon name={icon} size={72} color={C.rasp} />
    <div style={{ marginTop: 18, fontFamily: body, fontWeight: 700, fontSize: 34, color: C.ink }}>{title}</div>
    <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 14, fontSize: 26, lineHeight: 1.4, color: C.soft }}>{children}</div>
  </div>
);

const OP_Infos: Page = () => (
  <Frame mod={0} label="Ouverture · Informations pratiques">
    <Title>Votre journée, côté pratique</Title>
    <div style={{ position: 'absolute', left: 120, top: 250, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28 }}>
      <InfoCol icon="sablier" title="Horaires" d={100}>
        <div>
          <strong style={{ color: C.ink }}>9 h – 13 h</strong> puis <strong style={{ color: C.ink }}>14 h – 17 h</strong>
        </div>
        <div>Pauses vers 10 h 40 et 15 h 30</div>
        <div>Déjeuner de 13 h à 14 h</div>
      </InfoCol>
      <InfoCol icon="document" title="Émargement" d={200}>
        <div>Une signature électronique par demi-journée.</div>
        <div>Le lien arrive dans quelques instants : signez dès réception.</div>
      </InfoCol>
      <InfoCol icon="puzzle" title="Vos ressources" d={300}>
        <div>
          <SelonT
            own={<>Bouton <strong style={{ color: C.ink }}>Labs</strong> : guide des labs (PDF) et dépôt Covoit.</>}
            go={<>Vos <strong style={{ color: C.ink }}>labs officiels GoDeploy</strong> : le code d’accès arrive dans le Chat.</>}
          />
        </div>
        <div>
          Après la journée, bouton <strong style={{ color: C.ink }}>Bonus</strong> : la fiche de révision GH-300.
        </div>
      </InfoCol>
      <InfoCol icon="micro" title="Vos données" d={400}>
        <div>Une question sur vos données personnelles ?</div>
        <div style={{ fontFamily: mono, fontSize: 23, color: C.ink, wordBreak: 'break-all' }}>ib.dpo@ib.cegos.fr</div>
        <div>Le délégué à la protection des données d’ib Cegos vous répond.</div>
      </InfoCol>
    </div>
    <Callout tone="teal" icon="alert" title="Ce qu’il vous faut aujourd’hui" size={25} cls={A.in} style={{ position: 'absolute', left: 120, top: 850, width: 1680, ...dl(600) }}>
      <SelonT
        own="VS Code, l’extension GitHub Copilot, un compte GitHub (l’offre Copilot Free suffit) et Node.js 22 ou plus. On vérifie tout ensemble dans quelques minutes."
        go="Un navigateur récent, votre compte GitHub personnel avec Copilot activé, et votre code d’accès GoDeploy. Les labs tournent dans GitHub Codespaces : rien à installer."
      />
    </Callout>
  </Frame>
);

// ─── Clé 1 · Le formateur ───────────────────────────────────────────────────
const TrainerStat = ({ to, prefix, suffix, label, d }: { to: number; prefix?: string; suffix?: string; label: ReactNode; d: number }) => (
  <div className={A.pop} style={{ boxSizing: 'border-box', height: 150, padding: '20px 20px', background: C.card, boxShadow: `${SHADOW}, inset 0 6px 0 ${C.rasp}`, ...dl(d) }}>
    <div style={{ fontFamily: body, fontWeight: 700, fontSize: 46, lineHeight: 1.05, color: C.rasp, whiteSpace: 'nowrap' }}>
      <CountUp to={to} prefix={prefix} suffix={suffix} delay={d} />
    </div>
    <div style={{ marginTop: 8, fontSize: 20, lineHeight: 1.3, color: C.soft }}>{label}</div>
  </div>
);

const TrainerRole = ({ icon, d, children }: { icon: IconName; d: number; children: ReactNode }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'center', gap: 18, ...dl(d) }}>
    <IconTile name={icon} tone="rasp" size={56} />
    <span style={{ fontSize: 25, lineHeight: 1.3, color: C.ink }}>{children}</span>
  </div>
);

const OP_Formateur: Page = () => (
  <Frame mod={0} label="Ouverture · Votre formateur">
    <Portrait x={160} y={260} w={320} />
    <div className={A.fade} style={{ position: 'absolute', left: 140, top: 690, width: 560, display: 'flex', flexDirection: 'column', gap: 14, ...dl(900) }}>
      {(
        [
          ['mail', 'houssemeddine.lassoued@gmail.com'],
          ['user', 'linkedin.com/in/houssemeddinelassoued'],
          ['code', 'github.com/houssemeddinelassoued'],
        ] as [IconName, string][]
      ).map(([ic, t]) => (
        <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 14, fontFamily: mono, fontSize: 19, color: C.soft }}>
          <Icon name={ic} size={26} color={C.rasp} />
          <span>{t}</span>
        </div>
      ))}
    </div>
    <div style={{ position: 'absolute', left: 720, top: 170, width: 1080 }}>
      <Eyebrow cls={A.in}>Votre formateur</Eyebrow>
      <div className={A.in} style={{ marginTop: 10, fontFamily: display, fontWeight: 400, fontSize: 68, lineHeight: 1.05, color: C.ink, ...dl(100) }}>
        {AUTHOR}
      </div>
      <div className={A.in} style={{ marginTop: 10, fontSize: 30, fontWeight: 700, color: C.rasp, ...dl(200) }}>
        Expert IA et ingénierie logicielle · formateur professionnel
      </div>
      <div className={A.grow} style={{ marginTop: 26, height: 3, width: 1080, background: C.rule, ...dl(300) }} />
      <div style={{ marginTop: 26, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
        <TrainerStat to={18} suffix=" ans" label="d’expérience en développement" d={400} />
        <TrainerStat to={8} suffix=" ans" label="de formation professionnelle" d={500} />
        <TrainerStat to={250} suffix="+" label="formations assurées" d={600} />
        <TrainerStat to={60} suffix="+" label="entreprises" d={700} />
        <TrainerStat to={3000} prefix="≈ " label="participants" d={800} />
      </div>
      <div style={{ marginTop: 30, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px 24px' }}>
        <TrainerRole icon="code" d={900}>
          Développeur senior, utilisateur quotidien de Copilot
        </TrainerRole>
        <TrainerRole icon="brain" d={980}>
          Ingénieur IT et doctorant en IA
        </TrainerRole>
        <TrainerRole icon="book" d={1060}>
          Chercheur et enseignant universitaire
        </TrainerRole>
        <TrainerRole icon="org" d={1140}>
          CEO de National Quantum (IT et IA)
        </TrainerRole>
      </div>
    </div>
  </Frame>
);

// ─── Clé 2 · Règles du jeu ──────────────────────────────────────────────────
const RuleCard = ({ icon, title, d, children }: { icon: IconName; title: string; d: number; children: ReactNode }) => (
  <Card icon={icon} title={title} size={24} pad={28} cls={A.in} style={{ height: '100%', ...dl(d) }}>
    {children}
  </Card>
);

const OP_Regles: Page = () => (
  <Frame mod={0} label="Ouverture · Les règles du jeu">
    <Title>Comment on travaille aujourd’hui</Title>
    <Lede>Ce qu’on attend de vous, et ce que vous pouvez attendre de la journée.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28, height: 360 }}>
      <RuleCard icon="mic" title="Participer" d={100}>
        Interrompez-moi : une question au micro aide tout le monde. Votez à voix haute aux questions. Pas de question bête : à l’examen, elle vaut un point.
      </RuleCard>
      <RuleCard icon="code" title="Pratiquer" d={220}>
        Des démos, puis <strong>4 labs individuels</strong>
        <SelonT own=" sur votre poste" go=" officiels GoDeploy" />, guidés pas à pas, avec un minuteur. Point d’étape régulier : « Où en êtes-vous ? »
      </RuleCard>
      <RuleCard icon="target" title="S’évaluer" d={340}>
        En fin de journée, un <strong>examen blanc de 50 questions</strong>. Votre score reste pour vous : il vous dit quoi réviser.
      </RuleCard>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 700, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, ...dl(500) }}>
      <Callout tone="teal" icon="users" title="Restitutions" size={24}>
        Deux ou trois volontaires partagent leur écran après chaque lab. Jamais tout le groupe.
      </Callout>
      <Callout tone="yellow" icon="flag" title="Évaluation de la formation" size={24}>
        Une évaluation à chaud ib Cegos en fin de journée : votre avis améliore la session suivante.
      </Callout>
    </div>
  </Frame>
);

// ─── Clé 3 · Tour de table (layout « Avant de commencer ») ──────────────────
const TourRow = ({ icon, text, sub, i }: { icon: IbIcon; text: string; sub: string; i: number }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'center', gap: 26, ...dl(300 + i * 110) }}>
    <LineIcon name={icon} size={70} />
    <div>
      <div style={{ fontSize: 32, color: '#fff', lineHeight: 1.2 }}>{text}</div>
      <div style={{ fontSize: 24, color: C.aqua, fontWeight: 700, lineHeight: 1.3 }}>{sub}</div>
    </div>
  </div>
);

const OP_Tour: Page = () => (
  <Frame mod={0} chrome={false}>
    <Photo id="groupe" x={174} y={0} w={512} h={765} dark={0.25} cls={A.fade} />
    <div className={A.fade} style={{ position: 'absolute', left: 626, top: 82, width: 836, height: 998, background: C.rasp, ...dl(150) }} />
    <div style={{ position: 'absolute', left: 700, top: 150, width: 720, display: 'flex', flexDirection: 'column', gap: 40 }}>
      <TourRow i={0} icon="cavalier" text="Votre prénom et votre rôle" sub="développeur, lead, admin, autre…" />
      <TourRow i={1} icon="carnet" text="Copilot et vous, aujourd’hui" sub="jamais, de temps en temps, tous les jours" />
      <TourRow i={2} icon="puzzle" text="Votre langage principal" sub="on adaptera les exemples" />
      <TourRow i={3} icon="cible" text="Votre attente pour la journée" sub="une seule, la plus importante" />
      <TourRow i={4} icon="sablier" text="Votre date d’examen" sub="déjà fixée, ou pas encore" />
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 86, top: 830, display: 'flex', alignItems: 'flex-end', gap: 22, ...dl(250) }}>
      <LineIcon name="cible" size={64} color={C.rasp} />
      <h1 style={{ margin: 0, fontFamily: display, fontWeight: 400, fontSize: 58, lineHeight: 1.1, color: C.ink }}>
        Faisons
        <br />
        connaissance
      </h1>
    </div>
    <div style={{ position: 'absolute', right: 58, top: 60 }}>
      <Logo width={170} />
    </div>
    <div style={{ position: 'absolute', left: 1500, top: 300, width: 380 }}>
      <Eyebrow cls={A.in} size={18} style={dl(500)}>
        Copilot au quotidien
      </Eyebrow>
      <Poll cls={A.in} style={{ marginTop: 14, ...dl(600) }}>
        <PollRow id="jamais" label="1 · Jamais" tone="grey" />
        <PollRow id="parfois" label="2 · Parfois" tone="teal" />
        <PollRow id="souvent" label="3 · Tous les jours" tone="rasp" />
        <PollRow id="admin" label="4 · Je l’administre" tone="violet" />
      </Poll>
      <Timer id="op-tour" minutes={10} label="Tour de table" compact cls={A.in} style={{ marginTop: 22, ...dl(700) }} />
    </div>
  </Frame>
);

// ─── Clé 4 · Objectifs pédagogiques ─────────────────────────────────────────
const ObjCard = ({ n, verb, situation, d }: { n: number; verb: ReactNode; situation: ReactNode; d: number }) => (
  <div className={A.in} style={{ boxSizing: 'border-box', height: 268, padding: '26px 28px', background: C.card, boxShadow: `${SHADOW}, inset 0 6px 0 ${modC(n)}`, display: 'flex', flexDirection: 'column', ...dl(d) }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <Num n={n} size={44} />
      <Tag tone="grey" size={18}>
        Module {n} · {MOD_WEIGHT[n]}
      </Tag>
    </div>
    <div style={{ marginTop: 16, fontSize: 28, fontWeight: 700, lineHeight: 1.25, color: C.ink }}>{verb}</div>
    <div style={{ marginTop: 'auto', fontSize: 22, lineHeight: 1.4, color: C.muted }}>{situation}</div>
  </div>
);

const OP_Objectifs: Page = () => (
  <Frame mod={0} label="Ouverture · Objectifs pédagogiques">
    <Title>À la fin de la journée, vous saurez…</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
      <ObjCard n={1} d={100} verb="Utiliser Copilot de façon responsable" situation="Repérer une suggestion risquée avant de l’accepter." />
      <ObjCard n={2} d={180} verb="Expliquer comment Copilot traite vos données" situation="Répondre à votre RSSI : où part le code, qui le garde ?" />
      <ObjCard n={3} d={260} verb="Utiliser toutes ses fonctionnalités, de l’IDE au CLI" situation="Choisir entre inline, Ask, Plan, Agent ou CLI selon la tâche." />
      <ObjCard n={4} d={340} verb="Écrire des prompts et fournir le bon contexte" situation="Obtenir le bon format du premier coup, avec un exemple." />
      <ObjCard n={5} d={420} verb="Générer du code, des tests et des correctifs de sécurité" situation="Couvrir les cas limites d’une fonction en 5 minutes." />
      <ObjCard n={6} d={500} verb="Configurer exclusions, filtres et garde-fous" situation="Exclure les fichiers sensibles, filtrer le code public." />
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 830, width: 1680, display: 'flex', alignItems: 'center', gap: 20, fontSize: 26, color: C.soft, ...dl(700) }}>
      <Icon name="target" size={34} color={C.rasp} />
      <span>
        Chaque objectif correspond à un domaine officiel de l’examen. Vos attentes du tour de table s’y rattachent : on les reprend au fil des modules.
      </span>
    </div>
  </Frame>
);

// ─── Clé 4 · L'examen GH-300 ────────────────────────────────────────────────
const ExamFact = ({ value, label, sub, d }: { value: ReactNode; label: string; sub: string; d: number }) => (
  <div className={A.pop} style={{ boxSizing: 'border-box', height: 250, padding: '26px 28px', background: C.card, boxShadow: `${SHADOW}, inset 0 6px 0 ${C.rasp}`, ...dl(d) }}>
    <div style={{ fontFamily: display, fontSize: 84, lineHeight: 1, color: C.rasp, whiteSpace: 'nowrap' }}>{value}</div>
    <div style={{ marginTop: 14, fontSize: 27, fontWeight: 700, color: C.ink }}>{label}</div>
    <div style={{ marginTop: 6, fontSize: 21, lineHeight: 1.35, color: C.muted }}>{sub}</div>
  </div>
);

const OP_Examen: Page = () => (
  <Frame mod={0} label="Ouverture · L’examen">
    <Title>L’examen GH-300 en un coup d’œil</Title>
    <Lede>Certification Microsoft « GitHub Copilot », niveau intermédiaire, pour développeurs, DevOps et managers techniques.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 26 }}>
      <ExamFact d={100} value={<CountUp to={100} suffix=" min" />} label="Pour tout l’examen" sub="QCM et éléments interactifs possibles" />
      <ExamFact d={220} value={<CountUp to={700} />} label="Score pour réussir" sub="sur une échelle de 1 000" />
      <ExamFact d={340} value="+30 min" label="Si vous n’êtes pas à l’aise en anglais" sub="Pas de version française : demandez ce temps à l’inscription" />
      <ExamFact d={460} value="1 an" label="Validité" sub="Renouvellement gratuit en ligne sur Microsoft Learn" />
    </div>
    <div style={{ position: 'absolute', left: 120, top: 610, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
      <Card icon="monitor" title="Surveillé, en ligne ou en centre" size={24} pad={26} cls={A.in} style={dl(600)}>
        Inscription par Pearson VUE depuis votre profil Microsoft Learn. Langues : anglais, espagnol, portugais (Brésil), coréen, japonais.
      </Card>
      <Card icon="book" title="Questions surtout sur les fonctions disponibles" size={24} pad={26} cls={A.in} style={dl(700)}>
        Les fonctions en préversion n’apparaissent que si elles sont très utilisées. Nouvelle tentative possible 24 h après un échec.
      </Card>
    </div>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 920, ...dl(900) }}>
      Sources : page de la certification et guide d’étude Microsoft Learn (compétences au 7 août 2026). Revérifiez avant chaque session.
    </Verified>
  </Frame>
);

// ─── Clé 4/6 · Les 6 domaines (barres animées, cliquables) ──────────────────
const DOMAINS: { n: number; lo: number; hi: number; name: string; obj: string[] }[] = [
  { n: 3, lo: 25, hi: 30, name: 'Utiliser les fonctionnalités de Copilot', obj: ['IDE : inline, chat, CLI, mode Agent', 'Copilot CLI : installation, sessions, scripts', 'Agent, Edits, MCP, sessions, sous-agents', 'Revue de code, Spaces, Spark, résumés de PR', 'Politiques d’organisation, journal d’audit, API REST'] },
  { n: 1, lo: 15, hi: 20, name: 'Utiliser Copilot de façon responsable', obj: ['Risques et limites de l’IA générative', 'Usage éthique, dommages et parades', 'Valider la sortie, opérer Copilot avec soin'] },
  { n: 2, lo: 10, hi: 15, name: 'Données et architecture', obj: ['Flux, usage et partage des données', 'Construction du prompt, filtres du proxy', 'Cycle de vie d’une suggestion, limites des LLM'] },
  { n: 4, lo: 10, hi: 15, name: 'Prompt engineering et contexte', obj: ['Structure du prompt, détermination du contexte', 'Zero-shot et few-shot', 'Flux du prompt, historique du chat'] },
  { n: 5, lo: 10, hi: 15, name: 'Productivité, tests et sécurité', obj: ['Génération, refactoring, documentation', 'Données d’exemple, modernisation de code legacy', 'Tests, cas limites, sécurité et performance'] },
  { n: 6, lo: 10, hi: 15, name: 'Confidentialité, exclusions, garde-fous', obj: ['Exclusions de contenu, réglages de l’éditeur', 'Propriété et limites des sorties', 'Filtre du code public, dépannage'] },
];

const OP_Domaines: Page = () => {
  const [sel, setSel] = useState(3);
  const cur = DOMAINS.find((x) => x.n === sel) ?? DOMAINS[0];
  const SCALE = 26; // px per %
  return (
    <Frame mod={0} label="Ouverture · Les domaines de l’examen">
      <Title>Six domaines, pondérés</Title>
      <Lede>Cliquez un domaine pour voir ce que l’examen évalue.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 290, width: 1100, display: 'flex', flexDirection: 'column', gap: 18 }}>
        {DOMAINS.map((x, i) => {
          const on = x.n === sel;
          return (
            <button
              key={x.n}
              type="button"
              data-osd-interactive
              onClick={(e) => {
                e.currentTarget.blur();
                setSel(x.n);
              }}
              style={{ all: 'unset', cursor: 'pointer', display: 'block' }}
            >
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', fontSize: 25, color: on ? C.ink : C.soft, fontWeight: on ? 700 : 400 }}>
                <span>
                  M{x.n} · {x.name}
                </span>
                <span style={{ fontFamily: mono, fontSize: 21, color: on ? C.rasp : C.muted }}>
                  {x.lo}–{x.hi} %
                </span>
              </div>
              <div style={{ marginTop: 8, position: 'relative', height: 30, background: C.panel }}>
                <div className={A.grow} style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: x.lo * SCALE, background: on ? C.rasp : mix(C.rasp, 45), ...dl(200 + i * 110) }} />
                <div className={A.grow} style={{ position: 'absolute', left: x.lo * SCALE, top: 0, bottom: 0, width: (x.hi - x.lo) * SCALE, background: on ? C.aqua : mix(C.aqua, 55), ...dl(500 + i * 110) }} />
              </div>
            </button>
          );
        })}
      </div>
      <div key={sel} className={A.right} style={{ position: 'absolute', left: 1290, top: 290, width: 510, boxSizing: 'border-box', minHeight: 560, padding: '30px 32px', background: C.rasp, color: '#fff', animationDuration: '450ms' } as CSSProperties}>
        <div style={{ fontFamily: body, fontWeight: 700, fontSize: 22, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.aqua }}>
          Module {cur.n} · {cur.lo}–{cur.hi} %
        </div>
        <div style={{ marginTop: 10, fontFamily: display, fontSize: 38, lineHeight: 1.15 }}>{cur.name}</div>
        <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {cur.obj.map((o) => (
            <div key={o} style={{ display: 'flex', gap: 14, fontSize: 24, lineHeight: 1.35 }}>
              <Mark size={12} color={C.aqua} />
              <span style={{ marginTop: -6 }}>{o}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={A.fade} style={{ position: 'absolute', left: 120, top: 900, display: 'flex', alignItems: 'center', gap: 26, fontSize: 21, color: C.muted, ...dl(900) }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          <Mark size={16} color={C.rasp} /> poids minimal
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          <Mark size={16} color={C.aqua} /> fourchette haute
        </span>
        <span>Le domaine « fonctionnalités » pèse à lui seul plus d’un quart de l’examen.</span>
      </div>
    </Frame>
  );
};

// ─── Clé 5 · Première activité : vrai ou faux ? ─────────────────────────────
const VfFront = ({ n, children }: { n: number; children: ReactNode }) => (
  <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
    <Num n={n} size={46} />
    <div style={{ marginTop: 18, fontSize: 28, lineHeight: 1.35, color: C.ink }}>{children}</div>
    <div style={{ marginTop: 'auto', fontSize: 20, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: C.rasp }}>Vrai ou faux ?</div>
  </div>
);
const VfBack = ({ ok, children }: { ok: boolean; children: ReactNode }) => (
  <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div style={{ fontFamily: display, fontSize: 52, color: ok ? C.green : C.coral }}>{ok ? 'Vrai' : 'Faux'}</div>
    <div style={{ marginTop: 14, fontSize: 24, lineHeight: 1.4, color: C.ink }}>{children}</div>
  </div>
);

const OP_Question: Page = () => (
  <Frame mod={0} label="Ouverture · Pour se lancer" kind="exercice" beats={4}>
    <Title>Vrai ou faux ? Votez à voix haute</Title>
    <Lede>Annoncez « vrai » ou « faux » pour chaque carte, puis je la retourne.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 26 }}>
      <FlipCard w={400} h={520} flipAt={1} backTone="coral" cls={A.in} style={dl(100)}
        front={<VfFront n={1}>Les suggestions inline consomment des crédits IA.</VfFront>}
        back={<VfBack ok={false}>Complétions et suggestions de modification (NES) ne consomment pas de crédits. Le chat et les agents, si.</VfBack>}
      />
      <FlipCard w={400} h={520} flipAt={2} backTone="green" cls={A.in} style={dl(200)}
        front={<VfFront n={2}>Le développeur reste responsable du code qu’il accepte.</VfFront>}
        back={<VfBack ok>Copilot propose, vous décidez. Relire, tester et assumer le code fait partie du métier.</VfBack>}
      />
      <FlipCard w={400} h={520} flipAt={3} backTone="coral" cls={A.in} style={dl(300)}
        front={<VfFront n={3}>Copilot connaît la dernière version de toutes vos bibliothèques.</VfFront>}
        back={<VfBack ok={false}>Un modèle a une date de coupure : il peut proposer une API obsolète, voire inventée.</VfBack>}
      />
      <FlipCard w={400} h={520} flipAt={4} backTone="green" cls={A.in} style={dl(400)}
        front={<VfFront n={4}>On peut lancer Copilot depuis un terminal, sans IDE.</VfFront>}
        back={<VfBack ok>Copilot CLI est un agent dans le terminal : il lit, modifie et exécute, avec votre accord.</VfBack>}
      />
    </div>
  </Frame>
);

// ─── Clé 6 · Le parcours de la journée ──────────────────────────────────────
type Slot = { from: string; to: string; mod: number | null; label: string; lab?: string; pause?: boolean };
const SLOTS: Slot[] = [
  { from: '9:00', to: '9:35', mod: 0, label: 'Ouverture' },
  { from: '9:35', to: '10:05', mod: 1, label: 'IA responsable' },
  { from: '10:05', to: '10:40', mod: 2, label: 'Données' },
  { from: '10:40', to: '10:55', mod: null, label: 'Pause', pause: true },
  { from: '10:55', to: '13:00', mod: 3, label: 'Fonctionnalités', lab: 'Labs 1 et 2' },
  { from: '13:00', to: '14:00', mod: null, label: 'Déjeuner', pause: true },
  { from: '14:00', to: '14:40', mod: 4, label: 'Prompts', lab: 'Lab 3' },
  { from: '14:40', to: '15:30', mod: 5, label: 'Tests, sécurité', lab: 'Lab 4' },
  { from: '15:30', to: '15:40', mod: null, label: 'Pause', pause: true },
  { from: '15:40', to: '16:05', mod: 6, label: 'Garde-fous' },
  { from: '16:05', to: '16:50', mod: 7, label: 'Examen blanc' },
  { from: '16:50', to: '17:00', mod: 9, label: 'Clôture' },
];
const mins = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

const OP_Parcours: Page = () => {
  const X0 = 120;
  const W = 1680;
  const t0 = mins('9:00');
  const span = mins('17:00') - t0;
  const px = (t: string) => X0 + ((mins(t) - t0) / span) * W;
  return (
    <Frame mod={0} label="Ouverture · Le parcours">
      <Title>Votre parcours de la journée</Title>
      <Lede>Six modules, un par domaine de l’examen, quatre labs et un examen blanc pour finir.</Lede>
      <div style={{ position: 'absolute', left: 0, top: 330, width: 1920, height: 400 }}>
        {SLOTS.map((s, i) => {
          const x = px(s.from);
          const w = px(s.to) - x;
          const tall = !s.pause;
          return (
            <div key={s.from} className={A.growY} style={{ position: 'absolute', left: x + 2, top: tall ? 60 : 130, width: w - 4, height: tall ? 200 : 60, background: s.pause ? C.panel : s.mod === 7 ? C.deep : s.mod === 0 || s.mod === 9 ? C.soft : modC(s.mod ?? 0), ...dl(150 + i * 80) }}>
              {w > 70 ? (
                <div className={A.fade} style={{ position: 'absolute', left: 12, right: 8, top: tall ? 14 : 14, color: s.pause ? C.muted : '#fff', fontSize: w > 150 ? 23 : 18, lineHeight: 1.2, fontWeight: 700, ...dl(600 + i * 80) }}>
                  {s.mod && s.mod >= 1 && s.mod <= 7 ? <div style={{ fontFamily: mono, fontSize: 17, opacity: 0.85 }}>M{s.mod}</div> : null}
                  {s.label}
                </div>
              ) : null}
              {s.lab ? (
                <div className={A.pop} style={{ position: 'absolute', left: 10, bottom: 12, padding: '3px 10px', background: C.yellow, color: C.ink, fontSize: 17, fontWeight: 700, whiteSpace: 'nowrap', ...dl(1100 + i * 60) }}>
                  {s.lab}
                </div>
              ) : null}
            </div>
          );
        })}
        {['9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'].map((t, i) => (
          <div key={t} className={A.fade} style={{ position: 'absolute', left: px(t) - 40, width: 80, top: 290, textAlign: 'center', fontFamily: mono, fontSize: 20, color: C.muted, ...dl(300 + i * 40) }}>
            {t.replace(':', ' h ').replace(' h 00', ' h')}
          </div>
        ))}
        <div className={A.grow} style={{ position: 'absolute', left: X0, top: 275, width: W, height: 2, background: C.rule, ...dl(200) }} />
      </div>
      <div style={{ position: 'absolute', left: 120, top: 760, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
        <Callout tone="teal" icon="star" title="Temps fort du matin" size={23} cls={A.in} style={dl(1300)}>
          Le module 3 : un quart de l’examen, deux labs.
        </Callout>
        <Callout tone="yellow" icon="code" title="L’après-midi" size={23} cls={A.in} style={dl(1400)}>
          Prompts, tests et sécurité sur votre poste.
        </Callout>
        <Callout tone="violet" icon="target" title="Pour finir" size={23} cls={A.in} style={dl(1500)}>
          50 questions chronométrées, puis le corrigé commenté.
        </Callout>
      </div>
    </Frame>
  );
};

// ─── Les labs de la journée : Covoit (4 labs) ou carte des 11 labs GoDeploy ──
type LabRow = { n: string; title: string; where: string };
const LabCol = ({ head, tone, icon, rows, delay }: { head: string; tone: Tone; icon: IconName; rows: LabRow[]; delay: number }) => (
  <Card tone={tone} icon={icon} title={head} size={23} pad={26} cls={A.in} style={{ height: '100%', ...dl(delay) }}>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, marginTop: 10 }}>
      {rows.map((r, i) => (
        <div key={r.n} className={A.in} style={{ display: 'grid', gridTemplateColumns: '70px 1fr', columnGap: 18, alignItems: 'start', ...dl(delay + 150 + i * 90) }}>
          <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 28, color: T[tone].fg, background: T[tone].bg, textAlign: 'center', padding: '6px 0' }}>{r.n}</div>
          <div>
            <div style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.22, color: C.ink }}>{r.title}</div>
            <div style={{ fontSize: 22, lineHeight: 1.3, color: C.muted, marginTop: 4 }}>{r.where}</div>
          </div>
        </div>
      ))}
    </div>
  </Card>
);

const OwnLabs = () => (
  <Frame mod={0} label="Ouverture · Les labs">
    <Title>Vos labs de la journée</Title>
    <Lede>Quatre labs individuels sur Covoit, chacun sur son poste, chacun à la suite du module qui le prépare.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 30 }}>
      <LabCol
        head="Pendant la journée · dépôt Covoit"
        tone="teal"
        icon="code"
        delay={200}
        rows={[
          { n: 'L1', title: 'Copilot dans l’IDE', where: 'Module 3 · 25 min · suggestions, Chat, /fix, #codebase' },
          { n: 'L2', title: 'Personnaliser, déléguer à l’agent, passer au terminal', where: 'Module 3 · 25 min · instructions, mode Agent, Copilot CLI' },
          { n: 'L3', title: 'Prompts : du vague au précis', where: 'Module 4 · 20 min · contexte, exemples, contraintes' },
          { n: 'L4', title: 'Tests, failles et code legacy', where: 'Module 5 · 30 min · tests, sécurité, modernisation' },
        ]}
      />
      <LabCol
        head="Après la journée"
        tone="violet"
        icon="book"
        delay={400}
        rows={[
          { n: '+', title: 'Les bonus de chaque lab', where: 'Dans le guide des labs (bouton Labs)' },
          { n: 'Q', title: 'La fiche de révision GH-300', where: 'Bouton Bonus · les 6 domaines de l’examen' },
        ]}
      />
    </div>
    <Callout tone="yellow" icon="star" title="Le guide des labs" size={22} cls={A.in} style={{ position: 'absolute', left: 120, top: 790, width: 1680, ...dl(700) }}>
      Une page par lab : objectif, étapes, indices, critères de réussite. Le lien est dans le Chat.
    </Callout>
  </Frame>
);

const GoLabs = () => (
  <Frame mod={0} label="Ouverture · Les 11 labs GoDeploy">
    <Title>Les 11 labs officiels GoDeploy</Title>
    <Lede>Cinq pendant les labs de la journée, trois en bonus si vous avancez vite, trois après la formation.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1680, display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr', gap: 28 }}>
      <LabCol
        head="Pendant la journée"
        tone="teal"
        icon="code"
        delay={200}
        rows={[
          { n: '01', title: 'Introduction to GitHub Copilot', where: 'Lab 1 · module 3' },
          { n: '06', title: 'Building applications with agent mode', where: 'Lab 2 · module 3' },
          { n: '03', title: 'Using advanced features, part 1', where: 'Lab 3 · module 4' },
          { n: '04', title: 'Using advanced features, part 2', where: 'Lab 3 · module 4, à la suite' },
          { n: '05', title: 'Develop unit tests using GitHub Copilot', where: 'Lab 4 · module 5 · C# et .NET 9' },
        ]}
      />
      <LabCol
        head="Bonus si vous avancez"
        tone="yellow"
        icon="star"
        delay={450}
        rows={[
          { n: '02', title: 'Introduction to Copilot Spaces', where: 'Après le lab 2 · contexte partagé' },
          { n: '08', title: 'Introduction to MCP Server', where: 'Après le lab 2 · outils de l’agent' },
          { n: '09', title: 'Code reviews and pull requests', where: 'Lab 4 si .NET manque · revue de code' },
        ]}
      />
      <LabCol
        head="Après la journée"
        tone="violet"
        icon="book"
        delay={700}
        rows={[
          { n: '07', title: 'Copilot cloud agent', where: 'Demande Copilot Pro ou plus' },
          { n: '10', title: 'Copilot with JavaScript', where: 'Portfolio JavaScript' },
          { n: '11', title: 'Copilot with Python', where: 'API Python' },
        ]}
      />
    </div>
  </Frame>
);
const OP_Labs: Page = () => <Selon fill own={<OwnLabs />} go={<GoLabs />} />;

// ─── Mise en route : vérifier l'environnement ───────────────────────────────
const OwnSetup = () => (
  <Frame mod={0} label="Ouverture · Mise en route" kind="exercice">
    <Title>Votre poste est-il prêt ?</Title>
    <Lede>Cinq minutes, chacun sur son poste. Le lien du dépôt est dans le Chat (bouton Labs).</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1000, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Do n={1}>
        <strong>VS Code à jour</strong>, puis l’icône Copilot en bas à droite : connectez-vous avec votre compte GitHub.
      </Do>
      <Do n={2}>
        Pas de licence ? Activez <strong>Copilot Free</strong> sur <Ic>github.com/settings/copilot</Ic> : c’est gratuit et suffit pour les labs.
      </Do>
      <Do n={3}>
        <strong>Node.js 22 ou plus</strong> : <Ic>node --version</Ic> dans un terminal.
      </Do>
      <Do n={4}>
        Récupérez Covoit : <strong>Use this template</strong> sur <Ic>github.com/houssemeddinelassoued/covoit-copilot</Ic>, ou le zip du bouton Labs. Puis <Ic>npm test</Ic>.
      </Do>
      <Do n={5}>
        Résultat attendu : <strong>tous les tests passent sauf un</strong>. Ce test rouge est voulu : on le corrige au lab 1.
      </Do>
    </div>
    <div style={{ position: 'absolute', left: 1200, top: 290, width: 600 }}>
      <Eyebrow cls={A.in} c={C.violet} style={dl(200)}>
        Où en êtes-vous ?
      </Eyebrow>
      <Hint cls={A.in} style={{ marginTop: 8, ...dl(260) }}>
        Répondez par le numéro de l’étape atteinte
      </Hint>
      <Poll cls={A.in} style={{ marginTop: 18, ...dl(360) }}>
        <PollRow id="s1" label="1 · Copilot connecté" tone="grey" />
        <PollRow id="s3" label="3 · Node.js vérifié" tone="teal" />
        <PollRow id="s5" label="5 · npm test lancé" tone="rasp" />
        <PollRow id="ko" label="Bloqué : je partage mon écran" tone="coral" />
      </Poll>
      <Timer id="op-setup" minutes={5} label="Mise en route" compact cls={A.in} style={{ marginTop: 22, ...dl(500) }} />
    </div>
  </Frame>
);

const GoSetup = () => (
  <Frame mod={0} label="Ouverture · Mise en route · labs GoDeploy" kind="exercice">
    <Title>Votre accès aux labs officiels est-il prêt ?</Title>
    <Lede>Cinq minutes, chacun sur son poste. Le lien du portail et votre code d’accès sont dans le Chat.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1000, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Do n={1}>
        Ouvrez le <strong>portail GoDeploy</strong> et saisissez votre <strong>code d’accès participant</strong>.
      </Do>
      <Do n={2}>
        Connectez-vous à <strong>votre compte GitHub personnel</strong> dans le même navigateur.
      </Do>
      <Do n={3}>
        Pas de licence ? Activez <strong>Copilot Free</strong> sur <Ic>github.com/settings/copilot</Ic>. Certains labs bonus demandent Pro.
      </Do>
      <Do n={4}>
        Dans GoDeploy, ouvrez le lab <strong>Introduction to GitHub Copilot</strong> : il part du dépôt <Ic>skills/getting-started-with-github-copilot</Ic>.
      </Do>
      <Do n={5}>
        <strong>Use this template</strong>, dépôt <strong>public</strong>, puis lancez le <strong>Codespace</strong>. Ne touchez pas aux workflows : ils valident vos étapes.
      </Do>
    </div>
    <div style={{ position: 'absolute', left: 1200, top: 290, width: 600 }}>
      <Eyebrow cls={A.in} c={C.violet} style={dl(200)}>
        Où en êtes-vous ?
      </Eyebrow>
      <Hint cls={A.in} style={{ marginTop: 8, ...dl(260) }}>
        Répondez par le numéro de l’étape atteinte
      </Hint>
      <Poll cls={A.in} style={{ marginTop: 18, ...dl(360) }}>
        <PollRow id="g1" label="1 · Portail GoDeploy ouvert" tone="grey" />
        <PollRow id="g3" label="3 · Copilot activé" tone="teal" />
        <PollRow id="g5" label="5 · Codespace lancé" tone="rasp" />
        <PollRow id="gko" label="Bloqué : je partage mon écran" tone="coral" />
      </Poll>
      <Timer id="op-setup" minutes={5} label="Mise en route" compact cls={A.in} style={{ marginTop: 22, ...dl(500) }} />
    </div>
  </Frame>
);
const OP_Setup: Page = () => <Selon fill own={<OwnSetup />} go={<GoSetup />} />;

// ─── Pauses (template « Pause » : full teal, stopwatch, return time) ────────
const PausePage = ({ back, label = 'Pause', minutes, id }: { back: string; label?: string; minutes: number; id: string }) => (
  <Frame mod={0} chrome={false} bg={C.rasp}>
    <Ribbon kind="wave" left={0} top={0} width={767} height={690} stroke={48} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 120, display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#fff' }}>
      <div className={A.pop}>
        <LineIcon name="chrono" size={160} color="#fff" />
      </div>
      <div className={A.in} style={{ marginTop: 30, fontFamily: body, fontWeight: 700, fontSize: 96, lineHeight: 1, ...dl(200) }}>
        {label}
      </div>
      <div className={A.in} style={{ marginTop: 26, fontFamily: body, fontWeight: 700, fontSize: 34, ...dl(320) }}>
        On se retrouve à : {back}
      </div>
      <div className={A.in} style={{ marginTop: 40, ...dl(450) }}>
        <Timer id={id} minutes={minutes} label={label} compact />
      </div>
    </div>
    <div style={{ position: 'absolute', right: 100, bottom: 45 }}>
      <Logo white width={253} />
    </div>
  </Frame>
);
const P_Pause1: Page = () => <PausePage back="10 h 55" minutes={15} id="pause-1" />;
const P_Dejeuner: Page = () => <PausePage back="14 h 00" label="Déjeuner" minutes={60} id="dejeuner" />;
const P_Pause2: Page = () => <PausePage back="15 h 40" minutes={10} id="pause-2" />;

// Inline code.
const Ic = ({ children }: { children: ReactNode }) => (
  <code style={{ fontFamily: mono, fontSize: '0.86em', padding: '1px 8px', background: C.panel, color: C.deep, whiteSpace: 'nowrap' }}>{children}</code>
);

// ═══ 10-m1 ═════════════════════════════════════════════════════════════

// ─── Module 1 · Utiliser GitHub Copilot de façon responsable (15–20 %) ───────

const M1_Section: Page = () => (
  <Section n={1} title="Utiliser Copilot de façon responsable" sub="Risques et limites de l’IA générative, principes éthiques, dommages et parades, validation de la sortie." dur="30 min">
    <SecItem n={1}>Les risques et les limites de l’IA générative</SecItem>
    <SecItem n={2}>Les six principes de l’IA responsable</SecItem>
    <SecItem n={3}>Dommages possibles et parades</SecItem>
    <SecItem n={4}>Valider la sortie, opérer Copilot avec soin</SecItem>
  </Section>
);

// ─── Risques et limites ─────────────────────────────────────────────────────
const RISKS: { icon: IconName; title: string; text: string; ex: string }[] = [
  { icon: 'alert', title: 'Hallucinations', text: 'Une réponse plausible mais fausse : fonction, option ou bibliothèque inventée.', ex: 'npm install express-validatorz' },
  { icon: 'shield', title: 'Code non sûr', text: 'Le modèle a appris sur du code public, failles comprises.', ex: '"SELECT … WHERE id = " + id' },
  { icon: 'calendar', title: 'Connaissances datées', text: 'Une date de coupure : API dépréciées, versions anciennes.', ex: 'request() au lieu de fetch()' },
  { icon: 'scale', title: 'Biais', text: 'Les biais des données d’entraînement se retrouvent dans les sorties.', ex: 'noms, exemples, cas oubliés' },
  { icon: 'book', title: 'Licences', text: 'Une suggestion peut reproduire du code public sous licence.', ex: 'bloc GPL recopié' },
  { icon: 'humanCheck', title: 'Sur-confiance', text: 'Le biais d’automatisation : on accepte sans lire parce que « ça marche ».', ex: 'Tab, Tab, Tab…' },
];

const M1_Risques: Page = () => {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Frame mod={1}>
      <Title>Ce que l’IA générative fait mal</Title>
      <Lede>Six risques à connaître pour l’examen… et pour votre code. Cliquez une carte pour un exemple.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 290, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
        {RISKS.map((r, i) => {
          const on = open === i;
          return (
            <button
              key={r.title}
              type="button"
              data-osd-interactive
              onClick={(e) => {
                e.currentTarget.blur();
                setOpen(on ? null : i);
              }}
              className={A.in}
              style={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', height: 300, padding: '28px 30px', background: on ? C.rasp : C.card, boxShadow: on ? 'none' : `${SHADOW}, inset 0 6px 0 ${C.rasp}`, display: 'flex', flexDirection: 'column', transition: 'background 250ms ease', ...dl(100 + i * 90) }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <Icon name={r.icon} size={40} color={on ? '#fff' : C.rasp} />
                <span style={{ fontFamily: body, fontWeight: 700, fontSize: 30, color: on ? '#fff' : C.ink }}>{r.title}</span>
              </div>
              <div style={{ marginTop: 14, fontSize: 24, lineHeight: 1.4, color: on ? '#fff' : C.soft }}>{r.text}</div>
              <div style={{ marginTop: 'auto', fontFamily: mono, fontSize: 20, color: on ? C.aqua : C.muted, opacity: on ? 1 : 0.0, transition: 'opacity 250ms ease' }}>{r.ex}</div>
            </button>
          );
        })}
      </div>
    </Frame>
  );
};

// ─── Les six principes de l'IA responsable (Microsoft) ──────────────────────
const PRINCIPLES: { id: string; name: string; icon: IconName; def: string; copilot: string }[] = [
  { id: 'equite', name: 'Équité', icon: 'scale', def: 'Traiter toutes les personnes de manière juste.', copilot: 'Relire les exemples et les données de test générés : variété des noms, des langues, des cas.' },
  { id: 'fiabilite', name: 'Fiabilité et sécurité', icon: 'shieldCheck', def: 'Fonctionner de façon fiable et sûre, y compris dans les cas imprévus.', copilot: 'Tests, revue de code et analyse statique avant toute fusion.' },
  { id: 'confidentialite', name: 'Confidentialité et sécurité', icon: 'lock', def: 'Protéger les données personnelles et résister aux attaques.', copilot: 'Exclusions de contenu, aucun secret dans un prompt, politiques d’organisation.' },
  { id: 'inclusion', name: 'Inclusion', icon: 'users', def: 'Servir et impliquer tout le monde.', copilot: 'Demander du code accessible : libellés, contraste, navigation au clavier.' },
  { id: 'transparence', name: 'Transparence', icon: 'eye', def: 'Rendre compréhensibles le fonctionnement et les limites.', copilot: 'Référencement du code public, mention de l’IA dans la PR quand l’équipe le demande.' },
  { id: 'responsabilite', name: 'Responsabilité', icon: 'humanCheck', def: 'Des personnes restent responsables du système.', copilot: 'Le développeur qui accepte et l’organisation qui livre répondent du code.' },
];

const M1_Principes: Page = () => (
  <Frame mod={1}>
    <Title>Les six principes de l’IA responsable</Title>
    <Lede>Le cadre de Microsoft, repris par le module « IA responsable » du parcours GH-300. Choisissez un principe.</Lede>
    <Tabs initial="equite" style={{ position: 'absolute', left: 120, top: 280, width: 1680 }}>
      <div className={A.in} style={{ display: 'flex', gap: 10 }}>
        {PRINCIPLES.map((p) => (
          <TabBtn key={p.id} id={p.id} icon={p.icon}>
            {p.name}
          </TabBtn>
        ))}
      </div>
      {PRINCIPLES.map((p) => (
        <TabPane key={p.id} id={p.id}>
          <div style={{ marginTop: 34, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30 }}>
            <div style={{ boxSizing: 'border-box', height: 420, padding: '36px 40px', background: C.rasp, color: '#fff', position: 'relative', overflow: 'hidden' }}>
              <Ribbon kind="curl" left={640} top={-40} width={180} height={260} stroke={22} anim={false} />
              <Icon name={p.icon} size={64} color={C.aqua} />
              <div style={{ marginTop: 22, fontFamily: display, fontSize: 52, lineHeight: 1.1 }}>{p.name}</div>
              <div style={{ marginTop: 18, fontSize: 30, lineHeight: 1.4 }}>{p.def}</div>
            </div>
            <div style={{ boxSizing: 'border-box', height: 420, padding: '36px 40px', background: C.panel }}>
              <Eyebrow>Avec Copilot, concrètement</Eyebrow>
              <div style={{ marginTop: 20, fontSize: 32, lineHeight: 1.45, color: C.ink }}>{p.copilot}</div>
            </div>
          </div>
        </TabPane>
      ))}
    </Tabs>
  </Frame>
);

// ─── Dommages et parades ────────────────────────────────────────────────────
const M1_Dommages: Page = () => (
  <Frame mod={1} beats={5}>
    <Title>Dommages possibles, parades concrètes</Title>
    <Lede>À l’examen, on vous demande souvent la meilleure parade à un risque donné.</Lede>
    <Table
      cls={A.in}
      style={{ position: 'absolute', left: 120, top: 280, width: 1680, ...dl(100) }}
      cols="0.9fr 1.3fr 1.5fr"
      size={24}
      hi={1}
      head={['Dommage', 'Exemple', 'Parade']}
      rows={[
        ['Faille de sécurité', 'Requête SQL construite par concaténation', 'Revue humaine, analyse de code (code scanning), tests'],
        ['Fuite de secret', 'Clé d’API écrite en dur dans le code', 'Secret scanning et protection au push, variables d’environnement'],
        ['Dépendance fictive', 'Paquet inventé… ou typosquatté', 'Vérifier l’existence, la réputation et la licence du paquet'],
        ['Problème de licence', 'Bloc recopié d’un dépôt public', 'Filtre « code public » sur Bloquer, ou référence et licence vérifiées'],
        ['Exclusion, biais', 'Validation qui rejette les noms à accent', 'Cas de test variés, revue avec un regard extérieur'],
      ]}
    />
  </Frame>
);

// ─── Valider la sortie : la boucle ──────────────────────────────────────────
const LOOP = [
  { n: 1, icon: 'sparkles' as IconName, t: 'Générer', s: 'Copilot propose' },
  { n: 2, icon: 'eye' as IconName, t: 'Comprendre', s: 'je lis chaque ligne' },
  { n: 3, icon: 'check' as IconName, t: 'Tester', s: 'tests, cas limites' },
  { n: 4, icon: 'users' as IconName, t: 'Faire relire', s: 'revue de code humaine' },
  { n: 5, icon: 'git' as IconName, t: 'Fusionner', s: 'et j’en réponds' },
];

const M1_Valider: Page = () => {
  const cx0 = 700;
  const cy0 = 600;
  const R = 270;
  const pts = LOOP.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / LOOP.length;
    return { x: cx0 + R * Math.cos(a), y: cy0 + R * Math.sin(a) };
  });
  return (
    <Frame mod={1} beats={5}>
      <Title>Valider la sortie : vous êtes le pilote</Title>
      <Lede w={1000}>Une suggestion n’est qu’une proposition. Elle compile ? Ça ne prouve rien.</Lede>
      <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
        <circle cx={cx0} cy={cy0} r={R} fill="none" stroke={C.rule} strokeWidth={6} />
        <circle cx={cx0} cy={cy0} r={R} fill="none" stroke={C.rasp} strokeWidth={6} pathLength={1} transform={`rotate(-90 ${cx0} ${cy0})`} className={A.draw} style={dl(300)} />
        <FlowDot path={`M ${cx0} ${cy0 - R} A ${R} ${R} 0 1 1 ${cx0 - 0.1} ${cy0 - R}`} dur={6} r={11} color={C.aqua} />
      </svg>
      {LOOP.map((l, i) => (
        <div key={l.t} className={i === 0 ? A.pop : b.pop(i)} style={{ position: 'absolute', left: pts[i].x - 110, top: pts[i].y - 70, width: 220, textAlign: 'center' }}>
          <div style={{ margin: '0 auto', width: 84, height: 84, background: i === 4 ? C.deep : C.rasp, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={l.icon} size={44} color="#fff" />
          </div>
          <div style={{ display: 'inline-block', marginTop: 8, padding: '4px 12px', background: '#fff' }}>
            <div style={{ fontSize: 27, fontWeight: 700, color: C.ink }}>{l.t}</div>
            <div style={{ fontSize: 21, color: C.muted }}>{l.s}</div>
          </div>
        </div>
      ))}
      <div style={{ position: 'absolute', left: 1180, top: 300, width: 620, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Callout tone="coral" icon="alert" title="Compile ≠ correct" size={24} cls={b.on(2)}>
          Un code peut être syntaxiquement juste et logiquement faux : c’est un bug algorithmique.
        </Callout>
        <Callout tone="teal" icon="users" title="La revue reste humaine" size={24} cls={b.on(4)}>
          L’IA n’a ni le contexte métier ni la responsabilité. La revue Copilot complète la revue humaine, sans la remplacer.
        </Callout>
        <Callout tone="violet" icon="flag" title="À l’examen" size={24} cls={b.on(5)}>
          Responsable du code déployé : le développeur qui l’a accepté et l’organisation qui le maintient. Jamais l’outil.
        </Callout>
      </div>
    </Frame>
  );
};

// ─── Opérer Copilot de façon responsable : check-list ───────────────────────
const M1_Operer: Page = () => (
  <Frame mod={1}>
    <Title>Opérer Copilot avec soin : votre check-list</Title>
    <Lede>Comptez pour vous combien de réflexes vous avez déjà. Je coche à l’écran pour illustrer.</Lede>
    <Checklist style={{ position: 'absolute', left: 120, top: 280, width: 1100, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <CheckItem id="lire">Je lis et je comprends une suggestion avant de l’accepter.</CheckItem>
      <CheckItem id="tests">Je fais passer les tests, et j’en ajoute pour le code généré.</CheckItem>
      <CheckItem id="secrets">Je ne colle jamais de secret, de mot de passe ou de donnée client dans un prompt.</CheckItem>
      <CheckItem id="paquets">Je vérifie qu’un paquet suggéré existe, est maintenu et a une licence compatible.</CheckItem>
      <CheckItem id="politiques">Je respecte les politiques de mon organisation (modèles, exclusions, code public).</CheckItem>
      <CheckItem id="feedback">Je signale les mauvaises réponses (pouce vers le bas) pour améliorer l’outil.</CheckItem>
    </Checklist>
    <div style={{ position: 'absolute', left: 1300, top: 280, width: 500 }}>
      <CheckScore
        max={6}
        label="Mes réflexes"
        levels={[
          { min: 0, text: 'On construit ces réflexes aujourd’hui.', tone: 'coral' },
          { min: 3, text: 'Bonne base : visez les six.', tone: 'yellow' },
          { min: 6, text: 'Pilote confirmé.', tone: 'green' },
        ]}
      />
    </div>
  </Frame>
);

// ─── Exercice : accepter ou pas ? ───────────────────────────────────────────
const SugFront = ({ n, title, children }: { n: number; title: string; children: ReactNode }) => (
  <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <Num n={n} size={42} />
      <span style={{ fontSize: 25, fontWeight: 700, color: C.ink }}>{title}</span>
    </div>
    <div style={{ marginTop: 16, flex: 1, background: '#F7FAFA', boxShadow: `inset 0 0 0 1.5px ${C.rule}`, padding: '14px 18px', fontFamily: mono, fontSize: 19, lineHeight: 1.55, whiteSpace: 'pre', color: C.ink }}>{children}</div>
    <div style={{ marginTop: 14, fontSize: 20, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: C.rasp }}>Accepter, modifier ou refuser ?</div>
  </div>
);
const SugBack = ({ verdict, ok, children }: { verdict: string; ok: boolean; children: ReactNode }) => (
  <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div style={{ fontFamily: display, fontSize: 46, color: ok ? C.green : C.coral }}>{verdict}</div>
    <div style={{ marginTop: 14, fontSize: 23, lineHeight: 1.45, color: C.ink }}>{children}</div>
  </div>
);

const M1_Exo: Page = () => (
  <Frame mod={1} kind="exercice" beats={3}>
    <Title>Accepter, modifier ou refuser ?</Title>
    <Lede>Trois suggestions reçues dans Covoit. Votez à voix haute pour chacune, puis je retourne la carte.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 280, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
      <FlipCard w={542} h={600} flipAt={1} backTone="coral" cls={A.in} style={dl(100)}
        front={
          <SugFront n={1} title="Connexion à l’API cartes">
            {`const cle = "sk_live_9f2c41aa";\nconst carte = await fetch(\n  \`\${URL}?key=\${cle}\`\n);`}
          </SugFront>
        }
        back={
          <SugBack verdict="Refuser" ok={false}>
            Un secret écrit en dur finit dans l’historique Git. Lire la clé dans une variable d’environnement, et activer la protection au push.
          </SugBack>
        }
      />
      <FlipCard w={542} h={600} flipAt={2} backTone="yellow" cls={A.in} style={dl(200)}
        front={
          <SugFront n={2} title="Valider un e-mail">
            {`import validator from\n  "email-validator-pro";\n\nvalidator.check(email);`}
          </SugFront>
        }
        back={
          <SugBack verdict="Vérifier d’abord" ok={false}>
            Ce paquet existe-t-il vraiment ? Qui le maintient, sous quelle licence ? Un paquet halluciné peut être réservé par un attaquant.
          </SugBack>
        }
      />
      <FlipCard w={542} h={600} flipAt={3} backTone="green" cls={A.in} style={dl(300)}
        front={
          <SugFront n={3} title="Prix par passager">
            {`// arrondi au centime\nreturn Math.round(\n  (total / places) * 100\n) / 100;`}
          </SugFront>
        }
        back={
          <SugBack verdict="Accepter… et tester" ok>
            Lisible et conforme au commentaire. Mais que se passe-t-il si places vaut 0 ? Ajoutez ce cas de test : c’est le lab 1.
          </SugBack>
        }
      />
    </div>
  </Frame>
);

// ─── Synthèse ───────────────────────────────────────────────────────────────
const M1_Synth: Page = () => (
  <SynthPage mod={1} title="Module 1 · Ce qu’il faut retenir" poste={<>Avant d’accepter : lire, tester, vérifier les paquets. Jamais de secret dans un prompt.</>}>
    <SynthRow n={1} tone="rasp" d={100}>
      Hallucination = réponse plausible mais fausse. Biais d’automatisation = trop faire confiance.
    </SynthRow>
    <SynthRow n={2} tone="rasp" d={200}>
      Six principes : équité, fiabilité et sécurité, confidentialité, inclusion, transparence, responsabilité.
    </SynthRow>
    <SynthRow n={3} tone="rasp" d={300}>
      Chaque dommage a sa parade : revue, tests, scans, filtre du code public.
    </SynthRow>
    <SynthRow n={4} tone="rasp" d={400}>
      La responsabilité reste humaine : le développeur et son organisation.
    </SynthRow>
  </SynthPage>
);

// ═══ 20-m2 ═════════════════════════════════════════════════════════════

// ─── Module 2 · Données et architecture de GitHub Copilot (10–15 %) ──────────

const M2_Section: Page = () => (
  <Section n={2} title="Données et architecture de Copilot" sub="Le chemin d’une suggestion, de votre frappe jusqu’à l’écran : construction du prompt, filtres, modèle, post-traitement, données." dur="35 min">
    <SecItem n={1}>Le cycle de vie d’une suggestion</SecItem>
    <SecItem n={2}>Comment le contexte est déterminé</SecItem>
    <SecItem n={3}>Filtres du proxy et post-traitement</SecItem>
    <SecItem n={4}>Usage, flux et conservation des données</SecItem>
    <SecItem n={5}>Les limites des LLM et de Copilot</SecItem>
  </Section>
);

// ─── Cycle de vie d'une suggestion (7 étapes, animé) ────────────────────────
const CYCLE: { icon: IconName; t: string; s: string; where: 'ide' | 'gh' | 'llm' }[] = [
  { icon: 'keyboard', t: 'Contexte collecté', s: 'avant et après le curseur, onglets, langage', where: 'ide' },
  { icon: 'lock', t: 'Prompt envoyé (TLS)', s: 'au proxy Copilot de GitHub', where: 'ide' },
  { icon: 'filter', t: 'Filtres d’entrée', s: 'langage toxique, hors sujet, tentative de détournement', where: 'gh' },
  { icon: 'brain', t: 'Génération', s: 'le modèle prédit la suite, token par token', where: 'llm' },
  { icon: 'shieldCheck', t: 'Post-traitement', s: 'toxicité, failles courantes, code public', where: 'gh' },
  { icon: 'sparkles', t: 'Suggestion affichée', s: 'texte grisé ou réponse du chat', where: 'ide' },
  { icon: 'thumbUp', t: 'Votre décision', s: 'accepter, modifier, rejeter : et ça recommence', where: 'ide' },
];
const WHERE = { ide: { label: 'Votre IDE', c: C.rasp }, gh: { label: 'Service GitHub Copilot', c: C.teal }, llm: { label: 'Modèle (LLM)', c: C.deep } };

const M2_Cycle: Page = () => {
  const X = (i: number) => 120 + i * 245;
  return (
    <Frame mod={2} beats={7}>
      <Title>Le cycle de vie d’une suggestion</Title>
      <Lede>Quelques centaines de millisecondes pour une suggestion inline. Sept étapes, la dernière vous appartient.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 280, display: 'flex', gap: 30 }}>
        {(['ide', 'gh', 'llm'] as const).map((w, i) => (
          <span key={w} className={A.fade} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 21, color: C.soft, ...dl(200 + i * 100) }}>
            <Mark size={16} color={WHERE[w].c} /> {WHERE[w].label}
          </span>
        ))}
      </div>
      <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
        <path d={`M ${X(0) + 100} 520 H ${X(6) + 100}`} stroke={C.rule} strokeWidth={6} />
        <path d={`M ${X(0) + 100} 520 H ${X(6) + 100}`} stroke={C.rasp} strokeWidth={6} pathLength={1} className={A.draw} style={dl(300)} />
        <FlowDot path={`M ${X(0) + 100} 520 H ${X(6) + 100}`} dur={3.2} r={10} color={C.aqua} />
      </svg>
      {CYCLE.map((c, i) => (
        <div key={c.t} className={i === 0 ? A.pop : b.pop(i)} style={{ position: 'absolute', left: X(i), top: 420, width: 200, ...vars({ o: 'center top' }) }}>
          <div style={{ margin: '0 auto', width: 200, height: 200, boxSizing: 'border-box', background: WHERE[c.where].c, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
            <span style={{ fontFamily: mono, fontSize: 20, color: C.aqua }}>{pad(i + 1)}</span>
            <Icon name={c.icon} size={56} color="#fff" />
          </div>
          <div style={{ marginTop: 16, fontSize: 25, fontWeight: 700, lineHeight: 1.2, color: C.ink, textAlign: 'center' }}>{c.t}</div>
          <div style={{ marginTop: 6, fontSize: 20, lineHeight: 1.35, color: C.muted, textAlign: 'center' }}>{c.s}</div>
        </div>
      ))}
      <Callout tone="teal" icon="bulb" title="Fill-in-the-middle" size={24} cls={b.on(7)} style={{ position: 'absolute', left: 120, top: 860, width: 1680 }}>
        Pour l’inline, Copilot envoie le code <strong>avant et après</strong> le curseur : le modèle remplit le trou au milieu.
      </Callout>
    </Frame>
  );
};

// ─── Comment le contexte est déterminé (simulateur) ─────────────────────────
type Src = { id: string; label: string; tokens: number; inline: boolean; chat: boolean; tone: Tone };
const SOURCES: Src[] = [
  { id: 'inst', label: 'Instructions du dépôt et personnelles', tokens: 6, inline: false, chat: true, tone: 'violet' },
  { id: 'cur', label: 'Fichier courant (avant et après le curseur)', tokens: 14, inline: true, chat: true, tone: 'rasp' },
  { id: 'tabs', label: 'Onglets ouverts voisins', tokens: 18, inline: true, chat: false, tone: 'teal' },
  { id: 'sel', label: 'Sélection et références #fichier', tokens: 12, inline: false, chat: true, tone: 'blue' },
  { id: 'ws', label: 'Recherche dans le projet (#codebase)', tokens: 22, inline: false, chat: true, tone: 'green' },
  { id: 'hist', label: 'Historique de la conversation', tokens: 38, inline: false, chat: true, tone: 'yellow' },
];

const M2_Contexte: Page = () => {
  const [mode, setMode] = useState<'inline' | 'chat'>('chat');
  const [on, setOn] = useState<Record<string, boolean>>({ inst: true, cur: true, tabs: true, sel: true, ws: false, hist: false });
  const usable = SOURCES.filter((s) => (mode === 'inline' ? s.inline : s.chat));
  const used = usable.filter((s) => on[s.id]);
  const total = used.reduce((n, s) => n + s.tokens, 0);
  const LIMIT = 100;
  const W = 1680;
  let acc = 0;
  return (
    <Frame mod={2}>
      <Title>Comment le contexte est déterminé</Title>
      <Lede>Le modèle ne voit que ce que Copilot met dans le prompt. Composez-le, et regardez la fenêtre se remplir.</Lede>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 272, display: 'flex', alignItems: 'center', gap: 20, ...dl(100) }}>
        <Seg
          options={[
            ['inline', 'Suggestion inline'],
            ['chat', 'Copilot Chat'],
          ] as const}
          value={mode}
          onChange={setMode}
          size={22}
        />
        <Hint>Cliquez les sources pour les ajouter ou les retirer</Hint>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 360, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
        {SOURCES.map((s, i) => {
          const ok = mode === 'inline' ? s.inline : s.chat;
          const act = ok && on[s.id];
          return (
            <button
              key={s.id}
              type="button"
              data-osd-interactive
              disabled={!ok}
              onClick={(e) => {
                e.currentTarget.blur();
                setOn((o) => ({ ...o, [s.id]: !o[s.id] }));
              }}
              className={A.in}
              style={{ all: 'unset', boxSizing: 'border-box', cursor: ok ? 'pointer' : 'default', height: 118, padding: '18px 22px', display: 'flex', alignItems: 'center', gap: 18, background: act ? T[s.tone].bg : C.card, boxShadow: `inset 0 0 0 ${act ? 3 : 1.5}px ${act ? STRONG[s.tone] : C.rule}`, opacity: ok ? 1 : 0.35, transition: 'all 220ms ease', ...dl(150 + i * 70) }}
            >
              <span style={{ flex: 'none', width: 30, height: 30, background: act ? STRONG[s.tone] : '#fff', boxShadow: `inset 0 0 0 2px ${STRONG[s.tone]}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {act ? <Icon name="check" size={20} color={s.tone === 'yellow' ? C.ink : '#fff'} sw={3} /> : null}
              </span>
              <span style={{ fontSize: 24, lineHeight: 1.3, color: C.ink }}>
                {s.label}
                <span style={{ display: 'block', fontSize: 19, color: C.muted }}>{ok ? `≈ ${s.tokens} % de la fenêtre` : mode === 'inline' ? 'non utilisé par l’inline' : 'non utilisé par le chat'}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 120, top: 660, width: W }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, color: C.soft }}>
          <span>Fenêtre de contexte du modèle</span>
          <span style={{ fontFamily: mono, color: total > LIMIT ? C.coral : C.ink }}>
            {total} % {total > LIMIT ? '· dépassement' : ''}
          </span>
        </div>
        <div style={{ position: 'relative', marginTop: 10, height: 64, background: C.panel, overflow: 'hidden' }}>
          {used.map((s) => {
            const x = acc;
            acc += s.tokens;
            return <div key={s.id} style={{ position: 'absolute', left: (Math.min(x, LIMIT) / LIMIT) * W, top: 0, bottom: 0, width: (Math.max(0, Math.min(s.tokens, LIMIT - x)) / LIMIT) * W, background: STRONG[s.tone], transition: `all 400ms ${EASE}` }} />;
          })}
        </div>
      </div>
      <div key={`${mode}-${total > LIMIT}`} className={A.in} style={{ position: 'absolute', left: 120, top: 800, width: 1680, animationDuration: '400ms' } as CSSProperties}>
        {total > LIMIT ? (
          <Callout tone="coral" icon="alert" title="La fenêtre déborde" size={24}>
            Copilot doit tronquer ou résumer : les éléments les plus anciens ou les moins pertinents sortent. En chat, une longue conversation est compactée automatiquement (ou avec <strong>/compact</strong>).
          </Callout>
        ) : mode === 'inline' ? (
          <Callout tone="teal" icon="bulb" title="Pour l’inline" size={24}>
            Le fichier courant et les onglets ouverts voisins : ouvrez les fichiers utiles, fermez ceux qui n’ont rien à voir. L’extension et le nom du fichier donnent le langage.
          </Callout>
        ) : (
          <Callout tone="teal" icon="bulb" title="Pour le chat" size={24}>
            Instructions, sélection, références explicites (#fichier, #codebase) et l’historique de la conversation. Un sujet = une conversation.
          </Callout>
        )}
      </div>
    </Frame>
  );
};

// ─── Filtres du proxy et post-traitement ────────────────────────────────────
const FilterCol = ({ title, tone, icon, items, d }: { title: string; tone: Tone; icon: IconName; items: ReactNode[]; d: number }) => (
  <div className={A.in} style={{ boxSizing: 'border-box', padding: '28px 30px', background: C.card, boxShadow: `${SHADOW}, inset 0 6px 0 ${STRONG[tone]}`, ...dl(d) }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <IconTile name={icon} tone={tone} size={60} />
      <span style={{ fontFamily: body, fontWeight: 700, fontSize: 30, color: C.ink }}>{title}</span>
    </div>
    <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
      {items.map((it, i) => (
        <Bullet key={i} size={24} tone={tone}>
          {it}
        </Bullet>
      ))}
    </div>
  </div>
);

const M2_Proxy: Page = () => (
  <Frame mod={2}>
    <Title>Le proxy filtre, avant et après le modèle</Title>
    <Lede>Le service Copilot de GitHub se place entre votre IDE et le modèle. Ce qu’il fait… et ce qu’il ne fait pas.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
      <FilterCol
        title="Avant le modèle"
        tone="teal"
        icon="filter"
        d={100}
        items={[<>Langage toxique ou haineux bloqué</>, <>Demandes sans rapport avec le code écartées</>, <>Tentatives de détournement du prompt (injection) bloquées</>]}
      />
      <FilterCol
        title="Après le modèle"
        tone="rasp"
        icon="shieldCheck"
        d={220}
        items={[<>Filtre de toxicité sur la réponse</>, <>Détection de failles courantes : secrets en dur, injection SQL, chemins</>, <>Suggestions identiques à du code public : bloquées ou référencées (selon la politique)</>]}
      />
      <FilterCol
        title="Ce qu’il ne fait pas"
        tone="coral"
        icon="x"
        d={340}
        items={[<>Il ne compile pas et n’exécute pas le code</>, <>Il ne garantit pas que la logique est juste</>, <>Il ne remplace ni vos tests ni votre revue</>]}
      />
    </div>
    <Callout tone="violet" icon="flag" title="À l’examen" size={24} cls={A.in} style={{ position: 'absolute', left: 120, top: 800, width: 1680, ...dl(600) }}>
      « Proxy filtering » = les filtres d’entrée. « Post-processing » = les contrôles de la réponse, dont le filtre de correspondance avec le code public.
    </Callout>
  </Frame>
);

// ─── Données : usage, flux, conservation ────────────────────────────────────
const M2_Donnees: Page = () => (
  <Frame mod={2} beats={3}>
    <Title>Vos données : où elles vont, combien de temps</Title>
    <Lede>La question de votre RSSI. Réponse en trois temps.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 280, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
      <Card icon="lock" title="En transit" size={24} pad={28} cls={A.in} style={dl(100)}>
        Le prompt part chiffré (TLS) vers le service Copilot, puis vers le modèle. Les fournisseurs de modèles travaillent sous contrat avec GitHub.
      </Card>
      <Card icon="clock" title="Conservation" size={24} pad={28} cls={b.on(1)}>
        Business et Enterprise : prompts et suggestions de l’<strong>inline dans l’IDE</strong> ne sont pas conservés. Chat, CLI et autres usages : jusqu’à 28 jours. Données d’usage : plus longtemps.
      </Card>
      <Card icon="brain" title="Entraînement" size={24} pad={28} cls={b.on(2)}>
        Business et Enterprise : vos données ne servent pas à entraîner les modèles. Offres individuelles : un réglage personnel décide de l’usage de vos données.
      </Card>
    </div>
    <div className={b.on(3)} style={{ position: 'absolute', left: 120, top: 700, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
      <Callout tone="teal" icon="gear" title="Où le régler" size={24}>
        Offres individuelles : <strong>github.com/settings/copilot</strong>. Business et Enterprise : les politiques de l’organisation s’appliquent.
      </Callout>
      <Callout tone="yellow" icon="book" title="Où le prouver" size={24}>
        Le <strong>GitHub Copilot Trust Center</strong> rassemble sécurité, confidentialité et conformité.
      </Callout>
    </div>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 930, ...dl(700) }}>
      Durées de conservation et réglages de données vérifiés en décembre 2026 : revérifiez dans le Trust Center avant chaque session.
    </Verified>
  </Frame>
);

// ─── Limites des LLM et de Copilot ──────────────────────────────────────────
const LIMITS: { icon: IconName; t: string; s: string }[] = [
  { icon: 'layers', t: 'Fenêtre limitée', s: 'Il ne voit qu’une partie du projet à la fois.' },
  { icon: 'calendar', t: 'Date de coupure', s: 'Rien après son entraînement, sauf ce que vous lui donnez.' },
  { icon: 'loop', t: 'Non déterministe', s: 'La même demande peut donner deux réponses différentes.' },
  { icon: 'cpu', t: 'N’exécute rien', s: 'Il prédit du texte : il ne vérifie pas que ça tourne (sauf un agent qui lance vos tests).' },
  { icon: 'globe', t: 'Inégal selon le langage', s: 'Meilleur sur les langages très présents dans le code public.' },
  { icon: 'alert', t: 'Peut se tromper avec aplomb', s: 'Une réponse fausse a le même ton qu’une réponse juste.' },
];
const M2_Limites: Page = () => (
  <Frame mod={2}>
    <Title>Les limites des LLM… donc de Copilot</Title>
    <div style={{ position: 'absolute', left: 120, top: 230, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
      {LIMITS.map((l, i) => (
        <Card key={l.t} icon={l.icon} title={l.t} size={24} pad={28} cls={A.in} style={{ height: 250, ...dl(100 + i * 90) }}>
          {l.s}
        </Card>
      ))}
    </div>
    <Callout tone="violet" icon="flag" title="À l’examen" size={24} cls={A.in} style={{ position: 'absolute', left: 120, top: 830, width: 1680, ...dl(700) }}>
      Quand la fenêtre est pleine, l’information la plus ancienne ou la moins pertinente est tronquée ou résumée. Aucune facturation en plus, aucun calcul local.
    </Callout>
  </Frame>
);

const M2_Synth: Page = () => (
  <SynthPage mod={2} title="Module 2 · Ce qu’il faut retenir" poste={<>Ouvrez les fichiers utiles, fermez les autres. Un sujet = une conversation.</>}>
    <SynthRow n={1} tone="rasp" d={100}>
      Sept étapes : contexte, envoi, filtres d’entrée, génération, post-traitement, affichage, votre décision.
    </SynthRow>
    <SynthRow n={2} tone="rasp" d={200}>
      Le contexte : fichier courant, onglets voisins, sélection, références, instructions, historique.
    </SynthRow>
    <SynthRow n={3} tone="rasp" d={300}>
      Le proxy filtre avant et après le modèle, mais ne compile rien.
    </SynthRow>
    <SynthRow n={4} tone="rasp" d={400}>
      Business et Enterprise : pas d’entraînement sur vos données, inline non conservé.
    </SynthRow>
  </SynthPage>
);

// ═══ 30-m3 ═════════════════════════════════════════════════════════════

// ─── Module 3 (1/2) · Les fonctionnalités de Copilot : offres, IDE, Chat ─────

const M3_Section: Page = () => (
  <Section n={3} title="Les fonctionnalités de Copilot" sub="Le plus gros domaine de l’examen : offres, IDE, Chat et modes, agent, MCP, CLI, personnalisation, github.com et administration." dur="2 h 05 · 2 labs" kind="atelier">
    <SecItem n={1}>Les offres et les surfaces de Copilot</SecItem>
    <SecItem n={2}>Dans l’IDE : inline, NES, Chat, modes · lab 1</SecItem>
    <SecItem n={3}>Agent, MCP, sessions, Copilot CLI</SecItem>
    <SecItem n={4}>Personnaliser, github.com · lab 2</SecItem>
    <SecItem n={5}>Politiques, journal d’audit, API REST</SecItem>
  </Section>
);

// ─── Les offres ─────────────────────────────────────────────────────────────
const yes = <Icon name="check" size={26} color={C.green} sw={3} />;
const no = <Icon name="minus" size={26} color={C.faint} sw={3} />;
const M3_Offres: Page = () => {
  const [org, setOrg] = useState(false);
  return (
    <Frame mod={3}>
      <Title>Les offres Copilot</Title>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 196, display: 'flex', alignItems: 'center', gap: 20, ...dl(100) }}>
        <Seg
          options={[
            ['ind', 'Offres individuelles'],
            ['org', 'Offres d’organisation'],
          ] as const}
          value={org ? 'org' : 'ind'}
          onChange={(v) => setOrg(v === 'org')}
          size={22}
        />
        <Hint>Depuis juin 2026, le chat et les agents consomment des crédits IA (1 crédit = 0,01 $)</Hint>
      </div>
      {org ? (
        <Table
          key="org"
          cls={A.in}
          style={{ position: 'absolute', left: 120, top: 290, width: 1680 }}
          cols="1.5fr 1fr 1fr"
          size={23}
          head={['', 'Business', 'Enterprise']}
          rows={[
            ['Prix', '19 $ par siège et par mois', '39 $ par siège et par mois'],
            ['Crédits IA inclus', '1 900 par utilisateur, mis en commun', '3 900 par utilisateur, mis en commun'],
            ['Prérequis', 'Une organisation GitHub', 'GitHub Enterprise Cloud'],
            ['Gestion centrale des sièges et politiques', yes, yes],
            ['Exclusion de contenu, journal d’audit', yes, yes],
            ['Pas d’entraînement sur vos données', yes, yes],
            ['Indemnisation propriété intellectuelle', yes, yes],
            ['Contexte d’entreprise étendu (politiques d’entreprise, plus de crédits)', no, yes],
          ]}
        />
      ) : (
        <Table
          key="ind"
          cls={A.in}
          style={{ position: 'absolute', left: 120, top: 290, width: 1680 }}
          cols="1.5fr 1fr 1fr 1fr 1fr"
          size={23}
          head={['', 'Free', 'Pro', 'Pro+', 'Max']}
          rows={[
            ['Prix par mois', '0 $', '10 $', '39 $', '100 $'],
            ['Complétions et NES', '2 000 / mois', 'illimitées', 'illimitées', 'illimitées'],
            ['Crédits IA (chat, agents)', 'limités', '1 500', '7 000', '20 000'],
            ['Choix du modèle', 'automatique', 'une sélection', 'premium', 'priorité'],
            ['Mode Agent, Copilot CLI, MCP', yes, yes, yes, yes],
            ['Agent cloud, revue de PR', no, yes, yes, yes],
            ['Gestion centrale, exclusions', no, no, no, no],
          ]}
        />
      )}
      <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 920, ...dl(500) }}>
        Prix et allocations vérifiés le 11 décembre 2026 (docs.github.com, page des offres) : ils changent souvent, revérifiez.
      </Verified>
    </Frame>
  );
};

// ─── Où vit Copilot ─────────────────────────────────────────────────────────
const M3_Surfaces: Page = () => (
  <Frame mod={3}>
    <Title>Où vit Copilot</Title>
    <Lede>Un même compte, quatre surfaces. L’examen vous demande de choisir la bonne.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 26 }}>
      {(
        [
          ['vscode', 'Dans l’IDE', 'VS Code, Visual Studio, JetBrains, Xcode, Eclipse, Neovim. Une extension, puis connexion GitHub.', 'inline · Chat · modes · Agent'],
          ['cli', 'Dans le terminal', 'Copilot CLI : un agent qui lit, modifie et exécute, avec votre accord.', 'sessions · scripts · /delegate'],
          ['github', 'Sur github.com', 'Chat, résumés et revue de pull requests, Spaces, Spark, agent cloud.', 'PR · issues · Spaces'],
          ['copilot', 'Sur mobile', 'GitHub Mobile : poser une question, relire une PR, suivre un agent.', 'Chat · notifications'],
        ] as [AppId, string, string, string][]
      ).map(([app, t, s, tag], i) => (
        <div key={t} className={A.in} style={{ boxSizing: 'border-box', height: 440, padding: '30px 30px', background: C.card, boxShadow: `${SHADOW}, inset 0 6px 0 ${C.rasp}`, display: 'flex', flexDirection: 'column', ...dl(100 + i * 110) }}>
          <AppTile id={app} size={72} />
          <div style={{ marginTop: 22, fontSize: 32, fontWeight: 700, color: C.ink }}>{t}</div>
          <div style={{ marginTop: 12, fontSize: 24, lineHeight: 1.42, color: C.soft }}>{s}</div>
          <div style={{ marginTop: 'auto', fontFamily: mono, fontSize: 19, color: C.rasp }}>{tag}</div>
        </div>
      ))}
    </div>
    <Callout tone="teal" icon="key" title="Activer Copilot dans l’IDE" size={24} cls={A.in} style={{ position: 'absolute', left: 120, top: 790, width: 1680, ...dl(600) }}>
      Installer l’extension officielle depuis la marketplace de l’IDE, puis <strong>se connecter avec son compte GitHub</strong> : c’est elle qui vérifie la licence. L’icône Copilot de la barre d’état dit si tout va bien.
    </Callout>
  </Frame>
);

// ─── Démo : inline + NES (éditeur simulé, piloté par les beats) ─────────────
const EdLine = ({ n, children, ghost, cls, hi }: { n: number; children?: ReactNode; ghost?: boolean; cls?: string; hi?: boolean }) => (
  <div className={cls} style={{ display: 'flex', fontFamily: mono, fontSize: 25, lineHeight: '42px', background: hi ? mix(C.aqua, 35) : 'transparent', transition: 'background 400ms ease' }}>
    <span style={{ width: 60, flex: 'none', textAlign: 'right', paddingRight: 18, color: '#7D8B8D' }}>{n}</span>
    <span style={{ whiteSpace: 'pre', color: ghost ? '#8A9A9C' : '#E8EEEE', fontStyle: ghost ? 'italic' : 'normal' }}>{children}</span>
  </div>
);
const Kw = ({ children }: { children: ReactNode }) => <span style={{ color: '#7FD1D8' }}>{children}</span>;
const Cm = ({ children }: { children: ReactNode }) => <span style={{ color: '#8FA89A' }}>{children}</span>;

const M3_DemoInline: Page = () => {
  const [ref, n] = useBeats();
  return (
    <Frame mod={3} kind="demo" beats={5}>
      <Title>Démo · inline et suggestions de modification (NES)</Title>
      <div ref={ref} className={A.in} style={{ position: 'absolute', left: 120, top: 210, width: 1060, height: 700, background: '#1E2A2C', ...dl(100) }}>
        <div style={{ height: 46, display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px', background: '#152022', color: '#B9C7C8', fontFamily: mono, fontSize: 19 }}>
          <Icon name="doc" size={20} color={C.aqua} /> src/trajets.js
        </div>
        <div style={{ padding: '16px 0' }}>
          <EdLine n={12}>
            <Kw>export function</Kw> reserverPlace(trajet, {n >= 4 ? 'nombre' : 'nb'}, passager) {'{'}
          </EdLine>
          <EdLine n={13} hi={n === 4}>
            {'  '}
            <Kw>if</Kw> ({n >= 5 ? 'nombre' : 'nb'} {'>'} trajet.placesLibres) <Kw>throw new</Kw> Error(<span style={{ color: '#E6C07B' }}>'complet'</span>);
          </EdLine>
          <EdLine n={14} hi={n === 4}>
            {'  '}trajet.placesLibres -= {n >= 5 ? 'nombre' : 'nb'};
          </EdLine>
          <EdLine n={15}>{'}'}</EdLine>
          <EdLine n={16} />
          <EdLine n={17}>
            <Cm>// Durée du trajet en minutes, à partir de deux heures "HH:MM"</Cm>
          </EdLine>
          {n >= 1 ? (
            <>
              <EdLine n={18} ghost={n < 2}>
                {n >= 2 ? <Kw>export function</Kw> : 'export function'} dureeEnMinutes(depart, arrivee) {'{'}
              </EdLine>
              <EdLine n={19} ghost={n < 2}>
                {'  '}const [h1, m1] = depart.split(':').map(Number);
              </EdLine>
              <EdLine n={20} ghost={n < 2}>
                {'  '}const [h2, m2] = arrivee.split(':').map(Number);
              </EdLine>
              <EdLine n={21} ghost={n < 2}>
                {'  '}return (h2 * 60 + m2) - (h1 * 60 + m1);
              </EdLine>
              <EdLine n={22} ghost={n < 2}>
                {'}'}
              </EdLine>
            </>
          ) : (
            <EdLine n={18}>
              <span className={A.blink} style={{ display: 'inline-block', width: 3, height: 30, background: C.aqua, verticalAlign: 'middle' }} />
            </EdLine>
          )}
        </div>
        {n === 4 ? (
          <div className={A.pop} style={{ position: 'absolute', left: 560, top: 108, padding: '6px 14px', background: C.yellow, color: C.ink, fontFamily: body, fontWeight: 700, fontSize: 19 }}>
            NES : Tab pour appliquer →
          </div>
        ) : null}
      </div>
      <div style={{ position: 'absolute', left: 1230, top: 210, width: 570, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {(
          [
            [1, <Kbd>Entrée</Kbd>, 'Le commentaire décrit l’intention : la suggestion grisée apparaît.'],
            [2, <Kbd>Tab</Kbd>, 'Accepter. Échap pour refuser, Alt+] pour la suggestion suivante, Ctrl+→ mot par mot.'],
            [3, <Kbd>F2</Kbd>, 'Je renomme nb en nombre sur la ligne 12…'],
            [4, <Kbd>Tab</Kbd>, '…et NES propose la modification suivante, là où elle doit aller.'],
            [5, <Kbd>Tab</Kbd>, 'Appliquée. Les suggestions inline et NES ne consomment pas de crédits.'],
          ] as [number, ReactNode, string][]
        ).map(([i, key, t]) => (
          <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start', padding: '14px 18px', background: n === i ? T.rasp.bg : C.card, boxShadow: `inset 0 0 0 ${n === i ? 3 : 1.5}px ${n === i ? C.rasp : C.rule}`, opacity: n >= i ? 1 : 0.4, transition: 'all 300ms ease' }}>
            <Num n={i} size={36} />
            <div style={{ fontSize: 22, lineHeight: 1.4, color: C.ink }}>
              {key} {t}
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
};

// ─── Copilot Chat : le composeur ────────────────────────────────────────────
const PARTS = [
  ['', 'aucun', 'Copilot répond avec le contexte par défaut.'],
  ['@workspace', '@workspace', 'Questions sur tout le projet (dans les versions récentes : #codebase).'],
  ['@terminal', '@terminal', 'Commandes shell, erreurs de console et de build.'],
  ['@vscode', '@vscode', 'Réglages et commandes de l’éditeur.'],
  ['@github', '@github', 'Issues, PR et dépôts sur github.com.'],
] as const;
const CMDS = [
  ['', 'aucune', ''],
  ['/explain', '/explain', 'Explique le code en langage naturel.'],
  ['/fix', '/fix', 'Propose un correctif pour une erreur ou un bug.'],
  ['/tests', '/tests', 'Génère des tests unitaires.'],
  ['/doc', '/doc', 'Ajoute les commentaires de documentation.'],
  ['/new', '/new', 'Crée la structure d’un nouveau projet.'],
  ['/clear', '/clear', 'Repart d’une conversation vide.'],
] as const;
const VARS = [
  ['', 'aucune', ''],
  ['#selection', '#selection', 'le code sélectionné'],
  ['#file', '#file', 'un fichier précis'],
  ['#codebase', '#codebase', 'une recherche dans le projet'],
  ['#terminalLastCommand', '#terminalLastCommand', 'la dernière commande et sa sortie'],
] as const;

const ChipCol = <V extends string>({ title, items, value, set, d }: { title: string; items: readonly (readonly [V, string, string])[]; value: V; set: (v: V) => void; d: number }) => (
  <div className={A.in} style={{ display: 'flex', flexDirection: 'column', gap: 10, ...dl(d) }}>
    <Eyebrow size={19}>{title}</Eyebrow>
    {items.map(([v, label]) => {
      const on = v === value;
      return (
        <button
          key={label}
          type="button"
          data-osd-interactive
          onClick={(e) => {
            e.currentTarget.blur();
            set(v);
          }}
          style={{ all: 'unset', cursor: 'pointer', padding: '10px 16px', fontFamily: v ? mono : body, fontSize: 22, color: on ? '#fff' : v ? C.ink : C.muted, background: on ? C.rasp : C.card, boxShadow: on ? 'none' : `inset 0 0 0 1.5px ${C.rule}` }}
        >
          {label}
        </button>
      );
    })}
  </div>
);

const M3_Chat: Page = () => {
  const [p, setP] = useState<(typeof PARTS)[number][0]>('');
  const [c, setC] = useState<(typeof CMDS)[number][0]>('/explain');
  const [v, setV] = useState<(typeof VARS)[number][0]>('#selection');
  const line = [p, c, v].filter(Boolean).join(' ');
  const what = [PARTS.find((x) => x[0] === p)?.[2], CMDS.find((x) => x[0] === c)?.[2], v ? `Contexte ajouté : ${VARS.find((x) => x[0] === v)?.[2]}.` : ''].filter(Boolean);
  return (
    <Frame mod={3} kind="exercice">
      <Title>Copilot Chat : participants, commandes, variables</Title>
      <Lede>Composez une demande. Je vous dis ce que Copilot en fera.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 280, width: 1000, display: 'grid', gridTemplateColumns: '1fr 1fr 1.25fr', gap: 22 }}>
        <ChipCol title="Participant @" items={PARTS} value={p} set={setP} d={100} />
        <ChipCol title="Commande /" items={CMDS} value={c} set={setC} d={200} />
        <ChipCol title="Variable #" items={VARS} value={v} set={setV} d={300} />
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 1180, top: 280, width: 620, ...dl(300) }}>
        <div style={{ padding: '20px 24px', background: '#1E2A2C', color: '#E8EEEE', fontFamily: mono, fontSize: 24, minHeight: 64 }}>
          {line || '…'} <span style={{ color: '#8A9A9C' }}>Pourquoi ce test échoue ?</span>
        </div>
        <div key={line} className={A.in} style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12, animationDuration: '350ms' } as CSSProperties}>
          {what.map((w) => (
            <div key={w} style={{ display: 'flex', gap: 12, fontSize: 24, lineHeight: 1.4, color: C.ink }}>
              <Mark size={12} />
              <span style={{ marginTop: -8 }}>{w}</span>
            </div>
          ))}
        </div>
        <Callout tone="violet" icon="flag" title="À l’examen" size={22} style={{ marginTop: 26 }}>
          /explain explique, /fix corrige, /tests teste. @terminal pour le shell. Une erreur ? Collez la trace et le code concerné.
        </Callout>
      </div>
    </Frame>
  );
};

// ─── Les modes : Ask, Plan, Agent (et Edit) ─────────────────────────────────
const M3_Modes: Page = () => (
  <Frame mod={3} beats={4}>
    <Title>Ask, Plan, Agent : choisir son niveau d’autonomie</Title>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 210, width: 1680, ...dl(100) }}>
      <div style={{ position: 'relative', height: 16, background: C.panel }}>
        <div className={A.grow} style={{ position: 'absolute', inset: 0, display: 'flex', ...dl(300) }}>
          <div style={{ flex: 1, background: C.aqua }} />
          <div style={{ flex: 2, background: C.rasp }} />
          <div style={{ flex: 1, background: C.deep }} />
        </div>
      </div>
      <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between', fontSize: 20, color: C.muted }}>
        <span>Vous gardez la main</span>
        <span>Copilot agit, vous approuvez</span>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 320, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
      {(
        [
          ['chat', 'Ask', 'Répond, explique, propose du code dans la conversation.', 'Ne modifie aucun fichier.', 'Comprendre, explorer', 1],
          ['list', 'Plan', 'Étudie le projet en lecture seule et propose un plan d’action.', 'Vous corrigez le plan, puis vous le passez à l’agent.', 'Préparer une tâche', 2],
          ['pen', 'Edit (Copilot Edits)', 'Modifications sur plusieurs fichiers, que vous relisez et acceptez.', 'Déprécié dans VS Code : l’Agent le remplace.', 'Terme encore à l’examen', 3],
          ['bot', 'Agent', 'Planifie, modifie les fichiers, lance des commandes et des tests, corrige.', 'Chaque commande sensible demande votre accord.', 'Tâches en plusieurs étapes', 4],
        ] as [IconName, string, string, string, string, number][]
      ).map(([icon, t, s, warn, use, beat]) => (
        <div key={t} className={b.on(beat)} style={{ boxSizing: 'border-box', height: 520, padding: '28px 28px', background: C.card, boxShadow: `${SHADOW}, inset 0 6px 0 ${beat === 3 ? C.faint : C.rasp}`, display: 'flex', flexDirection: 'column' }}>
          <IconTile name={icon} tone={beat === 3 ? 'grey' : 'rasp'} size={64} />
          <div style={{ marginTop: 18, fontSize: 32, fontWeight: 700, color: C.ink }}>{t}</div>
          <div style={{ marginTop: 12, fontSize: 23, lineHeight: 1.42, color: C.soft }}>{s}</div>
          <div style={{ marginTop: 12, fontSize: 21, lineHeight: 1.4, color: C.muted }}>{warn}</div>
          <div style={{ marginTop: 'auto' }}>
            <Tag tone={beat === 3 ? 'grey' : 'rasp'} size={19}>
              {use}
            </Tag>
          </div>
        </div>
      ))}
    </div>
  </Frame>
);

// ─── Limites, options, retours, réutilisation ───────────────────────────────
const M3_ChatLimites: Page = () => (
  <Frame mod={3}>
    <Title>Le Chat : options, retours et limites</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 26 }}>
      <Card icon="gear" title="Options" size={23} pad={28} cls={A.in} style={{ height: 470, ...dl(100) }}>
        <Bullet size={23}>Choix du modèle selon la tâche (selon l’offre et les politiques)</Bullet>
        <Bullet size={23}>Insérer ou appliquer le code proposé, copier</Bullet>
        <Bullet size={23}>Régénérer une réponse, reprendre une conversation passée</Bullet>
        <Bullet size={23}>Nouvelle conversation par sujet</Bullet>
      </Card>
      <Card icon="thumbUp" title="Retours" size={23} pad={28} cls={A.in} style={{ height: 470, ...dl(200) }}>
        <Bullet size={23}>Pouce vers le haut ou vers le bas sur chaque réponse</Bullet>
        <Bullet size={23}>Signaler une réponse problématique</Bullet>
        <Bullet size={23}>Vos retours améliorent l’outil, ils ne corrigent pas la réponse en cours : reformulez</Bullet>
      </Card>
      <Card icon="alert" title="Limites" size={23} pad={28} cls={A.in} style={{ height: 470, ...dl(300) }}>
        <Bullet size={23}>Crédits IA et limites de débit selon l’offre</Bullet>
        <Bullet size={23}>Fenêtre de contexte : conversation compactée quand elle devient longue</Bullet>
        <Bullet size={23}>Réponses parfois fausses : on vérifie</Bullet>
      </Card>
    </div>
    <Callout tone="teal" icon="copy" title="Réutiliser une demande : les fichiers de prompt" size={24} cls={A.in} style={{ position: 'absolute', left: 120, top: 740, width: 1680, ...dl(500) }}>
      Un fichier <strong>.github/prompts/nom.prompt.md</strong> se lance avec <strong>/nom</strong> dans le Chat : même consigne, réponses cohérentes, partagées avec l’équipe par le dépôt. On en écrit un au lab 2.
    </Callout>
  </Frame>
);

// ─── Lab 1 ──────────────────────────────────────────────────────────────────
const M3_Lab1: Page = () => (
  <Selon
    fill
    own={
      <AtelierPage
          mod={3}
          n="Lab 1"
          title="Copilot dans l’IDE"
          minutes={25}
          timerId="lab-1"
          objective={<>Écrire, modifier, expliquer et corriger du code de Covoit avec l’inline, NES et le Chat.</>}
          deliver={<>La fonction <strong>dureeEnMinutes</strong> dans src/trajets.js et une suite de tests entièrement verte.</>}
          crit={
            <>
              <CheckItem id="l1a" size={22}>dureeEnMinutes générée et relue</CheckItem>
              <CheckItem id="l1b" size={22}>Le test rouge corrigé avec /fix</CheckItem>
              <CheckItem id="l1c" size={22}>npm test : tout est vert</CheckItem>
            </>
          }
        >
          <Do n={1}>Dans src/trajets.js, sous le commentaire de dureeEnMinutes : acceptez une suggestion inline (Tab, ou Alt+] pour une autre).</Do>
          <Do n={2}>Renommez le paramètre nb de reserverPlace en nombre : suivez les suggestions NES.</Do>
          <Do n={3}>Sélectionnez rechercherTrajets, Ctrl+I, puis /explain.</Do>
          <Do n={4}>npm test : un test échoue. Dans le Chat : /fix avec #terminalLastCommand. Relisez, appliquez, relancez.</Do>
          <Do n={5}>Demandez « Où est calculé le prix d’un trajet ? » avec #codebase, puis vérifiez dans le code.</Do>
        </AtelierPage>
    }
    go={
      <AtelierPage
        mod={3}
        n="Lab 1"
        title="Introduction to GitHub Copilot"
        minutes={25}
        timerId="lab-1"
        tools="Portail GoDeploy · GitHub Codespaces dans le navigateur · votre compte GitHub (Copilot Free ou Pro)"
        source={<>Introduction to GitHub Copilot · dépôt <strong>skills/getting-started-with-github-copilot</strong></>}
        objective={<>Développer avec les suggestions de Copilot dans un Codespace préconfiguré, essayer les modes du Chat, puis faire résumer et relire sa pull request.</>}
        deliver={<>Les étapes de l’exercice validées par le dépôt (le README passe à l’étape suivante) et une pull request résumée par Copilot.</>}
        crit={
          <>
            <CheckItem id="g1a" size={22}>Dépôt créé depuis le modèle, Codespace lancé</CheckItem>
            <CheckItem id="g1b" size={22}>Au moins deux étapes validées</CheckItem>
            <CheckItem id="g1c" size={22}>PR résumée et relue par Copilot</CheckItem>
          </>
        }
      >
        <Do n={1}>GoDeploy › Introduction to GitHub Copilot : ouvrez github.com/skills/getting-started-with-github-copilot.</Do>
        <Do n={2}>Start course ou Use this template, dépôt public. Attendez 20 secondes, rafraîchissez la page.</Do>
        <Do n={3}>Suivez le README : lancez le Codespace préconfiguré, Copilot y est déjà installé.</Do>
        <Do n={4}>Faites chaque étape avec l’inline et le Chat (Ask, puis Agent) : relisez avant d’accepter.</Do>
        <Do n={5}>Ouvrez la pull request : demandez à Copilot un résumé, puis une revue.</Do>
      </AtelierPage>
    }
  />
);

// ═══ 33-m3 ═════════════════════════════════════════════════════════════

// ─── Module 3 (2/2) · Agent, MCP, CLI, personnalisation, github.com, admin ───

// ─── Le mode Agent : une boucle outillée ────────────────────────────────────
const AG_STEPS: { icon: IconName; t: string; s: string; x: number; y: number }[] = [
  { icon: 'chat', t: 'Votre demande', s: 'objectif + contraintes', x: 150, y: 470 },
  { icon: 'list', t: 'Planifier', s: 'découper la tâche', x: 560, y: 300 },
  { icon: 'tool', t: 'Agir avec des outils', s: 'lire, éditer, terminal, MCP', x: 980, y: 300 },
  { icon: 'eye', t: 'Observer', s: 'sortie des tests, erreurs', x: 980, y: 640 },
  { icon: 'loop', t: 'Corriger', s: 'et recommencer', x: 560, y: 640 },
];
const M3_Agent: Page = () => (
  <Frame mod={3} beats={5}>
    <Title>Le mode Agent : une boucle, des outils, votre accord</Title>
    <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
      <Arrow x1={390} y1={500} x2={555} y2={380} color={C.rasp} n={1} curve={-30} />
      <Arrow x1={800} y1={370} x2={975} y2={370} color={C.rasp} n={2} />
      <Arrow x1={1100} y1={450} x2={1100} y2={635} color={C.rasp} n={3} />
      <Arrow x1={975} y1={710} x2={800} y2={710} color={C.rasp} n={4} />
      <Arrow x1={680} y1={635} x2={680} y2={455} color={C.rasp} n={4} d={400} />
    </svg>
    {AG_STEPS.map((s, i) => (
      <div key={s.t} className={i === 0 ? A.pop : b.pop(Math.min(i, 4))} style={{ position: 'absolute', left: s.x, top: s.y, width: 240, ...dl(i === 4 ? 300 : 0) }}>
        <div style={{ boxSizing: 'border-box', minHeight: 150, padding: '18px 20px 20px', background: i === 0 ? C.deep : C.rasp, color: '#fff' }}>
          <Icon name={s.icon} size={40} color={C.aqua} />
          <div style={{ marginTop: 10, fontSize: 26, fontWeight: 700, lineHeight: 1.15 }}>{s.t}</div>
          <div style={{ fontSize: 19, opacity: 0.9 }}>{s.s}</div>
        </div>
      </div>
    ))}
    <div style={{ position: 'absolute', left: 1320, top: 230, width: 480, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card icon="tool" title="Les outils (tools)" size={22} pad={24} cls={A.in} style={dl(200)}>
        Lire et chercher dans les fichiers, éditer, lancer une commande ou les tests, appeler un serveur MCP. C’est ce qui rend l’agent autonome.
      </Card>
      <Card icon="hand" title="Les approbations" size={22} pad={24} cls={b.on(5)}>
        Une commande terminal ou un outil sensible attend votre accord. Vous relisez chaque modification avant de la garder.
      </Card>
    </div>
  </Frame>
);

// ─── MCP ────────────────────────────────────────────────────────────────────
const M3_MCP: Page = () => (
  <Frame mod={3} beats={3}>
    <Title>MCP : brancher l’agent sur vos outils</Title>
    <Lede>Model Context Protocol : un standard ouvert pour donner à un agent des outils et des données externes.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 860 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <div className={A.pop} style={{ width: 230, height: 150, background: C.rasp, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <Icon name="bot" size={44} color="#fff" />
          <span style={{ fontSize: 24, fontWeight: 700 }}>Agent (client)</span>
        </div>
        <FlowArrow w={90} color={C.rasp} dashed />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {(
            [
              ['github', 'Serveur MCP GitHub', 'issues, PR, dépôts', 1],
              ['database', 'Serveur base de données', 'schéma, requêtes en lecture', 2],
              ['globe', 'Serveur documentation', 'doc à jour d’une bibliothèque', 3],
            ] as [string, string, string, number][]
          ).map(([ic, t, s, beat]) => (
            <div key={t} className={b.left(beat)} style={{ width: 420, padding: '14px 18px', background: C.card, boxShadow: `${SHADOW}, inset 6px 0 0 ${C.teal}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {ic === 'github' ? <AppTile id="github" size={34} /> : <Icon name={ic as IconName} size={30} color={C.teal} />}
                <span style={{ fontSize: 24, fontWeight: 700, color: C.ink }}>{t}</span>
              </div>
              <div style={{ marginTop: 4, fontSize: 20, color: C.muted }}>{s}</div>
            </div>
          ))}
        </div>
      </div>
      <Callout tone="coral" icon="shield" title="Sécurité" size={22} cls={A.in} style={{ marginTop: 40, ...dl(500) }}>
        N’installez que des serveurs de confiance, avec le moins de droits possible : un outil MCP agit en votre nom. En organisation, une politique peut interdire MCP.
      </Callout>
    </div>
    <Code title=".vscode/mcp.json" size={21} cls={A.right} style={{ position: 'absolute', left: 1050, top: 300, width: 750, ...dl(300) }}>
      {'{\n  '}
      <Jk>"servers"</Jk>
      {': {\n    '}
      <Jk>"github"</Jk>
      {': {\n      '}
      <Jk>"type"</Jk>: <Js>"http"</Js>
      {',\n      '}
      <Jk>"url"</Jk>: <Js>"https://api.githubcopilot.com/mcp/"</Js>
      {'\n    }\n  }\n}'}
    </Code>
    <div className={A.fade} style={{ position: 'absolute', left: 1050, top: 690, width: 750, fontSize: 22, lineHeight: 1.45, color: C.soft, ...dl(600) }}>
      Un serveur expose des <strong>outils</strong> (actions), des <strong>ressources</strong> (données) et des <strong>prompts</strong>. Copilot CLI se configure avec <Ic>/mcp</Ic>.
    </div>
  </Frame>
);

// ─── Sessions, sous-agents, délégation ──────────────────────────────────────
const M3_Sessions: Page = () => (
  <Frame mod={3}>
    <Title>Sessions d’agent, sous-agents, délégation</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
      <Card icon="layers" title="Gérer ses sessions" size={23} pad={28} cls={A.in} style={{ height: 420, ...dl(100) }}>
        La vue des sessions d’agent liste ce qui tourne : en local dans l’IDE, dans le CLI, ou dans le cloud. On reprend, on arrête, on archive. Un sujet = une session.
      </Card>
      <Card icon="split" title="Déléguer à un sous-agent" size={23} pad={28} cls={A.in} style={{ height: 420, ...dl(220) }}>
        L’agent principal confie une sous-tâche (explorer le code, chercher une info) à un sous-agent qui a <strong>sa propre fenêtre de contexte</strong>. Seul le résultat revient : le contexte principal reste léger.
      </Card>
      <Card icon="cloud" title="Confier à l’agent cloud" size={23} pad={28} cls={A.in} style={{ height: 420, ...dl(340) }}>
        Assignez une issue à Copilot, ou <Ic>/delegate</Ic> depuis le CLI : l’agent travaille sur GitHub, dans un environnement isolé, et ouvre une pull request que vous relisez.
      </Card>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 700, width: 1680, display: 'flex', alignItems: 'center', gap: 0, ...dl(500) }}>
      {['Contexte principal saturé', 'Sous-agent : recherche dans 40 fichiers', '« Le prix est calculé dans trajets.js, ligne 31 »', 'Contexte principal : une ligne de plus'].map((t, i) => (
        <Fragment key={t}>
          <div style={{ flex: 1, boxSizing: 'border-box', minHeight: 110, padding: '16px 20px', background: i % 2 ? C.panel : C.card, boxShadow: SHADOW, fontSize: 22, lineHeight: 1.35, color: C.ink, display: 'flex', alignItems: 'center' }}>{t}</div>
          {i < 3 ? <FlowArrow w={60} color={C.rasp} /> : null}
        </Fragment>
      ))}
    </div>
    <Callout tone="violet" icon="flag" title="À l’examen" size={22} cls={A.in} style={{ position: 'absolute', left: 120, top: 860, width: 1680, ...dl(650) }}>
      Sous-agents = optimiser l’usage du contexte. Agent cloud = tâche autonome qui aboutit à une pull request.
    </Callout>
  </Frame>
);

// ─── Copilot CLI ────────────────────────────────────────────────────────────
const TL = ({ c = 'out', children, d = 0 }: { c?: 'cmd' | 'out' | 'ai' | 'ask' | 'dim'; children: ReactNode; d?: number }) => {
  const col = { cmd: '#E8EEEE', out: '#B9C7C8', ai: C.aqua, ask: '#F2C230', dim: '#7D8B8D' }[c];
  return (
    <div className={A.in} style={{ fontFamily: mono, fontSize: 22, lineHeight: 1.6, color: col, whiteSpace: 'pre-wrap', animationDuration: '400ms', ...dl(d) } as CSSProperties}>
      {c === 'cmd' ? <span style={{ color: C.aqua }}>$ </span> : null}
      {children}
    </div>
  );
};
const Term = ({ children }: { children: ReactNode }) => (
  <div style={{ marginTop: 22, height: 520, boxSizing: 'border-box', padding: '20px 26px', background: '#1E2A2C', overflow: 'hidden' }}>{children}</div>
);

const M3_CLI: Page = () => (
  <Frame mod={3}>
    <Title>Copilot CLI : l’agent dans votre terminal</Title>
    <Tabs initial="install" style={{ position: 'absolute', left: 120, top: 200, width: 1100 }}>
      <div className={A.in} style={{ display: 'flex', gap: 10 }}>
        <TabBtn id="install" icon="download">Installer</TabBtn>
        <TabBtn id="inter" icon="chat">Interactif</TabBtn>
        <TabBtn id="prog" icon="bolt">Programmatique</TabBtn>
        <TabBtn id="script" icon="code">Scripts et fichiers</TabBtn>
      </div>
      <TabPane id="install">
        <Term>
          <TL c="dim"># Node.js 22+ et npm 10+</TL>
          <TL c="cmd" d={150}>npm install -g @github/copilot</TL>
          <TL d={350}>added 1 package in 6s</TL>
          <TL c="cmd" d={600}>cd covoit-copilot && copilot</TL>
          <TL c="ask" d={850}>? Faire confiance aux fichiers de ce dossier ? (Oui / Oui, toujours / Non)</TL>
          <TL c="cmd" d={1100}>/login</TL>
          <TL c="ai" d={1300}>Connecté en tant que @vous · modèle : auto</TL>
        </Term>
      </TabPane>
      <TabPane id="inter">
        <Term>
          <TL c="cmd">Explique la structure de ce projet en 5 lignes</TL>
          <TL c="ai" d={250}>● Lecture de package.json, src/, test/…</TL>
          <TL c="ai" d={450}>Covoit est une petite API Node sans dépendance : src/trajets.js (règles), src/server.js (routes HTTP)…</TL>
          <TL c="cmd" d={800}>Lance les tests et résume les échecs</TL>
          <TL c="ask" d={1050}>? Exécuter « npm test » ? (Oui / Oui pour cette session / Non)</TL>
          <TL c="ai" d={1300}>1 échec : prixParPassager avec 0 place (division par zéro).</TL>
        </Term>
      </TabPane>
      <TabPane id="prog">
        <Term>
          <TL c="dim"># Une demande, une réponse, sans session : idéal pour un script ou la CI</TL>
          <TL c="cmd" d={150}>copilot -p "Résume les scripts npm de ce projet"</TL>
          <TL c="ai" d={450}>test : node --test · start : node src/server.js</TL>
          <TL c="dim" d={700}># Les outils autorisés se déclarent à l’avance</TL>
          <TL c="cmd" d={900}>copilot -p "Corrige le test rouge" --allow-tool 'shell(npm test)'</TL>
        </Term>
      </TabPane>
      <TabPane id="script">
        <Term>
          <TL c="cmd">Écris scripts/export-csv.js qui exporte data/trajets.json en CSV, puis lance-le</TL>
          <TL c="ai" d={250}>● Création de scripts/export-csv.js (24 lignes)</TL>
          <TL c="ask" d={500}>? Exécuter « node scripts/export-csv.js » ?</TL>
          <TL c="ai" d={750}>✓ export/trajets.csv écrit (8 lignes)</TL>
          <TL c="cmd" d={1000}>Renomme les fichiers de test en *.spec.js et mets à jour package.json</TL>
          <TL c="ai" d={1250}>● 3 fichiers renommés · package.json modifié · tests OK</TL>
        </Term>
      </TabPane>
    </Tabs>
    <div style={{ position: 'absolute', left: 1270, top: 200, width: 530, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Eyebrow cls={A.in} style={dl(200)}>
        Commandes utiles
      </Eyebrow>
      {(
        [
          ['/login', 'se connecter'],
          ['/model', 'choisir le modèle'],
          ['/mcp', 'gérer les serveurs MCP'],
          ['/agent', 'utiliser un agent personnalisé'],
          ['/delegate', 'confier la tâche à l’agent cloud'],
          ['/compact', 'résumer la session'],
          ['/help', 'toutes les commandes'],
        ] as [string, string][]
      ).map(([cmd, t], i) => (
        <div key={cmd} className={A.left} style={{ display: 'flex', alignItems: 'baseline', gap: 16, fontSize: 23, color: C.soft, ...dl(300 + i * 70) }}>
          <span style={{ width: 150, fontFamily: mono, fontWeight: 700, color: C.rasp }}>{cmd}</span>
          {t}
        </div>
      ))}
      <Callout tone="teal" icon="hand" title="Approbations" size={21} cls={A.in} style={{ marginTop: 10, ...dl(900) }}>
        Chaque outil demande votre accord, sauf ceux autorisés par --allow-tool. L’ancienne extension « gh copilot » (suggest, explain) est remplacée par Copilot CLI.
      </Callout>
    </div>
  </Frame>
);

// ─── Personnaliser : instructions, prompts, agents ──────────────────────────
const M3_Perso: Page = () => (
  <Frame mod={3} beats={5}>
    <Title>Personnaliser Copilot avec des fichiers du dépôt</Title>
    <Lede>Des fichiers Markdown versionnés : toute l’équipe obtient le même comportement.</Lede>
    <Table
      cls={A.in}
      style={{ position: 'absolute', left: 120, top: 280, width: 1680, ...dl(100) }}
      cols="1.45fr 1.25fr 1fr"
      size={23}
      hi={1}
      head={['Fichier', 'Rôle', 'Quand il s’applique']}
      rows={[
        [<span style={{ fontFamily: mono, fontSize: 21 }}>.github/copilot-instructions.md</span>, 'Conventions, architecture, bibliothèques du projet', 'À chaque demande du Chat et de l’agent'],
        [<span style={{ fontFamily: mono, fontSize: 21 }}>.github/instructions/*.instructions.md</span>, 'Règles pour certains fichiers (applyTo)', 'Si le fichier correspond au motif'],
        [<span style={{ fontFamily: mono, fontSize: 21 }}>AGENTS.md</span>, 'Les mêmes consignes, format partagé entre outils', 'Lu par les agents'],
        [<span style={{ fontFamily: mono, fontSize: 21 }}>.github/prompts/*.prompt.md</span>, 'Une demande réutilisable', 'Quand vous tapez /nom'],
        [<span style={{ fontFamily: mono, fontSize: 21 }}>.github/agents/*.agent.md</span>, 'Un agent personnalisé : rôle, outils, modèle', 'Quand vous le choisissez'],
      ]}
    />
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 860, width: 1680, fontSize: 23, color: C.soft, ...dl(800) }}>
      S’y ajoutent les instructions <strong>personnelles</strong> (vos préférences) et, en organisation, les instructions <strong>d’organisation</strong>. Ces fichiers servent aussi de standards à la revue de code de Copilot.
    </div>
  </Frame>
);

// ─── Sur github.com ─────────────────────────────────────────────────────────
const M3_GitHub: Page = () => (
  <Frame mod={3}>
    <Title>Sur github.com : revue, résumés, Spaces, Spark</Title>
    <Tabs initial="review" style={{ position: 'absolute', left: 120, top: 200, width: 1680 }}>
      <div className={A.in} style={{ display: 'flex', gap: 10 }}>
        <TabBtn id="review" icon="eye">Revue de code</TabBtn>
        <TabBtn id="summary" icon="doc">Résumé de PR</TabBtn>
        <TabBtn id="spaces" icon="folder">Spaces</TabBtn>
        <TabBtn id="spark" icon="sparkles">Spark</TabBtn>
      </div>
      {(
        [
          ['review', 'Copilot relit vos pull requests', ['Demandez Copilot comme relecteur, ou automatisez-le avec un ruleset sur la branche.', 'Il commente et propose des modifications à appliquer en un clic.', 'Vos standards de revue : les fichiers d’instructions du dépôt.', 'Une politique d’organisation active ou désactive la revue de code.'], 'La revue de Copilot complète la revue humaine : elle ne compte pas comme approbation.'],
          ['summary', 'Une description de PR en un clic', ['Copilot résume les changements : quoi, pourquoi, fichiers touchés.', 'Vous relisez et complétez avant de publier.', 'Gain : moins de PR sans description, revue plus rapide.'], 'Disponible avec les offres payantes, pas avec Copilot Free.'],
          ['spaces', 'Spaces : le bon contexte, partagé', ['Rassemblez dépôts, fichiers, notes et issues dans un espace.', 'Les réponses de Copilot s’appuient sur ce contexte choisi.', 'Partagez l’espace avec l’équipe : même source pour tous.'], 'Spaces remplace les anciennes « knowledge bases » d’Enterprise.'],
          ['spark', 'Spark : une micro-application en langage naturel', ['Décrivez l’application, Spark la génère et l’héberge.', 'Itérez en langage naturel ou dans le code.', 'Idéal pour un outil interne, un prototype.'], 'Consomme des crédits IA, selon l’offre.'],
        ] as [string, string, string[], string][]
      ).map(([id, t, items, note]) => (
        <TabPane key={id} id={id}>
          <div style={{ marginTop: 30, display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 30 }}>
            <div style={{ boxSizing: 'border-box', minHeight: 520, padding: '34px 38px', background: C.card, boxShadow: `${SHADOW}, inset 0 6px 0 ${C.rasp}` }}>
              <div style={{ fontFamily: display, fontSize: 42, lineHeight: 1.1, color: C.ink }}>{t}</div>
              <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
                {items.map((it) => (
                  <Bullet key={it} size={26}>
                    {it}
                  </Bullet>
                ))}
              </div>
            </div>
            <div style={{ position: 'relative', overflow: 'hidden', boxSizing: 'border-box', minHeight: 520, padding: '34px 38px', background: C.rasp, color: '#fff' }}>
              <Ribbon kind="arc" left={160} top={180} width={420} height={380} stroke={22} anim={false} />
              <Icon name="flag" size={44} color={C.aqua} />
              <div style={{ position: 'relative', marginTop: 18, fontSize: 30, lineHeight: 1.4 }}>{note}</div>
            </div>
          </div>
        </TabPane>
      ))}
    </Tabs>
  </Frame>
);

// ─── Lab 2 ──────────────────────────────────────────────────────────────────
const M3_Lab2: Page = () => (
  <Selon
    fill
    own={
      <AtelierPage
          mod={3}
          n="Lab 2"
          title="Personnaliser, déléguer à l’agent, passer au terminal"
          minutes={25}
          timerId="lab-2"
          objective={<>Donner des consignes au dépôt, réutiliser une demande, laisser l’agent ajouter une route, puis piloter Copilot CLI.</>}
          deliver={<>Deux fichiers dans .github, la route <strong>GET /trajets/:id/places</strong> testée, et <strong>scripts/export-csv.js</strong>.</>}
          crit={
            <>
              <CheckItem id="l2a" size={22}>Instructions et fichier de prompt créés</CheckItem>
              <CheckItem id="l2b" size={22}>Diff de l’agent relu, tests verts</CheckItem>
              <CheckItem id="l2c" size={22}>Une tâche faite dans Copilot CLI</CheckItem>
            </>
          }
        >
          <Do n={1}>Créez .github/copilot-instructions.md avec les 5 règles collées dans le Chat de la classe.</Do>
          <Do n={2}>Créez .github/prompts/nouvelle-route.prompt.md (modèle dans le guide des labs).</Do>
          <Do n={3}>Mode Agent : /nouvelle-route GET /trajets/:id/places. Approuvez npm test, relisez le diff.</Do>
          <Do n={4}>Terminal : npm install -g @github/copilot, puis copilot dans le dossier. Demandez scripts/export-csv.js.</Do>
          <Do n={5}>Mode programmatique : copilot -p "Résume les scripts npm de ce projet".</Do>
        </AtelierPage>
    }
    go={
      <AtelierPage
        mod={3}
        n="Lab 2"
        title="Building applications with GitHub Copilot agent mode"
        minutes={25}
        timerId="lab-2"
        tools="Portail GoDeploy · GitHub Codespaces dans le navigateur · votre compte GitHub (Copilot Free ou Pro)"
        source={<>Building applications with agent mode · dépôt <strong>skills/build-applications-w-copilot-agent-mode</strong></>}
        objective={<>Construire le prototype OctoFit Tracker (Mergington High School) en mode Agent : planifier, générer, tester, approuver chaque commande.</>}
        deliver={<>Les premières étapes de l’exercice validées, et un prototype qui tourne dans le Codespace.</>}
        crit={
          <>
            <CheckItem id="g2a" size={22}>Mode Agent sélectionné avant chaque prompt</CheckItem>
            <CheckItem id="g2b" size={22}>Chaque commande lue avant d’être approuvée</CheckItem>
            <CheckItem id="g2c" size={22}>Étapes validées par le dépôt</CheckItem>
          </>
        }
      >
        <Do n={1}>GoDeploy › Building applications with GitHub Copilot agent mode : ouvrez le dépôt Skills indiqué.</Do>
        <Do n={2}>Use this template, dépôt public, puis le Codespace. Ne modifiez pas les workflows.</Do>
        <Do n={3}>Dans le Chat, choisissez <strong>Agent</strong> dans la liste des modes, puis suivez les prompts du README.</Do>
        <Do n={4}>Lisez chaque commande avant de l’approuver, relisez les fichiers créés.</Do>
        <Do n={5}>Lancez l’application, testez-la, faites corriger par l’agent ce qui ne va pas. Finissez l’exercice (30 min) après la journée.</Do>
      </AtelierPage>
    }
  />
);

// ─── Administrer : politiques ───────────────────────────────────────────────
const M3_Politiques: Page = () => (
  <Frame mod={3} beats={3}>
    <Title>Administrer : sièges et politiques</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 700 }}>
      {(
        [
          ['Entreprise', 'impose une politique… ou laisse choisir', C.deep, 0],
          ['Organisation', 'active les fonctions, attribue les sièges', C.rasp, 1],
          ['Utilisateur', 'utilise ce qui est autorisé', C.teal, 2],
        ] as [string, string, string, number][]
      ).map(([t, s, c, i]) => (
        <Fragment key={t}>
          <div className={i === 0 ? A.pop : b.pop(i)} style={{ marginLeft: i * 60, width: 580 - i * 60, boxSizing: 'border-box', padding: '22px 26px', background: c, color: '#fff' }}>
            <div style={{ fontSize: 30, fontWeight: 700 }}>{t}</div>
            <div style={{ fontSize: 22, opacity: 0.92 }}>{s}</div>
          </div>
          {i < 2 ? (
            <div className={b.fade(i + 1)} style={{ marginLeft: i * 60 + 60, height: 40, width: 4, background: C.rule }} />
          ) : null}
        </Fragment>
      ))}
      <Callout tone="violet" icon="flag" title="À l’examen" size={22} cls={b.on(3)} style={{ marginTop: 34 }}>
        Retirer l’accès d’un employé : on retire son siège dans l’administration de l’organisation.
      </Callout>
    </div>
    <div style={{ position: 'absolute', left: 900, top: 220, width: 900 }}>
      <Eyebrow cls={A.in} style={dl(200)}>
        Ce que règle une politique
      </Eyebrow>
      <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {[
          ['code', 'Copilot dans l’IDE, le CLI, github.com'],
          ['brain', 'Les modèles autorisés'],
          ['eye', 'La revue de code, et sa version automatique'],
          ['plug', 'Les serveurs MCP'],
          ['cloud', 'L’agent cloud et les agents tiers'],
          ['globe', 'Suggestions qui correspondent au code public'],
          ['sparkles', 'Les fonctions en préversion'],
          ['users', 'Qui reçoit un siège : tous, équipes, personnes'],
        ].map(([ic, t], i) => (
          <div key={t} className={A.in} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 18px', background: C.card, boxShadow: SHADOW, fontSize: 22, lineHeight: 1.3, color: C.ink, ...dl(300 + i * 60) }}>
            <Icon name={ic as IconName} size={30} color={C.rasp} />
            {t}
          </div>
        ))}
      </div>
    </div>
  </Frame>
);

// ─── Journal d'audit et API REST ────────────────────────────────────────────
const M3_Audit: Page = () => (
  <Frame mod={3}>
    <Title>Journal d’audit et API REST</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 780, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <Card icon="list" title="Le journal d’audit de l’organisation" size={23} pad={28} cls={A.in} style={dl(100)}>
        Filtrez sur les événements <Ic>copilot</Ic> : attribution et retrait de sièges, changements de politique, d’exclusions de contenu.
      </Card>
      <Callout tone="coral" icon="lock" title="Ce qu’il ne contient pas" size={23} cls={A.in} style={dl(250)}>
        Ni vos prompts, ni les suggestions, ni le contenu des conversations.
      </Callout>
      <Card icon="chart" title="Mesurer l’adoption" size={23} pad={28} cls={A.in} style={dl(400)}>
        Le tableau de bord et l’API des métriques Copilot donnent des indicateurs agrégés : utilisateurs actifs, suggestions acceptées, usage du chat.
      </Card>
    </div>
    <Code title="Gérer les sièges avec l’API REST" size={20} cls={A.right} style={{ position: 'absolute', left: 960, top: 220, width: 840, ...dl(300) }}>
      <Jc># Lister les sièges</Jc>
      {'\n'}
      <Jk>GET</Jk> /orgs/<Jn>{'{org}'}</Jn>/copilot/billing/seats
      {'\n\n'}
      <Jc># Donner un siège à des utilisateurs</Jc>
      {'\n'}
      <Jk>POST</Jk> /orgs/<Jn>{'{org}'}</Jn>/copilot/billing/selected_users
      {'\n'}
      {'{ '}
      <Js>"selected_usernames"</Js>: [<Js>"karim"</Js>, <Js>"sarah"</Js>]{' }'}
      {'\n\n'}
      <Jc># Retirer un siège</Jc>
      {'\n'}
      <Jk>DELETE</Jk> /orgs/<Jn>{'{org}'}</Jn>/copilot/billing/selected_users
      {'\n\n'}
      <Jc># Par équipe</Jc>
      {'\n'}
      <Jk>POST</Jk> | <Jk>DELETE</Jk> …/copilot/billing/selected_teams
    </Code>
    <div className={A.fade} style={{ position: 'absolute', left: 960, top: 820, width: 840, fontSize: 22, lineHeight: 1.45, color: C.soft, ...dl(600) }}>
      Utile pour automatiser l’arrivée et le départ des collaborateurs, ou synchroniser les sièges avec un annuaire.
    </div>
  </Frame>
);

const M3_Synth: Page = () => (
  <SynthPage mod={3} title="Module 3 · Ce qu’il faut retenir" poste={<>Un fichier d’instructions dans votre dépôt principal, et un fichier de prompt pour votre tâche la plus répétitive.</>}>
    <SynthRow n={1} tone="rasp" d={100}>
      Inline et NES gratuits en crédits ; Chat : @ participants, / commandes, # variables.
    </SynthRow>
    <SynthRow n={2} tone="rasp" d={180}>
      Ask, Plan, Agent : du conseil à l’action. L’agent utilise des outils, avec votre accord.
    </SynthRow>
    <SynthRow n={3} tone="rasp" d={260}>
      MCP branche des outils ; les sous-agents économisent le contexte ; l’agent cloud ouvre une PR.
    </SynthRow>
    <SynthRow n={4} tone="rasp" d={340}>
      Copilot CLI : npm install -g @github/copilot, interactif ou copilot -p.
    </SynthRow>
    <SynthRow n={5} tone="rasp" d={420}>
      Admin : politiques par organisation, journal d’audit sans prompts, API REST des sièges.
    </SynthRow>
  </SynthPage>
);

// ═══ 40-m4 ═════════════════════════════════════════════════════════════

// ─── Module 4 · Prompt engineering et contexte (10–15 %) ─────────────────────

const M4_Section: Page = () => (
  <Section n={4} title="Prompt engineering et contexte" sub="Structurer une demande, choisir entre zero-shot et few-shot, comprendre l’historique du chat, appliquer les bonnes pratiques." dur="40 min · lab 3" kind="atelier">
    <SecItem n={1}>La structure d’un bon prompt, les « 4 S »</SecItem>
    <SecItem n={2}>Zero-shot, one-shot, few-shot</SecItem>
    <SecItem n={3}>Le flux du prompt et l’historique du chat</SecItem>
    <SecItem n={4}>Bonnes pratiques et pièges · lab 3</SecItem>
  </Section>
);

// ─── Structure + 4 S ────────────────────────────────────────────────────────
const Seg4 = ({ c, label, children, beat }: { c: string; label: string; children: ReactNode; beat: number }) => (
  <div className={beat ? b.on(beat) : A.in} style={{ display: 'flex', gap: 18, alignItems: 'stretch' }}>
    <div style={{ width: 10, flex: 'none', background: c }} />
    <div>
      <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: c }}>{label}</div>
      <div style={{ fontSize: 25, lineHeight: 1.4, color: C.ink }}>{children}</div>
    </div>
  </div>
);

const M4_Structure: Page = () => (
  <Frame mod={4} beats={4}>
    <Title>Un bon prompt : la structure et les « 4 S »</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 900, boxSizing: 'border-box', padding: '28px 32px', background: C.card, boxShadow: SHADOW, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Eyebrow>Un prompt pour Covoit</Eyebrow>
      <Seg4 c={C.teal} label="Contexte" beat={0}>
        Dans src/trajets.js, les trajets ont une date ISO et un nombre de places.
      </Seg4>
      <Seg4 c={C.rasp} label="Intention" beat={1}>
        Écris annulerReservation(trajet, passager) qui rend la place au trajet.
      </Seg4>
      <Seg4 c={C.coral} label="Contraintes" beat={2}>
        Erreur en français si le passager n’a pas réservé. Pas de dépendance.
      </Seg4>
      <Seg4 c={C.deep} label="Exemple et format" beat={3}>
        Même style que reserverPlace. Ajoute un test node:test pour chaque cas.
      </Seg4>
    </div>
    <div style={{ position: 'absolute', left: 1080, top: 220, width: 720, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
      {(
        [
          ['Single', 'Une seule tâche par prompt', 'Pas « fais l’API, les tests et la doc ».'],
          ['Specific', 'Spécifique et explicite', 'Noms, types, règles, cas d’erreur.'],
          ['Short', 'Court', 'Précis sans être verbeux.'],
          ['Surround', 'Entouré de contexte', 'Fichiers ouverts, noms parlants, commentaires.'],
        ] as [string, string, string][]
      ).map(([s, t, ex], i) => (
        <div key={s} className={b.pop(4)} style={{ boxSizing: 'border-box', height: 250, padding: '24px 24px', background: C.rasp, color: '#fff', ...dl(i * 120) }}>
          <div style={{ fontFamily: display, fontSize: 46, lineHeight: 1 }}>{s}</div>
          <div style={{ marginTop: 12, fontSize: 24, fontWeight: 700 }}>{t}</div>
          <div style={{ marginTop: 8, fontSize: 21, lineHeight: 1.35, color: C.aqua }}>{ex}</div>
        </div>
      ))}
    </div>
    <div className={b.on(4)} style={{ position: 'absolute', left: 120, top: 830, width: 1680, fontSize: 24, color: C.soft }}>
      Les « 4 S » du parcours Microsoft Learn : <strong style={{ color: C.ink }}>Single, Specific, Short, Surround</strong>. Un nommage explicite (calculerPrix plutôt que f) fait partie du contexte.
    </div>
  </Frame>
);

// ─── Laboratoire de prompt (simulation) ─────────────────────────────────────
const ING: { id: string; label: string; text: string; tone: Tone }[] = [
  { id: 'ctx', label: 'Contexte', text: 'Projet Node sans dépendance, tests node:test.', tone: 'teal' },
  { id: 'goal', label: 'Objectif précis', text: 'Génère validerPlaque(plaque) pour les plaques françaises AA-123-AA.', tone: 'rasp' },
  { id: 'cons', label: 'Contraintes', text: 'Majuscules seulement, lettres I, O, U interdites, renvoie un booléen.', tone: 'coral' },
  { id: 'ex', label: 'Exemples', text: 'Valides : AB-123-CD. Invalides : AB123CD, AI-123-CD.', tone: 'violet' },
  { id: 'fmt', label: 'Format', text: 'Une fonction exportée + 4 tests, sans explication.', tone: 'blue' },
];
const OUTS = [
  { min: 0, code: 'function check(p) {\n  return p.length > 0;\n}', note: 'Vague : Copilot devine. Rien n’est vérifié.' },
  { min: 2, code: 'export function validerPlaque(p) {\n  return /^[A-Z]{2}-\\d{3}-[A-Z]{2}$/.test(p);\n}', note: 'Mieux : le format est là, mais les lettres interdites passent.' },
  { min: 4, code: 'export function validerPlaque(p) {\n  return /^[A-HJ-NP-TV-Z]{2}-\\d{3}-[A-HJ-NP-TV-Z]{2}$/.test(p);\n}\n\ntest("AB-123-CD valide", …)\ntest("AI-123-CD invalide", …)', note: 'Précis : règles, exemples et format respectés. Reste à relire et à tester.' },
];
const M4_PromptLab: Page = () => {
  const [on, setOn] = useState<Record<string, boolean>>({ goal: true });
  const n = ING.filter((i) => on[i.id]).length;
  const out = [...OUTS].reverse().find((o) => n >= o.min) ?? OUTS[0];
  return (
    <Frame mod={4} kind="exercice">
      <Title>Laboratoire : améliorer un prompt</Title>
      <Lede>Dites-moi quel ingrédient ajouter. Regardez la réponse changer.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 280, width: 760, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {ING.map((g, i) => (
          <div key={g.id} className={A.in} style={dl(100 + i * 80)}>
            <Toggle on={!!on[g.id]} onChange={(v) => setOn((o) => ({ ...o, [g.id]: v }))} tone={g.tone} size={25} label={<strong>{g.label}</strong>} />
            <div style={{ marginLeft: 82, marginTop: 4, fontSize: 21, lineHeight: 1.35, color: on[g.id] ? C.ink : C.faint, transition: 'color 250ms ease' }}>{g.text}</div>
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 960, top: 280, width: 840 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Eyebrow>Qualité de la demande</Eyebrow>
          <div style={{ flex: 1, height: 14, background: C.panel, position: 'relative' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(n / ING.length) * 100}%`, background: n >= 4 ? C.green : n >= 2 ? C.yellow : C.coral, transition: `width 500ms ${EASE}` }} />
          </div>
          <span style={{ fontFamily: mono, fontSize: 22, color: C.ink }}>{n}/5</span>
        </div>
        <div key={out.min} className={A.in} style={{ animationDuration: '400ms' } as CSSProperties}>
          <div style={{ marginTop: 22, padding: '22px 26px', background: '#1E2A2C', color: '#E8EEEE', fontFamily: mono, fontSize: 22, lineHeight: 1.55, whiteSpace: 'pre-wrap', minHeight: 250 }}>{out.code}</div>
          <Callout tone={out.min >= 4 ? 'green' : out.min >= 2 ? 'yellow' : 'coral'} icon={out.min >= 4 ? 'checkCircle' : 'alert'} title="Ce qu’on obtient" size={23} style={{ marginTop: 18 }}>
            {out.note}
          </Callout>
        </div>
      </div>
    </Frame>
  );
};

// ─── Zero-shot, one-shot, few-shot ──────────────────────────────────────────
const M4_Shots: Page = () => (
  <Frame mod={4}>
    <Title>Zero-shot, one-shot, few-shot</Title>
    <Lede>Le nombre d’exemples donnés dans le prompt. Plus la structure attendue est précise, plus les exemples aident.</Lede>
    <Tabs initial="zero" style={{ position: 'absolute', left: 120, top: 280, width: 1680 }}>
      <div className={A.in} style={{ display: 'flex', gap: 10 }}>
        <TabBtn id="zero">Zero-shot</TabBtn>
        <TabBtn id="one">One-shot</TabBtn>
        <TabBtn id="few">Few-shot</TabBtn>
        <TabBtn id="cot">Étape par étape</TabBtn>
      </div>
      {(
        [
          ['zero', 'Génère 3 trajets de covoiturage en JSON.', '[{ "from": "Lyon", "to": "Paris", "seats": 3 }, …]', 'Aucun exemple : le modèle choisit seul les champs et leur nom. Rapide, mais le format varie.', 'coral'],
          ['one', 'Génère 3 trajets en JSON, sur ce modèle :\n{ "id": "T1", "depart": "Lyon", "arrivee": "Grenoble", "date": "2026-12-14T08:00", "places": 3, "prix": 12 }', '{ "id": "T2", "depart": "Nantes", … }\n{ "id": "T3", … }', 'Un exemple : les champs sont repris. Les valeurs peuvent rester peu variées.', 'yellow'],
          ['few', 'Génère 10 trajets en JSON. Exemples :\n{ … "places": 3, "prix": 12 }\n{ … "places": 1, "prix": 0 }   // trajet gratuit\n{ … "places": 0, "prix": 15 }  // complet', '10 trajets au bon format,\ndont des cas limites : gratuit, complet…', 'Plusieurs exemples : le format ET la variété voulue, cas limites compris. Idéal pour des données de test.', 'green'],
          ['cot', 'Avant d’écrire le code, liste les cas à gérer, étape par étape, puis implémente.', '1. Passager inconnu → erreur\n2. Trajet passé → erreur\n3. Sinon, rendre la place…', 'Faire raisonner par étapes réduit les oublis sur une tâche complexe. Le mode Plan applique cette idée.', 'blue'],
        ] as [string, string, string, string, Tone][]
      ).map(([id, prompt, res, why, tone]) => (
        <TabPane key={id} id={id}>
          <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
            <PromptBox label="Prompt" size={23}>
              <span style={{ whiteSpace: 'pre-wrap' }}>{prompt}</span>
            </PromptBox>
            <AnswerBox id="copilot" label="Réponse (extrait)" size={23}>
              <span style={{ fontFamily: mono, fontSize: 21, whiteSpace: 'pre-wrap' }}>{res}</span>
            </AnswerBox>
          </div>
          <Callout tone={tone} icon="bulb" title="À retenir" size={24} style={{ marginTop: 26 }}>
            {why}
          </Callout>
        </TabPane>
      ))}
    </Tabs>
  </Frame>
);

// ─── Flux du prompt et historique ───────────────────────────────────────────
const M4_Flux: Page = () => {
  const turns = [
    { q: '« Écris annulerReservation »', a: 'fonction proposée' },
    { q: '« Ajoute un test pour le trajet passé »', a: 'test ajouté' },
    { q: '« Et le README ? »', a: 'section ajoutée' },
  ];
  return (
    <Frame mod={4} beats={4}>
      <Title>Le flux du prompt : l’historique voyage avec vous</Title>
      <Lede>À chaque message, Copilot renvoie au modèle les instructions, le contexte… et l’historique de la conversation.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30 }}>
        {turns.map((t, i) => (
          <div key={t.q} className={i === 0 ? A.in : b.on(i)} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Eyebrow size={19}>Message {i + 1}</Eyebrow>
            <div style={{ padding: '10px 16px', background: T.violet.bg, fontSize: 20, color: T.violet.fg }}>Instructions + contexte</div>
            {turns.slice(0, i).map((h) => (
              <div key={h.q} style={{ padding: '10px 16px', background: T.yellow.bg, fontSize: 20, color: C.ink }}>
                Historique : {h.q} → {h.a}
              </div>
            ))}
            <div style={{ padding: '14px 16px', background: C.rasp, color: '#fff', fontSize: 23, fontWeight: 700 }}>{t.q}</div>
            <div style={{ height: 8 + i * 0, display: 'flex', alignItems: 'center', gap: 10, fontSize: 20, color: C.muted }}>
              <Icon name="arrow" size={22} color={C.muted} /> {t.a}
            </div>
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 120, top: 760, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
        <Callout tone="teal" icon="loop" title="L’historique sert de contexte" size={23} cls={b.on(3)}>
          On peut affiner par petites touches (« plus court », « en TypeScript ») sans tout répéter.
        </Callout>
        <Callout tone="coral" icon="alert" title="Mais il pèse" size={23} cls={b.on(4)}>
          Il remplit la fenêtre et peut entraîner des confusions : nouveau sujet = nouvelle conversation, et /compact pour résumer.
        </Callout>
      </div>
    </Frame>
  );
};

// ─── Bonnes pratiques ou pièges : jeu de tri ────────────────────────────────
const M4_Tri: Page = () => (
  <Frame mod={4} kind="exercice">
    <Title>Bonne pratique ou piège ?</Title>
    <Lede>Dites-moi où va chaque étiquette : je la déplace.</Lede>
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 560, width: 820, height: 400, background: T.green.bg, boxShadow: `inset 0 0 0 2px ${C.green}` }}>
      <div style={{ padding: '16px 22px', fontSize: 24, fontWeight: 700, color: T.green.fg }}>Bonne pratique</div>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 980, top: 560, width: 820, height: 400, background: T.coral.bg, boxShadow: `inset 0 0 0 2px ${C.coral}` }}>
      <div style={{ padding: '16px 22px', fontSize: 24, fontWeight: 700, color: T.coral.fg }}>Piège</div>
    </div>
    <Drag x={120} y={290} w={400} tone="grey" size={22}>Découper une grosse tâche en petites étapes</Drag>
    <Drag x={540} y={290} w={400} tone="grey" size={22}>Tout demander dans un seul prompt géant</Drag>
    <Drag x={960} y={290} w={400} tone="grey" size={22}>Garder ouverts les fichiers qui servent d’exemple</Drag>
    <Drag x={1380} y={290} w={420} tone="grey" size={22}>Écrire en majuscules pour « insister »</Drag>
    <Drag x={120} y={410} w={400} tone="grey" size={22}>Donner un exemple du format attendu</Drag>
    <Drag x={540} y={410} w={400} tone="grey" size={22}>Garder 20 onglets sans rapport ouverts</Drag>
    <Drag x={960} y={410} w={400} tone="grey" size={22}>Nommer clairement : calculerPrix()</Drag>
    <Drag x={1380} y={410} w={420} tone="grey" size={22}>Rester dans la même conversation pour tout</Drag>
  </Frame>
);

// ─── Lab 3 ──────────────────────────────────────────────────────────────────
const M4_Lab3: Page = () => (
  <Selon
    fill
    own={
      <AtelierPage
          mod={4}
          n="Lab 3"
          title="Prompts : du vague au précis"
          minutes={20}
          timerId="lab-3"
          objective={<>Comparer un prompt vague et un prompt structuré, puis générer des données de test avec le few-shot.</>}
          deliver={<>validerPlaque et validerEmail dans <strong>src/validation.js</strong>, testées, et <strong>data/trajets-demo.json</strong> (10 trajets).</>}
          crit={
            <>
              <CheckItem id="l3a" size={22}>Les deux versions comparées</CheckItem>
              <CheckItem id="l3b" size={22}>Regex testées, cas invalides compris</CheckItem>
              <CheckItem id="l3c" size={22}>10 trajets au bon format, cas limites inclus</CheckItem>
            </>
          }
        >
          <Do n={1}>Dans le Chat (Ask) : « valide une plaque ». Notez ce qui manque.</Do>
          <Do n={2}>Recommencez avec un prompt en 5 ingrédients (modèle dans le guide). Comparez.</Do>
          <Do n={3}>Même méthode pour validerEmail. Demandez les tests, puis npm test.</Do>
          <Do n={4}>Few-shot : collez 3 trajets d’exemple (dont un complet et un gratuit) et demandez-en 10.</Do>
          <Do n={5}>Vérifiez le JSON : format, dates, cas limites. Corrigez par un prompt court.</Do>
        </AtelierPage>
    }
    go={
      <AtelierPage
        mod={4}
        n="Lab 3"
        title="Using advanced GitHub Copilot features"
        minutes={20}
        timerId="lab-3"
        tools="Portail GoDeploy · GitHub Codespaces dans le navigateur · votre compte GitHub (Copilot Free ou Pro)"
        source={<>Using advanced GitHub Copilot features, parts 1 et 2 · Codespace <strong>MicrosoftDocs/mslearn-advanced-copilot</strong></>}
        objective={<>Faire évoluer une API Python (Travel Weather) en affinant ses prompts : une route, son test, puis la documentation du projet.</>}
        deliver={<>La route <strong>/countries/{'{country}'}</strong>, un test pour l’Espagne qui passe, et un README qui explique comment lancer le projet.</>}
        crit={
          <>
            <CheckItem id="g3a" size={22}>Prompt affiné jusqu’au bon résultat</CheckItem>
            <CheckItem id="g3b" size={22}>Test corrigé en donnant du contexte</CheckItem>
            <CheckItem id="g3c" size={22}>README généré, puis relu</CheckItem>
          </>
        }
      >
        <Do n={1}>Partie 1 : lancez le Codespace codespaces.new/MicrosoftDocs/mslearn-advanced-copilot. L’API démarre sur le port 8000.</Do>
        <Do n={2}>Partie 2 : dans main.py, Ctrl+I : « Create a new route that exposes the cities of a country/region. » Essayez, affinez.</Do>
        <Do n={3}>Sélectionnez la route : /tests pour un test avec l’Espagne. Il est faux ? Dites-le au Chat, avec le contexte.</Do>
        <Do n={4}>README.md : demandez au Chat (#codebase ou @workspace) comment lancer le projet, puis documentez.</Do>
        <Do n={5}>Comparez : qu’est-ce qui a amélioré la réponse, le contexte ou la formulation ?</Do>
      </AtelierPage>
    }
  />
);

const M4_Synth: Page = () => (
  <SynthPage mod={4} title="Module 4 · Ce qu’il faut retenir" poste={<>Gardez un modèle de prompt en 5 ingrédients, et un fichier de prompt pour vos données de test.</>}>
    <SynthRow n={1} tone="rasp" d={100}>
      Contexte, intention, contraintes, exemples, format. Les « 4 S » : Single, Specific, Short, Surround.
    </SynthRow>
    <SynthRow n={2} tone="rasp" d={200}>
      Zero-shot : aucun exemple. Few-shot : plusieurs exemples pour imposer le format.
    </SynthRow>
    <SynthRow n={3} tone="rasp" d={300}>
      L’historique fait partie du prompt : un sujet = une conversation.
    </SynthRow>
    <SynthRow n={4} tone="rasp" d={400}>
      Contexte ciblé plutôt que massif : les bons fichiers, de bons noms.
    </SynthRow>
  </SynthPage>
);

// ═══ 50-m5 ═════════════════════════════════════════════════════════════

// ─── Module 5 · Productivité, tests et sécurité (10–15 %) ────────────────────

const M5_Section: Page = () => (
  <Section n={5} title="Productivité, tests et sécurité" sub="Générer, refactorer, documenter, moderniser du code legacy, écrire des tests et des assertions, corriger failles et lenteurs." dur="50 min · lab 4" kind="atelier">
    <SecItem n={1}>Les cas d’usage du quotidien</SecItem>
    <SecItem n={2}>Moderniser du code legacy</SecItem>
    <SecItem n={3}>Tests unitaires, d’intégration, cas limites</SecItem>
    <SecItem n={4}>Sécurité et performance · lab 4</SecItem>
  </Section>
);

// ─── Cas d'usage ────────────────────────────────────────────────────────────
const USES: [string, IconName, string, string, string][] = [
  ['gen', 'code', 'Générer', '« Écris une fonction qui regroupe les trajets par ville d’arrivée. »', 'Du code à partir d’une intention : commentaire, Chat ou agent.'],
  ['refa', 'layers', 'Refactorer', '« Extrais la validation de reserverPlace dans une fonction dédiée, sans changer le comportement. »', 'Toujours avec des tests verts avant et après : le risque, c’est la régression.'],
  ['doc', 'doc', 'Documenter', '/doc sur la sélection, ou « Écris la section Installation du README. »', 'JSDoc, README, messages de commit, résumés de PR.'],
  ['learn', 'book', 'Apprendre', '« Explique ce module comme à un nouvel arrivant. » /explain', 'Moins de recherches hors de l’IDE : moins de changements de contexte.'],
  ['data', 'database', 'Données d’exemple', '« Génère 20 trajets réalistes, dont 3 complets, au format de data/trajets.json. »', 'Jeux de test, fixtures, données de démo, sans données réelles.'],
  ['conv', 'loop', 'Convertir', '« Convertis ce fichier JavaScript en TypeScript avec des types stricts. »', 'Changer de langage, de version, de bibliothèque. Une regex depuis une phrase.'],
];
const M5_Usages: Page = () => (
  <Frame mod={5}>
    <Title>Les cas d’usage qui font gagner du temps</Title>
    <Tabs initial="gen" style={{ position: 'absolute', left: 120, top: 210, width: 1680 }}>
      <div className={A.in} style={{ display: 'flex', gap: 10 }}>
        {USES.map(([id, icon, t]) => (
          <TabBtn key={id} id={id} icon={icon}>
            {t}
          </TabBtn>
        ))}
      </div>
      {USES.map(([id, icon, t, prompt, why]) => (
        <TabPane key={id} id={id}>
          <div style={{ marginTop: 34, display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: 30 }}>
            <div style={{ position: 'relative', overflow: 'hidden', boxSizing: 'border-box', height: 520, padding: '36px 38px', background: C.rasp, color: '#fff' }}>
              <Ribbon kind="wave" left={330} top={250} width={360} height={300} stroke={24} anim={false} />
              <Icon name={icon} size={64} color={C.aqua} />
              <div style={{ position: 'relative', marginTop: 22, fontFamily: display, fontSize: 56, lineHeight: 1.05 }}>{t}</div>
              <div style={{ position: 'relative', marginTop: 20, fontSize: 28, lineHeight: 1.4 }}>{why}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <PromptBox label="Exemple de demande" size={27}>
                {prompt}
              </PromptBox>
              <Callout tone="teal" icon="checkCircle" title="Le réflexe" size={25}>
                Relire, lancer les tests, et garder la main sur l’architecture : Copilot accélère, il ne décide pas.
              </Callout>
            </div>
          </div>
        </TabPane>
      ))}
    </Tabs>
  </Frame>
);

// ─── Démo : moderniser du legacy ────────────────────────────────────────────
const M5_Legacy: Page = () => (
  <Frame mod={5} kind="demo" beats={3}>
    <Title>Démo · moderniser un module legacy</Title>
    <Lede>src/legacy/notifications.js : des rappels imbriqués, écrits il y a dix ans.</Lede>
    <Code title="Avant" size={19} cls={A.in} style={{ position: 'absolute', left: 120, top: 280, width: 800, ...dl(100) }}>
      <Jk>var</Jk> notifier = <Jk>function</Jk>(id, cb) {'{'}
      {'\n  '}lireTrajet(id, <Jk>function</Jk>(err, t) {'{'}
      {'\n    '}
      <Jk>if</Jk> (err) <Jk>return</Jk> cb(err);
      {'\n    '}lirePassagers(t, <Jk>function</Jk>(err, ps) {'{'}
      {'\n      '}
      <Jk>if</Jk> (err) <Jk>return</Jk> cb(err);
      {'\n      '}envoyer(ps, <Jk>function</Jk>(err) {'{'}
      {'\n        '}cb(err, ps.length);
      {'\n      '}
      {'});\n    });\n  });\n};'}
    </Code>
    <PromptBox label="La demande" size={22} cls={b.on(1)} style={{ position: 'absolute', left: 120, top: 760, width: 800 }}>
      « Réécris notifier en async/await avec les versions promesses des fonctions. Garde la même signature publique, et vérifie avec les tests existants. »
    </PromptBox>
    <Code title="Après" size={19} cls={b.left(2)} style={{ position: 'absolute', left: 1000, top: 280, width: 800 }}>
      <Jk>export async function</Jk> notifier(id) {'{'}
      {'\n  '}
      <Jk>const</Jk> trajet = <Jk>await</Jk> lireTrajet(id);
      {'\n  '}
      <Jk>const</Jk> passagers = <Jk>await</Jk> lirePassagers(trajet);
      {'\n  '}
      <Jk>await</Jk> envoyer(passagers);
      {'\n  '}
      <Jk>return</Jk> passagers.length;
      {'\n}'}
    </Code>
    <Callout tone="coral" icon="alert" title="Attention à la signature" size={22} cls={b.on(3)} style={{ position: 'absolute', left: 1000, top: 620, width: 800 }}>
      La version moderne renvoie une promesse : les appelants qui passaient un rappel cassent. Copilot l’a-t-il signalé ? Les tests vous le diront.
    </Callout>
  </Frame>
);

// ─── Tests ──────────────────────────────────────────────────────────────────
const M5_Tests: Page = () => (
  <Frame mod={5} beats={3}>
    <Title>Des tests avec Copilot : d’abord la spécification</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 760, display: 'flex', flexDirection: 'column', gap: 18 }}>
      {(
        [
          ['coral', 'Rouge', 'J’écris le test d’abord : il décrit le comportement voulu, et il échoue.', 0],
          ['green', 'Vert', 'Je demande l’implémentation qui fait passer ce test.', 1],
          ['blue', 'Refactor', 'J’améliore le code, les tests restent verts.', 2],
        ] as [Tone, string, string, number][]
      ).map(([tone, t, s, beat]) => (
        <div key={t} className={beat ? b.left(beat) : A.left} style={{ display: 'flex', gap: 20, alignItems: 'center', padding: '22px 26px', background: T[tone].bg, boxShadow: `inset 8px 0 0 ${STRONG[tone]}` }}>
          <span style={{ fontFamily: display, fontSize: 44, color: T[tone].fg, width: 170 }}>{t}</span>
          <span style={{ fontSize: 24, lineHeight: 1.4, color: C.ink }}>{s}</span>
        </div>
      ))}
      <Callout tone="violet" icon="flag" title="À l’examen" size={22} cls={b.on(3)}>
        En TDD, on écrit le test d’abord, puis on demande l’implémentation. /tests génère des tests unitaires ; un test d’intégration vérifie plusieurs modules ensemble (ici : la route HTTP).
      </Callout>
    </div>
    <Code title="test/trajets.test.js (généré, relu)" size={19} cls={A.right} style={{ position: 'absolute', left: 940, top: 220, width: 860, ...dl(200) }}>
      <Jk>import</Jk> {'{ test }'} <Jk>from</Jk> <Js>'node:test'</Js>;{'\n'}
      <Jk>import</Jk> assert <Jk>from</Jk> <Js>'node:assert/strict'</Js>;{'\n\n'}
      test(<Js>'refuse plus de places que disponibles'</Js>, () ={'>'} {'{'}
      {'\n  '}
      <Jk>const</Jk> t = {'{ placesLibres: 2, passagers: [] }'};{'\n  '}
      assert.throws(() ={'>'} reserverPlace(t, <Jn>3</Jn>, <Js>'ana'</Js>), /complet/);
      {'\n  '}assert.equal(t.placesLibres, <Jn>2</Jn>);{'  '}
      <Jc>// rien n’a bougé</Jc>
      {'\n});\n\n'}
      test(<Js>'refuse un nombre de places nul ou négatif'</Js>, () ={'>'} {'{'}
      {'\n  '}assert.throws(() ={'>'} reserverPlace(t, <Jn>0</Jn>, <Js>'ana'</Js>));
      {'\n});'}
    </Code>
  </Frame>
);

// ─── Exercice : les cas limites ─────────────────────────────────────────────
const EDGE: [string, string][] = [
  ['0 place demandée', 'Refuser : nombre entier ≥ 1'],
  ['Nombre négatif ou décimal', 'Refuser : 1,5 place n’existe pas'],
  ['Plus de places que libres', 'Refuser, sans modifier le trajet'],
  ['Trajet déjà parti', 'Refuser : date passée'],
  ['Même passager deux fois', 'Refuser ou cumuler : à décider !'],
  ['Conducteur passager', 'Refuser : il est déjà dans la voiture'],
  ['Passager vide ou absent', 'Refuser : identifiant obligatoire'],
  ['Deux réservations en même temps', 'Concurrence : au-delà du test unitaire'],
];
const EdgeFront = ({ n }: { n: number }) => (
  <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
    <Num n={n} size={46} />
    <span style={{ fontSize: 24, color: C.muted }}>Cas limite ?</span>
  </div>
);
const M5_CasLimites: Page = () => (
  <Frame mod={5} kind="exercice">
    <Title>Chasse aux cas limites : reserverPlace(trajet, nombre, passager)</Title>
    <Lede>Annoncez un cas limite au micro : je retourne la carte correspondante. Copilot les a-t-il tous trouvés ?</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22 }}>
      {EDGE.map(([t, s], i) => (
        <FlipCard key={t} w={403} h={250} cls={A.in} style={dl(80 + i * 60)} backTone={i === 7 ? 'yellow' : 'green'}
          front={<EdgeFront n={i + 1} />}
          back={
            <div>
              <div style={{ fontSize: 27, fontWeight: 700, color: C.ink }}>{t}</div>
              <div style={{ marginTop: 10, fontSize: 22, lineHeight: 1.4, color: C.soft }}>{s}</div>
            </div>
          }
        />
      ))}
    </div>
    <PromptBox label="Le prompt qui fait gagner du temps" size={23} cls={A.in} style={{ position: 'absolute', left: 120, top: 860, width: 1680, ...dl(700) }}>
      « Liste les cas limites de reserverPlace, puis écris une assertion pour chacun. »
    </PromptBox>
  </Frame>
);

// ─── Sécurité et performance : repérez les failles ──────────────────────────
const SrvLine = ({ n, children, bad }: { n: number; children?: ReactNode; bad?: boolean }) => (
  <div style={{ display: 'flex', fontFamily: mono, fontSize: 19, lineHeight: '33px', background: bad ? 'rgba(200,85,61,.14)' : 'transparent' }}>
    <span style={{ width: 46, flex: 'none', textAlign: 'right', paddingRight: 14, color: '#7D8B8D' }}>{n}</span>
    <span style={{ whiteSpace: 'pre', color: '#E8EEEE' }}>{children}</span>
  </div>
);
const M5_Securite: Page = () => (
  <Frame mod={5} kind="exercice">
    <Title>Repérez les failles de src/server.js</Title>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 200, width: 1000, height: 760, boxSizing: 'border-box', padding: '16px 0', background: '#1E2A2C', ...dl(100) }}>
      <SrvLine n={3}>const CLE_CARTES = "sk_live_9f2c41aa0d";</SrvLine>
      <SrvLine n={4} />
      <SrvLine n={5}>if (url.pathname === "/recherche") {'{'}</SrvLine>
      <SrvLine n={6}>  const q = url.searchParams.get("q");</SrvLine>
      <SrvLine n={7}>  res.end(`&lt;h1&gt;Résultats pour ${'{'}q{'}'}&lt;/h1&gt;`);</SrvLine>
      <SrvLine n={8}>{'}'}</SrvLine>
      <SrvLine n={9} />
      <SrvLine n={10}>if (url.pathname === "/export") {'{'}</SrvLine>
      <SrvLine n={11}>  const f = url.searchParams.get("fichier");</SrvLine>
      <SrvLine n={12}>  res.end(readFileSync("data/" + f));</SrvLine>
      <SrvLine n={13}>{'}'}</SrvLine>
      <SrvLine n={14} />
      <SrvLine n={15}>const sql = "SELECT * FROM trajets</SrvLine>
      <SrvLine n={16}>  WHERE ville = '" + ville + "'";</SrvLine>
      <SrvLine n={17} />
      <SrvLine n={18}>for (const r of reservations)</SrvLine>
      <SrvLine n={19}>  r.trajet = trajets.find(t =&gt; t.id === r.id);</SrvLine>
    </div>
    <HotspotBoard x={1170} y={200} w={630} title="Failles repérées" intro={<Hint>Annoncez une faille et sa ligne : je clique le repère.</Hint>}>
      <Hotspot n={1} x={1040} y={232} title="Secret en dur (ligne 3)" tag="secret">
        Il finit dans l’historique Git. → process.env.CLE_CARTES, et secret scanning avec protection au push.
      </Hotspot>
      <Hotspot n={2} x={1040} y={331} title="XSS (ligne 7)" tag="injection">
        q est renvoyé tel quel dans du HTML. → Échapper la sortie (ou ne renvoyer que du JSON), valider l’entrée.
      </Hotspot>
      <Hotspot n={3} x={1040} y={463} title="Traversée de chemin (ligne 12)" tag="fichiers">
        fichier=../../.env lit n’importe quel fichier. → Liste blanche de noms, path.basename, vérifier le dossier final.
      </Hotspot>
      <Hotspot n={4} x={1040} y={562} title="Injection SQL (lignes 15-16)" tag="injection">
        La valeur est concaténée dans la requête. → Requête paramétrée.
      </Hotspot>
      <Hotspot n={5} x={1040} y={661} title="Performance (lignes 18-19)" tag="perf">
        find dans une boucle : O(n × m). → Indexer les trajets dans une Map une fois, puis lire en O(1).
      </Hotspot>
    </HotspotBoard>
  </Frame>
);

// ─── Lab 4 ──────────────────────────────────────────────────────────────────
const M5_Lab4: Page = () => (
  <Selon
    fill
    own={
      <AtelierPage
          mod={5}
          n="Lab 4"
          title="Tests, failles et code legacy"
          minutes={30}
          timerId="lab-4"
          objective={<>Couvrir reserverPlace par des tests de cas limites, corriger les failles de server.js, moderniser le module legacy.</>}
          deliver={<>Des tests de cas limites verts, server.js corrigé (secret, XSS, chemin), notifications.js en async/await.</>}
          crit={
            <>
              <CheckItem id="l4a" size={22}>Au moins 5 cas limites testés</CheckItem>
              <CheckItem id="l4b" size={22}>3 failles corrigées, correctifs relus</CheckItem>
              <CheckItem id="l4c" size={22}>Legacy modernisé, tests verts</CheckItem>
            </>
          }
        >
          <Do n={1}>Sélectionnez reserverPlace : /tests. Puis « Liste les cas limites et ajoute une assertion pour chacun ».</Do>
          <Do n={2}>npm test. Un cas échoue ? Corrigez la fonction, pas le test, sauf s’il est faux.</Do>
          <Do n={3}>Ouvrez src/server.js : « Fais une revue de sécurité de ce fichier, classe les failles par gravité ».</Do>
          <Do n={4}>Corrigez les failles une par une avec Copilot. Relancez npm test après chacune.</Do>
          <Do n={5}>src/legacy/notifications.js : modernisez en async/await, en gardant les tests verts.</Do>
        </AtelierPage>
    }
    go={
      <AtelierPage
        mod={5}
        n="Lab 4"
        title="Develop unit tests using GitHub Copilot"
        minutes={30}
        timerId="lab-4"
        tools="Environnement de lab GoDeploy (Git, .NET SDK 9, VS Code + C# Dev Kit) · votre compte GitHub"
        source={<>Develop unit tests using GitHub Copilot · application <strong>MicrosoftLearning/mslearn-github-copilot-dev</strong> (C#)</>}
        objective={<>Étendre le projet de tests unitaires d’une application de bibliothèque : une nouvelle classe de tests en mode Agent, des tests ciblés, puis l’exécution.</>}
        deliver={<>Une classe de tests pour l’accès aux données et des tests de <strong>GetLoan</strong> qui passent.</>}
        crit={
          <>
            <CheckItem id="g4a" size={22}>Approche de test existante comprise</CheckItem>
            <CheckItem id="g4b" size={22}>Tests générés puis relus, cas limites compris</CheckItem>
            <CheckItem id="g4c" size={22}>dotnet test : tout est vert</CheckItem>
          </>
        }
      >
        <Do n={1}>GoDeploy › Develop unit tests : téléchargez et dézippez AZ2007LabAppM4.zip, ouvrez la solution dans VS Code.</Do>
        <Do n={2}>Demandez au Chat (Ask) d’expliquer l’approche du projet UnitTests existant.</Do>
        <Do n={3}>Mode Agent : créez la nouvelle classe de tests pour les classes d’accès aux données.</Do>
        <Do n={4}>Générez les tests de GetLoan, puis demandez les cas limites oubliés.</Do>
        <Do n={5}>Lancez les tests, corrigez ce qui échoue, relisez chaque assertion.</Do>
      </AtelierPage>
    }
  />
);

const M5_Synth: Page = () => (
  <SynthPage mod={5} title="Module 5 · Ce qu’il faut retenir" poste={<>Avant chaque refactoring : des tests verts. Après chaque génération : « quels cas limites ? ».</>}>
    <SynthRow n={1} tone="rasp" d={100}>
      Générer, refactorer, documenter, apprendre, données d’exemple, convertir, moderniser.
    </SynthRow>
    <SynthRow n={2} tone="rasp" d={200}>
      Refactoring : le risque, c’est la régression. Les tests sont votre filet.
    </SynthRow>
    <SynthRow n={3} tone="rasp" d={300}>
      /tests pour les tests unitaires ; en TDD, le test d’abord ; demandez les cas limites.
    </SynthRow>
    <SynthRow n={4} tone="rasp" d={400}>
      Copilot aide à repérer secrets, XSS, injections et lenteurs. La validation reste humaine.
    </SynthRow>
  </SynthPage>
);

// ═══ 60-m6 ═════════════════════════════════════════════════════════════

// ─── Module 6 · Confidentialité, exclusions de contenu et garde-fous (10–15 %) ─

const M6_Section: Page = () => (
  <Section n={6} title="Confidentialité, exclusions et garde-fous" sub="Exclure des fichiers, régler l’éditeur, filtrer le code public, savoir à qui appartient le code, dépanner." dur="25 min">
    <SecItem n={1}>Les exclusions de contenu</SecItem>
    <SecItem n={2}>Les réglages de l’éditeur</SecItem>
    <SecItem n={3}>Le filtre du code public, la propriété des sorties</SecItem>
    <SecItem n={4}>Dépanner suggestions et exclusions</SecItem>
  </Section>
);

// ─── Exclusions de contenu ──────────────────────────────────────────────────
const M6_Exclusions: Page = () => (
  <Frame mod={6} beats={3}>
    <Title>Exclure des fichiers de Copilot</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 800, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card icon="lock" title="Ce que ça fait" size={23} pad={26} cls={A.in} style={dl(100)}>
        Dans un fichier exclu : pas de suggestion inline, et son contenu ne sert pas de contexte aux autres suggestions ni au Chat.
      </Card>
      <Card icon="users" title="Qui le configure" size={23} pad={26} cls={b.on(1)}>
        L’administrateur d’un dépôt, le propriétaire d’une organisation, ou l’entreprise. Offres <strong>Business et Enterprise</strong> seulement.
      </Card>
      <Card icon="clock" title="Quand c’est actif" size={23} pad={26} cls={b.on(2)}>
        Jusqu’à 30 minutes pour se propager aux IDE ; recharger la fenêtre accélère la prise en compte.
      </Card>
    </div>
    <div style={{ position: 'absolute', left: 980, top: 220, width: 820 }}>
      <Code title="Réglages du dépôt › Copilot › Exclusion de contenu" size={21} cls={A.right} style={dl(200)}>
        <Jc># Chemins relatifs à la racine du dépôt</Jc>
        {'\n'}- <Js>"/secrets.json"</Js>
        {'\n'}- <Js>"**/.env"</Js>
        {'\n'}- <Js>"/config/**"</Js>
        {'\n\n'}
        <Jc># Au niveau organisation : par dépôt</Jc>
        {'\n'}
        <Jk>covoit</Jk>:{'\n'}  - <Js>"/data/clients/**"</Js>
        {'\n'}
        <Jk>"*"</Jk>:{'\n'}  - <Js>"**/*.pem"</Js>
      </Code>
      <Callout tone="coral" icon="alert" title="Les limites à connaître" size={22} cls={b.on(3)} style={{ marginTop: 20 }}>
        D’après la documentation GitHub, les exclusions ne sont pas appliquées par Copilot CLI, l’agent cloud ni le mode Agent de l’IDE. Ni les liens symboliques, ni les infos que l’IDE fournit lui-même (types, signatures).
      </Callout>
    </div>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 950, ...dl(700) }}>
      Limites vérifiées en décembre 2026 (« Configuring content exclusion ») : la liste évolue, revérifiez.
    </Verified>
  </Frame>
);

// ─── Réglages de l'éditeur ──────────────────────────────────────────────────
const M6_Editeur: Page = () => (
  <Frame mod={6}>
    <Title>Les réglages de l’éditeur et du compte</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 820 }}>
      <Code title="settings.json de VS Code" size={21} cls={A.in} style={dl(100)}>
        {'"'}
        <Jk>github.copilot.enable</Jk>
        {'": {\n  '}
        <Js>"*"</Js>: <Jn>true</Jn>,{'\n  '}
        <Js>"markdown"</Js>: <Jn>false</Jn>,{'\n  '}
        <Js>"plaintext"</Js>: <Jn>false</Jn>
        {'\n}'}
      </Code>
      <div className={A.in} style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 14, ...dl(300) }}>
        <Bullet size={24}>Activer ou désactiver par langage, par espace de travail</Bullet>
        <Bullet size={24}>Mettre en pause l’inline depuis l’icône de la barre d’état</Bullet>
        <Bullet size={24}>Choisir les modèles disponibles (si l’offre le permet)</Bullet>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 1020, top: 220, width: 780, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Card icon="user" title="Sur github.com/settings/copilot" size={23} pad={26} cls={A.right} style={dl(200)}>
        Offres individuelles : suggestions correspondant au code public, usage de vos données, fonctions en préversion, MCP.
      </Card>
      <Card icon="org" title="En organisation" size={23} pad={26} cls={A.right} style={dl(320)}>
        Les politiques de l’organisation priment : un réglage verrouillé apparaît grisé dans vos paramètres.
      </Card>
    </div>
  </Frame>
);

// ─── Le filtre du code public ───────────────────────────────────────────────
const M6_CodePublic: Page = () => {
  const [block, setBlock] = useState(true);
  return (
    <Frame mod={6}>
      <Title>Suggestions qui correspondent au code public</Title>
      <Lede>Copilot compare la suggestion (et environ 150 caractères autour) au code public de GitHub.</Lede>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 280, display: 'flex', alignItems: 'center', gap: 24, ...dl(100) }}>
        <span style={{ fontSize: 26, fontWeight: 700, color: C.ink }}>Politique :</span>
        <Seg
          options={[
            ['block', 'Bloquer'],
            ['allow', 'Autoriser'],
          ] as const}
          value={block ? 'block' : 'allow'}
          onChange={(v) => setBlock(v === 'block')}
          size={24}
        />
      </div>
      <div key={String(block)} className={A.in} style={{ position: 'absolute', left: 120, top: 380, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, animationDuration: '400ms' } as CSSProperties}>
        {block ? (
          <>
            <Card icon="shield" title="La suggestion est écartée" size={25} pad={32}>
              Si elle correspond à du code public, Copilot ne la propose pas. Vous recevez une autre suggestion, ou rien.
            </Card>
            <Card icon="scale" title="Côté juridique" size={25} pad={32}>
              C’est la configuration à garder pour bénéficier de l’indemnisation en propriété intellectuelle des offres Business et Enterprise.
            </Card>
          </>
        ) : (
          <>
            <Card icon="link" title="Elle est proposée, avec sa référence" size={25} pad={32}>
              Le référencement du code (code referencing) indique le dépôt d’origine et sa licence : dans l’IDE (journal Copilot) et sur github.com.
            </Card>
            <Card icon="alert" title="À vous de vérifier la licence" size={25} pad={32}>
              Une licence copyleft peut imposer des obligations à votre projet. En cas de doute : refusez la suggestion.
            </Card>
          </>
        )}
      </div>
      <Callout tone="violet" icon="flag" title="À l’examen" size={23} cls={A.in} style={{ position: 'absolute', left: 120, top: 760, width: 1680, ...dl(500) }}>
        Le filtre se règle dans les paramètres personnels (offres individuelles) ou par politique d’organisation. Il fait partie des garde-fous, avec les exclusions et la revue humaine.
      </Callout>
    </Frame>
  );
};

// ─── Propriété et limites des sorties ───────────────────────────────────────
const M6_Propriete: Page = () => (
  <Frame mod={6}>
    <Title>À qui appartient le code généré ?</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
      <Card icon="user" title="À vous" size={25} pad={30} cls={A.in} style={{ height: 380, ...dl(100) }}>
        GitHub ne revendique pas la propriété des suggestions. Le code que vous acceptez est le vôtre, comme le code que vous écrivez.
      </Card>
      <Card icon="humanCheck" title="Votre responsabilité" size={25} pad={30} cls={A.in} style={{ height: 380, ...dl(220) }}>
        Vous répondez de sa qualité, de sa sécurité et du respect des licences : relire et tester restent obligatoires.
      </Card>
      <Card icon="scale" title="L’indemnisation PI" size={25} pad={30} cls={A.in} style={{ height: 380, ...dl(340) }}>
        Business et Enterprise : GitHub défend le client contre certaines réclamations de propriété intellectuelle, filtre du code public activé.
      </Card>
    </div>
    <Callout tone="coral" icon="alert" title="Les limites des sorties" size={24} cls={A.in} style={{ position: 'absolute', left: 120, top: 660, width: 1680, ...dl(500) }}>
      Une sortie peut être fausse, non sûre, datée, ou proche d’un code sous licence. Aucune garantie de résultat : Copilot est un assistant, pas un auteur.
    </Callout>
  </Frame>
);

// ─── Dépannage (arbre de décision) ──────────────────────────────────────────
const TROUBLE: { id: string; sym: string; steps: string[] }[] = [
  { id: 'none', sym: 'Aucune suggestion', steps: ['Icône de la barre d’état : connecté ? En pause ?', 'Langage désactivé dans github.copilot.enable ?', 'Fichier exclu par la politique ?', 'Réseau : proxy, pare-feu, certificat d’entreprise', 'Copilot Free : quota de 2 000 complétions atteint ?'] },
  { id: 'excl', sym: 'L’exclusion ne s’applique pas', steps: ['Attendre jusqu’à 30 minutes, puis recharger la fenêtre', 'Vérifier la syntaxe des chemins (racine, **)', 'Mode Agent, CLI ou agent cloud : non couverts', 'Le dépôt est-il bien celui configuré ?'] },
  { id: 'bad', sym: 'Suggestions hors sujet', steps: ['Ouvrir les fichiers utiles, fermer les autres', 'Un commentaire plus précis, des noms explicites', 'Nouvelle conversation, références #file', 'Instructions du dépôt à jour ?'] },
  { id: 'chat', sym: 'Le Chat refuse ou s’arrête', steps: ['Crédits IA épuisés ou limite de débit', 'Politique : modèle ou fonction désactivé', 'Conversation trop longue : /compact ou nouvelle', 'Journaux : Sortie › GitHub Copilot'] },
];
const M6_Depannage: Page = () => {
  const [cur, setCur] = useState('none');
  const t = TROUBLE.find((x) => x.id === cur) ?? TROUBLE[0];
  return (
    <Frame mod={6} kind="exercice">
      <Title>Dépanner : du symptôme à la cause</Title>
      <Lede>Choisissez un symptôme. Dites-moi d’abord ce que vous vérifieriez.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 290, width: 600, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {TROUBLE.map((x, i) => {
          const on = x.id === cur;
          return (
            <button
              key={x.id}
              type="button"
              data-osd-interactive
              onClick={(e) => {
                e.currentTarget.blur();
                setCur(x.id);
              }}
              className={A.left}
              style={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', padding: '24px 28px', display: 'flex', alignItems: 'center', gap: 18, fontSize: 28, fontWeight: 700, color: on ? '#fff' : C.ink, background: on ? C.rasp : C.card, boxShadow: on ? 'none' : SHADOW, ...dl(100 + i * 90) }}
            >
              <Icon name="alert" size={32} color={on ? C.aqua : C.rasp} />
              {x.sym}
            </button>
          );
        })}
      </div>
      <div key={cur} className={A.right} style={{ position: 'absolute', left: 800, top: 290, width: 1000, display: 'flex', flexDirection: 'column', gap: 14, animationDuration: '400ms' } as CSSProperties}>
        <Eyebrow>Dans l’ordre</Eyebrow>
        {t.steps.map((s, i) => (
          <div key={s} className={A.in} style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '18px 22px', background: C.panel, fontSize: 26, color: C.ink, ...dl(i * 90) }}>
            <Num n={i + 1} size={40} />
            {s}
          </div>
        ))}
      </div>
    </Frame>
  );
};

const M6_Synth: Page = () => (
  <SynthPage mod={6} title="Module 6 · Ce qu’il faut retenir" poste={<>Vérifiez ce soir votre réglage « code public » et l’usage de vos données sur github.com/settings/copilot.</>}>
    <SynthRow n={1} tone="rasp" d={100}>
      Exclusions : dépôt, organisation, entreprise ; Business et Enterprise ; jusqu’à 30 minutes.
    </SynthRow>
    <SynthRow n={2} tone="rasp" d={200}>
      Elles ne couvrent pas tout : mode Agent, CLI, agent cloud selon la documentation.
    </SynthRow>
    <SynthRow n={3} tone="rasp" d={300}>
      Code public : Bloquer, ou Autoriser avec référence et licence.
    </SynthRow>
    <SynthRow n={4} tone="rasp" d={400}>
      Le code accepté est le vôtre, et votre responsabilité.
    </SynthRow>
  </SynthPage>
);

// ═══ 80-exam ═══════════════════════════════════════════════════════════

// ─── Module 7 · Examen blanc : 50 questions (banque .gh3-build/exam.json) ────

type ExamQ = { n: number; mod: number; q: string; opts: string[]; ok: number; why: string };
const EXAM: ExamQ[] = [
  {"n":1,"mod":2,"q":"Sur quoi GitHub Copilot s’appuie-t-il pour générer ses suggestions ?","opts":["Un seul modèle fixe, identique pour toutes les fonctions.","Des modèles d’IA qui varient selon les fonctionnalités et les offres.","Une base de règles statiques écrite par GitHub.","Un moteur hors ligne installé avec l’extension."],"ok":1,"why":"Copilot s’appuie sur différents modèles selon l’expérience (inline, Chat, agent) et l’offre utilisée."},
  {"n":2,"mod":2,"q":"Quel contexte Copilot utilise-t-il généralement pour générer une suggestion ?","opts":["Uniquement le nom du fichier.","Le contenu de tout le disque dur.","Aucune donnée locale.","Le code, les commentaires et les éléments pertinents du projet."],"ok":3,"why":"Copilot exploite le contexte local pertinent : code autour du curseur, commentaires, onglets voisins, références."},
  {"n":3,"mod":3,"q":"Quelle est la principale méthode pour intégrer GitHub Copilot dans un IDE ?","opts":["Modifier le code source de l’éditeur.","Installer l’extension officielle GitHub Copilot depuis la marketplace de l’IDE.","Exécuter un script bash fourni par le support.","Télécharger un navigateur dédié au développement cloud."],"ok":1,"why":"L’intégration passe par l’extension officielle des IDE pris en charge (VS Code, Visual Studio, JetBrains…)."},
  {"n":4,"mod":2,"q":"Que se passe-t-il si la connexion Internet est perdue pendant l’écriture avec Copilot ?","opts":["L’IDE se ferme automatiquement.","Copilot bascule sur une base locale complète.","Les suggestions cessent de fonctionner.","Le code existant est effacé."],"ok":2,"why":"Les modèles tournent dans le cloud : sans connexion, plus de suggestions."},
  {"n":5,"mod":2,"q":"Que désigne le terme « token » dans le contexte des modèles de langage ?","opts":["Une unité de base du texte, comme un mot ou un fragment de mot.","Une clé de chiffrement.","Une monnaie virtuelle.","Un identifiant matériel."],"ok":0,"why":"Les LLM découpent le texte en tokens ; la fenêtre de contexte se mesure en tokens."},
  {"n":6,"mod":3,"q":"Comment l’utilisateur peut-il influencer le choix du modèle utilisé par Copilot Chat ?","opts":["C’est impossible : Copilot utilise un modèle universel.","En modifiant le registre du système d’exploitation.","Avec le sélecteur de modèle du Chat, selon son offre et les politiques de l’organisation.","En écrivant au support de GitHub."],"ok":2,"why":"Le Chat propose un sélecteur de modèle ; les modèles disponibles dépendent de l’offre et des politiques."},
  {"n":7,"mod":3,"q":"Quelle commande installe GitHub Copilot CLI ?","opts":["npm install -g @github/copilot","git install copilot","pip install github-copilot","copilot-cli setup --global"],"ok":0,"why":"Copilot CLI s’installe avec npm (Node.js 22+), puis se lance avec la commande copilot."},
  {"n":8,"mod":2,"q":"Comment Copilot détermine-t-il le langage de sa suggestion ?","opts":["Il le demande à l’utilisateur.","Il utilise toujours JavaScript.","Il analyse l’extension du fichier et la syntaxe du code.","Il lit les paramètres du système d’exploitation."],"ok":2,"why":"L’extension du fichier et le code autour orientent la génération."},
  {"n":9,"mod":3,"q":"Quelle action est requise après l’installation de Copilot dans un IDE ?","opts":["S’authentifier avec un compte GitHub.","Configurer un proxy local.","Saisir un numéro de carte bancaire.","Redémarrer l’ordinateur."],"ok":0,"why":"La connexion au compte GitHub active l’accès et vérifie la licence."},
  {"n":10,"mod":2,"q":"Que se passe-t-il lorsque la limite de la fenêtre de contexte est atteinte ?","opts":["Des frais supplémentaires sont facturés immédiatement.","Les informations les plus anciennes ou les moins pertinentes sont tronquées ou résumées.","L’IDE se ferme pour éviter une surcharge.","Copilot télécharge des ressources de calcul en plus."],"ok":1,"why":"La limite de tokens est stricte : Copilot omet ou résume une partie du contexte."},
  {"n":11,"mod":4,"q":"Que signifie fournir un bon contexte à Copilot ?","opts":["Lier le projet à une base de données.","Écrire le prompt en majuscules.","Verrouiller l’IDE.","Garder ouverts les fichiers pertinents et ajouter des commentaires précis."],"ok":3,"why":"Un contexte ciblé (bons fichiers, commentaires, noms) améliore la pertinence."},
  {"n":12,"mod":4,"q":"Que fait Copilot Chat quand une conversation devient trop longue pour le contexte ?","opts":["Il efface le fichier actif.","Il compacte la conversation en résumant l’historique pour libérer des tokens.","Il exige le redémarrage de l’IDE.","Il compresse les fichiers ouverts en ZIP."],"ok":1,"why":"Le compactage résume les échanges passés (automatiquement, ou avec /compact)."},
  {"n":13,"mod":3,"q":"Quelle commande slash explique un bloc de code en détail ?","opts":["/explain","/fix","/tests","/help"],"ok":0,"why":"/explain décrit le code en langage naturel."},
  {"n":14,"mod":3,"q":"Quelle commande slash propose des corrections pour des erreurs ou des bugs ?","opts":["/optimize","/fix","/doc","/clear"],"ok":1,"why":"/fix propose un correctif pour le code sélectionné ou l’erreur signalée."},
  {"n":15,"mod":3,"q":"Sur quoi se concentre le participant @terminal dans Copilot Chat ?","opts":["Il ferme l’IDE.","Les commandes shell et les erreurs de console.","Il ouvre un chat anonyme.","Il compile le code."],"ok":1,"why":"@terminal aide sur le shell, les commandes et les erreurs de build."},
  {"n":16,"mod":4,"q":"Pourquoi utiliser des exemples few-shot dans un prompt complexe ?","opts":["Pour chiffrer la requête.","Pour ralentir le modèle.","Pour contourner la licence.","Pour montrer le format attendu."],"ok":3,"why":"Les exemples aident le modèle à reproduire la structure et la variété voulues."},
  {"n":17,"mod":1,"q":"Qu’est-ce qu’une hallucination chez un assistant IA ?","opts":["Une traduction automatique.","Un refus de répondre.","Une réponse plausible mais factuellement fausse.","Un arrêt de l’ordinateur."],"ok":2,"why":"Le modèle peut inventer une fonction, une bibliothèque ou un fait."},
  {"n":18,"mod":2,"q":"Comment la fenêtre de contexte influence-t-elle Copilot Chat ?","opts":["Elle réduit l’intelligence de l’IA.","Elle limite les lignes écrites par jour.","Elle modifie la résolution de l’IDE.","Elle limite la quantité d’informations que l’IA exploite à la fois."],"ok":3,"why":"Le modèle ne tient compte que d’une quantité finie de contexte."},
  {"n":19,"mod":4,"q":"Quel commentaire guide le mieux Copilot pour générer une classe ?","opts":["Un commentaire vague.","Aucun commentaire.","Un commentaire structuré décrivant responsabilités et attributs.","Un cahier des charges externe, hors du code."],"ok":2,"why":"Plus la description est claire, plus la génération est précise."},
  {"n":20,"mod":3,"q":"Comment obtenir une suggestion de code inline sans utiliser le Chat ?","opts":["Dicter la demande au microphone.","Écrire un commentaire descriptif dans le code, puis appuyer sur Entrée.","Utiliser des commandes d’API manuelles dans le terminal.","Copier le cahier des charges dans un fichier séparé."],"ok":1,"why":"Un commentaire explicatif déclenche la complétion juste en dessous."},
  {"n":21,"mod":3,"q":"Quels modes le Chat de VS Code propose-t-il pour doser l’autonomie de Copilot ?","opts":["Sombre, clair et haute performance.","Débutant, intermédiaire et expert.","Local hors ligne et cloud synchronisé.","Ask pour discuter, Plan pour préparer, Agent pour agir (Edit, déprécié, pour modifier plusieurs fichiers)."],"ok":3,"why":"Les modes vont du conseil (Ask) à l’action outillée (Agent), en passant par le plan (Plan)."},
  {"n":22,"mod":3,"q":"Qu’est-ce qu’un agent personnalisé (fichier .agent.md) ?","opts":["Un représentant du support GitHub sur site.","Un agent configuré avec un rôle, des instructions et des outils propres à une équipe.","Un outil de surveillance du réseau.","Un raccourci pour couper la complétion."],"ok":1,"why":"Un agent personnalisé spécialise Copilot : consignes, outils autorisés, modèle."},
  {"n":23,"mod":4,"q":"Quelle formulation est la plus efficace pour créer une API ?","opts":["Crée un endpoint POST /login qui valide les entrées, utilise bcrypt et gère les erreurs.","Fais une API.","API de connexion.","Code de sécurité."],"ok":0,"why":"Des contraintes claires aident Copilot à produire une solution adaptée."},
  {"n":24,"mod":4,"q":"Quelle est la meilleure approche concernant la taille du contexte envoyé à Copilot ?","opts":["Le limiter à quatre lignes.","Lui envoyer des millions de lignes.","Travailler par modules ciblés.","Ne poser aucune limite."],"ok":2,"why":"Un contexte ciblé est plus utile qu’un contexte trop vaste."},
  {"n":25,"mod":4,"q":"Quel est l’impact d’un nommage explicite, par exemple calculerSalaire() ?","opts":["Aucun impact.","Il bloque la génération.","Il aide Copilot à déduire l’intention.","Il trompe l’IA."],"ok":2,"why":"Des noms parlants améliorent les suggestions."},
  {"n":26,"mod":5,"q":"Quelle commande est conçue pour créer des tests automatisés ?","opts":["/assert","/check","/validate","/tests"],"ok":3,"why":"/tests génère des tests unitaires pour le code sélectionné."},
  {"n":27,"mod":5,"q":"En TDD, comment utiliser Copilot correctement ?","opts":["Le laisser tout faire.","Écrire le test d’abord, puis demander l’implémentation.","Le désactiver.","Générer les tests après le code."],"ok":1,"why":"Le test sert de spécification avant l’implémentation."},
  {"n":28,"mod":5,"q":"Quel est le risque principal d’un refactoring généré par Copilot ?","opts":["Le plantage de l’IDE.","La résiliation de la licence.","Des régressions ou des cas limites oubliés.","Le changement du thème visuel."],"ok":2,"why":"Un refactoring se valide toujours par des tests."},
  {"n":29,"mod":1,"q":"Qu’est-ce que le biais d’automatisation ?","opts":["Un problème réseau.","Une optimisation automatique.","La tendance à trop faire confiance à l’IA.","Le fait que Copilot ne code qu’en Python."],"ok":2,"why":"Il faut garder un esprit critique face aux suggestions."},
  {"n":30,"mod":3,"q":"À quoi servent .github/copilot-instructions.md ou AGENTS.md dans un dépôt ?","opts":["À configurer le pare-feu de l’entreprise.","À injecter automatiquement les conventions et l’architecture du projet dans les requêtes.","À stocker les secrets de production.","À bloquer les commits des développeurs juniors."],"ok":1,"why":"Les instructions personnalisées garantissent que Copilot suit les standards du projet."},
  {"n":31,"mod":1,"q":"Pourquoi la revue de code humaine reste-t-elle obligatoire ?","opts":["L’IA n’a pas le contexte métier et peut introduire des failles.","Elle n’est plus obligatoire.","Pour pointer les heures.","Parce que les serveurs GitHub s’éteignent la nuit."],"ok":0,"why":"Le jugement humain reste indispensable."},
  {"n":32,"mod":5,"q":"Comment Copilot peut-il aider face à des vulnérabilités comme l’injection SQL ?","opts":["En ignorant la sécurité.","En réécrivant la base de données.","En bloquant le clavier.","En signalant des schémas dangereux et en proposant des alternatives plus sûres."],"ok":3,"why":"Copilot aide à éviter les schémas risqués, mais la validation reste humaine."},
  {"n":33,"mod":5,"q":"Qu’est-ce qu’une vulnérabilité « hardcoded credentials » ?","opts":["Un défaut matériel.","Une faute de frappe.","Un mot de passe trop court.","Des secrets écrits en clair dans le code."],"ok":3,"why":"Les secrets ne se stockent jamais en clair dans le code."},
  {"n":34,"mod":5,"q":"Quelle est la bonne pratique face aux risques de XSS ?","opts":["Faire confiance à la suggestion sans revue.","Vérifier l’échappement des sorties et la validation des entrées.","Désactiver les contrôles.","N’utiliser que du HTML brut."],"ok":1,"why":"La prévention du XSS repose sur l’échappement et la validation côté application."},
  {"n":35,"mod":1,"q":"Un code généré compile mais renvoie un résultat faux. De quoi s’agit-il ?","opts":["D’un bug algorithmique.","D’un crash serveur.","D’une erreur de syntaxe.","D’une incompatibilité de système."],"ok":0,"why":"Un code peut être syntaxiquement correct et logiquement faux."},
  {"n":36,"mod":5,"q":"Comment utiliser Copilot pour déboguer une erreur affichée en console ?","opts":["Réinstaller l’IDE.","Masquer la console.","Ignorer l’erreur.","Donner la trace d’erreur et le code concerné à Copilot Chat."],"ok":3,"why":"La trace d’erreur est un contexte précieux pour le diagnostic."},
  {"n":37,"mod":5,"q":"Copilot peut-il aider à convertir du code JavaScript en TypeScript ?","opts":["Oui.","Non.","Seulement pour des fichiers texte.","Seulement sous 10 lignes."],"ok":0,"why":"Il assiste la traduction entre syntaxes et langages."},
  {"n":38,"mod":4,"q":"Comment aider Copilot à respecter une architecture comme MVC ?","opts":["La décrire sur papier.","Payer une offre plus chère.","C’est impossible.","Garder ouverts des fichiers représentatifs de l’architecture."],"ok":3,"why":"Des exemples locaux bien choisis orientent les suggestions (et les fichiers d’instructions)."},
  {"n":39,"mod":1,"q":"Que faire si Copilot suggère une bibliothèque tierce inconnue ?","opts":["Vérifier son existence réelle, sa réputation et sa licence.","Supprimer le projet.","L’installer sans vérifier.","Ignorer toutes les suggestions."],"ok":0,"why":"On prévient ainsi les dépendances fictives ou malveillantes."},
  {"n":40,"mod":5,"q":"Comment Copilot simplifie-t-il l’usage des expressions régulières ?","opts":["Il les rend inutiles à tester.","Il ne les gère pas.","Il fait planter l’IDE.","Il traduit une demande en langage naturel en expression régulière."],"ok":3,"why":"C’est un bon cas d’usage, à condition de tester la regex."},
  {"n":41,"mod":3,"q":"Qu’apporte Copilot Business par rapport aux offres individuelles (Pro) ?","opts":["Une vitesse dix fois supérieure.","Un mode hors ligne.","La gestion centralisée des licences, des politiques et de la confidentialité.","L’exclusivité VS Code."],"ok":2,"why":"Business ajoute la gouvernance : sièges, politiques, exclusions, audit."},
  {"n":42,"mod":3,"q":"Quelle offre est conçue pour exploiter le plus le contexte de l’entreprise ?","opts":["Copilot Enterprise.","Copilot Free.","Copilot Business.","Copilot Pro."],"ok":0,"why":"Enterprise étend les capacités orientées entreprise, sur GitHub Enterprise Cloud."},
  {"n":43,"mod":3,"q":"Comment un administrateur retire-t-il l’accès Copilot à un employé ?","opts":["En changeant son mot de passe.","En désinstallant l’application de son poste.","En retirant son siège dans l’administration de l’organisation.","C’est impossible."],"ok":2,"why":"La gestion des sièges se fait dans l’organisation (ou par l’API REST)."},
  {"n":44,"mod":6,"q":"Qu’est-ce que l’indemnisation en propriété intellectuelle proposée avec certaines offres ?","opts":["Une assurance matérielle.","Un droit de revente.","Une protection juridique contre certaines réclamations de propriété intellectuelle.","Une amende payée par GitHub."],"ok":2,"why":"Elle protège le client dans certains cas juridiques (Business, Enterprise)."},
  {"n":45,"mod":3,"q":"Où trouver des métriques d’adoption et d’usage de Copilot dans une organisation ?","opts":["Dans les tableaux de bord et l’API des métriques Copilot.","Nulle part.","Seulement par des sondages.","Dans les journaux locaux des postes."],"ok":0,"why":"L’administration fournit des indicateurs agrégés d’usage."},
  {"n":46,"mod":3,"q":"Où un administrateur définit-il les politiques Copilot de l’organisation ?","opts":["Dans les préférences locales de l’IDE.","Dans le .gitignore.","Dans un fichier de configuration local.","Dans les paramètres de politique Copilot de l’organisation."],"ok":3,"why":"Les politiques se gèrent au niveau central (organisation, entreprise)."},
  {"n":47,"mod":2,"q":"Quel est l’engagement de GitHub sur les données des offres Business et Enterprise ?","opts":["Tout est rendu public.","L’IA écrit tout le code.","Les données sont revendues.","Les données d’interaction ne servent pas à entraîner les modèles."],"ok":3,"why":"Les offres entreprise s’accompagnent d’engagements de confidentialité renforcés."},
  {"n":48,"mod":1,"q":"Qui porte la responsabilité finale du code généré par l’IA, une fois validé et déployé ?","opts":["GitHub et Microsoft, fournisseurs du service.","Le modèle de langage qui a généré la suggestion.","Le développeur qui l’a acceptée et l’organisation qui maintient l’application.","Le responsable réseau qui a autorisé l’extension."],"ok":2,"why":"Copilot est un assistant : le développeur révise, teste et assume le code."},
  {"n":49,"mod":3,"q":"Comment les outils (tools) décuplent-ils les capacités d’un agent Copilot ?","opts":["Ils économisent la batterie.","Ils permettent à l’agent d’agir : terminal, fichiers, API externes, tests.","Ils traduisent les commentaires dans toutes les langues.","Ils empêchent toute erreur de syntaxe."],"ok":1,"why":"Les outils donnent à l’agent des capacités d’action concrètes."},
  {"n":50,"mod":2,"q":"Quelle ressource concentre la sécurité, la confidentialité et la conformité de Copilot ?","opts":["Le GitHub Copilot Trust Center.","Le site de Microsoft.","Le manuel de Windows.","Le README de l’extension."],"ok":0,"why":"Le Trust Center regroupe les informations de sécurité et de conformité."},
];

const EX_Section: Page = () => (
  <Section n={7} title="Examen blanc" sub="50 questions, 35 secondes chacune, chacun pour soi. Puis le corrigé commenté, sur les questions que vous choisissez." dur="45 min" kind="qcm">
    <SecItem n={1}>Les consignes</SecItem>
    <SecItem n={2}>Cinq blocs de dix questions</SecItem>
    <SecItem n={3}>La grille des réponses : comptez vos points</SecItem>
    <SecItem n={4}>Le corrigé commenté, puis la stratégie d’examen</SecItem>
  </Section>
);

// ─── Exam clock: 35 s per question, shared by every window (presenter + projection) ─
// localStorage holds { start, pausedAt, pausedTotal }; every window derives the current
// question from it, so the projection and the presenter view always show the same one.
const QSEC = 35;
const QMS = QSEC * 1000;
const N_Q = EXAM.length;
const EXAM_KEY = `osd-exam:${SLIDE_ID}`;
const EXAM_EVT = `${P}-exam`;
type ExamClock = { start: number | null; pausedAt: number | null; pausedTotal: number };
const NO_CLOCK: ExamClock = { start: null, pausedAt: null, pausedTotal: 0 };
const readClock = (): ExamClock => {
  if (typeof window === 'undefined') return NO_CLOCK;
  try {
    return { ...NO_CLOCK, ...(JSON.parse(window.localStorage.getItem(EXAM_KEY) ?? 'null') ?? {}) };
  } catch {
    return NO_CLOCK;
  }
};
const writeClock = (c: ExamClock) => {
  window.localStorage.setItem(EXAM_KEY, JSON.stringify(c));
  window.dispatchEvent(new Event(EXAM_EVT));
};
const elapsedOf = (c: ExamClock, now: number) => (c.start === null ? 0 : Math.max(0, (c.pausedAt ?? now) - c.start - c.pausedTotal));
// Clock positioned at the start of question index q (0-based), paused or running.
const clockAt = (q: number, paused: boolean): ExamClock => {
  const now = Date.now();
  return { start: now - q * QMS, pausedAt: paused ? now : null, pausedTotal: 0 };
};
const goNext = (current: number) => window.dispatchEvent(new CustomEvent('open-slide:goto', { detail: { index: current } }));

const useExamClock = (live: boolean) => {
  const [c, setC] = useState<ExamClock>(NO_CLOCK);
  const [now, setNow] = useState(0);
  useEffect(() => {
    const sync = () => {
      setC(readClock());
      setNow(Date.now());
    };
    sync();
    window.addEventListener('storage', sync);
    window.addEventListener(EXAM_EVT, sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener(EXAM_EVT, sync);
    };
  }, []);
  useEffect(() => {
    if (!live) return;
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 200);
    return () => window.clearInterval(id);
  }, [live]);
  return [c, now] as const;
};

// Circular countdown: teal, then red for the last 10 seconds.
const EXAM_RED = '#D62828';
const ExamRing = ({ left, left_s, frac, paused, size = 210 }: { left: number; left_s: string; frac: number; paused: boolean; size?: number }) => {
  const R = size / 2 - 14;
  const circ = 2 * Math.PI * R;
  const red = !paused && left <= 10;
  const col = paused ? C.muted : red ? EXAM_RED : C.rasp;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ display: 'block' }} aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={R} fill="#fff" stroke={C.panel} strokeWidth={20} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={R}
          fill="none"
          stroke={col}
          strokeWidth={20}
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - frac)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: 'stroke-dashoffset 220ms linear, stroke 300ms ease' }}
        />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: col, transition: 'color 300ms ease' }}>
        <span style={{ fontFamily: body, fontWeight: 700, fontSize: paused ? 34 : 78, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{paused ? 'Pause' : left_s}</span>
        {paused ? null : <span style={{ marginTop: 2, fontSize: 20, fontWeight: 700, letterSpacing: '0.1em' }}>SECONDES</span>}
      </div>
    </div>
  );
};

const mmss = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
};

const EX_Consignes: Page = () => {
  const live = useIsActivePage();
  const { current } = useSlidePageNumber();
  const [c, now] = useExamClock(live);
  const el = elapsedOf(c, now);
  const running = c.start !== null && el < N_Q * QMS;
  return (
    <Frame mod={7} kind="qcm">
      <Title>Les consignes de l’examen blanc</Title>
      <div style={{ position: 'absolute', left: 120, top: 220, width: 1000, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Do n={1} tone="violet">
          Prenez une feuille, ou la <strong>grille de réponses</strong> du guide des labs (dernière page).
        </Do>
        <Do n={2} tone="violet">
          <strong>50 questions</strong>, en 5 blocs de 10. Chaque question reste <strong>35 secondes</strong> à l’écran, puis la suivante arrive toute seule.
        </Do>
        <Do n={3} tone="violet">
          Notez la lettre A, B, C ou D pour chaque numéro. Le compteur passe au <strong style={{ color: EXAM_RED }}>rouge</strong> pendant les 10 dernières secondes.
        </Do>
        <Do n={4} tone="violet">
          <strong>Ni Copilot, ni recherche, ni réponse dans le Chat</strong> : c’est votre diagnostic, pas une compétition.
        </Do>
        <Do n={5} tone="violet">
          Un doute ? Notez votre meilleure option et un « ? » : à l’examen, une réponse vide vaut zéro.
        </Do>
      </div>
      <div style={{ position: 'absolute', left: 1200, top: 220, width: 600, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 22 }}>
        <div className={A.in} style={{ display: 'flex', alignItems: 'center', gap: 22, ...dl(200) }}>
          <ExamRing left={QSEC} left_s={String(QSEC)} frac={1} paused={false} size={170} />
          <div style={{ fontSize: 24, lineHeight: 1.4, color: C.soft }}>
            50 × 35 s
            <br />
            <strong style={{ color: C.ink }}>≈ 29 minutes</strong>
          </div>
        </div>
        <Btn
          icon="play"
          size={26}
          onClick={() => {
            writeClock(clockAt(0, false));
            goNext(current);
          }}
        >
          {running ? 'Relancer depuis la question 1' : 'Lancer l’examen'}
        </Btn>
        {running ? (
          <Hint>Examen en cours : question {Math.min(N_Q, Math.floor(el / QMS) + 1)} sur 50.</Hint>
        ) : (
          <Hint>Le bouton démarre le chronomètre et ouvre le bloc 1.</Hint>
        )}
      </div>
    </Frame>
  );
};

// One block of 10 questions, paced by the exam clock (35 s each, automatic).
const ExamBloc = ({ bloc }: { bloc: number }) => {
  const live = useIsActivePage();
  const { current } = useSlidePageNumber();
  const [c, now] = useExamClock(live);
  const lo = bloc * 10;
  const hi = Math.min(N_Q, lo + 10);
  const started = c.start !== null;
  const paused = c.pausedAt !== null;
  const el = elapsedOf(c, now);
  const gq = started ? Math.floor(el / QMS) : lo;
  const finished = started && gq >= N_Q;
  const inBloc = gq >= lo && gq < hi;
  const qi = finished && bloc === 4 ? N_Q - 1 : inBloc ? gq : lo;
  const q = EXAM[qi];
  const leftMs = inBloc ? QMS - (el % QMS) : QMS;

  // Arriving on this page by hand while the clock is elsewhere: the clock follows the page.
  const wasLive = useRef(false);
  useEffect(() => {
    if (live && !wasLive.current) {
      const cl = readClock();
      const g = cl.start === null ? lo : Math.floor(elapsedOf(cl, Date.now()) / QMS);
      if (cl.start !== null && g < N_Q && (g < lo || g >= hi)) writeClock(clockAt(lo, cl.pausedAt !== null));
    }
    wasLive.current = live;
  }, [live, lo, hi]);
  // End of the block: turn the page by itself (once, right after the last question).
  const turned = useRef(false);
  useEffect(() => {
    if (!live) {
      turned.current = false;
      return;
    }
    if (started && !paused && !turned.current && el >= hi * QMS && el < hi * QMS + 2500) {
      turned.current = true;
      goNext(current);
    }
  }, [live, started, paused, el, hi, current]);

  const act = (f: () => void) => () => f();
  const ctl: CSSProperties = { position: 'absolute', left: 120, top: 905, display: 'flex', alignItems: 'center', gap: 12 };
  return (
    <Frame mod={7} kind="qcm" label={`Examen blanc · Bloc ${bloc + 1} sur 5`}>
      <div style={{ position: 'absolute', left: 120, top: 112, display: 'flex', gap: 8 }}>
        {EXAM.slice(lo, hi).map((x, i) => {
          const j = lo + i;
          return (
            <span key={x.n} style={{ width: 62, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 19, background: j === qi ? C.deep : started && j < gq ? mix(C.deep, 25) : C.panel, color: j === qi ? '#fff' : started && j < gq ? C.deep : C.muted, transition: 'all 300ms ease' }}>
              {x.n}
            </span>
          );
        })}
      </div>
      <div style={{ position: 'absolute', right: 120, top: 96 }}>
        <ExamRing left={leftMs / 1000} left_s={String(Math.ceil(leftMs / 1000))} frac={started && inBloc ? leftMs / QMS : 1} paused={started && paused} />
      </div>
      <div key={q.n} className={A.in} style={{ position: 'absolute', left: 120, top: 260, width: 1680, animationDuration: '450ms' } as CSSProperties}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 26, maxWidth: 1400 }}>
          <span style={{ flex: 'none', fontFamily: display, fontSize: 96, lineHeight: 1, color: C.deep }}>{q.n}</span>
          <span style={{ fontSize: 40, lineHeight: 1.3, color: C.ink }}>{q.q}</span>
        </div>
        <div style={{ marginTop: 44, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
          {q.opts.map((o, i) => (
            <div key={i} style={{ boxSizing: 'border-box', minHeight: 128, display: 'flex', alignItems: 'center', gap: 22, padding: '18px 26px', background: C.card, boxShadow: SHADOW }}>
              <span style={{ flex: 'none', width: 58, height: 58, display: 'flex', alignItems: 'center', justifyContent: 'center', background: C.deep, color: '#fff', fontFamily: body, fontWeight: 700, fontSize: 30 }}>{LETTERS[i]}</span>
              <span style={{ fontSize: 28, lineHeight: 1.35, color: C.ink }}>{o}</span>
            </div>
          ))}
        </div>
      </div>
      {!started ? (
        <div style={ctl}>
          <Btn icon="play" size={22} onClick={act(() => writeClock(clockAt(lo, false)))}>
            Lancer l’examen à la question {lo + 1}
          </Btn>
          <Hint>35 secondes par question, défilement automatique.</Hint>
        </div>
      ) : finished ? (
        <div style={ctl}>
          <Tag tone="green" size={22}>
            <Icon name="checkCircle" size={22} /> Examen terminé
          </Tag>
          <Btn ghost icon="reset" size={18} onClick={act(() => writeClock(NO_CLOCK))}>
            Réinitialiser
          </Btn>
        </div>
      ) : (
        <div style={ctl}>
          <Btn ghost size={18} onClick={act(() => writeClock(clockAt(Math.max(lo, qi - 1), paused)))} disabled={qi <= lo}>
            ‹ Précédente
          </Btn>
          <Btn icon={paused ? 'play' : 'pause'} size={18} onClick={act(() => (paused ? writeClock({ ...c, pausedTotal: c.pausedTotal + (Date.now() - (c.pausedAt ?? Date.now())), pausedAt: null }) : writeClock({ ...c, pausedAt: Date.now() })))}>
            {paused ? 'Reprendre' : 'Pause'}
          </Btn>
          <Btn ghost size={18} onClick={act(() => writeClock(clockAt(qi + 1, paused)))}>
            Suivante ›
          </Btn>
          <span style={{ marginLeft: 18, fontFamily: mono, fontSize: 21, color: C.muted }}>Temps restant · {mmss(N_Q * QMS - el)}</span>
        </div>
      )}
    </Frame>
  );
};

const EX_Bloc1: Page = () => <ExamBloc bloc={0} />;
const EX_Bloc2: Page = () => <ExamBloc bloc={1} />;
const EX_Bloc3: Page = () => <ExamBloc bloc={2} />;
const EX_Bloc4: Page = () => <ExamBloc bloc={3} />;
const EX_Bloc5: Page = () => <ExamBloc bloc={4} />;

// ─── Grille des réponses ────────────────────────────────────────────────────
const EX_Grille: Page = () => (
  <Frame mod={7} kind="qcm" beats={1}>
    <Title>La grille : comptez vos points</Title>
    <Lede>Un point par bonne réponse. Notez les numéros manqués : on les corrige ensemble.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 270, width: 1120, display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 8 }}>
      {EXAM.map((q, i) => (
        <div key={q.n} className={A.in} style={{ height: 104, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: C.panel, boxShadow: `inset 0 -5px 0 ${modC(q.mod)}`, ...dl(i * 12) }}>
          <span style={{ fontFamily: mono, fontSize: 18, color: C.muted }}>{q.n}</span>
          <span className={b.pop(1)} style={{ fontFamily: body, fontWeight: 700, fontSize: 38, color: C.deep, ...dl(i * 15) }}>
            {LETTERS[q.ok]}
          </span>
        </div>
      ))}
    </div>
    <div style={{ position: 'absolute', left: 1300, top: 270, width: 500, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Eyebrow cls={A.in}>Votre lecture</Eyebrow>
      {(
        [
          ['green', '40 à 50', 'Prêt : réservez votre date d’examen.'],
          ['yellow', '35 à 39', 'Presque : révisez vos domaines faibles, refaites un test d’entraînement.'],
          ['coral', 'Moins de 35', 'Reprenez les modules manqués et les labs avant de vous inscrire.'],
        ] as [Tone, string, string][]
      ).map(([tone, s, t], i) => (
        <div key={s} className={A.right} style={{ padding: '18px 22px', background: T[tone].bg, boxShadow: `inset 8px 0 0 ${STRONG[tone]}`, ...dl(300 + i * 120) }}>
          <div style={{ fontSize: 30, fontWeight: 700, color: T[tone].fg }}>{s}</div>
          <div style={{ marginTop: 4, fontSize: 22, lineHeight: 1.35, color: C.ink }}>{t}</div>
        </div>
      ))}
      <div className={A.fade} style={{ marginTop: 6, fontSize: 20, lineHeight: 1.4, color: C.muted, ...dl(800) }}>
        Le trait de couleur sous chaque case indique le module. Repère : 80 % ici donne de la marge pour les 700 / 1 000 de l’examen réel.
      </div>
    </div>
  </Frame>
);

// ─── Corrigé commenté : le formateur choisit un numéro, puis révèle la réponse ─
const EX_Review: Page = () => {
  const [sel, setSel] = useState(1);
  const [shown, setShown] = useState(false);
  const [seen, setSeen] = useState<number[]>([]);
  const q = EXAM.find((x) => x.n === sel) ?? EXAM[0];
  const pick = (n: number) => {
    setSel(n);
    setShown(false);
  };
  const reveal = () => {
    setShown(true);
    setSeen((s) => (s.includes(sel) ? s : [...s, sel]));
  };
  return (
    <Frame mod={7} kind="qcm">
      <Title>Le corrigé commenté</Title>
      <Lede>Annoncez les numéros qui vous ont posé problème : je les ouvre, vous votez, puis je révèle.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 270, width: 540, display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
        {EXAM.map((x) => {
          const on = x.n === sel;
          const done = seen.includes(x.n);
          return (
            <button
              key={x.n}
              type="button"
              data-osd-interactive
              onClick={(e) => {
                e.currentTarget.blur();
                pick(x.n);
              }}
              style={{ all: 'unset', cursor: 'pointer', height: 58, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 20, background: on ? C.deep : done ? mix(C.green, 18) : C.panel, color: on ? '#fff' : C.ink, boxShadow: `inset 0 -4px 0 ${modC(x.mod)}` }}
            >
              {x.n}
            </button>
          );
        })}
      </div>
      <div key={q.n} className={A.right} style={{ position: 'absolute', left: 720, top: 270, width: 1080, animationDuration: '350ms' } as CSSProperties}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Tag tone="grey" size={19}>
            Question {q.n}
          </Tag>
          <Tag tone="teal" size={19}>
            Module {q.mod} · {MOD_TITLES[q.mod]}
          </Tag>
        </div>
        <div style={{ marginTop: 16, fontSize: 31, lineHeight: 1.3, color: C.ink }}>{q.q}</div>
        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {q.opts.map((o, i) => {
            const ok = shown && i === q.ok;
            const off = shown && i !== q.ok;
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 18px', background: ok ? T.green.bg : C.card, boxShadow: ok ? `inset 0 0 0 3px ${C.green}` : SHADOW, opacity: off ? 0.45 : 1, transition: 'all 350ms ease' }}>
                <span style={{ flex: 'none', width: 42, height: 42, display: 'flex', alignItems: 'center', justifyContent: 'center', background: ok ? C.green : C.panel, color: ok ? '#fff' : C.soft, fontWeight: 700, fontSize: 22 }}>{LETTERS[i]}</span>
                <span style={{ fontSize: 23, lineHeight: 1.35, color: C.ink }}>{o}</span>
                {ok ? <Icon name="check" size={28} color={C.green} sw={3} style={{ marginLeft: 'auto' }} /> : null}
              </div>
            );
          })}
        </div>
        {shown ? (
          <Callout key="why" tone="violet" icon="bulb" title={`Réponse ${LETTERS[q.ok]} · pourquoi`} size={23} cls={A.in} style={{ marginTop: 18 }}>
            {q.why}
          </Callout>
        ) : (
          <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', gap: 18 }}>
            <Btn icon="eye" size={22} onClick={reveal}>
              Révéler la réponse
            </Btn>
            <Hint>Faites d’abord voter : « A, B, C ou D ? »</Hint>
          </div>
        )}
      </div>
    </Frame>
  );
};

// ─── Stratégie d'examen ─────────────────────────────────────────────────────
const EX_Strategie: Page = () => (
  <Frame mod={7}>
    <Title>Le jour J : six réflexes d’examen</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
      {(
        [
          ['search', 'Lisez toute la question', 'Repérez BEST, FIRST, MOST, NOT : un mot change la réponse.'],
          ['x', 'Éliminez d’abord', 'Deux options sont souvent absurdes. Restent deux : relisez la question.'],
          ['flag', 'Marquez et avancez', 'Une question bloque ? Marquez-la pour revue, revenez à la fin.'],
          ['clock', 'Gérez votre temps', '100 minutes : faites un point à mi-parcours. +30 min possibles si l’anglais vous ralentit.'],
          ['check', 'Ne laissez rien vide', 'Pas de pénalité pour une mauvaise réponse : répondez à tout.'],
          ['book', 'Pensez fonctions disponibles', 'L’examen porte surtout sur le GA. Le vocabulaire est celui de la documentation officielle.'],
        ] as [IconName, string, string][]
      ).map(([icon, t, s], i) => (
        <Card key={t} icon={icon} title={t} size={23} pad={28} cls={A.in} style={{ height: 300, ...dl(100 + i * 90) }}>
          {s}
        </Card>
      ))}
    </div>
    <Callout tone="teal" icon="monitor" title="Avant de vous inscrire" size={23} cls={A.in} style={{ position: 'absolute', left: 120, top: 890, width: 1680, ...dl(700) }}>
      Faites le test d’entraînement gratuit de Microsoft Learn (« Practice Assessment ») et la démo de l’environnement d’examen.
    </Callout>
  </Frame>
);

// ═══ 90-close ══════════════════════════════════════════════════════════

// ─── Clôture ─────────────────────────────────────────────────────────────────

const CL_Inscription: Page = () => (
  <Frame mod={9} label="Clôture · Passer l’examen">
    <Title>Passer l’examen GH-300 : mode d’emploi</Title>
    <div style={{ position: 'absolute', left: 120, top: 230, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 0 }}>
      {(
        [
          ['user', 'Profil Microsoft Learn', 'Créez ou reliez votre profil de certification.'],
          ['calendar', 'Planifier', 'Page de la certification « GitHub Copilot » › Planifier l’examen (Pearson VUE).'],
          ['monitor', 'En ligne ou en centre', 'En ligne : webcam, pièce calme, bureau dégagé, test système avant.'],
          ['clock', 'Aménagement', 'Anglais non maternel : demandez 30 minutes de plus.'],
          ['star', 'Après', 'Badge et certificat sur Learn. Renouvellement annuel, gratuit, en ligne.'],
        ] as [IconName, string, string][]
      ).map(([icon, t, s], i) => (
        <Fragment key={t}>
          <div className={A.in} style={{ position: 'relative', boxSizing: 'border-box', height: 400, margin: '0 8px', padding: '28px 24px', background: i % 2 ? C.panel : C.card, boxShadow: `${SHADOW}, inset 0 6px 0 ${C.rasp}`, ...dl(100 + i * 120) }}>
            <Num n={i + 1} size={48} />
            <div style={{ marginTop: 16 }}>
              <Icon name={icon} size={40} color={C.rasp} />
            </div>
            <div style={{ marginTop: 12, fontSize: 28, fontWeight: 700, lineHeight: 1.2, color: C.ink }}>{t}</div>
            <div style={{ marginTop: 10, fontSize: 22, lineHeight: 1.4, color: C.soft }}>{s}</div>
          </div>
        </Fragment>
      ))}
    </div>
    <Callout tone="teal" icon="loop" title="En cas d’échec" size={23} cls={A.in} style={{ position: 'absolute', left: 120, top: 700, width: 1680, ...dl(800) }}>
      Nouvelle tentative possible 24 heures après la première, puis selon la politique de Microsoft. Le rapport de score indique vos domaines faibles : c’est votre plan de révision.
    </Callout>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 900, ...dl(900) }}>
      Prix selon le pays de passage. Modalités vérifiées en décembre 2026 sur Microsoft Learn.
    </Verified>
  </Frame>
);

const CL_Ressources: Page = () => (
  <Frame mod={9} label="Clôture · Vos ressources">
    <Title>Pour réviser : vos ressources</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
      <Card icon="book" title="Microsoft Learn" size={24} pad={30} cls={A.in} style={dl(100)}>
        <Bullet size={24}>Parcours « GitHub Copilot Fundamentals », parties 1 et 2</Bullet>
        <Bullet size={24}>
          Guide d’étude officiel : <span style={{ fontFamily: mono, fontSize: 22 }}>aka.ms/GH300-StudyGuide</span>
        </Bullet>
        <Bullet size={24}>Test d’entraînement gratuit et démo de l’examen</Bullet>
      </Card>
      <Card icon="doc" title="docs.github.com/copilot" size={24} pad={30} cls={A.in} style={dl(200)}>
        <Bullet size={24}>Offres, fonctionnalités, politiques, exclusions</Bullet>
        <Bullet size={24}>Le GitHub Copilot Trust Center</Bullet>
        <Bullet size={24}>Le changelog GitHub : ce qui vient de sortir</Bullet>
      </Card>
      <Selon
        own={
          <Card icon="code" title="Bouton Labs" size={24} pad={30} cls={A.in} style={{ height: '100%', ...dl(300) }}>
            Le guide des 4 labs et le dépôt modèle Covoit (github.com/houssemeddinelassoued/covoit-copilot) : refaites-les, puis faites les bonus.
          </Card>
        }
        go={
          <Card icon="code" title="Les autres labs officiels GoDeploy" size={22} pad={30} cls={A.in} style={{ height: '100%', ...dl(300) }}>
            Agent cloud (offre Pro ou plus), JavaScript, Python, et les bonus Spaces, MCP et revue de code si vous ne les avez pas faits. Tant que votre accès GoDeploy est ouvert.
          </Card>
        }
      />
      <Card icon="star" title="Bouton Bonus" size={24} pad={30} cls={A.in} style={dl(400)}>
        La fiche de révision GH-300 : l’essentiel des six domaines et les 50 questions corrigées.
      </Card>
    </div>
  </Frame>
);

const CL_Plan: Page = () => (
  <Frame mod={9} label="Clôture · Votre plan de révision">
    <Title>Votre plan de révision</Title>
    <Lede>À écrire dans un document à vous, avec vos numéros manqués à l’examen blanc.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680 }}>
      <div className={A.grow} style={{ position: 'absolute', left: 0, right: 0, top: 46, height: 4, background: C.rule, ...dl(100) }} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 26 }}>
        {(
          [
            ['J + 1', 'Relire la fiche de révision. Lister vos deux domaines les plus faibles.'],
            ['J + 3', 'Refaire les labs de ces domaines, avec les bonus.'],
            ['J + 7', 'Parcours Microsoft Learn sur ces domaines, puis le test d’entraînement.'],
            ['J + 10 à 14', 'Score ≥ 80 % au test d’entraînement ? Passez l’examen.'],
          ] as [string, string][]
        ).map(([d, t], i) => (
          <div key={d} className={A.in} style={dl(250 + i * 150)}>
            <div style={{ width: 96, height: 96, background: i === 3 ? C.deep : C.rasp, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: body, fontWeight: 700, fontSize: d.length > 6 ? 20 : 28, textAlign: 'center' }}>{d}</div>
            <div style={{ marginTop: 22, fontSize: 27, lineHeight: 1.4, color: C.ink }}>{t}</div>
          </div>
        ))}
      </div>
    </div>
    <Callout tone="yellow" icon="flag" title="Le conseil" size={24} cls={A.in} style={{ position: 'absolute', left: 120, top: 760, width: 1680, ...dl(900) }}>
      Utilisez Copilot tous les jours d’ici l’examen : l’examen interroge des réflexes d’utilisateur, pas une mémoire de documentation.
    </Callout>
  </Frame>
);

const CL_Eval: Page = () => (
  <Frame mod={9} label="Clôture · Votre avis">
    <Title>Pour finir : votre avis compte</Title>
    <div style={{ position: 'absolute', left: 120, top: 230, width: 820, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <Card icon="mic" title="Tour rapide au micro" size={25} pad={30} cls={A.in} style={dl(100)}>
        Une phrase chacun : ce que vous ferez différemment avec Copilot dès demain.
      </Card>
      <Card icon="list" title="Évaluation ib Cegos" size={25} pad={30} cls={A.in} style={dl(250)}>
        Le questionnaire d’évaluation à chaud arrive par le lien que je vous envoie. Cinq minutes, maintenant, tant que c’est frais.
      </Card>
      <Card icon="doc" title="Émargement" size={25} pad={30} cls={A.in} style={dl(400)}>
        Pensez à signer l’émargement de l’après-midi, si ce n’est pas déjà fait.
      </Card>
    </div>
    <Photo id="atelier" x={1020} y={230} w={780} h={620} cls={A.right} style={dl(300)} />
  </Frame>
);

// Back cover (template « fin » : full teal, arc ribbon, version block, white logo).
const CL_Merci: Page = () => (
  <Frame mod={9} chrome={false} bg={C.rasp}>
    <Ribbon kind="arc" left={224} top={0} width={1279} height={1080} stroke={30} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', color: '#fff' }}>
      <div className={A.in} style={{ fontFamily: display, fontSize: 120, lineHeight: 1 }}>
        Merci !
      </div>
      <div className={A.in} style={{ marginTop: 26, fontSize: 36, ...dl(200) }}>
        Bonne préparation, et bon examen GH-300.
      </div>
      <div className={A.in} style={{ marginTop: 18, fontFamily: mono, fontSize: 24, color: C.aqua, ...dl(320) }}>
        houssemeddine.lassoued@gmail.com
      </div>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 116, bottom: 40, display: 'flex', flexDirection: 'column', gap: 14, fontFamily: body, fontWeight: 700, fontSize: 22, color: '#fff', ...dl(500) }}>
      <span>Formateur référent : {AUTHOR}</span>
      <span>Date de création : décembre 2026</span>
      <span>Date de mise à jour : 11 décembre 2026</span>
      <span>Version : 1.0 · MSGH300</span>
    </div>
    <div style={{ position: 'absolute', right: 100, bottom: 45 }}>
      <Logo white width={253} />
    </div>
  </Frame>
);

// ─── Styles (collected above, injected once; updated in place on HMR) ───────
if (typeof document !== 'undefined') {
  const STYLE_ID = `osd-styles-${SLIDE_ID}`;
  let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
  if (!el) {
    el = document.createElement('style');
    el.id = STYLE_ID;
    document.head.appendChild(el);
  }
  const css = CSS.join('\n');
  if (el.textContent !== css) el.textContent = css;
}

export const meta: SlideMeta = {
  title: "GitHub Copilot · Certification GH-300 — ib Cegos (1 jour)",
  createdAt: '2026-12-11T09:00:00.000Z',
  theme: 'ib-cegos',
  labs: [{ label: "Guide des labs (PDF)", url: guideUrl }, { label: "Dépôt Covoit (zip)", url: depotUrl }],
  options: [{ key: 'godeploy', label: 'Labs', off: 'Covoit', on: 'GoDeploy officiels', hint: 'GoDeploy officiels : les labs GoDeploy GH-300 remplacent les labs Covoit (mise en route, labs 1 à 4, ressources). Le choix s’applique aussi à la projection.', default: false }],
  bonus: [{ label: "Fiche de révision GH-300 (PDF)", url: revisionUrl }],
};

// Module → index of its opening page (written by scripts/deck-features.mjs).
const MOD_START: Record<number, number> = {0:0,1:13,2:21,3:29,4:48,5:56,6:65,7:72,9:82};

export default [
  OP_Cover,
  OP_Avant,
  OP_Infos,
  OP_Formateur,
  OP_Regles,
  OP_Tour,
  OP_Objectifs,
  OP_Examen,
  OP_Domaines,
  OP_Question,
  OP_Parcours,
  OP_Labs,
  OP_Setup,
  M1_Section,
  M1_Risques,
  M1_Principes,
  M1_Dommages,
  M1_Valider,
  M1_Operer,
  M1_Exo,
  M1_Synth,
  M2_Section,
  M2_Cycle,
  M2_Contexte,
  M2_Proxy,
  M2_Donnees,
  M2_Limites,
  M2_Synth,
  P_Pause1,
  M3_Section,
  M3_Offres,
  M3_Surfaces,
  M3_DemoInline,
  M3_Chat,
  M3_Modes,
  M3_ChatLimites,
  M3_Lab1,
  M3_Agent,
  M3_MCP,
  M3_Sessions,
  M3_CLI,
  M3_Perso,
  M3_GitHub,
  M3_Lab2,
  M3_Politiques,
  M3_Audit,
  M3_Synth,
  P_Dejeuner,
  M4_Section,
  M4_Structure,
  M4_PromptLab,
  M4_Shots,
  M4_Flux,
  M4_Tri,
  M4_Lab3,
  M4_Synth,
  M5_Section,
  M5_Usages,
  M5_Legacy,
  M5_Tests,
  M5_CasLimites,
  M5_Securite,
  M5_Lab4,
  M5_Synth,
  P_Pause2,
  M6_Section,
  M6_Exclusions,
  M6_Editeur,
  M6_CodePublic,
  M6_Propriete,
  M6_Depannage,
  M6_Synth,
  EX_Section,
  EX_Consignes,
  EX_Bloc1,
  EX_Bloc2,
  EX_Bloc3,
  EX_Bloc4,
  EX_Bloc5,
  EX_Grille,
  EX_Review,
  EX_Strategie,
  CL_Inscription,
  CL_Ressources,
  CL_Plan,
  CL_Eval,
  CL_Merci,
] satisfies Page[];

// Speaker notes — one entry per page, same order as the default export.
export const notes: (string | undefined)[] = [
  `⏱ 2 min · ACCUEIL (page affichée pendant l’arrivée des participants) · CLÉ 1 : ACCUEILLIR

AVANT LA SESSION — Ouvrez Bienvenue Formateur (https://formateur.bienvenue.pro/v2) : planning et émargement. Code partie 26202178 · code session 26202178 · code formation MSGH300_2026. Le Portail formateurs ib Cegos (Fil Rouge, https://ibgroupecegos.sharepoint.com/sites/Portailformateurs) contient les documents de session. Collez le lien du bouton Labs dans le Chat dès l’ouverture.

MODE DES LABS — Vue Présentateur, barre du haut › « Labs : Covoit | GoDeploy officiels ». Choisissez GoDeploy si la session a des codes GoDeploy : les labs deviennent les labs officiels GoDeploy, et la mise en route, les infos pratiques, les règles, la carte des 11 labs et les ressources s’adaptent, aussi sur la projection. Choisissez Covoit pour une session sans GoDeploy. Le choix est gardé dans ce navigateur : vérifiez-le avant chaque session.

OBJECTIF — Accueillir chaque personne par son prénom, à mesure qu’elle arrive, et poser la promesse de la journée.

DIRE — « Bonjour et bienvenue ! Aujourd’hui : GitHub Copilot, et la préparation à la certification Microsoft GH-300. Une journée, deux promesses : mieux utiliser Copilot dès demain, et savoir exactement quoi réviser pour l’examen. »

LOGISTIQUE — Saluez chaque arrivant par son prénom (« Bonjour Karim, vous m’entendez bien ? »). Vérifiez son, caméra et accès au Chat. Démarrez à l’heure avec les présents.

TRANSITION — « Avant de démarrer, cinq règles pour que la classe virtuelle fonctionne. »`,
  `⏱ 2 min · CLÉ 1 : METTRE EN CONFIANCE

OBJECTIF — Installer le cadre de la classe virtuelle.

DIRE — « Caméra allumée si vous pouvez : c’est plus agréable pour tout le monde. Micro coupé quand vous ne parlez pas, mais ouvrez-le sans hésiter pour une question. » → « Les questions se posent au micro ; le Chat, je m’en sers pour vous envoyer des liens et des fichiers. » → « Si vous avez deux écrans, mettez la formation sur l’un et VS Code sur l’autre. Et les pauses sont de vraies pauses : levez-vous ! »

TRANSITION — « Côté pratique maintenant. »`,
  `⏱ 3 min · CLÉ 1 : INFORMATIONS PRATIQUES

OBJECTIF — Que chacun sache comment va se passer la journée : « Je suis au bon endroit. »

DIRE — « 9 h – 13 h, puis 14 h – 17 h. Deux pauses, vers 10 h 40 et 15 h 30. » → « Émargement : une signature par demi-journée. Je lance le lien maintenant. » → « Le bouton Labs, en haut de la présentation : le guide des labs et le dépôt de code. Le bouton Bonus : la fiche de révision, pour après. » → « Une question sur vos données personnelles ? Le DPO d’ib Cegos répond à cette adresse. »

LOGISTIQUE — Lancez l’émargement du matin depuis Bienvenue Formateur (code session 26202178) pendant que vous parlez. Collez dans le Chat le lien du bouton Labs (menu « Copier le lien pour le Chat »).

TRANSITION — « Quelques mots sur moi. »`,
  `⏱ 2 min · CLÉ 1 : DIRE QUELQUES MOTS SUR SOI

OBJECTIF — Répondre à la question silencieuse « Qui est le formateur et quelle est son expérience ? »

DIRE — Présentez-vous en 60 à 90 secondes, en reliant votre parcours au sujet : « Je développe depuis 18 ans, et j’utilise Copilot tous les jours depuis ses débuts. Je suis aussi enseignant-chercheur et doctorant en IA, et je forme depuis 8 ans : plus de 250 formations. Aujourd’hui, je vous montre ce que j’utilise vraiment, et ce que l’examen vous demandera. »

À PERSONNALISER — Une anecdote : une suggestion Copilot qui vous a fait gagner une heure… et une autre qui vous en a fait perdre deux.

TRANSITION — « Maintenant, les règles du jeu. »`,
  `⏱ 2 min · CLÉ 2 : INSTALLER LES RÈGLES DU JEU

OBJECTIF — « Je sais ce qu’on attend de moi. » Participation, activités, évaluation.

DIRE — « Participer : interrompez-moi. Aux questions, vous votez à voix haute : A, B, C ou D. » → « Pratiquer : des démos, puis quatre labs, chacun sur son poste, avec un minuteur. Je ne vois pas vos écrans : je vous demanderai régulièrement où vous en êtes. » → « S’évaluer : en fin de journée, un examen blanc de 50 questions. Votre score reste pour vous. » → « Après chaque lab, deux ou trois volontaires partagent leur écran. Pas tout le monde. » → « Et en fin de journée, l’évaluation ib Cegos. »

TRANSITION — « À vous maintenant : je veux savoir qui est en salle. »`,
  `⏱ 10 min (1 min par personne, ajuster selon la taille du groupe) · CLÉ 3 : DÉCOUVRIR QUI EST EN SALLE

OBJECTIF — Connaître les rôles, le niveau Copilot, les attentes et les dates d’examen. « Mes besoins vont être pris en compte. »

ANIMATION — Lancez le minuteur. Appelez chaque personne par son prénom (ordre de la liste des participants) ; micro ouvert, cinq réponses courtes. Pendant ce temps, cliquez la ligne du sondage qui correspond à son usage (1 à 4). Notez dans un document à vous les attentes et les dates d’examen.

LECTURE —
• Majorité 1-2 : prenez votre temps au module 3, montrez chaque raccourci.
• Majorité 3 : accélérez l’inline, approfondissez mode Agent, CLI et personnalisation.
• Des 4 (admins, leads) : appuyez-vous sur eux aux pages politiques, journal d’audit et exclusions (modules 3 et 6).
• Dates d’examen proches : rappelez la fiche de révision (Bonus) et le plan de révision de la clôture.

TRANSITION — « Merci. Voici ce qu’on vise ensemble. »`,
  `⏱ 2 min · CLÉ 4 : DONNER DU SENS AVEC LES OBJECTIFS

OBJECTIF — « Je vois ce que cette formation va m’apporter. » Relier chaque objectif à une situation concrète et aux attentes exprimées.

DIRE — « Six objectifs, un par domaine officiel de l’examen. » Lisez-les en citant une situation, puis reliez aux attentes : « Sarah, vous parliez des tests : c’est le module 5. Marc, la question de votre RSSI sur les données : c’est le module 2. »

TRANSITION — « Et l’examen lui-même, comment se passe-t-il ? »`,
  `⏱ 3 min · CLÉ 4 : LE SENS, CÔTÉ CERTIFICATION

OBJECTIF — Lever les inquiétudes sur l’examen : format, score, langue, validité.

DIRE — « 100 minutes, un score de 700 sur 1 000 pour réussir. » → « Point important : l’examen n’existe pas en français. Si l’anglais vous ralentit, demandez 30 minutes de plus au moment de l’inscription. » → « Il est valable un an, et le renouvellement est gratuit, en ligne. » → « Il porte surtout sur les fonctions disponibles, pas sur les préversions. »

À VÉRIFIER AVANT CHAQUE SESSION — Page de la certification GitHub Copilot sur Microsoft Learn (durée, langues, politique de renouvellement) et guide d’étude (aka.ms/GH300-StudyGuide).

TRANSITION — « Le contenu de l’examen tient en six domaines. »`,
  `⏱ 3 min · CLÉS 4 ET 6

OBJECTIF — Montrer le poids de chaque domaine pour prioriser les révisions.

ANIMATION — Les barres poussent à l’affichage. Cliquez chaque domaine (dans l’ordre du programme : M1 à M6) et lisez une ligne de son panneau.

DIRE — « Le domaine des fonctionnalités pèse 25 à 30 % : c’est le plus gros, on y passe toute la fin de matinée. Les cinq autres pèsent entre 10 et 20 %. Aucun n’est négligeable : à 700 points, on ne peut pas faire l’impasse sur un domaine entier. »

À L’EXAMEN — Le guide d’étude Microsoft liste aussi « GitHub Copilot features » en doublon : ce sont bien six domaines.

TRANSITION — « Avant d’entrer dans le module 1, une petite mise en jambes. »`,
  `⏱ 4 min · CLÉ 5 : LANCER UNE PREMIÈRE ACTIVITÉ

OBJECTIF — Faire parler tout le monde dans les 30 premières minutes. « J’ai déjà quelque chose à apporter au groupe. »

ANIMATION — Pour chaque carte : lisez l’affirmation, faites voter à voix haute (« vrai » ou « faux »), écoutez deux justifications, puis → (beat 1 à 4) retourne la carte. On peut aussi cliquer une carte pour la retourner.

DIRE — → beat 1 « Faux : l’inline et les suggestions de modification sont incluses. Le chat et les agents consomment des crédits. » → beat 2 « Vrai, et c’est un pilier de l’IA responsable : module 1. » → beat 3 « Faux : date de coupure, et parfois des API inventées. On appelle ça une hallucination. » → beat 4 « Vrai : Copilot CLI, on l’installe au lab 2. »

TRANSITION — « Voici le chemin qu’on va parcourir. »`,
  `⏱ 2 min · CLÉ 6 : PRÉSENTER LE PARCOURS

OBJECTIF — « Je vois où nous allons et comment nous allons y arriver. »

DIRE — « Le matin : IA responsable, données, puis le gros module des fonctionnalités avec deux labs. » → « L’après-midi : prompts, puis tests et sécurité, avec deux labs. » → « Les garde-fous, et pour finir l’examen blanc de 50 questions, avec le corrigé commenté. »

TRANSITION — « Dernière étape avant de commencer : vos postes. »`,
  `⏱ 2 min · LES LABS DE LA JOURNÉE

OBJECTIF — Montrer où se placent les labs, avant la mise en route.

DIRE — « Quatre labs aujourd’hui, tous individuels, chacun sur votre poste. Chaque lab suit le module qui le prépare. » → « Le guide des labs vous donne, pour chacun, l’objectif, les étapes et des indices. Je mets le lien dans le Chat. »

MODE GODEPLOY — La page devient la carte des 11 labs GoDeploy. DIRE — « GoDeploy propose 11 labs officiels. On en fait cinq pendant la journée : le lab 3 regroupe les deux parties des fonctions avancées. Trois sont en bonus si vous avancez vite : Spaces et MCP après le lab 2, la revue de code au lab 4. Les trois derniers sont pour après la journée : l’agent cloud demande Copilot Pro, et les labs JavaScript et Python reprennent les bases sur d’autres langages. » Précisez la durée de validité des codes GoDeploy.

TRANSITION — « Vérifions maintenant que votre poste est prêt. »`,
  `⏱ 5 min · MISE EN ROUTE

MODE GODEPLOY — Connectez-vous avec votre code formateur (instructor) pour suivre la progression. Envoyez à chaque participant SON code (students) en message privé, jamais dans le Chat général. Chacun a besoin d’un compte GitHub personnel : les labs GitHub Skills créent un dépôt public depuis un modèle et valident chaque étape par un workflow. Compte d’entreprise dont l’administrateur bloque Spaces, MCP ou l’agent cloud : passer sur un compte personnel avec Copilot Free.

OBJECTIF — Que chaque poste soit prêt pour le lab 1. Les blocages se règlent maintenant, pas à 11 h.

ANIMATION — Lancez le minuteur. Collez dans le Chat : le lien du bouton Labs (dépôt zip + guide) et l’URL github.com/settings/copilot. Pendant le minuteur, demandez l’étape atteinte (« Répondez par le numéro ») et cliquez une ligne du sondage par réponse. Un participant bloqué → partage d’écran 2 minutes, pendant que les autres lisent la page 1 du guide des labs.

PIÈGES FRÉQUENTS — Compte GitHub d’entreprise sans siège Copilot (passer sur un compte personnel avec Copilot Free) ; proxy d’entreprise (réglage http.proxy de VS Code) ; Node.js trop ancien (télécharger la version LTS).

TRANSITION — « Tout le monde est prêt ? Alors, module 1 : utiliser Copilot de façon responsable. »`,
  `⏱ 1 min · MODULE 1 · 9 h 35

OBJECTIF — Annoncer le premier domaine : 15 à 20 % de l’examen, et le socle de tout le reste.

DIRE — « Premier domaine : utiliser Copilot de façon responsable. Il pèse jusqu’à 20 % de l’examen. On voit les risques, les principes, les parades, et ce que veut dire valider une sortie. »

TRANSITION — « Commençons par ce que l’IA générative fait mal. »`,
  `⏱ 5 min

OBJECTIF — Nommer les six risques avec le vocabulaire de l’examen.

ANIMATION — Cliquez chaque carte : elle passe en sarcelle et affiche un exemple. Demandez à chaque fois : « Qui l’a déjà vécu ? Racontez en une phrase. » Écoutez une ou deux réponses au micro.

DIRE — « Hallucination : une réponse plausible mais fausse. » → « Code non sûr : le modèle a appris sur du code public, failles comprises. » → « Connaissances datées : la date de coupure. » → « Biais : ceux des données. » → « Licences : du code public recopié. » → « Et le plus sournois : la sur-confiance, qu’on appelle biais d’automatisation. »

À L’EXAMEN — « Biais d’automatisation » et « hallucination » sont des termes attendus : sachez les définir.

TRANSITION — « Face à ces risques, Microsoft pose six principes. »`,
  `⏱ 4 min

OBJECTIF — Connaître les six principes et savoir les traduire dans le quotidien d’un développeur.

ANIMATION — Cliquez les six onglets dans l’ordre. Pour chacun, lisez la définition, puis la traduction concrète.

DIRE — « Équité, fiabilité et sécurité, confidentialité et sécurité, inclusion, transparence, responsabilité. Le module Microsoft Learn “IA responsable avec GitHub Copilot” s’appuie sur ces six principes. »

À L’EXAMEN — Une question peut décrire une situation (« des exemples générés n’utilisent que des prénoms anglais ») et demander le principe concerné (équité).

TRANSITION — « Passons des principes aux dommages concrets. »`,
  `⏱ 4 min

OBJECTIF — Associer chaque dommage à sa parade.

ANIMATION — → beat 1 à 5 : une ligne à la fois. Pour chaque ligne, lisez le dommage et demandez la parade avant de cliquer : « Quelle parade ? Répondez au micro. »

DIRE — → beat 1 « Une faille : revue, code scanning, tests. » → beat 2 « Un secret : secret scanning et protection au push. » → beat 3 « Une dépendance fictive : on vérifie qu’elle existe. » → beat 4 « La licence : le filtre du code public, qu’on configure au module 6. » → beat 5 « Les biais : des cas de test variés. »

TRANSITION — « Toutes ces parades reposent sur une boucle de validation. »`,
  `⏱ 4 min

OBJECTIF — Ancrer la boucle générer → comprendre → tester → faire relire → fusionner.

ANIMATION — Le cercle se trace et un point fait le tour en boucle. → beat 1 à 4 : les étapes 2 à 5 apparaissent ; les encadrés de droite arrivent aux beats 2, 4 et 5.

DIRE — « Copilot génère. » → beat 1 « Moi, je comprends : si je ne sais pas l’expliquer, je ne l’accepte pas. » → beat 2 « Je teste. Attention : un code qui compile peut renvoyer un résultat faux. » → beat 3 « Je fais relire. » → beat 4 « La revue reste humaine, même si Copilot peut aussi relire. » → beat 5 « Je fusionne, et j’en réponds. »

À L’EXAMEN — Question classique : « Qui porte la responsabilité du code généré une fois déployé ? » Le développeur et l’organisation.

TRANSITION — « Faisons le point sur vos propres réflexes. »`,
  `⏱ 3 min

OBJECTIF — Transformer les principes en réflexes personnels.

ANIMATION — Lisez chaque ligne. Chacun compte pour soi ; vous cochez à l’écran pour illustrer, puis montrez le score.

DIRE — « Comptez pour vous : combien de ces six réflexes avez-vous déjà ? » Demandez à deux volontaires lequel leur manque le plus, et pourquoi.

TRANSITION — « Mettons ces réflexes à l’épreuve sur trois suggestions. »`,
  `⏱ 5 min · EXERCICE

OBJECTIF — Juger une suggestion en quelques secondes.

ANIMATION — Pour chaque carte : lisez la suggestion, faites voter à voix haute (« accepter », « modifier » ou « refuser »), écoutez deux justifications, puis → retourne la carte (beats 1 à 3).

DIRE — → beat 1 « Refuser : un secret en dur. » → beat 2 « Vérifier d’abord : ce paquet existe-t-il ? » → beat 3 « Accepter, mais tester le cas places = 0. Vous le corrigerez vous-mêmes au lab 1. »

TRANSITION — « Ce qu’il faut retenir du module 1. »`,
  `⏱ 1 min · SYNTHÈSE

DIRE — Relisez les quatre lignes, puis la carte de droite : « Dès demain : lire, tester, vérifier les paquets. »

TRANSITION — « Module 2 : comment Copilot traite vos données, de la frappe à la suggestion. »`,
  `⏱ 1 min · MODULE 2 · 10 h 05

OBJECTIF — Annoncer le domaine « données et architecture » (10 à 15 %).

DIRE — « Que se passe-t-il entre le moment où vous tapez et le moment où le texte grisé apparaît ? Et où part votre code ? C’est le module 2. »

TRANSITION — « Suivons une suggestion, de bout en bout. »`,
  `⏱ 6 min

OBJECTIF — Connaître les sept étapes du cycle de vie d’une suggestion, avec les mots de l’examen.

ANIMATION — La ligne se trace et un point la parcourt. → beat 1 à 6 : une étape de plus à chaque clic ; → beat 7 affiche l’encadré « fill-in-the-middle ». Les couleurs indiquent où se passe chaque étape (IDE, service GitHub, modèle).

DIRE — « Étape 1 : l’IDE collecte le contexte. » → beat 1 « 2 : le prompt part, chiffré, vers le proxy de GitHub. » → beat 2 « 3 : des filtres d’entrée : langage toxique, demande hors sujet, tentative de détournement. » → beat 3 « 4 : le modèle génère, token par token. » → beat 4 « 5 : le post-traitement : toxicité, failles courantes, code public. » → beat 5 « 6 : la suggestion s’affiche. » → beat 6 « 7 : vous décidez, et la boucle recommence. » → beat 7 « Pour l’inline, Copilot envoie aussi ce qui suit le curseur : c’est le fill-in-the-middle. »

TRANSITION — « L’étape 1 est la plus importante pour vous : le contexte. »`,
  `⏱ 6 min · SIMULATION

OBJECTIF — Comprendre ce qui entre dans le prompt, selon qu’on est en inline ou en chat, et ce qui arrive quand la fenêtre déborde.

ANIMATION — Commencez en « Copilot Chat ». Ajoutez « Recherche dans le projet », puis « Historique » : la fenêtre déborde, l’encadré rouge explique la troncature et le compactage. Passez en « Suggestion inline » : seules deux sources restent actives (fichier courant, onglets voisins). Les pourcentages sont illustratifs.

DIRE — « En inline : le fichier courant et les onglets ouverts voisins. C’est pour ça qu’on ouvre les fichiers utiles. » → « En chat : instructions, sélection, références, recherche dans le projet, historique. » → « Trop de contexte ? Copilot tronque, ou résume la conversation. Rien n’est facturé en plus, rien ne s’arrête. »

À L’EXAMEN — Deux questions fréquentes : « Comment Copilot détermine-t-il le langage ? » (extension et syntaxe du fichier) et « Que se passe-t-il quand la limite de tokens est atteinte ? » (troncature ou résumé).

TRANSITION — « Ce prompt passe par le proxy de GitHub. Que filtre-t-il ? »`,
  `⏱ 4 min

OBJECTIF — Distinguer filtres d’entrée (proxy filtering) et post-traitement (post-processing).

DIRE — « Avant le modèle : toxicité, hors sujet, détournement. » → « Après : toxicité encore, failles courantes comme un secret en dur ou une injection SQL, et le filtre du code public. » → « Mais rien n’est compilé ni exécuté : la logique reste à vérifier. »

TRANSITION — « Et vos données dans tout ça ? »`,
  `⏱ 5 min

OBJECTIF — Répondre clairement à « où part mon code, combien de temps, pour quoi faire ».

ANIMATION — → beat 1 : conservation ; → beat 2 : entraînement ; → beat 3 : où régler, où prouver.

DIRE — « En transit : chiffré. » → beat 1 « En Business et Enterprise, l’inline dans l’IDE n’est pas conservé ; le chat et le CLI peuvent l’être jusqu’à 28 jours. » → beat 2 « Pas d’entraînement sur les données Business et Enterprise. Côté offres individuelles, c’est un réglage personnel : vérifiez le vôtre ce soir. » → beat 3 « Pour votre RSSI : le Trust Center. »

À VÉRIFIER — Les durées de conservation et le réglage des offres individuelles évoluent : relisez la page « GitHub Copilot Trust Center » et la documentation sur les données avant chaque session.

TRANSITION — « Dernier point du module : les limites. »`,
  `⏱ 4 min

OBJECTIF — Connaître les limites qui expliquent la plupart des erreurs de Copilot.

DIRE — Parcourez les six cartes en donnant un exemple vécu pour deux ou trois. « Non déterministe : relancez la même question, vous aurez une autre réponse. C’est normal. »

À L’EXAMEN — « Que se passe-t-il si la connexion Internet tombe ? » Les suggestions s’arrêtent : le modèle est dans le cloud.

TRANSITION — « Ce qu’il faut retenir. »`,
  `⏱ 1 min · SYNTHÈSE

DIRE — Relisez les quatre lignes. « Avant la pause, une question ? »

TRANSITION — « Pause de 15 minutes. On se retrouve à 10 h 55 pour le plus gros module de l’examen. »`,
  `⏱ 15 min · PAUSE

LOGISTIQUE — Lancez le minuteur. Coupez votre caméra et votre micro. Au retour, relancez par un « Tout le monde est là ? » et attendez les retardataires une minute.`,
  `⏱ 1 min · MODULE 3 · 10 h 55

OBJECTIF — Annoncer le plus gros domaine : 25 à 30 % de l’examen, deux labs.

DIRE — « Plus d’un quart de l’examen porte sur les fonctionnalités. On va de l’IDE au terminal, puis sur github.com, et on termine côté administrateur. Deux labs, chacun sur son poste. »

TRANSITION — « D’abord : qui a droit à quoi ? Les offres. »`,
  `⏱ 5 min

OBJECTIF — Connaître les offres et ce qui distingue Business et Enterprise.

ANIMATION — Commencez sur « Offres individuelles », puis passez sur « Offres d’organisation » avec le bouton.

DIRE — « Free : 2 000 complétions par mois et un peu de chat : de quoi suivre les labs. Pro, Pro+ et Max : complétions illimitées et de plus en plus de crédits IA pour le chat et les agents. » → « Côté organisation : Business ajoute la gestion centrale des sièges, les politiques, les exclusions, le journal d’audit, l’indemnisation PI et l’engagement de ne pas entraîner sur vos données. Enterprise s’appuie sur GitHub Enterprise Cloud, avec plus de crédits et le niveau entreprise. »

À L’EXAMEN — « Différence majeure de Business par rapport aux offres individuelles ? » La gestion centralisée : licences, politiques, confidentialité. Les anciennes questions parlent de « Copilot Individual » : c’est l’ancien nom de Pro.

À VÉRIFIER — Prix, crédits et contenu des offres changent souvent : relisez docs.github.com (« Plans for GitHub Copilot ») avant chaque session.

TRANSITION — « Ces offres donnent accès à Copilot sur quatre surfaces. »`,
  `⏱ 3 min

OBJECTIF — Situer chaque surface, et savoir comment Copilot s’active dans l’IDE.

DIRE — Parcourez les quatre cartes. → « Dans l’IDE : on installe l’extension officielle depuis la marketplace, puis on se connecte avec son compte GitHub. Pas de script, pas de navigateur spécial. »

À L’EXAMEN — « Action requise après l’installation ? » S’authentifier avec un compte GitHub.

TRANSITION — « Voyons l’inline en action. »`,
  `⏱ 5 min · DÉMO

OBJECTIF — Montrer l’inline et NES avec les raccourcis.

ANIMATION — Page pilotée par les clics (beats 1 à 5) ; idéalement, refaites ensuite la même chose en vrai dans VS Code sur le dépôt Covoit.

DIRE — « Je tape un commentaire qui décrit l’intention. » → beat 1 « Entrée : la suggestion grisée arrive. » → beat 2 « Tab pour accepter. Alt+] pour en voir une autre. » → beat 3 « Je renomme nb en nombre. » → beat 4 « NES, Next Edit Suggestions, devine la modification suivante et me montre où. » → beat 5 « Tab : appliquée. Et tout ça ne consomme pas de crédits. »

À L’EXAMEN — Obtenir une suggestion sans le Chat : un commentaire descriptif dans le code, puis Entrée.

TRANSITION — « Passons au Chat. »`,
  `⏱ 6 min · EXERCICE

OBJECTIF — Maîtriser participants (@), commandes (/) et variables (#).

ANIMATION — Proposez trois situations et faites composer la demande à voix haute : « Un test échoue dans le terminal » (@terminal ou /fix + #terminalLastCommand), « Je découvre un fichier » (/explain + #file), « Il me manque des tests » (/tests + #selection). Cliquez les choix annoncés.

DIRE — « @ choisit à qui on parle, / choisit l’action, # ajoute du contexte. »

À L’EXAMEN — /explain, /fix, /tests reviennent souvent, comme @terminal.

TRANSITION — « Le Chat a aussi plusieurs modes. »`,
  `⏱ 5 min

OBJECTIF — Choisir le bon mode selon la tâche.

ANIMATION — → beat 1 à 4 : Ask, Plan, Edit, Agent.

DIRE — → beat 1 « Ask : on discute, rien n’est modifié. » → beat 2 « Plan : Copilot étudie le projet en lecture seule et propose un plan ; vous le corrigez avant de l’exécuter. » → beat 3 « Edit, ou Copilot Edits : des modifications sur plusieurs fichiers que vous acceptez une par une. Il est déprécié dans VS Code, mais le terme reste dans les questions. » → beat 4 « Agent : il planifie, modifie, lance les tests et corrige, en vous demandant votre accord pour les commandes. »

TRANSITION — « Quelques options et limites du Chat à connaître. »`,
  `⏱ 3 min

OBJECTIF — Couvrir l’objectif « limites, options, retours et commandes du Chat, fichiers de prompt ».

DIRE — Parcourez les trois cartes, puis l’encadré : « Un fichier de prompt, c’est une demande enregistrée dans le dépôt, qu’on relance avec une barre oblique. Toute l’équipe obtient des réponses cohérentes. »

TRANSITION — « À vous : lab 1. »`,
  `⏱ 25 min · LAB 1 (individuel)

MODE GODEPLOY — Lab officiel « Introduction to GitHub Copilot » (skills/getting-started-with-github-copilot). Après chaque étape, le workflow met à jour le README en une vingtaine de secondes : demandez de rafraîchir la page. Restitution : deux volontaires montrent la PR résumée par Copilot.

OBJECTIF — Pratiquer inline, NES, /explain, /fix et #codebase sur Covoit.

ANIMATION — Lancez le minuteur. Le guide des labs (bouton Labs, page « Lab 1 ») reprend chaque étape avec des indices. Point d’étape toutes les 8 minutes : « Où en êtes-vous : étape 1, 2, 3 ? ». Un participant bloqué → partage d’écran 2 minutes.

RESTITUTION — Deux ou trois volontaires partagent leur écran (2 minutes chacun) : leur fonction dureeEnMinutes et le correctif de /fix. Question à poser : « Avez-vous relu le correctif avant de l’appliquer ? »

PIÈGES — Copilot Free : quota de chat limité, privilégiez l’inline. Si la suggestion de dureeEnMinutes ne gère pas un trajet après minuit, c’est une bonne occasion de parler des cas limites (module 5).

TRANSITION — « Montons d’un cran : le mode Agent. »`,
  `⏱ 5 min

OBJECTIF — Comprendre la boucle de l’agent et le rôle des outils.

ANIMATION — → beat 1 à 4 : la boucle se construit (planifier, agir, observer, corriger) ; → beat 5 : les approbations.

DIRE — « Vous donnez l’objectif. » → beat 1 « L’agent planifie. » → beat 2 « Il agit avec des outils : lire, éditer, lancer le terminal, appeler un serveur MCP. » → beat 3 « Il observe : les tests passent-ils ? » → beat 4 « Il corrige et recommence, jusqu’à l’objectif. » → beat 5 « Et chaque commande sensible attend votre accord. »

À L’EXAMEN — « Comment les outils décuplent-ils un agent ? » Ils lui permettent d’agir sur l’environnement : terminal, fichiers, API.

TRANSITION — « Parmi ces outils, un standard : MCP. »`,
  `⏱ 4 min

OBJECTIF — Savoir ce qu’est MCP, comment le configurer, et ses risques.

ANIMATION — → beat 1 à 3 : trois serveurs MCP apparaissent.

DIRE — « MCP, Model Context Protocol : un standard ouvert. L’agent est le client ; chaque serveur lui apporte des outils. » → beat 1 « GitHub : issues, PR. » → beat 2 « Une base de données. » → beat 3 « Une documentation à jour : fini les API inventées. » Montrez le fichier .vscode/mcp.json : « Une entrée par serveur. »

SÉCURITÉ — « Un outil MCP agit en votre nom : serveurs de confiance, droits minimaux. Une organisation peut désactiver MCP par politique. »

TRANSITION — « Quand les tâches s’allongent, on gère des sessions et on délègue. »`,
  `⏱ 4 min

OBJECTIF — Couvrir « sessions d’agent » et « sous-agents pour optimiser le contexte », plus l’agent cloud.

DIRE — « Les sessions : un sujet, une session ; on les retrouve dans la vue des sessions. » → « Le sous-agent travaille dans sa propre fenêtre de contexte et ne renvoie que le résultat : regardez l’exemple en bas. » → « L’agent cloud : on lui assigne une issue, il ouvre une pull request. »

TRANSITION — « Cet agent existe aussi dans votre terminal : Copilot CLI. »`,
  `⏱ 6 min

OBJECTIF — Couvrir les objectifs Copilot CLI : définition, installation, commandes, usage interactif et en session, scripts et fichiers.

ANIMATION — Cliquez les quatre onglets dans l’ordre ; les lignes du terminal s’affichent en cascade. Lisez la colonne des commandes à droite.

DIRE — « Installer : npm install -g @github/copilot, avec Node 22 ou plus. On lance copilot dans le dossier, il demande si on fait confiance aux fichiers. » → « Interactif : une session, des questions, des actions approuvées. » → « Programmatique : copilot -p, une demande, une réponse : parfait pour un script. » → « Scripts et fichiers : il écrit, renomme, exécute, avec votre accord. »

À L’EXAMEN — Les anciennes questions citent « gh copilot » (suggest, explain) : c’était l’extension de GitHub CLI, remplacée par Copilot CLI.

TRANSITION — « Pour que l’agent respecte vos conventions, on personnalise. »`,
  `⏱ 4 min

OBJECTIF — Connaître les fichiers de personnalisation et leur portée.

ANIMATION — → beat 1 à 5 : une ligne par clic.

DIRE — → beat 1 « copilot-instructions.md : les conventions du projet, envoyées avec chaque demande. » → beat 2 « Des instructions ciblées avec applyTo : par exemple pour les fichiers de test. » → beat 3 « AGENTS.md : le même rôle, format partagé entre outils. » → beat 4 « Les fichiers de prompt : une demande réutilisable. » → beat 5 « Les agents personnalisés : un rôle, des outils, un modèle. »

À L’EXAMEN — « À quoi servent les fichiers d’instructions ? » Injecter automatiquement les conventions et l’architecture dans les requêtes.

TRANSITION — « Ces fichiers servent aussi sur github.com. »`,
  `⏱ 4 min

OBJECTIF — Couvrir revue de code, résumés de PR, Spaces et Spark.

ANIMATION — Cliquez les quatre onglets ; lisez le panneau sarcelle de chacun.

DIRE — « La revue de code : Copilot relit une PR, à la demande ou automatiquement grâce à un ruleset ; ses standards, ce sont vos fichiers d’instructions. » → « Le résumé de PR. » → « Spaces : un contexte choisi et partagé. » → « Spark : une micro-application en langage naturel. »

TRANSITION — « À vous : lab 2. »`,
  `⏱ 25 min · LAB 2 (individuel)

MODE GODEPLOY — Lab officiel « Building applications with GitHub Copilot agent mode » (OctoFit Tracker), prévu pour 30 min : arrêtez à 25, la suite se termine après la journée. Copilot Free : le mode Agent consomme vite le quota ; si un participant est bloqué, il suit l’écran d’un volontaire. Bonus pour les rapides (carte des 11 labs) : lab 08 « Introduction to MCP Server » (skills/integrate-mcp-with-copilot) ou lab 02 « Introduction to Copilot Spaces ».

OBJECTIF — Personnaliser le dépôt, utiliser un fichier de prompt en mode Agent, puis Copilot CLI.

ANIMATION — Collez dans le Chat de la classe les 5 règles d’instructions (elles sont aussi dans le guide des labs, page « Lab 2 ») :
- Code en JavaScript moderne (modules ES, async/await), sans dépendance externe.
- Tests avec node:test et node:assert/strict, dans test/.
- Commentaires et messages d’erreur en français.
- Toute nouvelle route HTTP a un test.
- Ne jamais écrire de secret dans le code : process.env.
Lancez le minuteur. Point d’étape à 10 et 20 minutes. Bloqué → partage d’écran 2 minutes.

RESTITUTION — Deux ou trois volontaires montrent le diff de l’agent : « Qu’avez-vous refusé ou corrigé ? »

PIÈGES — Copilot Free : quota d’agent limité ; si le quota est atteint, suivez l’étape 3 sur l’écran d’un volontaire et passez au CLI. Proxy d’entreprise : npm config set proxy. PowerShell : guillemets simples ou doubles selon le shell pour --allow-tool.

TRANSITION — « Côté administrateur maintenant. »`,
  `⏱ 4 min

OBJECTIF — Comprendre la hiérarchie entreprise → organisation → utilisateur et ce que règlent les politiques.

ANIMATION — → beat 1 et 2 : la hiérarchie se construit ; → beat 3 : l’encadré « À l’examen ».

DIRE — « L’entreprise peut imposer une politique, ou laisser chaque organisation décider. » → « L’organisation active les fonctions et attribue les sièges. » → « L’utilisateur utilise ce qui est autorisé. » Parcourez la grille de droite.

TRANSITION — « Et pour suivre et automatiser tout ça ? »`,
  `⏱ 3 min

OBJECTIF — Journal d’audit, métriques, API REST de gestion des sièges.

DIRE — « Le journal d’audit trace les sièges et les politiques. Pas vos prompts. » → « Les métriques : l’adoption, de façon agrégée. » → « L’API REST : lister, donner, retirer des sièges, par personne ou par équipe. »

À L’EXAMEN — « Où trouver les métriques d’adoption ? » Dans l’administration Copilot (tableau de bord, API des métriques), pas dans des logs locaux.

TRANSITION — « Ce qu’il faut retenir du module 3. »`,
  `⏱ 2 min · SYNTHÈSE

DIRE — Relisez les cinq lignes. « Questions avant le déjeuner ? »

TRANSITION — « Bon appétit, on reprend à 14 h avec les prompts. »`,
  `⏱ 60 min · DÉJEUNER

LOGISTIQUE — Lancez le minuteur. Lancez l’émargement de l’après-midi dans Bienvenue Formateur à 14 h (code session 26202178).`,
  `⏱ 1 min · MODULE 4 · 14 h 00

OBJECTIF — Relancer l’après-midi et annoncer le domaine « prompt engineering » (10 à 15 %).

LOGISTIQUE — L’émargement de l’après-midi est lancé ? Si non, faites-le maintenant (Bienvenue Formateur, code session 26202178).

DIRE — « Bon retour ! On attaque avec ce qui fait la différence au quotidien : bien demander. »

TRANSITION — « Qu’est-ce qu’un bon prompt ? »`,
  `⏱ 5 min

OBJECTIF — Donner une structure de prompt et les « 4 S » de Microsoft Learn.

ANIMATION — Le contexte est affiché ; → beat 1 à 3 : intention, contraintes, exemple et format ; → beat 4 : les quatre cartes « 4 S ».

DIRE — « Contexte : où on est. » → beat 1 « Intention : ce que je veux, précisément. » → beat 2 « Contraintes : erreurs, dépendances. » → beat 3 « Exemple et format. » → beat 4 « Microsoft résume ça en 4 S : Single, une tâche ; Specific ; Short ; Surround, entouré de contexte. »

À L’EXAMEN — « Quelle formulation est la plus efficace pour créer une API ? » Celle qui donne la route, la validation, la sécurité et la gestion d’erreurs.

TRANSITION — « Vérifions-le en direct. »`,
  `⏱ 5 min · SIMULATION

OBJECTIF — Montrer l’effet de chaque ingrédient sur la réponse.

ANIMATION — Seul « Objectif précis » est actif au départ. Demandez : « Quel ingrédient ajoutons-nous ? » et activez ce qu’on vous annonce. À 2 ingrédients, la regex apparaît ; à 4, les lettres interdites et les tests. Les réponses sont illustratives.

DIRE — « Avec l’objectif seul, Copilot devine. » → « Avec les contraintes et les exemples, il respecte la règle des lettres I, O, U interdites. » → « Même parfait, on relit et on teste. »

TRANSITION — « Les exemples justement : combien en donner ? »`,
  `⏱ 5 min

OBJECTIF — Distinguer zero-shot, one-shot, few-shot, et le raisonnement par étapes.

ANIMATION — Cliquez les quatre onglets dans l’ordre.

DIRE — « Zero-shot : aucun exemple. » → « One-shot : un exemple, le format est repris. » → « Few-shot : plusieurs exemples, et on obtient aussi la variété : trajet gratuit, complet. » → « Étape par étape : on fait d’abord lister les cas, puis coder. »

À L’EXAMEN — « Pourquoi des exemples few-shot dans un prompt complexe ? » Pour montrer le format attendu.

TRANSITION — « Et dans une conversation, que reçoit le modèle à chaque message ? »`,
  `⏱ 4 min

OBJECTIF — Couvrir « prompt process flow » et « chat history usage ».

ANIMATION — Le message 1 est affiché ; → beat 1 et 2 : messages 2 et 3, avec l’historique qui s’empile ; → beat 3 et 4 : les deux encadrés.

DIRE — « Message 1 : instructions, contexte, ma question. » → beat 1 « Message 2 : on renvoie aussi le message 1 et sa réponse. » → beat 2 « Message 3 : l’historique s’allonge. » → beat 3 « C’est pratique : on affine sans répéter. » → beat 4 « Mais ça remplit la fenêtre : nouveau sujet, nouvelle conversation. »

TRANSITION — « Faisons le tri entre bonnes pratiques et pièges. »`,
  `⏱ 4 min · EXERCICE

OBJECTIF — Ancrer les bonnes pratiques par un tri collectif.

ANIMATION — Lisez une étiquette, demandez « Bonne pratique ou piège ? », écoutez une réponse au micro et glissez l’étiquette dans la zone annoncée. Corrigez si besoin en expliquant.

CORRIGÉ — Bonnes pratiques : découper ; fichiers d’exemple ouverts ; donner un exemple du format ; nommer clairement. Pièges : prompt géant ; majuscules ; 20 onglets sans rapport ; une seule conversation pour tout.

TRANSITION — « À vous : lab 3. »`,
  `⏱ 20 min · LAB 3 (individuel)

MODE GODEPLOY — Lab officiel « Using advanced GitHub Copilot features », parties 1 et 2 (Travel Weather API en Python). Le Codespace met plusieurs minutes à démarrer : faites-le lancer dès la page de section du module 4. Insistez sur l’étape 3 : corriger un test faux en donnant du contexte au Chat, c’est exactement le flux du prompt.

OBJECTIF — Pratiquer la structure de prompt et le few-shot sur Covoit.

ANIMATION — Lancez le minuteur. Le guide des labs (page « Lab 3 ») contient le modèle de prompt en 5 ingrédients et les 3 trajets d’exemple à copier. Point d’étape à 10 minutes. Bloqué → partage d’écran 2 minutes.

RESTITUTION — Deux volontaires lisent leur prompt « vague » puis leur prompt « structuré », et montrent la différence de résultat.

PIÈGES — La regex des plaques : lettres I, O et U interdites, tirets obligatoires. Les dates générées : vérifier le format ISO.

TRANSITION — « Ce qu’il faut retenir. »`,
  `⏱ 1 min · SYNTHÈSE

DIRE — Relisez les quatre lignes.

TRANSITION — « Module 5 : produire plus, et mieux : tests, sécurité, code legacy. »`,
  `⏱ 1 min · MODULE 5 · 14 h 40

OBJECTIF — Annoncer le domaine « productivité » (10 à 15 %) : génération, refactoring, documentation, legacy, tests, sécurité.

DIRE — « On a vu comment parler à Copilot. Voyons ce qu’on lui fait faire, et comment on vérifie. »

TRANSITION — « Six cas d’usage du quotidien. »`,
  `⏱ 5 min

OBJECTIF — Parcourir les cas d’usage cités par l’examen.

ANIMATION — Cliquez les six onglets. Pour deux ou trois, demandez : « Qui l’a déjà fait ? Avec quel résultat ? »

DIRE — « Générer. » → « Refactorer : le risque principal, c’est la régression ou le cas limite oublié. » → « Documenter. » → « Apprendre : moins de recherches, moins de changements de contexte. » → « Données d’exemple. » → « Convertir : JavaScript vers TypeScript, une regex depuis une phrase. »

À L’EXAMEN — « Copilot peut-il convertir du JavaScript en TypeScript ? » Oui. « Les regex ? » Il traduit une demande en langage naturel en expression régulière, à tester.

TRANSITION — « Le cas le plus rentable : le code legacy. »`,
  `⏱ 5 min · DÉMO

OBJECTIF — Montrer une modernisation et son piège.

ANIMATION — → beat 1 : le prompt ; → beat 2 : le code moderne ; → beat 3 : l’alerte sur la signature. Idéalement, faites-le en vrai sur src/legacy/notifications.js.

DIRE — « Une pyramide de rappels. » → beat 1 « Ma demande précise : async/await, même signature, vérifier avec les tests. » → beat 2 « Le résultat est plus lisible. » → beat 3 « Mais la signature a changé : les appelants cassent. Voilà pourquoi les tests d’abord. »

TRANSITION — « Les tests, justement. »`,
  `⏱ 5 min

OBJECTIF — Tests unitaires et d’intégration, TDD avec Copilot, assertions.

ANIMATION — Rouge est affiché ; → beat 1 et 2 : vert, refactor ; → beat 3 : l’encadré examen.

DIRE — « Rouge : le test décrit ce que je veux. » → beat 1 « Vert : Copilot implémente. » → beat 2 « Refactor : on améliore. » → beat 3 « Et à droite, un test généré et relu : deux cas, avec des assertions précises. »

TRANSITION — « Les cas limites : c’est là que Copilot oublie le plus. »`,
  `⏱ 5 min · EXERCICE

OBJECTIF — Faire trouver les cas limites par le groupe, puis montrer le prompt qui les obtient de Copilot.

ANIMATION — Les participants annoncent des cas au micro ; cliquez la carte qui correspond. Après 3 minutes, retournez celles qui restent.

DIRE — « Le cas 5 n’a pas de bonne réponse technique : c’est une règle métier à décider. Copilot ne peut pas la deviner. » → « Le cas 8 dépasse le test unitaire. »

TRANSITION — « Après les cas limites, les failles. »`,
  `⏱ 6 min · EXERCICE

OBJECTIF — Reconnaître secrets en dur, XSS, traversée de chemin, injection SQL, et une lenteur.

ANIMATION — Demandez : « Quelle faille voyez-vous, à quelle ligne ? » Cliquez le repère annoncé : l’explication s’ouvre dans le panneau. « Tout afficher » pour finir.

DIRE — « Copilot peut signaler ces schémas et proposer une version plus sûre. Ses filtres bloquent aussi certains schémas à la génération. Mais c’est vous qui validez. »

À L’EXAMEN — Secret en dur = « hardcoded credentials ». XSS : échappement et validation des entrées.

TRANSITION — « Vous allez corriger ces failles vous-mêmes : lab 4. »`,
  `⏱ 30 min · LAB 4 (individuel)

MODE GODEPLOY — Lab officiel « Develop unit tests using GitHub Copilot » (C#, environ 25 min). Il demande Git, le SDK .NET 9 et l’extension C# Dev Kit : utilisez l’environnement de lab GoDeploy. S’il manque, basculez sur « Leveling up code reviews and pull requests » (skills/copilot-code-review), qui couvre la revue de code et les instructions de revue. C’est aussi le bonus (lab 09) pour ceux qui finissent le lab 4 en avance.

OBJECTIF — Tests de cas limites, correction de failles, modernisation, chacun sur son poste.

ANIMATION — Lancez le minuteur. Le guide (page « Lab 4 ») détaille les indices dans l’ordre. Points d’étape à 10 et 20 minutes. Bloqué → partage d’écran 2 minutes.

RESTITUTION — Deux ou trois volontaires montrent un correctif de sécurité : « Qu’a proposé Copilot, qu’avez-vous changé ? »

PIÈGES — Corriger le test au lieu du code ; accepter un correctif XSS qui échappe trop tôt (dans les données au lieu de la sortie) ; oublier la traversée de chemin avec des chemins encodés (%2e%2e).

TRANSITION — « Ce qu’il faut retenir. »`,
  `⏱ 1 min · SYNTHÈSE

DIRE — Relisez les quatre lignes.

TRANSITION — « Courte pause de 10 minutes. On se retrouve à 15 h 40 pour les garde-fous, puis l’examen blanc. »`,
  `⏱ 10 min · PAUSE

LOGISTIQUE — Lancez le minuteur. Au retour, annoncez la suite : garde-fous (25 min) puis examen blanc.`,
  `⏱ 1 min · MODULE 6 · 15 h 40

OBJECTIF — Dernier domaine (10 à 15 %) avant l’examen blanc.

DIRE — « Les garde-fous : ce qu’on exclut, ce qu’on filtre, à qui appartient le code, et comment dépanner. »

TRANSITION — « Premier garde-fou : l’exclusion de contenu. »`,
  `⏱ 5 min

OBJECTIF — Savoir ce que fait une exclusion, qui la configure, en combien de temps, et ses limites.

ANIMATION — → beat 1 : qui ; → beat 2 : quand ; → beat 3 : les limites.

DIRE — « Un fichier exclu : pas de suggestion, et il ne sert pas de contexte. » Montrez la syntaxe à droite. → beat 1 « Configurée par le dépôt, l’organisation ou l’entreprise, en Business et Enterprise. » → beat 2 « Jusqu’à 30 minutes pour arriver dans l’IDE. » → beat 3 « Et des limites : la documentation indique que l’agent, le CLI et l’agent cloud ne l’appliquent pas. Un secret ne doit donc jamais être dans le dépôt. »

À VÉRIFIER — La liste des limites évolue d’une version de la documentation à l’autre : relisez « Configuring content exclusion » avant chaque session.

TRANSITION — « Côté développeur, d’autres réglages. »`,
  `⏱ 3 min

OBJECTIF — Couvrir « configure editor settings ».

DIRE — « Activer ou couper Copilot par langage, ici pour le Markdown et le texte brut. » → « Côté compte : github.com/settings/copilot. En organisation, les politiques priment. »

TRANSITION — « Un réglage mérite sa page : le code public. »`,
  `⏱ 4 min

OBJECTIF — Comprendre Bloquer et Autoriser, et le référencement du code.

ANIMATION — Commencez sur « Bloquer », puis basculez sur « Autoriser ».

DIRE — « Bloquer : la suggestion qui correspond à du code public est écartée. C’est aussi la condition de l’indemnisation PI. » → « Autoriser : elle est proposée, avec le dépôt d’origine et sa licence. À vous de juger. »

TRANSITION — « Et ce code, à qui appartient-il ? »`,
  `⏱ 3 min

OBJECTIF — Propriété, responsabilité, indemnisation, limites des sorties.

DIRE — « Le code accepté est à vous… et votre responsabilité. » → « L’indemnisation PI en Business et Enterprise. » → « Et aucune garantie : Copilot est un assistant. »

À L’EXAMEN — « Qu’est-ce que l’IP indemnification ? » Une protection juridique contre certaines réclamations de propriété intellectuelle.

TRANSITION — « Dernier objectif du domaine : dépanner. »`,
  `⏱ 5 min · EXERCICE

OBJECTIF — Couvrir « resolve issues with suggestions and content exclusions ».

ANIMATION — Pour chaque symptôme : demandez « Que vérifiez-vous en premier ? », écoutez deux réponses, puis cliquez le symptôme pour afficher les vérifications dans l’ordre.

TRANSITION — « Ce qu’il faut retenir, puis l’examen blanc. »`,
  `⏱ 1 min · SYNTHÈSE

DIRE — Relisez les quatre lignes. « Vous avez vu les six domaines. Passons à l’examen blanc. »`,
  `⏱ 1 min · EXAMEN BLANC · 16 h 05

OBJECTIF — Faire passer un diagnostic individuel sur les six domaines.

DIRE — « Place à l’entraînement : 50 questions, 30 minutes. Puis la grille, et le corrigé des questions que vous choisirez. »

TRANSITION — « Les consignes. »`,
  `⏱ 2 min · CONSIGNES

OBJECTIF — Cadre clair : chacun pour soi, réponses sur papier, score personnel.

ANIMATION — Lisez les cinq consignes. Rappelez où est la grille de réponses (dernière page du guide des labs, bouton Labs). Puis cliquez « Lancer l’examen » : le chronomètre démarre et le bloc 1 s’ouvre. Ensuite tout est automatique : 35 secondes par question, changement de page à la fin de chaque bloc. Le chronomètre est partagé entre la vue présentateur et la projection.

DIRE — « Personne ne verra votre score : il sert à savoir quoi réviser. Pas de Copilot, pas de recherche. »

TRANSITION — « Bloc 1. »`,
  `⏱ 6 min · BLOC 1 (questions 1 à 10)

ANIMATION — Défilement automatique : une question toutes les 35 secondes, compteur circulaire sarcelle puis rouge pendant les 10 dernières secondes. Lisez chaque question à voix haute avec ses options, puis taisez-vous. Boutons en bas : « ‹ Précédente », « Pause / Reprendre » (une coupure de son, une question), « Suivante › ». À la question 10, la page passe seule au bloc 2. Si vous changez de page à la main, le chronomètre se cale sur le début du bloc affiché. Ne commentez rien pendant l’examen.`,
  `⏱ 6 min · BLOC 2 (questions 11 à 20)

ANIMATION — Automatique. Le « Temps restant » en bas indique la fin prévue de l’examen.`,
  `⏱ 6 min · BLOC 3 (questions 21 à 30)

ANIMATION — Automatique. Annoncez « mi-parcours » au début du bloc.`,
  `⏱ 6 min · BLOC 4 (questions 31 à 40)

ANIMATION — Automatique.`,
  `⏱ 6 min · BLOC 5 (questions 41 à 50)

ANIMATION — Automatique. À la fin de la question 50, la grille s’ouvre seule (réponses encore masquées). « Réinitialiser » remet le chronomètre à zéro pour une autre session.`,
  `⏱ 3 min · GRILLE

ANIMATION — La grille s’affiche sans les lettres ; → beat 1 les révèle. Laissez deux minutes pour compter.

DIRE — « Comptez vos points, pour vous. Notez les numéros manqués. » Lisez les trois paliers. « Le trait de couleur vous dit de quel module vient chaque question : c’est votre liste de révision. »

TRANSITION — « Quels numéros voulez-vous qu’on corrige ? »`,
  `⏱ 8 min · CORRIGÉ COMMENTÉ

OBJECTIF — Corriger les questions qui ont posé problème au groupe, pas toutes.

ANIMATION — Demandez « Quels numéros vous ont posé problème ? Annoncez-les au micro. » Cliquez le numéro : la question s’affiche SANS la réponse. Faites voter à voix haute (« A, B, C ou D ? »), écoutez une justification, puis « Révéler la réponse » : la bonne option passe en vert, l’explication apparaît. Les numéros déjà corrigés restent teintés en vert dans la grille. Notez les numéros cités plusieurs fois : ils disent ce qu’il faut réexpliquer. Visez 6 à 8 questions.

TRANSITION — « Dernier conseil avant la clôture : comment passer l’examen. »`,
  `⏱ 3 min · STRATÉGIE

OBJECTIF — Donner les réflexes d’examen.

DIRE — Parcourez les six cartes. « Le plus important : lisez toute la question, et ne laissez rien vide. »

TRANSITION — « Et pour s’inscrire ? »`,
  `⏱ 2 min · CLÔTURE · 16 h 50

OBJECTIF — Que chacun sache comment s’inscrire et quoi faire en cas d’échec.

DIRE — « Profil Microsoft Learn, puis planification par Pearson VUE, en ligne ou en centre. N’oubliez pas les 30 minutes de plus si l’anglais vous ralentit. » → « En cas d’échec : nouvelle tentative 24 heures après, et le rapport de score vous dit quoi réviser. »

À VÉRIFIER — Politique de nouvelle tentative, renouvellement et aménagements sur la page de la certification avant chaque session.

TRANSITION — « Vos ressources pour réviser. »`,
  `⏱ 1 min

DIRE — « Microsoft Learn pour le parcours officiel et le test d’entraînement, la documentation GitHub, le guide des labs, et la fiche de révision dans le bouton Bonus. »

LOGISTIQUE — Collez dans le Chat le lien du bouton Bonus (fiche de révision) et le lien du guide d’étude officiel.

MODE GODEPLOY — Rappelez la carte des 11 labs : les trois labs « après la journée » (agent cloud, JavaScript, Python) et les bonus non faits (Spaces, MCP, revue de code), ainsi que la durée de validité des codes GoDeploy.`,
  `⏱ 2 min

OBJECTIF — Transformer le score de l’examen blanc en plan d’action personnel.

DIRE — « J + 1 : la fiche. J + 3 : les labs de vos domaines faibles. J + 7 : Learn et le test d’entraînement. Au-dessus de 80 %, foncez. »

TRANSITION — « Pour finir, votre avis. »`,
  `⏱ 5 min

OBJECTIF — Clôturer : un mot de chacun, l’évaluation ib Cegos, l’émargement.

ANIMATION — Appelez chaque participant par son prénom pour une phrase (ordre de la liste). Envoyez le lien d’évaluation à chaud dans le Chat. Vérifiez l’émargement de l’après-midi dans Bienvenue Formateur (code session 26202178, code formation MSGH300_2026).

DIRE — « Merci pour vos réponses. »

APRÈS LA SESSION — Clôturez la session dans Bienvenue Formateur ; déposez les documents demandés sur le Portail formateurs ib Cegos.`,
  `⏱ fin · 17 h 00

DIRE — « Merci à tous pour cette journée, et bon examen ! Je reste quelques minutes connecté pour vos questions. »`,
];

// Version light (« Télécharger › Version light (PDF) ») — 0-based page indices, written by the build.
export const light: number[] = [0, 1, 2, 3, 4, 6, 7, 8, 10, 11, 13, 14, 15, 16, 17, 18, 20, 21, 22, 23, 24, 25, 26, 27, 29, 30, 31, 32, 34, 35, 37, 38, 39, 40, 41, 42, 44, 45, 46, 48, 49, 51, 52, 55, 56, 57, 58, 59, 63, 65, 66, 67, 68, 69, 71, 72, 81, 82, 83, 84, 86];

// @@TIMERS-BEGIN
// Minuteurs de la deck — généré par scripts/timers-manifest.mjs (page = index 0-based).
export const timers = [
  { id: "op-tour", label: "Tour de table", page: 5, minutes: 10 },
  { id: "op-setup", label: "Mise en route", page: 12, minutes: 5 },
  { id: "pause-1", label: "Pause", page: 28, minutes: 15 },
  { id: "lab-1", label: "Lab 1", page: 36, minutes: 25 },
  { id: "lab-2", label: "Lab 2", page: 43, minutes: 25 },
  { id: "dejeuner", label: "Déjeuner", page: 47, minutes: 60 },
  { id: "lab-3", label: "Lab 3", page: 54, minutes: 20 },
  { id: "lab-4", label: "Lab 4", page: 62, minutes: 30 },
  { id: "pause-2", label: "Pause", page: 64, minutes: 10 },
];
// @@TIMERS-END
