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
import logoComundi from '@assets/comundi/logo-comundi.png';
import guideUrl from './assets/guide-uxd.pdf?url';
import logoNationalQuantum from '@assets/national-quantum/logo-national-quantum.png';
import lgFigma from './assets/logos/figma.svg';
import lgFramer from './assets/logos/framer.svg';
import lgMiro from './assets/logos/miro.svg';
import lgPenpot from './assets/logos/penpot.svg';
import lgSketch from './assets/logos/sketch.svg';
import lgStorybook from './assets/logos/storybook.svg';
import lgTeams from './assets/logos/teams.svg';

// Theme « comundi » (themes/comundi.md): raspberry brand, Montserrat + Open Sans,
// one « univers » colour per module (mod1…mod8, editable in the Design panel).
export const design: DesignSystem = {
  palette: {
    bg: '#FAFAFC',
    text: '#262B33',
    accent: '#E50045',
    soft: '#4A5260',
    muted: '#7A8494',
    faint: '#B4BBC6',
    rule: '#E3E6EC',
    panel: '#F0F2F6',
    card: '#FFFFFF',
    slate: '#7D99AD',
    blue: '#0D4EA2',
    teal: '#00A18E',
    green: '#2E9E5B',
    yellow: '#FFC51C',
    amber: '#E07B12',
    coral: '#E2562C',
    violet: '#563B97',
    mod1: '#0D4EA2',
    mod2: '#563B97',
    mod3: '#00A18E',
    mod4: '#F08920',
    mod5: '#E50045',
    mod6: '#0098AE',
    mod7: '#4F6E8A',
    mod8: '#F08920',
  },
  logos: {
    provider: true,
    nationalQuantum: false,
  },
  labels: {
    soft: 'Texte doux',
    muted: 'Texte discret',
    faint: 'Texte estompé',
    rule: 'Filets',
    panel: 'Panneaux',
    card: 'Cartes',
    slate: 'Ardoise (logo)',
    blue: 'Bleu (démo, info)',
    teal: 'Sarcelle',
    green: 'Vert (succès)',
    yellow: 'Jaune (attention)',
    amber: 'Orange (texte sur jaune)',
    coral: 'Vermillon (piège, alerte)',
    violet: 'Violet (QCM)',
    mod1: 'Module 1 · Introduction',
    mod2: 'Module 2 · Principes',
    mod3: 'Module 3 · Outils',
    mod4: 'Module 4 · Atelier 1',
    mod5: 'Module 5 · Prototypage',
    mod6: 'Module 6 · Tests',
    mod7: 'Module 7 · Intégration',
    mod8: 'Module 8 · Atelier 2',
    'logos.provider': 'Comundi · mon client',
    'logos.nationalQuantum': 'National Quantum',
  },
  fonts: {
    display: '"Montserrat", "Segoe UI", system-ui, sans-serif',
    body: '"Open Sans", "Segoe UI", system-ui, -apple-system, sans-serif',
  },
  typeScale: {
    hero: 104,
    body: 28,
  },
  radius: 20,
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
  'https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,500;0,600;0,700;0,800;1,700&family=Open+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;700&display=swap';
const FONT_LINK_ID = 'osd-webfont-ui-ux-design-developpeurs';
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
const SLIDE_ID = 'ui-ux-design-developpeurs';
const P = 'uxd'; // CSS class prefix, unique per deck
const DAY: number = 1;
// Version light: true while the deck page prints « Télécharger › Version light (PDF) »
// (the core patch marks its print root). Pages use it to adapt the cover tag or closing text.
const isLightExport = (): boolean =>
  typeof document !== 'undefined' && !!document.getElementById('os-print-root')?.hasAttribute('data-osd-light');
// Combined 2-day deck: pages after DAY_SPLIT belong to day 2 (0 = single-day deck).
const DAY_SPLIT: number = 69;
const useDay = (): number => {
  const { current } = useSlidePageNumber();
  return DAY_SPLIT > 0 && current > DAY_SPLIT ? 2 : DAY;
};
const COURSE = 'UI et UX design pour les développeurs';
const CODE = 'UI · UX';
const AUTHOR = 'Houssem Eddine Lassoued';

const MOD_TITLES: Record<number, string> = {
  1: 'Introduction au design UI et UX',
  2: 'Principes de base du design',
  3: 'Outils de design',
  4: 'Atelier 1 · Création de wireframes',
  5: 'Prototypage',
  6: 'Tests utilisateurs',
  7: 'Intégrer le design dans le développement',
  8: 'Atelier 2 · Test utilisateur et itération',
};
// Module 0 = ouverture / reprise, module 9 = clôture.
const LAST_MOD = 8;
const DAY_MODS: Record<number, number[]> = { 1: [1, 2, 3, 4], 2: [5, 6, 7, 8] };

// ─── Palette (Comundi: raspberry brand + « univers » colours) ──────────────
// @@deck-features v1 — palette driven by the design tokens (Design panel, key D).
// tv('rasp', '#E50045') → var(--osd-accent, #E50045); tints and gradients use
// color-mix, so changing one token recolours its whole family.
const tv = (key: string, fallback: string) =>
  `var(--osd-${key.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()}, ${fallback})`;
const mix = (c: string, pct: number, other = 'white') => `color-mix(in srgb, ${c} ${pct}%, ${other})`;

const C = {
  ink: tv('text', '#262B33'),
  soft: tv('soft', '#4A5260'),
  muted: tv('muted', '#7A8494'),
  faint: tv('faint', '#B4BBC6'),
  rule: tv('rule', '#E3E6EC'),
  panel: tv('panel', '#F0F2F6'),
  card: tv('card', '#FFFFFF'),
  rasp: tv('accent', '#E50045'),
  slate: tv('slate', '#7D99AD'),
  blue: tv('blue', '#0D4EA2'),
  teal: tv('teal', '#00A18E'),
  green: tv('green', '#2E9E5B'),
  yellow: tv('yellow', '#FFC51C'),
  amber: tv('amber', '#E07B12'),
  coral: tv('coral', '#E2562C'),
  violet: tv('violet', '#563B97'),
};

// Module « univers » colours (0 = ouverture, 9 = clôture → raspberry).
const MODC: Record<number, string> = {
  0: C.rasp,
  1: tv('mod1', '#0D4EA2'),
  2: tv('mod2', '#563B97'),
  3: tv('mod3', '#00A18E'),
  4: tv('mod4', '#F08920'),
  5: tv('mod5', '#E50045'),
  6: tv('mod6', '#0098AE'),
  7: tv('mod7', '#4F6E8A'),
  8: tv('mod8', '#F08920'),
  9: C.rasp,
};
const modC = (n: number) => MODC[n] ?? C.rasp;
// Text-safe version of a module colour (orange and cyan are too light as text).
const modFg = (n: number) => mix(modC(n), 82, 'black');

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

const G = {
  rasp: `linear-gradient(135deg, ${C.rasp} 0%, ${mix(C.rasp, 72, C.violet)} 100%)`,
  blue: `linear-gradient(135deg, ${C.blue} 0%, ${mix(C.blue, 70, C.teal)} 100%)`,
  green: `linear-gradient(135deg, ${mix(C.green, 90, 'black')} 0%, ${C.green} 60%, ${mix(C.green, 70, C.yellow)} 100%)`,
  yellow: `linear-gradient(135deg, ${mix(C.yellow, 80)} 0%, ${C.yellow} 55%, ${mix(C.yellow, 70, C.amber)} 100%)`,
};

const display = 'var(--osd-font-display)';
const body = 'var(--osd-font-body)';
const mono = '"JetBrains Mono", ui-monospace, Consolas, monospace';

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const EASE_OUT = 'cubic-bezier(0, 0, 0.2, 1)';
const EASE_IN = 'cubic-bezier(0.4, 0, 1, 1)';
const EASE_BACK = 'cubic-bezier(0.34, 1.56, 0.64, 1)';

const SHADOW = '0 0 0 1px rgba(38, 43, 51, 0.05), 0 18px 40px -26px rgba(60, 20, 50, 0.38)';
const SHADOW_SM = '0 0 0 1px rgba(38, 43, 51, 0.06), 0 8px 20px -14px rgba(60, 20, 50, 0.42)';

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
@keyframes ${P}-glow{0%,100%{box-shadow:0 0 0 0 rgba(229,0,69,0)}50%{box-shadow:0 0 0 12px rgba(229,0,69,.16)}}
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
${has} .${P}-hi${n}{box-shadow:0 0 0 4px ${C.rasp},0 22px 44px -22px rgba(229,0,69,.6) !important;transform:translateY(-4px)}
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

// ─── Brand motif: the Comundi « co » (c-arc + o-ring + dot) ──────────────────
// `h` = height; width = h × 1.5. One colour (module colour or raspberry).
const CoMark = ({ h = 24, color = C.rasp, cls, style }: { h?: number; color?: string; cls?: string; style?: CSSProperties }) => (
  <svg width={h * 1.5} height={h} viewBox="0 0 120 80" className={cls} style={{ flex: 'none', display: 'block', ...style }} aria-hidden>
    <path d="M52.4 28.6 A24 24 0 1 0 52.4 59.4" fill="none" stroke={color} strokeWidth={14} strokeLinecap="round" />
    <circle cx={74} cy={44} r={22} fill="none" stroke={color} strokeWidth={14} />
    <circle cx={108} cy={12} r={8} fill={color} />
  </svg>
);

// Big decorative ring + dot (covers, dividers). Draws itself in when `anim`.
const CoRing = ({
  x,
  y,
  r,
  sw,
  color = C.rasp,
  dot = true,
  anim = true,
  delay = 0,
  opacity = 1,
}: {
  x: number;
  y: number;
  r: number;
  sw: number;
  color?: string;
  dot?: boolean;
  anim?: boolean;
  delay?: number;
  opacity?: number;
}) => {
  const s = r * 2 + sw + (dot ? r * 0.9 : 0);
  return (
    <svg
      width={s}
      height={s}
      viewBox={`0 0 ${s} ${s}`}
      style={{ position: 'absolute', left: x - r - sw / 2, top: y - r - sw / 2 - (dot ? r * 0.45 : 0), overflow: 'visible', opacity, pointerEvents: 'none' }}
      aria-hidden
    >
      <g transform={`translate(${r + sw / 2} ${r + sw / 2 + (dot ? r * 0.45 : 0)})`}>
        <circle
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={sw}
          pathLength={1}
          transform="rotate(-90)"
          className={anim ? A.draw : undefined}
          style={dl(delay)}
        />
        {dot ? <circle cx={r * 1.18} cy={-r * 1.18} r={sw * 0.62} fill={color} className={anim ? A.dot : undefined} style={dl(delay + 900)} /> : null}
      </g>
    </svg>
  );
};

// Small static mark used as a bullet.
const RingDot = ({ size = 22, color = C.rasp }: { size?: number; color?: string }) => (
  <span
    style={{
      flex: 'none',
      display: 'inline-block',
      width: size,
      height: size,
      boxSizing: 'border-box',
      borderRadius: 999,
      border: `${Math.max(3, Math.round(size * 0.24))}px solid ${color}`,
    }}
  />
);

const BrandStripe = ({ mod = 0 }: { mod?: number }) => (
  <div style={{ position: 'absolute', left: 0, top: 0, right: 0, height: 8, display: 'flex' }}>
    <div style={{ flex: 8, background: modC(mod) }} />
    <div style={{ flex: 2, background: mod === 0 || mod === 9 ? C.slate : C.rasp }} />
  </div>
);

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
        borderRadius: 999,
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
        borderRadius: 999,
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
  padding:10px 16px;border-radius:10px;background:${C.ink};color:#fff;white-space:nowrap;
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
      <span style={{ fontFamily: display, fontWeight: 700, fontSize: 17, letterSpacing: '0.12em', color: C.muted, marginRight: 10 }}>
        {CODE} · JOUR {day}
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
      <CoMark h={22} color={modC(mod)} />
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
  { key: 'provider', node: <img src={logoComundi} alt="Comundi" style={{ height: 56, width: 56, display: 'block', margin: '-6px 0' }} /> },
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
  const day = useDay();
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
        Jour {day} · {pad(current)} / {pad(total)}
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
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: `radial-gradient(ellipse 60% 55% at 10% 6%, rgba(255,255,255,0.95), rgba(255,255,255,0) 70%), radial-gradient(ellipse 46% 46% at 100% 100%, ${mix(modC(mod), 9, 'transparent')}, transparent 70%)`,
        }}
      />
      <BrandStripe mod={mod} />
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
  top = 108,
  size = 54,
  w = 1680,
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
      fontWeight: 800,
      fontSize: size,
      lineHeight: 1.1,
      letterSpacing: '-0.02em',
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
const Hl = ({ children, c = 'rgba(255, 197, 28, 0.55)' }: { children: ReactNode; c?: string }) => (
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
        borderRadius: 999,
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
      borderRadius: 999,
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
          borderRadius: '20px 20px 0 0',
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
      borderRadius: 14,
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
      borderRadius: 14,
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
      borderRadius: 12,
      border: 'none',
      boxShadow: ghost ? `inset 0 0 0 2px ${STRONG[tone]}` : '0 6px 16px -10px rgba(60,20,50,.6)',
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
          boxShadow: '0 2px 6px rgba(0,0,0,.25)',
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
  <div data-osd-interactive style={{ display: 'inline-flex', gap: 4, padding: 5, borderRadius: 14, background: C.panel, boxShadow: `inset 0 0 0 1.5px ${C.rule}`, ...style }}>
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
            borderRadius: 10,
            background: on ? STRONG[tone] : 'transparent',
            color: on ? (tone === 'yellow' ? C.ink : '#fff') : C.soft,
            boxShadow: on ? '0 4px 12px -6px rgba(60,20,50,.55)' : 'none',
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
.${P}-range{-webkit-appearance:none;appearance:none;height:14px;border-radius:7px;outline:none;cursor:pointer;margin:0;
  background:linear-gradient(90deg,var(--rc) var(--pct),#DCE3E8 var(--pct))}
.${P}-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:42px;height:42px;border-radius:10px;background:#fff;
  border:6px solid var(--rc);box-shadow:0 4px 14px rgba(0,0,0,.2);cursor:grab}
.${P}-range::-moz-range-thumb{width:32px;height:32px;border-radius:10px;background:#fff;border:6px solid var(--rc);cursor:grab}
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
  border:none;border-radius:16px;background:#fff;box-shadow:inset 0 0 0 2px ${C.rule},0 8px 20px -16px rgba(60,20,50,.5);
  font-family:${body};font-size:28px;line-height:1.3;color:${C.ink};text-align:left;cursor:pointer;
  transition:box-shadow 300ms ${EASE},background-color 300ms ${EASE},transform 200ms ${EASE}}
.${P}-q-opt:hover{box-shadow:inset 0 0 0 3px ${T.rasp.bd},0 12px 24px -16px rgba(60,20,50,.55);transform:translateX(4px)}
.${P}-q-letter{flex:none;width:58px;height:58px;display:flex;align-items:center;justify-content:center;border-radius:12px;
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
          <div className={k('q-explain')} style={{ marginTop: 'auto', background: T.violet.bg, borderRadius: 14, padding: '18px 22px' }}>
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
  border-radius:18px;display:flex;flex-direction:column}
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
        borderRadius: 12,
        boxShadow: drag ? `0 0 0 3px ${STRONG[tone]}, 0 24px 40px -18px rgba(60,20,50,.6)` : `inset 5px 0 0 ${STRONG[tone]}, ${SHADOW_SM}`,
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
          borderRadius: 12,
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
          borderRadius: 12,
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
        borderRadius: 12,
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
          borderRadius: 8,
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
      <div style={{ marginTop: 14, height: 14, borderRadius: 7, background: C.panel, overflow: 'hidden' }}>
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
          <span style={{ padding: '3px 14px', borderRadius: 99, background: all ? T.green.bg : T.coral.bg, color: all ? T.green.fg : T.coral.fg, fontFamily: display, fontWeight: 800, fontSize: 19 }}>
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
                borderRadius: 14,
                boxShadow: active ? `inset 5px 0 0 ${C.coral}, 0 0 0 3px ${C.coral}, ${SHADOW_SM}` : `inset 5px 0 0 ${C.coral}, ${SHADOW_SM}`,
                padding: '9px 16px 9px 18px',
              }}
            >
              <span style={{ width: 36, height: 36, borderRadius: 99, background: C.coral, color: '#fff', fontFamily: display, fontWeight: 700, fontSize: 21, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{n}</span>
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

// ─── Formateur portrait (round photo in a raspberry ring + dot) ─────────────
const Portrait = ({ w = 260, x, y, cls }: { w?: number; x: number; y: number; cls?: string }) => (
  <div className={cls} style={{ position: 'absolute', left: x, top: y, width: w, height: w }}>
    <CoRing x={w / 2} y={w / 2} r={w / 2 + 22} sw={16} color={C.rasp} delay={200} />
    <img
      src={formateur}
      alt={AUTHOR}
      style={{
        position: 'relative',
        display: 'block',
        width: w,
        height: w,
        borderRadius: 999,
        objectFit: 'cover',
        objectPosition: '50% 20%',
        boxShadow: '0 24px 50px -24px rgba(0,0,0,.55)',
      }}
    />
  </div>
);

// ─── Section divider page: a full-height « univers » panel in the module colour ─
const SecItem = ({ n, children, mod = 0 }: { n: number; children: ReactNode; mod?: number }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'center', gap: 20, ...dl(700 + n * 140) }}>
    <RingDot size={24} color={modC(mod)} />
    <span style={{ fontSize: 30, lineHeight: 1.3, color: C.ink }}>{children}</span>
  </div>
);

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
  return (
    <Frame mod={n} chrome={false}>
      <div
        className={A.fade}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 720,
          height: 1080,
          overflow: 'hidden',
          background: `linear-gradient(160deg, ${mix(c, 88, 'white')} 0%, ${c} 45%, ${mix(c, 78, 'black')} 100%)`,
        }}
      >
        <CoRing x={360} y={560} r={250} sw={64} color="rgba(255,255,255,0.22)" delay={250} />
        <div
          className={A.pop}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 400,
            textAlign: 'center',
            fontFamily: display,
            fontWeight: 800,
            fontSize: 300,
            lineHeight: 1,
            letterSpacing: '-0.04em',
            color: '#fff',
            ...dl(450),
          }}
        >
          {n}
        </div>
        <div style={{ position: 'absolute', left: 60, top: 70, display: 'flex', alignItems: 'center', gap: 14 }}>
          <CoMark h={30} color="#fff" />
          <span style={{ fontFamily: display, fontWeight: 700, fontSize: 20, letterSpacing: '0.14em', color: 'rgba(255,255,255,.9)' }}>
            JOUR {DAY_MODS[2].includes(n) ? 2 : 1}
          </span>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 820, top: 220, width: 980 }}>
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
          style={{
            margin: '24px 0 0',
            fontFamily: display,
            fontWeight: 800,
            fontSize: 84,
            lineHeight: 1.04,
            letterSpacing: '-0.02em',
            color: C.ink,
            ...dl(120),
          }}
        >
          {title}
        </h1>
        <div className={A.grow} style={{ marginTop: 28, width: 120, height: 8, borderRadius: 4, background: c, ...dl(220) }} />
        <p className={A.in} style={{ margin: '26px 0 0', fontSize: 30, lineHeight: 1.42, color: C.soft, ...dl(260) }}>
          {sub}
        </p>
        <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {Children.map(children, (ch) => (isValidElement(ch) ? cloneElement(ch as ReactElement<{ mod?: number }>, { mod: n }) : ch))}
        </div>
      </div>
      <img src={logoComundi} alt="Comundi" style={{ position: 'absolute', left: 806, bottom: 34, height: 92, width: 92, display: 'block' }} />
      <Footer2 />
    </Frame>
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
  figma: { name: 'Figma', short: 'Figma', mono: 'F', bg: 'linear-gradient(135deg, #F24E1E 0%, #A259FF 100%)' },
  sketch: { name: 'Sketch', short: 'Sketch', mono: 'Sk', bg: 'linear-gradient(135deg, #FDB300 0%, #EA6C00 100%)' },
  xd: { name: 'Adobe XD', short: 'XD', mono: 'Xd', bg: 'linear-gradient(135deg, #470137 0%, #2E001F 100%)' },
  penpot: { name: 'Penpot', short: 'Penpot', mono: 'Pp', bg: 'linear-gradient(135deg, #31EFB8 0%, #000000 100%)' },
  framer: { name: 'Framer', short: 'Framer', mono: 'Fr', bg: 'linear-gradient(135deg, #0055FF 0%, #00AAFF 100%)' },
  protopie: { name: 'ProtoPie', short: 'ProtoPie', mono: 'Pi', bg: 'linear-gradient(135deg, #FF5E5E 0%, #C7366A 100%)' },
  storybook: { name: 'Storybook', short: 'Storybook', mono: 'Sb', bg: 'linear-gradient(135deg, #FF4785 0%, #C21F5B 100%)' },
  miro: { name: 'Miro', short: 'Miro', mono: 'Mi', bg: 'linear-gradient(135deg, #FFD02F 0%, #F2B800 100%)' },
  teams: { name: 'Teams', short: 'Teams', mono: 'T', bg: 'linear-gradient(135deg, #6264D9 0%, #464EB8 100%)' },
  zoom: { name: 'Zoom', short: 'Zoom', mono: 'Zm', bg: 'linear-gradient(135deg, #2D8CFF 0%, #0B5CD5 100%)' },
  maze: { name: 'Maze', short: 'Maze', mono: 'Mz', bg: 'linear-gradient(135deg, #3B3B3B 0%, #111315 100%)' },
  lyssna: { name: 'Lyssna', short: 'Lyssna', mono: 'Ly', bg: 'linear-gradient(135deg, #5B4BDB 0%, #3A2EA6 100%)' },
  code: { name: 'Votre code', short: 'Code', mono: '</>', bg: 'linear-gradient(135deg, #3A3F4A 0%, #1E2228 100%)' },
  chrome: { name: 'Navigateur', short: 'Navigateur', mono: 'www', bg: 'linear-gradient(135deg, #4F6E8A 0%, #2F4558 100%)' },
  ai: { name: 'Assistant IA', short: 'IA', mono: 'IA', bg: 'linear-gradient(135deg, #563B97 0%, #E50045 100%)' },
};
type AppId = keyof typeof APPS;

// Real vendor logos (slides/<id>/assets/logos). `crop` = the mark's box inside a wider lockup image,
// as fractions of the image (x, y, w, h) + its aspect ratio (height / width).
// Apps without a logo file keep their monogram tile.
const APP_LOGOS: Partial<Record<AppId, { src: string; crop?: { x: number; y: number; w: number; ar: number } }>> = {
  figma: { src: lgFigma },
  sketch: { src: lgSketch },
  penpot: { src: lgPenpot },
  framer: { src: lgFramer },
  storybook: { src: lgStorybook },
  miro: { src: lgMiro },
  teams: { src: lgTeams },
};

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
          boxShadow: `inset 0 0 0 ${size >= 60 ? 1.5 : 1}px ${C.rule}, 0 6px 14px -8px rgba(60,20,50,.45)`,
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
      boxShadow: '0 6px 14px -8px rgba(60,20,50,.55)',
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
  <div className={cls} style={{ boxSizing: 'border-box', background: C.card, borderRadius: 18, boxShadow: SHADOW, overflow: 'hidden', ...style }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 18px', background: C.panel, borderBottom: `1.5px solid ${C.rule}` }}>
      <AppTile id={id} size={30} />
      <span style={{ fontWeight: 700, fontSize: 20, color: C.ink, whiteSpace: 'nowrap' }}>{APPS[id].name}</span>
      {title ? <span style={{ fontSize: 19, color: C.muted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>· {title}</span> : null}
      <span style={{ marginLeft: 'auto', display: 'flex', gap: 7 }}>
        <span style={{ width: 11, height: 11, borderRadius: 99, background: C.faint }} />
        <span style={{ width: 11, height: 11, borderRadius: 99, background: C.faint }} />
        <span style={{ width: 11, height: 11, borderRadius: 99, background: C.faint }} />
      </span>
    </div>
    <div style={{ padding: p }}>{children}</div>
  </div>
);


// What you type.
const PromptBox = ({ children, label = 'Votre demande (prompt)', size = 24, cls, style }: { children: ReactNode; label?: string; size?: number; cls?: string; style?: CSSProperties }) => (
  <div className={cls} style={{ boxSizing: 'border-box', background: C.card, borderRadius: 16, boxShadow: `${SHADOW_SM}, inset 6px 0 0 ${C.rasp}`, padding: '16px 22px 18px 28px', ...style }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
      <Icon name="user" size={22} color={C.rasp} />
      <span style={{ fontFamily: display, fontWeight: 700, fontSize: 19, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.rasp }}>{label}</span>
    </div>
    <div style={{ fontSize: size, lineHeight: 1.45, color: C.ink }}>{children}</div>
  </div>
);

// What the assistant answers.
const AnswerBox = ({ id = 'ai', children, label, size = 23, cls, style }: { id?: AppId; children: ReactNode; label?: string; size?: number; cls?: string; style?: CSSProperties }) => (
  <div className={cls} style={{ boxSizing: 'border-box', background: T.violet.bg, borderRadius: 16, boxShadow: `inset 0 0 0 1.5px ${T.violet.bd}`, padding: '16px 22px 18px', ...style }}>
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
        borderRadius: 16,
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
        boxShadow: `0 0 0 6px ${icon ? T[tone].bg : C.panel}, 0 14px 28px -16px rgba(60,20,50,.6)`,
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
        borderRadius: 12,
        fontFamily: body,
        fontWeight: 600,
        fontSize: 22,
        whiteSpace: 'nowrap',
        background: on ? STRONG[tone] : C.card,
        color: on ? (tone === 'yellow' ? C.ink : '#fff') : C.soft,
        boxShadow: on ? '0 6px 16px -10px rgba(60,20,50,.6)' : `inset 0 0 0 1.5px ${C.rule}`,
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
      borderRadius: 7,
      background: '#fff',
      color: C.ink,
      boxShadow: `inset 0 -3px 0 ${C.rule}, inset 0 0 0 1.5px ${C.faint}`,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </kbd>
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
  tools = 'Figma (offre gratuite Starter) dans le navigateur · un document personnel pour vos notes',
  kind = 'atelier',
  children,
}: {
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
      <div className={A.in} style={{ background: C.card, borderRadius: 18, boxShadow: SHADOW, padding: '20px 28px', borderLeft: `8px solid ${C.yellow}` }}>
        <PanelTitle icon="target" c={T.yellow.fg}>
          Objectif
        </PanelTitle>
        <div style={{ fontSize: 26, lineHeight: 1.42, color: C.ink }}>{objective}</div>
      </div>
      <div className={A.in} style={{ background: C.card, borderRadius: 18, boxShadow: SHADOW, padding: '20px 28px', ...dl(140) }}>
        <PanelTitle icon="list">Pas à pas · chacun sur son poste</PanelTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>{children}</div>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 1200, top: 196, width: 600, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className={A.right} style={{ background: C.card, borderRadius: 18, boxShadow: SHADOW, padding: '18px 24px', ...dl(100) }}>
        <PanelTitle icon="doc">Livrable</PanelTitle>
        <div style={{ fontSize: 23, lineHeight: 1.45, color: C.soft }}>{deliver}</div>
      </div>
      <Timer id={timerId} minutes={minutes} label={n} compact cls={A.right} style={dl(200)} />
      <div className={A.right} style={{ background: C.card, borderRadius: 18, boxShadow: SHADOW, padding: '18px 24px', ...dl(300) }}>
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
  <div className={cls} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', background: T.violet.bg, borderRadius: 12, padding: '12px 16px', fontSize: 22, lineHeight: 1.42, color: C.ink, ...style }}>
    <Icon name="sparkles" size={24} color={T.violet.fg} style={{ marginTop: 3 }} />
    <span>
      <strong style={{ color: T.violet.fg }}>Bonus · </strong>
      {children}
    </span>
  </div>
);

// Small grey « vérifié le … » stamp for perishable facts (offers, limits).
const Verified = ({ children = 'Offres vérifiées en novembre 2026 : revérifiez avant chaque session.', cls, style }: { children?: ReactNode; cls?: string; style?: CSSProperties }) => (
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
  <div className={cls} style={{ background: C.card, borderRadius: 18, boxShadow: SHADOW, overflow: 'hidden', ...style }}>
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
  <div className={A.left} style={{ display: 'flex', alignItems: 'center', gap: 22, background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '18px 26px', ...dl(d) }}>
    <Num n={n} tone={tone} size={50} />
    <div style={{ fontSize: 27, lineHeight: 1.35, color: C.ink }}>{children}</div>
  </div>
);

// Blue card on synthesis pages: what to do back at your desk.
const PosteCard = ({ title = 'Dès lundi, à votre poste', top = 270, children }: { title?: string; top?: number; children: ReactNode }) => (
  <div
    className={A.right}
    style={{ position: 'absolute', left: 1250, top, width: 550, boxSizing: 'border-box', background: G.rasp, borderRadius: 20, boxShadow: SHADOW, padding: '28px 32px', color: '#fff', ...dl(500) }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <Icon name="rocket" size={34} color={C.yellow} />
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

// ═══ Fil rouge « Bouquin » — shared mock-ups (used by every module) ═══════════
// Bouquin = the (fictional) app of the Val-d'Orme public library: search a book,
// reserve it, pick it up at the central library or the Jaurès branch.
// Each screen exists in two fidelities: `wf` (grey wireframe) and UI (hi-fi).
// `nav` makes elements clickable (prototype demo); `hot` shows Figma-like hotspots.
const TL = { green: '#1F7A5A', greenSoft: '#E4F2EA', sun: '#F2B53A', ink: '#1E2A26', soft: '#5B6B64', line: '#E3E8E5', bg: '#F7F6F1' };
type Fid = 'wf' | 'ui';
type NavFn = (to: string) => void;
const WF = { ink: '#9AA1AA', fill: '#E6E8EC', soft: '#C9CED6', bg: '#FFFFFF' };

// Device frame. The screen is designed at 360 × 760 and scaled by `s`.
const Phone = ({ s = 1, children, cls, style }: { s?: number; children: ReactNode; cls?: string; style?: CSSProperties }) => (
  <div className={cls} style={{ width: 384 * s, height: 784 * s, flex: 'none', ...style }}>
    <div
      style={{
        width: 384,
        height: 784,
        transform: `scale(${s})`,
        transformOrigin: 'top left',
        boxSizing: 'border-box',
        borderRadius: 52,
        background: '#1E2228',
        padding: 12,
        boxShadow: '0 40px 80px -40px rgba(30,20,40,.65), inset 0 0 0 2px #3A3F48',
      }}
    >
      <div style={{ position: 'relative', width: 360, height: 760, borderRadius: 42, overflow: 'hidden', background: '#fff' }}>
        {children}
        <div style={{ position: 'absolute', left: 130, top: 10, width: 100, height: 26, borderRadius: 20, background: '#1E2228', zIndex: 30 }} />
      </div>
    </div>
  </div>
);

// Grey placeholders.
const WfLine = ({ w, h = 12, c = WF.fill, style }: { w: number | string; h?: number; c?: string; style?: CSSProperties }) => (
  <div style={{ width: w, height: h, borderRadius: h / 2, background: c, flex: 'none', ...style }} />
);
const WfImg = ({ w, h, r = 10, style }: { w: number; h: number; r?: number; style?: CSSProperties }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ flex: 'none', display: 'block', ...style }}>
    <rect x={1} y={1} width={w - 2} height={h - 2} rx={r} fill={WF.bg} stroke={WF.soft} strokeWidth={2} />
    <path d={`M${r / 2 + 2} ${r / 2 + 2} L${w - r / 2 - 2} ${h - r / 2 - 2} M${w - r / 2 - 2} ${r / 2 + 2} L${r / 2 + 2} ${h - r / 2 - 2}`} stroke={WF.soft} strokeWidth={2} />
  </svg>
);

// Clickable wrapper for the prototype demo.
const Hot = ({ to, nav, hot, children, style }: { to?: string; nav?: NavFn; hot?: boolean; children: ReactNode; style?: CSSProperties }) =>
  nav && to ? (
    <div
      role="button"
      data-osd-interactive
      onClick={(e) => {
        e.stopPropagation();
        nav(to);
      }}
      style={{ cursor: 'pointer', borderRadius: 12, boxShadow: hot ? '0 0 0 3px rgba(24,160,251,.85), inset 0 0 0 999px rgba(24,160,251,.16)' : 'none', ...style }}
    >
      {children}
    </div>
  ) : (
    <div style={style}>{children}</div>
  );

const TlStatus = ({ fid }: { fid: Fid }) => (
  <div style={{ height: 44, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', fontSize: 14, fontWeight: 600, color: fid === 'wf' ? WF.ink : TL.ink }}>
    <span>9:41</span>
    <span style={{ letterSpacing: 2 }}>●●● ▮</span>
  </div>
);

const TlTabs = ({ fid, cur, nav, hot }: { fid: Fid; cur: string; nav?: NavFn; hot?: boolean }) => {
  const items: [string, IconName, string][] = [
    ['home', 'store', 'Accueil'],
    ['results', 'search', 'Rechercher'],
    ['loans', 'book', 'Mes prêts'],
    ['me', 'user', 'Profil'],
  ];
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 78, borderTop: `1.5px solid ${fid === 'wf' ? WF.fill : TL.line}`, background: '#fff', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', paddingTop: 8 }}>
      {items.map(([id, ic, lb]) => {
        const on = id === cur;
        const col = fid === 'wf' ? (on ? WF.ink : WF.soft) : on ? TL.green : '#8C9993';
        return (
          <Hot key={id} to={id === 'home' || id === 'results' ? id : undefined} nav={nav} hot={hot && (id === 'home' || id === 'results')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
            <Icon name={ic} size={24} color={col} />
            <span style={{ fontSize: 11.5, fontWeight: on ? 700 : 500, color: col }}>{lb}</span>
          </Hot>
        );
      })}
    </div>
  );
};

// Book cover (hi-fi) or crossed box (wireframe).
const Cover = ({ fid, w, h, t, c1, c2 }: { fid: Fid; w: number; h: number; t: string; c1: string; c2: string }) =>
  fid === 'wf' ? (
    <WfImg w={w} h={h} r={6} />
  ) : (
    <div style={{ width: w, height: h, flex: 'none', borderRadius: 6, background: `linear-gradient(160deg, ${c1}, ${c2})`, boxShadow: '0 8px 16px -10px rgba(0,0,0,.6)', display: 'flex', alignItems: 'flex-end', padding: 6, boxSizing: 'border-box' }}>
      <span style={{ fontFamily: '"Georgia", serif', fontSize: Math.max(8, Math.round(w / 7)), lineHeight: 1.05, color: '#fff', fontWeight: 700 }}>{t}</span>
    </div>
  );

const BOOKS = [
  { t: 'L’Étranger', a: 'Albert Camus', y: '1942', ok: true, c1: '#E9A23B', c2: '#B5551E' },
  { t: 'La Peste', a: 'Albert Camus', y: '1947', ok: false, c1: '#4D6B8A', c2: '#22344A' },
  { t: 'Le Premier Homme', a: 'Albert Camus', y: '1994', ok: true, c1: '#7C9A5E', c2: '#3E5A2C' },
  { t: 'Noces', a: 'Albert Camus', y: '1939', ok: true, c1: '#C76B8E', c2: '#7A2E4E' },
];

const Search = ({ fid, q, nav, hot }: { fid: Fid; q?: string; nav?: NavFn; hot?: boolean }) => (
  <Hot to="results" nav={nav} hot={hot} style={{ margin: '0 20px' }}>
    <div style={{ height: 48, borderRadius: 14, display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px', background: fid === 'wf' ? '#fff' : '#fff', boxShadow: `inset 0 0 0 ${fid === 'wf' ? 2 : 1.5}px ${fid === 'wf' ? WF.soft : TL.line}` }}>
      <Icon name="search" size={20} color={fid === 'wf' ? WF.ink : TL.soft} />
      {q ? <span style={{ fontSize: 16, color: fid === 'wf' ? WF.ink : TL.ink }}>{q}</span> : fid === 'wf' ? <WfLine w={170} h={10} /> : <span style={{ fontSize: 15, color: '#8C9993' }}>Titre, auteur, sujet…</span>}
    </div>
  </Hot>
);

const ScreenHome = ({ fid, nav, hot }: { fid: Fid; nav?: NavFn; hot?: boolean }) => (
  <div style={{ position: 'absolute', inset: 0, background: fid === 'wf' ? WF.bg : TL.bg, fontFamily: body }}>
    <TlStatus fid={fid} />
    <div style={{ padding: '14px 20px 12px' }}>
      {fid === 'wf' ? (
        <>
          <WfLine w={120} h={10} />
          <WfLine w={210} h={20} style={{ marginTop: 10 }} c={WF.soft} />
        </>
      ) : (
        <>
          <div style={{ fontSize: 14, color: TL.soft }}>Médiathèque de Val-d’Orme</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: TL.ink, marginTop: 2 }}>Bonjour Claire</div>
        </>
      )}
    </div>
    <Search fid={fid} nav={nav} hot={hot} />
    <div style={{ margin: '18px 20px 0', borderRadius: 16, padding: 16, background: fid === 'wf' ? '#fff' : TL.green, boxShadow: fid === 'wf' ? `inset 0 0 0 2px ${WF.soft}` : 'none', color: '#fff' }}>
      {fid === 'wf' ? (
        <>
          <WfLine w={90} h={10} />
          <WfLine w={220} h={16} style={{ marginTop: 10 }} c={WF.soft} />
          <WfLine w={150} h={10} style={{ marginTop: 10 }} />
        </>
      ) : (
        <>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: 1, opacity: 0.85 }}>MES PRÊTS</div>
          <div style={{ fontSize: 19, fontWeight: 700, marginTop: 4 }}>2 livres en cours</div>
          <div style={{ fontSize: 14, marginTop: 4, opacity: 0.9 }}>Prochain retour : jeudi 12 décembre</div>
        </>
      )}
    </div>
    <div style={{ margin: '22px 20px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      {fid === 'wf' ? <WfLine w={110} h={14} c={WF.soft} /> : <span style={{ fontSize: 18, fontWeight: 700, color: TL.ink }}>Nouveautés</span>}
      {fid === 'wf' ? <WfLine w={60} h={10} /> : <span style={{ fontSize: 14, fontWeight: 600, color: TL.green }}>Tout voir</span>}
    </div>
    <div style={{ display: 'flex', gap: 12, paddingLeft: 20 }}>
      {BOOKS.map((bk) => (
        <div key={bk.t} style={{ width: 96, flex: 'none' }}>
          <Cover fid={fid} w={96} h={140} t={bk.t} c1={bk.c1} c2={bk.c2} />
          {fid === 'wf' ? <WfLine w={80} h={9} style={{ marginTop: 8 }} /> : <div style={{ fontSize: 13, fontWeight: 600, color: TL.ink, marginTop: 6 }}>{bk.t}</div>}
        </div>
      ))}
    </div>
    <TlTabs fid={fid} cur="home" nav={nav} hot={hot} />
  </div>
);

const ResultRow = ({ fid, bk, nav, hot, to }: { fid: Fid; bk: (typeof BOOKS)[number]; nav?: NavFn; hot?: boolean; to?: string }) => (
  <Hot to={to} nav={nav} hot={hot && !!to} style={{ display: 'flex', gap: 14, alignItems: 'center', padding: '10px 20px' }}>
    <Cover fid={fid} w={58} h={84} t={bk.t} c1={bk.c1} c2={bk.c2} />
    <div style={{ flex: 1 }}>
      {fid === 'wf' ? (
        <>
          <WfLine w={150} h={14} c={WF.soft} />
          <WfLine w={100} h={10} style={{ marginTop: 8 }} />
          <WfLine w={80} h={18} style={{ marginTop: 8 }} />
        </>
      ) : (
        <>
          <div style={{ fontSize: 17, fontWeight: 700, color: TL.ink }}>{bk.t}</div>
          <div style={{ fontSize: 14, color: TL.soft }}>
            {bk.a} · {bk.y}
          </div>
          <span style={{ display: 'inline-block', marginTop: 6, padding: '2px 10px', borderRadius: 99, fontSize: 12.5, fontWeight: 700, background: bk.ok ? TL.greenSoft : '#FBEFD9', color: bk.ok ? TL.green : '#9A5B00' }}>
            {bk.ok ? '● Disponible' : '◐ Liste d’attente'}
          </span>
        </>
      )}
    </div>
  </Hot>
);

const ScreenResults = ({ fid, nav, hot }: { fid: Fid; nav?: NavFn; hot?: boolean }) => (
  <div style={{ position: 'absolute', inset: 0, background: fid === 'wf' ? WF.bg : '#fff', fontFamily: body }}>
    <TlStatus fid={fid} />
    <div style={{ height: 8 }} />
    <Search fid={fid} q="camus" />
    <div style={{ display: 'flex', gap: 8, padding: '14px 20px 6px' }}>
      {['Disponible', 'Livre', 'Audio'].map((f, i) =>
        fid === 'wf' ? (
          <WfLine key={f} w={78} h={28} c={i === 0 ? WF.soft : WF.fill} />
        ) : (
          <span key={f} style={{ padding: '6px 14px', borderRadius: 99, fontSize: 13.5, fontWeight: 600, background: i === 0 ? TL.green : '#fff', color: i === 0 ? '#fff' : TL.soft, boxShadow: i === 0 ? 'none' : `inset 0 0 0 1.5px ${TL.line}` }}>
            {f}
          </span>
        ),
      )}
    </div>
    <div style={{ padding: '6px 20px 2px', fontSize: 13, color: fid === 'wf' ? WF.ink : TL.soft }}>{fid === 'wf' ? <WfLine w={90} h={9} /> : '4 résultats'}</div>
    {BOOKS.map((bk, i) => (
      <ResultRow key={bk.t} fid={fid} bk={bk} nav={nav} hot={hot} to={i === 0 ? 'book' : undefined} />
    ))}
    <TlTabs fid={fid} cur="results" nav={nav} hot={hot} />
  </div>
);

const ScreenBook = ({ fid, nav, hot, sheet = false }: { fid: Fid; nav?: NavFn; hot?: boolean; sheet?: boolean }) => {
  const bk = BOOKS[0];
  return (
    <div style={{ position: 'absolute', inset: 0, background: fid === 'wf' ? WF.bg : '#fff', fontFamily: body }}>
      <TlStatus fid={fid} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 14px' }}>
        <Hot to="results" nav={nav} hot={hot} style={{ padding: 6 }}>
          <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={fid === 'wf' ? WF.ink : TL.ink} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Hot>
        {fid === 'wf' ? <WfLine w={90} h={12} c={WF.soft} /> : <span style={{ fontSize: 16, fontWeight: 700, color: TL.ink }}>Fiche du livre</span>}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0 14px', background: fid === 'wf' ? 'transparent' : TL.bg }}>
        <Cover fid={fid} w={130} h={190} t={bk.t} c1={bk.c1} c2={bk.c2} />
      </div>
      <div style={{ padding: '6px 22px 0' }}>
        {fid === 'wf' ? (
          <>
            <WfLine w={170} h={22} c={WF.soft} />
            <WfLine w={130} h={12} style={{ marginTop: 10 }} />
            <WfLine w={120} h={24} style={{ marginTop: 12 }} />
            <WfLine w={300} h={10} style={{ marginTop: 16 }} />
            <WfLine w={260} h={10} style={{ marginTop: 8 }} />
          </>
        ) : (
          <>
            <div style={{ fontSize: 26, fontWeight: 700, color: TL.ink, fontFamily: '"Georgia", serif' }}>{bk.t}</div>
            <div style={{ fontSize: 15, color: TL.soft, marginTop: 2 }}>Albert Camus · Roman · 1942</div>
            <span style={{ display: 'inline-block', marginTop: 10, padding: '4px 12px', borderRadius: 99, fontSize: 13.5, fontWeight: 700, background: TL.greenSoft, color: TL.green }}>● Disponible · 2 exemplaires</span>
            <div style={{ fontSize: 14, lineHeight: 1.5, color: TL.soft, marginTop: 12 }}>Meursault apprend la mort de sa mère. Un roman bref et brûlant sur l’absurde.</div>
          </>
        )}
      </div>
      <div style={{ position: 'absolute', left: 20, right: 20, bottom: 98, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Hot to="pickup" nav={nav} hot={hot}>
          <div style={{ height: 52, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', background: fid === 'wf' ? WF.soft : TL.green, color: '#fff', fontSize: 17, fontWeight: 700 }}>
            {fid === 'wf' ? 'Réserver' : 'Réserver ce livre'}
          </div>
        </Hot>
        <div style={{ height: 46, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `inset 0 0 0 2px ${fid === 'wf' ? WF.soft : TL.line}`, color: fid === 'wf' ? WF.ink : TL.green, fontSize: 15, fontWeight: 600 }}>
          {fid === 'wf' ? 'Ajouter à mes envies' : '♡ Ajouter à mes envies'}
        </div>
      </div>
      <TlTabs fid={fid} cur="results" nav={nav} hot={hot} />
      {sheet ? (
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(20,30,25,.45)', zIndex: 20 }}>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, borderRadius: '24px 24px 0 0', background: '#fff', padding: '14px 20px 26px' }}>
            <div style={{ width: 44, height: 5, borderRadius: 3, background: '#D5DBD8', margin: '0 auto 14px' }} />
            <div style={{ fontSize: 19, fontWeight: 700, color: fid === 'wf' ? WF.ink : TL.ink }}>Où voulez-vous le récupérer ?</div>
            {[
              ['Médiathèque centrale', '12 place du Marché · ouverte jusqu’à 19 h'],
              ['Annexe Jaurès', '3 avenue Jaurès · la plus proche de chez vous'],
            ].map(([n, s], i) => (
              <Hot key={n} to={i === 1 ? 'done' : undefined} nav={nav} hot={hot && i === 1} style={{ marginTop: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 14, boxShadow: `inset 0 0 0 ${i === 1 ? 2.5 : 1.5}px ${i === 1 ? (fid === 'wf' ? WF.ink : TL.green) : TL.line}` }}>
                  <span style={{ width: 20, height: 20, borderRadius: 99, boxSizing: 'border-box', border: `${i === 1 ? 6 : 2}px solid ${i === 1 ? (fid === 'wf' ? WF.ink : TL.green) : '#B7C0BC'}` }} />
                  <div>
                    <div style={{ fontSize: 15.5, fontWeight: 700, color: TL.ink }}>{n}</div>
                    <div style={{ fontSize: 13, color: TL.soft }}>{s}</div>
                  </div>
                </div>
              </Hot>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
};

const ScreenDone = ({ fid, nav, hot }: { fid: Fid; nav?: NavFn; hot?: boolean }) => (
  <div style={{ position: 'absolute', inset: 0, background: fid === 'wf' ? WF.bg : TL.bg, fontFamily: body }}>
    <TlStatus fid={fid} />
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '50px 26px 0', textAlign: 'center' }}>
      <div style={{ width: 96, height: 96, borderRadius: 99, background: fid === 'wf' ? WF.fill : TL.green, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="check" size={52} color={fid === 'wf' ? WF.ink : '#fff'} sw={3} />
      </div>
      {fid === 'wf' ? (
        <>
          <WfLine w={220} h={22} c={WF.soft} style={{ marginTop: 26 }} />
          <WfLine w={260} h={10} style={{ marginTop: 14 }} />
          <WfLine w={200} h={10} style={{ marginTop: 8 }} />
        </>
      ) : (
        <>
          <div style={{ marginTop: 22, fontSize: 25, fontWeight: 700, color: TL.ink }}>Réservation confirmée</div>
          <div style={{ marginTop: 8, fontSize: 15, lineHeight: 1.5, color: TL.soft }}>Nous vous prévenons par SMS dès que le livre vous attend.</div>
        </>
      )}
    </div>
    <div style={{ margin: '26px 22px 0', borderRadius: 16, background: '#fff', boxShadow: `inset 0 0 0 ${fid === 'wf' ? 2 : 1.5}px ${fid === 'wf' ? WF.soft : TL.line}`, padding: 16, display: 'flex', gap: 14 }}>
      <Cover fid={fid} w={56} h={80} t="L’Étranger" c1="#E9A23B" c2="#B5551E" />
      <div style={{ fontSize: 14, lineHeight: 1.55, color: TL.soft }}>
        {fid === 'wf' ? (
          <>
            <WfLine w={140} h={12} c={WF.soft} />
            <WfLine w={170} h={9} style={{ marginTop: 10 }} />
            <WfLine w={120} h={9} style={{ marginTop: 8 }} />
          </>
        ) : (
          <>
            <div style={{ fontSize: 16, fontWeight: 700, color: TL.ink }}>L’Étranger</div>
            <div>Retrait : Annexe Jaurès</div>
            <div>À partir du mardi 10 décembre</div>
          </>
        )}
      </div>
    </div>
    <div style={{ position: 'absolute', left: 22, right: 22, bottom: 98 }}>
      <Hot to="home" nav={nav} hot={hot}>
        <div style={{ height: 52, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', background: fid === 'wf' ? WF.soft : TL.green, color: '#fff', fontSize: 17, fontWeight: 700 }}>Retour à l’accueil</div>
      </Hot>
    </div>
    <TlTabs fid={fid} cur="loans" nav={nav} hot={hot} />
  </div>
);

// ─── Cover ──────────────────────────────────────────────────────────────────
// A wireframe turns into the finished interface, again and again (scan line).
CSS.push(`
@keyframes ${P}-sweep{0%,8%{clip-path:inset(0 100% 0 0)}46%,58%{clip-path:inset(0 0 0 0)}96%,100%{clip-path:inset(0 100% 0 0)}}
@keyframes ${P}-scan{0%,8%{left:0}46%,58%{left:100%}96%,100%{left:0}}
.${P}-live .${P}-sweep{animation:${P}-sweep 7s ${EASE} 1.2s infinite both}
.${P}-live .${P}-scan{animation:${P}-scan 7s ${EASE} 1.2s infinite both}
.${P}-sweep{clip-path:inset(0 0 0 0)}
`);

const OP_Cover: Page = () => (
  <Frame mod={0} chrome={false}>
    <CoRing x={1500} y={560} r={330} sw={70} color={mix(C.rasp, 14)} delay={100} />
    <img src={logoComundi} alt="Comundi" className={A.fade} style={{ position: 'absolute', left: 104, top: 64, height: 150, width: 150, display: 'block' }} />
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1100 }}>
      <Eyebrow cls={A.in} size={22}>
        Formation · 2 jours · 14 heures · à distance
      </Eyebrow>
      <h1 className={A.in} style={{ margin: '20px 0 0', fontFamily: display, fontWeight: 800, fontSize: 84, lineHeight: 1.04, letterSpacing: '-0.03em', color: C.ink, ...dl(120) }}>
        UI et UX design
        <br />
        <span style={{ color: C.rasp }}>pour les développeurs</span>
      </h1>
      <p className={A.in} style={{ margin: '28px 0 0', fontSize: 31, lineHeight: 1.38, color: C.soft, maxWidth: 900, ...dl(240) }}>
        Des principes du design aux prototypes testés : concevoir des interfaces utiles, utilisables et agréables
      </p>
      {isLightExport() ? (
        <Tag cls={A.in} tone="yellow" size={22} style={{ marginTop: 26, ...dl(360) }}>
          <Icon name="book" size={22} /> Version light · à parcourir avant la formation
        </Tag>
      ) : null}
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 842, display: 'flex', alignItems: 'center', gap: 22, ...dl(520) }}>
      <img src={formateur} alt={AUTHOR} style={{ width: 96, height: 96, borderRadius: 999, objectFit: 'cover', objectPosition: '50% 20%', display: 'block', boxShadow: `0 0 0 4px #fff, 0 0 0 8px ${C.rasp}` }} />
      <div>
        <div style={{ fontSize: 29, fontWeight: 600, color: C.ink }}>{AUTHOR}</div>
        <div style={{ fontSize: 23, color: C.muted }}>Formateur · Comundi</div>
      </div>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 1308, top: 150, ...dl(300) }}>
      <Phone s={1}>
        <ScreenBook fid="wf" />
        <div className={k('sweep')} style={{ position: 'absolute', inset: 0 }}>
          <ScreenBook fid="ui" />
        </div>
        <div className={k('scan')} style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: 4, marginLeft: -2, background: C.rasp, boxShadow: `0 0 18px 4px ${mix(C.rasp, 50, 'transparent')}`, zIndex: 25 }} />
      </Phone>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 1308, top: 88, width: 384, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, ...dl(1100) }}>
      <Tag tone="grey" size={20}>
        <Icon name="layout" size={20} /> Wireframe
      </Tag>
      <Icon name="arrow" size={26} color={C.faint} />
      <Tag tone="rasp" size={20}>
        <Icon name="sparkles" size={20} /> Interface
      </Tag>
    </div>
  </Frame>
);

// ─── Trainer ────────────────────────────────────────────────────────────────
const TrainerStat = ({ to, prefix, suffix, label, tone, d }: { to: number; prefix?: string; suffix?: string; label: ReactNode; tone: Tone; d: number }) => (
  <div className={A.pop} style={{ boxSizing: 'border-box', height: 158, padding: '20px 20px', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 6px 0 ${STRONG[tone]}`, ...dl(d) }}>
    <div style={{ fontFamily: display, fontWeight: 800, fontSize: 46, lineHeight: 1.05, color: T[tone].fg, whiteSpace: 'nowrap' }}>
      <CountUp to={to} prefix={prefix} suffix={suffix} delay={d} />
    </div>
    <div style={{ marginTop: 8, fontSize: 20, lineHeight: 1.3, color: C.soft }}>{label}</div>
  </div>
);

const TrainerRole = ({ icon, tone, d, children }: { icon: IconName; tone: Tone; d: number; children: ReactNode }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'center', gap: 18, ...dl(d) }}>
    <IconTile name={icon} tone={tone} size={56} />
    <span style={{ fontSize: 24, lineHeight: 1.3, color: C.ink }}>{children}</span>
  </div>
);

const OP_Trainer: Page = () => (
  <Frame mod={0}>
    <Portrait x={200} y={290} w={300} />
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 690, width: 600, display: 'flex', flexDirection: 'column', gap: 14, ...dl(900) }}>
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
    <div style={{ position: 'absolute', left: 720, top: 150, width: 1080 }}>
      <Eyebrow cls={A.in}>Votre formateur</Eyebrow>
      <div className={A.in} style={{ marginTop: 10, fontFamily: display, fontWeight: 800, fontSize: 68, lineHeight: 1.05, letterSpacing: '-0.02em', color: C.ink, ...dl(100) }}>
        {AUTHOR}
      </div>
      <div className={A.in} style={{ marginTop: 10, fontSize: 30, fontWeight: 600, color: C.rasp, ...dl(200) }}>
        Expert IA et ingénierie logicielle · formateur professionnel
      </div>
      <div className={A.grow} style={{ marginTop: 26, height: 3, width: 1080, background: C.rule, ...dl(300) }} />
      <div style={{ marginTop: 26, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
        <TrainerStat to={18} suffix=" ans" label="d’expérience en développement" tone="blue" d={400} />
        <TrainerStat to={8} suffix=" ans" label="de formation professionnelle" tone="teal" d={500} />
        <TrainerStat to={250} suffix="+" label="formations assurées" tone="violet" d={600} />
        <TrainerStat to={60} suffix="+" label="entreprises" tone="rasp" d={700} />
        <TrainerStat to={3000} prefix="≈ " label="participants" tone="yellow" d={800} />
      </div>
      <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '0.95fr 1.15fr', gap: '18px 20px' }}>
        <TrainerRole icon="org" tone="rasp" d={900}>
          CEO de National Quantum (IT et IA)
        </TrainerRole>
        <TrainerRole icon="brain" tone="violet" d={980}>
          Ingénieur IT et doctorant en IA
        </TrainerRole>
        <TrainerRole icon="book" tone="blue" d={1060}>
          Chercheur et enseignant universitaire
        </TrainerRole>
        <TrainerRole icon="route" tone="teal" d={1140}>
          Consultant en transformation numérique
        </TrainerRole>
      </div>
      <div className={A.in} style={{ marginTop: 28, boxSizing: 'border-box', width: 1080, padding: '14px 24px 16px', background: '#fff', borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, ...dl(1300) }}>
        <Eyebrow c={C.muted} size={16}>
          Quelques clients et partenaires
        </Eyebrow>
        <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: '4px 18px' }}>
          {CLIENT_LOGOS.map(([n, src]) => (
            <div key={n} style={{ height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src={src} alt={n} style={{ maxWidth: '100%', maxHeight: 30, objectFit: 'contain', display: 'block' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  </Frame>
);

// ─── Round table ────────────────────────────────────────────────────────────
const AskCard = ({ n, title, sub, d }: { n: number; title: ReactNode; sub: ReactNode; d: number }) => (
  <div className={A.left} style={{ boxSizing: 'border-box', height: 132, display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, ...dl(d) }}>
    <Num n={n} size={60} />
    <div>
      <div style={{ fontSize: 30, fontWeight: 600, lineHeight: 1.25, color: C.ink }}>{title}</div>
      <div style={{ marginTop: 4, fontSize: 23, lineHeight: 1.35, color: C.muted }}>{sub}</div>
    </div>
  </div>
);

const OP_Tour: Page = () => (
  <Frame mod={0} label="Ouverture · Faisons connaissance">
    <Title>Tour de table</Title>
    <Lede>Quarante secondes par personne, micro ouvert. Puis un sondage éclair.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 800, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <AskCard n={1} title="Qui êtes-vous ?" sub="Prénom, poste, technologies du quotidien" d={100} />
      <AskCard n={2} title="Une interface qui vous énerve" sub="Une appli ou un site : qu’est-ce qui coince ?" d={220} />
    </div>
    <Timer id="op-tour" minutes={8} label="Tour de table" compact cls={A.in} style={{ position: 'absolute', left: 120, top: 600, ...dl(460) }} />
    <div style={{ position: 'absolute', left: 990, top: 290, width: 810 }}>
      <Eyebrow cls={A.in} c={C.violet} style={dl(200)}>
        Sondage éclair · votre point de départ
      </Eyebrow>
      <Hint cls={A.in} style={{ marginTop: 8, ...dl(260) }}>
        Répondez par le numéro de la ligne
      </Hint>
      <Poll cls={A.in} style={{ marginTop: 22, ...dl(360) }}>
        <PollRow id="none" icon="eye" tone="grey" label="1 · Je n’ai jamais ouvert un outil de design" />
        <PollRow id="integ" icon="code" tone="blue" label="2 · J’intègre des maquettes qu’on me fournit" />
        <PollRow id="figma" icon="pen" tone="teal" label="3 · J’ai déjà fait quelques écrans dans Figma" />
        <PollRow id="self" icon="layout" tone="violet" label="4 · Je conçois mes interfaces moi-même" />
        <PollRow id="test" icon="users" tone="green" label="5 · J’ai déjà observé un test utilisateur" />
      </Poll>
    </div>
  </Frame>
);

// ─── Objectives: three steps ────────────────────────────────────────────────
const ObjStep = ({ i, h, tone, verb, when, children }: { i: number; h: number; tone: Tone; verb: string; when: string; children: ReactNode }) => (
  <div style={{ position: 'absolute', left: 120 + (i - 1) * 566, top: 960 - h, width: 536, height: h }}>
    <div className={A.growY} style={{ position: 'absolute', inset: 0, borderRadius: 20, background: C.card, boxShadow: `${SHADOW}, inset 0 8px 0 ${STRONG[tone]}`, ...dl(i * 120) }} />
    <div className={A.in} style={{ position: 'relative', padding: '36px 34px 0', ...dl(420 + i * 160) }}>
      <Num n={i} tone={tone} size={56} />
      <div style={{ marginTop: 20, fontFamily: display, fontWeight: 800, fontSize: 38, lineHeight: 1.05, letterSpacing: '-0.01em', color: C.ink }}>{verb}</div>
      <div style={{ marginTop: 12, fontSize: 25, lineHeight: 1.42, color: C.soft }}>{children}</div>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 34, bottom: 28, ...dl(600 + i * 160) }}>
      <Tag tone={tone} size={20}>
        {when}
      </Tag>
    </div>
  </div>
);

const OP_Objectives: Page = () => (
  <Frame mod={0}>
    <Title>Ce que vous saurez faire dans deux jours</Title>
    <Lede>Les trois objectifs de la formation, du principe à la pratique.</Lede>
    <ObjStep i={1} h={480} tone="blue" verb="COMPRENDRE" when="Jour 1 · modules 1 et 2">
      Les principes essentiels du design UI et UX pour concevoir des interfaces fonctionnelles et attractives
    </ObjStep>
    <ObjStep i={2} h={560} tone="teal" verb="CONCEVOIR" when="Jour 1 et 2 · modules 3, 4 et 5">
      Utiliser les outils de design, créer des wireframes et des prototypes adaptés aux besoins des utilisateurs
    </ObjStep>
    <ObjStep i={3} h={640} tone="rasp" verb="AMÉLIORER" when="Jour 2 · modules 6, 7 et 8">
      Intégrer les bonnes pratiques UX dans le développement : tester, analyser les retours, itérer
    </ObjStep>
  </Frame>
);

// ─── Programme (two days, eight modules) ────────────────────────────────────
const ProgRow = ({ t, n, icon, d, children }: { t: string; n?: number; icon?: IconName; d: number; children: ReactNode }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'center', gap: 20, height: 52, ...dl(d) }}>
    <span style={{ width: 80, fontFamily: mono, fontSize: 21, color: C.muted }}>{t}</span>
    {n ? (
      <span style={{ width: 42, height: 42, borderRadius: 999, flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: modC(n), color: '#fff', fontFamily: display, fontWeight: 800, fontSize: 21 }}>{n}</span>
    ) : (
      <span style={{ width: 42, display: 'flex', justifyContent: 'center' }}>
        <Icon name={icon ?? 'star'} size={30} color={C.muted} />
      </span>
    )}
    <span style={{ fontSize: 26, fontWeight: 500, color: C.ink }}>{children}</span>
  </div>
);

const ProgBreak = ({ t, d, children }: { t: string; d: number; children: ReactNode }) => (
  <div className={A.fade} style={{ display: 'flex', alignItems: 'center', gap: 20, height: 36, ...dl(d) }}>
    <span style={{ width: 80, fontFamily: mono, fontSize: 19, color: C.faint }}>{t}</span>
    <span style={{ width: 42, height: 2, background: C.rule }} />
    <span style={{ fontSize: 22, fontStyle: 'italic', color: C.muted }}>{children}</span>
  </div>
);

const HalfCol = ({ x, title, sub, d, children }: { x: number; title: string; sub: string; d: number; children: ReactNode }) => (
  <div className={A.in} style={{ position: 'absolute', left: x, top: 200, width: 816, boxSizing: 'border-box', padding: '24px 36px 22px', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, ...dl(d) }}>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 12 }}>
      <span style={{ fontFamily: display, fontWeight: 800, fontSize: 40, color: C.ink }}>{title}</span>
      <span style={{ fontSize: 25, color: C.muted }}>{sub}</span>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>{children}</div>
  </div>
);

const OP_Program: Page = () => (
  <Frame mod={0}>
    <Title>Programme des deux jours</Title>
    <HalfCol x={120} title="Jour 1" sub="Introduction et fondamentaux" d={0}>
      <ProgRow t="9:00" icon="users" d={150}>
        Accueil, objectifs, le fil rouge
      </ProgRow>
      <ProgRow t="9:30" n={1} d={210}>
        Introduction au design UI et UX
      </ProgRow>
      <ProgBreak t="10:30" d={270}>
        Pause
      </ProgBreak>
      <ProgRow t="10:45" n={2} d={330}>
        Principes de base du design
      </ProgRow>
      <ProgBreak t="12:30" d={390}>
        Déjeuner
      </ProgBreak>
      <ProgRow t="13:30" n={3} d={450}>
        Outils de design : Figma, Sketch, XD
      </ProgRow>
      <ProgBreak t="14:45" d={510}>
        Pause
      </ProgBreak>
      <ProgRow t="15:00" n={4} d={570}>
        Atelier 1 · Création de wireframes
      </ProgRow>
      <ProgRow t="16:45" icon="flag" d={630}>
        Bilan du jour 1
      </ProgRow>
    </HalfCol>
    <HalfCol x={984} title="Jour 2" sub="Prototypage et tests utilisateurs" d={150}>
      <ProgRow t="9:00" icon="loop" d={300}>
        Reprise et quiz flash
      </ProgRow>
      <ProgRow t="9:15" n={5} d={360}>
        Prototypage
      </ProgRow>
      <ProgBreak t="10:45" d={420}>
        Pause
      </ProgBreak>
      <ProgRow t="11:00" n={6} d={480}>
        Tests utilisateurs
      </ProgRow>
      <ProgBreak t="12:30" d={540}>
        Déjeuner
      </ProgBreak>
      <ProgRow t="13:30" n={7} d={600}>
        Intégrer le design dans le développement
      </ProgRow>
      <ProgBreak t="14:40" d={660}>
        Pause
      </ProgBreak>
      <ProgRow t="14:55" n={8} d={720}>
        Atelier 2 · Test utilisateur et itération
      </ProgRow>
      <ProgRow t="16:40" icon="flag" d={780}>
        Plan d’action et évaluation
      </ProgRow>
    </HalfCol>
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 812, display: 'flex', alignItems: 'center', gap: 12, fontSize: 22, color: C.soft, ...dl(900) }}>
      <Icon name="pointer" size={24} color={C.rasp} /> Une couleur par module : les pastilles en haut à droite des pages ramènent au début de chaque module.
    </div>
  </Frame>
);

// ─── How we work ────────────────────────────────────────────────────────────
const ActCard = ({ kind, icon, title, d, children }: { kind: Kind; icon: IconName; title: string; d: number; children: ReactNode }) => {
  const tone = KINDS[kind].tone;
  return (
    <div className={A.in} style={{ boxSizing: 'border-box', height: 380, padding: '30px 30px', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 8px 0 ${STRONG[tone]}`, ...dl(d) }}>
      <KindBadge kind={kind} />
      <IconTile name={icon} tone={tone} size={80} style={{ marginTop: 26 }} />
      <div style={{ marginTop: 20, fontFamily: display, fontWeight: 800, fontSize: 31, lineHeight: 1.1, color: C.ink }}>{title}</div>
      <div style={{ marginTop: 8, fontSize: 24, lineHeight: 1.4, color: C.soft }}>{children}</div>
    </div>
  );
};

const RuleChip = ({ icon, d, children }: { icon: IconName; d: number; children: ReactNode }) => (
  <div className={A.in} style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '20px 24px', background: C.panel, borderRadius: 14, fontSize: 24, lineHeight: 1.3, color: C.ink, ...dl(d) }}>
    <Icon name={icon} size={32} color={C.rasp} />
    <span>{children}</span>
  </div>
);

const OP_HowWeWork: Page = () => (
  <Frame mod={0}>
    <Title>Comment nous allons travailler</Title>
    <Lede>Une formation pratique : on observe, on essaie, on conçoit… et on teste.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 36 }}>
      <ActCard kind="qcm" icon="check" title="Votez, vérifiez" d={100}>
        Vous répondez à voix haute, je clique. Les pièges sont voulus.
      </ActCard>
      <ActCard kind="demo" icon="play" title="Observez" d={220}>
        Des démonstrations en partage d’écran, dans Figma et dans le code.
      </ActCard>
      <ActCard kind="exercice" icon="pointer" title="Entraînez-vous" d={340}>
        De courts exercices guidés : trier, classer, critiquer une interface.
      </ActCard>
      <ActCard kind="atelier" icon="pen" title="Concevez" d={460}>
        Deux ateliers individuels, guidés pas à pas, avec minuteur et livrable.
      </ActCard>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 730, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
      <RuleChip icon="chat" d={600}>
        Questions bienvenues, à tout moment, au micro
      </RuleChip>
      <RuleChip icon="lock" d={700}>
        Données fictives seulement dans les outils
      </RuleChip>
      <RuleChip icon="book" d={800}>
        Un fil rouge commun : l’appli Bouquin
      </RuleChip>
    </div>
    <Callout cls={A.in} title="Classe virtuelle" icon="video" tone="blue" size={25} style={{ position: 'absolute', left: 120, top: 856, width: 1680, padding: '14px 26px', ...dl(900) }}>
      Caméra si possible, micro coupé hors échanges. Idéal : deux écrans, la formation d’un côté, Figma de l’autre.
    </Callout>
  </Frame>
);

// ─── Fil rouge ──────────────────────────────────────────────────────────────
const FrStep = ({ n, mod, title, d, children }: { n: number; mod: number; title: string; d: number; children: ReactNode }) => (
  <div className={A.in} style={{ display: 'flex', alignItems: 'flex-start', gap: 20, ...dl(d) }}>
    <span style={{ width: 50, height: 50, borderRadius: 999, flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: modC(mod), color: '#fff', fontFamily: display, fontWeight: 800, fontSize: 24 }}>{n}</span>
    <div style={{ flex: 1 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <span style={{ fontFamily: display, fontWeight: 800, fontSize: 27, color: C.ink }}>{title}</span>
        <Tag tone="grey" size={17}>
          Module {mod}
        </Tag>
      </div>
      <div style={{ fontSize: 23, lineHeight: 1.4, color: C.soft }}>{children}</div>
    </div>
  </div>
);

const OP_FilRouge: Page = () => (
  <Frame mod={0} kind="cas" label="Ouverture · Le fil rouge">
    <Title>Bouquin, l’appli de la médiathèque</Title>
    <Lede w={1080}>La médiathèque de Val-d’Orme (ville fictive) veut une appli simple : trouver un livre, le réserver, choisir où le récupérer.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 330, width: 1060, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <FrStep n={1} mod={4} title="Esquisser et wireframer" d={150}>
        Quatre écrans en basse fidélité : accueil, résultats, fiche du livre, confirmation.
      </FrStep>
      <FrStep n={2} mod={5} title="Prototyper" d={290}>
        Rendre le parcours cliquable dans Figma, testable sur téléphone.
      </FrStep>
      <FrStep n={3} mod={8} title="Tester et itérer" d={430}>
        Préparer un test, analyser cinq comptes rendus, corriger : votre version 2.
      </FrStep>
      <FrStep n={4} mod={7} title="Préparer l’intégration" d={570}>
        Tokens, états, accessibilité : ce que le développement doit recevoir.
      </FrStep>
    </div>
    <div className={A.right} style={{ position: 'absolute', left: 1330, top: 228, ...dl(400) }}>
      <Phone s={0.94}>
        <ScreenHome fid="ui" />
      </Phone>
    </div>
  </Frame>
);

// ─── Poste de travail ───────────────────────────────────────────────────────
const OP_Setup: Page = () => (
  <Frame mod={0} kind="exercice" label="Ouverture · Votre poste">
    <Title>Préparez votre poste (5 minutes)</Title>
    <Lede>Cochez au fur et à mesure : je fais le point avec vous juste après.</Lede>
    <Checklist style={{ position: 'absolute', left: 120, top: 290, width: 1040, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <CheckItem id="acc">
        Un compte Figma gratuit (offre Starter) : figma.com → « Commencer gratuitement »
      </CheckItem>
      <CheckItem id="nav">Chrome, Edge ou Firefox à jour, ou l’application Figma pour ordinateur</CheckItem>
      <CheckItem id="draft">Un nouveau brouillon : « Bouquin · Prénom » (Brouillons → + Nouveau fichier de design)</CheckItem>
      <CheckItem id="notes">Un document personnel pour vos notes (Word, Google Docs, OneNote…)</CheckItem>
      <CheckItem id="mobile">Optionnel : l’application Figma sur votre téléphone, pour tester le prototype demain</CheckItem>
    </Checklist>
    <div className={A.right} style={{ position: 'absolute', left: 1240, top: 290, width: 560, display: 'flex', flexDirection: 'column', gap: 20, ...dl(200) }}>
      <AppWin id="figma" title="Brouillons">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
          {['Bouquin · Prénom', 'Sans titre'].map((t, i) => (
            <div key={t}>
              <div style={{ height: 120, borderRadius: 10, background: i === 0 ? mix(C.rasp, 8) : C.panel, boxShadow: i === 0 ? `inset 0 0 0 2px ${C.rasp}` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="frame" size={40} color={i === 0 ? C.rasp : C.faint} />
              </div>
              <div style={{ marginTop: 6, fontSize: 18, fontWeight: 600, color: C.ink }}>{t}</div>
            </div>
          ))}
        </div>
      </AppWin>
      <Callout title="Sécurité" tone="coral" icon="lock" size={22}>
        Pas de captures ni de données réelles de vos projets dans un brouillon personnel : on travaille sur Bouquin.
      </Callout>
    </div>
  </Frame>
);

// ─── Warm-up quiz (multi-answer) ────────────────────────────────────────────
const OP_Quiz0: Page = () => (
  <Frame mod={0} kind="qcm" beats={2} label="Ouverture · Point de départ">
    <Title>
      <span style={{ color: C.violet }}>Quiz éclair</span> · Vos intuitions de départ
    </Title>
    <Qcm
      multi
      q="Parmi ces affirmations sur le design, lesquelles sont vraies ?"
      explain="L’UX ne se limite pas à l’esthétique : chaque développeur prend des décisions d’expérience. Et l’on teste tôt, avec peu de moyens : quelques utilisateurs et un prototype simple suffisent pour trouver l’essentiel."
    >
      <Opt why="Piège ! L’UX, c’est l’expérience complète : trouver, comprendre, réussir sa tâche, être rassuré. L’esthétique n’en est qu’une partie, qui relève surtout de l’UI.">
        Le design UX, c’est rendre l’interface jolie
      </Opt>
      <Opt ok why="Oui : un message d’erreur, un état de chargement, l’ordre des champs, la gestion du bouton Retour… sont codés par un développeur, souvent sans maquette.">
        Un développeur front-end prend des décisions UX tous les jours
      </Opt>
      <Opt why="Piège ! On teste dès le papier ou le wireframe cliquable. Plus le test est tôt, moins la correction coûte cher.">
        Il faut une maquette haute fidélité avant de tester quoi que ce soit
      </Opt>
      <Opt ok why="Oui : selon les travaux de Nielsen et Landauer, cinq personnes d’un même profil révèlent déjà la grande majorité des problèmes majeurs. On y revient au module 6.">
        Tester avec cinq utilisateurs révèle déjà la plupart des problèmes importants
      </Opt>
    </Qcm>
  </Frame>
);

// ═══ 10-m1 ═════════════════════════════════════════════════════════════

// ═══ Module 1 · Introduction au design UI et UX (9:30–10:30) ═════════════════

const M1_Section: Page = () => (
  <Section n={1} title="Introduction au design UI et UX" sub="Deux mots qu’on confond souvent, et pourquoi ils concernent directement le code que vous écrivez." dur="1 h">
    <SecItem n={1}>Définitions : l’UX, l’UI</SecItem>
    <SecItem n={2}>Les différences, les cinq plans de Garrett</SecItem>
    <SecItem n={3}>Pourquoi c’est important, même pour un développeur</SecItem>
    <SecItem n={4}>Le processus de conception : le double diamant</SecItem>
  </Section>
);

// ─── Hook: a sign-up form full of traps ─────────────────────────────────────
const BadField = ({ ph, val, w = 560 }: { ph: string; val?: string; w?: number }) => (
  <div style={{ width: w, height: 54, borderRadius: 4, boxShadow: 'inset 0 0 0 1.5px #C9CED6', display: 'flex', alignItems: 'center', padding: '0 16px', fontSize: 21, color: val ? C.ink : '#B4BBC6' }}>{val ?? ph}</div>
);

const M1_Hook: Page = () => (
  <Frame mod={1} kind="exercice">
    <Title>Qu’est-ce qui coince dans ce formulaire ?</Title>
    <Lede w={800}>Cinq problèmes se cachent ici : dites-les à voix haute.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 980, top: 200, width: 640, height: 760, boxSizing: 'border-box', background: '#fff', borderRadius: 8, boxShadow: SHADOW, padding: '30px 40px', ...dl(150) }}>
      <div style={{ fontFamily: '"Times New Roman", serif', fontSize: 34, fontWeight: 700, color: '#333' }}>CRÉER VOTRE COMPTE</div>
      <div style={{ marginTop: 14, padding: '10px 14px', background: '#FDE2E2', color: '#C62828', fontSize: 19, fontFamily: mono }}>Erreur 422 : requête invalide</div>
      <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <BadField ph="Nom" val="Claire Martin" />
        <BadField ph="Adresse électronique" val="claire.martin@exemple.fr" />
        <BadField ph="Mot de passe" val="••••••••" />
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span style={{ fontSize: 19, color: '#555', width: 150 }}>Né(e) le *</span>
          {['JJ ▾', 'MM ▾', 'AAAA ▾'].map((t) => (
            <div key={t} style={{ height: 46, padding: '0 14px', borderRadius: 4, boxShadow: 'inset 0 0 0 1.5px #C9CED6', display: 'flex', alignItems: 'center', fontSize: 19, color: '#888' }}>{t}</div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 16, color: '#999' }}>
          <span style={{ width: 18, height: 18, boxShadow: 'inset 0 0 0 1.5px #999' }} /> J’accepte les CGU et de recevoir des offres de nos partenaires
        </div>
      </div>
      <div style={{ position: 'absolute', left: 40, right: 40, bottom: 34, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ padding: '16px 46px', background: C.rasp, color: '#fff', fontWeight: 700, fontSize: 24, borderRadius: 6 }}>ANNULER</div>
        <div style={{ padding: '10px 18px', background: '#E5E5E5', color: '#9A9A9A', fontSize: 18, borderRadius: 4 }}>valider</div>
      </div>
    </div>
    <HotspotBoard
      x={120}
      y={252}
      w={780}
      title="Problèmes repérés"
      intro={
        <>
          <Card tone="blue" icon="search" title="Votre regard de développeur" style={{ marginBottom: 14 }}>
            Tout fonctionne : le formulaire envoie bien les données. Et pourtant, beaucoup abandonneront avant la fin.
          </Card>
          <Hint>Cliquez les pastilles 1 à 5 : chaque explication s’affiche ici, à côté du formulaire.</Hint>
        </>
      }
      done={
        <Callout title="Retenez" tone="yellow" size={21} style={{ padding: '10px 22px' }}>
          Un logiciel peut être <strong>correct</strong> et pourtant <strong>difficile à utiliser</strong>. C’est tout le sujet de ces deux jours.
        </Callout>
      }
    >
      <Hotspot n={1} x={1580} y={364} title="Le libellé disparaît">
      Le nom du champ n’est qu’un texte d’exemple : une fois rempli, on ne sait plus ce qu’on a saisi où.
      </Hotspot>
      <Hotspot n={2} x={1580} y={500} title="Règles du mot de passe cachées">
      Les contraintes (longueur, caractères) n’apparaissent qu’après l’échec, sous forme d’« erreur 422 ».
      </Hotspot>
      <Hotspot n={3} x={1012} y={312} title="Erreur incompréhensible">
      Un code technique, en rouge seulement, loin du champ concerné : l’utilisateur ne sait ni quoi corriger, ni où.
      </Hotspot>
      <Hotspot n={4} x={1580} y={566} title="Une donnée inutile, obligatoire">
      Pourquoi une date de naissance pour emprunter un livre ? Chaque champ en trop fait abandonner.
      </Hotspot>
      <Hotspot n={5} x={1040} y={888} title="L’action principale est la plus discrète">
      « Annuler » crie en couleur, « valider » est gris et minuscule : on clique au mauvais endroit.
      </Hotspot>
    </HotspotBoard>
  </Frame>
);

// ─── UX: definition + honeycomb ─────────────────────────────────────────────
const Hex = ({ cx, cy, r, tone, label, sub, d }: { cx: number; cy: number; r: number; tone: Tone; label: string; sub: string; d: number }) => {
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
  }).join(' ');
  return (
    <g className={A.pop} style={{ transformBox: 'fill-box', transformOrigin: 'center', ...dl(d) }}>
      <polygon points={pts} fill={T[tone].bg} stroke={STRONG[tone]} strokeWidth={4} />
      <text x={cx} y={cy - 4} textAnchor="middle" style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 25, fill: T[tone].fg }}>
        {label}
      </text>
      <text x={cx} y={cy + 26} textAnchor="middle" style={{ fontFamily: 'var(--osd-font-body)', fontSize: 17, fill: C.soft }}>
        {sub}
      </text>
    </g>
  );
};

const M1_UX: Page = () => {
  const r = 112;
  const dx = r * Math.sqrt(3);
  const cx = 470;
  const cy = 380;
  const cells: [number, number, Tone, string, string][] = [
    [cx, cy, 'rasp', 'Précieux', 'crée de la valeur'],
    [cx - dx / 2, cy - r * 1.5, 'blue', 'Utile', 'répond à un besoin'],
    [cx + dx / 2, cy - r * 1.5, 'teal', 'Utilisable', 'facile à utiliser'],
    [cx + dx, cy, 'violet', 'Désirable', 'donne envie'],
    [cx + dx / 2, cy + r * 1.5, 'green', 'Trouvable', 'on s’y repère'],
    [cx - dx / 2, cy + r * 1.5, 'yellow', 'Accessible', 'pour tous'],
    [cx - dx, cy, 'grey', 'Crédible', 'inspire confiance'],
  ];
  return (
    <Frame mod={1}>
      <Title>L’UX, l’expérience utilisateur</Title>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 220, width: 780, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '34px 38px', ...dl(100) }}>
        <Eyebrow c={C.blue}>Définition · norme ISO 9241-210</Eyebrow>
        <div style={{ marginTop: 16, fontFamily: display, fontWeight: 600, fontSize: 31, lineHeight: 1.35, color: C.ink }}>
          « Les perceptions et réactions d’une personne qui résultent de l’utilisation, ou de l’anticipation de l’utilisation, d’un produit, d’un système ou d’un service. »
        </div>
        <div style={{ marginTop: 22, fontSize: 24, lineHeight: 1.45, color: C.soft }}>
          Avant, pendant et <strong>après</strong> l’usage : trouver l’appli, la comprendre, réussir sa tâche, recevoir la confirmation, revenir.
        </div>
      </div>
      <Callout cls={A.in} title="Origine" tone="blue" icon="bulb" size={24} style={{ position: 'absolute', left: 120, top: 740, width: 780, ...dl(300) }}>
        Le terme est popularisé par Don Norman chez Apple dans les années 1990 pour couvrir <strong>toute</strong> l’expérience, pas seulement l’écran.
      </Callout>
      <svg width={940} height={760} viewBox="0 0 940 760" style={{ position: 'absolute', left: 940, top: 200, overflow: 'visible' }}>
        {cells.map(([x, y, tone, l, s], i) => (
          <Hex key={l} cx={x} cy={y} r={r - 4} tone={tone} label={l} sub={s} d={350 + i * 140} />
        ))}
      </svg>
      <div className={A.fade} style={{ position: 'absolute', left: 1010, top: 925, fontSize: 21, color: C.muted, ...dl(1400) }}>
        Le nid d’abeille de l’UX · Peter Morville (2004)
      </div>
    </Frame>
  );
};

// ─── UI: anatomy of a screen (interactive) ──────────────────────────────────
// Phone at (760, 250), scale 0.9 → screen origin (770.8, 260.8). The screen is
// laid out absolutely so every zone (and arrow end) is exact.
type UiSt = { cov: 'ok' | 'none' | 'broken'; typo: 'hier' | 'flat'; avail: 'ok' | 'out' | 'dot'; grid: 'off' | 'on' | 'tight'; btn: 'normal' | 'hover' | 'press' | 'disabled' | 'loading'; nav: 'tabs' | 'burger' };
const UI_ST0: UiSt = { cov: 'ok', typo: 'hier', avail: 'ok', grid: 'off', btn: 'normal', nav: 'tabs' };

const UiScreen = ({ st, sel }: { st: UiSt; sel: number }) => {
  const pad = st.grid === 'tight' ? 4 : 22;
  const flat = st.typo === 'flat';
  const out = st.avail === 'out';
  const bk = BOOKS[0];
  const btnBg = st.btn === 'disabled' ? '#C9D1CD' : st.btn === 'hover' ? '#17634A' : st.btn === 'press' ? '#0F4E3A' : TL.green;
  const zones: Record<number, [number, number, number, number]> = {
    1: [109, 96, 142, 202],
    2: [pad - 6, 302, 268, 74],
    3: [pad - 6, 374, 300, 40],
    4: [3, 92, 354, 384],
    5: [14, 550, 332, 64],
    6: st.nav === 'tabs' ? [2, 682, 356, 76] : [292, 48, 60, 46],
  };
  const z = zones[sel];
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#fff', fontFamily: body }}>
      <TlStatus fid="ui" />
      {/* header */}
      <div style={{ position: 'absolute', left: Math.max(6, pad - 10), right: Math.max(6, pad - 10), top: 50, height: 40, display: 'flex', alignItems: 'center', gap: 10 }}>
        <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={TL.ink} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 5l-7 7 7 7" />
        </svg>
        <span style={{ fontSize: 16, fontWeight: 700, color: TL.ink, flex: 1 }}>Fiche du livre</span>
        {st.nav === 'burger' ? (
          <svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke={TL.ink} strokeWidth={2.4} strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        ) : null}
      </div>
      {/* cover band */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 92, height: 208, background: TL.bg }} />
      <div style={{ position: 'absolute', left: 115, top: 102, width: 130, height: 190 }}>
        {st.cov === 'ok' ? (
          <Cover fid="ui" w={130} h={190} t={bk.t} c1={bk.c1} c2={bk.c2} />
        ) : st.cov === 'broken' ? (
          <div style={{ width: 130, height: 190, boxSizing: 'border-box', borderRadius: 6, border: '2px dashed #C3CAC6', background: '#EEF1EF', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 10, textAlign: 'center' }}>
            <Icon name="image" size={34} color="#9AA6A0" />
            <span style={{ fontSize: 11.5, lineHeight: 1.3, color: TL.soft }}>alt : « Couverture de L’Étranger, d’Albert Camus »</span>
          </div>
        ) : null}
      </div>
      {/* title + meta */}
      <div style={{ position: 'absolute', left: pad, right: pad, top: flat ? 316 : 308 }}>
        <div style={{ fontSize: flat ? 15 : 26, fontWeight: flat ? 400 : 700, color: flat ? TL.soft : TL.ink, fontFamily: flat ? body : '"Georgia", serif', lineHeight: 1.2, transition: 'font-size 300ms ease' }}>{bk.t}</div>
        <div style={{ fontSize: 15, color: TL.soft, marginTop: 4 }}>Albert Camus · Roman · 1942</div>
      </div>
      {/* availability */}
      <div style={{ position: 'absolute', left: pad, top: 382 }}>
        {st.avail === 'dot' ? (
          <span style={{ display: 'inline-block', width: 14, height: 14, borderRadius: 99, background: TL.green, marginTop: 6 }} />
        ) : (
          <span style={{ display: 'inline-block', padding: '4px 12px', borderRadius: 99, fontSize: flat ? 14 : 13.5, fontWeight: flat ? 400 : 700, background: out ? '#FBE6E0' : TL.greenSoft, color: out ? '#B23A17' : TL.green }}>
            {out ? '● Indisponible · retour prévu le 12 déc.' : '● Disponible · 2 exemplaires'}
          </span>
        )}
      </div>
      <div style={{ position: 'absolute', left: pad, right: pad, top: 424, fontSize: 14, lineHeight: 1.5, color: TL.soft }}>Meursault apprend la mort de sa mère. Un roman bref et brûlant sur l’absurde.</div>
      {/* buttons */}
      <div style={{ position: 'absolute', left: pad === 4 ? 4 : 20, right: pad === 4 ? 4 : 20, top: 556 }}>
        <div style={{ height: 52, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, background: out && st.btn === 'normal' ? TL.ink : btnBg, color: st.btn === 'disabled' ? '#F4F6F5' : '#fff', fontSize: 17, fontWeight: 700, transform: st.btn === 'press' ? 'scale(0.96) translateY(2px)' : 'none', boxShadow: st.btn === 'press' ? 'inset 0 3px 6px rgba(0,0,0,.35)' : st.btn === 'hover' ? '0 8px 16px -8px rgba(15,78,58,.8)' : 'none', transition: 'all 200ms ease' }}>
          {st.btn === 'loading' ? (
            <>
              <svg className={A.spin} width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round">
                <path d="M12 3a9 9 0 1 1-9 9" />
              </svg>
              Réservation…
            </>
          ) : out ? (
            'Rejoindre la liste d’attente'
          ) : (
            'Réserver ce livre'
          )}
        </div>
        {st.btn === 'disabled' ? (
          <div style={{ marginTop: 14, textAlign: 'center', fontSize: 13.5, color: TL.soft }}>Connectez-vous pour réserver ce livre.</div>
        ) : (
          <div style={{ marginTop: 10, height: 46, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `inset 0 0 0 2px ${TL.line}`, color: TL.green, fontSize: 15, fontWeight: 600 }}>♡ Ajouter à mes envies</div>
        )}
        {st.btn === 'hover' ? (
          <div style={{ position: 'absolute', left: 230, top: 30 }}>
            <Icon name="cursor" size={30} color={TL.ink} />
          </div>
        ) : null}
      </div>
      {st.nav === 'tabs' ? <TlTabs fid="ui" cur="results" /> : null}
      {/* grid overlay */}
      {st.grid === 'on' ? (
        <>
          {[0, 338].map((x) => (
            <div key={x} style={{ position: 'absolute', left: x, top: 44, width: 22, bottom: 0, background: 'rgba(229,0,69,.16)', zIndex: 5 }} />
          ))}
          {[22, 338].map((x) => (
            <div key={x} style={{ position: 'absolute', left: x, top: 44, bottom: 0, borderLeft: '2px dashed rgba(229,0,69,.7)', zIndex: 5 }} />
          ))}
          {[300, 374, 414, 476].map((y) => (
            <div key={y} style={{ position: 'absolute', left: 22, right: 22, top: y, borderTop: '1.5px dotted rgba(229,0,69,.55)', zIndex: 5 }} />
          ))}
          <span style={{ position: 'absolute', left: 3, top: 480, fontSize: 11, fontWeight: 700, color: '#B0003A', zIndex: 6 }}>22</span>
          <span style={{ position: 'absolute', right: 3, top: 480, fontSize: 11, fontWeight: 700, color: '#B0003A', zIndex: 6 }}>22</span>
        </>
      ) : null}
      {/* focus ring on the selected zone */}
      {z ? <div style={{ position: 'absolute', left: z[0], top: z[1], width: z[2], height: z[3], borderRadius: 12, boxShadow: `0 0 0 3px ${C.rasp}, 0 0 0 9px rgba(229,0,69,.18)`, zIndex: 8, pointerEvents: 'none', transition: 'all 300ms ease' }} /> : null}
    </div>
  );
};

type UiKey = keyof UiSt;
type UiPartDef = { n: number; key: UiKey; title: string; x: number; y: number; opts: readonly (readonly [string, string])[]; why: Record<string, string> };
const UI_PARTS: UiPartDef[] = [
  { n: 1, key: 'cov', title: 'Images et médias', x: 120, y: 290, opts: [['ok', 'Couverture'], ['none', 'Sans image'], ['broken', 'Image cassée']], why: { ok: 'Couverture, illustrations, photos : informent et donnent le ton.', none: 'Sans image, la page perd son repère : le titre doit tout porter.', broken: 'Image indisponible : prévoir un repli (fond neutre) et un texte alternatif.' } },
  { n: 2, key: 'typo', title: 'Typographie', x: 120, y: 500, opts: [['hier', 'Hiérarchie'], ['flat', 'Tout pareil']], why: { hier: 'Familles, tailles, graisses : créent la hiérarchie.', flat: 'Tout à la même taille : plus rien ne dit par où commencer.' } },
  { n: 3, key: 'avail', title: 'Couleur et états', x: 120, y: 710, opts: [['ok', 'Disponible'], ['out', 'Indisponible'], ['dot', 'Couleur seule']], why: { ok: '« Disponible » en vert : un sens, pas une décoration.', out: 'Autre état, autre couleur… et une autre action : la liste d’attente.', dot: 'Un point vert sans texte : illisible pour 8 % des hommes (daltonisme).' } },
  { n: 4, key: 'grid', title: 'Mise en page et espacement', x: 1280, y: 290, opts: [['off', 'Normal'], ['on', 'Grille et marges'], ['tight', 'Sans marges']], why: { off: 'Grille, marges, alignements : ce qui respire et ce qui se groupe.', on: 'Marges de 22 px, tout aligné sur une même colonne de gauche.', tight: 'Sans marges, le texte colle aux bords : pénible à lire, aspect bâclé.' } },
  { n: 5, key: 'btn', title: 'Composants', x: 1280, y: 520, opts: [['normal', 'Normal'], ['hover', 'Survol'], ['press', 'Pressé'], ['disabled', 'Désactivé'], ['loading', 'Chargement']], why: { normal: 'Boutons, champs, cartes : chaque état se conçoit, puis se code.', hover: 'Survol : la couleur fonce, le pointeur confirme que c’est cliquable.', press: 'Pressé : le bouton s’enfonce, l’action est prise en compte.', disabled: 'Désactivé : grisé, et l’on explique pourquoi juste à côté.', loading: 'Chargement : un indicateur, et pas de double réservation.' } },
  { n: 6, key: 'nav', title: 'Icônes et navigation', x: 1280, y: 750, opts: [['tabs', 'Onglets'], ['burger', 'Menu caché']], why: { tabs: 'Une barre d’onglets que l’on reconnaît sans réfléchir.', burger: 'Menu caché : de la place gagnée, mais « Mes prêts » devient introuvable.' } },
];

const UiPart = ({ p, st, set, sel, onSel }: { p: UiPartDef; st: UiSt; set: (k: UiKey, v: string) => void; sel: boolean; onSel: () => void }) => (
  <div
    className={b.on(p.n)}
    data-osd-interactive
    onClick={(e) => {
      e.stopPropagation();
      onSel();
    }}
    style={{ position: 'absolute', left: p.x, top: p.y, width: p.x > 1000 ? 520 : 500, boxSizing: 'border-box', background: C.card, borderRadius: 16, boxShadow: sel ? `0 0 0 3px ${C.rasp}, ${SHADOW_SM}` : SHADOW_SM, padding: '14px 20px', cursor: 'pointer', transition: 'box-shadow 250ms ease' }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Num n={p.n} size={32} />
      <span style={{ fontFamily: display, fontWeight: 800, fontSize: 23, color: C.ink }}>{p.title}</span>
    </div>
    <Seg
      options={p.opts}
      value={st[p.key] as string}
      onChange={(v) => {
        set(p.key, v);
        onSel();
      }}
      size={p.n === 5 ? 15 : 17}
      style={{ marginTop: 10 }}
    />
    <div style={{ marginTop: 8, minHeight: 54, fontSize: 19, lineHeight: 1.4, color: st[p.key] === p.opts[0][0] ? C.soft : T.rasp.fg }}>{p.why[st[p.key] as string]}</div>
  </div>
);

const M1_UI: Page = () => {
  const [st, setSt] = useState<UiSt>(UI_ST0);
  const [sel, setSel] = useState(0);
  const set = (k: UiKey, v: string) => setSt((s) => ({ ...s, [k]: v }));
  return (
    <Frame mod={1} beats={6}>
      <Title>L’UI, l’interface utilisateur</Title>
      <Lede w={1500}>Tout ce que l’on voit et manipule : la partie visible et interactive de l’expérience.</Lede>
      <div className={A.in} style={{ position: 'absolute', left: 760, top: 250, ...dl(150) }}>
        <Phone s={0.9}>
          <UiScreen st={st} sel={sel} />
        </Phone>
      </div>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <Arrow x1={620} y1={380} x2={866} y2={438} n={1} color={C.rasp} w={3} head={14} />
        <Arrow x1={620} y1={590} x2={782} y2={558} n={2} color={C.rasp} w={3} head={14} />
        <Arrow x1={620} y1={800} x2={784} y2={628} n={3} color={C.rasp} w={3} head={14} />
        <Arrow x1={1280} y1={380} x2={1092} y2={440} n={4} color={C.rasp} w={3} head={14} />
        <Arrow x1={1280} y1={610} x2={1082} y2={784} n={5} color={C.rasp} w={3} head={14} />
        <Arrow x1={1280} y1={840} x2={1092} y2={908} n={6} color={C.rasp} w={3} head={14} />
      </svg>
      {UI_PARTS.map((p) => (
        <UiPart key={p.n} p={p} st={st} set={set} sel={sel === p.n} onSel={() => setSel(p.n)} />
      ))}
      <div className={A.fade} style={{ position: 'absolute', left: 120, top: 912, ...dl(600) }}>
        <Btn
          ghost
          icon="reset"
          size={17}
          onClick={() => {
            setSt(UI_ST0);
            setSel(0);
          }}
        >
          Réinitialiser
        </Btn>
      </div>
    </Frame>
  );
};

// ─── UI vs UX ───────────────────────────────────────────────────────────────
const M1_Diff: Page = () => (
  <Frame mod={1} beats={5}>
    <Title>UI ou UX : quelle différence ?</Title>
    <Lede>Deux disciplines complémentaires : l’une se demande « est-ce que ça marche pour la personne ? », l’autre « comment ça se présente ? ».</Lede>
    <Table
      cls={A.in}
      style={{ position: 'absolute', left: 120, top: 300, width: 1680, ...dl(100) }}
      cols="300px 1fr 1fr"
      size={24}
      hi={1}
      head={['', <span key="x" style={{ color: C.blue }}>UX · expérience</span>, <span key="i" style={{ color: C.rasp }}>UI · interface</span>]}
      rows={[
        ['La question', 'Cette personne atteint-elle son but, facilement ?', 'Comment l’écran guide-t-il le regard et la main ?'],
        ['Le matériau', 'Besoins, parcours, contenus, contexte d’usage', 'Couleurs, typographie, composants, icônes'],
        ['Les livrables', 'Personas, parcours, wireframes, tests', 'Maquettes, design system, prototypes haute fidélité'],
        ['Le succès se mesure', 'Taux de réussite, temps, abandons, satisfaction', 'Cohérence, lisibilité, contraste, attrait'],
        ['L’analogie', 'Le trajet : on arrive à destination sans se perdre', 'Le tableau de bord : on lit et on agit sans hésiter'],
      ]}
    />
    <Callout cls={b.on(5)} title="L’un sans l’autre" tone="yellow" size={25} style={{ position: 'absolute', left: 120, top: 856, width: 1680, ...dl(300) }}>
      Une belle UI ne sauve pas un parcours confus ; une bonne UX mal présentée perd la confiance. On travaille les deux, dans cet ordre.
    </Callout>
  </Frame>
);

// ─── Garrett's five planes ──────────────────────────────────────────────────
const Plane = ({ i, name, what, tl, code }: { i: number; name: string; what: string; tl: string; code: string }) => {
  const y = 860 - i * 128;
  const c = [C.blue, C.teal, C.violet, C.amber, C.rasp][i];
  return (
    <>
      <div className={A.left} style={{ position: 'absolute', left: 120 + i * 34, top: y, width: 620 - i * 68, height: 108, boxSizing: 'border-box', borderRadius: 16, background: c, color: '#fff', padding: '16px 24px', ...dl(150 + i * 120) }}>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 28 }}>{name}</div>
        <div style={{ fontSize: 19, opacity: 0.92, marginTop: 4 }}>{what}</div>
      </div>
      <div className={b.on(i + 1)} style={{ position: 'absolute', left: 800, top: y, width: 1000, height: 108, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20, alignItems: 'center', background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '0 24px', borderLeft: `6px solid ${c}` }}>
        <div style={{ fontSize: 22, lineHeight: 1.35, color: C.ink }}>{tl}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 19, color: C.soft }}>
          <Icon name="code" size={22} color={C.muted} /> {code}
        </div>
      </div>
    </>
  );
};

const M1_Garrett: Page = () => (
  <Frame mod={1} beats={5}>
    <Title>Les cinq plans de l’expérience</Title>
    <Lede>Jesse James Garrett (2000) : on construit de l’abstrait vers le concret. Chaque plan dépend de celui du dessous.</Lede>
    <Eyebrow cls={A.fade} c={C.muted} style={{ position: 'absolute', left: 800, top: 290, ...dl(400) }}>
      Pour Bouquin · et côté code
    </Eyebrow>
    <Plane i={0} name="Stratégie" what="Objectifs et besoins" tl="Moins d’appels au guichet ; des lecteurs autonomes, de 20 à 80 ans." code="Indicateurs, priorités" />
    <Plane i={1} name="Périmètre" what="Fonctions et contenus" tl="Rechercher, réserver, choisir le retrait. Pas de paiement, pas de messagerie." code="User stories, API" />
    <Plane i={2} name="Structure" what="Parcours, architecture" tl="Accueil → Recherche → Fiche → Retrait → Confirmation." code="Routes, états, modèles" />
    <Plane i={3} name="Squelette" what="Disposition, navigation" tl="Barre d’onglets en bas ; bouton « Réserver » toujours visible." code="Layout, composants" />
    <Plane i={4} name="Surface" what="Le visuel" tl="Vert Bouquin, titres de livres en serif, couvertures en vedette." code="CSS, thème, tokens" />
  </Frame>
);

// ─── Sorting game: UI or UX? ────────────────────────────────────────────────
const SORT_ITEMS: [string, 'ui' | 'ux'][] = [
  ['Choisir la police des titres', 'ui'],
  ['Réduire l’inscription de 9 à 4 champs', 'ux'],
  ['Définir le rayon des boutons', 'ui'],
  ['Interroger 5 lecteurs de la médiathèque', 'ux'],
  ['Dessiner les icônes des onglets', 'ui'],
  ['Ordonner les étapes de réservation', 'ux'],
  ['Animer le bouton au survol', 'ui'],
  ['Rédiger un message d’erreur utile', 'ux'],
  ['Fixer la palette de couleurs', 'ui'],
  ['Mesurer le taux d’abandon', 'ux'],
];

const M1_Sort: Page = () => (
  <Frame mod={1} kind="exercice" beats={1}>
    <Title>Exercice · UI ou UX ?</Title>
    <Lede>Dites-moi où va chaque étiquette : je la déplace. Puis → pour la correction.</Lede>
    {[
      { x: 120, label: 'UI · interface', c: C.rasp, tone: 'rasp' as Tone, kind: 'ui' },
      { x: 980, label: 'UX · expérience', c: C.blue, tone: 'blue' as Tone, kind: 'ux' },
    ].map((z) => (
      <div key={z.label} className={A.in} style={{ position: 'absolute', left: z.x, top: 470, width: 820, height: 470, boxSizing: 'border-box', borderRadius: 22, background: T[z.tone].bg, boxShadow: `inset 0 0 0 3px ${mix(z.c, 40)}`, padding: '20px 28px', ...dl(200) }}>
        <Eyebrow c={T[z.tone].fg} size={24}>
          {z.label}
        </Eyebrow>
        <div className={b.fade(1)} style={{ position: 'absolute', left: 28, right: 28, bottom: 24, display: 'grid', gridTemplateColumns: '1fr', gap: 8 }}>
          {SORT_ITEMS.filter(([, k2]) => k2 === z.kind).map(([t]) => (
            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 21, color: T[z.tone].fg }}>
              <Icon name="check" size={22} sw={3} /> {t}
            </div>
          ))}
        </div>
      </div>
    ))}
    {SORT_ITEMS.map(([t], i) => (
      <Drag key={t} x={120 + (i % 5) * 340} y={280 + Math.floor(i / 5) * 84} w={320} tone="grey" size={20}>
        {t}
      </Drag>
    ))}
  </Frame>
);

// ─── Why it matters ─────────────────────────────────────────────────────────
// ─── Cost of change simulator ───────────────────────────────────────────────
type CostStage = 'wf' | 'mq' | 'pr' | 'code' | 'rec' | 'prod';
const COST: Record<CostStage, { label: string; time: string; mins: number; who: string[]; steps: string }> = {
  wf: { label: 'Wireframe', time: '10 secondes', mins: 0.17, who: ['Vous'], steps: 'Glisser le rectangle. C’est tout.' },
  mq: { label: 'Maquette', time: '5 minutes', mins: 5, who: ['Designer'], steps: 'Déplacer, réaligner, vérifier les autres écrans.' },
  pr: { label: 'Prototype', time: '30 minutes', mins: 30, who: ['Designer', 'Relecteur'], steps: 'Refaire les liens, rejouer le parcours.' },
  code: { label: 'Code', time: '2 heures', mins: 120, who: ['Développeur', 'Revue de code'], steps: 'Composant, styles, tests, revue.' },
  rec: { label: 'Recette', time: '1 jour', mins: 480, who: ['Développeur', 'Testeur', 'Product owner'], steps: 'Ticket, correction, nouvelle recette.' },
  prod: { label: 'Production', time: '1 semaine', mins: 2400, who: ['Support', 'Product owner', 'Développeur', 'Testeur', 'Ops'], steps: 'Tickets clients, priorisation, correctif, déploiement, communication.' },
};

const CostSim = () => {
  const [st, setSt] = useState<CostStage>('wf');
  const c = COST[st];
  // log scale: 10 s → 6 %, 1 week → 100 %
  const pct = 6 + (94 * Math.log10(c.mins / 0.17)) / Math.log10(2400 / 0.17);
  const hot = c.mins >= 120;
  return (
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 752, width: 1680, height: 210, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 6px 0 0 ${C.yellow}`, padding: '20px 30px', ...dl(600) }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
        <span style={{ fontFamily: display, fontWeight: 800, fontSize: 25, color: C.ink, whiteSpace: 'nowrap' }}>Simuler : déplacer un bouton, découvert…</span>
        <Seg options={(Object.keys(COST) as CostStage[]).map((k) => [k, COST[k].label] as const)} value={st} onChange={setSt} tone="yellow" size={19} />
      </div>
      <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: '1fr 520px', gap: 34, alignItems: 'center' }}>
        <div>
          <div style={{ position: 'relative', height: 40, borderRadius: 12, background: C.panel, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${pct}%`, borderRadius: 12, background: hot ? `linear-gradient(90deg, ${C.amber}, ${C.coral})` : `linear-gradient(90deg, ${C.green}, ${C.yellow})`, transition: `width 700ms ${EASE}, background 400ms ease` }} />
            <span style={{ position: 'absolute', left: 16, top: 0, bottom: 0, display: 'flex', alignItems: 'center', fontFamily: display, fontWeight: 800, fontSize: 21, color: '#fff', textShadow: '0 1px 3px rgba(0,0,0,.35)' }}>{c.time}</span>
          </div>
          <div style={{ marginTop: 10, fontSize: 20, color: C.soft }}>{c.steps}</div>
        </div>
        <div>
          <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: C.muted }}>Qui est mobilisé</div>
          <div style={{ marginTop: 8, display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: 8 }}>
            {c.who.map((w, i) => (
              <span key={st + w} className={A.pop} style={{ padding: '5px 14px', borderRadius: 99, background: hot ? T.coral.bg : T.green.bg, color: hot ? T.coral.fg : T.green.fg, fontWeight: 600, fontSize: 18, ...dl(i * 90) }}>
                {w}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', right: 30, top: 24, fontSize: 16, color: C.muted }}>Ordres de grandeur, échelle logarithmique</div>
    </div>
  );
};

const M1_Why: Page = () => (
  <Frame mod={1}>
    <Title>Pourquoi c’est important pour un développeur</Title>
    <Lede>L’expérience se joue dans le code : c’est lui qui la livre, ou qui la casse.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
      <div className={A.in} style={{ background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '30px 34px', height: 420, boxSizing: 'border-box', ...dl(100) }}>
        <Stat value={<CountUp to={70} prefix="≈ " suffix=" %" />} label="des paniers d’achat en ligne sont abandonnés avant le paiement : une large part pour des raisons d’ergonomie." tone="rasp" size={96} />
        <div style={{ marginTop: 18, fontSize: 19, color: C.muted }}>Baymard Institute · moyenne de 50 études</div>
      </div>
      <div className={A.in} style={{ background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '30px 34px', height: 420, boxSizing: 'border-box', ...dl(250) }}>
        <Stat value="28 juin 2025" label="L’Acte européen sur l’accessibilité (EAA) s’applique aux nouveaux produits et services numériques : commerce en ligne, banque, transport, livres numériques…" tone="blue" size={64} />
      </div>
      <div className={A.in} style={{ background: G.rasp, color: '#fff', borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '30px 34px', height: 420, boxSizing: 'border-box', ...dl(400) }}>
        <Icon name="code" size={64} color="#fff" />
        <div style={{ marginTop: 20, fontFamily: display, fontWeight: 800, fontSize: 36, lineHeight: 1.15 }}>Chaque état codé est une décision UX</div>
        <div style={{ marginTop: 14, fontSize: 23, lineHeight: 1.45, opacity: 0.95 }}>Chargement, liste vide, erreur réseau, texte trop long, double clic… La maquette ne les montre pas toujours : le code, si.</div>
      </div>
    </div>
    <CostSim />
  </Frame>
);

// ─── The design process: double diamond ─────────────────────────────────────
const Quarter = ({ x, n, title, mods, children }: { x: number; n: number; title: string; mods: number[]; children: ReactNode }) => (
  <div className={b.on(n)} style={{ position: 'absolute', left: x, top: 700, width: 400 }}>
    <div style={{ fontFamily: display, fontWeight: 800, fontSize: 28, color: C.ink }}>{title}</div>
    <div style={{ marginTop: 6, fontSize: 21, lineHeight: 1.4, color: C.soft }}>{children}</div>
    <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
      {mods.map((m) => (
        <span key={m} style={{ padding: '3px 12px', borderRadius: 99, background: modC(m), color: '#fff', fontFamily: display, fontWeight: 700, fontSize: 17 }}>
          Module {m}
        </span>
      ))}
    </div>
  </div>
);

const M1_Process: Page = () => (
  <Frame mod={1} beats={5}>
    <Title>Le processus : le double diamant</Title>
    <Lede>On ouvre pour explorer, on resserre pour décider : le problème, puis la solution.</Lede>
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <path d="M140 480 L540 320 L940 480 L540 640 Z" fill={mix(C.blue, 10)} stroke={C.blue} strokeWidth={4} pathLength={1} className={A.draw} />
      <path d="M980 480 L1380 320 L1780 480 L1380 640 Z" fill={mix(C.rasp, 10)} stroke={C.rasp} strokeWidth={4} pathLength={1} className={A.draw} style={dl(300)} />
      <line x1={540} y1={320} x2={540} y2={640} stroke={C.faint} strokeWidth={2} strokeDasharray="6 8" />
      <line x1={1380} y1={320} x2={1380} y2={640} stroke={C.faint} strokeWidth={2} strokeDasharray="6 8" />
      <text x={540} y={300} textAnchor="middle" style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 22, fill: C.blue, letterSpacing: '0.1em' }}>
        LE BON PROBLÈME
      </text>
      <text x={1380} y={300} textAnchor="middle" style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 22, fill: C.rasp, letterSpacing: '0.1em' }}>
        LA BONNE SOLUTION
      </text>
      <path d="M1760 300 C 1700 246, 260 246, 180 300" fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray="12 12" className={cx(A.march, b.fade(5))} />
      <polygon points="180,300 196,276 204,300" fill={C.amber} className={b.fade(5)} />
    </svg>
    <div className={b.fade(5)} style={{ position: 'absolute', left: 860, top: 238, padding: '4px 16px', borderRadius: 99, background: T.yellow.bg, color: T.yellow.fg, fontFamily: display, fontWeight: 800, fontSize: 19 }}>
      ON ITÈRE
    </div>
    <Quarter x={140} n={1} title="Découvrir" mods={[6]}>
      Observer, interroger, analyser l’existant.
    </Quarter>
    <Quarter x={560} n={2} title="Définir" mods={[4]}>
      Personas, parcours, le problème à résoudre.
    </Quarter>
    <Quarter x={980} n={3} title="Développer" mods={[4, 5]}>
      Esquisses, wireframes, prototypes.
    </Quarter>
    <Quarter x={1400} n={4} title="Livrer" mods={[6, 7, 8]}>
      Tester, itérer, intégrer dans le code.
    </Quarter>
  </Frame>
);

// ─── The developer's role ───────────────────────────────────────────────────
const M1_DevRole: Page = () => (
  <Frame mod={1}>
    <Title>Le développeur, acteur de l’UX</Title>
    <Lede>Vous n’êtes pas « en aval » du design : vous êtes dans la boucle, du premier croquis à la mise en production.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28 }}>
      <Card cls={A.in} tone="blue" icon="alert" title="Signaler les cas limites" style={{ height: 380, ...dl(100) }}>
        Liste vide, erreur réseau, nom de 80 caractères, utilisateur sans droits : posez la question tôt.
      </Card>
      <Card cls={A.in} tone="teal" icon="gauge" title="Estimer la faisabilité" style={{ height: 380, ...dl(220) }}>
        Une animation coûteuse ? Une donnée que l’API ne fournit pas ? Dites-le dès le wireframe.
      </Card>
      <Card cls={A.in} tone="violet" icon="component" title="Faire vivre le design system" style={{ height: 380, ...dl(340) }}>
        Réutiliser les composants et les tokens, plutôt que réinventer un bouton à chaque écran.
      </Card>
      <Card cls={A.in} tone="rasp" icon="chart" title="Mesurer et remonter" style={{ height: 380, ...dl(460) }}>
        Suivre abandons, erreurs et temps de chargement ; partager ces données avec le design.
      </Card>
    </div>
    <Quote cls={A.in} style={{ position: 'absolute', left: 120, top: 760, width: 1600, ...dl(650) }} by="Le fil de ces deux jours">
      Le design n’est pas fini quand la maquette l’est : c’est le code qui livre l’expérience.
    </Quote>
  </Frame>
);

// ─── QCM ────────────────────────────────────────────────────────────────────
const M1_Qcm: Page = () => (
  <QcmPage
    mod={1}
    n={1}
    title="Diagnostiquer"
    q="L’appli de réservation est superbe, mais 40 % des utilisateurs abandonnent à l’étape du choix du lieu de retrait. Quel est le problème principal ?"
    explain="Un abandon massif à une étape précise signale un problème d’expérience : on l’observe (test utilisateur) avant de changer quoi que ce soit. Les couleurs ou le serveur ne sont que des hypothèses."
  >
    <Opt why="Piège ! Peut-être un peu… mais rien ne l’indique. Changer les couleurs sans observer, c’est parier.">Un problème d’UI : les couleurs ne donnent pas confiance</Opt>
    <Opt why="Piège ! La lenteur peut faire abandonner, mais ce serait visible partout, pas à une étape précise. À vérifier dans les mesures, pas à supposer.">Un problème de performance du serveur</Opt>
    <Opt ok why="Oui : l’étape gêne la tâche (choix incompris ? lieu non mémorisé ? information manquante ?). On observe des utilisateurs pour savoir pourquoi.">Un problème d’UX : l’étape gêne la tâche, il faut observer pourquoi</Opt>
    <Opt why="Piège ! 40 % d’abandon sur une seule étape, c’est énorme : chaque abandon est un lecteur qui rappelle le guichet.">Aucun problème : 60 % de réussite, c’est très correct</Opt>
  </QcmPage>
);

const M1_Synth: Page = () => (
  <SynthPage
    mod={1}
    title="Module 1 · Ce qu’il faut retenir"
    poste={
      <>
        Prenez un écran que vous avez codé récemment. Listez ses états : chargement, vide, erreur, succès. Lesquels ont été conçus… et lesquels improvisés ?
      </>
    }
  >
    <SynthRow n={1} tone="blue" d={100}>
      L’<strong>UX</strong>, c’est toute l’expérience ; l’<strong>UI</strong>, sa partie visible et interactive.
    </SynthRow>
    <SynthRow n={2} tone="teal" d={220}>
      On construit de l’<strong>abstrait au concret</strong> : stratégie, périmètre, structure, squelette, surface.
    </SynthRow>
    <SynthRow n={3} tone="violet" d={340}>
      Le <strong>double diamant</strong> : bien poser le problème, puis explorer et livrer la solution, en itérant.
    </SynthRow>
    <SynthRow n={4} tone="rasp" d={460}>
      Le développeur est <strong>acteur de l’UX</strong> : cas limites, faisabilité, composants, mesures.
    </SynthRow>
  </SynthPage>
);

// ═══ 20-m2 ═════════════════════════════════════════════════════════════

// ═══ Module 2 · Principes de base du design (10:45–12:30) ═══════════════════

const M2_Section: Page = () => (
  <Section n={2} title="Principes de base du design" sub="Pourquoi certaines interfaces se lisent sans effort : des règles de perception que l’on peut appliquer… et coder." dur="1 h 45">
    <SecItem n={1}>Les principes de la Gestalt</SecItem>
    <SecItem n={2}>La hiérarchie visuelle et l’espacement</SecItem>
    <SecItem n={3}>La typographie</SecItem>
    <SecItem n={4}>Les couleurs et le contraste</SecItem>
  </Section>
);

// ─── Gestalt: the same dots, grouped by spacing only ────────────────────────
const DotGrid = () => {
  const [mode, setMode] = useState<'flat' | 'cols' | 'rows'>('flat');
  const pos = (i: number) => {
    const c = i % 6;
    const r = Math.floor(i / 6);
    const off = (n: number) => n * 56 + Math.floor(n / 2) * 60;
    return {
      x: mode === 'cols' ? off(c) : c * 86,
      y: mode === 'rows' ? off(r) : r * 86,
    };
  };
  return (
    <div>
      <div style={{ display: 'flex', gap: 12 }}>
        {(
          [
            ['flat', 'Espacement égal'],
            ['cols', 'Colonnes rapprochées'],
            ['rows', 'Lignes rapprochées'],
          ] as const
        ).map(([m, l]) => (
          <Btn key={m} size={21} ghost={mode !== m} tone="violet" onClick={() => setMode(m)}>
            {l}
          </Btn>
        ))}
      </div>
      <div style={{ position: 'relative', marginTop: 40, width: 640, height: 520 }}>
        {Array.from({ length: 36 }, (_, i) => {
          const p = pos(i);
          return <span key={i} style={{ position: 'absolute', left: p.x, top: p.y, width: 44, height: 44, borderRadius: 99, background: C.violet, transition: `left 600ms ${EASE}, top 600ms ${EASE}` }} />;
        })}
      </div>
    </div>
  );
};

const M2_GestaltIntro: Page = () => (
  <Frame mod={2} kind="demo">
    <Title>Le cerveau groupe avant de lire</Title>
    <Lede w={900}>Mêmes 36 points. Seul l’espacement change… et vous voyez des colonnes, puis des lignes.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 300, ...dl(150) }}>
      <DotGrid />
    </div>
    <div style={{ position: 'absolute', left: 1100, top: 300, width: 700, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <Card cls={A.right} tone="violet" icon="eye" title="La Gestalt, « psychologie de la forme »" style={dl(200)}>
        Berlin, années 1920 (Wertheimer, Koffka, Köhler) : nous percevons d’abord des <strong>ensembles</strong>, puis les détails.
      </Card>
      <Card cls={A.right} tone="rasp" icon="code" title="Pour un développeur" style={dl(350)}>
        Ce n’est pas une affaire de goût : un <code>margin</code> ou un <code>gap</code> décide de ce qui « va ensemble » pour l’utilisateur.
      </Card>
      <Hint cls={A.fade} style={dl(600)}>
        Cliquez les trois boutons, dans l’ordre
      </Hint>
    </div>
  </Frame>
);

// ─── Proximity ──────────────────────────────────────────────────────────────
// Live proximity lab: two spacings, the grouping follows.
const ProxLab = () => {
  const [gl, setGl] = useState(28);
  const [ga, setGa] = useState(28);
  const [groups, setGroups] = useState(true);
  const verdict: [Tone, string, string] =
    gl * 2 <= ga ? ['green', 'Groupes clairs', 'Chaque libellé colle à son champ : on lit trois paires sans effort.'] : gl < ga ? ['yellow', 'Ambigu', 'L’écart est trop faible : l’œil hésite, il faut lire pour comprendre.'] : ['coral', 'Piège', 'Le libellé est plus près du champ du dessus : on remplit le mauvais champ.'];
  // When the label is closer to the field above, the perceived group is « field above + label ».
  const wrong = gl > ga;
  const fields = ['Nom', 'Carte de lecteur', 'Courriel'];
  return (
    <>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 280, width: 560, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${STRONG[verdict[0]]}`, padding: '28px 34px 30px', transition: 'box-shadow 300ms ease', ...dl(100) }}>
        <Eyebrow c={T[verdict[0]].fg} size={19}>
          Réserver une salle de travail
        </Eyebrow>
        <div style={{ marginTop: 22, position: 'relative' }}>
          {fields.map((f, i) => (
            <div key={f} style={{ position: 'relative', marginBottom: i < 2 ? ga : 0, transition: `margin 250ms ${EASE}` }}>
              <div style={{ fontSize: 21, fontWeight: 600, color: C.soft, lineHeight: 1.4, marginBottom: gl, transition: `margin 250ms ${EASE}` }}>{f}</div>
              <div style={{ height: 50, borderRadius: 10, boxShadow: `inset 0 0 0 2px ${C.rule}`, background: '#fff' }} />
              {groups && !wrong ? <div style={{ position: 'absolute', left: -14, right: -14, top: -8, bottom: -8, borderRadius: 14, border: `2.5px dashed ${STRONG[verdict[0]]}`, pointerEvents: 'none', transition: 'all 250ms ease' }} /> : null}
            </div>
          ))}
          {groups && wrong
            ? // wrong grouping: field i + label i+1
              [0, 1].map((i) => <div key={i} style={{ position: 'absolute', left: -14, right: -14, top: i * (29.4 + gl + 50 + ga) + 29.4 + gl - 8, height: 50 + ga + 29.4 + 16, borderRadius: 14, border: `2.5px dashed ${C.coral}`, pointerEvents: 'none' }} />)
            : null}
        </div>
      </div>
      <div className={A.in} style={{ position: 'absolute', left: 730, top: 280, width: 520, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '26px 30px', ...dl(250) }}>
        <Eyebrow c={modFg(2)} size={19}>
          Réglez les deux espacements
        </Eyebrow>
        <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', fontSize: 21, color: C.ink }}>
          <span>Libellé → son champ</span>
          <strong style={{ fontFamily: mono }}>{gl} px</strong>
        </div>
        <div style={{ marginTop: 10 }}>
          <Range value={gl} onChange={setGl} min={0} max={40} step={2} w={460} tone="violet" />
        </div>
        <div style={{ marginTop: 22, display: 'flex', justifyContent: 'space-between', fontSize: 21, color: C.ink }}>
          <span>Entre deux champs</span>
          <strong style={{ fontFamily: mono }}>{ga} px</strong>
        </div>
        <div style={{ marginTop: 10 }}>
          <Range value={ga} onChange={setGa} min={0} max={56} step={2} w={460} tone="violet" />
        </div>
        <div style={{ marginTop: 22, display: 'flex', gap: 10 }}>
          {(
            [
              ['Avant', 28, 28],
              ['Après', 8, 40],
              ['Piège', 36, 12],
            ] as [string, number, number][]
          ).map(([t, a, z]) => (
            <Btn
              key={t}
              ghost={!(gl === a && ga === z)}
              tone="violet"
              size={18}
              onClick={() => {
                setGl(a);
                setGa(z);
              }}
            >
              {t}
            </Btn>
          ))}
        </div>
        <div style={{ marginTop: 18 }}>
          <Toggle on={groups} onChange={setGroups} label="Montrer les groupes perçus" tone="violet" size={20} />
        </div>
        <div key={verdict[1]} className={A.pop} style={{ marginTop: 18, padding: '14px 18px', borderRadius: 14, background: T[verdict[0]].bg, boxShadow: `inset 0 0 0 2px ${T[verdict[0]].bd}` }}>
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 22, color: T[verdict[0]].fg }}>{verdict[1]}</div>
          <div style={{ marginTop: 4, fontSize: 19, lineHeight: 1.4, color: C.ink }}>{verdict[2]}</div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 1300, top: 280, width: 500, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <Code cls={A.right} title="La règle, en CSS" size={22} style={dl(400)}>
          <Jc>/* serré dans le groupe */</Jc>
          {'\n'}label {'{'} margin-bottom: <Jn>{gl}px</Jn>; {'}'}
          {'\n'}
          <Jc>/* large entre groupes */</Jc>
          {'\n'}.field {'{'} margin-bottom: <Jn>{ga}px</Jn>; {'}'}
        </Code>
        <Callout cls={A.right} title="Repère" tone="yellow" size={23} style={dl(550)}>
          Espace interne &lt; espace externe, idéalement deux fois moins. À égale distance, l’œil ne sait pas à qui rattacher quoi.
        </Callout>
      </div>
    </>
  );
};

const M2_Proximity: Page = () => (
  <Frame mod={2}>
    <Title>Proximité</Title>
    <Lede>Ce qui est proche est perçu comme lié. Un libellé doit être plus près de son champ que du champ voisin.</Lede>
    <ProxLab />
  </Frame>
);

// ─── Similarity ─────────────────────────────────────────────────────────────
const LinkLike = ({ children, style }: { children: ReactNode; style: CSSProperties }) => <span style={{ fontSize: 22, padding: '8px 14px', borderRadius: 8, ...style }}>{children}</span>;

const M2_Similarity: Page = () => (
  <Frame mod={2}>
    <Title>Similarité</Title>
    <Lede>Ce qui se ressemble est perçu comme ayant la même fonction. Et ce qui diffère attire l’œil.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 290, width: 820, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${C.coral}`, padding: '30px 34px', ...dl(100) }}>
      <Eyebrow c={T.coral.fg} size={19}>
        Avant · quatre actions, quatre styles
      </Eyebrow>
      <div style={{ marginTop: 26, display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', gap: 18 }}>
        <LinkLike style={{ color: '#1A66D9', textDecoration: 'underline' }}>Réserver</LinkLike>
        <LinkLike style={{ background: '#E7E7E7', color: '#555' }}>Prolonger</LinkLike>
        <LinkLike style={{ color: C.ink, fontWeight: 800 }}>Partager</LinkLike>
        <LinkLike style={{ background: C.rasp, color: '#fff' }}>Annuler la réservation</LinkLike>
      </div>
      <div style={{ marginTop: 22, fontSize: 21, lineHeight: 1.45, color: C.soft }}>Qu’est-ce qui est cliquable ? Lequel est le plus important ? Ici, c’est l’action destructrice qui crie.</div>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 980, top: 290, width: 820, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${C.green}`, padding: '30px 34px', ...dl(250) }}>
      <Eyebrow c={T.green.fg} size={19}>
        Après · un style par rôle
      </Eyebrow>
      <div style={{ marginTop: 26, display: 'flex', gap: 14, alignItems: 'center' }}>
        <LinkLike style={{ background: TL.green, color: '#fff', fontWeight: 700 }}>Réserver</LinkLike>
        <LinkLike style={{ boxShadow: `inset 0 0 0 2px ${TL.green}`, color: TL.green, fontWeight: 600 }}>Prolonger</LinkLike>
        <LinkLike style={{ boxShadow: `inset 0 0 0 2px ${TL.green}`, color: TL.green, fontWeight: 600 }}>Partager</LinkLike>
      </div>
      <div style={{ marginTop: 14 }}>
        <LinkLike style={{ color: '#B3261E', fontWeight: 600, paddingLeft: 0 }}>Annuler la réservation</LinkLike>
      </div>
      <div style={{ marginTop: 22, fontSize: 21, lineHeight: 1.45, color: C.soft }}>Une action principale, unique. Les secondaires se ressemblent. L’action risquée est distincte, mais discrète.</div>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 720, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
      <Card cls={A.in} tone="violet" icon="component" title="Même rôle, même style" style={dl(450)}>
        Tous les liens se ressemblent, tous les boutons secondaires aussi.
      </Card>
      <Card cls={A.in} tone="rasp" icon="target" title="Un seul élément différent" style={dl(550)}>
        L’effet d’isolement : l’œil va d’abord vers ce qui tranche.
      </Card>
      <Card cls={A.in} tone="blue" icon="code" title="Côté code" style={dl(650)}>
        Des variantes de composant (<code>primary</code>, <code>secondary</code>, <code>danger</code>), jamais du style à la main.
      </Card>
    </div>
  </Frame>
);

// ─── Four more principles ───────────────────────────────────────────────────
const GestaltCard = ({ title, ex, d, children }: { title: string; ex: ReactNode; d: number; children: ReactNode }) => (
  <div className={A.in} style={{ boxSizing: 'border-box', height: 560, background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '26px 28px', ...dl(d) }}>
    <div style={{ height: 200, borderRadius: 14, background: mix(C.violet, 6), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{children}</div>
    <div style={{ marginTop: 20, fontFamily: display, fontWeight: 800, fontSize: 29, color: C.ink }}>{title}</div>
    <div style={{ marginTop: 10, fontSize: 22, lineHeight: 1.45, color: C.soft }}>{ex}</div>
  </div>
);

const M2_MoreGestalt: Page = () => (
  <Frame mod={2}>
    <Title>Quatre autres principes, partout dans vos écrans</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 26 }}>
      <GestaltCard title="Région commune" d={100} ex="Ce qui partage un fond ou une bordure forme un groupe : la carte, le panneau, la section.">
        <svg width={300} height={160} viewBox="0 0 300 160">
          <rect x={10} y={20} width={130} height={120} rx={16} fill="#fff" stroke={C.violet} strokeWidth={3} />
          <rect x={160} y={20} width={130} height={120} rx={16} fill="#fff" stroke={C.violet} strokeWidth={3} />
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={45 + (i % 2) * 60 + (i > 1 ? 150 : 0)} cy={i % 2 ? 100 : 60} r={16} fill={C.violet} />
          ))}
        </svg>
      </GestaltCard>
      <GestaltCard title="Continuité" d={220} ex="L’œil suit les lignes et les alignements. Une carte coupée au bord invite à faire défiler.">
        <svg width={300} height={160} viewBox="0 0 300 160">
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={10 + i * 92} y={30} width={80} height={100} rx={12} fill={i === 3 ? mix(C.violet, 40) : C.violet} />
          ))}
          <rect x={290} y={0} width={10} height={160} fill={mix(C.violet, 6)} />
        </svg>
      </GestaltCard>
      <GestaltCard title="Clôture" d={340} ex="Nous complétons les formes incomplètes : une icône simplifiée reste lisible.">
        <svg width={300} height={160} viewBox="0 0 300 160">
          <circle cx={150} cy={80} r={58} fill="none" stroke={C.violet} strokeWidth={12} strokeDasharray="60 24" />
        </svg>
      </GestaltCard>
      <GestaltCard title="Figure et fond" d={460} ex="Ce qui se détache passe au premier plan : la fenêtre modale sur un fond assombri.">
        <svg width={300} height={160} viewBox="0 0 300 160">
          <rect x={20} y={10} width={260} height={140} rx={10} fill={mix(C.ink, 55)} />
          <rect x={70} y={40} width={160} height={80} rx={12} fill="#fff" />
          <rect x={90} y={60} width={90} height={10} rx={5} fill={C.violet} />
          <rect x={90} y={84} width={120} height={8} rx={4} fill={C.faint} />
        </svg>
      </GestaltCard>
    </div>
    <Callout cls={A.in} title="Bonus" tone="violet" icon="sparkles" size={23} style={{ position: 'absolute', left: 120, top: 820, width: 1680, ...dl(700) }}>
      Ces principes ont des cousins documentés pour les interfaces : les « lois de l’UX » (Fitts, Hick, Jakob…). Lien dans les ressources de fin de formation.
    </Callout>
  </Frame>
);

// ─── Exercise: name the principle ───────────────────────────────────────────
const GxFront = ({ icon, children }: { icon: IconName; children: ReactNode }) => (
  <>
    <IconTile name={icon} tone="violet" size={64} />
    <div style={{ marginTop: 18, fontSize: 24, lineHeight: 1.42, color: C.ink }}>{children}</div>
    <div style={{ marginTop: 14, fontFamily: display, fontWeight: 800, fontSize: 21, color: C.violet }}>Quel principe ?</div>
  </>
);
const GxBack = ({ title, children }: { title: string; children: ReactNode }) => (
  <>
    <Eyebrow c={T.green.fg}>Réponse</Eyebrow>
    <div style={{ marginTop: 10, fontFamily: display, fontWeight: 800, fontSize: 32, color: C.ink }}>{title}</div>
    <div style={{ marginTop: 12, fontSize: 22, lineHeight: 1.45, color: C.soft }}>{children}</div>
  </>
);

const M2_GestaltEx: Page = () => (
  <Frame mod={2} kind="exercice">
    <Title>Exercice · Quel principe est à l’œuvre ?</Title>
    <Lede>Votez à voix haute pour chaque carte, puis je la retourne.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, display: 'grid', gridTemplateColumns: 'repeat(4, 396px)', gap: 32 }}>
      <FlipCard cls={A.in} w={396} h={520} tone="violet" front={<GxFront icon="layout">Dans Bouquin, la couverture, le titre et la disponibilité d’un livre sont posés sur une même carte blanche.</GxFront>} back={<GxBack title="Région commune">La carte délimite un groupe : tout ce qui est dessus concerne le même livre.</GxBack>} />
      <FlipCard cls={cx(A.in)} style={dl(120)} w={396} h={520} tone="violet" front={<GxFront icon="arrow">La quatrième couverture des « Nouveautés » est coupée par le bord de l’écran.</GxFront>} back={<GxBack title="Continuité">La rangée se prolonge hors champ : on comprend qu’on peut faire défiler.</GxBack>} />
      <FlipCard cls={A.in} style={dl(240)} w={396} h={520} tone="violet" front={<GxFront icon="star">Dans la barre d’onglets, quatre icônes grises identiques… et l’onglet actif en vert.</GxFront>} back={<GxBack title="Similarité">Même style, même rôle : ce sont des onglets. Le vert isole l’onglet actif.</GxBack>} />
      <FlipCard cls={A.in} style={dl(360)} w={396} h={520} tone="violet" front={<GxFront icon="layers">Le choix du point de retrait s’ouvre en panneau, sur la fiche assombrie.</GxFront>} back={<GxBack title="Figure et fond">Le panneau passe au premier plan ; la fiche recule mais reste visible : on sait où l’on est.</GxBack>} />
    </div>
  </Frame>
);

// ─── Visual hierarchy ───────────────────────────────────────────────────────
const HierCard = ({ on }: { on: boolean }) => (
  <div style={{ width: 640, boxSizing: 'border-box', background: '#fff', borderRadius: 20, boxShadow: SHADOW, padding: 30, display: 'flex', gap: 26, transition: 'all 400ms' }}>
    <Cover fid="ui" w={130} h={190} t="L’Étranger" c1="#E9A23B" c2="#B5551E" />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: on ? 6 : 10 }}>
      <div style={{ fontSize: on ? 36 : 21, fontWeight: on ? 800 : 400, color: on ? TL.ink : '#666', fontFamily: on ? '"Georgia", serif' : body, transition: 'all 400ms' }}>L’Étranger</div>
      <div style={{ fontSize: on ? 20 : 21, color: on ? TL.soft : '#666', transition: 'all 400ms' }}>Albert Camus · 1942</div>
      <div style={{ fontSize: on ? 17 : 21, fontWeight: on ? 700 : 400, color: on ? TL.green : '#666', marginTop: on ? 8 : 0, transition: 'all 400ms' }}>{on ? '● Disponible · 2 exemplaires' : 'Disponible : 2 exemplaires'}</div>
      <div style={{ marginTop: 'auto', alignSelf: 'flex-start', padding: on ? '12px 26px' : '6px 10px', borderRadius: 12, background: on ? TL.green : 'transparent', color: on ? '#fff' : '#666', fontSize: on ? 20 : 21, fontWeight: on ? 700 : 400, transition: 'all 400ms' }}>Réserver</div>
    </div>
  </div>
);

const M2_Hierarchy: Page = () => {
  const [on, setOn] = useState(false);
  return (
    <Frame mod={2} kind="demo">
      <Title>La hiérarchie visuelle</Title>
      <Lede w={900}>Guider l’œil dans l’ordre d’importance : d’abord quoi, ensuite quoi faire.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 300, width: 860, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 18 }}>
        {(
          [
            ['type', 'Taille', 'Le plus grand se lit en premier'],
            ['bolt', 'Graisse', 'Le gras ressort du régulier'],
            ['contrast', 'Couleur, contraste', 'Le saturé et le foncé attirent'],
            ['frame', 'Espace', 'L’isolement met en valeur'],
            ['layout', 'Position', 'En haut à gauche, lu d’abord'],
            ['grid', 'Regroupement', 'Ce qui va ensemble se rapproche'],
          ] as [IconName, string, string][]
        ).map(([ic, t, s], i) => (
          <div key={t} className={A.left} style={{ display: 'flex', gap: 16, alignItems: 'center', background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '16px 18px', ...dl(100 + i * 90) }}>
            <IconTile name={ic} tone="violet" size={52} />
            <div>
              <div style={{ fontFamily: display, fontWeight: 800, fontSize: 23, color: C.ink }}>{t}</div>
              <div style={{ fontSize: 19, color: C.soft }}>{s}</div>
            </div>
          </div>
        ))}
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 1120, top: 300, width: 680, display: 'flex', flexDirection: 'column', gap: 26, ...dl(300) }}>
        <Toggle on={on} onChange={setOn} label={on ? 'Avec hiérarchie' : 'Sans hiérarchie : tout se vaut'} tone="violet" />
        <HierCard on={on} />
        <Callout title="Le test du plissement d’yeux" tone="yellow" icon="eye" size={22}>
          Plissez les yeux devant l’écran : ce qui reste visible, c’est ce que l’utilisateur verra en premier.
        </Callout>
      </div>
    </Frame>
  );
};

// ─── Reading patterns ───────────────────────────────────────────────────────
// Eye-path simulator: same page, with or without hierarchy; play the gaze.
type GazeScene = 'list' | 'home';
const GAZE: Record<GazeScene, { task: string; target: string; hier: [number, number][]; flat: [number, number][] }> = {
  list: {
    task: 'Trouver L’Étranger et voir s’il est disponible',
    target: 'la disponibilité de L’Étranger',
    hier: [
      [170, 38],
      [390, 38],
      [175, 142],
      [320, 142],
      [830, 146],
    ],
    flat: [
      [170, 38],
      [430, 42],
      [210, 70],
      [170, 142],
      [225, 172],
      [170, 246],
      [420, 272],
      [170, 350],
      [560, 150],
      [305, 180],
    ],
  },
  home: {
    task: 'Créer son compte lecteur',
    target: 'le bouton « Créer mon compte »',
    hier: [
      [80, 40],
      [780, 40],
      [240, 230],
      [660, 150],
      [810, 418],
    ],
    flat: [
      [80, 40],
      [520, 40],
      [780, 40],
      [240, 230],
      [640, 136],
      [640, 196],
      [240, 340],
      [780, 260],
      [560, 430],
      [800, 432],
    ],
  },
};

const GazeCanvas = ({ scene, hier }: { scene: GazeScene; hier: boolean }) => {
  if (scene === 'list') {
    const rows = [BOOKS[1], BOOKS[0], BOOKS[3], BOOKS[2]];
    return (
      <>
        {rows.map((r, i) => {
          const y = 18 + i * 104;
          return (
            <div key={r.t} style={{ position: 'absolute', left: 20, right: 20, top: y, height: 92, display: 'flex', alignItems: 'center', gap: 22, borderBottom: i < 3 ? `1.5px solid ${C.rule}` : 'none' }}>
              {hier ? <Cover fid="ui" w={58} h={84} t="" c1={r.c1} c2={r.c2} /> : <div style={{ width: 58, height: 84, borderRadius: 6, background: '#D9DDE3' }} />}
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: hier ? '"Georgia", serif' : body, fontSize: hier ? 27 : 18, fontWeight: hier ? 700 : 400, color: hier ? C.ink : C.muted }}>{r.t}</div>
                <div style={{ marginTop: 4, fontSize: hier ? 18 : 17, color: C.muted }}>
                  {r.a} · {r.y}
                  {hier ? '' : r.ok ? ' · disponible' : ' · indisponible'}
                </div>
              </div>
              {hier ? <span style={{ padding: '6px 16px', borderRadius: 99, fontWeight: 700, fontSize: 18, background: r.ok ? TL.greenSoft : '#F1E3E0', color: r.ok ? TL.green : '#9A3A22' }}>{r.ok ? '● Disponible' : 'Indisponible'}</span> : null}
            </div>
          );
        })}
      </>
    );
  }
  return (
    <>
      <div style={{ position: 'absolute', left: 30, top: 22, fontFamily: display, fontWeight: 800, fontSize: hier ? 32 : 20, color: hier ? TL.green : C.muted }}>Bouquin</div>
      <div style={{ position: 'absolute', right: 30, top: 30, display: 'flex', gap: 26, fontSize: 18, color: C.muted }}>
        <span>Catalogue</span>
        <span>Agenda</span>
        <span>Contact</span>
      </div>
      <div style={{ position: 'absolute', left: 30, top: 96, width: 420, height: 270, borderRadius: 14, background: hier ? 'linear-gradient(135deg, #E9A23B, #1F7A5A)' : '#D9DDE3' }} />
      <div style={{ position: 'absolute', left: 500, top: 100, width: 470 }}>
        <div style={{ fontFamily: display, fontWeight: hier ? 800 : 400, fontSize: hier ? 38 : 20, lineHeight: 1.15, color: hier ? C.ink : C.muted }}>Vos livres, réservés en deux gestes</div>
        <div style={{ marginTop: 14, fontSize: 18, lineHeight: 1.45, color: C.muted }}>Cherchez, réservez, récupérez à la médiathèque centrale ou à l’annexe Jaurès.</div>
      </div>
      {hier ? (
        <div style={{ position: 'absolute', left: 660, top: 386, width: 300, height: 64, borderRadius: 14, background: TL.green, color: '#fff', fontWeight: 700, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Créer mon compte</div>
      ) : (
        <div style={{ position: 'absolute', left: 700, top: 420, fontSize: 18, color: C.muted, textDecoration: 'underline' }}>Créer mon compte</div>
      )}
    </>
  );
};

const GazeSim = () => {
  const [scene, setScene] = useState<GazeScene>('list');
  const [hier, setHier] = useState(true);
  const [heat, setHeat] = useState(false);
  const [n, setN] = useState(0);
  const [playing, setPlaying] = useState(false);
  const pts = GAZE[scene][hier ? 'hier' : 'flat'];
  useEffect(() => {
    if (!playing) return;
    if (n >= pts.length) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setN((v) => v + 1), n === 0 ? 150 : 420);
    return () => clearTimeout(t);
  }, [playing, n, pts.length]);
  const restart = () => {
    setN(0);
    setPlaying(true);
  };
  const shown = pts.slice(0, n);
  const done = n >= pts.length;
  const secs = (pts.length * 0.3).toFixed(1).replace('.', ',');
  return (
    <>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 280, width: 1060, height: 640, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '22px 30px', ...dl(100) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 21, color: C.soft }}>
          <Icon name="target" size={26} color={modC(2)} />
          Tâche : <strong style={{ color: C.ink }}>{GAZE[scene].task}</strong>
        </div>
        <div style={{ position: 'relative', marginTop: 16, width: 1000, height: 540, borderRadius: 14, background: '#fff', boxShadow: `inset 0 0 0 2px ${C.rule}`, overflow: 'hidden' }}>
          <GazeCanvas scene={scene} hier={hier} />
          <svg width={1000} height={540} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <defs>
              <radialGradient id={`${P}-heat`}>
                <stop offset="0%" stopColor="#FF2A00" stopOpacity={0.55} />
                <stop offset="45%" stopColor="#FFC51C" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#FFC51C" stopOpacity={0} />
              </radialGradient>
            </defs>
            {heat ? shown.map(([x, y], i) => <circle key={`h${i}`} cx={x} cy={y} r={70} fill={`url(#${P}-heat)`} />) : null}
            {!heat && shown.length > 1 ? <polyline points={shown.map((p) => p.join(',')).join(' ')} fill="none" stroke={C.rasp} strokeWidth={3} strokeDasharray="8 7" opacity={0.75} /> : null}
            {!heat
              ? shown.map(([x, y], i) => {
                  const last = done && i === pts.length - 1;
                  return (
                    <g key={i}>
                      <circle cx={x} cy={y} r={last ? 30 : 22} fill={last ? C.green : C.rasp} fillOpacity={0.88} stroke="#fff" strokeWidth={3} />
                      <text x={x} y={y + 7} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={20} fill="#fff">
                        {last ? '✓' : i + 1}
                      </text>
                    </g>
                  );
                })
              : null}
          </svg>
        </div>
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 1230, top: 280, width: 570, display: 'flex', flexDirection: 'column', gap: 18, ...dl(250) }}>
        <Seg
          options={[
            ['list', 'Liste de résultats'],
            ['home', 'Page d’accueil'],
          ]}
          value={scene}
          onChange={(v) => {
            setScene(v);
            setN(0);
            setPlaying(false);
          }}
          tone="violet"
          size={20}
        />
        <Seg
          options={[
            ['h', 'Avec hiérarchie'],
            ['f', 'Sans hiérarchie'],
          ]}
          value={hier ? 'h' : 'f'}
          onChange={(v) => {
            setHier(v === 'h');
            setN(0);
            setPlaying(false);
          }}
          tone="violet"
          size={20}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <Btn icon="play" tone="rasp" size={22} onClick={restart}>
            Lancer le regard
          </Btn>
          <Toggle on={heat} onChange={setHeat} label="Carte de chaleur" tone="violet" size={20} />
        </div>
        <div style={{ background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '22px 26px' }}>
          <Eyebrow c={modFg(2)} size={18}>
            Résultat
          </Eyebrow>
          <div style={{ marginTop: 10, display: 'flex', alignItems: 'baseline', gap: 14 }}>
            <span style={{ fontFamily: display, fontWeight: 800, fontSize: 64, color: done ? (hier ? C.green : C.coral) : C.faint, transition: 'color 300ms ease' }}>{done ? pts.length : n}</span>
            <span style={{ fontSize: 22, color: C.soft }}>fixations{done ? ` · ≈ ${secs} s` : ''}</span>
          </div>
          <div style={{ marginTop: 6, minHeight: 60, fontSize: 20, lineHeight: 1.45, color: C.ink }}>
            {done ? (hier ? `Le regard va droit à ${GAZE[scene].target} : la hiérarchie fait le travail.` : `Le regard erre avant de trouver ${GAZE[scene].target} : il faut tout lire.`) : 'Lancez le regard, puis changez de version.'}
          </div>
        </div>
        <div style={{ fontSize: 17, lineHeight: 1.4, color: C.muted }}>Simulation pédagogique : parcours et durées illustratifs (≈ 0,3 s par fixation), inspirés des études d’oculométrie.</div>
      </div>
    </>
  );
};

const M2_Reading: Page = () => (
  <Frame mod={2}>
    <Title>Comment l’œil parcourt un écran</Title>
    <Lede>Sans repère, le regard balaie en F (pages denses) ou en Z (pages peu denses) : la hiérarchie le guide.</Lede>
    <GazeSim />
  </Frame>
);

// ─── Spacing system & grid ──────────────────────────────────────────────────
// A book card laid out with random spacings, or with the 8-point scale; the
// measurements can be shown like Figma's red redlines.
type SpaceSet = { p: number; g1: number; g2: number; g3: number; g4: number };
const SPACE_RANDOM: SpaceSet = { p: 13, g1: 19, g2: 3, g3: 11, g4: 21 };
const SPACE_SCALE: SpaceSet = { p: 24, g1: 16, g2: 4, g3: 8, g4: 24 };

const SpaceTag = ({ x, y, v, vert }: { x: number; y: number; v: number; vert?: boolean }) => {
  const ok = v % 4 === 0;
  return (
    <span style={{ position: 'absolute', left: x, top: y, transform: vert ? 'translate(6px, -50%)' : 'translate(-50%, -110%)', padding: '1px 7px', borderRadius: 6, background: ok ? C.green : C.coral, color: '#fff', fontFamily: mono, fontWeight: 700, fontSize: 14, whiteSpace: 'nowrap', zIndex: 3 }}>{v}</span>
  );
};

const SpacingLab = () => {
  const [mode, setMode] = useState<'r' | 's'>('r');
  const [show, setShow] = useState(true);
  const s = mode === 'r' ? SPACE_RANDOM : SPACE_SCALE;
  const W = 390;
  const tx = s.p + 90 + s.g1;
  const ay = s.p + 30 + s.g2;
  const by = ay + 24 + s.g3;
  const btnY = s.p + 130 + s.g4;
  const H = btnY + 48 + s.p;
  const tr = `all 450ms ${EASE}`;
  const bar = (st: CSSProperties) => <div style={{ position: 'absolute', background: 'rgba(242,72,34,.28)', transition: tr, zIndex: 2, ...st }} />;
  const distinct = new Set(Object.values(s)).size;
  const allOk = Object.values(s).every((v) => v % 4 === 0);
  return (
    <div className={A.in} style={{ position: 'absolute', left: 740, top: 290, width: 480, height: 620, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '24px 30px', ...dl(250) }}>
      <Eyebrow c={C.violet}>La même carte, deux méthodes</Eyebrow>
      <Seg
        options={[
          ['r', 'Au pixel près'],
          ['s', 'Échelle de 8'],
        ]}
        value={mode}
        onChange={setMode}
        tone="violet"
        size={19}
        style={{ marginTop: 14 }}
      />
      <div style={{ marginTop: 12 }}>
        <Toggle on={show} onChange={setShow} label="Afficher les mesures" tone="violet" size={19} />
      </div>
      <div style={{ position: 'relative', marginTop: 18, width: W, height: H, borderRadius: 14, background: '#fff', boxShadow: `0 0 0 2px ${C.rule}, 0 10px 24px -16px rgba(0,0,0,.4)`, transition: tr }}>
        <div style={{ position: 'absolute', left: s.p, top: s.p, transition: tr }}>
          <Cover fid="ui" w={90} h={130} t="L’Étranger" c1="#E9A23B" c2="#B5551E" />
        </div>
        <div style={{ position: 'absolute', left: tx, top: s.p, fontFamily: '"Georgia", serif', fontWeight: 700, fontSize: 24, lineHeight: '30px', color: C.ink, transition: tr }}>L’Étranger</div>
        <div style={{ position: 'absolute', left: tx + (mode === 'r' ? 3 : 0), top: ay, fontSize: 17, lineHeight: '24px', color: C.soft, transition: tr }}>Albert Camus · 1942</div>
        <div style={{ position: 'absolute', left: tx, top: by, height: 30, padding: '0 12px', borderRadius: 99, background: TL.greenSoft, color: TL.green, fontWeight: 700, fontSize: 15, display: 'flex', alignItems: 'center', transition: tr }}>● Disponible</div>
        <div style={{ position: 'absolute', left: s.p, top: btnY, width: W - 2 * s.p - (mode === 'r' ? 5 : 0), height: 48, borderRadius: 12, background: TL.green, color: '#fff', fontWeight: 700, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: tr }}>Réserver</div>
        {show ? (
          <>
            {bar({ left: 0, top: s.p + 50, width: s.p, height: 3 })}
            <SpaceTag x={s.p / 2} y={s.p + 48} v={s.p} />
            {bar({ left: W - 44, top: 0, width: 3, height: s.p })}
            <SpaceTag x={W - 43} y={s.p / 2} v={s.p} vert />
            {bar({ left: s.p + 90, top: s.p + 14, width: s.g1, height: 3 })}
            <SpaceTag x={s.p + 90 + s.g1 / 2} y={s.p + 12} v={s.g1} />
            {bar({ left: tx + 186, top: s.p + 30, width: 3, height: s.g2 })}
            <SpaceTag x={tx + 187} y={s.p + 30 + s.g2 / 2 - 6} v={s.g2} vert />
            {bar({ left: tx + 186, top: ay + 24, width: 3, height: s.g3 })}
            <SpaceTag x={tx + 187} y={ay + 24 + s.g3 / 2 + 8} v={s.g3} vert />
            {bar({ left: s.p + 40, top: s.p + 130, width: 3, height: s.g4 })}
            <SpaceTag x={s.p + 41} y={s.p + 130 + s.g4 / 2} v={s.g4} vert />
          </>
        ) : null}
      </div>
      <div key={mode} className={A.fade} style={{ position: 'absolute', left: 30, right: 30, bottom: 22, padding: '12px 16px', borderRadius: 12, background: allOk ? T.green.bg : T.coral.bg, fontSize: 19, lineHeight: 1.4, color: C.ink }}>
        <strong style={{ color: allOk ? T.green.fg : T.coral.fg }}>{allOk ? `${distinct} valeurs, toutes dans l’échelle.` : `${distinct} valeurs différentes, aucune règle.`}</strong> {allOk ? 'Les écarts se répètent : la carte paraît « nette ».' : 'Personne ne peut les deviner, ni les réutiliser.'}
      </div>
    </div>
  );
};

const M2_Spacing: Page = () => (
  <Frame mod={2}>
    <Title>Espacer avec un système : la grille de 8</Title>
    <Lede>Des espacements choisis dans une échelle, pas au pixel près : cohérence garantie et décisions plus rapides.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 300, width: 560, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '26px 30px', ...dl(100) }}>
      <Eyebrow c={C.violet}>L’échelle (multiples de 4 et 8)</Eyebrow>
      <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {[4, 8, 12, 16, 24, 32, 48, 64].map((v, i) => (
          <div key={v} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ width: 70, fontFamily: mono, fontSize: 20, color: C.muted }}>{v} px</span>
            <span className={A.grow} style={{ height: 22, width: v * 5, borderRadius: 4, background: mix(C.violet, 30 + i * 9), ...dl(200 + i * 70) }} />
          </div>
        ))}
      </div>
    </div>
    <SpacingLab />
    <div style={{ position: 'absolute', left: 1270, top: 300, width: 530, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <Code cls={A.right} title="Des tokens d’espacement" size={21} style={dl(400)}>
        :root {'{'}
        {'\n'}  --space-1: <Jn>4px</Jn>;
        {'\n'}  --space-2: <Jn>8px</Jn>;
        {'\n'}  --space-3: <Jn>16px</Jn>;
        {'\n'}  --space-4: <Jn>24px</Jn>;
        {'\n'}  --space-5: <Jn>32px</Jn>;
        {'\n'}
        {'}'}
        {'\n'}.card {'{'} padding: var(--space-4); {'}'}
      </Code>
      <Callout cls={A.right} title="Pourquoi 8 ?" tone="yellow" size={22} style={dl(550)}>
        Il se divise bien (4, 2) et tombe juste sur la plupart des écrans. Grilles : 4 colonnes sur mobile, 12 sur ordinateur, gouttières de 16 ou 24.
      </Callout>
    </div>
  </Frame>
);

// ─── Exercise: rank by importance ───────────────────────────────────────────
const M2_HierEx: Page = () => (
  <Frame mod={2} kind="exercice" beats={1}>
    <Title>Exercice · Par ordre d’importance</Title>
    <Lede w={1000}>Fiche d’un livre dans Bouquin : dites-moi dans quel ordre l’œil doit voir ces cinq éléments. Je les place.</Lede>
    {[1, 2, 3, 4, 5].map((n) => (
      <div key={n} className={A.in} style={{ position: 'absolute', left: 120, top: 300 + (n - 1) * 116, width: 560, height: 96, boxSizing: 'border-box', borderRadius: 16, boxShadow: `inset 0 0 0 2.5px ${C.rule}`, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 22px', ...dl(n * 80) }}>
        <Num n={n} tone="violet" size={48} />
      </div>
    ))}
    {['Résumé du livre', 'Bouton « Réserver »', 'Nom de l’auteur', 'Titre du livre', 'Disponibilité'].map((t, i) => (
      <Drag key={t} x={760} y={316 + i * 116} w={420} tone="violet" size={24}>
        {t}
      </Drag>
    ))}
    <div className={b.on(1)} style={{ position: 'absolute', left: 1260, top: 300, width: 540, boxSizing: 'border-box', background: T.green.bg, borderRadius: 'var(--osd-radius)', boxShadow: `inset 0 0 0 2.5px ${C.green}`, padding: '26px 30px' }}>
      <Eyebrow c={T.green.fg}>Une proposition</Eyebrow>
      <ol style={{ margin: '14px 0 0', paddingLeft: 28, fontSize: 23, lineHeight: 1.55, color: C.ink }}>
        <li>
          <strong>Titre</strong> (avec la couverture) : « suis-je au bon endroit ? »
        </li>
        <li>
          <strong>Disponibilité</strong> : la réponse à la vraie question
        </li>
        <li>
          <strong>Réserver</strong> : l’action principale, très visible
        </li>
        <li>
          <strong>Auteur</strong> : confirme le bon livre
        </li>
        <li>
          <strong>Résumé</strong> : pour qui veut en savoir plus
        </li>
      </ol>
      <div style={{ marginTop: 14, fontSize: 20, lineHeight: 1.45, color: C.soft }}>D’autres ordres se défendent : l’important est d’en avoir un, assumé.</div>
    </div>
  </Frame>
);

// ─── Typography basics ──────────────────────────────────────────────────────
const FontCard = ({ name, fam, sample, use, d }: { name: string; fam: string; sample: string; use: string; d: number }) => (
  <div className={A.in} style={{ background: C.card, borderRadius: 18, boxShadow: SHADOW_SM, padding: '20px 24px', ...dl(d) }}>
    <div style={{ fontFamily: fam, fontSize: 46, lineHeight: 1.1, color: C.ink }}>{sample}</div>
    <div style={{ marginTop: 8, fontFamily: display, fontWeight: 800, fontSize: 21, color: C.violet }}>{name}</div>
    <div style={{ fontSize: 19, color: C.soft }}>{use}</div>
  </div>
);

const M2_TypoBasics: Page = () => (
  <Frame mod={2}>
    <Title>La typographie : choisir et combiner</Title>
    <Lede>95 % du contenu d’une interface est du texte. La typographie, c’est l’essentiel de l’UI.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 290, width: 760, height: 330, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, ...dl(100) }}>
      <svg width={760} height={330} viewBox="0 0 760 330">
        {[
          [88, 'ascendante', C.faint],
          [148, 'hauteur d’x', C.rasp],
          [240, 'ligne de base', C.violet],
          [292, 'descendante', C.faint],
        ].map(([y, l, c]) => (
          <g key={l as string}>
            <line x1={30} x2={730} y1={y as number} y2={y as number} stroke={c as string} strokeWidth={2} strokeDasharray={l === 'ligne de base' ? '0' : '8 8'} />
            <text x={730} y={(y as number) - 8} textAnchor="end" style={{ fontFamily: 'var(--osd-font-body)', fontSize: 18, fill: c as string }}>
              {l as string}
            </text>
          </g>
        ))}
        <text x={40} y={240} style={{ fontFamily: 'var(--osd-font-body)', fontWeight: 600, fontSize: 210, fill: C.ink }}>
          Hxg
        </text>
      </svg>
    </div>
    <div style={{ position: 'absolute', left: 940, top: 290, width: 860, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
      <FontCard name="Sans empattement" fam={body} sample="Aa Open Sans" use="Interfaces, texte courant à l’écran" d={200} />
      <FontCard name="Avec empattement (serif)" fam='"Georgia", serif' sample="Aa Georgia" use="Titres éditoriaux, lecture longue" d={300} />
      <FontCard name="Chasse fixe (mono)" fam={mono} sample="Aa Mono" use="Code, chiffres alignés" d={400} />
      <FontCard name="Display" fam={display} sample="Aa Montserrat" use="Grands titres, marque" d={500} />
    </div>
    <div style={{ position: 'absolute', left: 120, top: 670, width: 760, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Bullet tone="violet" size={25} cls={A.in} style={dl(600)}>
        <strong>Deux familles au plus</strong> : une pour les titres, une pour le texte (ou une seule, en plusieurs graisses).
      </Bullet>
      <Bullet tone="violet" size={25} cls={A.in} style={dl(700)}>
        <strong>Une grande hauteur d’x</strong> se lit mieux en petit, à l’écran.
      </Bullet>
      <Bullet tone="violet" size={25} cls={A.in} style={dl(800)}>
        <strong>Police système</strong> = 0 ko à charger ; une police web : <code>font-display: swap</code>.
      </Bullet>
    </div>
  </Frame>
);

// ─── Type scale (interactive) ───────────────────────────────────────────────
const RATIOS: [number, string][] = [
  [1.125, 'Seconde majeure'],
  [1.2, 'Tierce mineure'],
  [1.25, 'Tierce majeure'],
  [1.333, 'Quarte juste'],
  [1.5, 'Quinte juste'],
  [1.618, 'Nombre d’or'],
];

const TypeScale = () => {
  const [ri, setRi] = useState(2);
  const [base, setBase] = useState(16);
  const [r, rn] = RATIOS[ri];
  const steps: [string, number][] = [
    ['h1', 4],
    ['h2', 3],
    ['h3', 2],
    ['h4', 1],
    ['corps', 0],
    ['petit', -1],
  ];
  return (
    <>
      <div style={{ position: 'absolute', left: 120, top: 290, width: 640, display: 'flex', flexDirection: 'column', gap: 26 }}>
        <div>
          <Eyebrow c={C.violet}>Rapport · {String(r).replace('.', ',')} · {rn}</Eyebrow>
          <div style={{ marginTop: 14 }}>
            <Range value={ri} onChange={setRi} min={0} max={5} w={600} tone="violet" />
          </div>
        </div>
        <div>
          <Eyebrow c={C.violet}>Taille de base · {base} px</Eyebrow>
          <div style={{ marginTop: 14 }}>
            <Range value={base} onChange={setBase} min={14} max={20} w={600} tone="violet" />
          </div>
        </div>
        <Code title="Généré pour votre CSS" size={20}>
          {steps.map(([n, e]) => (
            <Fragment key={n}>
              --fs-{n === 'corps' ? 'body' : n === 'petit' ? 'small' : n}: <Jn>{(r ** e).toFixed(3).replace(/\.?0+$/, '')}rem</Jn>;{'\n'}
            </Fragment>
          ))}
        </Code>
      </div>
      <div style={{ position: 'absolute', left: 840, top: 290, width: 960, height: 640, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '20px 34px', overflow: 'hidden' }}>
        {steps.map(([n, e]) => {
          const px = base * r ** e;
          return (
            <div key={n} style={{ display: 'flex', alignItems: 'baseline', gap: 20, borderBottom: `1.5px solid ${C.rule}`, padding: '8px 0' }}>
              <span style={{ width: 120, flex: 'none', fontFamily: mono, fontSize: 18, color: C.muted }}>
                {n} · {Math.round(px)}
              </span>
              <span style={{ fontFamily: display, fontWeight: e > 0 ? 800 : 400, fontSize: px * 1.5, lineHeight: 1.12, color: C.ink, whiteSpace: 'nowrap', transition: `font-size 300ms ${EASE}` }}>{e > 0 ? 'Le Petit Prince' : 'Disponible à l’annexe Jaurès'}</span>
            </div>
          );
        })}
      </div>
    </>
  );
};

const M2_TypoScale: Page = () => (
  <Frame mod={2} kind="demo">
    <Title>Une échelle typographique, pas des tailles au hasard</Title>
    <Lede>Chaque niveau = le précédent × un rapport. Faites glisser : 6 tailles cohérentes, prêtes pour le code.</Lede>
    <TypeScale />
  </Frame>
);

// ─── Readability (interactive line length) ─────────────────────────────────
const Readable = () => {
  const [w, setW] = useState(620);
  const [lh, setLh] = useState(15);
  const cpl = Math.round(w / (24 * 0.52));
  const ok = cpl >= 45 && cpl <= 75;
  return (
    <>
      <div style={{ position: 'absolute', left: 120, top: 290, width: 1080, height: 600, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '28px 34px', overflow: 'hidden' }}>
        <p style={{ margin: 0, width: w, fontSize: 24, lineHeight: lh / 10, color: C.ink, transition: `width 200ms ${EASE}` }}>
          Meursault apprend la mort de sa mère par un télégramme. Il se rend à l’asile, veille le corps sans pleurer, boit un café au lait et fume une cigarette. Le lendemain, il retrouve Marie à la plage. Ce roman bref, publié en 1942, est l’un des plus empruntés de la médiathèque de Val-d’Orme.
        </p>
      </div>
      <div style={{ position: 'absolute', left: 1260, top: 290, width: 540, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div>
          <Eyebrow c={C.violet}>Largeur de colonne</Eyebrow>
          <div style={{ marginTop: 12 }}>
            <Range value={w} onChange={setW} min={300} max={1010} w={520} tone="violet" />
          </div>
          <div style={{ marginTop: 10, fontFamily: display, fontWeight: 800, fontSize: 40, color: ok ? C.green : C.coral }}>≈ {cpl} caractères / ligne</div>
        </div>
        <div>
          <Eyebrow c={C.violet}>Interligne · {String(lh / 10).replace('.', ',')}</Eyebrow>
          <div style={{ marginTop: 12 }}>
            <Range value={lh} onChange={setLh} min={10} max={22} w={520} tone="violet" />
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 22, lineHeight: 1.4, color: C.ink }}>
          <Bullet tone="green" size={22}>45 à 75 caractères par ligne</Bullet>
          <Bullet tone="green" size={22}>Interligne de 1,4 à 1,6 pour le texte courant</Bullet>
          <Bullet tone="green" size={22}>16 px minimum pour le corps sur mobile</Bullet>
          <Bullet tone="green" size={22}>Aligné à gauche, jamais justifié à l’écran</Bullet>
        </div>
      </div>
    </>
  );
};

const M2_Readability: Page = () => (
  <Frame mod={2} kind="demo">
    <Title>La lisibilité se règle en CSS</Title>
    <Lede>Trop long, l’œil se perd au retour à la ligne ; trop court, la lecture hache. Essayez.</Lede>
    <Readable />
    <Code cls={A.fade} size={20} style={{ position: 'absolute', left: 120, top: 912, padding: '10px 20px', ...dl(400) }}>
      p {'{'} max-width: <Jn>65ch</Jn>; line-height: <Jn>1.5</Jn>; {'}'}
    </Code>
  </Frame>
);

// ─── Colour: roles, harmonies, 60-30-10 ─────────────────────────────────────
const Wheel = ({ marks }: { marks: number[] }) => (
  <svg width={260} height={260} viewBox="-130 -130 260 260">
    {Array.from({ length: 12 }, (_, i) => {
      const a0 = ((i * 30 - 105) * Math.PI) / 180;
      const a1 = (((i + 1) * 30 - 105) * Math.PI) / 180;
      const p = (a: number, r: number) => `${Math.cos(a) * r} ${Math.sin(a) * r}`;
      return <path key={i} d={`M ${p(a0, 60)} L ${p(a0, 120)} A 120 120 0 0 1 ${p(a1, 120)} L ${p(a1, 60)} A 60 60 0 0 0 ${p(a0, 60)}`} fill={`hsl(${i * 30} 70% 55%)`} />;
    })}
    {marks.map((h) => {
      const a = ((h - 90) * Math.PI) / 180;
      return <circle key={h} cx={Math.cos(a) * 90} cy={Math.sin(a) * 90} r={17} fill="none" stroke="#fff" strokeWidth={6} style={{ filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.4))' }} />;
    })}
  </svg>
);

const Harmony = ({ hues, light, note }: { hues: number[]; light?: boolean; note: string }) => (
  <div style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
    <Wheel marks={hues} />
    <div style={{ flex: 1 }}>
      <div style={{ display: 'flex', gap: 10 }}>
        {(light ? [25, 35, 48, 62, 78] : hues).map((v, i) => (
          <span key={i} style={{ width: 70, height: 70, borderRadius: 14, background: light ? `hsl(150 45% ${v}%)` : `hsl(${v} 62% 42%)` }} />
        ))}
      </div>
      <div style={{ marginTop: 16, fontSize: 21, lineHeight: 1.45, color: C.soft }}>{note}</div>
    </div>
  </div>
);

const M2_Color: Page = () => (
  <Frame mod={2}>
    <Title>La couleur : des rôles avant des goûts</Title>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 220, width: 760, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '24px 30px', ...dl(100) }}>
      <Eyebrow c={C.violet}>La palette de Bouquin, par rôle</Eyebrow>
      <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
        {[
          [TL.green, 'Primaire', 'Actions, marque'],
          [TL.sun, 'Secondaire', 'Accents, nouveautés'],
          [TL.ink, 'Texte', 'Titres et corps'],
          [TL.bg, 'Fond', 'Surfaces'],
          ['#2E7D32', 'Succès', 'Disponible'],
          ['#B3261E', 'Erreur', 'Échec, alerte'],
        ].map(([c, n, u]) => (
          <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ width: 54, height: 54, borderRadius: 12, background: c, boxShadow: `inset 0 0 0 1.5px ${C.rule}`, flex: 'none' }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 21, color: C.ink }}>{n}</div>
              <div style={{ fontSize: 18, color: C.muted }}>
                {u} · <span style={{ fontFamily: mono }}>{c}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 640, width: 760, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '22px 30px', ...dl(250) }}>
      <Eyebrow c={C.violet}>La règle 60 · 30 · 10</Eyebrow>
      <div style={{ marginTop: 14, display: 'flex', height: 64, borderRadius: 12, overflow: 'hidden' }}>
        <div className={A.grow} style={{ flex: 60, background: TL.bg, boxShadow: `inset 0 0 0 1.5px ${C.rule}`, ...dl(400) }} />
        <div className={A.grow} style={{ flex: 30, background: TL.ink, ...dl(550) }} />
        <div className={A.grow} style={{ flex: 10, background: TL.green, ...dl(700) }} />
      </div>
      <div style={{ marginTop: 10, fontSize: 20, color: C.soft }}>60 % dominante neutre · 30 % secondaire · 10 % d’accent pour l’action</div>
    </div>
    <Tabs initial="Complémentaire" cls={A.right} style={{ position: 'absolute', left: 940, top: 220, width: 860, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '24px 30px', ...dl(300) }}>
      <Eyebrow c={C.violet}>Les harmonies du cercle chromatique</Eyebrow>
      <div style={{ marginTop: 14, display: 'flex', gap: 10 }}>
        {['Complémentaire', 'Analogue', 'Triadique', 'Monochrome'].map((t) => (
          <TabBtn key={t} id={t} tone="violet" />
        ))}
      </div>
      <div style={{ marginTop: 24 }}>
        <TabPane id="Complémentaire">
          <Harmony hues={[150, 330]} note="Opposées sur le cercle : contraste maximal. Une couleur domine, l’autre souligne une action rare." />
        </TabPane>
        <TabPane id="Analogue">
          <Harmony hues={[120, 150, 180]} note="Voisines : harmonie calme et naturelle. Prévoir un accent distinct pour les actions." />
        </TabPane>
        <TabPane id="Triadique">
          <Harmony hues={[150, 270, 30]} note="Trois teintes équidistantes : vivant, à doser (règle 60-30-10)." />
        </TabPane>
        <TabPane id="Monochrome">
          <Harmony hues={[150]} light note="Une seule teinte, plusieurs clartés : sobre, idéal pour les états (survol, actif, désactivé)." />
        </TabPane>
      </div>
      <div style={{ marginTop: 22, fontSize: 20, color: C.muted }}>Outils : la palette générée par votre design system, ou un générateur de palettes en ligne.</div>
    </Tabs>
  </Frame>
);

// ─── Contrast (interactive WCAG checker) ────────────────────────────────────
const hslRgb = (h: number, s: number, l: number) => {
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const kk = (n + h / 30) % 12;
    return l - a * Math.max(-1, Math.min(kk - 3, 9 - kk, 1));
  };
  return [f(0), f(8), f(4)].map((x) => Math.round(x * 255));
};
const relLum = ([r, g, bb]: number[]) => {
  const f = (c: number) => {
    const x = c / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(bb);
};

const ContrastLab = () => {
  const [l, setL] = useState(62);
  const rgb = hslRgb(220, 0.1, l / 100);
  const ratio = (1 + 0.05) / (relLum(rgb) + 0.05);
  const col = `rgb(${rgb.join(',')})`;
  const Badge = ({ ok, children }: { ok: boolean; children: ReactNode }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', borderRadius: 14, background: ok ? T.green.bg : T.coral.bg, color: ok ? T.green.fg : T.coral.fg, fontSize: 22, fontWeight: 600 }}>
      <Icon name={ok ? 'check' : 'x'} size={26} sw={3} /> {children}
    </div>
  );
  return (
    <>
      <div style={{ position: 'absolute', left: 120, top: 290, width: 980, height: 620, boxSizing: 'border-box', background: '#fff', borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '34px 40px' }}>
        <div style={{ fontSize: 18, color: col }}>Texte normal · 16 px</div>
        <div style={{ marginTop: 6, fontSize: 16 * 1.5, color: col, lineHeight: 1.5 }}>Retour prévu le jeudi 12 décembre. Vous pouvez prolonger une fois votre prêt.</div>
        <div style={{ marginTop: 34, fontSize: 18, color: col }}>Grand texte · 24 px</div>
        <div style={{ marginTop: 6, fontFamily: display, fontWeight: 800, fontSize: 24 * 1.5, color: col }}>Mes prêts en cours</div>
        <div style={{ marginTop: 40 }}>
          <Eyebrow c={C.violet}>Clarté du gris</Eyebrow>
          <div style={{ marginTop: 12 }}>
            <Range value={l} onChange={setL} min={0} max={85} w={900} tone="violet" />
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 1160, top: 290, width: 640, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 96, lineHeight: 1, color: C.ink }}>
          {ratio.toFixed(1).replace('.', ',')}
          <span style={{ fontSize: 48, color: C.muted }}> : 1</span>
        </div>
        <div style={{ fontFamily: mono, fontSize: 20, color: C.muted }}>
          {col} sur #FFFFFF
        </div>
        <Badge ok={ratio >= 4.5}>AA texte normal · 4,5 : 1</Badge>
        <Badge ok={ratio >= 3}>AA grand texte et composants · 3 : 1</Badge>
        <Badge ok={ratio >= 7}>AAA texte normal · 7 : 1</Badge>
        <div style={{ fontSize: 19, lineHeight: 1.4, color: C.muted }}>Grand texte : 24 px, ou 18,66 px en gras (WCAG 2.2).</div>
      </div>
    </>
  );
};

const M2_Contrast: Page = () => (
  <Frame mod={2} kind="demo">
    <Title>Le contraste : une règle mesurable (WCAG 2.2)</Title>
    <Lede>Le gris clair « élégant » est le défaut d’accessibilité le plus répandu. Le calcul est automatique : vérifiez-le.</Lede>
    <ContrastLab />
  </Frame>
);

// ─── Never colour alone ─────────────────────────────────────────────────────
const ErrField = ({ good }: { good: boolean }) => (
  <div>
    <div style={{ fontSize: 21, fontWeight: 600, color: C.soft, marginBottom: 8 }}>Numéro de carte de lecteur</div>
    <div style={{ height: 54, borderRadius: 10, boxShadow: `inset 0 0 0 2.5px #D32F2F`, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 16px', fontSize: 22, color: C.ink, gap: 10 }}>
      {good ? <Icon name="alert" size={24} color="#D32F2F" /> : null}
      12 34 5
    </div>
    {good ? <div style={{ marginTop: 8, fontSize: 20, color: '#B3261E', fontWeight: 600 }}>Il manque 3 chiffres : le numéro en compte 8.</div> : null}
  </div>
);

const M2_ColorOnly: Page = () => {
  const [gray, setGray] = useState(false);
  return (
    <Frame mod={2} kind="demo">
      <Title>Jamais la couleur seule</Title>
      <Lede>Environ 8 % des hommes et 0,5 % des femmes perçoivent mal certaines couleurs (WCAG 1.4.1).</Lede>
      <div style={{ position: 'absolute', left: 120, top: 290, width: 1100, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 30, filter: gray ? 'grayscale(1)' : 'none', transition: 'filter 500ms' }}>
        {[false, true].map((g) => (
          <div key={String(g)} className={A.in} style={{ background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '26px 30px', height: 300, boxSizing: 'border-box', ...dl(g ? 250 : 100) }}>
            <Eyebrow c={g ? T.green.fg : T.coral.fg} size={19}>
              {g ? 'Après · couleur + icône + texte' : 'Avant · une bordure rouge'}
            </Eyebrow>
            <div style={{ marginTop: 20 }}>
              <ErrField good={g} />
            </div>
          </div>
        ))}
      </div>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 640, ...dl(400) }}>
        <Toggle on={gray} onChange={setGray} label="Voir en niveaux de gris" tone="violet" />
      </div>
      <div style={{ position: 'absolute', left: 1300, top: 290, width: 500, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Card cls={A.right} tone="violet" icon="eye" title="Doubler le signal" style={dl(300)}>
          Une couleur, plus une icône, un texte, un soulignement ou un motif.
        </Card>
        <Card cls={A.right} tone="rasp" icon="chat" title="Dire quoi faire" style={dl(450)}>
          Le message explique comment corriger, à côté du champ, pas en haut de page.
        </Card>
      </div>
      <Callout cls={A.in} title="Côté code" tone="blue" icon="code" size={23} style={{ position: 'absolute', left: 120, top: 760, width: 1100, ...dl(600) }}>
        <code>aria-invalid="true"</code> et <code>aria-describedby</code> relient le message au champ : un lecteur d’écran l’annonce aussi.
      </Callout>
    </Frame>
  );
};

// ─── Critique: spot the faults ──────────────────────────────────────────────
const M2_Critique: Page = () => (
  <Frame mod={2} kind="exercice">
    <Title>Exercice · Critiquez cette carte</Title>
    <Lede w={900}>Six principes du module sont malmenés ici. Lesquels ? Annoncez-les : je révèle.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 330, width: 900, height: 520, boxSizing: 'border-box', background: '#fff', borderRadius: 6, boxShadow: SHADOW, padding: 34, ...dl(150) }}>
      <div style={{ display: 'flex', gap: 30 }}>
        <div style={{ marginTop: 26 }}>
          <Cover fid="ui" w={170} h={250} t="La Peste" c1="#4D6B8A" c2="#22344A" />
        </div>
        <div>
          <div style={{ fontFamily: '"Comic Sans MS", cursive', fontSize: 30, color: '#222' }}>La Peste</div>
          <div style={{ fontFamily: '"Times New Roman", serif', fontSize: 30, color: '#222', marginTop: 4 }}>Albert Camus</div>
          <div style={{ fontFamily: '"Courier New", monospace', fontSize: 19, color: '#C8C8C8', marginTop: 18, width: 520, lineHeight: 1.5 }}>Oran, années 1940. Une épidémie de peste frappe la ville, qui est mise en quarantaine.</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 20 }}>
            <span style={{ width: 22, height: 22, borderRadius: 99, background: '#E53935' }} />
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', right: 34, bottom: 34, fontFamily: 'Impact, sans-serif', fontSize: 26, padding: '10px 22px', background: '#E0E0E0', color: '#9E9E9E' }}>RÉSERVER</div>
    </div>
    <Hint cls={A.fade} style={{ position: 'absolute', left: 120, top: 880, width: 900, ...dl(500) }}>
      Vous annoncez le principe, puis j’ouvre la pastille correspondante
    </Hint>
    <HotspotBoard x={1070} y={330} w={730} cols={2} gap={12} title="Les six défauts" intro={<Hint>Cliquez les pastilles 1 à 6 sur la carte : chaque défaut s’explique ici, avec le principe en jeu.</Hint>}>
      <Hotspot n={1} x={330} y={402} title="Trop de polices" tag="Typographie">
        Quatre familles sur une carte : aucune cohérence. Deux au plus.
      </Hotspot>
      <Hotspot n={2} x={600} y={424} title="Pas de hiérarchie" tag="Hiérarchie visuelle">
        Le titre et l’auteur ont la même taille et la même graisse.
      </Hotspot>
      <Hotspot n={3} x={960} y={540} title="Contraste insuffisant" tag="Contraste">
        Gris très clair sur blanc : environ 1,7 : 1, loin des 4,5 : 1 exigés.
      </Hotspot>
      <Hotspot n={4} x={440} y={626} title="La couleur seule" tag="Couleur seule">
        Un point rouge : « indisponible » ? « nouveau » ? Il faut un texte.
      </Hotspot>
      <Hotspot n={5} x={830} y={790} title="L’action se perd" tag="Action principale">
        Le bouton principal est gris (il a l’air désactivé), loin du contenu, dans une police criarde.
      </Hotspot>
      <Hotspot n={6} x={180} y={380} title="Alignements cassés" tag="Gestalt · alignement">
        La couverture et le texte ne partent pas de la même ligne : la grille n’est pas respectée.
      </Hotspot>
    </HotspotBoard>
  </Frame>
);

// ─── QCM ────────────────────────────────────────────────────────────────────
const M2_Qcm1: Page = () => (
  <QcmPage
    mod={2}
    n={2}
    title="Proximité"
    q="Dans un formulaire, chaque libellé est à égale distance du champ au-dessus et du champ en dessous. Quel principe est malmené ?"
    explain="La proximité crée les groupes : un libellé doit être nettement plus proche de son champ que du champ voisin (espace interne < espace externe)."
  >
    <Opt ok why="Oui : à distance égale, l’œil ne sait pas à quel champ rattacher le libellé. Réduire l’espace libellé–champ, augmenter l’espace entre groupes.">La proximité</Opt>
    <Opt why="Piège ! La similarité concerne l’apparence (même style, même rôle). Ici les libellés se ressemblent très bien : c’est leur position qui pose problème.">La similarité</Opt>
    <Opt why="Piège ! La clôture, c’est compléter une forme incomplète. Aucun rapport avec l’espacement.">La clôture</Opt>
    <Opt why="Piège ! Figure et fond : ce qui se détache au premier plan (une modale). Le formulaire n’a pas ce problème.">Figure et fond</Opt>
  </QcmPage>
);

const M2_Qcm2: Page = () => (
  <QcmPage
    mod={2}
    n={3}
    title="Contraste"
    q="Un texte gris de 16 px sur fond blanc a un contraste de 3,2 : 1. Que dit le WCAG 2.2, niveau AA ?"
    explain="Texte normal : 4,5 : 1 minimum. Le seuil de 3 : 1 ne vaut que pour le grand texte (24 px, ou 18,66 px gras) et les composants graphiques. Un outil le calcule pour vous."
  >
    <Opt why="Piège ! 3 : 1 suffit pour le grand texte et les composants graphiques, pas pour le texte courant de 16 px.">Conforme : 3 : 1 suffit pour tout texte</Opt>
    <Opt why="Piège ! Le gras n’abaisse le seuil qu’à partir de 18,66 px (14 pt). À 16 px gras, il faut toujours 4,5 : 1.">Conforme s’il est en gras</Opt>
    <Opt why="Piège ! Une icône aide à ne pas dépendre de la couleur (critère 1.4.1), mais ne corrige pas un texte peu lisible (1.4.3).">Non conforme, sauf si l’on ajoute une icône</Opt>
    <Opt ok why="Oui : 4,5 : 1 pour le texte normal. Foncez le gris (environ #767676 sur blanc est la limite).">Non conforme : il faut 4,5 : 1 pour ce texte</Opt>
  </QcmPage>
);

const M2_Synth: Page = () => (
  <SynthPage
    mod={2}
    title="Module 2 · Ce qu’il faut retenir"
    poste={
      <>
        Passez l’écran principal de votre appli au contrôleur de contraste de votre navigateur (outils de développement → Accessibilité) et notez trois corrections possibles.
      </>
    }
  >
    <SynthRow n={1} tone="violet" d={100}>
      <strong>Gestalt</strong> : l’espacement, la similarité et les régions créent les groupes avant toute lecture.
    </SynthRow>
    <SynthRow n={2} tone="violet" d={220}>
      <strong>Hiérarchie</strong> : taille, graisse, contraste, espace et position disent quoi voir en premier.
    </SynthRow>
    <SynthRow n={3} tone="violet" d={340}>
      <strong>Typographie</strong> : deux familles au plus, une échelle, 45 à 75 caractères par ligne.
    </SynthRow>
    <SynthRow n={4} tone="violet" d={460}>
      <strong>Couleur</strong> : des rôles, 4,5 : 1 pour le texte, jamais la couleur seule.
    </SynthRow>
    <SynthRow n={5} tone="violet" d={580}>
      Tout cela devient des <strong>tokens</strong> : espacements, tailles, couleurs.
    </SynthRow>
  </SynthPage>
);

// ═══ 30-m3 ═════════════════════════════════════════════════════════════

// ═══ Module 3 · Outils de design (13:30–14:45) ══════════════════════════════

const M3_Section: Page = () => (
  <Section n={3} title="Outils de design" sub="Figma, Sketch, Adobe XD : où en sont-ils ? Puis prise en main de Figma, avec des concepts que vous connaissez déjà." dur="1 h 15">
    <SecItem n={1}>Panorama : Figma, Sketch, Adobe XD… et Penpot</SecItem>
    <SecItem n={2}>L’interface de Figma</SecItem>
    <SecItem n={3}>Frames, auto layout, composants, variables</SecItem>
    <SecItem n={4}>Prise en main guidée</SecItem>
  </Section>
);

// ─── Landscape ──────────────────────────────────────────────────────────────
const ToolCard = ({ app, status, tone, d, children }: { app: AppId; status: string; tone: Tone; d: number; children: ReactNode }) => (
  <div className={A.in} style={{ boxSizing: 'border-box', height: 560, background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${STRONG[tone]}`, padding: '30px 28px', display: 'flex', flexDirection: 'column', ...dl(d) }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <AppTile id={app} size={64} />
      <div style={{ fontFamily: display, fontWeight: 800, fontSize: 32, color: C.ink }}>{APPS[app].name}</div>
    </div>
    <Tag tone={tone} size={19} style={{ marginTop: 18, alignSelf: 'flex-start' }}>
      {status}
    </Tag>
    <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 21, lineHeight: 1.4, color: C.soft }}>{children}</div>
  </div>
);

const M3_Landscape: Page = () => (
  <Frame mod={3}>
    <Title>Panorama des outils de design d’interface</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 26 }}>
      <ToolCard app="figma" status="La référence du marché" tone="green" d={100}>
        <Bullet size={21} tone="green">Navigateur et appli Windows / macOS</Bullet>
        <Bullet size={21} tone="green">Collaboration en temps réel</Bullet>
        <Bullet size={21} tone="green">Prototypage, variables, Dev Mode</Bullet>
        <Bullet size={21} tone="green">Offre gratuite « Starter »</Bullet>
      </ToolCard>
      <ToolCard app="sketch" status="macOS uniquement" tone="yellow" d={220}>
        <Bullet size={21} tone="yellow">Appli native Mac, rapide, hors ligne</Bullet>
        <Bullet size={21} tone="yellow">Abonnement, ou licence Mac seule (environ 120 $ par poste)</Bullet>
        <Bullet size={21} tone="yellow">Espace web pour partager et inspecter</Bullet>
      </ToolCard>
      <ToolCard app="xd" status="En maintenance depuis 2023" tone="coral" d={340}>
        <Bullet size={21} tone="coral">Plus de nouvelles fonctions : correctifs et sécurité seulement</Bullet>
        <Bullet size={21} tone="coral">Plus vendu seul</Bullet>
        <Bullet size={21} tone="coral">À éviter pour un nouveau projet ; savoir lire un fichier existant</Bullet>
      </ToolCard>
      <ToolCard app="penpot" status="Alternative open source" tone="teal" d={460}>
        <Bullet size={21} tone="teal">Navigateur, gratuit, auto-hébergeable</Bullet>
        <Bullet size={21} tone="teal">Mise en page Flex et Grid, comme en CSS</Bullet>
        <Bullet size={21} tone="teal">Inspection du code incluse</Bullet>
      </ToolCard>
    </div>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 816, ...dl(700) }}>
      Statuts et offres vérifiés en novembre 2026 : revérifiez avant chaque session.
    </Verified>
    <Callout cls={A.fade} title="Le programme cite Figma, Sketch et XD" tone="blue" icon="bulb" size={22} style={{ position: 'absolute', left: 120, top: 860, width: 1680, padding: '12px 24px', ...dl(800) }}>
      Les concepts sont les mêmes partout (frames, composants, prototypage) : ce que vous apprenez dans Figma se transpose.
    </Callout>
  </Frame>
);

// ─── Comparison ─────────────────────────────────────────────────────────────
const Ok = () => <Icon name="check" size={24} color={C.green} sw={3} />;
const M3_Compare: Page = () => (
  <Frame mod={3} beats={6}>
    <Title>Comparatif pour une équipe de développement</Title>
    <Table
      cls={A.in}
      style={{ position: 'absolute', left: 120, top: 220, width: 1680, ...dl(100) }}
      cols="300px 1fr 1fr 1fr 1fr"
      size={21}
      hi={1}
      head={['', 'Figma', 'Sketch', 'Adobe XD', 'Penpot']}
      rows={[
        ['Plateforme', 'Navigateur, Windows, macOS', 'macOS (+ web pour consulter)', 'Windows, macOS', 'Navigateur'],
        ['Temps réel à plusieurs', <Ok key="a" />, 'Oui, sur abonnement', 'Limité', <Ok key="b" />],
        ['Prototypage', 'Avancé : variables, conditions', 'Liens, transitions', 'Liens, auto-animate', 'Liens, transitions'],
        ['Passage au code', 'Dev Mode (payant), inspection', 'Inspection web', 'Partage pour les devs', 'Inspection CSS incluse'],
        ['Coût', 'Gratuit (Starter) puis par poste', 'Abonnement ou licence Mac', 'Plus vendu seul', 'Gratuit, open source'],
        ['Statut 2026', <span key="c" style={{ color: T.green.fg, fontWeight: 700 }}>Actif, très diffusé</span>, <span key="d" style={{ color: T.green.fg, fontWeight: 700 }}>Actif</span>, <span key="e" style={{ color: T.coral.fg, fontWeight: 700 }}>Maintenance</span>, <span key="f" style={{ color: T.green.fg, fontWeight: 700 }}>Actif</span>],
      ]}
    />
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 930, ...dl(500) }} />
  </Frame>
);

// ─── Why Figma here ─────────────────────────────────────────────────────────
const M3_WhyFigma: Page = () => (
  <Frame mod={3}>
    <Title>Pourquoi Figma pour ces deux jours</Title>
    <div style={{ position: 'absolute', left: 120, top: 230, width: 820, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <SynthRow n={1} tone="green" d={100}>
        Fonctionne sur <strong>tous les postes</strong>, dans le navigateur, sans installation.
      </SynthRow>
      <SynthRow n={2} tone="green" d={220}>
        C’est l’outil que vous croiserez le plus en entreprise, côté design <strong>et</strong> côté dev.
      </SynthRow>
      <SynthRow n={3} tone="green" d={340}>
        Ses concepts se lisent comme du code : <strong>flexbox, composants, tokens</strong>.
      </SynthRow>
      <SynthRow n={4} tone="green" d={460}>
        L’offre gratuite suffit pour nos ateliers.
      </SynthRow>
    </div>
    <div className={A.right} style={{ position: 'absolute', left: 1020, top: 230, width: 780, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '28px 34px', ...dl(300) }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <AppTile id="figma" size={56} />
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 30, color: C.ink }}>L’offre Starter (gratuite)</div>
      </div>
      <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {[
          ['check', 'Brouillons personnels illimités', true],
          ['check', 'Prototypage interactif, mode présentation, appli mobile', true],
          ['check', 'Composants, auto layout, variables', true],
          ['check', '3 fichiers de design partagés en équipe', true],
          ['x', 'Pas de Dev Mode ni de bibliothèques d’équipe', false],
          ['x', 'Historique limité à 30 jours, crédits IA limités', false],
        ].map(([ic, t, ok]) => (
          <div key={t as string} style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 22, color: C.ink }}>
            <span style={{ width: 34, height: 34, borderRadius: 99, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', background: ok ? T.green.bg : T.coral.bg }}>
              <Icon name={ic as IconName} size={20} sw={3} color={ok ? T.green.fg : T.coral.fg} />
            </span>
            {t as string}
          </div>
        ))}
      </div>
      <Verified style={{ marginTop: 22 }} />
    </div>
    <Callout cls={A.in} title="Pour les ateliers" tone="yellow" size={23} style={{ position: 'absolute', left: 120, top: 830, width: 1680, ...dl(600) }}>
      Travaillez dans vos <strong>brouillons</strong> : ils ne comptent pas dans la limite des 3 fichiers partagés.
    </Callout>
  </Frame>
);

// ─── Figma interface (UI3) ──────────────────────────────────────────────────
const FgLayer = ({ name, ind = 0, on = false, icon = 'frame' as IconName }: { name: string; ind?: number; on?: boolean; icon?: IconName }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: `5px 10px 5px ${12 + ind * 18}px`, borderRadius: 6, background: on ? '#E5F4FF' : 'transparent', fontSize: 16, color: '#333' }}>
    <Icon name={icon} size={15} color="#888" /> {name}
  </div>
);
const FgProp = ({ l, v }: { l: string; v: string }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, color: '#333', padding: '4px 0' }}>
    <span style={{ color: '#888' }}>{l}</span>
    <span style={{ fontFamily: mono }}>{v}</span>
  </div>
);

const FG_S = 0.62;

const M3_Interface: Page = () => (
  <Frame mod={3} kind="demo">
    <Title>L’interface de Figma, en cinq zones</Title>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 232, width: 1680 * FG_S, height: 730 * FG_S, ...dl(100) }}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1680, height: 730, transform: `scale(${FG_S})`, transformOrigin: 'top left', borderRadius: 16, overflow: 'hidden', boxShadow: SHADOW, background: '#F5F5F5', fontFamily: body }}>
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 290, background: '#fff', borderRight: '1px solid #E6E6E6', padding: 14, boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <AppTile id="figma" size={30} />
          <span style={{ fontWeight: 700, fontSize: 17, color: '#222' }}>Bouquin · Claire</span>
        </div>
        <div style={{ marginTop: 18, fontSize: 13, fontWeight: 700, color: '#888', letterSpacing: 1 }}>PAGES</div>
        <FgLayer name="Atelier 1 · Wireframes" on icon="doc" />
        <FgLayer name="Prototype v1" icon="doc" />
        <div style={{ marginTop: 16, fontSize: 13, fontWeight: 700, color: '#888', letterSpacing: 1 }}>CALQUES</div>
        <FgLayer name="Accueil" on />
        <FgLayer name="Barre d’onglets" ind={1} icon="layout" />
        <FgLayer name="Carte Mes prêts" ind={1} icon="layout" />
        <FgLayer name="Recherche" ind={1} icon="search" />
        <FgLayer name="Résultats" />
        <FgLayer name="Fiche du livre" />
        <FgLayer name="Confirmation" />
      </div>
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 320, background: '#fff', borderLeft: '1px solid #E6E6E6', padding: 14, boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <span style={{ width: 34, height: 34, borderRadius: 8, background: '#F0F0F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="play" size={16} color="#333" />
          </span>
          <span style={{ padding: '7px 16px', borderRadius: 8, background: '#0D99FF', color: '#fff', fontSize: 15, fontWeight: 600 }}>Partager</span>
        </div>
        <div style={{ marginTop: 16, display: 'flex', gap: 18, fontSize: 16, fontWeight: 700, borderBottom: '1px solid #EEE', paddingBottom: 8 }}>
          <span style={{ color: '#222' }}>Design</span>
          <span style={{ color: '#999' }}>Prototype</span>
        </div>
        <div style={{ marginTop: 12, fontSize: 13, fontWeight: 700, color: '#888' }}>FRAME</div>
        <FgProp l="L" v="360" />
        <FgProp l="H" v="760" />
        <div style={{ marginTop: 12, fontSize: 13, fontWeight: 700, color: '#888' }}>AUTO LAYOUT</div>
        <FgProp l="Direction" v="↓ verticale" />
        <FgProp l="Espacement" v="16" />
        <FgProp l="Marges" v="20" />
        <div style={{ marginTop: 12, fontSize: 13, fontWeight: 700, color: '#888' }}>REMPLISSAGE</div>
        <FgProp l="Fond" v="#FFFFFF" />
      </div>
      <div style={{ position: 'absolute', left: 520, top: 50, fontSize: 15, color: '#888' }}>Accueil</div>
      <div style={{ position: 'absolute', left: 520, top: 74, transform: 'scale(0.7)', transformOrigin: 'top left', boxShadow: '0 0 0 2px #0D99FF' }}>
        <div style={{ position: 'relative', width: 360, height: 760, overflow: 'hidden' }}>
          <ScreenHome fid="wf" />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 860, top: 74, transform: 'scale(0.7)', transformOrigin: 'top left' }}>
        <div style={{ position: 'relative', width: 360, height: 760, overflow: 'hidden', boxShadow: '0 0 0 1px #DDD' }}>
          <ScreenResults fid="wf" />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 600, bottom: 22, display: 'flex', gap: 6, padding: 8, borderRadius: 14, background: '#fff', boxShadow: '0 4px 18px rgba(0,0,0,.15)' }}>
        {(['cursor', 'frame', 'layout', 'pen', 'type', 'chat'] as IconName[]).map((ic, i) => (
          <span key={ic} style={{ width: 44, height: 44, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: i === 0 ? '#0D99FF' : 'transparent' }}>
            <Icon name={ic} size={22} color={i === 0 ? '#fff' : '#333'} />
          </span>
        ))}
        <span style={{ width: 1, background: '#E6E6E6', margin: '4px 6px' }} />
        <span style={{ padding: '0 12px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 15, color: '#333' }}>
          <Icon name="code" size={20} color="#333" /> Dev Mode
        </span>
      </div>
    </div>
    </div>
    <Callout cls={A.in} title="Une analogie qui aide" tone="blue" icon="code" size={22} style={{ position: 'absolute', left: 120, top: 716, width: 1042, ...dl(500) }}>
      Même disposition que les outils de développement du navigateur : à gauche l’arbre du document (le DOM), à droite l’inspecteur de styles, au centre l’aperçu.
    </Callout>
    <HotspotBoard
      x={1200}
      y={232}
      w={600}
      title="Les cinq zones"
      intro={<Hint>Cliquez les pastilles 1 à 5 sur l’interface : chaque zone s’explique ici.</Hint>}
    >
      <Hotspot n={1} x={120 + FG_S * 750} y={232 + FG_S * 680} title="Barre d’outils (en bas)">
        Déplacer (V), Frame (F), Formes (R), Plume (P), Texte (T), Commentaire (C). Au bout : le bouton Dev Mode.
      </Hotspot>
      <Hotspot n={2} x={120 + FG_S * 140} y={232 + FG_S * 210} title="Pages et calques (à gauche)">
        L’arbre du document, comme le DOM : frames, groupes, calques. Renommez-les : ce seront vos composants.
      </Hotspot>
      <Hotspot n={3} x={120 + FG_S * 1040} y={232 + FG_S * 350} title="Le canevas">
        Espace infini. Chaque écran est une frame. Molette + Ctrl pour zoomer, barre d’espace pour se déplacer.
      </Hotspot>
      <Hotspot n={4} x={120 + FG_S * 1440} y={232 + FG_S * 210} title="Propriétés (à droite)">
        Onglet Design : taille, auto layout, couleurs, texte. Onglet Prototype : les interactions (module 5).
      </Hotspot>
      <Hotspot n={5} x={120 + FG_S * 1600} y={232 + FG_S * 40} title="Présenter et partager">
        ▶ lance le prototype ; « Partager » donne un lien en lecture ou en édition.
      </Hotspot>
    </HotspotBoard>
  </Frame>
);

// ─── Frames, groups, constraints ────────────────────────────────────────────
const M3_Frames: Page = () => (
  <Frame mod={3}>
    <Title>Frames, groupes et contraintes</Title>
    <Lede>La frame est la brique de base : un conteneur, comme une &lt;div&gt;. Le groupe n’est qu’un regroupement.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
      <Card cls={A.in} tone="teal" icon="frame" title="Frame · F" style={{ height: 380, ...dl(100) }}>
        A une taille, un fond, des marges, peut masquer son contenu et porter un <strong>auto layout</strong>. Préréglages : téléphone, tablette, bureau.
        <Code size={19} style={{ marginTop: 14, padding: '10px 16px' }}>
          {'<div class="screen">…</div>'}
        </Code>
      </Card>
      <Card cls={A.in} tone="grey" icon="layers" title="Groupe · Ctrl + G" style={{ height: 380, ...dl(220) }}>
        Aucune propriété propre : sa taille suit son contenu. Pratique pour déplacer, mais pas pour mettre en page.
        <div style={{ marginTop: 14, fontSize: 20, color: C.muted }}>Règle simple : en cas de doute, une frame.</div>
      </Card>
      <Card cls={A.in} tone="blue" icon="ruler" title="Contraintes" style={{ height: 380, ...dl(340) }}>
        Comment un élément réagit quand sa frame change de taille : collé à gauche, à droite, centré, étiré, proportionnel.
        <Code size={19} style={{ marginTop: 14, padding: '10px 16px' }}>
          {'left: 16px; right: 16px; /* étiré */'}
        </Code>
      </Card>
    </div>
    <Callout cls={A.in} title="Bon réflexe" tone="yellow" size={24} style={{ position: 'absolute', left: 120, top: 740, width: 1680, ...dl(500) }}>
      Nommez vos frames comme vos composants (« Carte livre », « Barre d’onglets ») : le passage au code en sera plus simple.
    </Callout>
  </Frame>
);

// ─── Auto layout = flexbox (interactive) ────────────────────────────────────
const AutoLayoutLab = () => {
  const [dir, setDir] = useState<'row' | 'column'>('row');
  const [gap, setGap] = useState(16);
  const [padv, setPad] = useState(24);
  const [fill, setFill] = useState(false);
  return (
    <>
      <div style={{ position: 'absolute', left: 120, top: 290, width: 600, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <Btn size={20} tone="teal" ghost={dir !== 'row'} onClick={() => setDir('row')}>
            → Horizontal
          </Btn>
          <Btn size={20} tone="teal" ghost={dir !== 'column'} onClick={() => setDir('column')}>
            ↓ Vertical
          </Btn>
        </div>
        <div>
          <Eyebrow c={T.teal.fg}>Espacement · {gap}</Eyebrow>
          <div style={{ marginTop: 10 }}>
            <Range value={gap} onChange={setGap} min={0} max={48} step={4} w={560} tone="teal" />
          </div>
        </div>
        <div>
          <Eyebrow c={T.teal.fg}>Marges internes · {padv}</Eyebrow>
          <div style={{ marginTop: 10 }}>
            <Range value={padv} onChange={setPad} min={0} max={48} step={4} w={560} tone="teal" />
          </div>
        </div>
        <Toggle on={fill} onChange={setFill} label="Enfants en « Remplir » (Fill)" tone="teal" size={23} />
        <Code title="Ce que vous coderiez" size={20}>
          .actions {'{'}
          {'\n'}  display: <Jk>flex</Jk>;
          {'\n'}  flex-direction: <Jk>{dir}</Jk>;
          {'\n'}  gap: <Jn>{gap}px</Jn>;
          {'\n'}  padding: <Jn>{padv}px</Jn>;
          {'\n'}
          {'}'}
          {fill ? (
            <>
              {'\n'}.actions &gt; * {'{'} flex: <Jn>1</Jn>; {'}'}
            </>
          ) : null}
        </Code>
      </div>
      <div style={{ position: 'absolute', left: 800, top: 290, width: 1000, height: 400, borderRadius: 'var(--osd-radius)', background: C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ display: 'flex', flexDirection: dir, gap, padding: padv, width: fill ? 760 : 'auto', background: '#fff', borderRadius: 16, boxShadow: '0 0 0 2px #A259FF', transition: `all 300ms ${EASE}` }}>
          {['Réserver', 'Ajouter à mes envies', 'Partager'].map((t, i) => (
            <div key={t} style={{ flex: fill ? 1 : 'none', padding: '14px 22px', borderRadius: 12, background: i === 0 ? TL.green : '#fff', color: i === 0 ? '#fff' : TL.green, boxShadow: i === 0 ? 'none' : `inset 0 0 0 2px ${TL.green}`, fontSize: 21, fontWeight: 700, textAlign: 'center', whiteSpace: 'nowrap' }}>
              {t}
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 800, top: 720, width: 1000 }}>
        <Table
          cols="1fr 1fr"
          size={20}
          head={['Figma · auto layout', 'CSS']}
          rows={[
            ['Direction, espacement, marges', 'flex-direction, gap, padding'],
            ['Alignement (grille 3 × 3)', 'justify-content, align-items'],
            ['Hug · Fill · Fixed', 'fit-content · flex: 1 · width: 240px'],
          ]}
        />
      </div>
    </>
  );
};

const M3_AutoLayout: Page = () => (
  <Frame mod={3} kind="demo">
    <Title>L’auto layout, c’est flexbox</Title>
    <Lede>Maj + A sur une sélection : les éléments s’alignent, s’espacent et s’adaptent à leur contenu.</Lede>
    <AutoLayoutLab />
  </Frame>
);

// ─── Components & variants = components & props ─────────────────────────────
// Component playground: edit the main component once (radius) → every instance
// follows; set the props of one instance → its code follows.
type BType = 'primary' | 'secondary' | 'danger';
type BState = 'default' | 'hover' | 'pressed' | 'focus' | 'disabled' | 'loading';
type BSize = 'sm' | 'md' | 'lg';
type BProps = { type: BType; state: BState; size: BSize; icon: boolean; label: string };

const LiveButton = ({ p, radius, w }: { p: BProps; radius: number; w?: number | string }) => {
  const dims = { sm: [15, 36, 14], md: [18, 48, 20], lg: [21, 58, 26] }[p.size];
  const base = { primary: TL.green, secondary: '#fff', danger: '#C2361B' }[p.type];
  const dark = { primary: '#145C43', secondary: TL.greenSoft, danger: '#9A2812' }[p.type];
  const darker = { primary: '#0F4A36', secondary: '#CFE8DA', danger: '#7E200E' }[p.type];
  const off = p.state === 'disabled';
  const bg = off ? '#DCE1DE' : p.state === 'hover' ? dark : p.state === 'pressed' ? darker : base;
  const fg = off ? '#8C9993' : p.type === 'secondary' ? TL.green : '#fff';
  const ring = p.type === 'secondary' && !off ? `inset 0 0 0 2px ${TL.green}` : '';
  const focus = p.state === 'focus' ? `0 0 0 3px #fff, 0 0 0 6px ${C.blue}` : '';
  return (
    <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10, width: w, height: dims[1], padding: `0 ${dims[2]}px`, boxSizing: 'border-box', borderRadius: radius, background: bg, color: fg, fontWeight: 700, fontSize: dims[0], whiteSpace: 'nowrap', maxWidth: '100%', boxShadow: [ring, focus].filter(Boolean).join(', ') || 'none', transform: p.state === 'pressed' ? 'scale(0.96)' : 'none', transition: 'all 250ms ease' }}>
      {p.state === 'loading' ? (
        <svg className={A.spin} width={dims[0] + 4} height={dims[0] + 4} viewBox="0 0 24 24" fill="none" stroke={fg} strokeWidth={3} strokeLinecap="round">
          <path d="M12 3a9 9 0 1 1-9 9" />
        </svg>
      ) : p.icon ? (
        <Icon name="book" size={dims[0] + 4} color={fg} />
      ) : null}
      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.state === 'loading' ? 'Réservation…' : p.label}</span>
      {p.state === 'hover' ? (
        <span style={{ position: 'absolute', right: -6, bottom: -18 }}>
          <Icon name="cursor" size={26} color={C.ink} />
        </span>
      ) : null}
    </div>
  );
};

const PropRow = ({ label, children }: { label: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', alignItems: 'center', gap: 14 }}>
    <span style={{ fontSize: 18, fontWeight: 600, color: '#555' }}>{label}</span>
    <div>{children}</div>
  </div>
);

const B_DEFAULT: BProps = { type: 'primary', state: 'default', size: 'md', icon: false, label: 'Réserver' };

const CompLab = () => {
  const [p, setP] = useState<BProps>(B_DEFAULT);
  const [radius, setRadius] = useState(12);
  const [pulse, setPulse] = useState(0);
  const set = <K extends keyof BProps>(k: K, v: BProps[K]) => setP((o) => ({ ...o, [k]: v }));
  const pseudo = { hover: ':hover', pressed: ':active', focus: ':focus-visible' } as Record<string, string>;
  const purple = '#A259FF';
  return (
    <>
      {/* canvas: main component + instances */}
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 280, width: 800, height: 320, boxSizing: 'border-box', background: '#F5F5F5', borderRadius: 16, boxShadow: SHADOW, padding: 22, ...dl(100) }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 8, color: purple, fontWeight: 700, fontSize: 19 }}>
            <Icon name="component" size={20} color={purple} /> Composant principal · Bouton
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 17, color: '#555' }}>
            Rayon
            <Seg
              options={[
                ['0', '0'],
                ['12', '12'],
                ['28', '28'],
              ]}
              value={String(radius)}
              onChange={(v) => {
                setRadius(Number(v));
                setPulse((n) => n + 1);
              }}
              tone="violet"
              size={16}
            />
          </span>
        </div>
        <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '200px 1fr', gap: 18 }}>
          <div style={{ height: 210, borderRadius: 12, border: `2.5px dashed ${purple}`, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <LiveButton p={B_DEFAULT} radius={radius} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1.55fr 1fr 1fr', gap: 12 }}>
            {(
              [
                ['Fiche du livre', true, p],
                ['Liste d’attente', false, { ...B_DEFAULT, type: 'secondary', label: 'Me prévenir', size: 'sm' }],
                ['Mes prêts', false, { ...B_DEFAULT, type: 'danger', label: 'Annuler', size: 'sm' }],
              ] as [string, boolean, BProps][]
            ).map(([t, selected, bp]) => (
              <div key={t} style={{ height: 210, boxSizing: 'border-box', borderRadius: 12, background: '#fff', padding: '12px 12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: selected ? `0 0 0 2.5px ${C.blue}` : `0 0 0 1.5px #E3E3E3` }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: selected ? C.blue : '#888' }}>{selected ? '◇ Instance sélectionnée' : '◇ Instance'}</div>
                  <div style={{ marginTop: 4, fontSize: 16, fontWeight: 700, color: TL.ink }}>{t}</div>
                  <WfLine w="90%" h={8} style={{ marginTop: 8 }} />
                  <WfLine w="60%" h={8} style={{ marginTop: 6 }} />
                </div>
                <div key={pulse} className={pulse ? A.pop : undefined} style={{ display: 'flex', justifyContent: 'center' }}>
                  <LiveButton p={bp} radius={radius} w={selected ? '100%' : undefined} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* properties panel */}
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 626, width: 800, boxSizing: 'border-box', background: '#fff', borderRadius: 16, boxShadow: SHADOW, padding: '18px 24px', display: 'flex', flexDirection: 'column', gap: 12, ...dl(250) }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: 19, color: '#333' }}>
            <AppTile id="figma" size={24} /> Propriétés de l’instance « Fiche du livre »
          </span>
          <Btn ghost icon="reset" tone="violet" size={15} onClick={() => setP(B_DEFAULT)}>
            Réinitialiser
          </Btn>
        </div>
        <PropRow label="Type">
          <Seg options={[['primary', 'Primaire'], ['secondary', 'Secondaire'], ['danger', 'Danger']] as const} value={p.type} onChange={(v) => set('type', v)} tone="violet" size={16} />
        </PropRow>
        <PropRow label="État">
          <Seg options={[['default', 'Défaut'], ['hover', 'Survol'], ['pressed', 'Pressé'], ['focus', 'Focus'], ['disabled', 'Désactivé'], ['loading', 'Chargement']] as const} value={p.state} onChange={(v) => set('state', v)} tone="violet" size={15} />
        </PropRow>
        <PropRow label="Taille">
          <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
            <Seg options={[['sm', 'S'], ['md', 'M'], ['lg', 'L']] as const} value={p.size} onChange={(v) => set('size', v)} tone="violet" size={16} />
            <Toggle on={p.icon} onChange={(v) => set('icon', v)} label="Icône" tone="violet" size={18} />
          </div>
        </PropRow>
        <PropRow label="Libellé">
          <Seg options={[['Réserver', 'Réserver'], ['Rejoindre la liste d’attente', 'Texte long']] as const} value={p.label} onChange={(v) => set('label', v)} tone="violet" size={16} />
        </PropRow>
      </div>
      {/* generated code */}
      <div style={{ position: 'absolute', left: 980, top: 280, width: 820, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Code cls={A.right} title="Le même composant, en React" size={20} style={dl(300)}>
          &lt;<Jk>Button</Jk>
          {'\n'}  variant=<Js>"{p.type}"</Js>
          {'\n'}  size=<Js>"{p.size}"</Js>
          {p.icon ? (
            <>
              {'\n'}  icon={'{'}&lt;<Jk>BookIcon</Jk> /&gt;{'}'}
            </>
          ) : null}
          {p.state === 'disabled' ? (
            <>
              {'\n'}  <Jk>disabled</Jk>
            </>
          ) : null}
          {p.state === 'loading' ? (
            <>
              {'\n'}  <Jk>loading</Jk>
            </>
          ) : null}
          {'\n'}&gt;
          {'\n'}  {p.label}
          {'\n'}&lt;/<Jk>Button</Jk>&gt;
          {'\n'}
          {'\n'}<Jc>{'/* composant principal */'}</Jc>
          {'\n'}.btn {'{'} border-radius: <Jn>{radius}px</Jn>; {'}'}
          {pseudo[p.state] ? (
            <>
              {'\n'}
              <Jc>{`/* « ${p.state === 'hover' ? 'Survol' : p.state === 'pressed' ? 'Pressé' : 'Focus'} » n’est pas une prop : */`}</Jc>
              {'\n'}.btn<Jk>{pseudo[p.state]}</Jk> {'{'} … {'}'}
            </>
          ) : null}
        </Code>
        <Callout cls={A.right} title="Variantes Figma ≠ props React" tone="yellow" size={21} style={dl(450)}>
          Survol, pressé, focus : des variantes dans Figma, des <strong>pseudo-classes</strong> en CSS. Désactivé, chargement, taille, type : de vraies <strong>props</strong>.
        </Callout>
        <div className={A.right} style={{ display: 'flex', gap: 14, fontSize: 20, color: C.soft, alignItems: 'center', ...dl(550) }}>
          Créer un composant : <Kbd>Ctrl + Alt + K</Kbd> · <Kbd>⌘ + ⌥ + K</Kbd>
        </div>
      </div>
    </>
  );
};

const M3_Components: Page = () => (
  <Frame mod={3}>
    <Title>Composants et variantes = composants et props</Title>
    <Lede>Un composant principal, des instances partout : on le modifie une fois, toutes les instances suivent.</Lede>
    <CompLab />
  </Frame>
);

// ─── Variables = design tokens ──────────────────────────────────────────────
// Variables with modes: switch the mode, the table column lights up and the
// screen re-skins; the contrast of the primary button is computed live.
type TokMode = 'light' | 'dark' | 'hc';
const TOK_ROWS: [string, string, string, string][] = [
  ['color/action/primary', '#1F7A5A', '#6FCF97', '#00513A'],
  ['color/action/on-primary', '#FFFFFF', '#0B1F17', '#FFFFFF'],
  ['color/text/default', '#1E2A26', '#F1F5F3', '#000000'],
  ['color/text/muted', '#5B6B64', '#A9B8B1', '#1E2A26'],
  ['color/surface/page', '#F7F6F1', '#121816', '#FFFFFF'],
  ['color/surface/card', '#FFFFFF', '#1D2622', '#FFFFFF'],
  ['color/border', '#E3E8E5', '#2E3A35', '#000000'],
  ['radius/md', '12', '12', '12'],
];
const TOK_COL: Record<TokMode, number> = { light: 1, dark: 2, hc: 3 };
const tok = (mode: TokMode, name: string) => TOK_ROWS.find((r) => r[0] === name)?.[TOK_COL[mode]] ?? '#000';
const hexRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const contrastOf = (a: string, z: string) => {
  const [l1, l2] = [relLum(hexRgb(a)), relLum(hexRgb(z))].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

const TokLab = () => {
  const [mode, setMode] = useState<TokMode>('light');
  const v = (n: string) => tok(mode, n);
  const btnRatio = contrastOf(v('color/action/primary'), v('color/action/on-primary'));
  const txtRatio = contrastOf(v('color/text/muted'), v('color/surface/card'));
  const fmt = (r: number) => r.toFixed(1).replace('.', ',');
  const tr = 'background 450ms ease, color 450ms ease, box-shadow 450ms ease';
  const col = TOK_COL[mode];
  return (
    <>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 280, width: 1000, boxSizing: 'border-box', background: '#fff', borderRadius: 16, boxShadow: SHADOW, overflow: 'hidden', ...dl(100) }}>
        <div style={{ padding: '12px 22px', background: '#F5F5F5', fontWeight: 700, fontSize: 19, color: '#333', display: 'flex', alignItems: 'center', gap: 10 }}>
          <AppTile id="figma" size={26} /> Variables locales · collection « Bouquin »
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr 1fr 1fr', fontSize: 18 }}>
          {['Nom', 'Clair', 'Sombre', 'Contraste élevé'].map((h, i) => (
            <div key={h} style={{ padding: '9px 18px', fontWeight: 700, color: i === col ? '#fff' : '#888', background: i === col ? C.teal : 'transparent', borderBottom: '1px solid #EEE', transition: tr }}>
              {h}
            </div>
          ))}
          {TOK_ROWS.map((r) => (
            <Fragment key={r[0]}>
              <div style={{ padding: '9px 18px', fontFamily: mono, fontSize: 16, color: '#333', borderBottom: '1px solid #F3F3F3' }}>{r[0]}</div>
              {[1, 2, 3].map((i) => (
                <div key={i} style={{ padding: '9px 18px', display: 'flex', alignItems: 'center', gap: 10, fontFamily: mono, fontSize: 16, color: '#333', borderBottom: '1px solid #F3F3F3', background: i === col ? mix(C.teal, 12) : 'transparent', transition: tr }}>
                  {r[i].startsWith('#') ? <span style={{ width: 20, height: 20, borderRadius: 6, background: r[i], boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.2)' }} /> : null}
                  {r[i]}
                </div>
              ))}
            </Fragment>
          ))}
        </div>
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 1170, top: 280, width: 630, ...dl(250) }}>
        <Seg
          options={[
            ['light', 'Clair'],
            ['dark', 'Sombre'],
            ['hc', 'Contraste élevé'],
          ]}
          value={mode}
          onChange={setMode}
          tone="teal"
          size={20}
        />
        <div style={{ marginTop: 12, fontFamily: mono, fontSize: 18, color: C.soft }}>
          &lt;html data-theme=<span style={{ color: '#2B7A33' }}>"{mode}"</span>&gt;
        </div>
        <div style={{ marginTop: 12, height: 300, borderRadius: 18, padding: 22, boxSizing: 'border-box', background: v('color/surface/page'), boxShadow: `inset 0 0 0 2px ${C.rule}`, transition: tr }}>
          <div style={{ display: 'flex', gap: 18, padding: 18, borderRadius: 12, background: v('color/surface/card'), boxShadow: `inset 0 0 0 ${mode === 'hc' ? 2.5 : 1.5}px ${v('color/border')}`, transition: tr }}>
            <Cover fid="ui" w={78} h={112} t="L’Étranger" c1="#E9A23B" c2="#B5551E" />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: '"Georgia", serif', fontWeight: 700, fontSize: 25, color: v('color/text/default'), transition: tr }}>L’Étranger</div>
              <div style={{ marginTop: 4, fontSize: 17, color: v('color/text/muted'), transition: tr }}>Albert Camus · Roman · 1942</div>
              <div style={{ marginTop: 16, height: 46, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: v('color/action/primary'), color: v('color/action/on-primary'), fontWeight: 700, fontSize: 18, transition: tr }}>Réserver ce livre</div>
            </div>
          </div>
          <div style={{ marginTop: 14, fontSize: 16, color: v('color/text/muted'), transition: tr }}>Même composant, mêmes noms de variables : seules les valeurs changent.</div>
        </div>
        <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {(
            [
              ['Bouton', btnRatio, 4.5],
              ['Texte secondaire', txtRatio, 4.5],
            ] as [string, number, number][]
          ).map(([t, r, min]) => (
            <div key={t} style={{ padding: '10px 16px', borderRadius: 12, background: r >= 7 ? T.green.bg : r >= min ? T.teal.bg : T.coral.bg }}>
              <div style={{ fontSize: 16, color: C.soft }}>{t}</div>
              <div style={{ fontFamily: display, fontWeight: 800, fontSize: 26, color: r >= min ? T.green.fg : T.coral.fg }}>
                {fmt(r)} : 1 <span style={{ fontSize: 17, fontWeight: 700 }}>{r >= 7 ? 'AAA' : r >= min ? 'AA' : 'insuffisant'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

const M3_Tokens: Page = () => (
  <Frame mod={3}>
    <Title>Styles et variables = vos design tokens</Title>
    <Lede>Des valeurs nommées, réutilisées partout, avec des modes (clair, sombre…) : vos custom properties.</Lede>
    <TokLab />
    <Callout cls={A.in} title="Styles ou variables ?" tone="blue" icon="bulb" size={21} style={{ position: 'absolute', left: 120, top: 730, width: 1000, ...dl(500) }}>
      Les <strong>styles</strong> regroupent plusieurs propriétés (police, taille, interligne). Les <strong>variables</strong> sont des valeurs uniques, avec des modes : en CSS, un bloc <code style={{ fontFamily: mono }}>[data-theme]</code> par mode.
    </Callout>
  </Frame>
);

// ─── Shortcuts ──────────────────────────────────────────────────────────────
const M3_Shortcuts: Page = () => (
  <Frame mod={3}>
    <Title>Les raccourcis qui font gagner des heures</Title>
    <Lede>Sur Mac : Ctrl devient ⌘ et Alt devient ⌥.</Lede>
    {[
      { x: 120, rows: [['Frame', 'F'], ['Rectangle · Ellipse', 'R · O'], ['Texte', 'T'], ['Plume', 'P'], ['Dupliquer', 'Ctrl + D'], ['Grouper', 'Ctrl + G']] },
      { x: 980, rows: [['Auto layout', 'Maj + A'], ['Créer un composant', 'Ctrl + Alt + K'], ['Tout afficher', 'Maj + 1'], ['Mesurer un écart', 'Alt (au survol)'], ['Actions rapides', 'Ctrl + /'], ['Lancer le prototype', 'Ctrl + Alt + Entrée']] },
    ].map((col, ci) => (
      <div key={ci} className={A.in} style={{ position: 'absolute', left: col.x, top: 290, width: 820, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '14px 30px', ...dl(100 + ci * 150) }}>
        {col.rows.map(([l, kk], i) => (
          <div key={l} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0', borderTop: i ? `1.5px solid ${C.rule}` : 'none', fontSize: 25, color: C.ink }}>
            <span>{l}</span>
            <Kbd>{kk}</Kbd>
          </div>
        ))}
      </div>
    ))}
    <Hint cls={A.fade} style={{ position: 'absolute', left: 120, top: 860, ...dl(500) }}>
      Tous les raccourcis : menu Aide → Raccourcis clavier (Ctrl + Maj + ?)
    </Hint>
  </Frame>
);

// ─── Guided hands-on ────────────────────────────────────────────────────────
const M3_Hands: Page = () => (
  <AtelierPage
    mod={3}
    n="Prise en main"
    kind="exercice"
    title="Un bouton, un composant, des variables"
    objective="Manipuler les quatre concepts clés avant l’atelier : frame, auto layout, composant, variable."
    deliver="Dans votre brouillon « Bouquin · Prénom », une page « Prise en main » avec un composant Bouton à deux variantes et deux variables de couleur."
    minutes={20}
    timerId="m3-prise-en-main"
    crit={
      <>
        <CheckItem id="al" size={21}>Le bouton s’adapte à son libellé (auto layout)</CheckItem>
        <CheckItem id="cp" size={21}>Un composant avec 2 variantes</CheckItem>
        <CheckItem id="vr" size={21}>Des couleurs issues de variables</CheckItem>
      </>
    }
  >
    <Do n={1}>
      Créez une page « Prise en main », puis une frame téléphone (<Kbd>F</Kbd>, préréglage iPhone ou Android).
    </Do>
    <Do n={2}>
      Tapez un texte « Réserver » (<Kbd>T</Kbd>), puis <Kbd>Maj + A</Kbd> : marges 12 / 24, rayon 12, fond vert.
    </Do>
    <Do n={3}>
      <Kbd>Ctrl + Alt + K</Kbd> : c’est un composant. Ajoutez une variante (« + » sur le composant) : État = Désactivé, fond gris.
    </Do>
    <Do n={4}>
      Placez trois instances dans une auto layout verticale, espacement 16. Changez le libellé d’une instance.
    </Do>
    <Do n={5}>
      Panneau de droite, sans sélection → Variables locales : créez <code>primaire</code> et <code>texte</code>, appliquez-les au bouton.
    </Do>
    <Bonus>Dans l’onglet Prototype, reliez la variante Défaut à une variante Survol « Au survol » : le bouton réagit dans la présentation.</Bonus>
  </AtelierPage>
);

// ─── Community & AI ─────────────────────────────────────────────────────────
const M3_Community: Page = () => (
  <Frame mod={3}>
    <Title>Ne partez pas de zéro : communauté, plugins, IA</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
      <Card cls={A.in} tone="teal" icon="grid" title="Fichiers de la communauté" style={{ height: 440, ...dl(100) }}>
        Kits de wireframes, kits officiels Material 3 (Google) et iOS (Apple), design systems publics. On duplique, on s’en inspire, on respecte la licence.
      </Card>
      <Card cls={A.in} tone="violet" icon="plug" title="Plugins" style={{ height: 440, ...dl(220) }}>
        Vérifier le contraste, importer des icônes, générer des contenus factices réalistes, renommer des calques. Un plugin lit votre fichier : préférez ceux qui sont reconnus.
      </Card>
      <Card cls={A.in} tone="rasp" icon="sparkles" title="L’IA dans les outils" style={{ height: 440, ...dl(340) }}>
        Générer un premier écran ou un prototype à partir d’une description (Figma Make), du texte de remplissage, renommer des calques… Crédits limités sur l’offre gratuite.
      </Card>
    </div>
    <Callout cls={A.in} title="Notre position" tone="yellow" icon="alert" size={24} style={{ position: 'absolute', left: 120, top: 700, width: 1680, ...dl(500) }}>
      L’IA est utile pour explorer des variantes ou aller vite sur un écran standard. Elle ne remplace ni la connaissance des utilisateurs, ni le test : un écran généré se teste comme les autres.
    </Callout>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 860, ...dl(700) }}>
      Fonctions d’IA vérifiées en novembre 2026 : elles évoluent vite, revérifiez avant chaque session.
    </Verified>
  </Frame>
);

const M3_Qcm: Page = () => (
  <QcmPage
    mod={3}
    n={4}
    title="Auto layout"
    q="Vous voulez que trois boutons gardent 16 px d’écart et s’adaptent à la longueur de leur libellé. Que faites-vous dans Figma ?"
    explain="L’auto layout, c’est flexbox : gap 16 et largeur « Hug » (fit-content) pour s’adapter au contenu. Un groupe ou des contraintes ne gèrent ni l’espacement ni le contenu."
  >
    <Opt why="Piège ! Un groupe ne fait que regrouper : si un libellé s’allonge, les boutons se chevauchent.">Je les groupe (Ctrl + G)</Opt>
    <Opt ok why="Oui : auto layout horizontal, espacement 16, et chaque bouton en « Hug » (s’adapte à son contenu). C’est display: flex; gap: 16px.">Une auto layout avec un espacement de 16 et des boutons en « Hug »</Opt>
    <Opt why="Piège ! Les contraintes décrivent la réaction au redimensionnement de la frame parente, pas l’espacement entre frères.">Des contraintes « Gauche et droite »</Opt>
    <Opt why="Piège ! Une grille de mise en page aide à aligner à l’œil, mais n’espace rien automatiquement.">Une grille de mise en page de 12 colonnes</Opt>
  </QcmPage>
);

const M3_Synth: Page = () => (
  <SynthPage
    mod={3}
    title="Module 3 · Ce qu’il faut retenir"
    poste={<>Ouvrez une maquette Figma de votre projet en lecture : repérez ses composants, ses variables et ses auto layouts. Lesquels existent déjà dans votre code ?</>}
  >
    <SynthRow n={1} tone="teal" d={100}>
      <strong>Figma</strong> domine ; Sketch reste sur Mac ; <strong>XD est en maintenance</strong> ; Penpot est l’alternative libre.
    </SynthRow>
    <SynthRow n={2} tone="teal" d={220}>
      <strong>Frame</strong> = conteneur ; <strong>auto layout</strong> = flexbox.
    </SynthRow>
    <SynthRow n={3} tone="teal" d={340}>
      <strong>Composant + variantes</strong> = composant + props, avec tous ses états.
    </SynthRow>
    <SynthRow n={4} tone="teal" d={460}>
      <strong>Variables</strong> = design tokens, avec des modes (clair, sombre).
    </SynthRow>
  </SynthPage>
);

// ═══ 40-m4 ═════════════════════════════════════════════════════════════

// ═══ Module 4 · Atelier 1 · Création de wireframes (15:00–16:45) ════════════

const M4_Section: Page = () => (
  <Section n={4} kind="atelier" title="Atelier 1 · Création de wireframes" sub="Du parcours aux écrans : les quatre écrans de Bouquin, en basse fidélité, chacun sur son poste." dur="1 h 45">
    <SecItem n={1}>Fidélité et conventions du wireframe</SecItem>
    <SecItem n={2}>Personas et parcours de Bouquin</SecItem>
    <SecItem n={3}>Esquisses rapides : le Crazy 8s</SecItem>
    <SecItem n={4}>Vos wireframes dans Figma, puis restitution</SecItem>
  </Section>
);

// ─── Fidelity levels ────────────────────────────────────────────────────────
const SketchScreen = () => (
  <div style={{ position: 'absolute', inset: 0, background: '#FFFDF7' }}>
    <svg width={360} height={760} viewBox="0 0 360 760" style={{ position: 'absolute', inset: 0 }}>
      <g fill="none" stroke="#333" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 70 l10 -10 M30 70 l10 10" />
        <path d="M118 104 L242 102 L244 296 L116 298 Z" />
        <path d="M118 104 L244 296 M242 102 L116 298" strokeWidth={1.6} />
        <path d="M40 338 Q 120 334 210 338" strokeWidth={5} />
        <path d="M40 372 Q 100 370 150 373" />
        <path d="M40 404 Q 80 402 170 405 L 172 430 Q 100 432 40 428 Z" />
        <path d="M40 470 Q 180 466 320 470 M40 494 Q 160 492 290 495" strokeWidth={1.8} />
        <path d="M34 586 Q 180 580 326 586 L 328 636 Q 180 640 32 634 Z" />
        <path d="M34 652 Q 180 648 326 652 L 327 690 Q 180 694 33 690 Z" />
      </g>
      <text x={130} y={619} style={{ fontFamily: '"Comic Sans MS", "Segoe Print", cursive', fontSize: 22, fill: '#333' }}>
        Réserver !
      </text>
      <text x={60} y={427} style={{ fontFamily: '"Comic Sans MS", "Segoe Print", cursive', fontSize: 16, fill: '#333' }}>
        dispo ✓
      </text>
    </svg>
  </div>
);

const FidPane = ({ what, effort, tools, children }: { what: ReactNode; effort: string; tools: string; children: ReactNode }) => (
  <div style={{ display: 'flex', gap: 46, alignItems: 'flex-start' }}>
    <Phone s={0.78}>{children}</Phone>
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16, paddingTop: 10 }}>
      <div>
        <Eyebrow c={modFg(4)}>On valide</Eyebrow>
        <div style={{ marginTop: 6, fontSize: 25, lineHeight: 1.42, color: C.ink }}>{what}</div>
      </div>
      <div>
        <Eyebrow c={modFg(4)}>Effort</Eyebrow>
        <div style={{ marginTop: 6, fontSize: 23, color: C.soft }}>{effort}</div>
      </div>
      <div>
        <Eyebrow c={modFg(4)}>Avec</Eyebrow>
        <div style={{ marginTop: 6, fontSize: 23, color: C.soft }}>{tools}</div>
      </div>
    </div>
  </div>
);

const M4_Fidelity: Page = () => (
  <Frame mod={4}>
    <Title>Basse, moyenne, haute fidélité</Title>
    <Tabs initial="Esquisse" cls={A.in} style={{ position: 'absolute', left: 120, top: 210, width: 1060, ...dl(100) }}>
      <div style={{ display: 'flex', gap: 10, marginBottom: 22 }}>
        <TabBtn id="Esquisse" tone="yellow" icon="pen" />
        <TabBtn id="Wireframe" tone="yellow" icon="layout" />
        <TabBtn id="Maquette" tone="yellow" icon="palette" />
      </div>
      <TabPane id="Esquisse">
        <FidPane what="Des idées, très vite : plusieurs dispositions possibles, sans s’y attacher." effort="Quelques minutes par écran" tools="Papier et crayon, ou une tablette">
          <SketchScreen />
        </FidPane>
      </TabPane>
      <TabPane id="Wireframe">
        <FidPane what="La structure : quels éléments, dans quel ordre, quelle hiérarchie, quel parcours." effort="Une demi-heure par écran" tools="Figma, en gris, avec de vrais libellés">
          <ScreenBook fid="wf" />
        </FidPane>
      </TabPane>
      <TabPane id="Maquette">
        <FidPane what="L’apparence finale : couleurs, typographie, images, états. Prête à tester en détail et à coder." effort="Plusieurs heures par écran" tools="Figma, avec le design system et les variables">
          <ScreenBook fid="ui" />
        </FidPane>
      </TabPane>
    </Tabs>
    <div className={A.right} style={{ position: 'absolute', left: 1240, top: 210, width: 560, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '26px 30px', ...dl(300) }}>
      <Eyebrow c={modFg(4)}>Les conventions du wireframe</Eyebrow>
      <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Bullet size={22} tone="yellow">
          <strong>Des gris</strong> seulement : on discute structure, pas couleur
        </Bullet>
        <Bullet size={22} tone="yellow">
          Une <strong>boîte barrée</strong> = une image
        </Bullet>
        <Bullet size={22} tone="yellow">
          Des <strong>barres</strong> pour le texte courant…
        </Bullet>
        <Bullet size={22} tone="yellow">
          … mais de <strong>vrais libellés</strong> pour les boutons, les champs, les titres
        </Bullet>
        <Bullet size={22} tone="yellow">
          Des <strong>annotations</strong> à côté : ce qui est cliquable, d’où vient la donnée
        </Bullet>
      </div>
    </div>
  </Frame>
);

// ─── Personas ───────────────────────────────────────────────────────────────
const Persona = ({ x, ini, name, line, tone, goals, pains, quote, d }: { x: number; ini: string; name: string; line: string; tone: Tone; goals: string[]; pains: string[]; quote: string; d: number }) => (
  <div className={A.in} style={{ position: 'absolute', left: x, top: 220, width: 820, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${STRONG[tone]}`, padding: '28px 32px', ...dl(d) }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <span style={{ width: 86, height: 86, borderRadius: 99, background: STRONG[tone], color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: display, fontWeight: 800, fontSize: 34 }}>{ini}</span>
      <div>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 36, color: C.ink }}>{name}</div>
        <div style={{ fontSize: 21, color: C.soft }}>{line}</div>
      </div>
    </div>
    <div style={{ marginTop: 22, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
      <div>
        <Eyebrow c={T.green.fg} size={18}>
          Ce qu’elle / il veut
        </Eyebrow>
        <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {goals.map((g) => (
            <Bullet key={g} size={20} tone="green">
              {g}
            </Bullet>
          ))}
        </div>
      </div>
      <div>
        <Eyebrow c={T.coral.fg} size={18}>
          Ce qui l’agace
        </Eyebrow>
        <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {pains.map((g) => (
            <Bullet key={g} size={20} tone="coral">
              {g}
            </Bullet>
          ))}
        </div>
      </div>
    </div>
    <div style={{ marginTop: 22, padding: '14px 20px', borderRadius: 14, background: T[tone].bg, fontFamily: display, fontWeight: 600, fontSize: 23, color: T[tone].fg }}>« {quote} »</div>
  </div>
);

const M4_Personas: Page = () => (
  <Frame mod={4} kind="cas">
    <Title>Pour qui dessine-t-on ? Claire et Yanis</Title>
    <Persona
      x={120}
      ini="CM"
      name="Claire, 67 ans"
      line="Retraitée, ancienne institutrice · Android, police agrandie"
      tone="teal"
      goals={['Réserver les nouveautés avant qu’elles partent', 'Retirer à l’annexe Jaurès, près de chez elle']}
      pains={['Les petits caractères', 'Les menus cachés', 'La peur de « faire une bêtise »']}
      quote="Je veux être sûre que c’est bien réservé."
      d={100}
    />
    <Persona
      x={980}
      ini="YB"
      name="Yanis, 24 ans"
      line="Alternant en informatique · iPhone, dans le tram"
      tone="blue"
      goals={['Trouver vite une BD ou un manuel', 'Savoir tout de suite si c’est disponible']}
      pains={['Les étapes en trop', 'Créer encore un compte', 'Attendre un chargement']}
      quote="Si ce n’est pas en deux gestes, je laisse tomber."
      d={250}
    />
    <Callout cls={A.in} title="Un persona n’est pas une invention" tone="yellow" size={23} style={{ position: 'absolute', left: 120, top: 830, width: 1680, ...dl(500) }}>
      Il résume des entretiens et des observations réels (ici fictifs). Il sert à trancher : « Est-ce que Claire comprendrait ce bouton ? »
    </Callout>
  </Frame>
);

// ─── User flow ──────────────────────────────────────────────────────────────
const M4_Flow: Page = () => (
  <Frame mod={4} beats={6}>
    <Title>Le parcours principal, avant les écrans</Title>
    <Lede>Une tâche : « Réserver L’Étranger et le récupérer à l’annexe Jaurès ». Chaque étape deviendra un écran, ou un état.</Lede>
    <Chain
      x={150}
      y={330}
      size={110}
      gap={150}
      steps
      items={[
        { icon: 'store', tone: 'teal', label: 'Accueil', sub: 'je cherche' },
        { icon: 'search', tone: 'teal', label: 'Recherche', sub: '« camus »' },
        { icon: 'list', tone: 'teal', label: 'Résultats', sub: 'je choisis' },
        { icon: 'book', tone: 'yellow', label: 'Fiche du livre', sub: 'disponible ?' },
        { icon: 'map', tone: 'yellow', label: 'Lieu de retrait', sub: 'Jaurès' },
        { icon: 'check', tone: 'green', label: 'Confirmation', sub: 'c’est réservé' },
      ]}
    />
    <div className={b.on(6)} style={{ position: 'absolute', left: 120, top: 640, width: 1680, boxSizing: 'border-box', background: T.coral.bg, borderRadius: 'var(--osd-radius)', boxShadow: `inset 0 0 0 2px ${mix(C.coral, 45)}`, padding: '22px 30px', display: 'flex', alignItems: 'center', gap: 24 }}>
      <IconTile name="alert" tone="coral" size={60} />
      <div>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 27, color: T.coral.fg }}>Et si le livre est indisponible ?</div>
        <div style={{ marginTop: 4, fontSize: 23, color: C.ink }}>Fiche du livre → « Rejoindre la liste d’attente » → notification quand il revient. Un chemin alternatif à dessiner aussi.</div>
      </div>
    </div>
    <Hint cls={A.fade} style={{ position: 'absolute', left: 120, top: 830, ...dl(500) }}>
      Les cas d’erreur et les chemins alternatifs font partie du parcours : c’est là que les utilisateurs se perdent.
    </Hint>
  </Frame>
);

// ─── Crazy 8s ───────────────────────────────────────────────────────────────
const M4_Crazy8: Page = () => (
  <Frame mod={4} kind="exercice">
    <Title>Crazy 8s : huit idées en huit minutes</Title>
    <Lede w={1000}>Chacun sur une feuille personnelle, pliée en huit. Un écran : la fiche du livre. Une minute par case, sans gomme.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 320, width: 960, height: 560, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridTemplateRows: 'repeat(2, 1fr)', background: '#FFFDF7', boxShadow: SHADOW, borderRadius: 8, ...dl(150) }}>
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} style={{ position: 'relative', borderRight: i % 4 < 3 ? '2px dashed #D9D2C3' : 'none', borderBottom: i < 4 ? '2px dashed #D9D2C3' : 'none', padding: 20 }}>
          <span style={{ position: 'absolute', left: 12, top: 8, fontFamily: '"Comic Sans MS", cursive', fontSize: 20, color: '#B9AE97' }}>{i + 1}</span>
          <svg width={180} height={220} viewBox="0 0 180 220" style={{ marginTop: 18 }} className={A.fade}>
            <g fill="none" stroke="#555" strokeWidth={2.2} strokeLinecap="round">
              {i % 2 ? <rect x={20} y={10} width={60} height={86} /> : <rect x={60} y={10} width={60} height={86} />}
              <path d={i % 3 ? 'M20 118 H150 M20 138 H110' : 'M20 118 H120 M20 138 H150'} />
              <rect x={20} y={i % 4 === 3 ? 160 : 176} width={140} height={28} rx={6} />
            </g>
          </svg>
        </div>
      ))}
    </div>
    <div style={{ position: 'absolute', left: 1160, top: 320, width: 640, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Timer id="m4-crazy8" minutes={8} label="Crazy 8s" compact cls={A.right} style={dl(300)} />
      <Card cls={A.right} tone="yellow" icon="bulb" title="Les règles" style={dl(400)}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Bullet size={21} tone="yellow">La quantité avant la qualité</Bullet>
          <Bullet size={21} tone="yellow">Variez : bouton en haut, en bas, liste, carte…</Bullet>
          <Bullet size={21} tone="yellow">Pas de beau dessin, des rectangles suffisent</Bullet>
          <Bullet size={21} tone="yellow">Puis entourez vos deux meilleures idées</Bullet>
        </div>
      </Card>
      <Hint cls={A.fade} style={dl(600)}>
        Pas de papier ? Une frame Figma découpée en 8, outil Plume uniquement.
      </Hint>
    </div>
  </Frame>
);

// ─── Annotated example ──────────────────────────────────────────────────────
const Note = ({ x, y, n, title, children }: { x: number; y: number; n: number; title: string; children: ReactNode }) => (
  <div className={b.on(n)} style={{ position: 'absolute', left: x, top: y, width: 520, boxSizing: 'border-box', background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '14px 20px', borderLeft: `6px solid ${modC(4)}` }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Num n={n} tone="yellow" size={32} />
      <span style={{ fontFamily: display, fontWeight: 800, fontSize: 22, color: C.ink }}>{title}</span>
    </div>
    <div style={{ marginTop: 6, fontSize: 20, lineHeight: 1.4, color: C.soft }}>{children}</div>
  </div>
);

const M4_Example: Page = () => (
  <Frame mod={4} beats={4}>
    <Title>Un wireframe annoté : l’écran des résultats</Title>
    <div className={A.in} style={{ position: 'absolute', left: 780, top: 200, ...dl(100) }}>
      <Phone s={0.95}>
        <ScreenResults fid="wf" />
      </Phone>
    </div>
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <Arrow x1={640} y1={330} x2={830} y2={300} n={1} color={modC(4)} w={3} head={14} />
      <Arrow x1={640} y1={560} x2={850} y2={350} n={2} color={modC(4)} w={3} head={14} />
      <Arrow x1={1280} y1={420} x2={1080} y2={470} n={3} color={modC(4)} w={3} head={14} />
      <Arrow x1={1280} y1={830} x2={1050} y2={920} n={4} color={modC(4)} w={3} head={14} />
    </svg>
    <Note x={120} y={280} n={1} title="Recherche pré-remplie">
      Elle rappelle la requête : on peut la corriger sans revenir en arrière.
    </Note>
    <Note x={120} y={510} n={2} title="Filtres en puces">
      « Disponible » d’abord : c’est la question de Yanis.
    </Note>
    <Note x={1280} y={360} n={3} title="Une ligne = un livre">
      Couverture, titre, auteur, disponibilité. Toute la ligne est cliquable → fiche.
    </Note>
    <Note x={1280} y={760} n={4} title="Navigation stable">
      Barre d’onglets fixe, onglet actif marqué : on sait où l’on est.
    </Note>
  </Frame>
);

// ─── Atelier 1, step A ──────────────────────────────────────────────────────
const M4_A1a: Page = () => (
  <AtelierPage
    mod={4}
    n="Atelier 1 · Étape A"
    title="Le parcours, l’accueil, les résultats"
    objective="Poser le parcours et les deux premiers écrans de Bouquin en basse fidélité, en gris."
    deliver="Une page « Atelier 1 · Wireframes » : le parcours en six étapes, et deux frames téléphone : Accueil et Résultats."
    minutes={30}
    timerId="a1-etape-a"
    tools="Figma (votre brouillon) · vos esquisses · le brief Bouquin collé dans le Chat"
    crit={
      <>
        <CheckItem id="gr" size={21}>Uniquement des gris</CheckItem>
        <CheckItem id="lb" size={21}>De vrais libellés pour boutons et champs</CheckItem>
        <CheckItem id="al" size={21}>Les listes en auto layout</CheckItem>
      </>
    }
  >
    <Do n={1}>Créez la page « Atelier 1 · Wireframes ».</Do>
    <Do n={2}>En haut de la page, écrivez le parcours : six étiquettes reliées par des flèches (Accueil → … → Confirmation).</Do>
    <Do n={3}>Frame « Accueil » : salutation, recherche, carte « Mes prêts », nouveautés, barre d’onglets.</Do>
    <Do n={4}>Frame « Résultats » : la recherche avec la requête, les filtres, quatre résultats (couverture, titre, auteur, disponibilité).</Do>
    <Do n={5}>Annotez à côté, en petit : ce qui est cliquable, où cela mène.</Do>
    <Bonus>Faites de la ligne de résultat un composant, et utilisez quatre instances.</Bonus>
  </AtelierPage>
);

// ─── Check-in ───────────────────────────────────────────────────────────────
const M4_Point: Page = () => (
  <Frame mod={4} kind="atelier" label="Atelier 1 · Point d’étape">
    <Title>Point d’étape : où en êtes-vous ?</Title>
    <Lede>Annoncez le numéro de votre étape. Quelqu’un est bloqué ? On partage son écran deux minutes.</Lede>
    <Poll cls={A.in} style={{ position: 'absolute', left: 120, top: 300, width: 900, ...dl(150) }}>
      <PollRow id="s1" tone="grey" label="1 · Le parcours" />
      <PollRow id="s2" tone="yellow" label="2 · L’accueil est en cours" />
      <PollRow id="s3" tone="yellow" label="3 · L’accueil est fait, les résultats en cours" />
      <PollRow id="s4" tone="green" label="4 · Les deux écrans sont faits" />
      <PollRow id="s5" tone="violet" label="5 · J’attaque le bonus" />
    </Poll>
    <div style={{ position: 'absolute', left: 1100, top: 300, width: 700, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card cls={A.right} tone="yellow" icon="layout" title="La liste ne s’aligne pas ?" style={dl(250)}>
        Sélectionnez les lignes, <Kbd>Maj + A</Kbd> : auto layout vertical, espacement 16.
      </Card>
      <Card cls={A.right} tone="yellow" icon="eye" title="Vous fignolez ?" style={dl(350)}>
        Pas d’icônes détaillées ni d’ombres : un wireframe doit rester rapide à changer.
      </Card>
      <Card cls={A.right} tone="yellow" icon="hourglass" title="En retard ?" style={dl(450)}>
        Faites d’abord les quatre écrans grossièrement, puis détaillez.
      </Card>
    </div>
  </Frame>
);

// ─── Atelier 1, step B ──────────────────────────────────────────────────────
const M4_A1b: Page = () => (
  <AtelierPage
    mod={4}
    n="Atelier 1 · Étape B"
    title="La fiche, le retrait, la confirmation"
    objective="Compléter le parcours, y compris le cas où le livre est indisponible."
    deliver="Trois frames de plus (Fiche du livre, Choix du retrait, Confirmation) et la variante « Fiche · indisponible », annotées."
    minutes={25}
    timerId="a1-etape-b"
    tools="Figma (votre brouillon) · les personas Claire et Yanis"
    crit={
      <>
        <CheckItem id="ac" size={21}>Une action principale par écran</CheckItem>
        <CheckItem id="in" size={21}>Le cas « indisponible » est prévu</CheckItem>
        <CheckItem id="cf" size={21}>La confirmation dit quoi, où, quand</CheckItem>
      </>
    }
  >
    <Do n={1}>Frame « Fiche du livre » : couverture, titre, auteur, disponibilité, et le bouton principal en bas, à portée de pouce.</Do>
    <Do n={2}>Frame « Choix du retrait » : un panneau qui monte sur la fiche, avec les deux lieux et leurs horaires.</Do>
    <Do n={3}>Frame « Confirmation » : ce qui est réservé, où, à partir de quand, et la suite.</Do>
    <Do n={4}>Dupliquez la fiche → « Fiche · indisponible » : quel message, quel bouton ?</Do>
    <Do n={5}>Relisez avec les yeux de Claire, puis avec ceux de Yanis : notez une amélioration pour chacun.</Do>
    <Bonus>Dessinez l’état « Aucun résultat » de la recherche : que propose-t-on ?</Bonus>
  </AtelierPage>
);

// ─── Self-check ─────────────────────────────────────────────────────────────
const M4_Check: Page = () => (
  <Frame mod={4} kind="exercice">
    <Title>Auto-vérification de vos wireframes</Title>
    <Lede>Chacun compte pour soi ; je coche à l’écran pour illustrer.</Lede>
    <Checklist style={{ position: 'absolute', left: 120, top: 290, width: 1680 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 560px', gap: 14, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <CheckItem id="c1" size={22} tone="yellow">Le parcours complet, en six étapes</CheckItem>
          <CheckItem id="c2" size={22} tone="yellow">Quatre écrans et la variante « indisponible »</CheckItem>
          <CheckItem id="c3" size={22} tone="yellow">Uniquement des gris</CheckItem>
          <CheckItem id="c4" size={22} tone="yellow">De vrais libellés, pas de « Lorem »</CheckItem>
          <CheckItem id="c5" size={22} tone="yellow">Une seule action principale par écran</CheckItem>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <CheckItem id="c6" size={22} tone="yellow">Titre, disponibilité, action : hiérarchie claire</CheckItem>
          <CheckItem id="c7" size={22} tone="yellow">Les éléments liés sont groupés</CheckItem>
          <CheckItem id="c8" size={22} tone="yellow">Cibles tactiles d’au moins 44 px</CheckItem>
          <CheckItem id="c9" size={22} tone="yellow">Frames et calques nommés</CheckItem>
          <CheckItem id="c10" size={22} tone="yellow">Annotations : ce qui est cliquable</CheckItem>
        </div>
        <CheckScore
          max={10}
          label="Vos wireframes"
          levels={[
            { min: 0, text: 'On commence : reprenez les critères un par un.', tone: 'coral' },
            { min: 5, text: 'Bonne base : complétez les points manquants ce soir ou demain matin.', tone: 'yellow' },
            { min: 8, text: 'Prêts pour le prototype de demain !', tone: 'green' },
          ]}
        />
      </div>
    </Checklist>
    <Callout cls={A.in} title="Pourquoi 44 px ?" tone="blue" icon="pointer" size={22} style={{ position: 'absolute', left: 120, top: 760, width: 1680, ...dl(400) }}>
      Les recommandations d’Apple : 44 × 44 points ; celles de Material : 48 × 48 dp. Le WCAG 2.2 fixe un minimum de 24 × 24 px (niveau AA).
    </Callout>
  </Frame>
);

// ─── Restitution ────────────────────────────────────────────────────────────
const M4_Restit: Page = () => (
  <Frame mod={4} kind="atelier" label="Atelier 1 · Restitution">
    <Title>Restitution : deux ou trois volontaires</Title>
    <Lede>Partage d’écran, deux minutes chacun : votre parcours, un choix dont vous êtes fier, un doute.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1060, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
      {(
        [
          ['thumbUp', 'green', 'Un point fort', 'Ce qui aide vraiment Claire ou Yanis'],
          ['bulb', 'yellow', 'Une piste', 'Une amélioration concrète, réalisable'],
          ['chat', 'blue', 'Une question', 'Ce qu’un utilisateur se demanderait'],
        ] as [IconName, Tone, string, string][]
      ).map(([ic, tone, t, s], i) => (
        <div key={t} className={A.in} style={{ background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${STRONG[tone]}`, padding: '28px 26px', height: 330, boxSizing: 'border-box', ...dl(100 + i * 120) }}>
          <IconTile name={ic} tone={tone} size={70} />
          <div style={{ marginTop: 18, fontFamily: display, fontWeight: 800, fontSize: 29, color: C.ink }}>{t}</div>
          <div style={{ marginTop: 8, fontSize: 22, lineHeight: 1.4, color: C.soft }}>{s}</div>
        </div>
      ))}
    </div>
    <div style={{ position: 'absolute', left: 1260, top: 300, width: 540, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <Timer id="m4-restitution" minutes={10} label="Restitution" cls={A.right} style={dl(300)} />
      <Hint cls={A.fade} style={dl(500)}>
        Les autres : une capture de vos écrans dans le Chat, si vous le souhaitez.
      </Hint>
    </div>
    <Callout cls={A.in} title="Bienveillance" tone="rasp" icon="heart" size={23} style={{ position: 'absolute', left: 120, top: 700, width: 1060, ...dl(600) }}>
      On critique l’écran, pas la personne. Et on parle toujours au nom de l’utilisateur.
    </Callout>
  </Frame>
);

const M4_Synth: Page = () => (
  <SynthPage mod={4} title="Atelier 1 · Ce qu’il faut retenir" poste={<>Avant de coder votre prochain écran, faites-en un wireframe de dix minutes, et montrez-le à quelqu’un. Les questions arrivent plus tôt, et coûtent moins cher.</>}>
    <SynthRow n={1} tone="yellow" d={100}>
      <strong>Parcours d’abord</strong>, écrans ensuite : chaque étape devient un écran ou un état.
    </SynthRow>
    <SynthRow n={2} tone="yellow" d={220}>
      <strong>Esquisser large</strong> (Crazy 8s), puis choisir.
    </SynthRow>
    <SynthRow n={3} tone="yellow" d={340}>
      Un wireframe : <strong>gris, vrais libellés, annotations</strong>.
    </SynthRow>
    <SynthRow n={4} tone="yellow" d={460}>
      Penser aux <strong>chemins alternatifs</strong> : indisponible, aucun résultat, erreur.
    </SynthRow>
  </SynthPage>
);

// ═══ 48-j1 ═════════════════════════════════════════════════════════════

// ═══ Bilan du jour 1 (16:45–17:00) ══════════════════════════════════════════
const DayMod = ({ n, d, children }: { n: number; d: number; children: ReactNode }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'center', gap: 22, background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '18px 24px', ...dl(d) }}>
    <span style={{ width: 54, height: 54, borderRadius: 99, flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: modC(n), color: '#fff', fontFamily: display, fontWeight: 800, fontSize: 26 }}>{n}</span>
    <div style={{ fontSize: 25, lineHeight: 1.35, color: C.ink }}>{children}</div>
  </div>
);

const J1_Bilan: Page = () => (
  <Frame mod={9} label="Bilan du jour 1">
    <Title>Ce que nous avons fait aujourd’hui</Title>
    <div style={{ position: 'absolute', left: 120, top: 230, width: 1000, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <DayMod n={1} d={100}>
        <strong>UI et UX</strong> : l’expérience entière, et sa partie visible
      </DayMod>
      <DayMod n={2} d={200}>
        <strong>Principes</strong> : Gestalt, hiérarchie, typographie, couleur, contraste
      </DayMod>
      <DayMod n={3} d={300}>
        <strong>Outils</strong> : Figma, l’auto layout, les composants, les variables
      </DayMod>
      <DayMod n={4} d={400}>
        <strong>Atelier 1</strong> : le parcours et les wireframes de Bouquin
      </DayMod>
    </div>
    <div className={A.right} style={{ position: 'absolute', left: 1200, top: 230, width: 600, boxSizing: 'border-box', background: G.rasp, color: '#fff', borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '32px 36px', ...dl(500) }}>
      <Icon name="mic" size={52} color="#fff" />
      <div style={{ marginTop: 16, fontFamily: display, fontWeight: 800, fontSize: 36, lineHeight: 1.15 }}>Un mot pour la journée</div>
      <div style={{ marginTop: 14, fontSize: 24, lineHeight: 1.5 }}>Au micro, quelques secondes chacun : ce que vous retenez, ou ce qui reste flou.</div>
    </div>
  </Frame>
);

const J1_Demain: Page = () => (
  <Frame mod={9} label="Bilan du jour 1">
    <Title>Pour demain</Title>
    <div style={{ position: 'absolute', left: 120, top: 230, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
      <Card cls={A.in} tone="yellow" icon="layout" title="Gardez vos wireframes" style={{ height: 360, ...dl(100) }}>
        Ils sont la base du prototype de demain matin. Complétez-les si besoin : quatre écrans et la variante « indisponible ».
      </Card>
      <Card cls={A.in} tone="rasp" icon="phone" title="Option : l’appli Figma" style={{ height: 360, ...dl(220) }}>
        Installez l’application Figma sur votre téléphone : vous y testerez votre prototype comme une vraie appli.
      </Card>
      <Card cls={A.in} tone="blue" icon="calendar" title="Demain, 9 h" style={{ height: 360, ...dl(340) }}>
        Prototyper, tester avec des utilisateurs, passer au code, puis l’atelier 2 : tester et améliorer votre prototype.
      </Card>
    </div>
    <Quote cls={A.in} style={{ position: 'absolute', left: 120, top: 700, width: 1600, ...dl(500) }} by="À méditer ce soir">
      Si vous ne savez pas ce que l’utilisateur veut faire, aucun pixel ne vous sauvera.
    </Quote>
  </Frame>
);

// ═══ 50-j2 ═════════════════════════════════════════════════════════════

// ═══ Jour 2 · Reprise (9:00–9:15) ═══════════════════════════════════════════
const J2_Cover: Page = () => (
  <Frame mod={0} chrome={false}>
    <CoRing x={1480} y={540} r={300} sw={64} color={mix(C.rasp, 14)} delay={100} />
    <img src={logoComundi} alt="Comundi" className={A.fade} style={{ position: 'absolute', left: 104, top: 64, height: 150, width: 150, display: 'block' }} />
    <div style={{ position: 'absolute', left: 120, top: 340, width: 1100 }}>
      <Eyebrow cls={A.in} size={22}>
        UI et UX design pour les développeurs
      </Eyebrow>
      <h1 className={A.in} style={{ margin: '20px 0 0', fontFamily: display, fontWeight: 800, fontSize: 110, lineHeight: 1, letterSpacing: '-0.03em', color: C.ink, ...dl(120) }}>
        Jour 2
      </h1>
      <p className={A.in} style={{ margin: '26px 0 0', fontSize: 36, lineHeight: 1.35, color: C.soft, ...dl(240) }}>
        Prototypage et tests utilisateurs
      </p>
      <div className={A.in} style={{ marginTop: 40, display: 'flex', gap: 12, ...dl(360) }}>
        {(
          [
            [5, 'Prototypage'],
            [6, 'Tests utilisateurs'],
            [7, 'Intégration'],
            [8, 'Atelier 2'],
          ] as [number, string][]
        ).map(([n, t]) => (
          <span key={n} style={{ padding: '8px 18px', borderRadius: 99, background: modC(n), color: '#fff', fontFamily: display, fontWeight: 700, fontSize: 20, whiteSpace: 'nowrap' }}>
            {n} · {t}
          </span>
        ))}
      </div>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 1330, top: 160, ...dl(300) }}>
      <Phone s={0.95}>
        <ScreenDone fid="ui" />
      </Phone>
    </div>
  </Frame>
);

const J2_Rappel: Page = () => (
  <Frame mod={0} kind="qcm" beats={2} label="Reprise · Quiz flash">
    <Title>
      <span style={{ color: C.violet }}>Quiz flash</span> · Que reste-t-il d’hier ?
    </Title>
    <Qcm multi q="Parmi ces affirmations, lesquelles sont vraies ?" explain="Proximité, auto layout = flexbox : deux réflexes d’hier. Le seuil de 3 : 1 vaut pour le grand texte, pas pour les titres en général… et un wireframe reste en gris.">
      <Opt ok why="Oui : c’est la proximité. Un libellé doit être plus près de son champ que du champ voisin.">Des éléments proches sont perçus comme liés</Opt>
      <Opt why="Piège ! 3 : 1 suffit pour le grand texte (24 px ou 18,66 px gras) ; le texte normal exige 4,5 : 1. Un « titre » de 16 px n’est pas du grand texte.">Un contraste de 3 : 1 suffit pour tous les titres</Opt>
      <Opt ok why="Oui : direction, espacement, marges, Hug / Fill / Fixed se traduisent en flex-direction, gap, padding, fit-content / flex: 1 / width.">L’auto layout de Figma se traduit naturellement en flexbox</Opt>
      <Opt why="Piège ! Le wireframe reste en gris : on y discute la structure. Les couleurs viennent avec la maquette… ce matin.">Un wireframe doit déjà avoir les couleurs de la marque</Opt>
    </Qcm>
  </Frame>
);

const J2_Programme: Page = () => (
  <Frame mod={0} label="Reprise · Programme du jour">
    <Title>Programme du jour 2</Title>
    <div style={{ position: 'absolute', left: 120, top: 230, width: 1100, display: 'flex', flexDirection: 'column', gap: 6 }}>
      <ProgRow t="9:15" n={5} d={100}>
        Prototypage : de vos wireframes à un prototype cliquable
      </ProgRow>
      <ProgBreak t="10:45" d={160}>
        Pause
      </ProgBreak>
      <ProgRow t="11:00" n={6} d={220}>
        Tests utilisateurs : méthodes, animation, analyse
      </ProgRow>
      <ProgBreak t="12:30" d={280}>
        Déjeuner
      </ProgBreak>
      <ProgRow t="13:30" n={7} d={340}>
        Intégrer le design dans le développement
      </ProgRow>
      <ProgBreak t="14:40" d={400}>
        Pause
      </ProgBreak>
      <ProgRow t="14:55" n={8} d={460}>
        Atelier 2 · Test utilisateur et itération
      </ProgRow>
      <ProgRow t="16:40" icon="flag" d={520}>
        Plan d’action, évaluation, clôture
      </ProgRow>
    </div>
    <div className={A.right} style={{ position: 'absolute', left: 1300, top: 230, width: 500, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '28px 30px', ...dl(400) }}>
      <Eyebrow>Le fil rouge du jour</Eyebrow>
      <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 16, fontSize: 23, lineHeight: 1.4, color: C.ink }}>
        <div style={{ display: 'flex', gap: 14 }}>
          <Icon name="layout" size={28} color={modC(4)} /> Vos wireframes d’hier…
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          <Icon name="pointer" size={28} color={modC(5)} /> … deviennent un prototype…
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          <Icon name="users" size={28} color={modC(6)} /> … qu’on teste…
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          <Icon name="loop" size={28} color={modC(8)} /> … et qu’on améliore : la v2.
        </div>
      </div>
    </div>
  </Frame>
);

// ═══ 60-m5 ═════════════════════════════════════════════════════════════

// ═══ Module 5 · Prototypage (9:15–10:45) ═══════════════════════════════════

const M5_Section: Page = () => (
  <Section n={5} title="Prototypage" sub="Rendre vos wireframes cliquables : tester un parcours avant d’écrire une ligne de code." dur="1 h 30">
    <SecItem n={1}>Pourquoi et quoi prototyper</SecItem>
    <SecItem n={2}>Du wireframe à la maquette</SecItem>
    <SecItem n={3}>Interactions, transitions, superpositions</SecItem>
    <SecItem n={4}>Votre prototype cliquable de Bouquin</SecItem>
  </Section>
);

// ─── Why prototype ──────────────────────────────────────────────────────────
const M5_Why: Page = () => (
  <Frame mod={5} beats={1}>
    <Title>Pourquoi prototyper ?</Title>
    <Lede>Plus on avance, plus un changement coûte cher. Le prototype permet de se tromper là où c’est encore bon marché.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 290, width: 1040, height: 560, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, ...dl(100) }}>
      <svg width={1040} height={560} viewBox="0 0 1040 560">
        <line x1={90} y1={470} x2={990} y2={470} stroke={C.faint} strokeWidth={3} />
        <line x1={90} y1={470} x2={90} y2={50} stroke={C.faint} strokeWidth={3} />
        <text x={540} y={520} textAnchor="middle" style={{ fontFamily: 'var(--osd-font-body)', fontSize: 20, fill: C.muted }}>
          avancement du projet →
        </text>
        <text x={56} y={260} textAnchor="middle" transform="rotate(-90 56 260)" style={{ fontFamily: 'var(--osd-font-body)', fontSize: 20, fill: C.muted }}>
          coût d’un changement →
        </text>
        <path d="M100 450 C 420 440, 640 400, 760 300 S 920 90, 970 70" fill="none" stroke={C.rasp} strokeWidth={6} pathLength={1} className={A.draw} style={dl(300)} />
        {[
          [160, 448, 'Esquisse'],
          [330, 440, 'Wireframe'],
          [520, 420, 'Prototype'],
          [760, 300, 'Code'],
          [950, 80, 'Production'],
        ].map(([x, y, t], i) => (
          <g key={t as string}>
            <circle cx={x as number} cy={y as number} r={11} fill={i < 3 ? C.green : C.coral} className={A.dot} style={{ transformBox: 'fill-box', transformOrigin: 'center', ...dl(900 + i * 150) }} />
            <text x={x as number} y={(y as number) - 22} textAnchor={i === 4 ? 'end' : 'middle'} style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 21, fill: C.ink }}>
              {t as string}
            </text>
          </g>
        ))}
      </svg>
    </div>
    <div className={b.on(1)} style={{ position: 'absolute', left: 1220, top: 290, width: 580, boxSizing: 'border-box', background: G.rasp, color: '#fff', borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '32px 36px' }}>
      <Icon name="target" size={52} color="#fff" />
      <div style={{ marginTop: 16, fontFamily: display, fontWeight: 800, fontSize: 34, lineHeight: 1.15 }}>Un prototype répond à une question</div>
      <div style={{ marginTop: 14, fontSize: 23, lineHeight: 1.5 }}>« Claire comprend-elle où récupérer son livre ? » « Yanis réserve-t-il en moins de 30 secondes ? » Sans question, on fabrique une démo, pas un prototype.</div>
    </div>
  </Frame>
);

// ─── Types of prototypes ────────────────────────────────────────────────────
const M5_Types: Page = () => (
  <Frame mod={5} beats={4}>
    <Title>Quel prototype, pour quelle question ?</Title>
    <Table
      cls={A.in}
      style={{ position: 'absolute', left: 120, top: 220, width: 1680, ...dl(100) }}
      cols="300px 1fr 1fr 240px"
      size={22}
      hi={1}
      head={['Prototype', 'Ce qu’il permet de tester', 'Limites', 'Effort']}
      rows={[
        ['Papier', 'Le parcours, le vocabulaire, l’ordre des étapes', 'Il faut un « humain-ordinateur » qui change les feuilles', '★☆☆☆'],
        ['Wireframes cliquables', 'La navigation, la compréhension des écrans', 'Pas l’esthétique ni la confiance', '★★☆☆'],
        ['Haute fidélité', 'Le détail : libellés, états, micro-interactions, désirabilité', 'On s’y attache ; les testeurs commentent la couleur', '★★★☆'],
        ['Codé (HTML, React)', 'Les vraies données, la performance, l’accessibilité', 'Plus long ; tentation de le livrer tel quel', '★★★★'],
      ]}
    />
    <Callout cls={A.fade} title="Aujourd’hui" tone="rasp" icon="pointer" size={24} style={{ position: 'absolute', left: 120, top: 780, width: 1680, ...dl(400) }}>
      Des wireframes cliquables, avec une touche de style : assez pour tester le parcours de Bouquin cet après-midi.
    </Callout>
  </Frame>
);

// ─── From wireframe to UI ───────────────────────────────────────────────────
const M5_WfToUi: Page = () => {
  const [ui, setUi] = useState(false);
  return (
    <Frame mod={5} kind="demo">
      <Title>Du wireframe à la maquette</Title>
      <Lede w={980}>Même structure ; on ajoute les tokens : couleurs, typographie, rayons, images, états.</Lede>
      <div className={A.in} style={{ position: 'absolute', left: 1250, top: 150, ...dl(150) }}>
        <Phone s={1}>
          <div style={{ position: 'absolute', inset: 0, opacity: ui ? 0 : 1, transition: 'opacity 500ms' }}>
            <ScreenBook fid="wf" />
          </div>
          <div style={{ position: 'absolute', inset: 0, opacity: ui ? 1 : 0, transition: 'opacity 500ms' }}>
            <ScreenBook fid="ui" />
          </div>
        </Phone>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 300, width: 1020, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className={A.in} style={dl(200)}>
          <Toggle on={ui} onChange={setUi} label={ui ? 'Maquette (tokens appliqués)' : 'Wireframe'} tone="rasp" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 18, marginTop: 10 }}>
          {(
            [
              ['palette', 'Couleurs', 'primaire vert bouquin, statut « disponible »'],
              ['type', 'Typographie', 'serif pour les titres de livres, sans pour l’interface'],
              ['frame', 'Rayons et ombres', '12 px partout, une seule ombre douce'],
              ['image', 'Images', 'les vraies couvertures, même en prototype'],
              ['component', 'Composants', 'bouton, puce de statut, barre d’onglets'],
              ['check', 'États', 'désactivé, sélectionné, chargement'],
            ] as [IconName, string, string][]
          ).map(([ic, t, s], i) => (
            <div key={t} className={A.left} style={{ display: 'flex', gap: 16, alignItems: 'center', background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '16px 18px', ...dl(300 + i * 90) }}>
              <IconTile name={ic} tone="rasp" size={52} />
              <div>
                <div style={{ fontFamily: display, fontWeight: 800, fontSize: 22, color: C.ink }}>{t}</div>
                <div style={{ fontSize: 19, color: C.soft }}>{s}</div>
              </div>
            </div>
          ))}
        </div>
        <Callout cls={A.in} title="Astuce" tone="yellow" size={22} style={dl(900)}>
          Dupliquez la page des wireframes avant d’habiller : vous gardez la version grise pour discuter de la structure.
        </Callout>
      </div>
    </Frame>
  );
};

// ─── Design systems & UI kits ───────────────────────────────────────────────
const M5_DesignSystem: Page = () => (
  <Frame mod={5}>
    <Title>Ne réinventez pas le bouton</Title>
    <Lede>Un design system : des composants, des tokens et des règles d’usage, partagés entre design et code.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
      <Card cls={A.in} tone="blue" icon="grid" title="Des systèmes publics" style={{ height: 330, ...dl(100) }}>
        Material Design 3 (Google), Human Interface Guidelines (Apple), Système de design de l’État (DSFR)… Avec leurs kits Figma et leurs bibliothèques de code.
      </Card>
      <Card cls={A.in} tone="violet" icon="component" title="Les composants de base" style={{ height: 330, ...dl(220) }}>
        Bouton, champ, case, liste, carte, barre de navigation, panneau, message. Chacun avec tous ses états.
      </Card>
      <Card cls={A.in} tone="rasp" icon="book" title="La documentation" style={{ height: 330, ...dl(340) }}>
        Quand utiliser quoi : « un seul bouton principal par écran », « un message d’erreur sous le champ ». C’est elle qui fait la cohérence.
      </Card>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 680, width: 1680, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '24px 30px', display: 'flex', alignItems: 'center', gap: 22, ...dl(500) }}>
      <Eyebrow c={C.muted} size={18}>
        États d’un champ
      </Eyebrow>
      {[
        ['Défaut', C.rule, C.ink, ''],
        ['Focus', TL.green, C.ink, '0 0 0 4px rgba(31,122,90,.2)'],
        ['Erreur', '#D32F2F', C.ink, ''],
        ['Désactivé', C.rule, C.faint, ''],
      ].map(([t, bd, fg, sh]) => (
        <div key={t} style={{ flex: 1 }}>
          <div style={{ fontSize: 17, color: C.muted, marginBottom: 6 }}>{t}</div>
          <div style={{ height: 50, borderRadius: 10, boxShadow: `inset 0 0 0 2px ${bd}${sh ? `, ${sh}` : ''}`, background: t === 'Désactivé' ? C.panel : '#fff', display: 'flex', alignItems: 'center', padding: '0 14px', fontSize: 20, color: fg }}>
            camus
          </div>
        </div>
      ))}
    </div>
  </Frame>
);

// ─── Anatomy of an interaction ──────────────────────────────────────────────
// Interaction builder: the four settings of a Figma interaction, played live
// on the phone, with the equivalent code.
type ITrig = 'click' | 'hover' | 'delay';
type IAct = 'overlay' | 'nav' | 'back';
type IAnim = 'instant' | 'dissolve' | 'slide' | 'smart';
type ICurve = 'linear' | 'out' | 'spring';
const I_CURVE: Record<ICurve, string> = { linear: 'linear', out: 'cubic-bezier(0, 0, 0.2, 1)', spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)' };
const I_DEST: Record<IAct, string> = { overlay: 'Choix du retrait (panneau)', nav: 'Confirmation', back: 'Écran précédent : Résultats' };

const IxRow = ({ n, label, tone, children }: { n: number; label: string; tone: Tone; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '48px 150px 1fr', alignItems: 'center', gap: 12 }}>
    <Num n={n} tone={tone} size={36} />
    <span style={{ fontFamily: display, fontWeight: 800, fontSize: 21, color: C.ink }}>{label}</span>
    <div>{children}</div>
  </div>
);

const IxSheet = () => (
  <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, borderRadius: '24px 24px 0 0', background: '#fff', padding: '14px 20px 26px' }}>
    <div style={{ width: 44, height: 5, borderRadius: 3, background: '#D5DBD8', margin: '0 auto 14px' }} />
    <div style={{ fontSize: 19, fontWeight: 700, color: TL.ink }}>Où voulez-vous le récupérer ?</div>
    {[
      ['Médiathèque centrale', '12 place du Marché · ouverte jusqu’à 19 h'],
      ['Annexe Jaurès', '3 avenue Jaurès · la plus proche de chez vous'],
    ].map(([n, s], i) => (
      <div key={n} style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 14, boxShadow: `inset 0 0 0 ${i ? 2.5 : 1.5}px ${i ? TL.green : TL.line}` }}>
        <span style={{ width: 20, height: 20, borderRadius: 99, boxSizing: 'border-box', border: `${i ? 6 : 2}px solid ${i ? TL.green : '#B7C0BC'}` }} />
        <div>
          <div style={{ fontSize: 15.5, fontWeight: 700, color: TL.ink }}>{n}</div>
          <div style={{ fontSize: 13, color: TL.soft }}>{s}</div>
        </div>
      </div>
    ))}
  </div>
);

const IxLab = () => {
  const [trig, setTrig] = useState<ITrig>('click');
  const [act, setAct] = useState<IAct>('overlay');
  const [anim, setAnim] = useState<IAnim>('slide');
  const [dur, setDur] = useState(300);
  const [curve, setCurve] = useState<ICurve>('out');
  const [phase, setPhase] = useState<'idle' | 'trigger' | 'pre' | 'run'>('idle');
  const timers = useRef<number[]>([]);
  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clear, []);
  const later = (ms: number, f: () => void) => timers.current.push(window.setTimeout(f, ms));
  const reset = () => {
    clear();
    setPhase('idle');
  };
  const play = () => {
    clear();
    setPhase('idle');
    later(60, () => setPhase('trigger'));
    const wait = trig === 'delay' ? 900 : trig === 'hover' ? 700 : 420;
    later(60 + wait, () => setPhase('pre'));
    later(60 + wait + 40, () => setPhase('run'));
  };
  const change = <V,>(f: (v: V) => void) => (v: V) => {
    f(v);
    reset();
  };
  const d = anim === 'instant' ? 0 : dur;
  const trans = `${d}ms ${I_CURVE[curve]}`;
  const shown = phase === 'pre' || phase === 'run';
  const end = phase === 'run';
  // destination layer transform
  const from = anim === 'slide' ? (act === 'overlay' ? 'translateY(100%)' : act === 'nav' ? 'translateX(100%)' : 'translateX(-100%)') : anim === 'smart' ? 'scale(0.92)' : 'none';
  const op0 = anim === 'dissolve' || anim === 'smart' ? 0 : 1;
  const layer: CSSProperties = { position: 'absolute', inset: 0, transform: end ? 'none' : from, opacity: end ? 1 : op0, transition: end ? `transform ${trans}, opacity ${trans}` : 'none' };
  const verdict: [Tone, string] =
    trig === 'hover'
      ? ['coral', 'Au survol, sur un téléphone ? Le survol n’existe pas sur écran tactile.']
      : trig === 'delay'
        ? ['yellow', 'Après un délai : pour un écran de chargement, jamais pour une action de l’utilisateur.']
        : anim === 'instant'
          ? ['yellow', 'Instantané : efficace, mais aucune continuité : d’où vient ce qui apparaît ?']
          : dur < 150
            ? ['yellow', `${dur} ms : trop brusque, l’œil ne suit pas le mouvement.`]
            : dur <= 500
              ? curve === 'linear'
                ? ['yellow', `${dur} ms, mais linéaire : mécanique. Préférez une sortie douce.`]
                : ['green', `${dur} ms : ${dur <= 300 ? 'idéal pour un retour d’action' : 'idéal pour un changement d’écran'}${curve === 'spring' ? ' (ressort : ludique, à doser)' : ''}.`]
              : ['coral', `${dur} ms : trop lent, l’utilisateur attend l’interface.`];
  const evt = trig === 'click' ? 'click' : 'pointerenter';
  const call = act === 'overlay' ? 'sheet.showModal();' : act === 'nav' ? "router.navigate('/confirmation');" : 'history.back();';
  const prop = anim === 'dissolve' ? 'opacity' : anim === 'instant' ? 'none' : anim === 'smart' ? 'transform, opacity' : 'transform';
  return (
    <>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 270, width: 960, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '20px 28px', display: 'flex', flexDirection: 'column', gap: 14, ...dl(100) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 19, fontWeight: 700, color: '#333' }}>
          <AppTile id="figma" size={26} /> Prototype · bouton « Réserver ce livre » → interaction
        </div>
        <IxRow n={1} label="Déclencheur" tone="blue">
          <Seg options={[['click', 'Au clic'], ['hover', 'Au survol'], ['delay', 'Après délai']] as const} value={trig} onChange={change(setTrig)} tone="blue" size={17} />
        </IxRow>
        <IxRow n={2} label="Action" tone="violet">
          <Seg options={[['overlay', 'Superposition'], ['nav', 'Naviguer vers'], ['back', 'Retour']] as const} value={act} onChange={change(setAct)} tone="violet" size={17} />
        </IxRow>
        <IxRow n={3} label="Destination" tone="teal">
          <span style={{ fontSize: 20, fontWeight: 600, color: T.teal.fg }}>{I_DEST[act]}</span>
        </IxRow>
        <IxRow n={4} label="Animation" tone="rasp">
          <Seg options={[['instant', 'Instantané'], ['dissolve', 'Fondu'], ['slide', 'Glisser'], ['smart', 'Smart animate']] as const} value={anim} onChange={change(setAnim)} tone="rasp" size={17} />
        </IxRow>
        <div style={{ display: 'grid', gridTemplateColumns: '210px 1fr', alignItems: 'center', gap: 12, opacity: anim === 'instant' ? 0.4 : 1, transition: 'opacity 250ms' }}>
          <span style={{ fontSize: 19, color: C.soft, textAlign: 'right' }}>
            Durée <strong style={{ fontFamily: mono, color: C.ink }}>{dur} ms</strong>
          </span>
          <Range value={dur} onChange={change(setDur)} min={50} max={1500} step={50} w={680} tone="rasp" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '210px 1fr', alignItems: 'center', gap: 12, opacity: anim === 'instant' ? 0.4 : 1 }}>
          <span style={{ fontSize: 19, color: C.soft, textAlign: 'right' }}>Courbe</span>
          <Seg options={[['linear', 'Linéaire'], ['out', 'Sortie douce'], ['spring', 'Ressort']] as const} value={curve} onChange={change(setCurve)} tone="rasp" size={17} />
        </div>
        <div key={verdict[1]} className={A.fade} style={{ padding: '10px 16px', borderRadius: 12, background: T[verdict[0]].bg, fontSize: 19, lineHeight: 1.4, color: T[verdict[0]].fg, fontWeight: 600 }}>
          {verdict[1]}
        </div>
      </div>
      <Code cls={A.in} title="Côté code" size={18} style={{ position: 'absolute', left: 120, top: 776, width: 960, boxSizing: 'border-box', ...dl(300) }}>
        {trig === 'delay' ? (
          <>
            <Jk>setTimeout</Jk>(() =&gt; {'{'}
          </>
        ) : (
          <>
            button.<Jk>addEventListener</Jk>(<Js>'{evt}'</Js>, () =&gt; {'{'}
          </>
        )}
        {'  '}
        {call}
        {trig === 'delay' ? ' }, 800);' : ' });'}
        {'\n'}
        <Jc>{anim === 'instant' ? '/* pas de transition */' : `/* transition: ${prop} ${dur}ms ${I_CURVE[curve]}; */`}</Jc>
      </Code>
      <div className={A.right} style={{ position: 'absolute', left: 1150, top: 240, ...dl(200) }}>
        <Phone s={0.92}>
          <ScreenBook fid="ui" />
          {/* trigger visuals */}
          {phase === 'trigger' && trig === 'click' ? <div className={k('ix-tap')} style={{ position: 'absolute', left: 180, top: 586, width: 40, height: 40, marginLeft: -20, marginTop: -20, borderRadius: 99, background: 'rgba(255,255,255,.7)', zIndex: 25 }} /> : null}
          {phase === 'trigger' && trig === 'hover' ? (
            <div className={k('ix-hover')} style={{ position: 'absolute', left: 200, top: 590, zIndex: 25 }}>
              <Icon name="cursor" size={34} color={TL.ink} />
            </div>
          ) : null}
          {phase === 'trigger' && trig === 'delay' ? (
            <div style={{ position: 'absolute', left: 0, right: 0, top: 500, display: 'flex', justifyContent: 'center', zIndex: 25 }}>
              <span style={{ padding: '6px 14px', borderRadius: 99, background: TL.ink, color: '#fff', fontWeight: 700, fontSize: 15 }}>⏱ après 800 ms…</span>
            </div>
          ) : null}
          {/* destination */}
          {shown && act === 'overlay' ? (
            <>
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(20,30,25,.45)', zIndex: 20, opacity: end ? 1 : 0, transition: end ? `opacity ${anim === 'instant' ? 0 : dur}ms ease` : 'none' }} />
              <div style={{ ...layer, zIndex: 21 }}>
                <IxSheet />
              </div>
            </>
          ) : null}
          {shown && act === 'nav' ? (
            <div style={{ ...layer, zIndex: 21, background: TL.bg }}>
              <ScreenDone fid="ui" />
            </div>
          ) : null}
          {shown && act === 'back' ? (
            <div style={{ ...layer, zIndex: 21, background: '#fff' }}>
              <ScreenResults fid="ui" />
            </div>
          ) : null}
        </Phone>
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 1530, top: 300, width: 270, display: 'flex', flexDirection: 'column', gap: 14, ...dl(300) }}>
        <Btn icon="play" size={22} onClick={play}>
          Jouer
        </Btn>
        <Btn icon="reset" ghost size={20} onClick={reset}>
          Revenir
        </Btn>
        <div style={{ marginTop: 6, fontSize: 18, lineHeight: 1.45, color: C.muted }}>Changez un réglage, puis rejouez : comparez 100, 300 et 1 500 ms.</div>
      </div>
    </>
  );
};

CSS.push(`
@keyframes ${P}-ix-tap{0%{transform:scale(.3);opacity:.9}100%{transform:scale(3.2);opacity:0}}
.${P}-ix-tap{animation:${P}-ix-tap 420ms ease-out forwards}
@keyframes ${P}-ix-hover{0%{transform:translate(120px,160px)}100%{transform:translate(0,0)}}
.${P}-ix-hover{animation:${P}-ix-hover 600ms ${EASE} forwards}
`);

const M5_Anatomy: Page = () => (
  <Frame mod={5}>
    <Title>Anatomie d’une interaction dans Figma</Title>
    <Lede>Onglet « Prototype » : une flèche d’un élément vers une destination, puis quatre réglages. Essayez-les.</Lede>
    <IxLab />
  </Frame>
);

// ─── Live prototype demo ────────────────────────────────────────────────────
const ProtoDemo = () => {
  const [scr, setScr] = useState('home');
  const [hot, setHot] = useState(false);
  const steps: [string, string][] = [
    ['home', 'Accueil'],
    ['results', 'Résultats'],
    ['book', 'Fiche du livre'],
    ['pickup', 'Choix du retrait'],
    ['done', 'Confirmation'],
  ];
  const nav = (to: string) => setScr(to);
  return (
    <>
      <div style={{ position: 'absolute', left: 1240, top: 150 }}>
        <Phone s={1}>
          <div key={scr} className={A.fade} style={{ position: 'absolute', inset: 0, animationDuration: '300ms' } as CSSProperties}>
            {scr === 'home' ? <ScreenHome fid="ui" nav={nav} hot={hot} /> : null}
            {scr === 'results' ? <ScreenResults fid="ui" nav={nav} hot={hot} /> : null}
            {scr === 'book' ? <ScreenBook fid="ui" nav={nav} hot={hot} /> : null}
            {scr === 'pickup' ? <ScreenBook fid="ui" nav={nav} hot={hot} sheet /> : null}
            {scr === 'done' ? <ScreenDone fid="ui" nav={nav} hot={hot} /> : null}
          </div>
        </Phone>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 300, width: 1000, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {steps.map(([id, t], i) => {
          const on = id === scr;
          return (
            <div key={id} style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '14px 20px', borderRadius: 16, background: on ? T.rasp.bg : C.card, boxShadow: on ? `inset 0 0 0 2.5px ${C.rasp}` : SHADOW_SM, transition: 'all 300ms' }}>
              <Num n={i + 1} tone={on ? 'rasp' : 'grey'} size={40} />
              <span style={{ fontSize: 25, fontWeight: on ? 700 : 500, color: C.ink }}>{t}</span>
              {on ? (
                <span style={{ marginLeft: 'auto' }}>
                  <Tag tone="rasp" size={18}>
                    vous êtes ici
                  </Tag>
                </span>
              ) : null}
            </div>
          );
        })}
        <div style={{ display: 'flex', alignItems: 'center', gap: 26, marginTop: 14 }}>
          <Toggle on={hot} onChange={setHot} label="Montrer les zones cliquables" tone="blue" size={23} />
          <Btn icon="reset" ghost tone="grey" size={20} onClick={() => setScr('home')}>
            Recommencer
          </Btn>
        </div>
      </div>
    </>
  );
};

const M5_Demo: Page = () => (
  <Frame mod={5} kind="demo">
    <Title>Démo · Le prototype de Bouquin</Title>
    <Lede w={1040}>Cliquez dans le téléphone : recherche, résultat, Réserver, Annexe Jaurès… comme un vrai lecteur.</Lede>
    <ProtoDemo />
  </Frame>
);

// ─── Transitions & smart animate ────────────────────────────────────────────
const EASINGS: [string, string][] = [
  ['Linéaire', 'linear'],
  ['Sortie douce', 'cubic-bezier(0, 0, 0.2, 1)'],
  ['Entrée-sortie', 'cubic-bezier(0.4, 0, 0.2, 1)'],
  ['Ressort', EASE_BACK],
];

const AnimLab = () => {
  const [ms, setMs] = useState(300);
  const [ei, setEi] = useState(1);
  const [side, setSide] = useState(false);
  return (
    <>
      <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, height: 260, borderRadius: 'var(--osd-radius)', background: C.panel, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 50, left: side ? 1280 : 60, width: 330, height: 160, boxSizing: 'border-box', borderRadius: 18, background: '#fff', boxShadow: SHADOW, display: 'flex', gap: 16, padding: 18, transition: `left ${ms}ms ${EASINGS[ei][1]}` }}>
          <Cover fid="ui" w={84} h={124} t="Noces" c1="#C76B8E" c2="#7A2E4E" />
          <div>
            <div style={{ fontFamily: '"Georgia", serif', fontWeight: 700, fontSize: 24, color: TL.ink }}>Noces</div>
            <div style={{ fontSize: 17, color: TL.soft }}>Albert Camus</div>
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 600, width: 1000, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <Btn icon="play" tone="rasp" size={22} onClick={() => setSide((v) => !v)}>
            Rejouer
          </Btn>
          <div style={{ display: 'flex', gap: 8 }}>
            {EASINGS.map(([t], i) => (
              <Btn key={t} size={19} ghost={ei !== i} tone="blue" onClick={() => setEi(i)}>
                {t}
              </Btn>
            ))}
          </div>
        </div>
        <div>
          <Eyebrow c={C.rasp}>Durée · {ms} ms</Eyebrow>
          <div style={{ marginTop: 10 }}>
            <Range value={ms} onChange={setMs} min={100} max={1500} step={50} w={940} tone="rasp" />
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 1180, top: 600, width: 620, display: 'flex', flexDirection: 'column', gap: 12, fontSize: 22, lineHeight: 1.4, color: C.ink }}>
        <Bullet size={22} tone="rasp">150 à 300 ms pour un retour d’action</Bullet>
        <Bullet size={22} tone="rasp">300 à 500 ms pour un changement d’écran</Bullet>
        <Bullet size={22} tone="rasp">Sortie douce pour ce qui arrive</Bullet>
        <Bullet size={22} tone="rasp">
          Respecter <code>prefers-reduced-motion</code>
        </Bullet>
      </div>
    </>
  );
};

const M5_Animate: Page = () => (
  <Frame mod={5} kind="demo">
    <Title>Transitions et « smart animate »</Title>
    <Lede>Une animation explique un changement : d’où vient l’élément, où il va. Trop lente, elle agace ; trop rapide, on ne la voit pas.</Lede>
    <AnimLab />
    <Callout cls={A.fade} title="Smart animate" tone="blue" icon="sparkles" size={22} style={{ position: 'absolute', left: 120, top: 830, width: 1680, ...dl(400) }}>
      Figma anime les calques qui portent <strong>le même nom</strong> dans les deux frames : position, taille, couleur, opacité.
    </Callout>
  </Frame>
);

// ─── Overlays, scroll, interactive components, variables ────────────────────
const M5_Overlays: Page = () => (
  <Frame mod={5}>
    <Title>Au-delà des liens : quatre techniques utiles</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 26 }}>
      <Card cls={A.in} tone="rasp" icon="layers" title="Superpositions" style={{ height: 290, ...dl(100) }}>
        Ouvrir une frame par-dessus l’écran : panneau du bas (le choix du retrait), menu, fenêtre modale. Position, fond assombri, fermeture au clic extérieur.
      </Card>
      <Card cls={A.in} tone="blue" icon="arrow" title="Défilement et éléments fixes" style={{ height: 290, ...dl(220) }}>
        Défilement vertical ou horizontal (le carrousel des nouveautés) ; la barre d’onglets reste fixe (« position : fixe » à l’écran).
      </Card>
      <Card cls={A.in} tone="violet" icon="component" title="Composants interactifs" style={{ height: 290, ...dl(340) }}>
        Les interactions entre variantes d’un composant (case cochée ↔ non cochée, cœur vide ↔ plein) : définies une fois, actives sur toutes les instances.
      </Card>
      <Card cls={A.in} tone="teal" icon="gear" title="Variables et conditions" style={{ height: 290, ...dl(460) }}>
        Un compteur de réservations, une option mémorisée : « Définir la variable », « Si… sinon ». C’est un useState, dans le prototype.
      </Card>
    </div>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 880, ...dl(700) }}>
      Certaines fonctions avancées dépendent de l’offre : vérifié en novembre 2026.
    </Verified>
  </Frame>
);

// ─── Share & test on mobile ─────────────────────────────────────────────────
const M5_Share: Page = () => (
  <Frame mod={5}>
    <Title>Présenter, partager, tester sur téléphone</Title>
    <div style={{ position: 'absolute', left: 120, top: 230, width: 1000, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <SynthRow n={1} tone="rasp" d={100}>
        <strong>▶ Présenter</strong> : le prototype s’ouvre dans un onglet, depuis le point de départ.
      </SynthRow>
      <SynthRow n={2} tone="rasp" d={220}>
        <strong>Partager</strong> → lien du prototype, en lecture seule : c’est lui qu’on envoie à un testeur.
      </SynthRow>
      <SynthRow n={3} tone="rasp" d={340}>
        <strong>Appli Figma mobile</strong> : le prototype en plein écran, au pouce, comme une vraie appli.
      </SynthRow>
      <SynthRow n={4} tone="rasp" d={460}>
        <strong>Commentaires</strong> épinglés sur l’écran : les retours restent au bon endroit.
      </SynthRow>
      <SynthRow n={5} tone="rasp" d={580}>
        Un clic hors zone fait <strong>clignoter les zones cliquables</strong> : pratique pour vous, à désactiver pour un test.
      </SynthRow>
    </div>
    <div className={A.right} style={{ position: 'absolute', left: 1240, top: 170, ...dl(300) }}>
      <Phone s={0.98}>
        <ScreenHome fid="ui" hot nav={() => undefined} />
      </Phone>
    </div>
  </Frame>
);

// ─── Guided exercise: make your wireframes clickable ────────────────────────
const M5_Ex: Page = () => (
  <AtelierPage
    mod={5}
    n="Exercice guidé"
    kind="exercice"
    title="Rendre vos wireframes cliquables"
    objective="Transformer vos écrans d’hier en un prototype qui déroule le parcours principal, testable sur téléphone."
    deliver="Une page « Prototype v1 » : vos écrans légèrement habillés, reliés de l’accueil à la confirmation, avec retour et panneau de retrait."
    minutes={35}
    timerId="m5-prototype"
    tools="Figma (votre brouillon) · l’appli Figma sur téléphone (optionnel)"
    crit={
      <>
        <CheckItem id="pv" size={21}>Le parcours complet se joue en ▶</CheckItem>
        <CheckItem id="rt" size={21}>Le retour fonctionne partout</CheckItem>
        <CheckItem id="ov" size={21}>Le retrait s’ouvre en superposition</CheckItem>
      </>
    }
  >
    <Do n={1}>Dupliquez la page de l’atelier 1 → « Prototype v1 ». Ajoutez 2 ou 3 variables : couleur primaire, texte, rayon.</Do>
    <Do n={2}>Onglet Prototype : point de départ sur « Accueil ».</Do>
    <Do n={3}>Reliez Accueil → Résultats → Fiche (au clic, glisser vers la gauche).</Do>
    <Do n={4}>Flèche de retour : action « Retour ». Bouton « Réserver » : ouvrir « Choix du retrait » en superposition, en bas.</Do>
    <Do n={5}>Choix d’un lieu → Confirmation ; « Retour à l’accueil » → Accueil. Testez en ▶, puis sur téléphone.</Do>
    <Bonus>Reliez aussi la variante « Fiche · indisponible » : « Rejoindre la liste d’attente » → une confirmation adaptée.</Bonus>
  </AtelierPage>
);

// ─── Pitfalls ───────────────────────────────────────────────────────────────
const M5_Pitfalls: Page = () => (
  <Frame mod={5} beats={5}>
    <Title>Cinq pièges du prototype</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 22 }}>
      {(
        [
          ['route', 'Le chemin heureux seul', 'Pas d’erreur, pas d’indisponible : le test ne trouvera rien.'],
          ['palette', 'Trop beau, trop tôt', 'Les testeurs commentent les couleurs au lieu du parcours.'],
          ['link', 'Des liens morts', 'Un clic sans effet : le testeur pense avoir échoué.'],
          ['doc', 'Du faux texte', '« Lorem ipsum » ne se comprend pas ; les vrais contenus, si.'],
          ['heart', 'S’attacher', 'Un prototype est jetable : on le jette quand il a répondu.'],
        ] as [IconName, string, string][]
      ).map(([ic, t, s], i) => (
        <div key={t} className={b.on(i + 1)} style={{ height: 470, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${C.coral}`, padding: '28px 24px' }}>
          <IconTile name={ic} tone="coral" size={68} />
          <div style={{ marginTop: 20, fontFamily: display, fontWeight: 800, fontSize: 26, lineHeight: 1.15, color: C.ink }}>{t}</div>
          <div style={{ marginTop: 12, fontSize: 21, lineHeight: 1.45, color: C.soft }}>{s}</div>
        </div>
      ))}
    </div>
    <Callout cls={A.fade} title="Pour les développeurs" tone="blue" icon="code" size={23} style={{ position: 'absolute', left: 120, top: 760, width: 1680, ...dl(300) }}>
      Un prototype n’est pas une spécification complète : il manque toujours des états. Posez la question avant de coder.
    </Callout>
  </Frame>
);

const M5_Qcm: Page = () => (
  <QcmPage
    mod={5}
    n={5}
    title="Smart animate"
    q="Vous voulez que la couverture du livre grandisse de façon fluide entre l’écran des résultats et la fiche. Que faut-il pour que « smart animate » fonctionne ?"
    explain="Smart animate rapproche les calques de même nom (et de même hiérarchie) entre deux frames, puis anime leurs différences : position, taille, opacité, couleur."
  >
    <Opt why="Piège ! Les frames peuvent avoir la même taille ou non : ce n’est pas ce que regarde smart animate.">Que les deux frames aient exactement la même taille</Opt>
    <Opt why="Piège ! La superposition est une autre action ; smart animate s’applique aussi à une navigation classique.">Ouvrir la fiche en superposition</Opt>
    <Opt ok why="Oui : le calque « Couverture » doit porter le même nom dans les deux frames. Figma anime alors ses changements de taille et de position.">Que le calque de la couverture porte le même nom dans les deux frames</Opt>
    <Opt why="Piège ! Les variables servent à mémoriser un état ; smart animate n’en a pas besoin.">Créer une variable pour la taille de la couverture</Opt>
  </QcmPage>
);

const M5_Synth: Page = () => (
  <SynthPage mod={5} title="Module 5 · Ce qu’il faut retenir" poste={<>Avant votre prochaine fonctionnalité, prototypez le parcours en 30 minutes et faites-le essayer à un collègue. Notez où il hésite.</>}>
    <SynthRow n={1} tone="rasp" d={100}>
      Un prototype <strong>répond à une question</strong> ; on choisit sa fidélité en conséquence.
    </SynthRow>
    <SynthRow n={2} tone="rasp" d={220}>
      Une interaction : <strong>déclencheur, action, destination, animation</strong>.
    </SynthRow>
    <SynthRow n={3} tone="rasp" d={340}>
      Animations <strong>courtes et utiles</strong>, et le mouvement réduit respecté.
    </SynthRow>
    <SynthRow n={4} tone="rasp" d={460}>
      Prévoir les <strong>chemins alternatifs</strong> et éviter les liens morts.
    </SynthRow>
  </SynthPage>
);

// ═══ 70-m6 ═════════════════════════════════════════════════════════════

// ═══ Module 6 · Tests utilisateurs (11:00–12:30) ════════════════════════════

const M6_Section: Page = () => (
  <Section n={6} title="Tests utilisateurs" sub="Observer de vraies personnes utiliser votre interface : la méthode la plus rentable pour trouver ce qui ne va pas." dur="1 h 30">
    <SecItem n={1}>Pourquoi tester, et avec combien de personnes</SecItem>
    <SecItem n={2}>Les méthodes, et quand les utiliser</SecItem>
    <SecItem n={3}>Préparer et animer un test, même à distance</SecItem>
    <SecItem n={4}>Analyser les retours et itérer</SecItem>
  </Section>
);

const M6_NotYou: Page = () => (
  <Frame mod={6}>
    <Title>Vous n’êtes pas votre utilisateur</Title>
    <Lede>Vous connaissez le code, les règles métier, le vocabulaire interne. Impossible de « désapprendre » pour voir l’écran avec des yeux neufs.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
      <Card cls={A.in} tone="blue" icon="brain" title="La malédiction du savoir" style={{ height: 330, ...dl(100) }}>
        Ce qui est évident pour vous (« Annexe Jaurès », « prolonger ») ne l’est pas pour quelqu’un qui découvre l’appli.
      </Card>
      <Card cls={A.in} tone="violet" icon="users" title="Le faux consensus" style={{ height: 330, ...dl(220) }}>
        On croit que les autres pensent et agissent comme nous. Claire, 67 ans, n’utilise pas son téléphone comme vous.
      </Card>
      <Card cls={A.in} tone="rasp" icon="eye" title="Ce qu’on dit ≠ ce qu’on fait" style={{ height: 330, ...dl(340) }}>
        Demandez « Est-ce clair ? » : on vous dira oui. Observez : la personne hésite dix secondes. On observe.
      </Card>
    </div>
    <Quote cls={A.in} style={{ position: 'absolute', left: 120, top: 720, width: 1600, ...dl(550) }} by="Le principe de tout le module">
      Pour savoir si une interface marche, on ne demande pas : on regarde.
    </Quote>
  </Frame>
);

// ─── Methods matrix ─────────────────────────────────────────────────────────
const Meth = ({ x, y, t, focus = false, d }: { x: number; y: number; t: string; focus?: boolean; d: number }) => (
  <div className={cx(A.pop, focus ? b.hi(1) : undefined)} style={{ position: 'absolute', left: x, top: y, padding: '10px 18px', borderRadius: 99, background: focus ? C.rasp : '#fff', color: focus ? '#fff' : C.ink, boxShadow: SHADOW_SM, fontSize: 21, fontWeight: 600, whiteSpace: 'nowrap', ...dl(d) }}>
    {t}
  </div>
);

const M6_Methods: Page = () => (
  <Frame mod={6} beats={1}>
    <Title>Panorama des méthodes</Title>
    <div className={A.in} style={{ position: 'absolute', left: 260, top: 220, width: 1100, height: 680, borderRadius: 'var(--osd-radius)', background: C.card, boxShadow: SHADOW, ...dl(100) }}>
      <div style={{ position: 'absolute', left: 550, top: 20, bottom: 20, width: 2, background: C.rule }} />
      <div style={{ position: 'absolute', top: 340, left: 20, right: 20, height: 2, background: C.rule }} />
    </div>
    <div style={{ position: 'absolute', left: 120, top: 250, width: 120, fontFamily: display, fontWeight: 800, fontSize: 20, color: modFg(6), textAlign: 'right' }}>CE QU’ILS DISENT</div>
    <div style={{ position: 'absolute', left: 120, top: 800, width: 120, fontFamily: display, fontWeight: 800, fontSize: 20, color: modFg(6), textAlign: 'right' }}>CE QU’ILS FONT</div>
    <div style={{ position: 'absolute', left: 280, top: 912, fontFamily: display, fontWeight: 800, fontSize: 20, color: modFg(6) }}>QUALITATIF · pourquoi ?</div>
    <div style={{ position: 'absolute', left: 1080, top: 912, fontFamily: display, fontWeight: 800, fontSize: 20, color: modFg(6) }}>QUANTITATIF · combien ?</div>
    <Meth x={320} y={270} t="Entretiens" d={300} />
    <Meth x={460} y={400} t="Tri de cartes" d={400} />
    <Meth x={950} y={270} t="Questionnaires, SUS" d={500} />
    <Meth x={340} y={640} t="Test modéré à voix haute" focus d={600} />
    <Meth x={620} y={760} t="Test non modéré" d={700} />
    <Meth x={880} y={600} t="Premier clic · 5 secondes" d={800} />
    <Meth x={1050} y={720} t="Test A/B" d={900} />
    <Meth x={980} y={820} t="Statistiques d’usage" d={1000} />
    <div className={b.on(1)} style={{ position: 'absolute', left: 1420, top: 220, width: 380, boxSizing: 'border-box', background: T.rasp.bg, borderRadius: 'var(--osd-radius)', boxShadow: `inset 0 0 0 2.5px ${C.rasp}`, padding: '26px 28px' }}>
      <Eyebrow>Notre méthode</Eyebrow>
      <div style={{ marginTop: 12, fontFamily: display, fontWeight: 800, fontSize: 30, lineHeight: 1.15, color: C.ink }}>Le test modéré à voix haute</div>
      <div style={{ marginTop: 12, fontSize: 22, lineHeight: 1.45, color: C.soft }}>Une personne réalise des tâches et pense tout haut ; vous observez. Peu coûteux, très riche, faisable à distance.</div>
    </div>
  </Frame>
);

const M6_WhenWhat: Page = () => (
  <Frame mod={6} beats={5}>
    <Title>Quelle méthode pour quelle question ?</Title>
    <Table
      cls={A.in}
      style={{ position: 'absolute', left: 120, top: 220, width: 1680, ...dl(100) }}
      cols="1.2fr 1fr 0.9fr"
      size={23}
      hi={1}
      head={['Votre question', 'La méthode', 'Combien de personnes']}
      rows={[
        ['Le parcours de réservation est-il compréhensible ?', 'Test modéré à voix haute', '5 par profil'],
        ['Où clique-t-on d’abord pour prolonger un prêt ?', 'Test du premier clic', '20 à 50'],
        ['Les rubriques du menu sont-elles bien nommées ?', 'Tri de cartes, test d’arborescence', '15 à 30'],
        ['Quelle version du bouton fait réserver le plus ?', 'Test A/B en production', 'Des centaines, voire plus'],
        ['Les lecteurs sont-ils satisfaits de l’appli ?', 'Questionnaire SUS', '20 et plus'],
      ]}
    />
    <Callout cls={A.fade} title="Règle simple" tone="yellow" size={23} style={{ position: 'absolute', left: 120, top: 800, width: 1680, ...dl(400) }}>
      Le qualitatif dit <strong>pourquoi</strong> ça coince ; le quantitatif dit <strong>combien</strong>. On commence presque toujours par le pourquoi.
    </Callout>
  </Frame>
);

// ─── Five users (interactive curve) ─────────────────────────────────────────
const FiveUsers = () => {
  const [lp, setLp] = useState(31);
  const [n, setN] = useState(5);
  const L = lp / 100;
  const f = (k: number) => 1 - (1 - L) ** k;
  const X = (k: number) => 80 + (k / 15) * 860;
  const Y = (v: number) => 460 - v * 400;
  const pts = Array.from({ length: 16 }, (_, k) => `${X(k)},${Y(f(k))}`).join(' ');
  return (
    <>
      <div style={{ position: 'absolute', left: 120, top: 290, width: 1000, height: 540, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW }}>
        <svg width={1000} height={540} viewBox="0 0 1000 540">
          {[0, 0.25, 0.5, 0.75, 1].map((v) => (
            <g key={v}>
              <line x1={80} x2={940} y1={Y(v)} y2={Y(v)} stroke={C.rule} strokeWidth={1.5} />
              <text x={66} y={Y(v) + 6} textAnchor="end" style={{ fontFamily: mono, fontSize: 16, fill: C.muted }}>
                {v * 100} %
              </text>
            </g>
          ))}
          {[0, 5, 10, 15].map((k) => (
            <text key={k} x={X(k)} y={500} textAnchor="middle" style={{ fontFamily: mono, fontSize: 16, fill: C.muted }}>
              {k}
            </text>
          ))}
          <text x={510} y={530} textAnchor="middle" style={{ fontFamily: 'var(--osd-font-body)', fontSize: 18, fill: C.muted }}>
            nombre de testeurs
          </text>
          <polyline points={pts} fill="none" stroke={modC(6)} strokeWidth={6} strokeLinejoin="round" />
          <line x1={X(n)} x2={X(n)} y1={Y(0)} y2={Y(f(n))} stroke={C.rasp} strokeWidth={3} strokeDasharray="6 6" />
          <circle cx={X(n)} cy={Y(f(n))} r={12} fill={C.rasp} />
        </svg>
      </div>
      <div style={{ position: 'absolute', left: 1180, top: 290, width: 620, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 92, lineHeight: 1, color: C.rasp }}>{Math.round(f(n) * 100)} %</div>
        <div style={{ fontSize: 24, color: C.soft }}>
          des problèmes trouvés avec <strong>{n}</strong> testeur{n > 1 ? 's' : ''}
        </div>
        <div>
          <Eyebrow c={modFg(6)}>Testeurs · {n}</Eyebrow>
          <div style={{ marginTop: 10 }}>
            <Range value={n} onChange={setN} min={1} max={15} w={600} tone="teal" />
          </div>
        </div>
        <div>
          <Eyebrow c={modFg(6)}>Chaque testeur voit {lp} % des problèmes</Eyebrow>
          <div style={{ marginTop: 10 }}>
            <Range value={lp} onChange={setLp} min={10} max={50} w={600} tone="teal" />
          </div>
        </div>
      </div>
    </>
  );
};

const M6_Five: Page = () => (
  <Frame mod={6} kind="demo">
    <Title>Combien de testeurs ? Cinq, puis on recommence</Title>
    <Lede>Nielsen et Landauer (1993) : chaque nouveau testeur révèle surtout des problèmes déjà vus. La courbe s’aplatit vite.</Lede>
    <FiveUsers />
    <Callout cls={A.fade} title="Mieux vaut 3 × 5 que 1 × 15" tone="yellow" size={22} style={{ position: 'absolute', left: 120, top: 860, width: 1680, padding: '12px 24px', ...dl(400) }}>
      Cinq personnes <strong>par profil</strong> ; on corrige, puis on reteste. Le chiffre vaut pour le test qualitatif, pas pour les statistiques.
    </Callout>
  </Frame>
);

// ─── Test plan ──────────────────────────────────────────────────────────────
const M6_Plan: Page = () => (
  <Frame mod={6}>
    <Title>Préparer : le plan de test sur une page</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
      {(
        [
          ['target', 'Objectifs', 'Les 2 ou 3 questions auxquelles le test doit répondre.'],
          ['users', 'Participants', 'Qui ? Combien ? Comment les recruter ? (pas vos collègues de l’équipe)'],
          ['list', 'Scénarios', '3 à 5 tâches réalistes, formulées sans donner la solution.'],
          ['gauge', 'Mesures', 'Réussite, temps, erreurs, citations, une note de facilité.'],
          ['monitor', 'Matériel', 'Lien du prototype, outil de visio, grille d’observation, enregistrement.'],
          ['shield', 'Consentement', 'Accord écrit pour l’enregistrement ; données personnelles minimales (RGPD).'],
        ] as [IconName, string, string][]
      ).map(([ic, t, s], i) => (
        <Card key={t} cls={A.in} tone={i % 2 ? 'teal' : 'blue'} icon={ic} title={t} style={{ height: 250, ...dl(100 + i * 100) }}>
          {s}
        </Card>
      ))}
    </div>
    <Callout cls={A.fade} title="Durée d’une séance" tone="yellow" icon="clock" size={23} style={{ position: 'absolute', left: 120, top: 830, width: 1680, ...dl(800) }}>
      30 à 45 minutes : accueil, questions de contexte, 3 à 5 tâches, questions finales, remerciements.
    </Callout>
  </Frame>
);

// ─── Writing tasks ──────────────────────────────────────────────────────────
const TaskFront = ({ children }: { children: ReactNode }) => (
  <>
    <Eyebrow c={T.coral.fg}>Consigne à éviter</Eyebrow>
    <div style={{ marginTop: 14, fontFamily: display, fontWeight: 700, fontSize: 29, lineHeight: 1.25, color: C.ink }}>« {children} »</div>
    <div style={{ marginTop: 16, fontSize: 21, color: C.muted }}>Qu’est-ce qui ne va pas ?</div>
  </>
);
const TaskBack = ({ why, children }: { why: string; children: ReactNode }) => (
  <>
    <Eyebrow c={T.green.fg}>{why}</Eyebrow>
    <div style={{ marginTop: 12, fontSize: 23, lineHeight: 1.45, color: C.ink }}>« {children} »</div>
  </>
);

const M6_Tasks: Page = () => (
  <Frame mod={6} kind="exercice">
    <Title>Exercice · Réécrire une consigne de test</Title>
    <Lede>Trois consignes maladroites. Dites ce qui cloche, proposez mieux, puis je retourne.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, display: 'grid', gridTemplateColumns: 'repeat(3, 536px)', gap: 36 }}>
      <FlipCard cls={A.in} w={536} h={500} tone="coral" front={<TaskFront>Cliquez sur “Réserver ce livre”.</TaskFront>} back={<TaskBack why="Elle donne la solution">Vous voulez lire L’Étranger ce week-end. Faites en sorte de pouvoir le récupérer près de chez vous.</TaskBack>} />
      <FlipCard cls={A.in} style={dl(120)} w={536} h={500} tone="coral" front={<TaskFront>Trouvez la rubrique “Mes prêts” et utilisez la fonction de prolongation.</TaskFront>} back={<TaskBack why="Elle emploie le vocabulaire de l’appli">Votre livre est à rendre jeudi, mais vous ne l’avez pas fini. Voyez ce que vous pouvez faire.</TaskBack>} />
      <FlipCard cls={A.in} style={dl(240)} w={536} h={500} tone="coral" front={<TaskFront>Est-ce que vous aimez cette page d’accueil ?</TaskFront>} back={<TaskBack why="C’est une opinion, pas une tâche">Vous ouvrez l’appli pour la première fois. Que pouvez-vous y faire ? (puis on observe)</TaskBack>} />
    </div>
  </Frame>
);

// ─── Think-aloud & moderator posture ────────────────────────────────────────
const M6_ThinkAloud: Page = () => (
  <Frame mod={6} beats={2}>
    <Title>Animer : la voix haute et la posture du modérateur</Title>
    <Lede>« Dites tout ce qui vous passe par la tête : ce que vous cherchez, ce qui vous étonne. C’est l’appli qu’on teste, pas vous. »</Lede>
    <div className={b.on(1)} style={{ position: 'absolute', left: 120, top: 310, width: 820, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${C.green}`, padding: '28px 32px' }}>
      <Eyebrow c={T.green.fg}>À faire</Eyebrow>
      <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Bullet size={23} tone="green">Rassurer : on teste l’interface, pas la personne</Bullet>
        <Bullet size={23} tone="green">Se taire, et supporter les silences</Bullet>
        <Bullet size={23} tone="green">Relancer neutre : « Qu’attendez-vous ici ? »</Bullet>
        <Bullet size={23} tone="green">Renvoyer les questions : « À votre avis ? »</Bullet>
        <Bullet size={23} tone="green">Noter les faits et les citations exactes</Bullet>
      </div>
    </div>
    <div className={b.on(2)} style={{ position: 'absolute', left: 980, top: 310, width: 820, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${C.coral}`, padding: '28px 32px' }}>
      <Eyebrow c={T.coral.fg}>À éviter</Eyebrow>
      <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Bullet size={23} tone="coral">Aider, montrer, expliquer l’écran</Bullet>
        <Bullet size={23} tone="coral">Défendre votre design (« en fait, il suffit de… »)</Bullet>
        <Bullet size={23} tone="coral">Les questions orientées : « C’est clair, non ? »</Bullet>
        <Bullet size={23} tone="coral">Demander ce qu’il faudrait faire à la place</Bullet>
        <Bullet size={23} tone="coral">Être plusieurs observateurs visibles</Bullet>
      </div>
    </div>
    <Hint cls={A.fade} style={{ position: 'absolute', left: 120, top: 820, ...dl(400) }}>
      Si la personne est bloquée plus de 2 minutes : notez l’échec, puis aidez-la à passer à la tâche suivante.
    </Hint>
  </Frame>
);

// ─── Remote testing ─────────────────────────────────────────────────────────
const M6_Remote: Page = () => (
  <Frame mod={6}>
    <Title>Tester à distance</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 32 }}>
      <div className={A.in} style={{ height: 520, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${modC(6)}`, padding: '28px 32px', ...dl(100) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <AppTile id="teams" size={50} />
          <AppTile id="zoom" size={50} />
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 30, color: C.ink }}>Modéré, en visio</div>
        </div>
        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Bullet size={22} tone="teal">Le participant ouvre le lien du prototype et partage son écran</Bullet>
          <Bullet size={22} tone="teal">Vous animez, un collègue prend des notes, caméra coupée</Bullet>
          <Bullet size={22} tone="teal">Enregistrement avec l’accord écrit du participant</Bullet>
          <Bullet size={22} tone="teal">Sur téléphone : appli Figma, ou partage d’écran mobile</Bullet>
        </div>
        <Tag tone="teal" size={20} style={{ marginTop: 22 }}>
          Riche · on peut relancer · 30 à 45 min
        </Tag>
      </div>
      <div className={A.in} style={{ height: 520, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${C.violet}`, padding: '28px 32px', ...dl(250) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <AppTile id="maze" size={50} />
          <AppTile id="lyssna" size={50} />
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 30, color: C.ink }}>Non modéré, en ligne</div>
        </div>
        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Bullet size={22} tone="violet">Une plateforme envoie les tâches et enregistre les parcours</Bullet>
          <Bullet size={22} tone="violet">Taux de réussite, chemins, clics : calculés automatiquement</Bullet>
          <Bullet size={22} tone="violet">Importe directement un prototype Figma</Bullet>
          <Bullet size={22} tone="violet">Panels de testeurs payants, offres gratuites limitées</Bullet>
        </div>
        <Tag tone="violet" size={20} style={{ marginTop: 22 }}>
          Rapide · plus de monde · pas de relance
        </Tag>
      </div>
    </div>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 790, ...dl(500) }}>
      Outils cités à titre d’exemple, offres vérifiées en novembre 2026 : revérifiez avant chaque session.
    </Verified>
  </Frame>
);

// ─── Live demo with a volunteer ─────────────────────────────────────────────
const M6_DemoLive: Page = () => (
  <Frame mod={6} kind="demo">
    <Title>Démo en direct : un test modéré, avec un volontaire</Title>
    <Lede>Le volontaire découvre le prototype et pense à voix haute. Les autres observent et notent pour eux.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 300, width: 760, boxSizing: 'border-box', background: G.rasp, color: '#fff', borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '28px 32px', ...dl(100) }}>
      <Eyebrow c="#fff">La tâche</Eyebrow>
      <div style={{ marginTop: 12, fontFamily: display, fontWeight: 700, fontSize: 30, lineHeight: 1.3 }}>
        « Vous voulez lire L’Étranger d’Albert Camus ce week-end. Faites en sorte de pouvoir le récupérer à l’annexe la plus proche de chez vous. »
      </div>
    </div>
    <Timer id="m6-demo-test" minutes={6} label="Test en direct" compact cls={A.in} style={{ position: 'absolute', left: 120, top: 620, width: 760, ...dl(250) }} />
    <div className={A.right} style={{ position: 'absolute', left: 960, top: 300, width: 840, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '24px 28px', ...dl(300) }}>
      <Eyebrow c={modFg(6)}>Votre grille d’observation (document personnel)</Eyebrow>
      <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', border: `1.5px solid ${C.rule}`, borderRadius: 12, overflow: 'hidden' }}>
        {['Ce que je vois', 'Ce qu’il dit', 'Ce que j’en pense'].map((h) => (
          <div key={h} style={{ padding: '12px 14px', background: C.panel, fontWeight: 700, fontSize: 20, color: C.ink }}>
            {h}
          </div>
        ))}
        {[
          ['Hésite 8 s sur l’accueil', '« Je cherche où taper… »', 'Champ de recherche peu visible ?'],
          ['Touche « Annexe Jaurès »', '« C’est où, ça ? »', 'Il manque l’adresse ou la distance'],
          ['', '', ''],
        ].map((r, i) => (
          <Fragment key={i}>
            {r.map((c, j) => (
              <div key={j} style={{ padding: '12px 14px', minHeight: 58, borderTop: `1.5px solid ${C.rule}`, fontSize: 19, lineHeight: 1.35, color: i < 2 ? C.soft : C.faint, fontStyle: i < 2 ? 'italic' : 'normal' }}>
                {c}
              </div>
            ))}
          </Fragment>
        ))}
      </div>
      <div style={{ marginTop: 12, fontSize: 19, color: C.muted }}>Exemples en italique ; séparez toujours le fait de l’interprétation.</div>
    </div>
  </Frame>
);

// ─── Metrics ────────────────────────────────────────────────────────────────
// Test results simulator: click an outcome to change it, switch v1 / v2;
// the metrics, with their confidence interval, are recomputed live.
type Outcome = 'ok' | 'help' | 'fail';
type MRow = { who: string; o: Outcome; t: number; e: number; seq: number };
type MVer = 'v1' | 'v2';
const M_DATA: Record<MVer, MRow[]> = {
  v1: [
    { who: 'Claire, 67 ans', o: 'help', t: 160, e: 3, seq: 3 },
    { who: 'Yanis, 24 ans', o: 'ok', t: 38, e: 0, seq: 6 },
    { who: 'Mounir, 41 ans', o: 'ok', t: 90, e: 1, seq: 5 },
    { who: 'Sophie, 35 ans', o: 'ok', t: 120, e: 2, seq: 3 },
    { who: 'Lucien, 72 ans', o: 'fail', t: 180, e: 4, seq: 2 },
  ],
  v2: [
    { who: 'Claire, 67 ans', o: 'ok', t: 70, e: 1, seq: 5 },
    { who: 'Yanis, 24 ans', o: 'ok', t: 30, e: 0, seq: 7 },
    { who: 'Mounir, 41 ans', o: 'ok', t: 50, e: 0, seq: 6 },
    { who: 'Sophie, 35 ans', o: 'ok', t: 65, e: 1, seq: 6 },
    { who: 'Lucien, 72 ans', o: 'help', t: 110, e: 2, seq: 4 },
  ],
};
const O_NEXT: Record<Outcome, Outcome> = { ok: 'help', help: 'fail', fail: 'ok' };
const O_LOOK: Record<Outcome, [Tone, string]> = { ok: ['green', '✓ Réussie'], help: ['yellow', '◐ Avec aide'], fail: ['coral', '✗ Échec'] };
const fmt1 = (x: number) => x.toFixed(1).replace('.', ',');
const mmss = (s: number) => (s >= 60 ? `${Math.floor(s / 60)} min ${String(Math.round(s % 60)).padStart(2, '0')}` : `${Math.round(s)} s`);
// Adjusted Wald 95 % interval (Sauro & Lewis), suited to small samples.
const waldCI = (x: number, n: number) => {
  const z = 1.96;
  const p = (x + (z * z) / 2) / (n + z * z);
  const m = z * Math.sqrt((p * (1 - p)) / (n + z * z));
  return [Math.max(0, p - m), Math.min(1, p + m)];
};
const metricsOf = (rows: MRow[]) => {
  const ok = rows.filter((r) => r.o === 'ok');
  return {
    x: ok.length,
    ci: waldCI(ok.length, rows.length),
    time: ok.length ? ok.reduce((a, r) => a + r.t, 0) / ok.length : 0,
    err: rows.reduce((a, r) => a + r.e, 0),
    seq: rows.reduce((a, r) => a + r.seq, 0) / rows.length,
  };
};

const MetricTile = ({ icon, title, value, sub, tone, children }: { icon: IconName; title: string; value: ReactNode; sub: ReactNode; tone: Tone; children?: ReactNode }) => (
  <div style={{ height: 196, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 6px 0 ${STRONG[tone]}`, padding: '18px 22px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <Icon name={icon} size={24} color={T[tone].fg} />
      <span style={{ fontFamily: display, fontWeight: 800, fontSize: 19, color: C.ink }}>{title}</span>
    </div>
    <div style={{ marginTop: 6, fontFamily: display, fontWeight: 800, fontSize: 44, color: T[tone].fg, transition: 'color 300ms' }}>{value}</div>
    <div style={{ fontSize: 16, lineHeight: 1.35, color: C.soft }}>{sub}</div>
    {children}
  </div>
);

const MetricsLab = () => {
  const [ver, setVer] = useState<MVer>('v1');
  const [rows, setRows] = useState<Record<MVer, MRow[]>>(M_DATA);
  const cur = rows[ver];
  const m = metricsOf(cur);
  const base = metricsOf(rows.v1);
  const flip = (i: number) => setRows((r) => ({ ...r, [ver]: r[ver].map((row, j) => (j === i ? { ...row, o: O_NEXT[row.o] } : row)) }));
  const pct = (v: number) => `${Math.round(v * 100)} %`;
  const delta = (a: number, b: number, better: 'up' | 'down', f: (n: number) => string) => {
    if (ver === 'v1' || Math.abs(a - b) < 0.01) return null;
    const good = better === 'up' ? a > b : a < b;
    return <span style={{ marginLeft: 10, fontSize: 18, fontWeight: 700, color: good ? T.green.fg : T.coral.fg }}>{`${a > b ? '▲' : '▼'} ${f(Math.abs(a - b))}`}</span>;
  };
  const verdict: [Tone, string] =
    m.x <= 2 ? ['coral', 'Moins de la moitié réussit seule : un problème bloquant. Les observations diront lequel.'] : m.x <= 3 ? ['yellow', `${m.x} sur 5 : un problème majeur à corriger avant de livrer.`] : ['green', `${m.x} sur 5 sans aide : bon signe… mais l’intervalle reste large avec 5 personnes.`];
  return (
    <>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, display: 'flex', alignItems: 'center', gap: 22, ...dl(50) }}>
        <Seg
          options={[
            ['v1', 'Prototype v1'],
            ['v2', 'Prototype v2 (après corrections)'],
          ]}
          value={ver}
          onChange={setVer}
          tone="teal"
          size={19}
        />
        <Btn ghost icon="reset" tone="teal" size={16} onClick={() => setRows(M_DATA)}>
          Données d’origine
        </Btn>
      </div>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 336, width: 960, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, overflow: 'hidden', ...dl(100) }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1.2fr 0.8fr 0.7fr 0.8fr', background: modC(6), color: '#fff', fontWeight: 700, fontSize: 18 }}>
          {['Testeur', 'Tâche 1 · réserver', 'Temps', 'Erreurs', 'Facilité /7'].map((h) => (
            <div key={h} style={{ padding: '11px 18px' }}>
              {h}
            </div>
          ))}
        </div>
        {cur.map((r, i) => {
          const [tone, lab] = O_LOOK[r.o];
          return (
            <div key={r.who} style={{ display: 'grid', gridTemplateColumns: '1.3fr 1.2fr 0.8fr 0.7fr 0.8fr', alignItems: 'center', fontSize: 19, borderTop: i ? `1px solid ${C.rule}` : 'none', background: i % 2 ? '#FAFBFC' : '#fff' }}>
              <div style={{ padding: '12px 18px', fontWeight: 600, color: C.ink }}>{r.who}</div>
              <div style={{ padding: '8px 14px' }}>
                <button
                  type="button"
                  data-osd-interactive
                  onClick={(e) => {
                    e.stopPropagation();
                    e.currentTarget.blur();
                    flip(i);
                  }}
                  style={{ cursor: 'pointer', border: 'none', borderRadius: 10, padding: '7px 14px', fontFamily: body, fontWeight: 700, fontSize: 17, background: T[tone].bg, color: T[tone].fg, boxShadow: `inset 0 0 0 1.5px ${T[tone].bd}` }}
                >
                  {lab}
                </button>
              </div>
              <div style={{ padding: '12px 18px', fontFamily: mono, fontSize: 17, color: r.o === 'ok' ? C.ink : C.faint }}>{mmss(r.t)}</div>
              <div style={{ padding: '12px 18px', fontFamily: mono, fontSize: 17, color: C.ink }}>{r.e}</div>
              <div style={{ padding: '12px 18px' }}>
                <span style={{ display: 'inline-block', width: r.seq * 14, height: 12, borderRadius: 6, background: r.seq >= 5 ? C.green : r.seq >= 4 ? C.yellow : C.coral, marginRight: 8, verticalAlign: 'middle', transition: `width 400ms ${EASE}` }} />
                <span style={{ fontFamily: mono, fontSize: 17 }}>{r.seq}</span>
              </div>
            </div>
          );
        })}
      </div>
      <div key={verdict[1]} className={A.fade} style={{ position: 'absolute', left: 120, top: 690, width: 960, boxSizing: 'border-box', padding: '16px 22px', borderRadius: 16, background: T[verdict[0]].bg, boxShadow: `inset 0 0 0 2px ${T[verdict[0]].bd}`, fontSize: 21, lineHeight: 1.4, color: C.ink }}>
        <strong style={{ color: T[verdict[0]].fg }}>Lecture · </strong>
        {verdict[1]}
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 1120, top: 262, width: 680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, ...dl(200) }}>
        <MetricTile icon="checkCircle" title="Taux de réussite" tone={m.x >= 4 ? 'green' : m.x >= 3 ? 'yellow' : 'coral'} value={<>{m.x} / 5{delta(m.x, base.x, 'up', (n) => String(n))}</>} sub={`IC 95 % : ${pct(m.ci[0])} à ${pct(m.ci[1])}`}>
          <div style={{ position: 'relative', marginTop: 8, height: 10, borderRadius: 5, background: C.panel }}>
            <div style={{ position: 'absolute', left: `${m.ci[0] * 100}%`, width: `${(m.ci[1] - m.ci[0]) * 100}%`, top: 0, bottom: 0, borderRadius: 5, background: mix(C.teal, 55), transition: `all 400ms ${EASE}` }} />
            <div style={{ position: 'absolute', left: `${(m.x / 5) * 100}%`, top: -4, width: 4, height: 18, marginLeft: -2, borderRadius: 2, background: C.ink, transition: `left 400ms ${EASE}` }} />
          </div>
        </MetricTile>
        <MetricTile icon="clock" title="Temps moyen" tone="teal" value={<>{m.x ? mmss(m.time) : '—'}{m.x > 0 && base.x > 0 ? delta(m.time, base.time, 'down', (n) => mmss(n)) : null}</>} sub="des tâches réussies sans aide" />
        <MetricTile icon="alert" title="Erreurs" tone="teal" value={<>{m.err}{delta(m.err, base.err, 'down', (n) => String(n))}</>} sub="retours en arrière, clics inutiles (total)" />
        <MetricTile icon="star" title="Facilité perçue" tone={m.seq >= 5 ? 'green' : 'yellow'} value={<>{fmt1(m.seq)} / 7{delta(m.seq, base.seq, 'up', fmt1)}</>} sub="question unique après la tâche (SEQ)" />
      </div>
      <div className={A.fade} style={{ position: 'absolute', left: 1120, top: 700, width: 680, fontSize: 18, lineHeight: 1.45, color: C.soft, ...dl(500) }}>
        <strong style={{ color: C.ink }}>Pourquoi l’intervalle ?</strong> Avec 5 personnes, « 4 sur 5 » peut cacher un vrai taux de 36 % à 98 %. Les chiffres montrent une tendance ; les observations expliquent. En fin de test, le questionnaire SUS donne un score sur 100 (moyenne observée ≈ 68).
      </div>
    </>
  );
};

const M6_Metrics: Page = () => (
  <Frame mod={6}>
    <Title>Mesurer : quelques chiffres simples</Title>
    <Lede>Les résultats des cinq testeurs de Bouquin : cliquez un résultat pour le changer, comparez v1 et v2.</Lede>
    <MetricsLab />
  </Frame>
);

// ─── Analysing ──────────────────────────────────────────────────────────────
const M6_Analyse: Page = () => (
  <Frame mod={6} beats={3}>
    <Title>Analyser : des observations aux problèmes</Title>
    <Lede>On regroupe les observations semblables, on compte combien de testeurs les ont rencontrées, on qualifie la gravité.</Lede>
    <Table
      cls={A.in}
      style={{ position: 'absolute', left: 120, top: 300, width: 1680, ...dl(100) }}
      cols="1.3fr 1.3fr 110px 200px 1.2fr"
      size={21}
      hi={1}
      head={['Observations', 'Problème', 'Qui', 'Gravité', 'Piste']}
      rows={[
        ['Claire et Lucien ne voient pas la recherche ; Mounir tape dans le titre', 'Le champ de recherche ne ressemble pas à un champ', '3 / 5', <Tag key="a" tone="coral" size={18}>3 · majeur</Tag>, 'Bordure visible, loupe, libellé « Rechercher un livre »'],
        ['« C’est où, Jaurès ? » (×4)', 'Le nom de l’annexe ne suffit pas à choisir', '4 / 5', <Tag key="b" tone="coral" size={18}>3 · majeur</Tag>, 'Adresse, distance, horaires sous chaque lieu'],
        ['Yanis cherche un filtre « en rayon maintenant »', 'Le filtre « Disponible » n’est pas compris', '2 / 5', <Tag key="c" tone="yellow" size={18}>2 · mineur</Tag>, 'Renommer : « Disponible maintenant »'],
      ]}
    />
    <Callout cls={A.fade} title="Faits d’abord" tone="yellow" size={23} style={{ position: 'absolute', left: 120, top: 760, width: 1680, ...dl(400) }}>
      Gardez les citations exactes : « C’est où, Jaurès ? » convainc mieux une équipe que « problème de compréhension du lieu ».
    </Callout>
  </Frame>
);

// ─── Severity & prioritisation ──────────────────────────────────────────────
const M6_Severity: Page = () => (
  <Frame mod={6} kind="exercice">
    <Title>Prioriser : gravité, puis impact et effort</Title>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 220, width: 460, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '22px 26px', ...dl(100) }}>
      <Eyebrow c={modFg(6)}>Gravité (échelle de Nielsen)</Eyebrow>
      <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {(
          [
            [0, 'grey', 'Pas un problème'],
            [1, 'grey', 'Cosmétique'],
            [2, 'yellow', 'Mineur'],
            [3, 'coral', 'Majeur'],
            [4, 'rasp', 'Bloquant'],
          ] as [number, Tone, string][]
        ).map(([n, tone, t]) => (
          <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 22, color: C.ink }}>
            <Num n={n} tone={tone} size={38} /> {t}
          </div>
        ))}
      </div>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 640, top: 220, width: 1160, height: 720, ...dl(200) }}>
      {[
        ['Gains rapides', 'fort impact · peu d’effort', 0, 0, 'green'],
        ['Grands chantiers', 'fort impact · gros effort', 1, 0, 'blue'],
        ['Petits plus', 'faible impact · peu d’effort', 0, 1, 'yellow'],
        ['À oublier', 'faible impact · gros effort', 1, 1, 'grey'],
      ].map(([t, s, cxx, cy, tone]) => (
        <div key={t as string} style={{ position: 'absolute', left: (cxx as number) * 585, top: (cy as number) * 365, width: 575, height: 355, boxSizing: 'border-box', borderRadius: 18, background: T[tone as Tone].bg, padding: '16px 20px' }}>
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 23, color: T[tone as Tone].fg }}>{t as string}</div>
          <div style={{ fontSize: 17, color: C.soft }}>{s as string}</div>
        </div>
      ))}
    </div>
    {[
      'Adresse et distance sous chaque lieu',
      'Champ de recherche plus visible',
      'Recherche tolérante aux fautes',
      'Renommer le filtre « Disponible »',
      'Couvertures plus grandes',
      'Notification SMS paramétrable',
    ].map((t, i) => (
      <Drag key={t} x={120} y={560 + i * 64} w={460} tone="teal" size={19}>
        {t}
      </Drag>
    ))}
    <Hint cls={A.fade} style={{ position: 'absolute', left: 640, top: 950, ...dl(400) }}>
      Dites-moi où placer chaque correction : je la déplace.
    </Hint>
  </Frame>
);

// ─── Nielsen heuristics ─────────────────────────────────────────────────────
const HEUR: [string, string][] = [
  ['Visibilité de l’état du système', 'Réservation en cours… confirmée'],
  ['Correspondance avec le monde réel', '« Prêt », « retour », pas « transaction »'],
  ['Contrôle et liberté', 'Annuler une réservation, revenir'],
  ['Cohérence et standards', 'Le retour en haut à gauche, partout'],
  ['Prévention des erreurs', 'Pas de bouton « Réserver » si indisponible'],
  ['Reconnaître plutôt que se souvenir', 'Les dernières recherches proposées'],
  ['Flexibilité et efficacité', 'Réserver en un geste depuis la liste'],
  ['Esthétique et minimalisme', 'Pas d’information inutile sur la fiche'],
  ['Comprendre et corriger les erreurs', '« Il manque 3 chiffres à votre carte »'],
  ['Aide et documentation', 'Où est l’annexe ? Un lien vers la carte'],
];

const M6_Heuristics: Page = () => (
  <Frame mod={6}>
    <Title>Sans utilisateur : les 10 heuristiques de Nielsen</Title>
    <Lede>Une revue experte, rapide et gratuite, avant ou entre deux tests. Elle ne remplace pas l’observation.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 18 }}>
      {HEUR.map(([t, ex], i) => (
        <div key={t} className={A.in} style={{ height: 290, boxSizing: 'border-box', background: C.card, borderRadius: 18, boxShadow: SHADOW_SM, padding: '20px 20px', ...dl(80 + i * 70) }}>
          <Num n={i + 1} tone="teal" size={40} />
          <div style={{ marginTop: 12, fontFamily: display, fontWeight: 800, fontSize: 21, lineHeight: 1.2, color: C.ink }}>{t}</div>
          <div style={{ marginTop: 8, fontSize: 18, lineHeight: 1.4, color: C.soft }}>{ex}</div>
        </div>
      ))}
    </div>
  </Frame>
);

// ─── Iterate ────────────────────────────────────────────────────────────────
const M6_Iterate: Page = () => (
  <Frame mod={6} beats={3}>
    <Title>Itérer : une boucle, pas une étape</Title>
    <svg width={760} height={620} viewBox="0 0 760 620" style={{ position: 'absolute', left: 120, top: 250 }}>
      <circle cx={380} cy={310} r={220} fill="none" stroke={mix(modC(6), 30)} strokeWidth={30} />
      <circle cx={380} cy={310} r={220} fill="none" stroke={modC(6)} strokeWidth={8} strokeDasharray="30 22" className={A.spin} />
      {[
        [380, 90, 'Concevoir', 'rasp'],
        [570, 420, 'Tester', 'teal'],
        [190, 420, 'Apprendre', 'violet'],
      ].map(([x, y, t, tone], i) => (
        <g key={t as string} className={b.pop(i + 1)} style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <circle cx={x as number} cy={y as number} r={84} fill={STRONG[tone as Tone]} />
          <text x={x as number} y={(y as number) + 9} textAnchor="middle" style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 26, fill: '#fff' }}>
            {t as string}
          </text>
        </g>
      ))}
    </svg>
    <div style={{ position: 'absolute', left: 960, top: 280, width: 840, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <SynthRow n={1} tone="teal" d={200}>
        Corrigez d’abord les problèmes <strong>graves et fréquents</strong>.
      </SynthRow>
      <SynthRow n={2} tone="teal" d={320}>
        <strong>Versionnez</strong> : v1, v2… et un journal des changements (problème → modification).
      </SynthRow>
      <SynthRow n={3} tone="teal" d={440}>
        <strong>Retestez</strong> : une correction peut créer un nouveau problème.
      </SynthRow>
      <SynthRow n={4} tone="teal" d={560}>
        <strong>Arrêtez</strong> quand les tâches clés réussissent sans aide.
      </SynthRow>
    </div>
  </Frame>
);

const M6_Qcm: Page = () => (
  <QcmPage
    mod={6}
    n={6}
    title="Posture du modérateur"
    q="Pendant un test, la participante hésite longuement puis demande : « Je dois cliquer où ? ». Que faites-vous ?"
    explain="Le modérateur n’aide pas : il renvoie la question et note l’hésitation, qui est une donnée précieuse. On n’intervient qu’en cas de blocage prolongé, pour passer à la tâche suivante."
  >
    <Opt why="Piège ! Vous venez d’effacer le problème que le test devait révéler. Notez plutôt l’hésitation.">Vous lui montrez le bouton pour ne pas perdre de temps</Opt>
    <Opt ok why="Oui : on renvoie la question avec neutralité et on note précisément où elle hésite et ce qu’elle cherche.">Vous renvoyez la question : « Où pensez-vous qu’il faudrait cliquer ? »</Opt>
    <Opt why="Piège ! Son hésitation est justement l’information la plus utile du test.">Vous arrêtez : elle n’est pas représentative</Opt>
    <Opt why="Piège ! Expliquer l’écran, c’est tester votre explication, pas l’interface.">Vous lui expliquez l’écran, puis vous recommencez la tâche</Opt>
  </QcmPage>
);

const M6_Synth: Page = () => (
  <SynthPage mod={6} title="Module 6 · Ce qu’il faut retenir" poste={<>Ce mois-ci, observez une personne extérieure à votre projet utiliser une fonction que vous avez livrée. Trente minutes, une tâche, et vous vous taisez.</>}>
    <SynthRow n={1} tone="teal" d={100}>
      On <strong>observe</strong> ce que les gens font ; on ne leur demande pas s’ils aiment.
    </SynthRow>
    <SynthRow n={2} tone="teal" d={220}>
      <strong>5 testeurs par profil</strong>, puis on corrige et on reteste.
    </SynthRow>
    <SynthRow n={3} tone="teal" d={340}>
      Des <strong>scénarios réalistes</strong> qui ne donnent pas la solution.
    </SynthRow>
    <SynthRow n={4} tone="teal" d={460}>
      Analyser : <strong>regrouper, compter, qualifier</strong> la gravité, prioriser.
    </SynthRow>
  </SynthPage>
);

// ═══ 80-m7 ═════════════════════════════════════════════════════════════

// ═══ Module 7 · Intégrer le design dans le développement (13:30–14:40) ═══════

const M7_Section: Page = () => (
  <Section n={7} title="Intégrer le design dans le développement" sub="Collaborer tôt, parler le même langage, et livrer l’expérience prévue… y compris ce que la maquette ne montrait pas." dur="1 h 10">
    <SecItem n={1}>Collaborer entre design et développement</SecItem>
    <SecItem n={2}>Tokens, composants, responsive</SecItem>
    <SecItem n={3}>États et accessibilité</SecItem>
    <SecItem n={4}>La passation (handoff) et l’IA</SecItem>
  </Section>
);

const M7_Gap: Page = () => (
  <Frame mod={7}>
    <Title>Le fossé entre la maquette et le code</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
      {[
        { t: 'Ce que vit le développeur', tone: 'blue' as Tone, items: ['Des valeurs « magiques » : 13 px, #9AA0A6, 0,7 d’opacité', 'Un seul état dessiné : pas de vide, d’erreur, de chargement', 'Un écran à 1440 px… et le mobile ?', 'Des textes courts et parfaits, des données réelles longues'] },
        { t: 'Ce que vit le designer', tone: 'rasp' as Tone, items: ['Un écran livré « presque pareil », à 4 px près partout', 'Des composants recodés au lieu d’être réutilisés', 'Des décisions prises en code sans être partagées', 'Découvrir le résultat en production'] },
      ].map((c, i) => (
        <div key={c.t} className={A.in} style={{ boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${STRONG[c.tone]}`, padding: '28px 32px', ...dl(100 + i * 180) }}>
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 30, color: C.ink }}>{c.t}</div>
          <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {c.items.map((x) => (
              <Bullet key={x} size={23} tone={c.tone}>
                {x}
              </Bullet>
            ))}
          </div>
        </div>
      ))}
    </div>
    <Callout cls={A.in} title="La cause" tone="yellow" size={24} style={{ position: 'absolute', left: 120, top: 700, width: 1680, ...dl(600) }}>
      Rarement la compétence : presque toujours une collaboration trop tardive, et deux vocabulaires différents pour les mêmes choses.
    </Callout>
  </Frame>
);

// ─── Collaborate early ──────────────────────────────────────────────────────
const M7_Collab: Page = () => (
  <Frame mod={7} beats={5}>
    <Title>Collaborer tôt, et à chaque étape</Title>
    <div style={{ position: 'absolute', left: 288, top: 400, width: 1344, height: 8, borderRadius: 4, background: C.rule }} />
    <div className={A.grow} style={{ position: 'absolute', left: 288, top: 400, width: 1344, height: 8, borderRadius: 4, background: modC(7), ...dl(200) }} />
    {(
      [
        ['Cadrage', 'Contraintes techniques, données disponibles, délais', 'target'],
        ['Wireframes', 'Revue : chaque donnée existe-t-elle dans l’API ? Quels états ?', 'layout'],
        ['Prototype', 'Animations réalistes ? Performance ? Accessibilité ?', 'pointer'],
        ['Développement', 'Revue côte à côte maquette / écran codé (« design QA »)', 'code'],
        ['Production', 'Mesures, retours utilisateurs, prochaine itération', 'chart'],
      ] as [string, string, IconName][]
    ).map(([t, s, ic], i) => (
      <div key={t} className={b.on(i + 1)} style={{ position: 'absolute', left: 288 + i * 336 - 150, top: 360, width: 300, textAlign: 'center' }}>
        <div style={{ width: 88, height: 88, margin: '0 auto', borderRadius: 99, background: '#fff', boxShadow: `0 0 0 6px ${modC(7)}, ${SHADOW_SM}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={ic} size={40} color={modC(7)} />
        </div>
        <div style={{ marginTop: 22, fontFamily: display, fontWeight: 800, fontSize: 25, color: C.ink }}>{t}</div>
        <div style={{ marginTop: 8, fontSize: 20, lineHeight: 1.4, color: C.soft }}>{s}</div>
      </div>
    ))}
    <Callout cls={A.fade} title="Un rituel simple" tone="yellow" icon="calendar" size={23} style={{ position: 'absolute', left: 120, top: 760, width: 1680, ...dl(400) }}>
      Trente minutes de revue design + développement à chaque étape coûtent moins qu’une journée de reprise après la recette.
    </Callout>
  </Frame>
);

// ─── Design tokens ──────────────────────────────────────────────────────────
const TokLevel = ({ n, t, ex, d }: { n: number; t: string; ex: string; d: number }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'center', gap: 18, background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '16px 22px', ...dl(d) }}>
    <Num n={n} tone="grey" size={44} style={{ background: modC(7) }} />
    <div>
      <div style={{ fontFamily: display, fontWeight: 800, fontSize: 24, color: C.ink }}>{t}</div>
      <div style={{ fontFamily: mono, fontSize: 19, color: C.soft }}>{ex}</div>
    </div>
  </div>
);

const M7_Tokens: Page = () => (
  <Frame mod={7}>
    <Title>Les design tokens : un seul vocabulaire</Title>
    <Lede>Des décisions de design nommées, stockées une fois, exportées vers Figma, le web, iOS, Android.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 760, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <TokLevel n={1} t="Primitifs : la palette brute" ex="green.700 = #1F7A5A" d={100} />
      <div className={A.fade} style={{ textAlign: 'center', fontSize: 30, color: C.faint, ...dl(200) }}>↓</div>
      <TokLevel n={2} t="Sémantiques : le rôle" ex="color.action.primary = {green.700}" d={300} />
      <div className={A.fade} style={{ textAlign: 'center', fontSize: 30, color: C.faint, ...dl(400) }}>↓</div>
      <TokLevel n={3} t="Composants : l’usage précis" ex="button.primary.bg = {color.action.primary}" d={500} />
      <Callout cls={A.in} title="Pourquoi trois niveaux ?" tone="blue" icon="bulb" size={21} style={dl(700)}>
        Changer de marque ou passer en mode sombre : on modifie les sémantiques, jamais chaque bouton.
      </Callout>
    </div>
    <div style={{ position: 'absolute', left: 940, top: 300, width: 860, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Code cls={A.right} title="tokens.json · format DTCG" size={20} style={dl(300)}>
        {'{'}
        {'\n'}  <Js>"color"</Js>: {'{'}
        {'\n'}    <Js>"action"</Js>: {'{'}
        {'\n'}      <Js>"primary"</Js>: {'{'} <Js>"$type"</Js>: <Js>"color"</Js>, <Js>"$value"</Js>: <Js>"{'{green.700}'}"</Js> {'}'}
        {'\n'}    {'}'}
        {'\n'}  {'}'}
        {'\n'}
        {'}'}
      </Code>
      <Code cls={A.right} title="généré → tokens.css" size={20} style={dl(450)}>
        :root {'{'} --color-action-primary: <Jn>#1F7A5A</Jn>; {'}'}
        {'\n'}.btn-primary {'{'} background: var(--color-action-primary); {'}'}
      </Code>
      <div className={A.right} style={{ fontSize: 20, lineHeight: 1.45, color: C.soft, ...dl(600) }}>
        Le format du W3C Design Tokens Community Group (première version stable en 2025) ; des outils comme Style Dictionary génèrent CSS, Swift, Kotlin.
      </div>
    </div>
  </Frame>
);

// ─── Reading a design (inspect) ─────────────────────────────────────────────
const IN_S = 0.84;

const M7_Inspect: Page = () => (
  <Frame mod={7} kind="demo">
    <Title>Lire une maquette comme un développeur</Title>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 210, width: 1100 * IN_S, height: 720 * IN_S, ...dl(100) }}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1100, height: 720, transform: `scale(${IN_S})`, transformOrigin: 'top left', borderRadius: 16, overflow: 'hidden', boxShadow: SHADOW, background: '#F5F5F5' }}>
      <div style={{ position: 'absolute', left: 90, top: 50, transform: 'scale(0.82)', transformOrigin: 'top left' }}>
        <div style={{ position: 'relative', width: 360, height: 760, overflow: 'hidden', boxShadow: '0 0 0 1px #DDD', background: '#fff' }}>
          <ScreenBook fid="ui" />
          <div style={{ position: 'absolute', left: 20, right: 20, bottom: 156, height: 52, boxShadow: '0 0 0 2px #0D99FF' }} />
          <div style={{ position: 'absolute', left: 20, bottom: 98, width: 2, height: 58, background: '#F24E1E' }} />
          <div style={{ position: 'absolute', left: 26, bottom: 118, padding: '1px 6px', background: '#F24E1E', color: '#fff', fontSize: 13, fontFamily: mono }}>10</div>
        </div>
      </div>
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 520, background: '#fff', borderLeft: '1px solid #E6E6E6', padding: 22, boxSizing: 'border-box', fontSize: 17 }}>
        <div style={{ fontWeight: 700, fontSize: 19, color: '#222' }}>Bouton / Primaire</div>
        <div style={{ marginTop: 4, color: '#888' }}>Instance · Type = Primaire · État = Défaut</div>
        <div style={{ marginTop: 16, fontSize: 14, fontWeight: 700, color: '#888' }}>MISE EN PAGE</div>
        <FgProp l="Largeur" v="Remplir (320)" />
        <FgProp l="Hauteur" v="52" />
        <FgProp l="Marges" v="14 24" />
        <div style={{ marginTop: 12, fontSize: 14, fontWeight: 700, color: '#888' }}>APPARENCE</div>
        <FgProp l="Fond" v="color/action/primary" />
        <FgProp l="Rayon" v="radius/md" />
        <div style={{ marginTop: 12, fontSize: 14, fontWeight: 700, color: '#888' }}>CODE</div>
        <div style={{ marginTop: 6, padding: 12, borderRadius: 8, background: '#F7F7F7', fontFamily: mono, fontSize: 15, lineHeight: 1.55, color: '#333', whiteSpace: 'pre' }}>
          {'background: var(--color-action-primary);\nborder-radius: var(--radius-md);\npadding: 14px 24px;'}
        </div>
        <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
          <span style={{ padding: '6px 12px', borderRadius: 6, background: '#F0F0F0', fontSize: 15 }}>Exporter SVG</span>
          <span style={{ padding: '6px 12px', borderRadius: 6, background: '#F0F0F0', fontSize: 15 }}>Copier CSS</span>
        </div>
      </div>
    </div>
    </div>
    <HotspotBoard x={1090} y={210} w={710} title="À lire dans l’inspecteur" intro={<Hint>Cliquez les pastilles 1 à 4 sur la maquette : chaque lecture s’explique ici.</Hint>}>
      <Hotspot n={1} x={120 + IN_S * 130} y={210 + IN_S * 560} title="Mesurer">
        Sélectionnez un élément, maintenez Alt et survolez un autre : l’écart s’affiche.
      </Hotspot>
      <Hotspot n={2} x={120 + IN_S * 1030} y={210 + IN_S * 30} title="Composant et variante">
        Le nom du composant et ses propriétés : c’est votre composant et ses props.
      </Hotspot>
      <Hotspot n={3} x={120 + IN_S * 880} y={210 + IN_S * 300} title="Variables, pas valeurs">
        Le fond affiche un nom de variable : utilisez le token, pas le code hexadécimal.
      </Hotspot>
      <Hotspot n={4} x={120 + IN_S * 830} y={210 + IN_S * 478} title="Exporter les ressources">
        Icônes en SVG, images aux bonnes densités, depuis le panneau d’export.
      </Hotspot>
    </HotspotBoard>
    <div style={{ position: 'absolute', left: 1090, top: 692, width: 710, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Callout cls={A.in} title="Dev Mode" tone="blue" icon="code" size={19} style={dl(300)}>
        Code par élément, statut « prêt pour le dev », comparaison des versions. Offres payantes.
      </Callout>
      <Callout cls={A.in} title="Sans Dev Mode" tone="grey" icon="eye" size={19} style={dl(450)}>
        En lecture : mesurer, lire propriétés et variables, exporter. Souvent suffisant.
      </Callout>
    </div>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 850, ...dl(600) }} />
  </Frame>
);

// ─── Auto layout → CSS ──────────────────────────────────────────────────────
const MapRow = ({ n, fig, css }: { n: number; fig: string; css: string }) => (
  <div className={b.on(n)} style={{ display: 'grid', gridTemplateColumns: '1fr 60px 1fr', alignItems: 'center', gap: 10 }}>
    <div style={{ padding: '12px 18px', borderRadius: 12, background: '#fff', boxShadow: `inset 0 0 0 2px #A259FF`, fontSize: 20, color: C.ink }}>{fig}</div>
    <div style={{ textAlign: 'center', fontSize: 28, color: modC(7) }}>→</div>
    <div style={{ padding: '12px 18px', borderRadius: 12, background: '#F7FAFC', boxShadow: `inset 0 0 0 1.5px ${C.rule}`, fontFamily: mono, fontSize: 18, color: C.ink }}>{css}</div>
  </div>
);

const M7_AutoToFlex: Page = () => (
  <Frame mod={7} beats={4}>
    <Title>De la carte Figma au composant codé</Title>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 230, width: 460, ...dl(100) }}>
      <div style={{ fontSize: 18, color: '#A259FF', fontWeight: 700, marginBottom: 8 }}>◇ Carte livre</div>
      <div style={{ display: 'flex', gap: 16, padding: 20, borderRadius: 16, background: '#fff', boxShadow: '0 0 0 2px #A259FF, 0 8px 18px -10px rgba(0,0,0,.3)' }}>
        <Cover fid="ui" w={84} h={124} t="L’Étranger" c1="#E9A23B" c2="#B5551E" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ fontFamily: '"Georgia", serif', fontWeight: 700, fontSize: 22, color: TL.ink }}>L’Étranger</div>
          <div style={{ fontSize: 16, color: TL.soft }}>Albert Camus · 1942</div>
          <span style={{ alignSelf: 'flex-start', padding: '3px 10px', borderRadius: 99, fontSize: 14, fontWeight: 700, background: TL.greenSoft, color: TL.green }}>● Disponible</span>
        </div>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 640, top: 230, width: 1160, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <MapRow n={1} fig="Auto layout horizontal · espacement 16" css="display: flex; gap: var(--space-3);" />
      <MapRow n={2} fig="Marges 20 · rayon radius/lg" css="padding: 20px; border-radius: var(--radius-lg);" />
      <MapRow n={3} fig="Texte vertical · espacement 6 · Hug" css=".info { display: flex; flex-direction: column; gap: 6px; }" />
      <MapRow n={4} fig="Puce · alignement : début" css=".status { align-self: flex-start; }" />
    </div>
    <Code cls={A.fade} title="BookCard.tsx" size={19} style={{ position: 'absolute', left: 120, top: 560, width: 1680, boxSizing: 'border-box', ...dl(300) }}>
      <Jk>export function</Jk> BookCard({'{'} title, author, year, available, cover {'}'}: Book) {'{'}
      {'\n'}  <Jk>return</Jk> (
      {'\n'}    &lt;<Jk>article</Jk> className=<Js>"book-card"</Js>&gt;
      {'\n'}      &lt;<Jk>img</Jk> src={'{'}cover{'}'} alt=<Js>""</Js> /&gt;{'  '}
      <Jc>{'{/* décorative : le titre suit */}'}</Jc>
      {'\n'}      &lt;<Jk>div</Jk> className=<Js>"info"</Js>&gt;&lt;<Jk>h3</Jk>&gt;{'{'}title{'}'}&lt;/<Jk>h3</Jk>&gt;&lt;<Jk>p</Jk>&gt;{'{'}author{'}'} · {'{'}year{'}'}&lt;/<Jk>p</Jk>&gt;&lt;<Jk>Status</Jk> available={'{'}available{'}'} /&gt;&lt;/<Jk>div</Jk>&gt;
      {'\n'}    &lt;/<Jk>article</Jk>&gt;
      {'\n'}  );
      {'\n'}
      {'}'}
    </Code>
  </Frame>
);

// ─── Components & Storybook ─────────────────────────────────────────────────
const M7_Components: Page = () => (
  <Frame mod={7}>
    <Title>Une bibliothèque, deux miroirs</Title>
    <Lede>Le même composant existe dans Figma et dans le code, avec le même nom et les mêmes propriétés.</Lede>
    <Table
      cls={A.in}
      style={{ position: 'absolute', left: 120, top: 300, width: 1100, ...dl(100) }}
      cols="1fr 1fr"
      size={22}
      head={['Figma', 'Code']}
      rows={[
        ['Composant « Bouton »', <code key="a">{'<Button>'}</code>],
        ['Variante Type = Primaire', <code key="b">variant="primary"</code>],
        ['État = Désactivé', <code key="c">disabled</code>],
        ['Propriété texte « Libellé »', <code key="d">children</code>],
        ['Booléen « Avec icône »', <code key="e">icon?: ReactNode</code>],
        ['Variables de la collection', <code key="f">var(--color-…)</code>],
      ]}
    />
    <div style={{ position: 'absolute', left: 1280, top: 300, width: 520, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className={A.right} style={{ background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '24px 26px', ...dl(300) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <AppTile id="storybook" size={50} />
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 26, color: C.ink }}>Storybook</div>
        </div>
        <div style={{ marginTop: 12, fontSize: 21, lineHeight: 1.45, color: C.soft }}>Le catalogue vivant des composants codés : chaque état, testable, documenté, partageable avec le design.</div>
      </div>
      <Callout cls={A.right} title="Source de vérité" tone="yellow" size={21} style={dl(450)}>
        Décidez ensemble qui fait foi. Le plus souvent : le code pour le comportement, Figma pour l’intention visuelle.
      </Callout>
    </div>
  </Frame>
);

// ─── Responsive (interactive) ───────────────────────────────────────────────
const RespLab = () => {
  const [w, setW] = useState(390);
  const cols = w < 600 ? 1 : w < 1024 ? 2 : 3;
  const bp = w < 600 ? 'mobile' : w < 1024 ? 'tablette' : 'bureau';
  const s = 0.72;
  return (
    <>
      <div style={{ position: 'absolute', left: 120, top: 280, width: 1680, height: 430, borderRadius: 'var(--osd-radius)', background: C.panel, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 20, top: 20, width: w * s, height: 390, boxSizing: 'border-box', background: '#fff', borderRadius: 14, boxShadow: `0 0 0 3px ${modC(7)}`, padding: 16 * s + 6, overflow: 'hidden', transition: `width 200ms ${EASE}` }}>
          <div style={{ fontFamily: '"Georgia", serif', fontWeight: 700, fontSize: 22, color: TL.ink, marginBottom: 12 }}>Nouveautés</div>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 12 }}>
            {BOOKS.concat(BOOKS.slice(0, 2)).map((bk, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, padding: 10, borderRadius: 10, boxShadow: `inset 0 0 0 1.5px ${TL.line}` }}>
                <Cover fid="ui" w={36} h={52} t="" c1={bk.c1} c2={bk.c2} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: TL.ink, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{bk.t}</div>
                  <div style={{ fontSize: 13, color: TL.soft }}>{bk.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 730, width: 1680, display: 'flex', alignItems: 'center', gap: 30 }}>
        <Eyebrow c={modFg(7)}>
          Largeur d’écran · {w} px · {bp} · {cols} colonne{cols > 1 ? 's' : ''}
        </Eyebrow>
        <div>
          <Range value={w} onChange={setW} min={320} max={1440} step={10} w={880} tone="grey" />
        </div>
      </div>
      <Code size={19} style={{ position: 'absolute', left: 120, top: 830, width: 1680, boxSizing: 'border-box', padding: '12px 22px' }}>
        .grid {'{'} display: grid; grid-template-columns: <Jn>1fr</Jn>; {'}'}
        {'\n'}@media (min-width: <Jn>600px</Jn>) {'{'} .grid {'{'} grid-template-columns: repeat(<Jn>2</Jn>, 1fr); {'}'} {'}'}
        {'\n'}@media (min-width: <Jn>1024px</Jn>) {'{'} .grid {'{'} grid-template-columns: repeat(<Jn>3</Jn>, 1fr); {'}'} {'}'}
      </Code>
    </>
  );
};

const M7_Responsive: Page = () => (
  <Frame mod={7} kind="demo">
    <Title>Le responsive : ce que la maquette doit préciser</Title>
    <Lede>Deux frames (mobile, bureau) ne suffisent pas : il faut décrire ce qui se passe entre les deux.</Lede>
    <RespLab />
  </Frame>
);

// ─── Forgotten states ───────────────────────────────────────────────────────
const StateBox = ({ children }: { children: ReactNode }) => (
  <div style={{ width: 860, height: 440, boxSizing: 'border-box', background: '#fff', borderRadius: 18, boxShadow: SHADOW, padding: 26 }}>{children}</div>
);
const Skel = ({ w, h = 14 }: { w: number | string; h?: number }) => <div className={A.blink} style={{ width: w, height: h, borderRadius: 7, background: '#E9ECEF' }} />;

const M7_States: Page = () => (
  <Frame mod={7} kind="demo">
    <Title>Les états que la maquette oublie</Title>
    <Lede>Liste des résultats de Bouquin : cliquez chaque état. Lesquels votre maquette prévoit-elle ?</Lede>
    <Tabs initial="Chargement" cls={A.in} style={{ position: 'absolute', left: 120, top: 290, width: 1680, ...dl(100) }}>
      <div style={{ display: 'flex', gap: 10 }}>
        {['Chargement', 'Vide', 'Erreur', 'Contenu long', 'Hors ligne'].map((t) => (
          <TabBtn key={t} id={t} tone="grey" />
        ))}
      </div>
      <div style={{ marginTop: 26, display: 'flex', gap: 40, alignItems: 'flex-start' }}>
        <div>
          <TabPane id="Chargement">
            <StateBox>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ display: 'flex', gap: 18, marginBottom: 22 }}>
                  <Skel w={70} h={100} />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 8 }}>
                    <Skel w={300} h={18} />
                    <Skel w={200} />
                    <Skel w={120} />
                  </div>
                </div>
              ))}
            </StateBox>
          </TabPane>
          <TabPane id="Vide">
            <StateBox>
              <div style={{ textAlign: 'center', paddingTop: 40 }}>
                <Icon name="search" size={64} color={TL.soft} style={{ margin: '0 auto' }} />
                <div style={{ marginTop: 18, fontSize: 28, fontWeight: 700, color: TL.ink }}>Aucun livre pour « camu »</div>
                <div style={{ marginTop: 10, fontSize: 21, color: TL.soft }}>Vouliez-vous dire « Camus » ? Vérifiez l’orthographe ou cherchez par sujet.</div>
                <div style={{ display: 'inline-block', marginTop: 22, padding: '12px 24px', borderRadius: 12, background: TL.green, color: '#fff', fontWeight: 700, fontSize: 20 }}>Chercher « Camus »</div>
              </div>
            </StateBox>
          </TabPane>
          <TabPane id="Erreur">
            <StateBox>
              <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start', padding: 20, borderRadius: 14, background: '#FDECEA' }}>
                <Icon name="alert" size={40} color="#B3261E" />
                <div>
                  <div style={{ fontSize: 24, fontWeight: 700, color: '#7A1C14' }}>Impossible de charger les résultats</div>
                  <div style={{ marginTop: 6, fontSize: 20, color: '#7A1C14' }}>La connexion semble interrompue. Vos filtres sont conservés.</div>
                  <div style={{ display: 'inline-block', marginTop: 14, padding: '10px 20px', borderRadius: 10, background: '#B3261E', color: '#fff', fontWeight: 700, fontSize: 19 }}>Réessayer</div>
                </div>
              </div>
            </StateBox>
          </TabPane>
          <TabPane id="Contenu long">
            <StateBox>
              <div style={{ display: 'flex', gap: 18 }}>
                <Cover fid="ui" w={70} h={100} t="" c1="#4D6B8A" c2="#22344A" />
                <div style={{ maxWidth: 560 }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: TL.ink, lineHeight: 1.3 }}>Histoire de la littérature française du XXe siècle, de l’existentialisme au nouveau roman (tome 2)</div>
                  <div style={{ fontSize: 18, color: TL.soft, marginTop: 4 }}>Collectif sous la direction de Marie-Christine Lefebvre-Desrosiers</div>
                </div>
              </div>
              <div style={{ marginTop: 26, fontSize: 20, color: C.muted }}>Deux lignes puis points de suspension ? Retour à la ligne ? Quelle hauteur de ligne ?</div>
            </StateBox>
          </TabPane>
          <TabPane id="Hors ligne">
            <StateBox>
              <div style={{ padding: '10px 16px', borderRadius: 10, background: '#FFF4D6', color: '#7A5A00', fontSize: 20, fontWeight: 600 }}>Hors ligne · résultats du 26 novembre, 18 h 02</div>
              <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 14, opacity: 0.7 }}>
                {BOOKS.slice(0, 2).map((bk) => (
                  <div key={bk.t} style={{ display: 'flex', gap: 16 }}>
                    <Cover fid="ui" w={56} h={80} t="" c1={bk.c1} c2={bk.c2} />
                    <div style={{ fontSize: 20, fontWeight: 700, color: TL.ink }}>{bk.t}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 18, fontSize: 19, color: C.muted }}>« Réserver » désactivé, avec une explication.</div>
            </StateBox>
          </TabPane>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card tone="grey" icon="list" title="À demander pour chaque écran">
            Chargement · vide · erreur · succès · contenu long · désactivé · focus · hors ligne · sans droits.
          </Card>
          <Callout title="Votre rôle" tone="yellow" size={21}>
            Si l’état n’est pas dessiné, proposez-le en wireframe plutôt que de l’improviser seul dans le code.
          </Callout>
        </div>
      </div>
    </Tabs>
  </Frame>
);

// ─── Accessibility at implementation ────────────────────────────────────────
const M7_A11y: Page = () => (
  <Frame mod={7}>
    <Title>L’accessibilité se joue dans le code</Title>
    <Lede>Le design en pose les bases (contraste, tailles, ordre) ; le code la rend réelle.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }}>
      {(
        [
          ['code', 'HTML sémantique', '<button>, <nav>, <h1>…<h3>, <label> : le lecteur d’écran comprend la page.'],
          ['keyboard', 'Clavier', 'Tout se fait au clavier, dans un ordre logique, focus toujours visible.'],
          ['image', 'Alternatives', 'alt utile sur les images informatives, alt="" sur les décoratives.'],
          ['contrast', 'Contraste et couleur', '4,5 : 1 pour le texte, jamais la couleur seule.'],
          ['pointer', 'Cibles', '24 × 24 px minimum (WCAG 2.2), 44 px recommandés sur mobile.'],
          ['sparkles', 'Mouvement', 'prefers-reduced-motion respecté, pas de clignotement.'],
        ] as [IconName, string, string][]
      ).map(([ic, t, s], i) => (
        <Card key={t} cls={A.in} tone="blue" icon={ic} title={t} style={{ height: 230, ...dl(100 + i * 90) }}>
          {s}
        </Card>
      ))}
    </div>
    <Callout cls={A.in} title="Le cadre" tone="rasp" icon="shield" size={22} style={{ position: 'absolute', left: 120, top: 820, width: 1680, ...dl(700) }}>
      WCAG 2.2 niveau AA ; en France le RGAA pour le secteur public ; l’EAA européen depuis le 28 juin 2025. ARIA en dernier recours : d’abord le bon élément HTML.
    </Callout>
  </Frame>
);

// ─── Accessibility simulator ────────────────────────────────────────────────
// The same results page, coded carelessly or accessibly; seen through several
// kinds of vision, navigated with Tab, read by a (simulated) screen reader.
type AVision = 'normal' | 'deut' | 'prot' | 'achro' | 'low';
type ALine = { id: string; say: string; focus?: boolean; bad?: boolean };
const A_FILTER: Record<AVision, string> = {
  normal: 'none',
  deut: `url(#${P}-deut)`,
  prot: `url(#${P}-prot)`,
  achro: 'grayscale(1)',
  low: 'blur(2.2px) contrast(0.8)',
};

const a11yLines = (good: boolean, colorOnly: boolean): ALine[] =>
  good
    ? [
        { id: 'h2', say: '« Résultats pour camus », titre de niveau 2' },
        { id: 'search', say: '« Rechercher un livre », zone de recherche', focus: true },
        { id: 'img1', say: '« Couverture de L’Étranger », image' },
        { id: 'h3a', say: '« L’Étranger », titre de niveau 3' },
        { id: 'link1', say: '« Albert Camus », lien', focus: true },
        { id: 'st1', say: '« Disponible »' },
        { id: 'btn1', say: '« Réserver L’Étranger », bouton', focus: true },
        { id: 'h3b', say: '« La Peste », titre de niveau 3' },
        { id: 'st2', say: '« Indisponible »' },
        { id: 'btn2', say: '« Rejoindre la liste d’attente », bouton', focus: true },
      ]
    : [
        { id: 'h2', say: '« Résultats pour camus » (simple texte, pas un titre)', bad: true },
        { id: 'search', say: 'zone d’édition, « Titre, auteur… » (aucun libellé)', focus: true, bad: true },
        { id: 'img1', say: '« couverture-etranger point jpg », image', bad: true },
        { id: 'h3a', say: '« L’Étranger »' },
        { id: 'link1', say: '« Albert Camus », lien', focus: true },
        { id: 'st1', say: colorOnly ? '… rien : le point vert n’est pas lu' : '« Disponible »', bad: colorOnly },
        { id: 'btn1', say: '« Réserver » (une div : ni bouton, ni Tab)', bad: true },
        { id: 'h3b', say: '« La Peste »' },
        { id: 'st2', say: colorOnly ? '… rien : le point rouge n’est pas lu' : '« Indisponible »', bad: colorOnly },
        { id: 'btn2', say: '« Rejoindre la liste d’attente » (une div)', bad: true },
      ];

const A11ySim = () => {
  const [good, setGood] = useState(false);
  const [vision, setVision] = useState<AVision>('normal');
  const [colorOnly, setColorOnly] = useState(true);
  const [noOutline, setNoOutline] = useState(true);
  const [foc, setFoc] = useState<string | null>(null);
  const lines = a11yLines(good, colorOnly);
  const order = lines.filter((l) => l.focus).map((l) => l.id);
  const tab = (dir: 1 | -1) => {
    const i = foc ? order.indexOf(foc) : -1;
    const n = i < 0 ? (dir === 1 ? 0 : order.length - 1) : (i + dir + order.length) % order.length;
    setFoc(order[n]);
  };
  const ring = (id: string): CSSProperties => (foc === id && !noOutline ? { outline: `3px solid ${C.blue}`, outlineOffset: 3 } : {});
  const showOutline = !noOutline;
  const issues = lines.filter((l) => l.bad).length + (noOutline ? 1 : 0) + (good && colorOnly ? 1 : 0);
  const st = (ok: boolean) => (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 15, fontWeight: 700, color: ok ? '#2E9E5B' : '#D64545' }}>
      <span style={{ width: 13, height: 13, borderRadius: 99, background: ok ? '#2E9E5B' : '#D64545' }} />
      {colorOnly ? null : ok ? 'Disponible' : 'Indisponible'}
    </span>
  );
  const btn = (id: string, label: string) => (
    <span style={{ display: 'inline-flex', alignItems: 'center', height: 38, padding: '0 16px', borderRadius: 10, background: TL.green, color: '#fff', fontWeight: 700, fontSize: 15, ...ring(id) }}>{label}</span>
  );
  const item = (n: 1 | 2) => {
    const bk = n === 1 ? BOOKS[0] : BOOKS[1];
    return (
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', padding: '14px 0', borderTop: `1px solid ${TL.line}` }}>
        {n === 1 && !good ? (
          <div style={{ width: 62, height: 88, borderRadius: 6, background: `linear-gradient(160deg, ${bk.c1}, ${bk.c2})` }} />
        ) : (
          <Cover fid="ui" w={62} h={88} t="" c1={bk.c1} c2={bk.c2} />
        )}
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: '"Georgia", serif', fontWeight: 700, fontSize: 21, color: TL.ink }}>{bk.t}</div>
          <div style={{ marginTop: 2, fontSize: 15 }}>
            <span style={{ color: '#1A5FB4', textDecoration: 'underline', borderRadius: 4, ...ring(`link${n}`) }}>{bk.a}</span>
            <span style={{ color: TL.soft }}> · {bk.y}</span>
          </div>
          <div style={{ marginTop: 6 }}>{st(bk.ok)}</div>
        </div>
        {btn(`btn${n}`, bk.ok ? 'Réserver' : 'Liste d’attente')}
      </div>
    );
  };
  return (
    <>
      <svg width={0} height={0} style={{ position: 'absolute' }} aria-hidden>
        <filter id={`${P}-deut`}>
          <feColorMatrix type="matrix" values="0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0" />
        </filter>
        <filter id={`${P}-prot`}>
          <feColorMatrix type="matrix" values="0.567 0.433 0 0 0  0.558 0.442 0 0 0  0 0.242 0.758 0 0  0 0 0 1 0" />
        </filter>
      </svg>
      {/* the page */}
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 270, width: 760, height: 650, boxSizing: 'border-box', background: '#fff', borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, overflow: 'hidden', ...dl(100) }}>
        <div style={{ height: 40, background: '#EEF0F3', display: 'flex', alignItems: 'center', gap: 8, padding: '0 16px' }}>
          {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
            <span key={c} style={{ width: 12, height: 12, borderRadius: 99, background: c }} />
          ))}
          <span style={{ marginLeft: 14, flex: 1, height: 24, borderRadius: 8, background: '#fff', fontSize: 13, color: C.muted, display: 'flex', alignItems: 'center', padding: '0 12px' }}>bouquin.val-dorme.fr/recherche?q=camus</span>
        </div>
        <div style={{ padding: '18px 30px', filter: A_FILTER[vision], transition: 'filter 400ms ease' }}>
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 25, color: TL.ink }}>Résultats pour « camus »</div>
          <div style={{ marginTop: 14 }}>
            {good ? <div style={{ fontSize: 15, fontWeight: 600, color: TL.ink, marginBottom: 6 }}>Rechercher un livre</div> : null}
            <div style={{ height: 44, borderRadius: 10, boxShadow: `inset 0 0 0 2px ${foc === 'search' ? C.blue : TL.line}`, display: 'flex', alignItems: 'center', padding: '0 14px', fontSize: 16, color: '#A3ABA7', ...ring('search') }}>Titre, auteur…</div>
          </div>
          <div style={{ marginTop: 14 }}>
            {item(1)}
            {item(2)}
          </div>
          <div style={{ marginTop: 10, fontSize: 15, color: TL.soft }}>Retrait possible à la médiathèque centrale ou à l’annexe Jaurès.</div>
        </div>
      </div>
      {/* controls */}
      <div className={A.right} style={{ position: 'absolute', left: 930, top: 270, width: 870, display: 'flex', flexDirection: 'column', gap: 14, ...dl(250) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ width: 96, fontFamily: display, fontWeight: 800, fontSize: 20, color: C.ink }}>Code</span>
          <Seg
            options={[
              ['bad', 'Négligé'],
              ['good', 'Accessible'],
            ]}
            value={good ? 'good' : 'bad'}
            onChange={(v) => {
              setGood(v === 'good');
              setColorOnly(v === 'bad');
              setNoOutline(v === 'bad');
              setFoc(null);
            }}
            tone={good ? 'green' : 'coral'}
            size={18}
          />
          <span key={issues} className={A.pop} style={{ marginLeft: 'auto', padding: '6px 14px', borderRadius: 99, background: issues ? T.coral.bg : T.green.bg, color: issues ? T.coral.fg : T.green.fg, fontWeight: 700, fontSize: 18 }}>
            {issues ? `${issues} problèmes` : 'Aucun problème'}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ width: 96, fontFamily: display, fontWeight: 800, fontSize: 20, color: C.ink }}>Vision</span>
          <Seg
            options={[
              ['normal', 'Normale'],
              ['deut', 'Deutéranopie'],
              ['prot', 'Protanopie'],
              ['achro', 'Achromatopsie'],
              ['low', 'Basse vision'],
            ]}
            value={vision}
            onChange={setVision}
            tone="blue"
            size={16}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 30, paddingLeft: 112 }}>
          <Toggle on={colorOnly} onChange={setColorOnly} label="Statut : couleur seule" tone="coral" size={18} />
          <Toggle on={noOutline} onChange={setNoOutline} label={<code style={{ fontFamily: mono, fontSize: 17 }}>outline: none</code>} tone="coral" size={18} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 112 }}>
          <Btn ghost tone="blue" size={18} onClick={() => tab(-1)}>
            ⇧ Tab
          </Btn>
          <Btn tone="blue" icon="keyboard" size={18} onClick={() => tab(1)}>
            Tab ⇥
          </Btn>
          <span style={{ fontSize: 17, color: C.muted }}>{order.length} éléments atteignables au clavier</span>
        </div>
        <div style={{ borderRadius: 16, background: '#1B2027', padding: '16px 20px', color: '#E8ECF1' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: '#9AA6B4' }}>
            <Icon name="mic" size={20} color="#9AA6B4" /> Lecteur d’écran (simulation)
          </div>
          <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 3 }}>
            {lines.map((l) => {
              const on = foc === l.id;
              return (
                <div key={l.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '3px 10px', borderRadius: 8, fontSize: 17, lineHeight: 1.35, background: on ? '#2D5BD0' : 'transparent', color: l.bad ? '#FF9B85' : on ? '#fff' : '#CFD6DE', transition: 'background 200ms' }}>
                  <span style={{ width: 18, flex: 'none', color: l.focus ? '#7FB0FF' : '#56606C' }}>{l.focus ? '⇥' : '·'}</span>
                  {l.say}
                </div>
              );
            })}
          </div>
        </div>
        {foc && !showOutline ? <div style={{ fontSize: 18, color: T.coral.fg, fontWeight: 600 }}>Le focus est sur « {(lines.find((l) => l.id === foc)?.say ?? '').replace(/[«»]/g, '').split(',')[0].trim()} »… mais rien ne le montre à l’écran.</div> : null}
      </div>
    </>
  );
};

const M7_A11ySim: Page = () => (
  <Frame mod={7} kind="demo">
    <Title>Simulateur : la même page, vécue autrement</Title>
    <Lede>Changez la vision, naviguez au clavier, écoutez le lecteur d’écran. Puis passez le code en « Accessible ».</Lede>
    <A11ySim />
  </Frame>
);

// ─── Exercise: review accessibility in code ─────────────────────────────────
const M7_A11yEx: Page = () => (
  <Frame mod={7} kind="exercice">
    <Title>Exercice · Revue de code accessibilité</Title>
    <Lede>Cinq défauts dans ce fragment de la fiche livre. Annoncez-les : j’ouvre la pastille.</Lede>
    <Code cls={A.in} size={24} style={{ position: 'absolute', left: 120, top: 300, width: 1100, boxSizing: 'border-box', padding: '28px 34px', lineHeight: 2.1, ...dl(100) }}>
      &lt;<Jk>img</Jk> src=<Js>"couverture-etranger.jpg"</Js>&gt;
      {'\n'}&lt;<Jk>input</Jk> placeholder=<Js>"Rechercher"</Js>&gt;
      {'\n'}&lt;<Jk>span</Jk> class=<Js>"dispo"</Js> style=<Js>"color: green"</Js>&gt;●&lt;/<Jk>span</Jk>&gt;
      {'\n'}&lt;<Jk>div</Jk> class=<Js>"btn"</Js> onclick=<Js>"reserver()"</Js>&gt;Réserver&lt;/<Jk>div</Jk>&gt;
      {'\n'}
      {'\n'}<Jk>.btn</Jk>:focus {'{'} outline: <Jn>none</Jn>; {'}'}
    </Code>
    <Callout cls={A.in} title="Outils" tone="blue" icon="gear" size={21} style={{ position: 'absolute', left: 120, top: 720, width: 1100, ...dl(300) }}>
      Le panneau Accessibilité des outils de développement, un linter (eslint-plugin-jsx-a11y), un test au clavier seul, et un lecteur d’écran (NVDA, VoiceOver).
    </Callout>
    <HotspotBoard x={1270} y={262} w={530} title="Les cinq défauts" intro={<Hint>Cliquez les pastilles 1 à 5 sur le code : chaque défaut s’explique ici.</Hint>}>
      <Hotspot n={1} x={1180} y={352} title="Image sans alternative">
        alt="Couverture de L’Étranger" si elle informe ; alt="" si le titre suit déjà.
      </Hotspot>
      <Hotspot n={2} x={1180} y={402} title="Champ sans libellé">
        Le placeholder disparaît et n’est pas un libellé : &lt;label&gt; visible ou aria-label.
      </Hotspot>
      <Hotspot n={3} x={1180} y={452} title="La couleur seule">
        Un point vert n’est ni lu ni perçu par tous : écrire « Disponible ».
      </Hotspot>
      <Hotspot n={4} x={1180} y={502} title="Une div cliquable">
        Ni focalisable, ni annoncée comme bouton : &lt;button type="button"&gt;.
      </Hotspot>
      <Hotspot n={5} x={1180} y={602} title="Focus supprimé">
        Les utilisateurs du clavier ne savent plus où ils sont : styler :focus-visible.
      </Hotspot>
    </HotspotBoard>
  </Frame>
);

// ─── Handoff checklist ──────────────────────────────────────────────────────
const M7_Handoff: Page = () => (
  <Frame mod={7} kind="exercice">
    <Title>La passation (handoff) : la liste à vérifier</Title>
    <Lede>Avant de coder un écran, passez la maquette au crible. Ce qui manque devient une question, pas une supposition.</Lede>
    <Checklist style={{ position: 'absolute', left: 120, top: 300, width: 1680 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 540px', gap: 14, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <CheckItem id="h1" size={22} tone="blue">Frames et composants nommés</CheckItem>
          <CheckItem id="h2" size={22} tone="blue">Variables utilisées, pas de valeurs en dur</CheckItem>
          <CheckItem id="h3" size={22} tone="blue">Tous les états dessinés</CheckItem>
          <CheckItem id="h4" size={22} tone="blue">Comportement responsive décrit</CheckItem>
          <CheckItem id="h5" size={22} tone="blue">Contenus réels, y compris longs</CheckItem>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <CheckItem id="h6" size={22} tone="blue">Interactions et animations précisées</CheckItem>
          <CheckItem id="h7" size={22} tone="blue">Ressources exportables (SVG)</CheckItem>
          <CheckItem id="h8" size={22} tone="blue">Ordre de tabulation, libellés, alt</CheckItem>
          <CheckItem id="h9" size={22} tone="blue">Messages d’erreur rédigés</CheckItem>
          <CheckItem id="h10" size={22} tone="blue">Questions ouvertes listées</CheckItem>
        </div>
        <CheckScore
          max={10}
          label="Maquette prête à coder ?"
          levels={[
            { min: 0, text: 'Pas encore : une revue à deux s’impose.', tone: 'coral' },
            { min: 6, text: 'Presque : listez les questions restantes.', tone: 'yellow' },
            { min: 9, text: 'Prête : bon développement !', tone: 'green' },
          ]}
        />
      </div>
    </Checklist>
    <Hint cls={A.fade} style={{ position: 'absolute', left: 120, top: 740, ...dl(400) }}>
      Copiez cette liste dans le modèle de vos tickets : elle sert à chaque fonctionnalité.
    </Hint>
  </Frame>
);

// ─── AI & design-to-code ────────────────────────────────────────────────────
const M7_AI: Page = () => (
  <Frame mod={7}>
    <Title>L’IA entre la maquette et le code</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
      <Card cls={A.in} tone="violet" icon="plug" title="L’assistant lit la maquette" style={{ height: 360, ...dl(100) }}>
        Via un serveur MCP (celui de Figma en Dev Mode, par exemple), un assistant de code accède aux composants, variables et mises en page de la frame sélectionnée.
      </Card>
      <Card cls={A.in} tone="rasp" icon="sparkles" title="Du prompt au prototype" style={{ height: 360, ...dl(220) }}>
        Des outils génèrent un prototype codé à partir d’une description ou d’une maquette (Figma Make et d’autres). Utile pour un premier jet.
      </Card>
      <Card cls={A.in} tone="green" icon="checkCircle" title="Ce que vous vérifiez" style={{ height: 360, ...dl(340) }}>
        HTML sémantique, accessibilité, usage des tokens et des composants existants, responsive, états, performance. Comme une revue de code.
      </Card>
    </div>
    <Callout cls={A.in} title="Notre position" tone="yellow" icon="alert" size={24} style={{ position: 'absolute', left: 120, top: 630, width: 1680, ...dl(500) }}>
      L’IA accélère la traduction, pas la compréhension des utilisateurs. Plus votre maquette est propre (auto layout, variables, noms), meilleur est le code généré.
    </Callout>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 790, ...dl(700) }}>
      Outils et offres vérifiés en novembre 2026 : ils évoluent vite, revérifiez avant chaque session.
    </Verified>
  </Frame>
);

const M7_Qcm: Page = () => (
  <QcmPage
    mod={7}
    n={7}
    title="Tokens"
    q="La maquette utilise un gris #9AA0A6 en dur pour les textes secondaires, à six endroits. Que faites-vous côté code ?"
    explain="Une valeur répétée est un token qui s’ignore. On crée (ou réutilise) un token sémantique, et on le signale au design pour que la maquette utilise la même variable. Au passage, on vérifie le contraste."
  >
    <Opt why="Piège ! Six copies de la même valeur : le jour où elle change, vous en oublierez une.">Copier la valeur hexadécimale à chaque endroit</Opt>
    <Opt why="Piège ! Une décision de design prise seule dans le code : le fossé se creuse.">Choisir un gris proche qui vous paraît mieux</Opt>
    <Opt why="Piège ! Le gris le plus proche d’un framework n’est pas celui de votre design system.">Utiliser le gris le plus proche de votre framework CSS</Opt>
    <Opt ok why="Oui : --color-text-secondary, partagé avec Figma. Et vérifiez son contraste : #9AA0A6 sur blanc ne fait qu’environ 2,6 : 1.">Créer ou réutiliser un token sémantique, et le signaler au design</Opt>
  </QcmPage>
);

const M7_Synth: Page = () => (
  <SynthPage mod={7} title="Module 7 · Ce qu’il faut retenir" poste={<>Proposez une revue design + développement de trente minutes sur la prochaine fonctionnalité, avec la liste de passation en support.</>}>
    <SynthRow n={1} tone="grey" d={100}>
      <strong>Collaborer tôt</strong> : revue à chaque étape, pas seulement à la recette.
    </SynthRow>
    <SynthRow n={2} tone="grey" d={220}>
      <strong>Tokens et composants</strong> : le même vocabulaire dans Figma et dans le code.
    </SynthRow>
    <SynthRow n={3} tone="grey" d={340}>
      Demander les <strong>états oubliés</strong> et le <strong>responsive</strong>.
    </SynthRow>
    <SynthRow n={4} tone="grey" d={460}>
      L’<strong>accessibilité</strong> se code : sémantique, clavier, alternatives.
    </SynthRow>
  </SynthPage>
);

// ═══ 90-m8 ═════════════════════════════════════════════════════════════

// ═══ Module 8 · Atelier 2 · Test utilisateur et itération (14:55–16:40) ═════

const M8_Section: Page = () => (
  <Section n={8} kind="atelier" title="Atelier 2 · Test utilisateur et itération" sub="Préparer un test, analyser les retours de cinq lecteurs, corriger votre prototype : la version 2 de Bouquin." dur="1 h 45">
    <SecItem n={1}>Votre plan de test</SecItem>
    <SecItem n={2}>Analyser les retours de cinq testeurs</SecItem>
    <SecItem n={3}>Prioriser et corriger : la v2</SecItem>
    <SecItem n={4}>Restitution avant / après</SecItem>
  </Section>
);

const M8_Context: Page = () => (
  <Frame mod={8} kind="atelier">
    <Title>Comment se déroule cet atelier</Title>
    <Lede>Chacun sur son poste, sur son propre prototype. Les retours de testeurs sont fournis : cinq séances menées sur un prototype de Bouquin proche du vôtre.</Lede>
    <Chain
      x={150}
      y={330}
      size={120}
      gap={210}
      items={[
        { icon: 'list', tone: 'yellow', label: 'A · Planifier', sub: '15 min · votre plan de test' },
        { icon: 'search', tone: 'yellow', label: 'B · Analyser', sub: '25 min · cinq comptes rendus' },
        { icon: 'loop', tone: 'yellow', label: 'C · Itérer', sub: '35 min · votre prototype v2' },
        { icon: 'mic', tone: 'rasp', label: 'Restituer', sub: '12 min · 2 ou 3 volontaires' },
      ]}
    />
    <div style={{ position: 'absolute', left: 120, top: 640, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
      <Card cls={A.in} tone="teal" icon="book" title="Les comptes rendus" style={dl(600)}>
        Dans le Chat et dans votre guide : observations, citations, réussite, temps, facilité, pour cinq testeurs.
      </Card>
      <Card cls={A.in} tone="rasp" icon="users" title="Et le vrai test ?" style={dl(750)}>
        Après la formation : faites passer votre v2 à 3 à 5 personnes de votre entourage, avec le plan rédigé aujourd’hui.
      </Card>
    </div>
  </Frame>
);

// ─── The five reports ───────────────────────────────────────────────────────
type Rep = { id: string; who: string; ctx: string; t1: string; t2: string; seq: string; obs: string[] };
const REPORTS: Rep[] = [
  { id: 'Claire', who: 'Claire, 67 ans', ctx: 'Android, police agrandie', t1: 'Réussie avec difficulté · 2 min 40', t2: 'Échec : cherche dans « Profil »', seq: '3 / 7', obs: ['15 s sur l’accueil : « Où est-ce que je tape ? »', 'Panneau de retrait : « Jaurès, c’est la rue Jaurès ? C’est loin ? »', 'Confirmation relue deux fois : « Donc c’est réservé ? Quand est-ce que j’y vais ? »'] },
  { id: 'Yanis', who: 'Yanis, 24 ans', ctx: 'iPhone, dans le tram', t1: 'Réussie · 38 s', t2: 'Réussie · 20 s', seq: '6 / 7', obs: ['« Disponible, ça veut dire en rayon maintenant, ou réservable ? »', 'Voudrait réserver depuis la liste, sans ouvrir la fiche', 'Ne lit pas la confirmation, ferme l’appli'] },
  { id: 'Mounir', who: 'Mounir, 41 ans', ctx: 'Réserve pour ses enfants', t1: 'Réussie · 1 min 30', t2: 'Réussie · 45 s', seq: '5 / 7', obs: ['Cherche un filtre « Jeunesse » : n’en trouve pas', 'Choisit la médiathèque centrale sans lire : « C’était coché ? »', '« L’annexe, c’est celle près de l’école ? »'] },
  { id: 'Sophie', who: 'Sophie, 35 ans', ctx: 'Basse vision, zoom système', t1: 'Réussie · 2 min', t2: 'Échec : ne trouve pas « Mes prêts »', seq: '3 / 7', obs: ['« Le gris du résumé, je ne le lis pas »', 'Texte agrandi : le bouton Réserver passe sous la barre d’onglets', '« Le point vert, ça veut dire quoi ? »'] },
  { id: 'Lucien', who: 'Lucien, 72 ans', ctx: 'Petit smartphone, peu d’usage', t1: 'Échec : abandon après 3 min', t2: 'Non passée', seq: '2 / 7', obs: ['Touche « Nouveautés » en pensant chercher', 'Ne reconnaît pas le champ de recherche (« C’est un titre ? »)', '« Je préfère téléphoner à la médiathèque. »'] },
];

const M8_Retours: Page = () => (
  <Frame mod={8} kind="cas">
    <Title>Les retours de cinq testeurs</Title>
    <Lede>Tâche 1 : réserver L’Étranger à l’annexe la plus proche. Tâche 2 : prolonger un prêt qui arrive à échéance.</Lede>
    <Tabs initial="Claire" cls={A.in} style={{ position: 'absolute', left: 120, top: 290, width: 1680, ...dl(100) }}>
      <div style={{ display: 'flex', gap: 10 }}>
        {REPORTS.map((r) => (
          <TabBtn key={r.id} id={r.id} tone="yellow" icon="user" />
        ))}
      </div>
      {REPORTS.map((r) => (
        <TabPane key={r.id} id={r.id}>
          <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: '520px 1fr', gap: 28 }}>
            <div style={{ background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '24px 28px' }}>
              <div style={{ fontFamily: display, fontWeight: 800, fontSize: 32, color: C.ink }}>{r.who}</div>
              <div style={{ fontSize: 21, color: C.soft }}>{r.ctx}</div>
              <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 21, color: C.ink }}>
                <div>
                  <strong>Tâche 1</strong> · {r.t1}
                </div>
                <div>
                  <strong>Tâche 2</strong> · {r.t2}
                </div>
                <div>
                  <strong>Facilité perçue</strong> · {r.seq}
                </div>
              </div>
            </div>
            <div style={{ background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '24px 28px' }}>
              <Eyebrow c={modFg(8)}>Observations et citations</Eyebrow>
              <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 14 }}>
                {r.obs.map((o) => (
                  <Bullet key={o} size={24} tone="yellow">
                    {o}
                  </Bullet>
                ))}
              </div>
            </div>
          </div>
        </TabPane>
      ))}
    </Tabs>
    <Hint cls={A.fade} style={{ position: 'absolute', left: 120, top: 860, ...dl(400) }}>
      Les cinq comptes rendus complets sont dans le Chat et dans votre guide du participant.
    </Hint>
  </Frame>
);

// ─── Step A ─────────────────────────────────────────────────────────────────
const M8_A2a: Page = () => (
  <AtelierPage
    mod={8}
    n="Atelier 2 · Étape A"
    title="Votre plan de test"
    objective="Préparer un test que vous pourriez mener demain, sur votre prototype."
    deliver="Dans votre document : un plan de test d’une page (objectifs, profils, trois scénarios, mesures, déroulé)."
    minutes={15}
    timerId="a2-etape-a"
    tools="Votre document personnel · votre prototype Figma"
    crit={
      <>
        <CheckItem id="ob" size={21}>2 objectifs formulés en questions</CheckItem>
        <CheckItem id="sc" size={21}>3 scénarios qui ne donnent pas la solution</CheckItem>
        <CheckItem id="me" size={21}>Des mesures pour chaque scénario</CheckItem>
      </>
    }
  >
    <Do n={1}>Écrivez deux questions auxquelles le test doit répondre.</Do>
    <Do n={2}>Profils : qui recruter, combien (5 par profil), comment.</Do>
    <Do n={3}>Trois scénarios réalistes : réserver ; un livre indisponible ; retrouver où récupérer sa réservation.</Do>
    <Do n={4}>Mesures : réussite, temps, erreurs, facilité perçue (1 à 7).</Do>
    <Do n={5}>Passez vous-même le scénario 1 à voix haute dans votre prototype, chronomètre en main : notez deux hésitations.</Do>
    <Bonus>Rédigez la phrase d’accueil et le texte de consentement à l’enregistrement.</Bonus>
  </AtelierPage>
);

// ─── Step B ─────────────────────────────────────────────────────────────────
const M8_A2b: Page = () => (
  <AtelierPage
    mod={8}
    n="Atelier 2 · Étape B"
    title="Analyser les cinq comptes rendus"
    objective="Passer des observations aux problèmes, et choisir les trois à corriger en priorité."
    deliver="Un tableau : observations → problème → nombre de testeurs → gravité (0 à 4) → piste, et votre top 3."
    minutes={25}
    timerId="a2-etape-b"
    tools="Les comptes rendus (Chat, guide) · un tableur, un document ou FigJam"
    crit={
      <>
        <CheckItem id="rg" size={21}>Observations regroupées en problèmes</CheckItem>
        <CheckItem id="gv" size={21}>Fréquence et gravité pour chacun</CheckItem>
        <CheckItem id="t3" size={21}>Un top 3 argumenté</CheckItem>
      </>
    }
  >
    <Do n={1}>Lisez les cinq comptes rendus ; soulignez chaque hésitation, échec ou citation.</Do>
    <Do n={2}>Regroupez les observations semblables : une ligne par problème.</Do>
    <Do n={3}>Pour chaque problème : combien de testeurs ? Quelle gravité (0 à 4) ?</Do>
    <Do n={4}>Ajoutez la vérification « à froid » : quelle heuristique de Nielsen est en jeu ?</Do>
    <Do n={5}>Choisissez votre top 3 : grave, fréquent, et corrigeable dans votre prototype.</Do>
    <Bonus>Placez vos problèmes dans la matrice impact / effort, en estimant l’effort côté code.</Bonus>
  </AtelierPage>
);

// ─── Check-in with reveal ───────────────────────────────────────────────────
const M8_Point: Page = () => (
  <Frame mod={8} kind="atelier" beats={1} label="Atelier 2 · Point d’étape">
    <Title>Point d’étape : vos priorités</Title>
    <Lede>Annoncez votre numéro de problème le plus grave. Puis → : ce que la plupart des analyses font ressortir.</Lede>
    <Poll cls={A.in} style={{ position: 'absolute', left: 120, top: 300, width: 860, ...dl(150) }}>
      <PollRow id="p1" tone="coral" icon="search" label="1 · La recherche ne se voit pas" />
      <PollRow id="p2" tone="coral" icon="map" label="2 · Le lieu de retrait est incompris" />
      <PollRow id="p3" tone="yellow" icon="book" label="3 · Prolonger un prêt est introuvable" />
      <PollRow id="p4" tone="yellow" icon="contrast" label="4 · Lisibilité : contraste, zoom" />
      <PollRow id="p5" tone="grey" icon="star" label="5 · Autre problème" />
    </Poll>
    <div className={b.on(1)} style={{ position: 'absolute', left: 1060, top: 300, width: 740, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${modC(8)}`, padding: '26px 30px' }}>
      <Eyebrow c={modFg(8)}>Ce qui ressort le plus souvent</Eyebrow>
      <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <SynthRow n={1} tone="coral" d={0}>
          <strong>Recherche invisible</strong> · 3 sur 5, dont un abandon : gravité 4
        </SynthRow>
        <SynthRow n={2} tone="coral" d={0}>
          <strong>Lieu de retrait</strong> sans adresse ni distance · 3 sur 5 : gravité 3
        </SynthRow>
        <SynthRow n={3} tone="yellow" d={0}>
          <strong>Lisibilité</strong> : résumé gris, bouton masqué au zoom · 2 sur 5 : gravité 3
        </SynthRow>
      </div>
      <div style={{ marginTop: 16, fontSize: 20, lineHeight: 1.4, color: C.soft }}>« Prolonger » (2 échecs) est grave aussi, mais hors des quatre écrans : à noter pour la suite.</div>
    </div>
  </Frame>
);

// ─── Step C ─────────────────────────────────────────────────────────────────
const M8_A2c: Page = () => (
  <AtelierPage
    mod={8}
    n="Atelier 2 · Étape C"
    title="Itérer : votre prototype v2"
    objective="Corriger vos trois problèmes prioritaires dans le prototype, et garder la trace de chaque changement."
    deliver="Une page « Prototype v2 » jouable en ▶, et une frame « Journal des changements » : problème → modification → comment le vérifier."
    minutes={35}
    timerId="a2-etape-c"
    tools="Figma (votre brouillon) · votre tableau d’analyse"
    crit={
      <>
        <CheckItem id="v2" size={21}>Les 3 corrections sont visibles et jouables</CheckItem>
        <CheckItem id="jr" size={21}>Le journal des changements est rempli</CheckItem>
        <CheckItem id="rt" size={21}>Le parcours complet marche toujours</CheckItem>
      </>
    }
  >
    <Do n={1}>Dupliquez « Prototype v1 » → « Prototype v2 ».</Do>
    <Do n={2}>Corrigez le problème 1, puis rejouez le parcours en ▶.</Do>
    <Do n={3}>Corrigez les problèmes 2 et 3, de la même façon.</Do>
    <Do n={4}>Ajoutez une frame « Journal des changements » : trois lignes, problème → modification → comment le vérifier.</Do>
    <Do n={5}>Rejouez tout le parcours sur téléphone si possible : aucune régression ?</Do>
    <Bonus>Ajoutez l’accès à « Mes prêts » et le bouton « Prolonger » : le problème 4.</Bonus>
  </AtelierPage>
);

// ─── Restitution ────────────────────────────────────────────────────────────
const M8_Restit: Page = () => (
  <Frame mod={8} kind="atelier" label="Atelier 2 · Restitution">
    <Title>Avant / après : deux ou trois volontaires</Title>
    <Lede>Trois minutes chacun, en partage d’écran : un problème, votre modification, comment vous la vérifieriez.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1060, display: 'grid', gridTemplateColumns: '1fr 80px 1fr', alignItems: 'center' }}>
      <div className={A.in} style={{ ...dl(100) }}>
        <Eyebrow c={T.coral.fg}>Avant · v1</Eyebrow>
        <div style={{ marginTop: 10, transform: 'scale(1)', transformOrigin: 'top left' }}>
          <Phone s={0.6}>
            <ScreenBook fid="ui" sheet />
          </Phone>
        </div>
      </div>
      <div className={A.fade} style={{ textAlign: 'center', fontSize: 50, color: modC(8), ...dl(300) }}>
        →
      </div>
      <div className={A.in} style={{ ...dl(400) }}>
        <Eyebrow c={T.green.fg}>Après · v2</Eyebrow>
        <div style={{ marginTop: 10, width: 384 * 0.6, height: 784 * 0.6, borderRadius: 32, boxShadow: `inset 0 0 0 3px ${C.rule}`, background: C.card, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 20, boxSizing: 'border-box', fontSize: 20, color: C.muted }}>
          Votre écran corrigé, en partage d’écran
        </div>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 1260, top: 300, width: 540, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Timer id="m8-restitution" minutes={12} label="Restitution" cls={A.right} style={dl(300)} />
      <Card cls={A.right} tone="yellow" icon="chat" title="Rétroaction" style={dl(450)}>
        Un point fort, une piste, au micro. Et une question : « Comment le testerais-tu ? »
      </Card>
    </div>
  </Frame>
);

const M8_Synth: Page = () => (
  <SynthPage mod={8} title="Atelier 2 · Ce qu’il faut retenir" poste={<>Menez votre premier vrai test : votre v2, votre plan de test, trois personnes de votre entourage, trente minutes chacune. Puis une v3.</>}>
    <SynthRow n={1} tone="yellow" d={100}>
      Un test se <strong>prépare</strong> : objectifs, profils, scénarios, mesures.
    </SynthRow>
    <SynthRow n={2} tone="yellow" d={220}>
      On analyse des <strong>faits</strong> : regrouper, compter, qualifier.
    </SynthRow>
    <SynthRow n={3} tone="yellow" d={340}>
      On corrige le <strong>plus grave et le plus fréquent</strong> d’abord.
    </SynthRow>
    <SynthRow n={4} tone="yellow" d={460}>
      Chaque version garde un <strong>journal</strong>, et se reteste.
    </SynthRow>
  </SynthPage>
);

// ═══ 95-close ══════════════════════════════════════════════════════════

// ═══ Clôture (16:40–17:00) ══════════════════════════════════════════════════

const CL_Recap: Page = () => (
  <Frame mod={9}>
    <Title>Deux jours, huit modules</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
      {(
        [
          [1, 'UI et UX : l’expérience entière, et sa partie visible'],
          [5, 'Prototyper : une question, un parcours cliquable'],
          [2, 'Principes : Gestalt, hiérarchie, typographie, couleur'],
          [6, 'Tester : observer, 5 par profil, analyser'],
          [3, 'Outils : Figma, auto layout, composants, variables'],
          [7, 'Intégrer : tokens, états, responsive, accessibilité'],
          [4, 'Atelier 1 : le parcours et les wireframes de Bouquin'],
          [8, 'Atelier 2 : plan de test, analyse, prototype v2'],
        ] as [number, string][]
      ).map(([n, t], i) => (
        <DayMod key={n} n={n} d={100 + i * 80}>
          {t}
        </DayMod>
      ))}
    </div>
    <Quote cls={A.in} style={{ position: 'absolute', left: 120, top: 760, width: 1600, ...dl(800) }} by="Le fil des deux jours">
      Le design n’est pas fini quand la maquette l’est : c’est le code qui livre l’expérience.
    </Quote>
  </Frame>
);

const CL_Plan: Page = () => (
  <Frame mod={9} kind="exercice">
    <Title>Votre plan d’action</Title>
    <Lede>Dans votre document personnel : trois actions concrètes pour le mois qui vient. Puis un tour rapide au micro.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
      {(
        [
          ['rocket', 'rasp', 'Dès lundi', 'Une habitude : wireframe de dix minutes avant de coder, contrôle du contraste, liste des états…'],
          ['users', 'teal', 'Ce mois-ci', 'Un test : votre v2 de Bouquin ou une fonction de votre projet, avec trois personnes.'],
          ['link', 'blue', 'Avec l’équipe', 'Un rituel : revue design + développement, liste de passation, tokens partagés.'],
        ] as [IconName, Tone, string, string][]
      ).map(([ic, tone, t, s], i) => (
        <Card key={t} cls={A.in} tone={tone} icon={ic} title={t} style={{ height: 340, ...dl(100 + i * 150) }}>
          {s}
        </Card>
      ))}
    </div>
    <Timer id="cl-plan" minutes={5} label="Plan d’action" compact cls={A.in} style={{ position: 'absolute', left: 120, top: 700, ...dl(600) }} />
  </Frame>
);

const CL_Ressources: Page = () => (
  <Frame mod={9}>
    <Title>Pour aller plus loin</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
      <Card cls={A.in} tone="violet" icon="book" title="Livres" style={{ height: 470, ...dl(100) }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Bullet size={21} tone="violet">Steve Krug · Don’t Make Me Think</Bullet>
          <Bullet size={21} tone="violet">Don Norman · The Design of Everyday Things</Bullet>
          <Bullet size={21} tone="violet">A. Wathan et S. Schoger · Refactoring UI</Bullet>
          <Bullet size={21} tone="violet">Jon Yablonski · Laws of UX</Bullet>
        </div>
      </Card>
      <Card cls={A.in} tone="blue" icon="globe" title="Sites de référence" style={{ height: 470, ...dl(220) }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Bullet size={21} tone="blue">nngroup.com · articles du Nielsen Norman Group</Bullet>
          <Bullet size={21} tone="blue">lawsofux.com · les lois de l’UX</Bullet>
          <Bullet size={21} tone="blue">w3.org/WAI · WCAG 2.2</Bullet>
          <Bullet size={21} tone="blue">accessibilite.numerique.gouv.fr · RGAA</Bullet>
        </div>
      </Card>
      <Card cls={A.in} tone="teal" icon="grid" title="Systèmes et outils" style={{ height: 470, ...dl(340) }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Bullet size={21} tone="teal">m3.material.io · Material Design 3</Bullet>
          <Bullet size={21} tone="teal">developer.apple.com/design · Human Interface Guidelines</Bullet>
          <Bullet size={21} tone="teal">help.figma.com · aide et tutoriels Figma</Bullet>
          <Bullet size={21} tone="teal">designtokens.org · le format des tokens</Bullet>
        </div>
      </Card>
    </div>
    <Hint cls={A.fade} style={{ position: 'absolute', left: 120, top: 740, ...dl(600) }}>
      Les liens sont dans le Chat et dans votre guide du participant.
    </Hint>
  </Frame>
);

const CL_Eval: Page = () => (
  <Frame mod={9}>
    <Title>Évaluation de la formation</Title>
    <div style={{ position: 'absolute', left: 120, top: 230, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
      <Card cls={A.in} tone="rasp" icon="star" title="Votre avis" style={{ height: 360, ...dl(100) }}>
        Le questionnaire d’évaluation : lien dans le Chat. Cinq minutes, maintenant, pendant que tout est frais. Vos remarques font évoluer la formation.
      </Card>
      <Card cls={A.in} tone="blue" icon="checkCircle" title="Vos acquis" style={{ height: 360, ...dl(250) }}>
        Le formateur évalue les acquis à partir des mises en situation réalisées : vos wireframes (atelier 1) et votre analyse et votre prototype v2 (atelier 2).
      </Card>
    </div>
    <Timer id="cl-eval" minutes={5} label="Questionnaire" compact cls={A.in} style={{ position: 'absolute', left: 120, top: 640, ...dl(500) }} />
  </Frame>
);

const CL_Merci: Page = () => (
  <Frame mod={9} chrome={false}>
    <CoRing x={1440} y={540} r={330} sw={70} color={mix(C.rasp, 16)} delay={100} />
    <img src={logoComundi} alt="Comundi" className={A.fade} style={{ position: 'absolute', left: 104, top: 64, height: 150, width: 150, display: 'block' }} />
    <div style={{ position: 'absolute', left: 120, top: 330, width: 1000 }}>
      <h1 className={A.in} style={{ margin: 0, fontFamily: display, fontWeight: 800, fontSize: 130, lineHeight: 1, letterSpacing: '-0.03em', color: C.ink }}>
        Merci !
      </h1>
      <p className={A.in} style={{ margin: '30px 0 0', fontSize: 34, lineHeight: 1.4, color: C.soft, ...dl(150) }}>
        {isLightExport() ? 'À très bientôt pour la formation : pensez à créer votre compte Figma gratuit avant le premier jour.' : 'Et maintenant : un wireframe avant de coder, un test avant de livrer.'}
      </p>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 760, display: 'flex', alignItems: 'center', gap: 22, ...dl(400) }}>
      <img src={formateur} alt={AUTHOR} style={{ width: 96, height: 96, borderRadius: 999, objectFit: 'cover', objectPosition: '50% 20%', display: 'block', boxShadow: `0 0 0 4px #fff, 0 0 0 8px ${C.rasp}` }} />
      <div>
        <div style={{ fontSize: 29, fontWeight: 600, color: C.ink }}>{AUTHOR}</div>
        <div style={{ fontSize: 23, color: C.muted }}>Formateur · Comundi</div>
      </div>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 1250, top: 150, ...dl(300) }}>
      <Phone s={0.95}>
        <ScreenDone fid="ui" />
      </Phone>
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
  title: "UI et UX design pour les développeurs — Formation Comundi (2 jours)",
  createdAt: '2026-11-27T10:00:00.000Z',
  theme: 'comundi',
  labs: guideUrl,
};

// Module → index of its opening page (written by scripts/deck-features.mjs).
const MOD_START: Record<number, number> = {0:0,1:9,2:21,3:41,4:55,5:72,6:86,7:103,8:119,9:67};

export default [
  OP_Cover,
  OP_Trainer,
  OP_Tour,
  OP_Objectives,
  OP_Program,
  OP_HowWeWork,
  OP_FilRouge,
  OP_Setup,
  OP_Quiz0,
  M1_Section,
  M1_Hook,
  M1_UX,
  M1_UI,
  M1_Diff,
  M1_Garrett,
  M1_Sort,
  M1_Why,
  M1_Process,
  M1_DevRole,
  M1_Qcm,
  M1_Synth,
  M2_Section,
  M2_GestaltIntro,
  M2_Proximity,
  M2_Similarity,
  M2_MoreGestalt,
  M2_GestaltEx,
  M2_Hierarchy,
  M2_Reading,
  M2_Spacing,
  M2_HierEx,
  M2_TypoBasics,
  M2_TypoScale,
  M2_Readability,
  M2_Color,
  M2_Contrast,
  M2_ColorOnly,
  M2_Critique,
  M2_Qcm1,
  M2_Qcm2,
  M2_Synth,
  M3_Section,
  M3_Landscape,
  M3_Compare,
  M3_WhyFigma,
  M3_Interface,
  M3_Frames,
  M3_AutoLayout,
  M3_Components,
  M3_Tokens,
  M3_Shortcuts,
  M3_Hands,
  M3_Community,
  M3_Qcm,
  M3_Synth,
  M4_Section,
  M4_Fidelity,
  M4_Personas,
  M4_Flow,
  M4_Crazy8,
  M4_Example,
  M4_A1a,
  M4_Point,
  M4_A1b,
  M4_Check,
  M4_Restit,
  M4_Synth,
  J1_Bilan,
  J1_Demain,
  J2_Cover,
  J2_Rappel,
  J2_Programme,
  M5_Section,
  M5_Why,
  M5_Types,
  M5_WfToUi,
  M5_DesignSystem,
  M5_Anatomy,
  M5_Demo,
  M5_Animate,
  M5_Overlays,
  M5_Share,
  M5_Ex,
  M5_Pitfalls,
  M5_Qcm,
  M5_Synth,
  M6_Section,
  M6_NotYou,
  M6_Methods,
  M6_WhenWhat,
  M6_Five,
  M6_Plan,
  M6_Tasks,
  M6_ThinkAloud,
  M6_Remote,
  M6_DemoLive,
  M6_Metrics,
  M6_Analyse,
  M6_Severity,
  M6_Heuristics,
  M6_Iterate,
  M6_Qcm,
  M6_Synth,
  M7_Section,
  M7_Gap,
  M7_Collab,
  M7_Tokens,
  M7_Inspect,
  M7_AutoToFlex,
  M7_Components,
  M7_Responsive,
  M7_States,
  M7_A11y,
  M7_A11ySim,
  M7_A11yEx,
  M7_Handoff,
  M7_AI,
  M7_Qcm,
  M7_Synth,
  M8_Section,
  M8_Context,
  M8_Retours,
  M8_A2a,
  M8_A2b,
  M8_Point,
  M8_A2c,
  M8_Restit,
  M8_Synth,
  CL_Recap,
  CL_Plan,
  CL_Ressources,
  CL_Eval,
  CL_Merci,
] satisfies Page[];

// Speaker notes — one entry per page, same order as the default export.
export const notes: (string | undefined)[] = [
  `⏱ 1 min · ACCUEIL (page affichée pendant l'arrivée des participants)

OBJECTIF — Installer un climat chaleureux et annoncer la promesse : en deux jours, des principes du design à un prototype testé.

DIRE — « Bonjour et bienvenue à la formation UI et UX design pour les développeurs. Regardez le téléphone : le même écran passe d'un wireframe gris à une interface finie. C'est exactement le chemin qu'on va parcourir ensemble, et vous le ferez vous-mêmes sur votre poste. »

LOGISTIQUE — Classe virtuelle, 9 h – 17 h les deux jours. Pauses vers 10 h 30 et 14 h 45 le jour 1, 10 h 45 et 14 h 40 le jour 2, déjeuner 12 h 30 – 13 h 30. Vérifiez le son, la caméra et l'accès au Chat. Prérequis techniques : un navigateur récent et un compte Figma gratuit (on le crée ensemble dans quelques minutes).

TRANSITION — « Quelques mots sur moi avant de commencer. »`,
  `⏱ 2 min

OBJECTIF — Établir votre crédibilité et un contrat pédagogique clair.

DIRE — Présentez-vous en 60 à 90 secondes, en reliant votre parcours au sujet : « Je suis développeur senior depuis 18 ans, en Java et en Python : j'ai donc écrit beaucoup d'interfaces… et souvent sans designer. Je suis aussi enseignant-chercheur, doctorant en IA, et CEO de National Quantum. Je forme depuis 8 ans : plus de 250 formations, pour plus de 60 entreprises, environ 3 000 participants. »

À PERSONNALISER : un projet où l'UX a tout changé, une interface que vous avez livrée et regrettée, une anecdote de test utilisateur.

LOGISTIQUE — Les logos en bas de page présentent quelques-uns des clients et partenaires. Inutile de les lire : montrez-les, puis passez. Ne citez un client que si vous avez son accord. Votre e-mail, LinkedIn et GitHub sont sous le portrait : mentionnez-les en fin de session pour les questions.

PROMESSE — Une seule phrase, sans liste : « Pendant ces deux jours, on parlera design avec votre vocabulaire : flexbox, props, tokens. On pratiquera dans Figma, chacun sur son poste. Et vous repartirez avec vos wireframes, un prototype testé et une méthode. » Les objectifs détaillés arrivent deux pages plus loin.

TRANSITION — « À votre tour maintenant. »`,
  `⏱ 8 min (40 secondes par personne, ajuster selon la taille du groupe)

OBJECTIF — Connaître le groupe et récolter des exemples d'interfaces ratées pour le module 1.

ANIMATION — Lancez le minuteur. Appelez chaque personne par son prénom (ordre de la liste des participants) ; micro ouvert, deux réponses. Notez dans un document à vous les interfaces citées : vous y reviendrez par prénom au module 1 (« Comme le disait Sarah tout à l'heure… »).

SONDAGE — Chacun annonce le numéro de la ligne qui le décrit le mieux (1 à 5). Cliquez une fois la ligne par réponse (« − » corrige une erreur).

LECTURE —
• Majorité 1-2 : prenez votre temps au module 3, montrez chaque clic dans Figma.
• Majorité 3-4 : accélérez la prise en main, approfondissez auto layout, composants et variables.
• Des 5 : proposez-leur les bonus des ateliers et demandez s'ils acceptent de partager une anecdote de test au module 6.

TRANSITION — « Voici ce qu'on vise ensemble. »`,
  `⏱ 1 min

OBJECTIF — Présenter les trois objectifs officiels comme une progression.

DIRE — « Trois marches, qui reprennent les objectifs de la formation. »
1. COMPRENDRE — « Les principes essentiels de l'UI et de l'UX : ce qui rend une interface fonctionnelle et attractive. »
2. CONCEVOIR — « Utiliser les outils de design : wireframes, puis prototypes adaptés aux besoins des utilisateurs. »
3. AMÉLIORER — « Intégrer les bonnes pratiques UX dans le développement : tester, analyser les retours, itérer. »

TRANSITION — « Voici comment les deux jours s'organisent. »`,
  `⏱ 1 min

OBJECTIF — Donner de la visibilité sur le déroulement des deux jours.

DIRE — « Le jour 1, on pose les fondamentaux : ce que sont l'UI et l'UX, les principes visuels qui marchent, les outils, et on termine par un premier atelier : vos wireframes. »

« Le jour 2, on prototype, on apprend à tester avec de vrais utilisateurs, on voit comment le design passe dans le code, et on termine par un atelier de test et d'itération sur votre prototype. »

À SOULIGNER — Chaque module a sa couleur. Les pastilles en haut à droite des pages sont cliquables : elles ramènent au début d'un module.

TRANSITION — « Comment on va travailler. »`,
  `⏱ 1 min

OBJECTIF — Expliquer les codes visuels et le contrat de participation.

DIRE — « Les étiquettes en haut des pages : QCM en violet, vous votez à voix haute et je clique ; DÉMO en bleu, je montre en partage d'écran ; EXERCICE en vert, de courts entraînements ; ATELIER en jaune, vous concevez sur votre poste. »

LES TROIS RÈGLES —
1. Questions bienvenues à tout moment, au micro.
2. « Dans Figma et dans les outils en ligne, uniquement des données fictives : pas de captures de vos projets clients. »
3. Un fil rouge commun, l'appli Bouquin : tout le monde travaille sur le même sujet, ce qui rend les comparaisons et les restitutions faciles.

CLASSE VIRTUELLE — Caméra si possible, micro coupé hors échanges. Idéal : deux écrans, la formation d'un côté, Figma de l'autre.

TRANSITION — « Je vous présente justement Bouquin. »`,
  `⏱ 3 min · FIL ROUGE

OBJECTIF — Lancer le fil rouge des deux jours.

DIRE — « Val-d'Orme est une ville imaginaire. Sa médiathèque veut une appli simple, Bouquin : trouver un livre, le réserver, choisir où le récupérer — la médiathèque centrale ou l'annexe Jaurès. Une application simple, comme le demande le programme, mais avec de vrais pièges d'UX : un livre indisponible, des lecteurs de 20 à 80 ans, un choix de lieu. »

« Le parcours des deux jours : au module 4, vous esquissez puis wireframez quatre écrans. Au module 5, vous les rendez cliquables. Au module 8, vous préparez un test, vous analysez des retours d'utilisateurs, vous corrigez. Et au module 7, on voit ce qu'il faut transmettre au développement. »

À MONTRER — L'écran d'accueil à droite : c'est une version possible, pas un modèle à copier. Vos écrans seront différents, et c'est très bien.

LOGISTIQUE — Collez dans le Chat le brief Bouquin (contexte, deux personas, parcours, quatre écrans attendus) ; il est aussi dans le guide du participant.

TRANSITION — « Préparons vos postes. »`,
  `⏱ 5 min · EXERCICE

OBJECTIF — Que chacun ait un compte Figma et un brouillon ouvert avant le module 3.

ANIMATION — Laissez 4 minutes. Cochez les lignes à l'écran pour illustrer, au fil des réponses (les participants cochent pour eux, dans leur tête ou leur document). Faites un point d'étape : « Qui n'a pas encore son brouillon ? » — une personne bloquée partage son écran 2 minutes.

PIÈGES FRÉQUENTS —
• L'inscription demande de choisir une offre : prendre « Starter » (gratuit).
• Le compte professionnel de l'entreprise peut être sur une offre payante : sans souci, on travaille dans un brouillon personnel.
• Le navigateur d'entreprise bloque figma.com : l'application pour ordinateur ou un autre navigateur.

À DIRE — « Pas de captures ni de données réelles de vos projets dans un brouillon personnel : on travaille sur Bouquin. »

TRANSITION — « Avant de commencer, testons vos intuitions. »`,
  `⏱ 3 min · QCM À RÉPONSES MULTIPLES

OBJECTIF — Faire émerger les représentations initiales sans juger.

ANIMATION — Lisez la question. Les participants annoncent les lettres qu'ils retiennent (ex. « B et D »). Cochez les options choisies par la majorité, puis « Valider ma sélection ». Cliquez ensuite chaque option pour lire l'explication. Avec →, vous révélez les bonnes réponses (→ beat 1), puis l'essentiel (→ beat 2).

RÉPONSES — B et D.
• A ✗ PIÈGE — L'UX ne se limite pas à l'esthétique (module 1).
• B ✓ — États, erreurs, ordre des champs : des décisions UX prises dans le code (module 7).
• C ✗ PIÈGE — On teste dès le papier ou le wireframe (modules 5 et 6).
• D ✓ — Cinq utilisateurs d'un même profil révèlent l'essentiel (module 6).

TRANSITION — « Commençons par définir les mots : UI, UX. »`,
  `⏱ 1 min · MODULE 1 (9:30 – 10:30)

OBJECTIF — Annoncer le module : définir l'UI et l'UX, montrer pourquoi elles concernent le développeur.

DIRE — « Deux mots qu'on utilise partout, souvent l'un pour l'autre. On va les distinguer, voir comment ils s'articulent, et surtout pourquoi ils vous concernent directement, vous qui écrivez le code. »

TRANSITION — « On commence par un formulaire. »`,
  `⏱ 5 min · EXERCICE (repérage)

OBJECTIF — Faire sentir la différence entre « ça marche » et « c'est utilisable », avant toute définition.

ANIMATION — « Ce formulaire fonctionne : il envoie les données. Pourtant cinq problèmes s'y cachent. Dites-les à voix haute. » Écoutez deux ou trois réponses, cliquez la pastille correspondante à chaque problème trouvé. S'il en manque, donnez un indice (« regardez les boutons en bas »). Les explications s'affichent dans le panneau à côté de l'interface, jamais dessus ; elles s'accumulent. À 5 / 5, tout est visible et l'encadré « Retenez » apparaît ; « Tout afficher » révèle tout d'un clic, « Tout masquer » permet de rejouer l'exercice.

LES CINQ —
1. Libellé dans le champ (placeholder) : il disparaît, on ne sait plus quoi est quoi.
2. Règles du mot de passe cachées jusqu'à l'échec.
3. « Erreur 422 » : code technique, rouge seul, loin du champ.
4. Date de naissance obligatoire et inutile pour emprunter un livre.
5. « Annuler » en couleur primaire, « valider » gris et minuscule.

À SOULIGNER — « Notez que trois de ces problèmes sont des décisions de développeur : le message d'erreur, la validation, les champs obligatoires. »

TRANSITION — « Mettons des mots sur ce qu'on vient de ressentir. »`,
  `⏱ 4 min

OBJECTIF — Définir l'UX avec une référence solide et ses facettes.

DIRE — Lisez la définition ISO 9241-210. « Notez "l'anticipation" : l'expérience commence avant d'ouvrir l'appli, et continue après — la confirmation, le rappel, le retour. »

LE NID D'ABEILLE — Peter Morville, 2004. Sept qualités : utile (répond à un vrai besoin), utilisable (facile), désirable (donne envie), trouvable (on trouve l'appli et l'info dedans), accessible (pour tous, y compris en situation de handicap), crédible (on lui fait confiance) et, au centre, précieux : elle crée de la valeur, pour l'utilisateur comme pour l'organisation.

QUESTION AU GROUPE — « Pour Bouquin, laquelle de ces qualités vous paraît la plus critique ? » Écoutez deux réponses (souvent « accessible » pour Claire, 67 ans).

TRANSITION — « Et l'UI, alors ? »`,
  `⏱ 5 min

OBJECTIF — Définir l'UI par ses ingrédients, sur un écran concret, et montrer que chacun a des états.

ANIMATION — Un clic par élément (→ beat 1 à → beat 6) : images, typographie, couleur et états, mise en page, composants, navigation. Puis SIMULATION : cliquez une étiquette, sa zone s'entoure sur le téléphone ; les boutons changent l'écran en direct.

DIRE — « L'UI, c'est la partie visible et manipulable. Remarquez : chaque ingrédient a une fonction. Le vert de "Disponible" n'est pas décoratif, il signifie quelque chose. La serif des titres de livres évoque l'édition. Le bouton est en bas, à portée du pouce. »

SIMULATION — Enchaînez 4 cas, en demandant à chaque fois « qu'est-ce qui change pour Claire ? » :
1. « Image cassée » : le repli et le texte alternatif, que personne ne dessine… et que le code doit prévoir.
2. « Tout pareil » (typographie) : plus de point d'entrée pour l'œil.
3. « Indisponible », puis « Couleur seule » : l'état change l'action ; un point vert sans mot ne dit rien à un daltonien.
4. Composants : « Survol », « Pressé », « Désactivé », « Chargement » : quatre états, quatre décisions de code. « Menu caché » : la place gagnée se paie en découvrabilité.
Terminez par « Réinitialiser ».

LIEN DEV — « Chacun de ces ingrédients deviendra du code : des tokens de couleur, une échelle typographique, des composants. On y revient au module 7. »

TRANSITION — « Mettons-les côte à côte. »`,
  `⏱ 4 min

OBJECTIF — Distinguer clairement les deux disciplines sans les opposer.

ANIMATION — Une ligne par clic (→ beat 1 à → beat 4), puis l'encadré (→ beat 5).

DIRE — Commentez chaque ligne. Sur l'analogie : « L'UX, c'est le trajet : arriver à destination sans se perdre. L'UI, c'est le tableau de bord : lire et agir sans hésiter. Une belle voiture sur une route sans panneaux… »

À SOULIGNER — « Dans cet ordre » : d'abord le parcours (UX), ensuite l'habillage (UI). C'est exactement l'ordre de nos ateliers : wireframes gris d'abord, couleurs ensuite.

TRANSITION — « Un modèle classique résume tout ça : les cinq plans. »`,
  `⏱ 4 min

OBJECTIF — Donner une grille de lecture : de l'abstrait au concret, chaque plan contraint le suivant.

ANIMATION — Les cinq plans sont affichés. Un clic par plan (→ beat 1 à → beat 5), de bas en haut, révèle l'exemple Bouquin et l'équivalent côté code.

DIRE — « Jesse James Garrett, 2000, "The Elements of User Experience". En bas, la stratégie : pourquoi on fait cette appli. Puis le périmètre : ce qu'elle fait — et ce qu'elle ne fait pas. La structure : les parcours. Le squelette : la disposition. La surface : le visuel. »

LIEN DEV — « Vous reconnaissez votre propre pile : objectifs, user stories, routes, composants, CSS. Changer un plan du bas oblige à revoir tous ceux du dessus. »

TRANSITION — « À vous de jouer : UI ou UX ? »`,
  `⏱ 7 min · EXERCICE (tri)

OBJECTIF — Vérifier que la distinction est acquise, et faire émerger les zones grises.

ANIMATION — « Dites-moi où va chaque étiquette. » Lisez-les une à une, demandez à un participant par son prénom, déplacez l'étiquette selon sa réponse. Si quelqu'un n'est pas d'accord, laissez-le argumenter 20 secondes. Double-clic sur une étiquette = retour à sa place. Puis → beat 1 : la correction apparaît dans chaque zone.

CORRECTION — UI : police, rayon des boutons, icônes, animation au survol, palette. UX : réduire l'inscription, interroger des lecteurs, ordonner la réservation, message d'erreur utile, mesurer l'abandon.

DÉBAT ATTENDU — « Le message d'erreur » : c'est de l'UX writing — le contenu aide à réussir la tâche ; sa mise en forme (couleur, icône) relève de l'UI. « L'animation » : UI, mais elle sert l'UX si elle confirme une action. Concluez : « La frontière est floue, et c'est normal : ce qui compte, c'est de se poser les deux questions. »

TRANSITION — « Pourquoi tout ça compte, chiffres à l'appui. »`,
  `⏱ 5 min

OBJECTIF — Donner des raisons concrètes, métier et réglementaires, de s'en soucier ; faire sentir le coût d'une correction tardive.

DIRE —
• « Environ 70 % des paniers en ligne sont abandonnés, selon la moyenne de 50 études compilées par le Baymard Institute. Une partie est inévitable (on compare les prix), mais une large part vient de l'ergonomie : compte obligatoire, frais découverts tard, formulaire trop long. »
• « Depuis le 28 juin 2025, l'Acte européen sur l'accessibilité s'applique aux nouveaux produits et services numériques : commerce en ligne, banque, transport, livres numériques… En France, il s'ajoute au RGAA pour le secteur public. L'accessibilité devient une exigence légale, et elle se code. »
• « Chaque état codé est une décision UX. »

SIMULATION — Le bandeau du bas. Cliquez les étapes une à une, de « Wireframe » à « Production » : la barre s'allonge (échelle logarithmique) et les personnes mobilisées s'ajoutent. « Le même déplacement de bouton : dix secondes sur un wireframe, une semaine et cinq personnes en production. » Demandez : « Votre dernier correctif d'ergonomie en production, il a coûté combien ? » (réponses au micro ou dans le Chat). Précisez que ce sont des ordres de grandeur, pas une mesure.

À VÉRIFIER AVANT CHAQUE SESSION — le chiffre Baymard (baymard.com/lists/cart-abandonment-rate) est mis à jour régulièrement.

TRANSITION — « Comment s'organise un projet de conception ? »`,
  `⏱ 4 min

OBJECTIF — Situer le processus de conception et le plan de la formation.

ANIMATION — Les diamants se dessinent. Un clic par phase (→ beat 1 à → beat 4), puis → beat 5 : la flèche « On itère ».

DIRE — « Le Design Council britannique a formalisé ce modèle en 2005. Premier diamant : trouver le bon problème. On ouvre (découvrir : observer, interroger), on resserre (définir : personas, problème). Deuxième diamant : la bonne solution. On ouvre (développer : esquisses, wireframes, prototypes), on resserre (livrer : tester, intégrer). »

« Et ce n'est pas linéaire : un test peut renvoyer au tout début. »

À SOULIGNER — Les pastilles de couleur : chaque phase correspond à nos modules. « Le brief Bouquin vous donne déjà la découverte ; vous ferez surtout le deuxième diamant. »

TRANSITION — « Et vous, développeurs, où êtes-vous dans ce schéma ? Partout. »`,
  `⏱ 3 min

OBJECTIF — Positionner le développeur comme acteur de l'UX.

DIRE — Commentez les quatre cartes avec un exemple vécu (À PERSONNALISER).
• Cas limites : « La maquette montre trois résultats bien alignés. Et s'il y en a zéro ? Et 2 000 ? »
• Faisabilité : « Le designer imagine un filtre instantané ; l'API met 3 secondes. Mieux vaut le dire au wireframe qu'à la recette. »
• Design system : « Un bouton recodé à chaque écran, c'est 12 boutons légèrement différents. »
• Mesures : « Vous avez les logs et les analytics : vous voyez où les gens abandonnent. »

TRANSITION — « Vérifions avec un cas. »`,
  `⏱ 3 min · QCM

ANIMATION — Lisez la question. Les participants annoncent une lettre à voix haute ; cliquez la réponse majoritaire, puis les autres pour les pièges. → beat 1 : bonne réponse ; → beat 2 : l'essentiel.

RÉPONSE — C.
• A ✗ — Hypothèse sans preuve.
• B ✗ — La lenteur serait visible partout ; à vérifier dans les mesures.
• C ✓ — Abandon à une étape précise = problème d'expérience : on observe pourquoi.
• D ✗ — 40 % d'abandon sur une étape, c'est énorme.

TRANSITION — « Ce qu'il faut retenir. »`,
  `⏱ 2 min · SYNTHÈSE

DIRE — Relisez les quatre points. Puis la carte « Dès lundi » : « Prenez un écran que vous avez codé récemment, listez ses états. Lesquels ont été conçus, lesquels improvisés ? C'est souvent là que l'UX se perd. »

TRANSITION — « Pause de 15 minutes. Ensuite : les principes visuels qui font qu'une interface se lit sans effort. »`,
  `⏱ 1 min · MODULE 2 (10:45 – 12:30)

OBJECTIF — Annoncer un module dense mais très concret : des principes de perception, et leur traduction en CSS.

DIRE — « Pourquoi certaines interfaces se lisent sans effort et d'autres fatiguent ? Ce n'est pas une question de goût. Ce sont des règles de perception connues depuis un siècle, et la plupart se règlent avec un margin, une font-size ou une couleur. »

TRANSITION — « On commence par une expérience. »`,
  `⏱ 4 min · DÉMO

OBJECTIF — Faire vivre le principe fondateur de la Gestalt.

ANIMATION — Cliquez « Espacement égal » : « Que voyez-vous ? » (une grille). « Colonnes rapprochées » : « Et maintenant ? » (trois colonnes doubles). « Lignes rapprochées » : (des lignes). Écoutez une ou deux réponses à chaque fois.

DIRE — « Les mêmes 36 points. Je n'ai changé ni la couleur, ni la forme : seulement l'espacement. Et votre cerveau a fabriqué des groupes. C'est la Gestalt, la psychologie de la forme, née à Berlin dans les années 1920. »

LIEN DEV — « En CSS, c'est un gap ou un margin. Vous prenez des décisions de Gestalt à chaque fois que vous en écrivez un. »

TRANSITION — « Le premier principe : la proximité. »`,
  `⏱ 5 min

OBJECTIF — Montrer la proximité sur un cas fréquent dans le code : les formulaires, et en tirer une règle chiffrée.

SIMULATION — Le formulaire démarre en « Avant » : 28 px partout, groupes ambigus.
1. Bouton « Après » (8 / 40) : chaque libellé colle à son champ, les cadres pointillés verts montrent les trois paires perçues.
2. Bouton « Piège » (36 / 12) : les cadres deviennent rouges et regroupent un champ avec le libellé suivant. « Voilà comment on remplit le mauvais champ. »
3. Faites glisser les deux curseurs à la demande : le verdict et le CSS à droite suivent en direct.

DIRE — « Personne ne lit les espacements : on les perçoit. Le cerveau groupe avant de lire. »

LA RÈGLE — Espace interne < espace externe, idéalement deux fois moins. En CSS : 8 px entre le libellé et le champ, 40 px entre deux champs (selon votre échelle).

QUESTION — « Dans votre code, qui décide de ces valeurs ? » (souvent : personne, un composant de formulaire par défaut).

TRANSITION — « Deuxième principe : la similarité. »`,
  `⏱ 4 min

OBJECTIF — Montrer que l'apparence code le rôle, et que l'exception attire l'œil.

DIRE — « À gauche, quatre actions, quatre styles. Qu'est-ce qui est cliquable ? Lequel est important ? Et l'action la plus visible… c'est l'annulation. »

« À droite : un bouton principal unique, des secondaires qui se ressemblent, une action risquée distincte mais discrète. »

LIEN DEV — « Vous ne stylez pas les boutons un par un : vous créez des variantes — primary, secondary, danger. C'est la similarité, codée. »

TRANSITION — « Quatre autres principes, plus rapidement. »`,
  `⏱ 4 min

OBJECTIF — Compléter la boîte à outils Gestalt.

DIRE — Pour chaque carte, un exemple dans une appli connue :
• Région commune : les cartes, les panneaux, les sections avec un fond.
• Continuité : le carrousel dont la dernière carte est coupée (une invitation à faire défiler) ; l'alignement que l'œil suit.
• Clôture : les icônes simplifiées, le logo fait de formes incomplètes.
• Figure et fond : la modale sur fond assombri.

BONUS — « Lois de l'UX » : Fitts (plus une cible est grande et proche, plus elle est rapide à atteindre), Hick (plus de choix = décision plus lente), Jakob (les gens préfèrent que votre site marche comme ceux qu'ils connaissent). Site lawsofux.com, lien en fin de formation.

TRANSITION — « À vous de les reconnaître dans Bouquin. »`,
  `⏱ 5 min · EXERCICE (cartes à retourner)

OBJECTIF — Reconnaître les principes dans une interface réelle.

ANIMATION — Lisez chaque carte. Demandez un vote à voix haute (« Quel principe ? Un mot. »), écoutez deux réponses, puis retournez la carte (clic).

RÉPONSES —
1. Région commune.
2. Continuité.
3. Similarité (et isolement de l'onglet actif).
4. Figure et fond.

À SOULIGNER — Plusieurs principes jouent souvent ensemble ; accueillez toute réponse argumentée.

TRANSITION — « Passons à la hiérarchie visuelle. »`,
  `⏱ 5 min · DÉMO

OBJECTIF — Montrer les six leviers de la hiérarchie et leur effet immédiat.

ANIMATION — Laissez d'abord « Sans hiérarchie » : « Qu'est-ce que vous lisez en premier ? » (rien de particulier). Basculez : « Et maintenant ? » (le titre, puis la disponibilité, puis le bouton).

DIRE — Les six leviers : taille, graisse, couleur et contraste, espace, position, regroupement. « On en combine deux ou trois, pas les six à la fois : si tout est important, rien ne l'est. »

LE TEST DU PLISSEMENT D'YEUX — « Plissez les yeux devant votre écran : ce qui reste visible est ce qu'on verra en premier. » Faites-le faire maintenant sur la carte de droite.

TRANSITION — « Et dans quel ordre l'œil parcourt-il un écran ? »`,
  `⏱ 5 min

OBJECTIF — Présenter les schémas de balayage (F, Z) et montrer que la hiérarchie raccourcit le chemin du regard.

SIMULATION —
1. « Liste de résultats », « Avec hiérarchie », bouton « Lancer le regard » : 5 fixations, en F, jusqu'à la pastille « Disponible ».
2. « Sans hiérarchie », relancez : 10 fixations, le regard erre, il faut tout lire. « Même contenu, deux fois plus d'effort. »
3. « Page d'accueil » : le Z (logo, menu, diagonale, bouton). Comparez avec et sans hiérarchie : sans fond coloré, le bouton « Créer mon compte » se perd.
4. Option : « Carte de chaleur » pour l'image classique des études d'oculométrie.

DIRE — « Le F a été mis en évidence par les études d'oculométrie du Nielsen Norman Group sur les pages denses. Ce sont des comportements par défaut, quand rien ne guide. Une bonne hiérarchie (titres, gras, couleur, espace) donne un autre chemin au regard. »

À PRÉCISER — Les parcours et les durées de la simulation sont illustratifs (environ 0,3 s par fixation), pas des mesures.

TRANSITION — « L'espace, justement : comment le choisir ? »`,
  `⏱ 5 min

OBJECTIF — Donner un système d'espacement directement codable.

DIRE — « On ne choisit pas 13 px, puis 17, puis 22. On choisit dans une échelle : 4, 8, 16, 24, 32, 48, 64. La grille de 8 est la plus répandue : Material Design et beaucoup de design systems l'utilisent. »

SIMULATION — La carte du milieu démarre « Au pixel près », mesures affichées (comme les cotes rouges de Figma) : 13, 19, 3, 11, 21 en rouge, et un texte décalé de 3 px. Cliquez « Échelle de 8 » : la carte se réorganise, toutes les cotes passent au vert (24, 16, 4, 8, 24). « Laquelle paraît la plus nette ? Et laquelle un collègue peut-il reproduire sans vous demander ? » Masquez les mesures pour comparer à l'œil nu.

« Et une grille de colonnes : 4 colonnes sur mobile avec 16 px de marges et de gouttières, 12 sur ordinateur. »

LIEN DEV — Les tokens d'espacement à droite : « Dans Figma, ce seront des variables numériques ; dans votre code, des custom properties ou le thème de Tailwind. Même nom des deux côtés. »

TRANSITION — « Exercice : ordonner une fiche. »`,
  `⏱ 6 min · EXERCICE (classement)

OBJECTIF — Appliquer la hiérarchie à un écran du fil rouge (préparation de l'atelier 1).

ANIMATION — « Dites-moi dans quel ordre l'œil doit voir ces cinq éléments. » Faites placer par deux ou trois participants (par prénom), déplacez les étiquettes dans les cases 1 à 5. En cas de désaccord, laissez argumenter. Puis → beat 1 : une proposition.

DIRE — « Le titre et la couverture d'abord : "suis-je sur le bon livre ?". La disponibilité ensuite : c'est la vraie question du lecteur. Puis l'action. D'autres ordres se défendent — par exemple le bouton avant la disponibilité. L'important est d'en avoir un, assumé, et de le traduire en tailles, graisses et couleurs. »

TRANSITION — « Les tailles, justement : la typographie. »`,
  `⏱ 4 min

OBJECTIF — Donner le vocabulaire et les règles de choix typographiques.

DIRE — Anatomie : ligne de base, hauteur d'x, ascendantes, descendantes. « La hauteur d'x compte beaucoup à l'écran : plus elle est grande, plus le texte reste lisible en petit. »

Les quatre familles : sans empattement (interfaces), avec empattement (éditorial, d'où les titres de livres de Bouquin), mono (code, chiffres), display (titres).

RÈGLES — Deux familles au plus. Police système = aucun téléchargement. Police web : font-display: swap pour ne pas bloquer l'affichage.

À NUANCER — « 95 % du contenu est du texte » : formule d'Oliver Reichenstein (2006), à prendre comme un ordre de grandeur, pas une mesure.

TRANSITION — « Comment choisir les tailles ? »`,
  `⏱ 5 min · DÉMO

OBJECTIF — Montrer qu'une échelle typographique se calcule et s'exporte.

ANIMATION — Faites glisser le rapport de 1,125 à 1,618 : « Avec 1,125, les niveaux se confondent ; avec 1,618, le h1 devient énorme. Pour une appli, 1,2 à 1,25 ; pour un site éditorial, 1,333 et plus. » Changez la taille de base (16 → 18).

LIEN DEV — Le bloc « Généré pour votre CSS » : des rem prêts à copier. « Dans Figma, ce seront des styles de texte ; dans le code, des tokens. »

TRANSITION — « Taille ne suffit pas : la lisibilité dépend aussi de la longueur des lignes. »`,
  `⏱ 4 min · DÉMO

OBJECTIF — Rendre tangibles les règles de lisibilité.

ANIMATION — Élargissez la colonne au maximum : « Lisez la première phrase… et retrouvez le début de la ligne suivante. » Puis réduisez à 300 : « Ça hache. » Revenez autour de 60 caractères. Jouez sur l'interligne (1,0 puis 1,5).

DIRE — Les quatre règles : 45 à 75 caractères, interligne 1,4 à 1,6, 16 px minimum sur mobile, aligné à gauche. « En CSS : max-width: 65ch. L'unité ch existe pour ça. »

TRANSITION — « Passons aux couleurs. »`,
  `⏱ 5 min

OBJECTIF — Aborder la couleur par les rôles, puis par les harmonies.

DIRE — « Une palette d'interface, ce n'est pas "les couleurs qu'on aime", ce sont des rôles : primaire pour l'action et la marque, secondaire pour les accents, texte, fond, et les couleurs sémantiques — succès, erreur, alerte, information. »

60-30-10 — « 60 % de dominante neutre, 30 % de secondaire, 10 % d'accent. Si tout est vert, le bouton vert ne se voit plus. »

HARMONIES — Cliquez les quatre onglets : complémentaire, analogue, triadique, monochrome. « Pour les états d'un bouton (survol, actif, désactivé), on travaille en monochrome : la même teinte, plusieurs clartés. »

TRANSITION — « Une palette doit aussi être lisible : le contraste. »`,
  `⏱ 5 min · DÉMO

OBJECTIF — Montrer que le contraste se mesure et fixer les seuils WCAG.

ANIMATION — Partez de la valeur affichée (environ 3 : 1, le gris « élégant »). Faites glisser vers le foncé jusqu'à ce que « AA texte normal » passe au vert. Puis vers le clair : tout passe au rouge.

DIRE — « Les WCAG 2.2, la référence internationale, reprise par le RGAA en France et par la norme européenne EN 301 549 : 4,5 : 1 pour le texte normal, 3 : 1 pour le grand texte et les composants (bordure d'un champ, icône), 7 : 1 pour le niveau AAA. »

OUTILS — Les outils de développement du navigateur affichent le ratio au survol d'un texte ; dans Figma, des plugins de contraste. « Vous n'avez pas à deviner. »

TRANSITION — « Et même avec un bon contraste, la couleur ne doit jamais porter seule une information. »`,
  `⏱ 4 min · DÉMO

OBJECTIF — Faire comprendre le critère 1.4.1 par l'expérience.

ANIMATION — Montrez les deux champs, puis activez « Voir en niveaux de gris » : à gauche, plus rien n'indique l'erreur. À droite, l'icône et le texte restent.

DIRE — « Environ 8 % des hommes et 0,5 % des femmes ont une vision des couleurs atypique, le plus souvent rouge-vert. Plus les écrans au soleil, les impressions en noir et blanc… On double toujours le signal. »

LIEN DEV — aria-invalid et aria-describedby : le lecteur d'écran annonce l'erreur et son message.

TRANSITION — « À vous : critiquez une carte. »`,
  `⏱ 7 min · EXERCICE (repérage)

OBJECTIF — Mobiliser tous les principes du module sur un cas.

ANIMATION — « Six principes sont malmenés. Annoncez-les. » Pour chaque bonne réponse, ouvrez la pastille correspondante : la carte du défaut s'affiche à droite avec le principe en jeu (typographie, hiérarchie, contraste…). Les explications s'affichent dans le panneau à côté de l'interface, jamais dessus ; elles s'accumulent. Écoutez plusieurs participants (par prénom).

LES SIX —
1. Trop de polices (quatre familles).
2. Pas de hiérarchie titre / auteur.
3. Contraste du résumé (environ 1,7 : 1).
4. Couleur seule (le point rouge).
5. Action principale grise, éloignée, police criarde.
6. Alignements cassés (couverture décalée).

TRANSITION — « Deux questions pour vérifier. »`,
  `⏱ 2 min · QCM

ANIMATION — Vote à voix haute, cliquez la réponse majoritaire, puis les pièges. → beat 1, → beat 2.

RÉPONSE — A, la proximité.

TRANSITION — « Une question sur le contraste. »`,
  `⏱ 2 min · QCM

RÉPONSE — D. Texte normal : 4,5 : 1. Les pièges : 3 : 1 ne vaut que pour le grand texte (24 px ou 18,66 px gras) et les composants ; l'icône relève d'un autre critère (1.4.1).

TRANSITION — « Ce qu'il faut retenir. »`,
  `⏱ 2 min · SYNTHÈSE

DIRE — Relisez les cinq points. « Le cinquième est le pont avec le code : tout ce qu'on a vu devient des tokens, des noms partagés entre Figma et votre CSS. On le fera concrètement cet après-midi et au module 7. »

À VOTRE POSTE — Le contrôle de contraste dans les outils de développement.

TRANSITION — « Bon appétit. À 13 h 30 : les outils de design, et on ouvre Figma. »`,
  `⏱ 1 min · MODULE 3 (13:30 – 14:45)

OBJECTIF — Faire le point sur les outils, puis prendre Figma en main avec des concepts de développeur.

DIRE — « Le programme cite Figma, Sketch et Adobe XD. On va voir où en est chacun en 2026 — il y a eu du changement — puis on ouvre Figma. Vous allez voir : vous connaissez déjà la moitié des concepts. »

TRANSITION — « Le panorama. »`,
  `⏱ 5 min

OBJECTIF — Donner une image juste et datée du marché.

DIRE —
• Figma : « Navigateur et appli, collaboration en temps réel comme dans un Google Docs, prototypage avancé. C'est la référence, et celui que vous croiserez le plus. »
• Sketch : « Le pionnier (2010), appli native Mac, toujours actif. Abonnement ou licence Mac seule, environ 120 dollars par poste avec un an de mises à jour. Pour vous, développeurs sous Windows : vous le consulterez via son espace web. »
• Adobe XD : « Adobe l'a placé en maintenance en 2023 : correctifs et sécurité, plus de nouvelles fonctions, et il n'est plus vendu seul. Vous pouvez encore tomber sur des fichiers XD : sachez les lire, mais ne démarrez pas un projet avec. »
• Penpot : « Open source, dans le navigateur, auto-hébergeable : intéressant pour les organisations qui veulent garder leurs fichiers chez elles. Sa mise en page reprend Flex et Grid du CSS. »

À VÉRIFIER AVANT CHAQUE SESSION — les statuts et les prix (sketch.com/pricing, figma.com/pricing, page d'aide Adobe XD).

TRANSITION — « Côte à côte, avec vos critères de développeur. »`,
  `⏱ 4 min

OBJECTIF — Comparer avec les critères qui comptent pour une équipe de développement.

ANIMATION — Une ligne par clic (→ beat 1 à → beat 6).

DIRE — Insistez sur « Passage au code » : « Le Dev Mode de Figma est payant ; sans lui, on inspecte quand même les propriétés, on mesure, on exporte. Penpot inclut l'inspection CSS gratuitement. » Et sur « Statut 2026 ».

QUESTION — « Dans vos projets, qu'utilisent les designers ? » Écoutez deux réponses.

TRANSITION — « Pourquoi Figma pour ces deux jours ? »`,
  `⏱ 3 min

OBJECTIF — Justifier le choix et fixer les limites de l'offre gratuite.

DIRE — Les quatre raisons, puis l'offre Starter : « Brouillons personnels illimités, prototypage, composants, auto layout, variables : tout ce qu'il faut pour nos ateliers. Les limites : trois fichiers partagés en équipe, pas de Dev Mode, historique de 30 jours, crédits IA limités. »

À DIRE — « Travaillez dans vos brouillons : ils ne comptent pas dans la limite. »

À VÉRIFIER AVANT CHAQUE SESSION — Les limites de l'offre Starter changent (figma.com/pricing). Si une limite de pages par fichier s'applique, une page par atelier suffit.

TRANSITION — « Ouvrons l'interface. »`,
  `⏱ 6 min · DÉMO

OBJECTIF — Repérer les cinq zones de l'interface (UI3) avant de manipuler.

ANIMATION — Cliquez les pastilles 1 à 5 dans l'ordre. Les explications s'affichent dans le panneau à côté de l'interface, jamais dessus ; elles s'accumulent. Puis passez dans Figma en partage d'écran et montrez la même chose en vrai (2–3 minutes) : créer une frame, un texte, déplacer, zoomer.

DIRE —
1. « La barre d'outils est en bas, depuis la nouvelle interface de 2024. »
2. « À gauche, l'arbre des calques : votre DOM. Renommez ! "Frame 427" n'aide personne. »
3. « Le canevas est infini ; chaque écran est une frame. »
4. « À droite, les propriétés : Design et Prototype. »
5. « En haut à droite : Présenter et Partager. »

TRANSITION — « La brique de base : la frame. »`,
  `⏱ 4 min

OBJECTIF — Distinguer frame, groupe et contraintes.

DIRE — « La frame, c'est votre div : une taille, un fond, des marges, et elle peut porter un auto layout. Le groupe n'a pas de propriétés : il suit son contenu. En cas de doute : une frame. »

« Les contraintes, c'est le positionnement : collé à gauche, à droite, étiré entre les deux — votre left: 16px; right: 16px. »

TRANSITION — « Et la propriété la plus importante pour vous : l'auto layout. »`,
  `⏱ 7 min · DÉMO

OBJECTIF — Établir l'équivalence auto layout = flexbox par la manipulation.

ANIMATION — Basculez horizontal / vertical, faites glisser l'espacement et les marges, activez « Remplir ». Le CSS se met à jour à gauche. Commentez le tableau en bas.

DIRE — « Maj + A sur une sélection. Direction, espacement, marges : flex-direction, gap, padding. L'alignement : justify-content et align-items. Et les trois modes de taille : Hug, c'est fit-content ; Fill, c'est flex: 1 ; Fixed, une largeur fixe. »

À SOULIGNER — « Une maquette faite en auto layout est une maquette qui se code. Sans auto layout, ce sont des positions absolues : demandez-en une version en auto layout. »

TRANSITION — « Deuxième concept familier : les composants. »`,
  `⏱ 6 min

OBJECTIF — Établir l'équivalence variantes = props, et montrer ce qui n'en est pas une.

SIMULATION —
1. Rayon du composant principal : 0, puis 28. Les trois instances suivent d'un coup (petit rebond). « On le modifie une fois : toutes les instances suivent. Comme un composant React partagé. »
2. Panneau des propriétés de l'instance « Fiche du livre » : Type « Secondaire », puis « Danger » ; Taille L ; Icône. Le code React à droite se met à jour.
3. État « Survol », « Pressé », « Focus » : le code affiche un commentaire. « Dans Figma ce sont des variantes ; en CSS, des pseudo-classes : :hover, :active, :focus-visible. Pas des props. » Puis « Désactivé » et « Chargement » : là, de vraies props.
4. Libellé « Texte long » : « Rejoindre la liste d'attente » remplit le bouton. Question : « Et sur un petit écran ? Tronquer ou passer à la ligne ? » C'est une décision à prendre avec le design.

À SOULIGNER — Les états oubliés : focus clavier, chargement, erreur. « C'est souvent le développeur qui les découvre au moment de coder. Demandez-les tôt. »

TRANSITION — « Troisième concept : les variables. »`,
  `⏱ 5 min

OBJECTIF — Établir l'équivalence variables = design tokens = custom properties, et montrer à quoi servent les modes.

SIMULATION — Cliquez « Sombre », puis « Contraste élevé ». La colonne du mode s'allume dans le tableau, l'aperçu change de peau, et les deux pastilles recalculent le contraste en direct (bouton et texte secondaire, seuils AA et AAA).
DIRE — « Même composant, mêmes noms de variables : seules les valeurs changent. Dans le code, c'est un attribut data-theme sur la balise html, et un bloc de custom properties par mode. »

STYLES OU VARIABLES — Le style regroupe plusieurs propriétés (style de texte : police, taille, interligne) ; la variable est une valeur unique avec des modes.

À VÉRIFIER — Le nombre de modes par collection dépend de l'offre Figma.

TRANSITION — « Quelques raccourcis avant de pratiquer. »`,
  `⏱ 2 min

OBJECTIF — Donner les raccourcis indispensables pour l'exercice et l'atelier.

DIRE — Lisez rapidement. Insistez sur Maj + A (auto layout), Ctrl + Alt + K (composant), Alt au survol (mesurer un écart : très utile aux développeurs), Ctrl + / (actions rapides : on tape le nom d'une commande).

LOGISTIQUE — Collez la liste dans le Chat.

TRANSITION — « À vous : vingt minutes de prise en main. »`,
  `⏱ 20 min · EXERCICE GUIDÉ (individuel)

OBJECTIF — Que chacun ait manipulé frame, auto layout, composant et variable avant l'atelier.

ANIMATION — Lancez le minuteur. Faites la première étape en partage d'écran avec eux (2 minutes), puis laissez faire. Points d'étape à 8 et 15 minutes : « Où en êtes-vous : étape 2, 3, 4 ? » Quelqu'un est bloqué → partage d'écran 2 minutes.

PIÈGES FRÉQUENTS —
• L'auto layout s'applique au texte seul et non au bouton : sélectionner le texte puis Maj + A crée bien une frame autour.
• La variante : sélectionner le composant, puis « + » (ajouter une variante) dans le panneau de droite.
• Les variables : désélectionner tout pour voir « Variables locales » dans le panneau de droite.

BONUS — Interaction « Au survol » entre variantes : une introduction au module 5.

TRANSITION — « Petit tour des ressources pour ne pas partir de zéro. »`,
  `⏱ 3 min

OBJECTIF — Montrer les ressources existantes et poser une position claire sur l'IA.

DIRE — « La communauté Figma : des kits de wireframes, les kits officiels de Google et d'Apple. Les plugins : contraste, icônes, contenus factices. Attention, un plugin lit votre fichier : en entreprise, vérifiez la politique de sécurité. »

IA — « Figma Make génère un prototype à partir d'une description ; d'autres fonctions renomment les calques ou remplissent du texte. Utile pour explorer. Mais un écran généré se teste comme les autres : l'IA ne connaît pas vos utilisateurs. »

À VÉRIFIER AVANT CHAQUE SESSION — les fonctions d'IA et les crédits de l'offre gratuite.

TRANSITION — « Vérifions l'essentiel. »`,
  `⏱ 2 min · QCM

RÉPONSE — B : auto layout, espacement 16, « Hug ».
• A ✗ — Le groupe ne gère pas l'espacement.
• C ✗ — Les contraintes gèrent le redimensionnement du parent.
• D ✗ — La grille aligne, elle n'espace pas.

TRANSITION — « Ce qu'il faut retenir. »`,
  `⏱ 2 min · SYNTHÈSE

DIRE — Relisez les quatre points. « Frame, auto layout, composants, variables : quatre mots de designer qui sont, pour vous, div, flexbox, props et tokens. »

TRANSITION — « Pause de 15 minutes. Ensuite, premier atelier : vos wireframes de Bouquin. »`,
  `⏱ 1 min · MODULE 4 · ATELIER 1 (15:00 – 16:45)

OBJECTIF — Lancer l'atelier : chacun produit les wireframes de Bouquin.

DIRE — « On passe à la pratique. En une heure quarante-cinq : comprendre ce qu'est un wireframe, se mettre dans la peau des utilisateurs, esquisser, puis dessiner les écrans dans Figma. Chacun sur son poste ; je suis là pour débloquer. »

TRANSITION — « D'abord, de quel niveau de détail parle-t-on ? »`,
  `⏱ 4 min

OBJECTIF — Distinguer les niveaux de fidélité et poser les conventions du wireframe.

ANIMATION — Cliquez les trois onglets : Esquisse, Wireframe, Maquette.

DIRE — « Trois niveaux, trois questions. L'esquisse : des idées, vite. Le wireframe : la structure, la hiérarchie, le parcours. La maquette : l'apparence finale. Aujourd'hui, on fait les deux premiers. »

LES CONVENTIONS — « Des gris seulement, sinon on discute de la couleur au lieu de la structure. Une boîte barrée pour une image. Des barres pour le texte courant, mais de vrais libellés pour les boutons et les champs : "Réserver ce livre", pas "Bouton". Et des annotations. »

TRANSITION — « Pour qui dessine-t-on ? »`,
  `⏱ 4 min · FIL ROUGE

OBJECTIF — Rendre les utilisateurs concrets avant de dessiner.

DIRE — Présentez Claire, puis Yanis, en lisant leur citation. « Deux personnes très différentes, une même appli. Chaque fois que vous hésitez, posez-vous la question : "Claire comprendrait-elle ? Yanis le ferait-il en deux gestes ?" »

À SOULIGNER — « Un vrai persona vient d'entretiens et d'observations. Ici, ils sont fictifs, construits pour l'exercice. Dans vos projets, méfiez-vous des personas inventés en réunion. »

LOGISTIQUE — Les personas sont dans le brief collé dans le Chat et dans le guide.

TRANSITION — « Le parcours qu'ils vont suivre. »`,
  `⏱ 4 min

OBJECTIF — Poser le parcours avant les écrans, y compris le chemin alternatif.

ANIMATION — Les étapes apparaissent une à une (→ beat 1 à → beat 5), puis le cas « indisponible » (→ beat 6).

DIRE — « Une tâche précise : réserver L'Étranger et le récupérer à l'annexe Jaurès. Six étapes. Chacune deviendra un écran, ou un état d'écran : la recherche n'est peut-être qu'un champ sur l'accueil. »

« Et si le livre n'est pas disponible ? C'est souvent là que les applis abandonnent l'utilisateur. Dessinez ce chemin aussi. »

TRANSITION — « Avant Figma : huit idées en huit minutes. »`,
  `⏱ 10 min · EXERCICE (Crazy 8s, individuel)

OBJECTIF — Explorer plusieurs dispositions avant de s'attacher à une seule.

LOGISTIQUE — Chacun prend une feuille personnelle, la plie en deux trois fois (huit cases). Pas de papier : une frame Figma découpée en huit, outil Plume.

ANIMATION — Expliquez 1 minute, lancez le minuteur de 8 minutes. Annoncez chaque minute : « Case suivante ! » À la fin : « Entourez vos deux meilleures idées. » Demandez à un ou deux volontaires de montrer leur feuille à la caméra et de dire laquelle ils retiennent, et pourquoi.

À DIRE — « Pas de beau dessin. Des rectangles. On cherche des idées : le bouton en haut ou en bas ? La disponibilité en grand ? Une liste ou une carte ? »

TRANSITION — « Un exemple de wireframe annoté, avant de vous lancer. »`,
  `⏱ 3 min

OBJECTIF — Montrer le niveau attendu : un wireframe gris, annoté.

ANIMATION — Une annotation par clic (→ beat 1 à → beat 4).

DIRE — « Voici l'écran des résultats. Remarquez : du gris, de vrais libellés pour les filtres, et des annotations qui expliquent les choix. C'est ce qui permet de discuter avec un designer, un product owner… ou avec vous-même demain. »

À DIRE — « C'est un exemple, pas un modèle : vos écrans peuvent être différents. »

TRANSITION — « À vous : étape A. »`,
  `⏱ 30 min · ATELIER (individuel)

OBJECTIF — Produire le parcours et les deux premiers écrans.

ANIMATION — Lancez le minuteur. Faites l'étape 1 en partage d'écran avec eux (1 minute), puis coupez le partage. Point d'étape à mi-parcours (page suivante). Quelqu'un est bloqué → il partage son écran 2 minutes.

PIÈGES FRÉQUENTS —
• Commencer par les couleurs : rappelez « gris uniquement ».
• Dessiner chaque ligne de résultat à la main : proposez l'auto layout et le bonus composant.
• Passer 20 minutes sur l'accueil : « Grossièrement d'abord, les quatre écrans, puis on détaille. »

TRANSITION — « Point d'étape. »`,
  `⏱ 3 min · POINT D'ÉTAPE

ANIMATION — Chacun annonce son numéro ; cliquez une fois par réponse. Lisez les trois cartes de dépannage selon la répartition. S'il y a plusieurs 1-2, accordez 5 minutes de plus sur l'étape A (bouton +1 min du minuteur de l'étape B ensuite, ou recalage depuis la vue présentateur).

TRANSITION — « On enchaîne avec l'étape B. »`,
  `⏱ 25 min · ATELIER (individuel)

OBJECTIF — Compléter le parcours, y compris le cas indisponible.

ANIMATION — Lancez le minuteur. Point d'étape rapide à 12 minutes (« Où en êtes-vous : étape 2, 3, 4 ? »).

À SURVEILLER —
• Le bouton principal « Réserver » : en bas, large, unique.
• Le choix du retrait : panneau ou écran ? Les deux se défendent ; un panneau garde le contexte (figure et fond).
• La confirmation : beaucoup oublient le « où » et le « quand ».
• La variante indisponible : « Rejoindre la liste d'attente » remplace « Réserver ».

TRANSITION — « Vérifiez vous-mêmes avant de montrer. »`,
  `⏱ 4 min · EXERCICE (auto-vérification)

ANIMATION — Lisez chaque critère ; chacun compte pour soi. Cochez à l'écran pour illustrer, au rythme de la lecture. Commentez le score.

À DIRE — « Ce qui manque, vous pouvez le compléter ce soir ou demain matin avant 9 h : on part de ces wireframes pour le prototype. »

44 PX — Apple : 44 × 44 points ; Material : 48 × 48 dp ; WCAG 2.2, critère 2.5.8 : 24 × 24 px minimum (AA).

TRANSITION — « Deux ou trois volontaires pour montrer leur travail ? »`,
  `⏱ 10 min · RESTITUTION (2 ou 3 volontaires)

ANIMATION — Demandez deux ou trois volontaires (jamais tout le groupe). Chacun partage son écran 2 minutes : parcours, un choix dont il est fier, un doute. Lancez le minuteur.

RÉTROACTION — Après chaque présentation, demandez à un ou deux participants (par prénom) un point fort, une piste ou une question « au nom de Claire ou de Yanis ». Synthétisez en une phrase.

LES AUTRES — Une capture dans le Chat s'ils le souhaitent.

TRANSITION — « Ce qu'il faut retenir de cet atelier. »`,
  `⏱ 2 min · SYNTHÈSE

DIRE — Relisez les quatre points. « Et pour lundi : avant de coder votre prochain écran, un wireframe de dix minutes, montré à quelqu'un. »

TRANSITION — « On termine la journée par un bilan. »`,
  `⏱ 8 min · BILAN DU JOUR 1 (16:45 – 17:00)

OBJECTIF — Consolider la journée et recueillir le ressenti.

DIRE — Relisez les quatre modules en une phrase chacun.

TOUR AU MICRO — Appelez chaque participant par son prénom (ordre de la liste), quelques secondes : un mot, ce qu'il retient ou ce qui reste flou. Notez les points flous : vous les reprendrez demain à 9 h, pendant la reprise.

TRANSITION — « Et pour demain. »`,
  `⏱ 2 min

OBJECTIF — Préparer le jour 2.

DIRE — « Gardez vos wireframes : on part de là demain matin. Si vous n'avez pas fini, complétez-les, mais pas plus de vingt minutes. Si vous le pouvez, installez l'appli Figma sur votre téléphone. »

LOGISTIQUE — Rappelez l'horaire (9 h) et le lien de la classe virtuelle.

CONCLURE — « Merci pour cette première journée. Bonne soirée ! »`,
  `⏱ 3 min · ACCUEIL DU JOUR 2 (page affichée pendant l'arrivée)

OBJECTIF — Relancer la dynamique.

DIRE — « Bonjour à tous. Hier, on a posé les bases et dessiné les wireframes de Bouquin. Aujourd'hui, on les rend cliquables, on apprend à les tester, on voit comment tout ça passe dans le code, et on termine par un test et une amélioration de votre prototype. »

LOGISTIQUE — Vérifiez son, caméra, et que chacun a rouvert son brouillon Figma. Reprenez en une minute les points flous notés hier soir.

TRANSITION — « Petit quiz pour se réveiller. »`,
  `⏱ 4 min · QCM À RÉPONSES MULTIPLES

ANIMATION — Les participants annoncent les lettres qu'ils retiennent. Cochez les options majoritaires, « Valider ma sélection », puis cliquez chaque option. → beat 1 et → beat 2.

RÉPONSES — A et C.
• A ✓ — Proximité.
• B ✗ PIÈGE — 4,5 : 1 pour le texte normal ; 3 : 1 seulement pour le grand texte.
• C ✓ — Auto layout = flexbox.
• D ✗ PIÈGE — Le wireframe reste en gris.

TRANSITION — « Le programme de la journée. »`,
  `⏱ 1 min

DIRE — Parcourez la journée. « Le fil rouge du jour : vos wireframes deviennent un prototype, qu'on teste et qu'on améliore. »

TRANSITION — « Module 5 : le prototypage. »`,
  `⏱ 1 min · MODULE 5 (9:15 – 10:45)

OBJECTIF — Annoncer le module : passer des wireframes à un prototype testable.

DIRE — « Vos wireframes d'hier sont des images. Dans une heure et demie, ce sera une appli qu'on peut cliquer, sur ordinateur et sur téléphone — sans une ligne de code. »

TRANSITION — « D'abord : pourquoi prototyper ? »`,
  `⏱ 3 min

OBJECTIF — Justifier le prototypage par le coût du changement.

ANIMATION — La courbe se dessine ; → beat 1 : la carte « Un prototype répond à une question ».

DIRE — « Plus on avance, plus changer coûte cher : sur un wireframe, on déplace un rectangle ; en production, c'est un ticket, une revue, un déploiement. Le prototype, c'est l'endroit où se tromper coûte encore peu. »

« Mais un prototype n'est pas une démo : il répond à une question. "Claire comprend-elle où récupérer son livre ?" Sans question, vous ne saurez pas quoi observer. »

TRANSITION — « Selon la question, quel prototype ? »`,
  `⏱ 4 min

OBJECTIF — Choisir la fidélité selon la question.

ANIMATION — Une ligne par clic (→ beat 1 à → beat 4).

DIRE — Commentez chaque ligne avec un exemple : papier (un parcours d'inscription testé en 10 minutes), wireframes cliquables (notre cas), haute fidélité (tester la confiance avant un paiement), codé (tester avec les vraies données ou la performance).

À SOULIGNER — « Le prototype codé est tentant pour un développeur. Attention : on a ensuite envie de le livrer tel quel, sans les tests, l'accessibilité, la sécurité. »

TRANSITION — « Concrètement, comment passe-t-on du gris à la couleur ? »`,
  `⏱ 4 min · DÉMO

OBJECTIF — Montrer que la maquette = wireframe + tokens.

ANIMATION — Basculez Wireframe ↔ Maquette plusieurs fois. Commentez les six tuiles.

DIRE — « La structure ne bouge pas : c'est le même écran. On ajoute les couleurs, la typographie, les rayons, les images, les composants et leurs états. Et tout ça, ce sont des variables et des composants dans Figma — des tokens et des composants dans votre code. »

ASTUCE — Dupliquer la page avant d'habiller.

TRANSITION — « Et on n'invente pas tout : on s'appuie sur un design system. »`,
  `⏱ 4 min

OBJECTIF — Présenter la notion de design system et l'importance des états.

DIRE — « Material 3, les Human Interface Guidelines d'Apple, le Système de design de l'État en France : des systèmes publics, avec kits Figma et bibliothèques de code. En entreprise, souvent un design system maison. »

LES ÉTATS — Montrez la rangée du bas : défaut, focus, erreur, désactivé. « Le focus est le plus souvent oublié, et c'est celui dont dépendent les utilisateurs du clavier. »

TRANSITION — « Comment rend-on tout ça cliquable ? »`,
  `⏱ 6 min

OBJECTIF — Donner la grammaire d'une interaction et faire sentir l'effet de chaque réglage.

DIRE — « Dans l'onglet Prototype, on tire une flèche d'un élément vers une frame. Puis quatre réglages : le déclencheur, l'action, la destination, l'animation. »

SIMULATION — Le bouton « Réserver ce livre » est la source ; « Jouer » rejoue l'interaction sur le téléphone, « Revenir » remet la fiche.
1. Réglage par défaut (au clic, superposition, glisser, 300 ms, sortie douce) : Jouer. Le panneau de retrait monte du bas.
2. Durée à 1 500 ms, Jouer : « interminable ». Puis 100 ms : « brutal ». Revenez à 300.
3. Courbe « Linéaire » puis « Ressort » : comparez la sensation.
4. Action « Naviguer vers » (glisse depuis la droite), puis « Retour » (depuis la gauche).
5. Déclencheur « Au survol » : le verdict rappelle que le survol n'existe pas sur écran tactile. « Après délai » : réservé aux écrans de chargement.
Le bandeau « Côté code » suit chaque réglage.

LIEN DEV — « C'est un addEventListener et un router.navigate, avec une transition CSS. »

TRANSITION — « Voyons un prototype complet. »`,
  `⏱ 6 min · DÉMO

OBJECTIF — Faire vivre un prototype complet du fil rouge.

ANIMATION — Jouez le parcours : touchez la recherche → résultats → L'Étranger → Réserver → Annexe Jaurès → confirmation → retour à l'accueil. Puis activez « Montrer les zones cliquables » : « Voilà ce que vous allez relier tout à l'heure. Remarquez : seuls certains éléments sont cliquables. Un testeur qui touche ailleurs ne se passe rien : c'est un lien mort, il faut le savoir. »

QUESTION — « Qu'est-ce qui manque à ce prototype pour un vrai test ? » (le cas indisponible, la liste d'attente, l'erreur, le profil).

À DIRE — C'est un prototype, pas l'appli : la démo est codée pour la formation, le vôtre sera dans Figma.

TRANSITION — « Les animations entre les écrans. »`,
  `⏱ 4 min · DÉMO

OBJECTIF — Donner des repères de durée et de courbe.

ANIMATION — « Rejouer » plusieurs fois : à 300 ms en sortie douce (agréable), à 1 500 ms (interminable), à 100 ms en linéaire (brutal), en ressort (ludique, à doser).

DIRE — « 150 à 300 ms pour un retour d'action, 300 à 500 pour un changement d'écran. Une sortie douce pour ce qui arrive. Et respectez prefers-reduced-motion : certaines personnes ont des nausées avec les animations. »

SMART ANIMATE — Calques de même nom dans les deux frames.

TRANSITION — « Quatre techniques de plus. »`,
  `⏱ 4 min

OBJECTIF — Présenter superpositions, défilement, composants interactifs, variables.

DIRE — Une phrase par carte, en reliant à Bouquin : le panneau de retrait (superposition), le carrousel et la barre d'onglets fixe (défilement), le cœur « Ajouter à mes envies » (composant interactif), un compteur de réservations (variables).

LIEN DEV — « Les variables et conditions, c'est un useState dans le prototype. Pratique, mais ne cherchez pas à coder toute l'appli dans Figma. »

À VÉRIFIER — Les fonctions avancées selon l'offre.

TRANSITION — « Comment montrer votre prototype ? »`,
  `⏱ 3 min

OBJECTIF — Savoir présenter et partager un prototype pour un test.

DIRE — Les cinq points. Insistez sur le lien de prototype en lecture seule (« c'est lui qu'on envoie au testeur ») et sur l'appli mobile (« un test sur téléphone est beaucoup plus réaliste »).

À DÉSACTIVER POUR UN TEST — Le clignotement des zones cliquables (option du mode présentation) : il donne la réponse au testeur.

TRANSITION — « À vous : 35 minutes. »`,
  `⏱ 35 min · EXERCICE GUIDÉ (individuel)

OBJECTIF — Chacun a un prototype jouable avant le module 6 et l'atelier 2.

ANIMATION — Lancez le minuteur. Montrez l'étape 2 et une première liaison en partage d'écran (3 minutes), puis coupez. Points d'étape à 12 et 25 minutes : « Où en êtes-vous : étape 3, 4, 5 ? » Quelqu'un est bloqué → partage d'écran 2 minutes.

PIÈGES FRÉQUENTS —
• Lier le texte du bouton au lieu du bouton entier : la zone cliquable devient minuscule.
• Superposition : régler la position « En bas » et cocher « Fermer au clic extérieur ».
• Le retour : action « Retour » plutôt qu'un lien vers l'écran précédent (sinon l'historique s'emmêle).
• Les wireframes d'hier incomplets : reliez ce qui existe, l'important est le parcours.

BONUS — La variante indisponible.

TRANSITION — « Avant les tests : cinq pièges. »`,
  `⏱ 3 min

OBJECTIF — Prévenir les erreurs classiques avant les tests.

ANIMATION — Un piège par clic (→ beat 1 à → beat 5).

DIRE — Commentez chaque carte. Insistez sur « S'attacher » : « Un prototype est jetable. Il a servi quand il a répondu à sa question. »

TRANSITION — « Une question. »`,
  `⏱ 2 min · QCM

RÉPONSE — C : même nom de calque dans les deux frames.

TRANSITION — « Ce qu'il faut retenir. »`,
  `⏱ 2 min · SYNTHÈSE

DIRE — Relisez les quatre points. « Gardez votre prototype ouvert : cet après-midi, on le teste et on l'améliore. »

TRANSITION — « Pause de 15 minutes. Ensuite : comment tester avec de vrais utilisateurs. »`,
  `⏱ 1 min · MODULE 6 (11:00 – 12:30)

OBJECTIF — Annoncer le module : méthodes de test, animation, analyse.

DIRE — « C'est le module le plus rentable de la formation. Observer cinq personnes utiliser votre interface pendant trente minutes vous apprendra plus que des heures de réunion. »

TRANSITION — « Commençons par une évidence qu'on oublie toujours. »`,
  `⏱ 3 min

OBJECTIF — Faire accepter qu'on ne peut pas juger soi-même son interface.

DIRE — Les trois cartes. « La malédiction du savoir : vous ne pouvez plus voir votre écran comme quelqu'un qui le découvre. Le faux consensus : on croit que les autres font comme nous. Et ce qu'on dit n'est pas ce qu'on fait : demandez "C'est clair ?", on vous répondra oui, par politesse. »

QUESTION — « Avez-vous déjà vu quelqu'un utiliser votre appli sans l'aider ? » Écoutez deux réponses.

TRANSITION — « Quelles méthodes existent ? »`,
  `⏱ 4 min

OBJECTIF — Situer les méthodes selon deux axes.

ANIMATION — Les méthodes apparaissent ; → beat 1 met en avant notre méthode.

DIRE — « Deux axes. En hauteur : ce que les gens disent (entretiens, questionnaires) ou ce qu'ils font (tests, statistiques). En largeur : qualitatif, qui répond à "pourquoi", ou quantitatif, qui répond à "combien". »

« Nous allons pratiquer le test modéré à voix haute : en bas à gauche, on observe ce qu'ils font, et on comprend pourquoi. »

TRANSITION — « Comment choisir ? »`,
  `⏱ 3 min

OBJECTIF — Relier chaque question à une méthode.

ANIMATION — Une ligne par clic (→ beat 1 à → beat 5).

DIRE — Commentez les ordres de grandeur : « 5 par profil pour un test qualitatif, des dizaines pour un premier clic ou un tri de cartes, beaucoup plus pour un test A/B, qui se fait en production. »

TRANSITION — « Pourquoi cinq ? »`,
  `⏱ 5 min · DÉMO

OBJECTIF — Expliquer le « 5 utilisateurs » et ses limites.

ANIMATION — Laissez 5 testeurs et 31 % : environ 84-85 %. Montez à 15 : on gagne peu. Descendez à 1 : 31 %. Puis baissez la probabilité à 15 % (un public très hétérogène ou une interface complexe) : à 5 testeurs, on ne trouve plus que 56 % des problèmes.

DIRE — « Jakob Nielsen et Tom Landauer, 1993 : en moyenne, un testeur révèle environ 31 % des problèmes. Les suivants retrouvent surtout les mêmes. Avec 5, on en a vu environ 85 %. D'où la règle : 5 par profil, on corrige, on reteste. Trois tours de 5 valent mieux qu'un tour de 15. »

NUANCE — Valable pour le test qualitatif ; pas pour des statistiques.

TRANSITION — « Préparer un test. »`,
  `⏱ 4 min

OBJECTIF — Donner la structure d'un plan de test d'une page.

DIRE — Les six cartes. Insistez sur : « Les participants : pas vos collègues de l'équipe, ils en savent trop. Des gens qui ressemblent à Claire et Yanis. » Et sur le consentement : « Un enregistrement de visage et de voix, ce sont des données personnelles : accord écrit, conservation limitée. »

LIEN AVEC L'ATELIER 2 — « Vous rédigerez ce plan cet après-midi. »

TRANSITION — « La partie la plus délicate : les consignes. »`,
  `⏱ 5 min · EXERCICE (cartes à retourner)

OBJECTIF — Savoir écrire un scénario de test qui ne donne pas la solution.

ANIMATION — Pour chaque carte : « Qu'est-ce qui ne va pas ? » Écoutez une ou deux réponses (par prénom), demandez une reformulation, puis retournez.

LES TROIS DÉFAUTS — donner la solution ; employer le vocabulaire de l'appli (« Mes prêts », « prolongation ») ; poser une question d'opinion au lieu d'une tâche.

TRANSITION — « Pendant la séance, comment se comporter ? »`,
  `⏱ 4 min

OBJECTIF — Donner la posture du modérateur.

ANIMATION — → beat 1 : à faire ; → beat 2 : à éviter.

DIRE — Lisez la phrase d'accueil du lede : « C'est l'appli qu'on teste, pas vous. » Puis les deux colonnes. « Le plus dur, c'est de se taire. Comptez dans votre tête jusqu'à dix avant de relancer. Et ne défendez jamais votre design : vous êtes là pour apprendre. »

TRANSITION — « Et en distanciel, comme nous ? »`,
  `⏱ 3 min

OBJECTIF — Présenter les deux formes de test à distance.

DIRE — « Modéré : exactement ce que nous faisons en formation. Le participant partage son écran, ouvre le lien du prototype, pense à voix haute. Non modéré : une plateforme déroule les tâches et calcule les résultats ; plus rapide, mais impossible de relancer. »

À VÉRIFIER AVANT CHAQUE SESSION — Les outils cités (Maze, Lyssna) et leurs offres gratuites. Ils importent un prototype Figma.

TRANSITION — « Faisons-le en vrai. »`,
  `⏱ 10 min · DÉMO EN DIRECT (un volontaire)

OBJECTIF — Montrer un test modéré réel ; les autres s'entraînent à observer.

PRÉPARATION — Ayez votre propre prototype Bouquin (ou la démo du module 5, page « Démo · Le prototype de Bouquin ») accessible par un lien. Demandez un volontaire qui n'a pas regardé la démo de près.

ANIMATION —
1. Le volontaire ouvre le lien (collez-le dans le Chat) et partage son écran.
2. Phrase d'accueil ; lisez la tâche à voix haute (elle est à l'écran) ; lancez le minuteur.
3. Modérez : silence, relances neutres, aucune aide.
4. À la fin : « Sur 1 à 7, était-ce facile ? » puis remerciez chaleureusement.

LES AUTRES — Remplissent la grille dans leur document personnel. Puis deux ou trois personnes (par prénom) lisent une observation. Vérifiez qu'elles séparent bien le fait de l'interprétation.

TRANSITION — « Ce qu'on peut mesurer. »`,
  `⏱ 6 min

OBJECTIF — Donner des mesures simples, savoir les lire avec 5 testeurs, et le repère SUS.

DIRE — « Taux de réussite, temps, erreurs, facilité perçue : la question SEQ, "sur 1 à 7, cette tâche était-elle facile ?", après chaque tâche. »

SIMULATION — Le tableau reprend les testeurs de Bouquin (prototype v1).
1. Lisez les quatre tuiles : 3 sur 5 sans aide, facilité 3,8 sur 7.
2. Cliquez le résultat de Lucien (Échec → Réussie) : le taux passe à 4 sur 5, l'intervalle de confiance se déplace… mais reste très large : 36 % à 98 %. « Un testeur de plus ou de moins change tout : avec 5 personnes, c'est une tendance, pas une statistique. »
3. « Prototype v2 » : les flèches comparent avec la v1 (réussite, temps, erreurs, facilité). « Voilà ce qu'on présente après une itération. »
4. « Données d'origine » pour revenir.

REPÈRE — En fin de test, le questionnaire SUS : dix questions standardisées, un score sur 100, moyenne autour de 68 selon les travaux de Jeff Sauro. L'intervalle affiché est un intervalle de Wald ajusté, adapté aux petits échantillons.

TRANSITION — « Après les séances : l'analyse. »`,
  `⏱ 4 min

OBJECTIF — Montrer la chaîne observation → problème → gravité → piste.

ANIMATION — Une ligne par clic (→ beat 1 à → beat 3).

DIRE — « On regroupe les observations semblables, en cartes dans FigJam, dans un tableur ou un document. On formule le problème, on compte combien de testeurs l'ont rencontré, on note la gravité, puis une piste. »

À SOULIGNER — Garder les citations exactes : elles convainquent une équipe.

LIEN ATELIER 2 — « C'est exactement le tableau que vous remplirez cet après-midi. »

TRANSITION — « Comment prioriser ? »`,
  `⏱ 7 min · EXERCICE (matrice)

OBJECTIF — Prioriser des corrections selon la gravité, l'impact et l'effort.

DIRE — L'échelle de gravité de Nielsen (0 à 4). Puis la matrice impact / effort.

ANIMATION — « Dites-moi où placer chaque correction. » Pour chaque étiquette, un participant (par prénom) propose un quadrant, vous la déplacez. Faites discuter l'effort : « Recherche tolérante aux fautes » paraît petit… mais côté code, c'est un vrai chantier. « Vous, développeurs, êtes les mieux placés pour estimer l'effort : c'est votre apport au design. »

PROPOSITION — Gains rapides : adresse et distance, champ plus visible, renommer le filtre. Grands chantiers : recherche tolérante. Petits plus : couvertures plus grandes. À discuter : notification SMS paramétrable.

TRANSITION — « On peut aussi évaluer sans utilisateurs. »`,
  `⏱ 5 min

OBJECTIF — Présenter les 10 heuristiques comme complément au test.

DIRE — « Jakob Nielsen, 1994 : dix principes pour une revue experte. Rapide, gratuite, mais faite par des gens qui connaissent l'interface : elle ne remplace pas l'observation. » Parcourez-les avec l'exemple Bouquin de chaque carte ; arrêtez-vous sur 1 (visibilité de l'état), 5 (prévention des erreurs) et 9 (messages d'erreur utiles), qui concernent directement le code.

TRANSITION — « Et après ? On recommence. »`,
  `⏱ 3 min

OBJECTIF — Installer l'idée d'itération.

ANIMATION — Les trois étapes apparaissent (→ beat 1 à → beat 3).

DIRE — Les quatre règles. « Journal des changements : problème observé → modification. C'est ce que vous ferez à l'atelier 2. Et on s'arrête quand les tâches clés réussissent sans aide, pas quand c'est parfait. »

TRANSITION — « Une question. »`,
  `⏱ 2 min · QCM

RÉPONSE — B : renvoyer la question, noter l'hésitation.

TRANSITION — « Ce qu'il faut retenir. »`,
  `⏱ 2 min · SYNTHÈSE

DIRE — Relisez les quatre points. « Cet après-midi, après le module 7, vous mettez tout ça en pratique sur votre prototype. »

TRANSITION — « Bon appétit. À 13 h 30 : comment le design passe dans le code. »`,
  `⏱ 1 min · MODULE 7 (13:30 – 14:40)

OBJECTIF — Annoncer le module le plus proche du quotidien des participants.

DIRE — « On a conçu, prototypé, testé. Reste le moment où tout peut se perdre : le passage au code. On va voir comment collaborer, parler le même langage, et livrer aussi ce que la maquette ne montrait pas. »

TRANSITION — « D'abord, le constat. »`,
  `⏱ 3 min

OBJECTIF — Nommer les frustrations des deux côtés, sans accuser.

DIRE — Lisez les deux colonnes. « Ça vous parle ? » Écoutez deux témoignages (par prénom).

À SOULIGNER — « La cause n'est presque jamais la compétence : c'est une collaboration trop tardive, et deux vocabulaires. Les deux se corrigent. »

TRANSITION — « Collaborer quand ? À chaque étape. »`,
  `⏱ 4 min

OBJECTIF — Montrer les moments de collaboration.

ANIMATION — Une étape par clic (→ beat 1 à → beat 5).

DIRE — Commentez chaque étape avec la question que le développeur y apporte : « Cette donnée existe-t-elle dans l'API ? » au wireframe ; « Cette animation tiendra-t-elle sur un téléphone d'entrée de gamme ? » au prototype ; la revue côte à côte en développement.

TRANSITION — « Le premier outil d'un langage commun : les tokens. »`,
  `⏱ 5 min

OBJECTIF — Expliquer les trois niveaux de tokens et leur chaîne de production.

DIRE — « Primitifs : la palette brute. Sémantiques : le rôle — "couleur d'action principale". Composants : l'usage précis. Pourquoi trois niveaux ? Pour changer de marque ou passer en mode sombre en ne touchant qu'aux sémantiques. »

« Le format : celui du groupe communautaire du W3C sur les design tokens, dont la première version stable est sortie en 2025. Un outil comme Style Dictionary génère le CSS, mais aussi Swift pour iOS ou Kotlin pour Android. Dans Figma, les variables s'exportent par plugin ou par l'API. »

TRANSITION — « Comment lire une maquette ? »`,
  `⏱ 4 min · DÉMO

OBJECTIF — Savoir extraire l'information d'une maquette, avec ou sans Dev Mode.

ANIMATION — Cliquez les pastilles 1 à 4. Les explications s'affichent dans le panneau à côté de l'interface, jamais dessus ; elles s'accumulent. Puis, si possible, montrez-le en vrai dans Figma.

DIRE — « Alt au survol pour mesurer ; le composant et ses propriétés ; le nom de la variable plutôt que la valeur ; l'export des ressources. Le Dev Mode ajoute une vue dédiée, mais sur les offres payantes. Sans lui, on a déjà l'essentiel. »

À VÉRIFIER — Ce que l'offre gratuite donne en lecture (figma.com/pricing).

TRANSITION — « Concrètement, du composant Figma au composant React. »`,
  `⏱ 5 min

OBJECTIF — Montrer la traduction ligne à ligne d'une carte.

ANIMATION — Une correspondance par clic (→ beat 1 à → beat 4). Le code apparaît en bas.

DIRE — « Chaque réglage d'auto layout a son équivalent CSS. Remarquez l'image : alt vide, car le titre suit juste après — l'annoncer deux fois serait du bruit pour un lecteur d'écran. »

TRANSITION — « Et à l'échelle d'une bibliothèque ? »`,
  `⏱ 4 min

OBJECTIF — Aligner les bibliothèques de composants.

DIRE — Parcourez le tableau. « Mêmes noms, mêmes propriétés. Storybook est le catalogue vivant côté code ; c'est souvent là que designers et développeurs se retrouvent. »

SOURCE DE VÉRITÉ — À décider ensemble ; souvent : le code pour le comportement, Figma pour l'intention.

TRANSITION — « Ce que la maquette dit rarement : le responsive. »`,
  `⏱ 5 min · DÉMO

OBJECTIF — Faire comprendre qu'il faut spécifier le comportement entre les tailles.

ANIMATION — Faites glisser de 320 à 1440 : la grille passe de 1 à 2 à 3 colonnes. Arrêtez-vous vers 590 et 610 : « Qu'est-ce qui doit se passer juste avant le point de rupture ? »

DIRE — « La maquette montre souvent 390 et 1440. Entre les deux, c'est vous qui décidez… à moins de poser la question. Les contraintes et l'auto layout de Figma, plus quelques notes, suffisent : largeurs min et max, nombre de colonnes, ce qui disparaît. »

TRANSITION — « Ce que la maquette oublie aussi : les états. »`,
  `⏱ 5 min · DÉMO

OBJECTIF — Rendre visibles les états non dessinés.

ANIMATION — Cliquez chaque onglet. « Votre maquette prévoit-elle cet état ? » Écoutez deux réponses.

DIRE — Chargement (squelette plutôt que rouet), vide (une suggestion, pas un cul-de-sac), erreur (ce qui s'est passé, ce qui est conservé, quoi faire), contenu long (règle de coupure), hors ligne (données datées, actions désactivées et expliquées).

VOTRE RÔLE — Proposer l'état en wireframe plutôt que l'improviser seul.

TRANSITION — « L'accessibilité, enfin, se joue dans le code. »`,
  `⏱ 4 min

OBJECTIF — Donner les six chantiers d'accessibilité côté code et le cadre réglementaire.

DIRE — Une phrase par carte. Insistez : « Le bon élément HTML fait 80 % du travail : un button est focalisable, activable au clavier, annoncé comme bouton. ARIA, c'est en dernier recours. »

CADRE — WCAG 2.2 AA ; RGAA en France pour le secteur public ; Acte européen sur l'accessibilité depuis le 28 juin 2025 pour de nombreux services numériques.

TRANSITION — « À vous de jouer : revue de code. »`,
  `⏱ 6 min · DÉMO INTERACTIVE

OBJECTIF — Faire vivre l'accessibilité : ce qui est invisible dans la maquette devient flagrant quand on change de vision, de clavier, de « lecteur ».

DÉMO — La page démarre en code « Négligé » (le badge compte les problèmes).
1. Vision : « Deutéranopie », puis « Protanopie ». Avec « Statut : couleur seule », les points vert et rouge se confondent : « Pour environ 8 % des hommes, ces deux livres sont dans le même état. » Désactivez « couleur seule » : le mot sauve l'information. « Basse vision » : le petit texte gris disparaît en premier.
2. Clavier : « Tab ⇥ » plusieurs fois. Seuls 2 éléments sont atteignables : les boutons « Réserver » (des div) sont sautés ; et avec outline: none, on ne voit pas où l'on est.
3. Lecteur d'écran : lisez le panneau. « couverture-etranger point jpg », un champ sans nom, un titre qui n'est pas un titre.
4. Passez en « Accessible » : 4 éléments au clavier, focus visible, chaque élément annoncé avec son rôle. Rejouez Tab.

DIRE — « Rien de tout ça ne se voit sur une maquette. Tout se joue dans le HTML : le bon élément, un libellé, un alt, un focus visible. »

TRANSITION — « À vous de jouer les relecteurs. »`,
  `⏱ 6 min · EXERCICE (repérage)

OBJECTIF — Repérer les défauts d'accessibilité les plus fréquents.

ANIMATION — « Cinq défauts. Annoncez-les. » Pour chaque bonne réponse (par prénom), ouvrez la pastille correspondante : le défaut et sa correction s'affichent dans le panneau de droite, à côté du code. Les explications s'affichent dans le panneau à côté de l'interface, jamais dessus ; elles s'accumulent.

LES CINQ — image sans alt ; champ sans libellé ; couleur seule ; div cliquable ; focus supprimé.

OUTILS — Panneau Accessibilité du navigateur, eslint-plugin-jsx-a11y, test au clavier seul (Tab, Entrée, Espace, Échap), lecteur d'écran (NVDA sous Windows, VoiceOver sous macOS et iOS).

TRANSITION — « Pour ne rien oublier : la liste de passation. »`,
  `⏱ 4 min · EXERCICE (liste)

ANIMATION — Pensez à une maquette de votre projet actuel. Lisez chaque critère ; chacun compte pour soi. Cochez à l'écran pour illustrer. Commentez le score : « Combien d'entre vous dépassent 6 ? » (réponse au micro, deux ou trois personnes).

DIRE — « Ce qui manque devient une question au designer, pas une supposition. Copiez cette liste dans vos modèles de tickets. »

LOGISTIQUE — Collez la liste dans le Chat.

TRANSITION — « Et l'IA dans tout ça ? »`,
  `⏱ 3 min

OBJECTIF — Situer l'IA dans le passage design → code, avec une position claire.

DIRE — « Deux usages en plein essor : un assistant de code qui lit la maquette via un serveur MCP — Figma en propose un avec le Dev Mode — et la génération d'un prototype codé à partir d'une description. Utile pour un premier jet. Mais vous relisez comme une revue de code : sémantique, accessibilité, tokens, responsive, états. »

À SOULIGNER — « Plus la maquette est propre — auto layout, variables, noms —, meilleur est le code généré. Tout ce qu'on a vu sert aussi à ça. »

À VÉRIFIER AVANT CHAQUE SESSION — Les outils et leurs offres.

TRANSITION — « Une question. »`,
  `⏱ 2 min · QCM

RÉPONSE — D : token sémantique, signalé au design. Bonus : #9AA0A6 sur blanc ≈ 2,6 : 1, insuffisant pour du texte.

TRANSITION — « Ce qu'il faut retenir. »`,
  `⏱ 2 min · SYNTHÈSE

DIRE — Relisez les quatre points.

TRANSITION — « Pause de 15 minutes. Ensuite, le dernier atelier : tester votre prototype et l'améliorer. »`,
  `⏱ 1 min · MODULE 8 · ATELIER 2 (14:55 – 16:40)

OBJECTIF — Lancer le dernier atelier : du test à la version 2.

DIRE — « Dernier atelier, et le plus proche de la réalité d'un projet : préparer un test, analyser des retours réels, corriger. Vous repartirez avec un prototype v2 et une méthode. »

TRANSITION — « Comment ça va se passer. »`,
  `⏱ 3 min

OBJECTIF — Expliquer le déroulé, et pourquoi les retours sont fournis.

DIRE — « En classe virtuelle, chacun sur son poste, on ne peut pas recruter de vrais lecteurs. Je vous fournis donc les comptes rendus de cinq séances menées sur un prototype de Bouquin proche du vôtre. Vous les analysez, puis vous corrigez votre propre prototype. Et après la formation, vous menez le vrai test avec votre entourage, grâce au plan que vous rédigez maintenant. »

LOGISTIQUE — Collez dans le Chat les cinq comptes rendus complets (ils sont aussi dans le guide).

TRANSITION — « Découvrons ces cinq testeurs. »`,
  `⏱ 5 min · FIL ROUGE

OBJECTIF — Présenter les cinq comptes rendus.

ANIMATION — Cliquez chaque onglet ; lisez une ou deux citations par testeur, en variant le ton : ce sont de vraies réactions.

À NE PAS FAIRE — Donner l'analyse : laissez les participants trouver eux-mêmes les problèmes (étape B). Contentez-vous de lire.

TRANSITION — « D'abord, votre plan de test. »`,
  `⏱ 15 min · ATELIER (individuel)

OBJECTIF — Un plan de test d'une page, réutilisable après la formation.

ANIMATION — Lancez le minuteur. Point d'étape à 8 minutes : « Où en êtes-vous : objectifs, scénarios, mesures ? »

À SURVEILLER — Les scénarios qui donnent la solution (« cliquez sur… ») : renvoyez à l'exercice du module 6. L'étape 5 (s'auto-tester à voix haute) surprend : « Vous allez déjà trouver deux hésitations. »

TRANSITION — « Place à l'analyse. »`,
  `⏱ 25 min · ATELIER (individuel)

OBJECTIF — Transformer des observations en problèmes priorisés.

ANIMATION — Lancez le minuteur. Point d'étape à 12 minutes (« Combien de problèmes avez-vous déjà ? »). Quelqu'un est bloqué → partage d'écran 2 minutes.

ATTENDU — Environ 6 à 8 problèmes : recherche invisible (Claire, Lucien, Mounir indirectement), lieu de retrait incompris (Claire, Mounir, et Yanis qui ne lit pas), « Disponible » ambigu (Yanis, Sophie), confirmation peu claire (Claire), lisibilité et zoom (Sophie, Claire), « Prolonger » introuvable (Claire, Sophie), pas de filtre Jeunesse (Mounir), réserver depuis la liste (Yanis).

TRANSITION — « Comparons vos priorités. »`,
  `⏱ 4 min · POINT D'ÉTAPE

ANIMATION — Chacun annonce le numéro de son problème le plus grave ; cliquez une fois par réponse. Puis → beat 1 : ce qui ressort le plus souvent.

DIRE — « Si votre top 3 est différent, ce n'est pas faux : vérifiez que vous avez bien pesé la fréquence et la gravité. Un abandon, comme celui de Lucien, pèse lourd. »

TRANSITION — « Maintenant, on corrige. »`,
  `⏱ 35 min · ATELIER (individuel)

OBJECTIF — Un prototype v2 jouable et un journal des changements.

ANIMATION — Lancez le minuteur. Points d'étape à 12 et 25 minutes (« Problème 1, 2 ou 3 ? »). Demandez dès maintenant deux ou trois volontaires pour la restitution.

PISTES DE CORRECTION (si quelqu'un sèche) —
• Recherche : un vrai champ, bordure visible, loupe, libellé « Rechercher un livre, un auteur ».
• Lieu : adresse, distance, horaires sous chaque lieu ; aucune option présélectionnée ; mémoriser le choix.
• Lisibilité : résumé plus foncé (4,5 : 1), bouton qui reste visible au zoom (auto layout plutôt que position absolue).
• Confirmation : quoi, où, à partir de quand, comment on sera prévenu.

TRANSITION — « Montrez-nous ! »`,
  `⏱ 12 min · RESTITUTION (2 ou 3 volontaires)

ANIMATION — Les volontaires partagent leur écran, 3 minutes chacun : un problème, la modification, comment la vérifier. Lancez le minuteur.

RÉTROACTION — Après chacun, un ou deux participants (par prénom) : un point fort, une piste. Posez la question « Comment le testerais-tu ? ». Synthétisez.

LES AUTRES — Une capture avant / après dans le Chat, s'ils le souhaitent.

TRANSITION — « Ce qu'il faut retenir. »`,
  `⏱ 2 min · SYNTHÈSE

DIRE — Relisez les quatre points. « Et le défi : un vrai test, avec votre v2, trois personnes de votre entourage, trente minutes chacune. Vous verrez, c'est addictif. »

TRANSITION — « Il est temps de conclure. »`,
  `⏱ 3 min · CLÔTURE (16:40 – 17:00)

OBJECTIF — Remettre les deux jours en perspective.

DIRE — Parcourez les huit modules en une phrase chacun, en reprenant un moment fort vécu ensemble (À PERSONNALISER : une trouvaille d'un participant, une restitution marquante).

TRANSITION — « Et maintenant, qu'allez-vous en faire ? »`,
  `⏱ 7 min · PLAN D'ACTION

OBJECTIF — Que chacun reparte avec trois actions concrètes.

ANIMATION — Lancez le minuteur de 5 minutes : chacun écrit ses trois actions dans son document personnel. Puis tour rapide au micro, par prénom (ordre de la liste) : une action chacun, 20 secondes.

TRANSITION — « Quelques ressources pour continuer. »`,
  `⏱ 2 min

OBJECTIF — Donner des ressources fiables.

DIRE — « Si vous ne lisez qu'un livre : Don't Make Me Think, de Steve Krug. Court, drôle, et toujours juste. Pour l'accessibilité : les WCAG 2.2 et le RGAA. »

LOGISTIQUE — Collez les liens dans le Chat.

TRANSITION — « Avant de nous quitter : l'évaluation. »`,
  `⏱ 5 min · ÉVALUATION

ANIMATION — Collez le lien du questionnaire d'évaluation dans le Chat ; lancez le minuteur ; restez disponible pour les questions.

DIRE — « Votre avis compte vraiment : il fait évoluer la formation. Pour l'évaluation des acquis, je m'appuie sur ce que vous avez produit : vos wireframes et votre v2 avec son journal des changements. »

LOGISTIQUE — Assistance technique en distanciel, 5 j / 7 : digitalearning@comundi.fr. Le support de cours est remis au format numérique.

TRANSITION — « Merci. »`,
  `⏱ 1 min

DIRE — « Merci pour votre participation et votre énergie pendant ces deux jours. Retenez juste ceci : un wireframe avant de coder, un test avant de livrer. Bonne continuation ! »`,
];

// Version light (« Télécharger › Version light (PDF) ») — 0-based page indices, written by the build.
export const light: number[] = [0, 1, 3, 4, 6, 9, 11, 12, 13, 14, 16, 17, 18, 20, 21, 22, 23, 24, 25, 27, 28, 29, 31, 32, 33, 34, 35, 36, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 52, 54, 55, 56, 57, 58, 60, 66, 69, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 83, 85, 86, 87, 88, 89, 90, 91, 93, 94, 95, 96, 97, 99, 100, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 116, 118, 119, 121, 127, 128, 130, 132];

// @@TIMERS-BEGIN
// Minuteurs de la deck — généré par scripts/timers-manifest.mjs (page = index 0-based).
export const timers = [
  { id: "op-tour", label: "Tour de table", page: 2, minutes: 8 },
  { id: "m3-prise-en-main", label: "Prise en main", page: 51, minutes: 20 },
  { id: "m4-crazy8", label: "Crazy 8s", page: 59, minutes: 8 },
  { id: "a1-etape-a", label: "Atelier 1 · Étape A", page: 61, minutes: 30 },
  { id: "a1-etape-b", label: "Atelier 1 · Étape B", page: 63, minutes: 25 },
  { id: "m4-restitution", label: "Restitution", page: 65, minutes: 10 },
  { id: "m5-prototype", label: "Exercice guidé", page: 82, minutes: 35 },
  { id: "m6-demo-test", label: "Test en direct", page: 95, minutes: 6 },
  { id: "a2-etape-a", label: "Atelier 2 · Étape A", page: 122, minutes: 15 },
  { id: "a2-etape-b", label: "Atelier 2 · Étape B", page: 123, minutes: 25 },
  { id: "a2-etape-c", label: "Atelier 2 · Étape C", page: 125, minutes: 35 },
  { id: "m8-restitution", label: "Restitution", page: 126, minutes: 12 },
  { id: "cl-plan", label: "Plan d’action", page: 129, minutes: 5 },
  { id: "cl-eval", label: "Questionnaire", page: 131, minutes: 5 },
];
// @@TIMERS-END
