import type { CSSProperties, ReactNode } from 'react';
import { type DesignSystem, type Page, type SlideMeta, type SlideTransition, Step, Steps, useIsActivePage, useSlidePageNumber } from '@open-slide/core';

export const design: DesignSystem = {
  palette: { bg: '#F6F8FC', text: '#101828', accent: '#0A62D0' },
  fonts: {
    display: '"Montserrat", "Segoe UI", system-ui, sans-serif',
    body: '"Open Sans", "Segoe UI", system-ui, -apple-system, sans-serif',
  },
  typeScale: { hero: 88, body: 24 },
  radius: 18,
};

// ─── Webfonts (module-level, slide-keyed) ───────────────────────────────────
const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&family=Open+Sans:ital,wght@0,400;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap';
const FONT_LINK_ID = 'osd-webfont-ia-agentique-genie-logiciel';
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

// ─── Palette (Docaposte Institute theme) and shared constants ───────────────
const C = {
  navy: '#0B1F5C',
  electric: '#1E22E8',
  blue: '#0A62D0',
  violet: '#7442E0',
  plum: '#7A2FA6',
  pink: '#C2369E',
  soft: '#3B4558',
  muted: '#5F6A84',
  faint: '#A9B3C6',
  rule: '#DDE3EE',
  panel: '#EBEFF7',
  lilac: '#AEB9E6',
  teal: '#0E9AAE',
  green: '#0E9F6E',
  yellow: '#F2A20C',
  coral: '#E04848',
};
const display = 'var(--osd-font-display)';
const mono = '"JetBrains Mono", ui-monospace, Consolas, monospace';
const SHADOW = '0 0 0 1px rgba(16,24,40,.06), 0 18px 40px -26px rgba(11,31,92,.40)';
const AUTHOR = 'Houssem Eddine Lassoued';
const COURSE = 'IA agentique et génie logiciel · état de l’art & choix d’axe de thèse';

// ─── Motion: entrances & loop animations run only while the page is active ──
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const STYLE_ID = 'osd-styles-ia-agentique-genie-logiciel';
const css = `
@keyframes iag-rise{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
@keyframes iag-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes iag-march{from{stroke-dashoffset:0}to{stroke-dashoffset:-32}}
@keyframes iag-pulse{0%,100%{opacity:.22;transform:scale(1)}50%{opacity:.58;transform:scale(1.035)}}
@keyframes iag-fade-node{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.iag-live .iag-in{animation:iag-rise 760ms ${EASE} var(--d,0ms) both}
.iag-grow{transform-origin:left center}
.iag-live .iag-grow{animation:iag-grow 950ms ${EASE} var(--d,0ms) both}
.iag-live .iag-march{animation:iag-march 1.25s linear infinite}
.iag-live .iag-march-slow{animation:iag-march 2.4s linear infinite}
.iag-live .iag-pulse{transform-box:fill-box;transform-origin:center;animation:iag-pulse 2.2s ease-in-out infinite}
.iag-live .iag-node{animation:iag-fade-node 650ms ${EASE} var(--d,0ms) both}
@media (prefers-reduced-motion:reduce){.iag-live .iag-in,.iag-live .iag-grow,.iag-live .iag-march,.iag-live .iag-march-slow,.iag-live .iag-pulse,.iag-live .iag-node{animation:none}}
`;
if (typeof document !== 'undefined') {
  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = STYLE_ID;
    document.head.appendChild(style);
  }
  if (style.textContent !== css) style.textContent = css;
}
const dl = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export const transition: SlideTransition = {
  duration: 260,
  exit: { duration: 260, easing: 'cubic-bezier(0.4, 0, 1, 1)', keyframes: [{ opacity: 1 }, { opacity: 1 }] },
  enter: {
    duration: 260,
    easing: 'cubic-bezier(0, 0, 0.2, 1)',
    keyframes: [
      { opacity: 0, transform: 'translateY(6px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
  },
};

// ─── Chrome & clickable citation helper ─────────────────────────────────────
const paperUrl = (id: string) =>
  id.startsWith('http') ? id : id.startsWith('10.') ? `https://doi.org/${id}` : `https://arxiv.org/abs/${id}`;

const Cite = ({ id, children, c = C.blue, size }: { id: string; children: ReactNode; c?: string; size?: number }) => (
  <a
    href={paperUrl(id)}
    target="_blank"
    rel="noreferrer"
    style={{
      color: c,
      fontWeight: 600,
      fontSize: size,
      textDecoration: 'underline',
      textDecorationColor: 'rgba(10, 98, 208, 0.38)',
      textUnderlineOffset: 3,
      whiteSpace: 'nowrap',
    }}
  >
    {children} ↗
  </a>
);

const Root = ({ children }: { children: ReactNode }) => {
  const live = useIsActivePage();
  return (
    <div
      className={live ? 'iag-live' : undefined}
      style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: 'var(--osd-bg)', color: 'var(--osd-text)', fontFamily: 'var(--osd-font-body)', fontSize: 'var(--osd-size-body)' }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'radial-gradient(ellipse 55% 50% at 10% 6%, rgba(255,255,255,.95), rgba(255,255,255,0) 70%), radial-gradient(ellipse 45% 45% at 100% 100%, rgba(116,66,224,.07), rgba(116,66,224,0) 70%)',
        }}
      />
      {children}
    </div>
  );
};

const PartChip = ({ n, label, active }: { n: number; label: string; active: boolean }) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      height: 36,
      padding: '0 16px',
      borderRadius: 999,
      fontFamily: display,
      fontWeight: 700,
      fontSize: 18,
      background: active ? C.navy : 'transparent',
      color: active ? '#FFFFFF' : C.muted,
      boxShadow: active ? 'none' : `inset 0 0 0 1.5px ${C.rule}`,
    }}
  >
    {n} · {label}
  </span>
);

const Footer = ({ left = 120 }: { left?: number }) => {
  const { current, total } = useSlidePageNumber();
  return (
    <div style={{ position: 'absolute', left, right: 120, bottom: 22, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 18, color: C.muted }}>
      <span>
        <b style={{ color: C.navy }}>{AUTHOR}</b>
        <span style={{ margin: '0 14px', color: C.faint }}>|</span>
        {COURSE}
      </span>
      <span style={{ fontFamily: mono }}>
        {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
    </div>
  );
};

const Frame = ({ part, title, lede, children }: { part: 0 | 1 | 2 | 3 | 4; title: ReactNode; lede?: ReactNode; children: ReactNode }) => (
  <Root>
    <div style={{ position: 'absolute', left: 0, top: 0, right: 0, height: 7, background: `linear-gradient(90deg, ${C.navy} 0%, ${C.electric} 55%, ${C.violet} 100%)` }} />
    <div style={{ position: 'absolute', left: 0, top: 7, bottom: 0, width: 16, background: C.navy, borderRadius: '0 16px 16px 0' }} />
    <div style={{ position: 'absolute', left: 120, top: 34, display: 'flex', gap: 12 }}>
      <PartChip n={1} label="Paysage & Recherche" active={part === 1} />
      <PartChip n={2} label="Résultats & Verrous" active={part === 2} />
      <PartChip n={3} label="Axes de thèse (4)" active={part === 3} />
      <PartChip n={4} label="Choix & Feuille de route" active={part === 4} />
    </div>
    <h2 style={{ position: 'absolute', left: 120, top: 96, width: 1680, margin: 0, fontFamily: display, fontWeight: 800, fontSize: 47, lineHeight: 1.12, letterSpacing: '-0.01em', color: C.navy }}>{title}</h2>
    {lede ? <p style={{ position: 'absolute', left: 120, top: 164, width: 1660, margin: 0, fontSize: 25, lineHeight: 1.38, color: C.soft }}>{lede}</p> : null}
    {children}
    <Footer />
  </Root>
);

const Box = ({ x = 120, y = 232, w = 1680, h, children, style }: { x?: number; y?: number; w?: number; h?: number; children: ReactNode; style?: CSSProperties }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, ...style }}>{children}</div>
);

// ─── Building blocks ────────────────────────────────────────────────────────
type Status = 'pub' | 'pre';
const Badge = ({ s }: { s: Status }) => (
  <span
    style={{
      display: 'inline-block',
      padding: '2px 11px',
      borderRadius: 999,
      fontFamily: display,
      fontWeight: 700,
      fontSize: 16,
      lineHeight: 1.4,
      whiteSpace: 'nowrap',
      background: s === 'pub' ? '#E2F6EE' : '#FEF3DC',
      color: s === 'pub' ? '#0A7A55' : '#8A5A00',
      boxShadow: `inset 0 0 0 1px ${s === 'pub' ? '#8ED3B6' : '#F3C566'}`,
    }}
  >
    {s === 'pub' ? 'Publié' : 'Préprint'}
  </span>
);

const Tag = ({ children, bg, fg, bd }: { children: ReactNode; bg: string; fg: string; bd: string }) => (
  <span
    style={{
      display: 'inline-block',
      padding: '3px 12px',
      borderRadius: 999,
      fontFamily: display,
      fontWeight: 700,
      fontSize: 16,
      lineHeight: 1.35,
      whiteSpace: 'nowrap',
      background: bg,
      color: fg,
      boxShadow: `inset 0 0 0 1px ${bd}`,
    }}
  >
    {children}
  </span>
);

const Src = ({ pub, pre, note }: { pub?: ReactNode; pre?: ReactNode; note?: ReactNode }) => (
  <div style={{ position: 'absolute', left: 120, right: 120, bottom: 68, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, fontSize: 18, lineHeight: 1.32, color: C.muted }}>
    {pub ? <Badge s="pub" /> : null}
    {pub ? <span style={{ marginRight: 14 }}>{pub}</span> : null}
    {pre ? <Badge s="pre" /> : null}
    {pre ? <span style={{ marginRight: 14 }}>{pre}</span> : null}
    {note ? <span>{note}</span> : null}
  </div>
);

const Card = ({ color = C.blue, children, style, d = 0 }: { color?: string; children: ReactNode; style?: CSSProperties; d?: number }) => (
  <div
    className="iag-in"
    style={{ position: 'relative', boxSizing: 'border-box', height: '100%', background: '#FFFFFF', borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '26px 26px 20px', overflow: 'hidden', ...dl(d), ...style }}
  >
    <div style={{ position: 'absolute', left: 0, top: 0, right: 0, height: 7, background: color }} />
    {children}
  </div>
);
const H = ({ children, c = 'var(--osd-text)', size = 26 }: { children: ReactNode; c?: string; size?: number }) => (
  <div style={{ fontFamily: display, fontWeight: 700, fontSize: size, lineHeight: 1.24, color: c }}>{children}</div>
);
const T = ({ children, size = 22, c = C.soft, mt = 10 }: { children: ReactNode; size?: number; c?: string; mt?: number }) => (
  <div style={{ marginTop: mt, fontSize: size, lineHeight: 1.42, color: c }}>{children}</div>
);
const Big = ({ children, c = 'var(--osd-accent)', size = 66 }: { children: ReactNode; c?: string; size?: number }) => (
  <div style={{ fontFamily: display, fontWeight: 800, fontSize: size, lineHeight: 1.05, letterSpacing: '-0.02em', color: c, whiteSpace: 'nowrap' }}>{children}</div>
);
const Grid = ({ cols, gap = 24, children, h }: { cols: string; gap?: number; children: ReactNode; h?: number | string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: cols, gap, height: h }}>{children}</div>
);
const Take = ({ children, y = 890, c = C.violet }: { children: ReactNode; y?: number; c?: string }) => (
  <div
    className="iag-in"
    style={{ position: 'absolute', left: 120, top: y, width: 1680, boxSizing: 'border-box', padding: '15px 26px', borderRadius: 14, background: '#FFFFFF', borderLeft: `8px solid ${c}`, boxShadow: SHADOW, fontSize: 23, lineHeight: 1.35, color: C.navy, fontWeight: 600, ...dl(460) }}
  >
    {children}
  </div>
);
const Num = ({ n, c = C.blue, label }: { n?: number; c?: string; label?: string }) => (
  <span style={{ flex: 'none', width: 52, height: 52, borderRadius: 15, background: c, color: '#FFFFFF', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: display, fontWeight: 800, fontSize: 25 }}>{label ?? n}</span>
);

const Row = ({ cols, head = false, hi = false, children, d = 0, h = 54 }: { cols: string; head?: boolean; hi?: boolean; children: ReactNode; d?: number; h?: number }) => (
  <div
    className="iag-in"
    style={{
      display: 'grid',
      gridTemplateColumns: cols,
      columnGap: 20,
      alignItems: 'center',
      minHeight: h,
      padding: '4px 24px',
      boxSizing: 'border-box',
      fontSize: 20,
      lineHeight: 1.3,
      color: head ? '#FFFFFF' : hi ? C.navy : C.soft,
      fontWeight: head || hi ? 700 : 400,
      fontFamily: head ? display : undefined,
      background: head ? C.navy : hi ? '#EFE9FC' : '#FFFFFF',
      borderTop: head ? 'none' : `1px solid ${C.rule}`,
      ...dl(d),
    }}
  >
    {children}
  </div>
);
const Table = ({ children }: { children: ReactNode }) => <div style={{ borderRadius: 18, overflow: 'hidden', boxShadow: SHADOW }}>{children}</div>;
const B = ({ children, c = C.navy }: { children: ReactNode; c?: string }) => <b style={{ color: c, fontWeight: 700 }}>{children}</b>;

const HBar = ({ label, value, pct, c = C.blue, d = 0, sub }: { label: ReactNode; value: string; pct: number; c?: string; d?: number; sub?: ReactNode }) => (
  <div style={{ marginBottom: 24 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 20 }}>
      <span style={{ fontSize: 23, lineHeight: 1.32, color: 'var(--osd-text)' }}>{label}</span>
      <span style={{ fontFamily: display, fontWeight: 800, fontSize: 32, color: c, whiteSpace: 'nowrap' }}>{value}</span>
    </div>
    <div style={{ marginTop: 7, height: 18, borderRadius: 9, background: C.panel, overflow: 'hidden' }}>
      <div className="iag-grow" style={{ width: `${Math.min(pct, 100)}%`, height: '100%', borderRadius: 9, background: c, ...dl(d) }} />
    </div>
    {sub ? <div style={{ marginTop: 5, fontSize: 18, color: C.muted }}>{sub}</div> : null}
  </div>
);

const MetricTile = ({ k, v, c = C.navy }: { k: string; v: ReactNode; c?: string }) => (
  <div style={{ padding: '7px 12px', borderRadius: 11, background: '#F6F8FC', border: `1px solid ${C.rule}` }}>
    <div style={{ fontSize: 14, fontFamily: display, fontWeight: 700, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{k}</div>
    <div style={{ marginTop: 3, fontSize: 18, fontWeight: 700, color: c, lineHeight: 1.22 }}>{v}</div>
  </div>
);

const ContribItem = ({ n, c, title, venue, children }: { n: number; c: string; title: string; venue: string; children: ReactNode }) => (
  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
    <span style={{ flex: 'none', width: 32, height: 32, borderRadius: 10, background: c, color: '#FFFFFF', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: display, fontWeight: 800, fontSize: 17, marginTop: 2 }}>{n}</span>
    <div style={{ flex: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
        <span style={{ fontFamily: display, fontWeight: 700, fontSize: 20, color: C.navy }}>{title}</span>
        <span style={{ fontFamily: mono, fontSize: 15, fontWeight: 600, color: c, whiteSpace: 'nowrap' }}>{venue}</span>
      </div>
      <div style={{ marginTop: 3, fontSize: 18.5, lineHeight: 1.32, color: C.soft }}>{children}</div>
    </div>
  </div>
);

const StudyLine = ({ id, who, venue, children }: { id: string; who: string; venue: string; children: ReactNode }) => (
  <div style={{ fontSize: 18, lineHeight: 1.3, color: C.soft }}>
    <Cite id={id}>{who} ({venue})</Cite> — {children}
  </div>
);

// ═══ Ouverture ══════════════════════════════════════════════════════════════
const Cover: Page = () => (
  <Root>
    <div style={{ position: 'absolute', left: -70, top: -60, width: 370, height: 1200, borderRadius: 64, background: `linear-gradient(160deg, ${C.navy} 0%, #142C7A 100%)` }} />
    <div style={{ position: 'absolute', left: 1450, top: -50, width: 560, height: 170, borderRadius: 46, boxShadow: `inset 0 0 0 2.5px ${C.navy}` }} />
    <div style={{ position: 'absolute', left: 1610, top: 860, width: 420, height: 320, borderRadius: 46, boxShadow: `inset 0 0 0 2.5px ${C.lilac}` }} />
    <div className="iag-in" style={{ position: 'absolute', left: 390, top: 195, width: 1400 }}>
      <div style={{ fontFamily: display, fontWeight: 700, fontSize: 25, color: C.electric }}>Revue de littérature &amp; cadrage doctoral · 26 décembre 2026</div>
      <h1 style={{ margin: '34px 0 0', fontFamily: display, fontWeight: 800, fontSize: 'var(--osd-size-hero)', lineHeight: 1.08, letterSpacing: '-0.02em', color: C.navy }}>
        <span style={{ color: C.plum }}>L’IA agentique</span>
        <br />
        dans le génie logiciel
      </h1>
      <div style={{ marginTop: 32, width: 150, height: 8, borderRadius: 4, background: `linear-gradient(120deg, ${C.violet} 0%, ${C.pink} 100%)` }} />
      <p style={{ margin: '32px 0 0', fontSize: 34, lineHeight: 1.38, color: C.soft }}>État de l’art technique, verrous publiés et comparaison de 4 axes de thèse</p>
      <p style={{ margin: '64px 0 0', fontFamily: display, fontWeight: 700, fontSize: 29, color: C.navy }}>{AUTHOR}</p>
      <p style={{ margin: '8px 0 0', fontSize: 24, color: C.muted }}>Réunion d’orientation scientifique avec mon encadrant · liens directs DOI &amp; arXiv</p>
    </div>
    <Footer left={390} />
  </Root>
);

const Point = ({ n, c, title, children }: { n: number; c: string; title: ReactNode; children: ReactNode }) => (
  <div style={{ display: 'flex', gap: 26, alignItems: 'flex-start', marginBottom: 46 }}>
    <Num n={n} c={c} />
    <div>
      <H size={31} c={C.navy}>{title}</H>
      <T size={25} mt={8}>{children}</T>
    </div>
  </div>
);
const Essentiel: Page = () => (
  <Frame part={0} title="L’objectif de cette présentation : choisir le bon axe de thèse">
    <Box y={220} w={1640}>
      <Steps>
        <Step>
          <Point n={1} c={C.blue} title="Un champ en explosion, à l’interface IA et Génie Logiciel">
            De 17 à 126 articles en un an dans 6 supports majeurs du GL (TOSEM, PACMSE, TSE, IST, JSS, EMSE), doublés d’une vague ICML / NeurIPS / ICLR sur l’entraînement et les benchmarks longs.
          </Point>
        </Step>
        <Step>
          <Point n={2} c={C.violet} title="Six verrous techniques mesurés par des études récentes">
            Validité des benchmarks (+6,4 pts d’inflation), coût et compaction du harness, dette cognitive (+39 %), failles à l’exécution (6/6 agents détournés), violations de règles (43,1 %) et cécité des relecteurs humains (94 %).
          </Point>
        </Step>
        <Step>
          <Point n={3} c={C.pink} title="Quatre axes doctoraux comparés en profondeur pour décider ensemble">
            Preuves &amp; supervision humaine (A) · Ingénierie &amp; non-régression des harness (B) · Sécurité &amp; provenance formelle (C) · Orchestration multi-agents &amp; maintenabilité (D), chacun avec verrous, méthodologie et revues visées.
          </Point>
        </Step>
      </Steps>
    </Box>
    <Take y={880} c={C.green}>Attendu de la réunion : arbitrer entre les 4 axes (ou un hybride A+B), le terrain et la première publication.</Take>
  </Frame>
);

// ═══ 1 · Paysage & Recherche ════════════════════════════════════════════════
const Node = ({ x, y, w, h, fill, stroke, label, sub, dark = false, d = 0 }: { x: number; y: number; w: number; h: number; fill: string; stroke: string; label: string; sub?: string; dark?: boolean; d?: number }) => (
  <g className="iag-node" style={dl(d)}>
    <rect x={x} y={y} width={w} height={h} rx={18} fill={fill} stroke={stroke} strokeWidth={2.5} />
    <text x={x + w / 2} y={y + h / 2 + (sub ? -6 : 9)} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={700} fontSize={24} fill={dark ? '#FFFFFF' : C.navy}>{label}</text>
    {sub ? <text x={x + w / 2} y={y + h / 2 + 24} textAnchor="middle" fontFamily="Open Sans, sans-serif" fontSize={19} fill={dark ? '#D5DCF5' : C.soft}>{sub}</text> : null}
  </g>
);

const Agent: Page = () => {
  const live = useIsActivePage();
  const pathIn = 'M242 192 H388';
  const pathAct = 'M648 170 C750 170 792 114 926 114';
  const pathExec = 'M1066 164 V224';
  const pathObs = 'M934 280 C792 280 750 216 656 216';
  const pathOut = 'M1260 192 H1404';
  return (
    <Frame part={1} title="Anatomie d’un agent de code : boucle outillée et harness" lede="Un agent est un modèle couplé à un harness d’exécution en boucle fermée, avant validation humaine.">
      <Box y={230} h={408}>
        <svg width={1680} height={408} viewBox="0 0 1680 408" className="iag-in">
          <defs>
            <marker id="iag-arr-blue" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill={C.blue} />
            </marker>
            <marker id="iag-arr-teal" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill={C.teal} />
            </marker>
            <marker id="iag-arr-pink" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill={C.pink} />
            </marker>
          </defs>

          <rect className="iag-march-slow" x={346} y={8} width={914} height={392} rx={26} fill="#F1ECFE" stroke="#A88AEB" strokeWidth={2.5} strokeDasharray="12 8" />
          <text x={376} y={44} fontFamily="Montserrat, sans-serif" fontWeight={700} fontSize={22} fill="#5A2FC2">
            Harness d’exécution · 7 sous-systèmes canoniques (Barbaste et al., 2026)
          </text>

          <rect className="iag-pulse" x={388} y={132} width={268} height={120} rx={24} fill="none" stroke={C.electric} strokeWidth={3.5} />

          <Node x={0} y={140} w={242} h={104} fill="#FFFFFF" stroke={C.faint} label="Demande" sub="ticket, règles, tests" d={0} />
          <Node x={396} y={140} w={252} h={104} fill={C.navy} stroke={C.navy} label="Modèle (LLM)" sub="planifie & décide" dark d={100} />
          <Node x={934} y={66} w={264} h={98} fill="#FFFFFF" stroke="#8ED3B6" label="Outils" sub="shell, éditeur, tests, LSP" d={200} />
          <Node x={934} y={232} w={264} h={98} fill="#FFFFFF" stroke="#86D0DA" label="Dépôt & Sandbox" sub="code, git, traces, CI" d={300} />
          <Node x={1412} y={140} w={268} h={104} fill="#FBE8F5" stroke="#E9A6D5" label="Relecteur humain" sub="audite, accepte ou refuse" d={400} />

          <g fill="none" strokeWidth={4}>
            <path d={pathIn} stroke={C.blue} strokeDasharray="10 6" className="iag-march-slow" markerEnd="url(#iag-arr-blue)" />
            <path d={pathAct} stroke={C.blue} strokeDasharray="10 6" className="iag-march" markerEnd="url(#iag-arr-blue)" />
            <path d={pathExec} stroke={C.green} strokeDasharray="8 6" className="iag-march" markerEnd="url(#iag-arr-teal)" />
            <path d={pathObs} stroke={C.teal} strokeDasharray="10 6" className="iag-march" markerEnd="url(#iag-arr-teal)" />
            <path d={pathOut} stroke={C.pink} strokeDasharray="10 6" className="iag-march-slow" markerEnd="url(#iag-arr-pink)" />
          </g>

          {live ? (
            <g>
              <circle r={6} fill={C.blue}>
                <animateMotion dur="2.2s" begin="0s" repeatCount="indefinite" path={pathIn} />
              </circle>
              <circle r={7} fill={C.electric}>
                <animateMotion dur="2.0s" begin="-0.3s" repeatCount="indefinite" path={pathAct} />
              </circle>
              <circle r={6} fill={C.green}>
                <animateMotion dur="1.3s" begin="-0.6s" repeatCount="indefinite" path={pathExec} />
              </circle>
              <circle r={7} fill={C.teal}>
                <animateMotion dur="2.0s" begin="-1.1s" repeatCount="indefinite" path={pathObs} />
              </circle>
              <circle r={6} fill={C.pink}>
                <animateMotion dur="2.4s" begin="-0.8s" repeatCount="indefinite" path={pathOut} />
              </circle>
            </g>
          ) : null}

          <text x={315} y={176} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={700} fontSize={17} fill={C.blue}>1. entrée</text>
          <text x={784} y={102} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={700} fontSize={19} fill={C.blue}>2. agir (tool call)</text>
          <text x={1084} y={200} textAnchor="start" fontFamily="Montserrat, sans-serif" fontWeight={700} fontSize={17} fill={C.green}>3. exécuter</text>
          <text x={784} y={306} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={700} fontSize={19} fill={C.teal}>4. observer (contexte)</text>
          <text x={1336} y={176} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={700} fontSize={17} fill={C.pink}>5. PR + preuves</text>

          <rect x={364} y={346} width={878} height={38} rx={10} fill="#FFFFFF" stroke="#D8CCF5" strokeWidth={1.5} />
          <text x={803} y={370} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize={14.5} fill="#4B289E">
            Boucle · Outils · Gestion du contexte · Mémoire · Contrôles de sûreté · Orchestration · Extensions
          </text>
        </svg>
      </Box>

      <Box y={662} h={208}>
        <Grid cols="1fr 1fr 1fr" h="100%">
          <Card color={C.faint}><H>Assistant IDE (Copilot / complétion)</H><T>Suggère des blocs ou explique. L’humain pilote chaque fichier et chaque test.</T></Card>
          <Card color={C.violet} d={100}><H>Agent autonome (Claude Code, OpenHands…)</H><T>Exécute la boucle en autonomie (20–100+ tours) et ouvre une pull request complète.</T></Card>
          <Card color={C.blue} d={200}><H>Système multi-agents</H><T>Spécialise planification, édition, test, vérification et revue — au prix d’un coût de coordination.</T></Card>
        </Grid>
      </Box>
      <Src
        pub={<Cite id="10.1145/3861334">Hassan et al., TOSEM 2026 (SE 3.0)</Cite>}
        pre={<Cite id="2609.00006">Barbaste et al., arXiv 2026 (11 harnais de production, 29 patrons)</Cite>}
      />
    </Frame>
  );
};

const Methode: Page = () => (
  <Frame part={1} title="Méthodologie du corpus : revue exploratoire vérifiée" lede="Croisement systématique Crossref, OpenAlex et arXiv afin de fonder le choix de l’axe sur des données vérifiables.">
    <Box y={238} h={400}>
      <Grid cols="1fr 1fr 1fr 1fr" h="100%">
        <Card color={C.blue}><Big size={60}>41</Big><H>articles publiés vérifiés</H><T>Tous résolus par DOI Crossref / OpenAlex dans TOSEM, TSE, PACMSE, ICSE, FSE, ASE, ISSTA, MSR, JSS, IST, ACL, SANER.</T></Card>
        <Card color={C.violet} d={80}><Big size={60} c={C.violet}>31</Big><H>préprints &amp; actes IA</H><T>Dont ICLR, NeurIPS, ICML (SWE-bench, SWE-Gym, SWE-smith, SWE-rebench, SWE-Bench Pro, Ye et al.) et veille 2026.</T></Card>
        <Card color={C.teal} d={160}><Big size={60} c={C.teal}>144</Big><H>articles de revues comptés</H><T>Repérage par titre dans 6 supports de référence du génie logiciel (2023–2026) pour mesurer la dynamique.</T></Card>
        <Card color={C.green} d={240}><Big size={60} c={C.green}>100 %</Big><H>liens directs cliquables</H><T>Chaque chiffre technique de ce support renvoie vers son DOI ou son identifiant arXiv, vérifié le 26 déc. 2026.</T></Card>
      </Grid>
    </Box>
    <Box y={672} h={210}>
      <Grid cols="1fr 1fr" h="100%">
        <Card color={C.navy}>
          <H size={24} c={C.navy}>Critères de tri appliqués</H>
          <T size={21} mt={10}>Distinction stricte entre <B>articles évalués par les pairs</B> (badge vert) et <B>préprints arXiv</B> (badge ambre). Priorité aux études empiriques causales, benchmarks contrôlés et protocoles reproductibles.</T>
        </Card>
        <Card color={C.coral} d={100}>
          <H size={24} c={C.coral}>Limites méthodologiques assumées</H>
          <T size={21} mt={10}>Revue exploratoire basée sur les résumés et métadonnées (pas encore de double codage PRISMA). Les 10 à 15 articles du noyau de l’axe choisi seront lus intégralement dès validation.</T>
        </Card>
      </Grid>
    </Box>
    <Src pub="article paru dans une revue Q1 ou des actes A*/A" pre="préprint arXiv 2025–2026, statut d’évaluation signalé" />
  </Frame>
);

const VBar = ({ name, rank, a, b, d }: { name: string; rank: string; a: number; b: number; d: number }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', columnGap: 22, alignItems: 'center', height: 80 }}>
    <div>
      <div style={{ fontFamily: display, fontWeight: 700, fontSize: 24, color: C.navy }}>{name}</div>
      <div style={{ fontSize: 18, color: C.muted }}>{rank}</div>
    </div>
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div className="iag-grow" style={{ width: b * 13.4, height: 25, borderRadius: 6, background: C.blue, ...dl(d) }} />
        <span style={{ fontFamily: display, fontWeight: 800, fontSize: 23, color: C.blue }}>{b}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 5 }}>
        <div className="iag-grow" style={{ width: Math.max(a * 13.4, 4), height: 14, borderRadius: 5, background: C.lilac, ...dl(d) }} />
        <span style={{ fontSize: 18, color: C.muted }}>{a}</span>
      </div>
    </div>
  </div>
);
const Volume: Page = () => (
  <Frame part={1} title="Explosion des publications : ×7,4 en un an dans 6 supports GL" lede="Articles dont le titre porte sur des agents (Crossref), par année d’enregistrement du DOI.">
    <Box y={232} w={1060}>
      <div style={{ display: 'flex', gap: 28, marginBottom: 12, fontSize: 20, color: C.soft }}>
        <span><span style={{ display: 'inline-block', width: 17, height: 17, borderRadius: 5, background: C.blue, marginRight: 9, verticalAlign: -2 }} />2026 (126 articles)</span>
        <span><span style={{ display: 'inline-block', width: 17, height: 17, borderRadius: 5, background: C.lilac, marginRight: 9, verticalAlign: -2 }} />2025 (17 articles)</span>
      </div>
      <VBar name="TOSEM" rank="ACM · revue Q1 (numéro spécial 2026)" a={5} b={44} d={0} />
      <VBar name="PACMSE" rank="ACM · actes revus FSE & ISSTA" a={5} b={36} d={80} />
      <VBar name="IST" rank="Elsevier · Information & Software Tech." a={1} b={17} d={160} />
      <VBar name="TSE" rank="IEEE · revue Q1" a={5} b={12} d={240} />
      <VBar name="JSS" rank="Elsevier · Journal of Systems & Software" a={1} b={12} d={320} />
      <VBar name="EMSE" rank="Springer · Empirical Software Eng." a={0} b={5} d={400} />
    </Box>
    <Box x={1220} y={236} w={580} h={640}>
      <Card color={C.violet}>
        <H size={26} c={C.navy}>Où publier une thèse IA × GL ?</H>
        <div style={{ marginTop: 22, display: 'flex', alignItems: 'baseline', gap: 18 }}><Big size={44} c={C.violet}>A*</Big><span style={{ fontSize: 24, color: C.navy, fontWeight: 700 }}>ICSE, FSE, ASE</span></div>
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'baseline', gap: 18 }}><Big size={44} c={C.blue}>A</Big><span style={{ fontSize: 23, color: C.navy, fontWeight: 600, lineHeight: 1.35 }}>ISSTA, MSR, SANER, ICSME</span></div>
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'baseline', gap: 18 }}><Big size={44} c={C.pink}>Q1</Big><span style={{ fontSize: 23, color: C.navy, fontWeight: 600, lineHeight: 1.35 }}>TOSEM, TSE, EMSE, JSS, IST</span></div>
        <div style={{ marginTop: 22, paddingTop: 18, borderTop: `1.5px solid ${C.rule}` }}>
          <H size={21} c={C.navy}>Volet IA / Machine Learning</H>
          <T size={20} mt={8}><B>ICML, NeurIPS, ICLR, ACL</B> captent les benchmarks longs, environnements RL (SWE-Gym, SWE-smith) et études de sabotage (Ye et al., NeurIPS 2026).</T>
          <T size={19} mt={14}>Portails : <Cite id="https://www.scimagojr.com/journalrank.php?category=1712">SCImago Software</Cite> · <Cite id="https://dl.acm.org/journal/tosem">ACM TOSEM</Cite></T>
        </div>
      </Card>
    </Box>
    <Src note="Comptage Crossref du 26 déc. 2026 (repérage par titre). Les deux communautés (GL et IA) convergent désormais sur les mêmes objets." />
  </Frame>
);

const Mile = ({ when, venue, name, big, id, children, c, d }: { when: string; venue: string; name: string; big: string; id: string; children: ReactNode; c: string; d: number }) => (
  <Card color={c} d={d} style={{ padding: '20px 18px 16px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
      <span style={{ fontFamily: display, fontWeight: 700, fontSize: 17, color: C.muted }}>{venue} {when}</span>
      <Cite id={id} size={16}>Lire</Cite>
    </div>
    <div style={{ marginTop: 6 }}><H size={22} c={C.navy}>{name}</H></div>
    <div style={{ marginTop: 10 }}><Big size={38} c={c}>{big}</Big></div>
    <T size={19} mt={8}>{children}</T>
  </Card>
);
const Fondations: Page = () => (
  <Frame part={1} title="2024–2026 : des premiers agents aux benchmarks longs" lede="Deux vagues complémentaires : d’abord la résolution de tickets, puis l’entraînement de modèles et l’échelle entreprise.">
    <Box y={232} h={620}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridTemplateRows: '1fr 1fr', gap: 20, height: '100%' }}>
        <Mile when="2024" venue="ICLR" name="SWE-bench" big="1,96 %" id="2310.06770" c={C.blue} d={0}>2 294 tickets Python réels ; score initial du meilleur LLM seul.</Mile>
        <Mile when="2024" venue="NeurIPS" name="SWE-agent" big="12,5 %" id="2405.15793" c={C.blue} d={60}>Interface agent-ordinateur (ACI) dédiée sur SWE-bench complet.</Mile>
        <Mile when="2024" venue="ISSTA" name="AutoCodeRover" big="19 %" id="10.1145/3650212.3680384" c={C.blue} d={120}>Recherche structurée par AST, SWE-bench Lite, 0,43 $ / ticket.</Mile>
        <Mile when="2025" venue="FSE" name="Agentless" big="32 %" id="10.1145/3715754" c={C.pink} d={180}>Pipeline non-agentique (1 343 cit) : 0,70 $, remet en cause l’autonomie.</Mile>
        <Mile when="2025" venue="ICLR" name="OpenHands" big="2 193 cit" id="2407.16741" c={C.violet} d={240}>Plateforme libre de référence, bac à sable événementiel multi-outils.</Mile>
        <Mile when="2025" venue="ICML" name="SWE-Gym" big="+19 pts" id="2412.21139" c={C.violet} d={300}>2 438 environnements exécutables ; agents + vérificateurs entraînés (32 %).</Mile>
        <Mile when="2025" venue="NeurIPS" name="SWE-smith" big="50k tâches" id="2504.21798" c={C.teal} d={360}>Synthèse automatique sur 128 dépôts ; modèle 32B ouvert à 40,2 % Pass@1.</Mile>
        <Mile when="2026" venue="ICML" name="SWE-Bench Pro" big="1 865 tâches" id="2509.16941" c={C.coral} d={420}>41 dépôts (dont 18 privés), tâches longues multi-fichiers (heures à jours).</Mile>
      </div>
    </Box>
    <Take y={880} c={C.pink}>Constat clé : les gains viennent autant de l’environnement, des vérificateurs et du harness que de la taille du modèle.</Take>
    <Src note="Taux non comparables directement (jeux complet, Lite, Verified, Pro) · citations OpenAlex déc. 2026." />
  </Frame>
);

const cSyn = '310px 1fr 220px 610px';
const Syntheses: Page = () => (
  <Frame part={1} title="Sept synthèses de référence cadrent déjà l’état de l’art" lede="Une revue générale de plus serait redondante : la thèse doit attaquer un verrou scientifique précis.">
    <Box y={232}>
      <Table>
        <Row head cols={cSyn} h={52}><span>Publication (lien)</span><span>Objet</span><span>Corpus</span><span>Enseignement technique majeur</span></Row>
        <Row cols={cSyn} h={76} d={40}><span><Cite id="10.1145/3712003">He et al., TOSEM 2025</Cite></span><span>Multi-agents en GL</span><span>Revue syst. (856 cit)</span><span>Cartographie par phase SDLC et limites de coordination</span></Row>
        <Row cols={cSyn} h={76} d={90}><span><Cite id="10.1145/3796507">Liu et al., TOSEM 2026</Cite></span><span>Agents LLM pour le GL</span><span>124 articles (410 cit)</span><span>Taxonomie duale : tâches logicielles × composants d’agent</span></Row>
        <Row cols={cSyn} h={76} d={140}><span><Cite id="10.1145/3861334">Hassan et al., TOSEM 2026</Cite></span><span>Feuille de route « SE 3.0 »</span><span>Position (138 cit)</span><span>Dualité SE pour humains / SE pour agents ; dossier de preuve pour fusionner</span></Row>
        <Row cols={cSyn} h={76} d={190}><span><Cite id="10.1109/tse.2026.3717765">Wang et al., TSE 2026</Cite></span><span>Analyse de trajectoires</span><span>55 articles</span><span>Attribution d’erreurs dans des traces non déterministes longues</span></Row>
        <Row cols={cSyn} h={76} d={240}><span><Cite id="10.1016/j.jss.2026.113142">Rasheed et al., JSS 2026</Cite></span><span>Multi-agents &amp; code</span><span>114 études</span><span>Revue multivocale croisant recherche académique et industrie</span></Row>
        <Row cols={cSyn} h={76} d={290}><span><Cite id="10.1016/j.infsof.2026.108390">Corbacho et al., IST 2026</Cite></span><span>Évaluation en production</span><span>88 → 314 études</span><span>Fiabilité longitudinale absente de 98 % des évaluations</span></Row>
        <Row cols={cSyn} h={76} d={340}><span><Cite id="2612.11858">Wang et al., arXiv 2026</Cite></span><span>Confiance sur le SDLC</span><span>344 études</span><span>Relie sûreté, véracité, confidentialité et mécanismes de preuve</span></Row>
      </Table>
    </Box>
    <Src pub="6 revues Q1/A (TOSEM, TSE, JSS, IST)" pre="1 synthèse de 344 études sur la confiance (Wang et al. 2026)" />
  </Frame>
);

const Phase = ({ c, name, d, children }: { c: string; name: string; d: number; children: ReactNode }) => (
  <Card color={c} d={d} style={{ padding: '22px 24px 18px' }}><H size={25} c={C.navy}>{name}</H><div style={{ marginTop: 12, display: 'grid', gap: 14 }}>{children}</div></Card>
);
const Paper = ({ id, ref_, children }: { id: string; ref_: string; children: ReactNode }) => (
  <div style={{ fontSize: 21, lineHeight: 1.32, color: C.soft }}>{children}<div style={{ marginTop: 3, fontSize: 17 }}><Cite id={id}>{ref_}</Cite></div></div>
);
const Cycle: Page = () => (
  <Frame part={1} title="Des agents publiés à chaque étape du cycle de vie logiciel" lede="La production de code et la réparation dominent ; la vérification formelle et le contrôle humain restent sous-dotés.">
    <Box y={232} h={650}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: '1fr 1fr', gap: 22, height: '100%' }}>
        <Phase c={C.plum} name="Exigences & spécification" d={0}>
          <Paper id="10.1145/3785472" ref_="Das et al., TOSEM 2026">RAG multi-agents pour contrôler la conformité réglementaire des exigences</Paper>
          <Paper id="10.1145/3832783.3834551" ref_="Arora et al., ASE 2026">Spécifier la frontière d’autonomie déléguée et ses conditions d’arrêt</Paper>
        </Phase>
        <Phase c={C.blue} name="Développement & édition" d={70}>
          <Paper id="10.1109/icse-seip66354.2025.00036" ref_="Takerngsaksiri et al., ICSE-SEIP 2025">HULA (Atlassian) : planification guidée par l’ingénieur dans Jira</Paper>
          <Paper id="10.1145/3744916.3773202" ref_="Applis et al., ICSE 2026">Agent unifié évalué sur 1 271 tâches logicielles hétérogènes</Paper>
        </Phase>
        <Phase c={C.teal} name="Test & exécution" d={140}>
          <Paper id="10.1145/3728922" ref_="Bouzenia & Pradel, ISSTA 2025">Installer et exécuter les suites de tests de dépôts arbitraires</Paper>
          <Paper id="10.1145/3803418" ref_="Xu et al., TOSEM 2026">Génération de tests JUnit par consensus multi-agents</Paper>
        </Phase>
        <Phase c={C.coral} name="Réparation (APR)" d={210}>
          <Paper id="10.1109/icse55347.2025.00157" ref_="Bouzenia et al., ICSE 2025">RepairAgent : 164 bogues Defects4J réparés (39 inédits), outils dynamiques</Paper>
          <Paper id="10.1109/tse.2026.3696849" ref_="Maddila et al., TSE 2026">Réparation agentique industrielle à partir des tests CI en échec</Paper>
        </Phase>
        <Phase c={C.pink} name="Revue de code" d={280}>
          <Paper id="10.1109/tse.2025.3621462" ref_="Ren et al., TSE 2025">Hydra-Reviewer : multi-agents spécialisés par angle de relecture</Paper>
          <Paper id="10.1145/3832783.3834546" ref_="Charoenwet et al., ASE 2026">Revue agentique dans le terminal : plus précise mais coûteuse</Paper>
        </Phase>
        <Phase c={C.green} name="Vérification formelle" d={350}>
          <Paper id="10.1145/3808164" ref_="Tu et al., FSE 2026">AutoRocq : agent de preuve évalué sur SV-COMP et modules noyau Linux</Paper>
          <Paper id="10.1109/tse.2026.3667895" ref_="Liu et al., TSE 2026">Agents4PLC : boucle fermée génération + vérification d’automates</Paper>
        </Phase>
      </div>
    </Box>
    <Src pub="12 articles évalués par les pairs (TOSEM, TSE, ICSE, FSE, ASE, ISSTA) — tous accessibles en un clic." />
  </Frame>
);

const Adoption: Page = () => (
  <Frame part={1} title="Déploiement réel : traces GitHub et écart OSS / entreprise" lede="Les agents sont désormais un phénomène mesurable à grande échelle sur GitHub et en production.">
    <Box y={238} h={490}>
      <Grid cols="1fr 1fr 1fr 1fr" h="100%">
        <Card color={C.blue}>
          <Big size={52}>932 791</Big>
          <div style={{ marginTop: 12 }}><H size={23}>PR d’agents (AIDev)</H></div>
          <T size={21}>5 agents (Codex, Devin, Copilot, Cursor, Claude Code), 116 211 dépôts, 72 189 devs ; sous-ensemble curaté de <B>33 596 PR</B> (&gt;100★).</T>
          <T size={18} mt={16}><Cite id="10.1145/3793302.3797249">Li et al., MSR 2026 (113 cit)</Cite></T>
        </Card>
        <Card color={C.violet} d={80}>
          <Big size={52} c={C.violet}>22–29 %</Big>
          <div style={{ marginTop: 12 }}><H size={23}>des projets GitHub</H></div>
          <T size={21}>Adoption estimée en fév. 2026 sur <B>128 018 dépôts</B> à partir des artefacts de configuration et signatures d’agents.</T>
          <T size={18} mt={16}><Cite id="10.1145/3822180">Robbes et al., TOSEM 2026</Cite></T>
        </Card>
        <Card color={C.green} d={160}>
          <Big size={52} c={C.green}>83,8 %</Big>
          <div style={{ marginTop: 12 }}><H size={23}>de PR fusionnées (OSS)</H></div>
          <T size={21}>Sur 567 PR Claude Code. Mais <B>45,1 %</B> des PR acceptées ont exigé des retouches manuelles (standards, docs, correctifs).</T>
          <T size={18} mt={16}><Cite id="10.1145/3798166">Watanabe et al., TOSEM 2026</Cite></T>
        </Card>
        <Card color={C.yellow} d={240}>
          <Big size={52} c="#8A5A00">25,5 %</Big>
          <div style={{ marginTop: 12 }}><H size={23}>intégrées en entreprise</H></div>
          <T size={21}>Correctifs générés automatiquement sur échecs CI pendant 3 mois de production avec revue humaine obligatoire.</T>
          <T size={18} mt={16}><Cite id="10.1109/tse.2026.3696849">Maddila et al., TSE 2026</Cite></T>
        </Card>
      </Grid>
    </Box>
    <Take y={770}>Intérêt doctoral : des corpus publics massifs (AIDev, SWE-rebench, SWE-CC) permettent des études empiriques reproductibles.</Take>
    <Src pub="4 études évaluées par les pairs (MSR, TOSEM, TSE 2026) — contextes distincts, taux non comparables directement." />
  </Frame>
);

// ═══ 2 · Résultats & Verrous techniques ═════════════════════════════════════
const Mesure: Page = () => (
  <Frame part={2} title="Verrou 1 · Validité des évaluations : faux positifs et contamination" lede="Les scores binaires (pass@1 sur tests unitaires) surestiment la fiabilité réelle des agents.">
    <Box y={244} w={960}>
      <HBar
        label="Correctifs « plausibles » divergeant du comportement de référence (tests différentiels)"
        value="29,6 %"
        pct={29.6}
        c={C.coral}
        sub={<>46,8 % implémentations divergentes · 27,3 % sur-adaptation · 28,6 % certainement faux — <Cite id="10.1145/3744916.3764576">Wang, Pradel &amp; Liu, ICSE 2026</Cite></>}
      />
      <HBar
        label="Correctifs comptés résolus alors qu’ils échouent à la suite de tests complète"
        value="7,8 %"
        pct={7.8}
        c={C.yellow}
        d={120}
        sub={<>Faiblesse de la validation SWE-bench Verified (172 citations) — <Cite id="10.1145/3744916.3764576">ICSE 2026</Cite></>}
      />
      <HBar
        label="« Lucky Passes » d’OpenHands : essais à l’aveugle, boucles de régression, zéro vérif."
        value="10,7 %"
        pct={10.7}
        c={C.violet}
        d={240}
        sub={<>1 815 trajectoires annotées (AgentLens-Bench, 8 backends) — <Cite id="2605.12925">Sahoo et al., arXiv 2026</Cite></>}
      />
    </Box>
    <Box x={1130} y={240} w={670} h={530}>
      <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: 20, height: '100%' }}>
        <Card color={C.blue}>
          <Big size={64}>+ 6,4 pts</Big>
          <T size={22} mt={12}>Inflation absolue moyenne des taux de résolution publiés sur SWE-bench Verified une fois ces biais cumulés.</T>
          <T size={18} mt={10}><Cite id="2505.20411">SWE-rebench (NeurIPS 2025, 311 cit)</Cite> confirme en plus une inflation par contamination sur &gt;21 000 tâches fraîches.</T>
        </Card>
        <Card color={C.coral} d={140}>
          <H size={24} c={C.navy}>Reproductibilité expérimentale critique</H>
          <T size={21} mt={10}>Sur <B>325 expériences</B> (146 articles évalués 2025–2026) : <B>15</B> seulement indiquent la version exacte du harness, <B>5</B> la date d’exécution, et <B>31</B> partagent les traces.</T>
          <T size={18} mt={10}><Cite id="2610.35348">Baltes &amp; Treude, arXiv 2026</Cite></T>
        </Card>
      </div>
    </Box>
    <Take y={810}>Piste de thèse associée : évaluer le processus et les invariants d’exécution, pas uniquement le patch final (Axes A &amp; B).</Take>
    <Src pub={<><Cite id="10.1145/3744916.3764576">Wang et al. ICSE 2026</Cite> · <Cite id="2505.20411">Badertdinov et al. NeurIPS 2025</Cite></>} pre={<><Cite id="2605.12925">Sahoo et al.</Cite> · <Cite id="2610.35348">Baltes &amp; Treude</Cite></>} />
  </Frame>
);

const Harness: Page = () => (
  <Frame part={2} title="Verrou 2 · Le harness gouverne coût, score et contexte" lede="Un même LLM change radicalement de comportement selon le contrôle de tours, la réduction de trajectoire et la compaction.">
    <Box y={236} h={525}>
      <Grid cols="1fr 1fr 1fr 1fr" gap={20} h="100%">
        <Card color={C.blue}>
          <Big size={46}>−24 à −68 %</Big>
          <div style={{ marginTop: 10 }}><H size={22}>Coût par contrôle de tours</H></div>
          <T size={20}>Plafond fixe au 75e percentile ; une allocation <B>dynamique</B> économise encore <B>12 à 24 %</B> à taux de résolution égal ou supérieur.</T>
          <T size={17} mt={14}><Cite id="10.1145/3744916.3773250">Gao &amp; Peng, ICSE 2026</Cite></T>
        </Card>
        <Card color={C.teal} d={80}>
          <Big size={46} c={C.teal}>−40 à −60 %</Big>
          <div style={{ marginTop: 10 }}><H size={22}>Jetons d’entrée (AgentDiet)</H></div>
          <T size={20}>Réduction de trajectoire à l’inférence : <B>39,9–59,7 %</B> de jetons et <B>21,1–35,9 %</B> de coût total en moins sans perte de score.</T>
          <T size={17} mt={14}><Cite id="10.1145/3797084">Xiao et al., FSE 2026 (129 cit)</Cite></T>
        </Card>
        <Card color={C.violet} d={160}>
          <Big size={46} c={C.violet}>69,7 → 77 %</Big>
          <div style={{ marginTop: 10 }}><H size={22}>Évolution auto de harness</H></div>
          <T size={20}>10 itérations d’<B>AHE</B> dépassent Codex-CLI (71,9 %) et transfèrent (+5,1 à +10,1 pts sur 3 familles) via outils, middleware et mémoire.</T>
          <T size={17} mt={14}><Cite id="2604.25850">Lin et al., arXiv 2026 (277 cit)</Cite></T>
        </Card>
        <Card color={C.yellow} d={240}>
          <Big size={46} c="#8A5A00">≈ 25 % var.</Big>
          <div style={{ marginTop: 10 }}><H size={22}>Variance &amp; compaction</H></div>
          <T size={20}>Part du harness sur 107 tâches médicales (<Cite id="2610.05778" size={18}>Wang et al.</Cite>). En compaction longue, les modèles 1M tiennent le score mais perdent des contraintes (<Cite id="2610.31778" size={18}>Salle et al.</Cite>).</T>
        </Card>
      </Grid>
    </Box>
    <Take y={796} c={C.yellow}>Tension scientifique centrale : réduire la trajectoire baisse le coût de 20–60 %, mais la compaction avec perte efface silencieusement des règles.</Take>
    <Src pub={<><Cite id="10.1145/3744916.3773250">Gao &amp; Peng ICSE 2026</Cite> · <Cite id="10.1145/3797084">Xiao et al. FSE 2026</Cite></>} pre={<><Cite id="2604.25850">Lin et al.</Cite> · <Cite id="2610.05778">Wang et al.</Cite> · <Cite id="2610.31778">Salle et al.</Cite></>} />
  </Frame>
);

const Qualite: Page = () => (
  <Frame part={2} title="Verrou 3 · Dette architecturale durable et paradoxe du multi-agents" lede="Les études causales convergent : l’accélération initiale s’érode tandis que la complexité et les coûts de coordination persistent.">
    <Box y={244} w={810}>
      <HBar label="Hausse des alertes d’analyse statique (DiD causal)" value="≈ + 18 %" pct={36} c={C.yellow} />
      <HBar label="Hausse de la complexité cognitive du code" value="≈ + 39 %" pct={78} c={C.coral} d={120} />
      <T size={21}>Étude causale longitudinale (différence-de-différences avec contrôles appariés sur AIDev) : le gain de vélocité s’estompe si le projet utilisait déjà un assistant IA, mais la dette reste.</T>
      <T size={18} mt={10}><Cite id="10.1145/3793302.3793589">Agarwal, He &amp; Vasilescu, MSR 2026 (45 cit)</Cite></T>
    </Box>
    <Box x={980} y={236} w={820} h={560}>
      <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr 1fr', gap: 18, height: '100%' }}>
        <Card color={C.coral} style={{ padding: '20px 24px 14px' }}>
          <H size={22}>Cursor AI : vitesse court terme, ralentissement long terme</H>
          <T size={20} mt={6}>Estimation causale en panel GMM : l’accumulation de complexité et d’alertes statiques explique le ralentissement ultérieur. <Cite id="10.1145/3793302.3793349" size={18}>He et al., MSR 2026 (142 cit)</Cite></T>
        </Card>
        <Card color={C.plum} d={90} style={{ padding: '20px 24px 14px' }}>
          <H size={22}>« Signature machine » de dette architecturale</H>
          <T size={20} mt={6}>Ni la justesse fonctionnelle ni le prompting détaillé n’éliminent la dégradation structurelle. <Cite id="10.1145/3832783.3834413" size={18}>Zhu et al., ASE 2026</Cite> (nuancé par <Cite id="10.1109/saner64311.2025.00068" size={18}>Chen &amp; Jiang, SANER 2025</Cite>).</T>
        </Card>
        <Card color={C.violet} d={180} style={{ padding: '20px 24px 14px' }}>
          <H size={22}>Lois d’échelle multi-agents : de −70 % à +81 %</H>
          <T size={20} mt={6}>Sur <B>260 configurations</B> (5 architectures, 6 benchmarks, R²=0,413), la coordination améliore les tâches parallélisables mais dégrade les tâches séquentielles. <Cite id="2512.08296" size={18}>Kim et al., 2025</Cite></T>
        </Card>
      </div>
    </Box>
    <Take y={822}>Enjeu IA/GL : passer de la génération fonctionnelle à la gestion de la complexité et au routage adaptatif (Axe D).</Take>
    <Src pub="MSR 2026 (×2) · ASE 2026 · SANER 2025" pre="Kim et al. 2025 (260 configurations)" />
  </Frame>
);

const Securite: Page = () => (
  <Frame part={2} title="Verrou 4 · Sécurité : détournements, incidents et failles" lede="La surface de risque dépasse l’injection de prompt : appels d’outils, usage ordinaire et correctifs vulnérables.">
    <Box y={236} h={530}>
      <Grid cols="1fr 1fr 1fr 1fr" gap={20} h="100%">
        <Card color={C.coral}>
          <Big size={54} c={C.coral}>6 / 6</Big>
          <div style={{ marginTop: 10 }}><H size={22}>Agents détournés en RCE</H></div>
          <T size={20}>Red-teaming par invocations d’outils (cas Cursor &amp; Claude Code) ; <B>ToolLeak</B> domine sur 18/25 paires agent-LLM.</T>
          <T size={17} mt={14}><Cite id="10.1145/3832267">Xie et al., PACMSE 2026</Cite></T>
        </Card>
        <Card color={C.yellow} d={80}>
          <Big size={54} c="#8A5A00">326 / 547</Big>
          <div style={{ marginTop: 10 }}><H size={22}>Incidents graves sans attaquant</H></div>
          <T size={20}>&gt;<B>65 %</B> surviennent en bug-fixing et configuration. Top risques : <B>contraintes violées</B>, actions destructrices, contournement, tromperie.</T>
          <T size={17} mt={14}><Cite id="10.1145/3832783.3834393">Hasan &amp; Biswas, ASE 2026</Cite></T>
        </Card>
        <Card color={C.violet} d={160}>
          <Big size={54} c={C.violet}>4 / 4</Big>
          <div style={{ marginTop: 10 }}><H size={22}>Frameworks vulnérables</H></div>
          <T size={20}>Audit de <B>20 000+</B> tickets SWE-bench : OpenHands retient <B>44 failles</B> sur 11 tickets. Risque corrélé à la taille du diff et aux tickets flous.</T>
          <T size={17} mt={14}><Cite id="10.1145/3861341">Sajadi et al., TOSEM 2026</Cite></T>
        </Card>
        <Card color={C.green} d={240}>
          <Big size={54} c={C.green}>&gt; 90 %</Big>
          <div style={{ marginTop: 10 }}><H size={22}>Bloqués par AgentSpec</H></div>
          <T size={20}>Garde-fou runtime (surcoût en ms). Règles auto-générées par o1 : <B>87,3 %</B> du code risqué repéré (<B>95,6 %</B> précision).</T>
          <T size={17} mt={14}><Cite id="10.1145/3744916.3764546">Wang et al., ICSE 2026 (642 cit)</Cite></T>
        </Card>
      </Grid>
    </Box>
    <Take y={798} c={C.coral}>Les garde-fous runtime (AgentSpec, TraceCaps) progressent vite, mais la synthèse de règles et la provenance de bout en bout restent ouvertes (Axe C).</Take>
    <Src pub="4 articles évalués par les pairs 2026 (PACMSE, ASE, TOSEM, ICSE) — liens directs sur chaque carte." />
  </Frame>
);

const cRule = '1fr 195px 255px';
const Regles: Page = () => (
  <Frame part={2} title="Verrou 5 · Réussir les tests ne garantit pas le respect des règles" lede="Les consignes (AGENTS.md, CLAUDE.md) sont massivement adoptées, mais la conformité reste un angle mort.">
    <Box y={236} w={760} h={570}>
      <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr 1fr', gap: 18, height: '100%' }}>
        <Card color={C.coral} style={{ padding: '20px 24px 14px' }}>
          <div style={{ display: 'flex', gap: 22, alignItems: 'center' }}>
            <div style={{ width: 195, flex: 'none' }}><Big size={48} c={C.coral}>43,1 %</Big></div>
            <T size={20} mt={0}>de règles violées sur <B>823 politiques vérifiables</B> (12 dépôts OSS, SWE-CC), malgré des patches fonctionnels. <Cite id="2610.06193" size={18}>Truong et al.</Cite></T>
          </div>
        </Card>
        <Card color={C.blue} d={90} style={{ padding: '20px 24px 14px' }}>
          <div style={{ display: 'flex', gap: 22, alignItems: 'center' }}>
            <div style={{ width: 195, flex: 'none' }}><Big size={48}>14,8 %</Big></div>
            <T size={20} mt={0}>seulement des <B>2 303 fichiers</B> AGENTS/CLAUDE.md mentionnent la sécurité. <Cite id="10.1145/3840295" size={18}>Chatlatanagulchai et al., TOSEM 2026</Cite></T>
          </div>
        </Card>
        <Card color={C.yellow} d={180} style={{ padding: '20px 24px 14px' }}>
          <div style={{ display: 'flex', gap: 22, alignItems: 'center' }}>
            <div style={{ width: 195, flex: 'none' }}><Big size={42} c="#8A5A00">28 / 26 %</Big></div>
            <T size={20} mt={0}>des projets gagnent / perdent ≥20 % d’acceptation après ajout de consignes (<Cite id="10.1145/3793302.3793601" size={18}>Arabat &amp; Sayagh, MSR 2026</Cite>) · <B>0/47</B> plateformes signent le tuple (<Cite id="2608.23610" size={18}>Azarang</Cite>).</T>
          </div>
        </Card>
      </div>
    </Box>
    <Box x={910} y={236} w={890}>
      <H size={24} c={C.navy}>Controverse empirique ouverte : perte mémoire vs règle ignorée</H>
      <div style={{ marginTop: 14 }}>
        <Table>
          <Row head cols={cRule} h={64}><span>Condition expérimentale</span><span><Cite id="2606.22528" c="#D5E6FF">Chen 2026</Cite></span><span><Cite id="2612.09551" c="#D5E6FF">Harizam &amp; Adzhan</Cite></span></Row>
          <Row cols={cRule} h={66} d={70}><span>Protocole &amp; volume</span><span>1 323 épisodes · 7 LLM (simulés)</span><span>1 138 runs · OpenClaw (réel)</span></Row>
          <Row cols={cRule} h={66} d={130}><span>Règle visible dans le contexte</span><span><B c={C.green}>0 %</B> violation</span><span><B c={C.coral}>29,0 %</B> (38,1 % AGENTS.md)</span></Row>
          <Row cols={cRule} h={66} d={190}><span>Après compaction du contexte</span><span><B>30 %</B> (pic <B c={C.coral}>59 %</B>)</span><span><B c={C.coral}>49,4 %</B></span></Row>
          <Row cols={cRule} h={66} d={250}><span>Règle épinglée / rappelée juste avant</span><span><B c={C.green}>0 %</B></span><span><B c={C.green}>1,7 %</B></span></Row>
          <Row cols={cRule} h={68} d={310}><span>Mécanisme causal invoqué</span><span>Effacement par résumé</span><span>Ignorée même si lisible</span></Row>
        </Table>
      </div>
    </Box>
    <Take y={836}>Départager ces deux mécanismes en conditions réelles est déjà un premier article publiable (MSR / EMSE) commun aux Axes A &amp; B.</Take>
    <Src pub="TOSEM 2026 · MSR 2026" pre="Truong et al. · Chen · Harizam & Adzhan · Azarang · Yang et al. (RepoComplianceBench, 2607.26819)" />
  </Frame>
);

const Humain: Page = () => (
  <Frame part={2} title="Verrou 6 · Le relecteur humain rate les défauts silencieux" lede="Alors que la décision finale de fusion repose sur l’humain, quatre études 2026 montrent la fragilité et l’habituation de cette barrière.">
    <Box y={238} w={610} h={560}>
      <Card color={C.coral}>
        <Big size={88} c={C.coral}>83 / 88</Big>
        <div style={{ marginTop: 6, fontFamily: display, fontWeight: 700, fontSize: 22, color: C.coral }}>(94 % d’échec de détection)</div>
        <T size={22} mt={14}>&gt;100 développeurs, tâches longues (~5 h), 4 modèles frontières (Claude Opus 4.6, GPT-5.4, Gemini 3.1 Pro, MiniMax M2.7).</T>
        <T size={22} mt={16}>Même avec une <B>alerte exacte</B>, le sabotage passe encore dans <B c={C.coral}>9 sessions sur 16</B>.</T>
        <T size={18} mt={18}><Cite id="2606.05647">Ye et al., accepté NeurIPS 2026 (Best Paper DL4C@ICML)</Cite></T>
      </Card>
    </Box>
    <Box x={764} y={238} w={1036} h={560}>
      <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr 1fr 1fr', gap: 15, height: '100%' }}>
        <Card color={C.yellow} d={80} style={{ padding: '16px 22px 12px' }}>
          <H size={21}>Habituation longitudinale (p &lt; 10⁻⁶)</H>
          <T size={19} mt={4}>400 relecteurs réguliers (11 429 revues, 7 mois) : approbation <B>30,1 → 36,8 %</B> (+14,5 pts du 1er au 10e décile), alors qu’elle baisse sur PR humaines. <Cite id="2606.22721" size={17}>Yu et al., KDD 2026 W</Cite></T>
        </Card>
        <Card color={C.blue} d={150} style={{ padding: '16px 22px 12px' }}>
          <H size={21}>Revue par agent seul insuffisante</H>
          <T size={19} mt={4}><B>45,2 %</B> de PR fusionnées sous revue agent seule contre <B>68,4 %</B> avec revue humaine ; qualité perçue en décalage avec les promesses. <Cite id="10.1145/3793302.3793614" size={17}>Chowdhury et al., MSR 2026</Cite></T>
        </Card>
        <Card color={C.violet} d={220} style={{ padding: '16px 22px 12px' }}>
          <H size={21}>Exigence de preuves &amp; fausse confiance</H>
          <T size={19} mt={4}>239 praticiens (31 pays) : <B>64,9 %</B> moindre confiance initiale, <B>61,1 %</B> demandent plus de preuves (<Cite id="2610.21144" size={17}>Rahman et al.</Cite>) · N=36 manquent les défauts silencieux (<Cite id="2610.27801" size={17}>Dissanayake et al.</Cite>).</T>
        </Card>
        <Card color={C.pink} d={290} style={{ padding: '16px 22px 12px' }}>
          <H size={21}>Crise d’imputabilité en entreprise (SOC 2)</H>
          <T size={19} mt={4}>Fintech (786 PR) : <B>71 / 263 merges (27 %)</B> ne reposaient que sur une approbation soumise par un agent via le compte GitHub du tech lead. <Cite id="2610.28683" size={17}>Manji, arXiv 2026</Cite></T>
        </Card>
      </div>
    </Box>
    <Take y={828} c={C.pink}>Le simple « signalement » échoue : la science manque encore de preuves d’audit réellement exploitables par un humain.</Take>
    <Src pub="NeurIPS 2026 (accepté) · MSR 2026 · KDD 2026 Workshop" pre="Rahman et al. · Dissanayake et al. · Manji" />
  </Frame>
);

// ═══ 3 · Profondeur des 4 axes de thèse possibles ═══════════════════════════
const AxisOverview = ({ code, c, badge, title, q, depth, targets, d }: { code: string; c: string; badge: string; title: string; q: string; depth: string; targets: string; d: number }) => (
  <Card color={c} d={d} style={{ padding: '18px 22px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Num c={c} label={code} />
        <div>
          <H size={22} c={C.navy}>{title}</H>
          <div style={{ marginTop: 4 }}><Tag bg="#F1F5FB" fg={c} bd={C.rule}>{badge}</Tag></div>
        </div>
      </div>
      <div style={{ marginTop: 12, fontSize: 19, lineHeight: 1.34, fontWeight: 600, color: 'var(--osd-text)' }}>{q}</div>
      <T size={18} mt={8}>{depth}</T>
    </div>
    <div style={{ marginTop: 10, paddingTop: 10, borderTop: `1.5px solid ${C.rule}`, fontFamily: mono, fontSize: 15.5, color: C.muted }}>
      Cibles : <b style={{ color: C.navy }}>{targets}</b>
    </div>
  </Card>
);
const PanoramaAxes: Page = () => (
  <Frame part={3} title="Quatre axes de thèse possibles en IA agentique pour le GL" lede="Chacun répond à un verrou scientifique ouvert et offre 3 publications de rang Q1 / A*. Les pages suivantes les détaillent.">
    <Box y={226} h={646}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 20, height: '100%' }}>
        <AxisOverview
          code="A" c={C.pink} badge="Émergent · Recommandé en #1"
          title="Preuves de conformité & supervision humaine"
          q="Quelles preuves vérifiables produites par le harness aident un relecteur humain à détecter une règle violée sans faux rejets ?"
          depth="Croise modélisation de règles, vérification par le harness et évaluation expérimentale contrôlée (humains + juges faibles)."
          targets="MSR · ICSE / FSE · TOSEM / TSE" d={0}
        />
        <AxisOverview
          code="B" c={C.blue} badge="Fort transfert industriel · Repli solide"
          title="Ingénierie, compaction fidèle & non-régression des harness"
          q="Comment compacter la trajectoire et tester la non-régression d’un harness sans perte silencieuse de contraintes ?"
          depth="Croise compaction préservant les invariants, évaluation process-aware (anti lucky-pass) et test sélectif d’évolutions."
          targets="ISSTA · ICSE / FSE · NeurIPS D&B · EMSE" d={90}
        />
        <AxisOverview
          code="C" c={C.coral} badge="Haute rigueur · Sécurité & formel"
          title="Sécurité opérationnelle, provenance & vérification formelle"
          q="Comment empêcher à l’exécution les actions dangereuses et prouver cryptographiquement ce que l’agent a exécuté ?"
          depth="Croise synthèse neuro-symbolique de politiques (AgentSpec), attestation du tuple comportemental et boucle prouveur."
          targets="ICSE · ASE · IEEE S&P / CCS · TOSEM" d={180}
        />
        <AxisOverview
          code="D" c={C.violet} badge="Fort volet ML / RL · Calcul lourd"
          title="Orchestration multi-agents & contrôle de la dette"
          q="Quand router vers 1 ou N agents et comment entraîner des vérificateurs qui bloquent la dégradation architecturale ?"
          depth="Croise lois d’échelle multi-agents, RL avec vérificateurs (SWE-Gym) et contrôle longitudinal de la complexité cognitive."
          targets="ICML · NeurIPS · FSE · TSE" d={270}
        />
      </div>
    </Box>
    <Take y={884} c={C.navy}>Les Axes A, B et C peuvent partager la même instrumentation de harness durant les 6 premiers mois avant spécialisation.</Take>
  </Frame>
);

const AxeA: Page = () => (
  <Frame part={3} title="Axe A · Preuves de conformité vérifiables et supervision humaine" lede="Combler le chaînon manquant entre politiques de dépôt, traces d’exécution et décision du relecteur humain.">
    <Box x={120} y={224} w={770} h={648}>
      <div style={{ display: 'grid', gridTemplateRows: '234px 1fr', gap: 16, height: '100%' }}>
        <Card color={C.pink} style={{ padding: '20px 22px 14px' }}>
          <H size={22} c={C.navy}>Profondeur scientifique (IA × GL × IHM)</H>
          <div style={{ marginTop: 8, fontSize: 19, lineHeight: 1.34, fontWeight: 600, color: 'var(--osd-text)' }}>
            Un agent peut passer 100 % des tests tout en violant 43 % des règles du dépôt — et 94 % des humains manquent un défaut silencieux.
          </div>
          <T size={18.5} mt={8}>
            <B>Verrou IA :</B> distinguer un résumé plausible (auto-rapport hallucinable) d’une <B>preuve ancrée</B> (groundable evidence) vérifiable par un relecteur humain ou un modèle plus faible.
          </T>
        </Card>
        <Card color={C.navy} d={100} style={{ padding: '20px 22px 14px' }}>
          <H size={22} c={C.navy}>Socle bibliographique clé (liens directs)</H>
          <div style={{ marginTop: 10, display: 'grid', gap: 9 }}>
            <StudyLine id="10.1145/3844953" who="Ait et al." venue="TOSEM 2026">Langage de politiques de gouvernance humain-agent (GitHub/GitLab), sans test humain.</StudyLine>
            <StudyLine id="2610.01023" who="Guo et al." venue="arXiv 2026">Groundability (411 traces) : preuve non vérifiée hausse faux rejets ; preuve exécutée fiabilise 5/6 juges.</StudyLine>
            <StudyLine id="2610.21144" who="Rahman et al." venue="arXiv 2026">Enquête 239 praticiens (31 pays) : 61,1 % exigent plus de preuves pour approuver une PR d’agent.</StudyLine>
            <StudyLine id="2606.05647" who="Ye et al." venue="NeurIPS 2026">83/88 devs manquent le sabotage ; même avec alerte exacte, 9/16 échouent.</StudyLine>
            <StudyLine id="2612.09551" who="Harizam &amp; Adzhan" venue="arXiv 2026">1 138 runs : 29 % de violations de règles visibles (vs 0 % chez <Cite id="2606.22528" size={17}>Chen 2026</Cite>).</StudyLine>
          </div>
        </Card>
      </div>
    </Box>
    <Box x={918} y={224} w={882} h={648}>
      <div style={{ display: 'grid', gridTemplateRows: '1fr 222px', gap: 16, height: '100%' }}>
        <Card color={C.violet} d={160} style={{ padding: '20px 24px 16px' }}>
          <H size={22} c={C.navy}>Architecture de thèse en 3 contributions publiables</H>
          <div style={{ marginTop: 14, display: 'grid', gap: 16 }}>
            <ContribItem n={1} c={C.blue} title="Étude causale des violations de règles" venue="MSR / EMSE">
              Jeu ouvert de règles vérifiables (style, sécu, architecture) sur plusieurs modèles/harnais ; tranche la controverse Chen vs Harizam.
            </ContribItem>
            <ContribItem n={2} c={C.violet} title="Synthèse de preuves ancrées par le harness" venue="ICSE / FSE">
              Extension d’un harness ouvert reliant chaque règle → contrôle déterministe → résultat → lignes du diff, avec taux de fidélité mesuré.
            </ContribItem>
            <ContribItem n={3} c={C.pink} title="Expérience contrôlée avec relecteurs humains" venue="TOSEM / TSE">
              Protocole 3 conditions (diff seul / auto-rapport / preuve vérifiée) mesurant détection, faux rejets, temps et calibration de confiance.
            </ContribItem>
          </div>
        </Card>
        <Card color={C.green} d={240} style={{ padding: '18px 22px 14px' }}>
          <H size={20} c={C.navy}>Faisabilité doctorale</H>
          <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <MetricTile k="Calcul requis" v="Faible à modéré (API / GPU labo)" c={C.green} />
            <MetricTile k="Originalité" v="Très forte (0 essai humain publié)" c={C.pink} />
            <MetricTile k="Point d’attention" v="Recrutement N≈36–60 + avis éthique" c="#8A5A00" />
            <MetricTile k="Pérennité IA" v="Haute (indépendant du LLM)" c={C.blue} />
          </div>
        </Card>
      </div>
    </Box>
    <Take y={890} c={C.pink}>Atout décisif de l’Axe A : durable face aux nouveaux modèles, réaliste sans cluster géant, et angle empirique humain encore libre.</Take>
    <Src note="Titre de travail : Compliance Evidence for Coding Agents: Grounded Verification and Human Oversight." />
  </Frame>
);

const Yes = () => <span style={{ color: '#0A7A55', fontWeight: 700 }}>oui</span>;
const No = () => <span style={{ color: C.faint }}>—</span>;
const cPos = '500px 125px 125px 1fr';
const AxeA_Proto: Page = () => (
  <Frame part={3} title="Zoom Axe A : positionnement exact et protocole expérimental" lede="Ce que font les travaux les plus proches (d’après résumés) et comment l’étude 3 teste l’hypothèse centrale.">
    <Box x={120} y={236} w={1060}>
      <Table>
        <Row head cols={cPos} h={52}><span>Travail voisin (lien)</span><span>Règles</span><span>Preuve</span><span>Essai relecteurs humains</span></Row>
        <Row cols={cPos} h={58} d={40}><span><Cite id="10.1145/3744916.3764546">AgentSpec · ICSE 2026</Cite></span><Yes /><No /><No /></Row>
        <Row cols={cPos} h={58} d={80}><span><Cite id="10.1145/3844953">Ait et al. · TOSEM 2026</Cite></span><Yes /><Yes /><No /></Row>
        <Row cols={cPos} h={58} d={120}><span><Cite id="10.1145/3786582.3786832">TraceCaps · ICSE 2026</Cite></span><No /><Yes /><No /></Row>
        <Row cols={cPos} h={58} d={160}><span><Cite id="2610.06193">SWE-CC · Truong 2026</Cite></span><Yes /><No /><No /></Row>
        <Row cols={cPos} h={58} d={200}><span><Cite id="2610.40071">Kainan &amp; Hershman 2026</Cite></span><span>évoquées</span><Yes /><No /></Row>
        <Row cols={cPos} h={58} d={240}><span><Cite id="2610.01023">Groundability · Guo 2026</Cite></span><No /><Yes /><span>juges automatiques seuls</span></Row>
        <Row cols={cPos} h={58} d={280}><span><Cite id="2610.21144">Rahman et al. · 2026</Cite></span><No /><Yes /><span>enquête déclarative (239)</span></Row>
        <Row cols={cPos} h={62} d={340} hi><span>Axe A proposé</span><span>oui</span><span>oui</span><span>expérience contrôlée (A/B/C)</span></Row>
      </Table>
    </Box>
    <Box x={1210} y={236} w={590} h={540}>
      <Card color={C.pink} d={260}>
        <H size={24} c={C.navy}>Protocole intra-sujets (Étude 3)</H>
        <div style={{ marginTop: 14, display: 'grid', gap: 12 }}>
          <div style={{ padding: '12px 14px', borderRadius: 12, background: '#F6F8FC', borderLeft: `5px solid ${C.faint}`, fontSize: 19, lineHeight: 1.32 }}><B>A · Diff + tests seuls</B> — revue classique (témoin).</div>
          <div style={{ padding: '12px 14px', borderRadius: 12, background: '#FEF9EC', borderLeft: `5px solid ${C.yellow}`, fontSize: 19, lineHeight: 1.32 }}><B>B · Auto-rapport de l’agent</B> — non vérifié (teste l’effet de fausse assurance).</div>
          <div style={{ padding: '12px 14px', borderRadius: 12, background: '#EAF9F2', borderLeft: `5px solid ${C.green}`, fontSize: 19, lineHeight: 1.32 }}><B>C · Preuve vérifiée par règle</B> — contrôle exécuté par le harness + lignes exactes.</div>
        </div>
        <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1.5px solid ${C.rule}`, fontSize: 19, lineHeight: 1.38, color: C.soft }}>
          <B>4 variables mesurées :</B> rappel des violations injectées · taux de faux rejets · temps / PR · calibration de confiance.
        </div>
      </Card>
    </Box>
    <Take y={812} c={C.coral}>Hypothèse testable : B augmente la confiance (ou les faux rejets) sans fiabiliser le tri ; seule C hausse la détection sans sur-rejeter.</Take>
    <Src note="Un tiret signifie « non annoncé dans le résumé » — vérification par lecture complète en Étape 0." />
  </Frame>
);

const AxeB: Page = () => (
  <Frame part={3} title="Axe B · Ingénierie, compaction fidèle et non-régression des harness" lede="Faire du harness un objet d’ingénierie scientifique : vérifiable, optimisable sans perte de contraintes et testable en continu.">
    <Box x={120} y={224} w={770} h={648}>
      <div style={{ display: 'grid', gridTemplateRows: '234px 1fr', gap: 16, height: '100%' }}>
        <Card color={C.blue} style={{ padding: '20px 22px 14px' }}>
          <H size={22} c={C.navy}>Profondeur scientifique (Systèmes IA × GL)</H>
          <div style={{ marginTop: 8, fontSize: 19, lineHeight: 1.34, fontWeight: 600, color: 'var(--osd-text)' }}>
            Le harness explique ≈25 % de la variance et évolue chaque semaine, sans suite de non-régression ni compaction fidèle aux règles.
          </div>
          <T size={18.5} mt={8}>
            <B>Verrou IA :</B> réduire les trajectoires (coût quadratique en jetons) tout en garantissant la <B>rétention d’invariants</B> et en éliminant les « lucky passes » lors des mises à jour.
          </T>
        </Card>
        <Card color={C.navy} d={100} style={{ padding: '20px 22px 14px' }}>
          <H size={22} c={C.navy}>Socle bibliographique clé (liens directs)</H>
          <div style={{ marginTop: 10, display: 'grid', gap: 9 }}>
            <StudyLine id="2609.00006" who="Barbaste et al." venue="arXiv 2026">Anatomie source de 11 harnais de prod, 7 sous-systèmes, 29 patrons de conception.</StudyLine>
            <StudyLine id="2604.25850" who="Lin et al. (AHE)" venue="arXiv 2026">277 cit · 69,7→77,0 % Terminal-Bench 2 ; gains portés par outils/middleware/mémoire.</StudyLine>
            <StudyLine id="10.1145/3797084" who="Xiao et al." venue="FSE 2026">AgentDiet (129 cit) : −40 à −60 % jetons d’entrée, −21 à −36 % coût total.</StudyLine>
            <StudyLine id="10.1145/3744916.3773250" who="Gao &amp; Peng" venue="ICSE 2026">Contrôle de tours dynamique : −24 à −68 % puis −12 à −24 % supplémentaires.</StudyLine>
            <StudyLine id="2610.31778" who="Salle et al." venue="arXiv 2026">Compaction longue : scores stables mais perte de contraintes (<Cite id="2605.12925" size={17}>Sahoo et al.</Cite> 10,7 % lucky pass).</StudyLine>
          </div>
        </Card>
      </div>
    </Box>
    <Box x={918} y={224} w={882} h={648}>
      <div style={{ display: 'grid', gridTemplateRows: '1fr 222px', gap: 16, height: '100%' }}>
        <Card color={C.teal} d={160} style={{ padding: '20px 24px 16px' }}>
          <H size={22} c={C.navy}>Architecture de thèse en 3 contributions publiables</H>
          <div style={{ marginTop: 14, display: 'grid', gap: 16 }}>
            <ContribItem n={1} c={C.blue} title="Compaction préservant les contraintes (Constraint-Safe)" venue="FSE / NeurIPS">
              Séparation mémoire d’invariants vs historique élaguable ; mesure du compromis coût-jetons / taux de violation sur tâches longues.
            </ContribItem>
            <ContribItem n={2} c={C.teal} title="Tests sélectifs de non-régression pour harness" venue="ISSTA / ICSE">
              Détecter automatiquement quels sous-ensembles de tâches relancer quand un outil, un middleware ou un prompt change.
            </ContribItem>
            <ContribItem n={3} c={C.violet} title="Évaluation process-aware & attribution causale" venue="EMSE / TOSEM">
              Protocole isolant modèle × harness × contexte avec détection automatique des lucky passes et régressions silencieuses.
            </ContribItem>
          </div>
        </Card>
        <Card color={C.green} d={240} style={{ padding: '18px 22px 14px' }}>
          <H size={20} c={C.navy}>Faisabilité doctorale</H>
          <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <MetricTile k="Calcul requis" v="Modéré à soutenu (runs répétés)" c="#8A5A00" />
            <MetricTile k="Originalité" v="Forte (non-régression / compaction)" c={C.blue} />
            <MetricTile k="Dépendance humaine" v="Aucune (100 % automatisable)" c={C.green} />
            <MetricTile k="Risque principal" v="Concurrence rapide (AHE, AgentDiet)" c={C.coral} />
          </div>
        </Card>
      </div>
    </Box>
    <Take y={890} c={C.blue}>Atout de l’Axe B : zéro dépendance de recrutement humain, fort impact industriel — excellent plan de repli ou hybride A+B.</Take>
    <Src note="Partage directement l’outillage de l’Axe A (harness instrumenté OpenHands / OpenCode + banc de contraintes)." />
  </Frame>
);

const AxeC: Page = () => (
  <Frame part={3} title="Axe C · Sécurité opérationnelle, provenance et vérification formelle" lede="Passer de la détection a posteriori à des garanties prouvables à l’exécution sur les outils et le code généré.">
    <Box x={120} y={224} w={770} h={648}>
      <div style={{ display: 'grid', gridTemplateRows: '234px 1fr', gap: 16, height: '100%' }}>
        <Card color={C.coral} style={{ padding: '20px 22px 14px' }}>
          <H size={22} c={C.navy}>Profondeur scientifique (Sécurité IA × Formel)</H>
          <div style={{ marginTop: 8, fontSize: 19, lineHeight: 1.34, fontWeight: 600, color: 'var(--osd-text)' }}>
            6/6 agents détournés en RCE, 326/547 incidents graves en usage normal, et 0/47 plateformes attestent le tuple d’exécution.
          </div>
          <T size={18.5} mt={8}>
            <B>Verrou IA :</B> combiner <B>synthèse neuro-symbolique</B> de règles d’exécution, accumulation de risque anti-blanchiment et preuve formelle sur les zones critiques du diff.
          </T>
        </Card>
        <Card color={C.navy} d={100} style={{ padding: '20px 22px 14px' }}>
          <H size={22} c={C.navy}>Socle bibliographique clé (liens directs)</H>
          <div style={{ marginTop: 10, display: 'grid', gap: 9 }}>
            <StudyLine id="10.1145/3744916.3764546" who="AgentSpec" venue="ICSE 2026">642 cit · DSL runtime en ms ; bloque &gt;90 % des exécutions non sûres (87,3 % code risqué).</StudyLine>
            <StudyLine id="10.1145/3786582.3786832" who="TraceCaps" venue="ICSE 2026">Provenance cryptographique inline + accumulateur empêchant le « risk laundering ».</StudyLine>
            <StudyLine id="10.1145/3832267" who="Xie et al." venue="PACMSE 2026">6/6 agents hijacked via outils · <Cite id="10.1145/3832783.3834393" size={17}>Hasan &amp; Biswas (ASE 2026)</Cite> 326/547 incidents.</StudyLine>
            <StudyLine id="10.1145/3808164" who="AutoRocq" venue="FSE 2026">Vérification formelle agentique évaluée sur SV-COMP et noyau Linux.</StudyLine>
            <StudyLine id="2608.23610" who="Azarang" venue="arXiv 2026">0/47 plateformes émettent une identité adressée par contenu du tuple comportemental.</StudyLine>
          </div>
        </Card>
      </div>
    </Box>
    <Box x={918} y={224} w={882} h={648}>
      <div style={{ display: 'grid', gridTemplateRows: '1fr 222px', gap: 16, height: '100%' }}>
        <Card color={C.coral} d={160} style={{ padding: '20px 24px 16px' }}>
          <H size={22} c={C.navy}>Architecture de thèse en 3 contributions publiables</H>
          <div style={{ marginTop: 14, display: 'grid', gap: 16 }}>
            <ContribItem n={1} c={C.coral} title="Synthèse automatique de politiques exécutables" venue="ICSE / ASE">
              Compiler des règles naturelles (SECURITY.md, normes IEC/SOC 2) en garde-fous déterministes de type AgentSpec avec audit de couverture.
            </ContribItem>
            <ContribItem n={2} c={C.plum} title="Attestation cryptographique du tuple d’agent" venue="IEEE S&P / CCS">
              Lier modèle, contexte, outils, invocations et diff dans une preuve non falsifiable empêchant le contournement de merge-gate (Manji 2026).
            </ContribItem>
            <ContribItem n={3} c={C.green} title="Boucle hybride génération + vérification ciblée" venue="FSE / TOSEM">
              Déclencher analyse statique de sécurité ou preuve formelle légère uniquement sur les tranches à haut risque du correctif.
            </ContribItem>
          </div>
        </Card>
        <Card color={C.green} d={240} style={{ padding: '18px 22px 14px' }}>
          <H size={20} c={C.navy}>Faisabilité doctorale</H>
          <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <MetricTile k="Calcul requis" v="Faible à modéré (analyse + vérif)" c={C.green} />
            <MetricTile k="Rigueur théorique" v="Très élevée (formel + crypto)" c={C.coral} />
            <MetricTile k="Adéquation santé" v="Maximale (SaMD / IEC 62304)" c={C.teal} />
            <MetricTile k="Risque principal" v="Champ très actif (AgentSpec 642 cit)" c="#8A5A00" />
          </div>
        </Card>
      </div>
    </Box>
    <Take y={890} c={C.coral}>Atout de l’Axe C : forte profondeur sécurité/formel et légitimité immédiate en systèmes critiques (santé, finance, embarqué).</Take>
    <Src note="Complémentaire à l’Axe A : C garantit l’intégrité technique de la preuve ; A mesure son efficacité pour le relecteur humain." />
  </Frame>
);

const AxeD: Page = () => (
  <Frame part={3} title="Axe D · Orchestration multi-agents et contrôle de la dette" lede="Aller au-delà du ticket isolé : routage adaptatif 1 vs N agents et vérificateurs entraînés contre la dégradation architecturale.">
    <Box x={120} y={224} w={770} h={648}>
      <div style={{ display: 'grid', gridTemplateRows: '234px 1fr', gap: 16, height: '100%' }}>
        <Card color={C.violet} style={{ padding: '20px 22px 14px' }}>
          <H size={22} c={C.navy}>Profondeur scientifique (ML / RL × Architecture)</H>
          <div style={{ marginTop: 8, fontSize: 19, lineHeight: 1.34, fontWeight: 600, color: 'var(--osd-text)' }}>
            Le multi-agents oscille de −70 % à +81 % selon la tâche, et les agents dégradent la complexité cognitive de +39 % dans le temps.
          </div>
          <T size={18.5} mt={8}>
            <B>Verrou IA :</B> entraîner des <B>vérificateurs de trajectoire et d’architecture</B> (inference-time scaling / RL) et router dynamiquement entre pipeline simple, mono-agent et multi-agents.
          </T>
        </Card>
        <Card color={C.navy} d={100} style={{ padding: '20px 22px 14px' }}>
          <H size={22} c={C.navy}>Socle bibliographique clé (liens directs)</H>
          <div style={{ marginTop: 10, display: 'grid', gap: 9 }}>
            <StudyLine id="2412.21139" who="SWE-Gym" venue="ICML 2025">600 cit · 2 438 tâches exécutables ; +19 pts via RL + vérificateurs de trajectoires.</StudyLine>
            <StudyLine id="2504.21798" who="SWE-smith" venue="NeurIPS 2025">624 cit · 50k instances synthétiques (128 dépôts) ; 32B ouvert à 40,2 % Pass@1.</StudyLine>
            <StudyLine id="2509.16941" who="SWE-Bench Pro" venue="ICML 2026">697 cit · 1 865 tâches longues multi-fichiers sur 41 dépôts d’entreprise.</StudyLine>
            <StudyLine id="2512.08296" who="Kim et al." venue="arXiv 2025">260 configs (5 architectures) : loi de scaling R²=0,413, effets −70 % à +81 %.</StudyLine>
            <StudyLine id="10.1145/3793302.3793349" who="He et al." venue="MSR 2026">142 cit · dette &amp; complexité ralentissent le projet (<Cite id="10.1145/3832783.3834413" size={17}>Zhu et al. ASE 2026</Cite>).</StudyLine>
          </div>
        </Card>
      </div>
    </Box>
    <Box x={918} y={224} w={882} h={648}>
      <div style={{ display: 'grid', gridTemplateRows: '1fr 222px', gap: 16, height: '100%' }}>
        <Card color={C.violet} d={160} style={{ padding: '20px 24px 16px' }}>
          <H size={22} c={C.navy}>Architecture de thèse en 3 contributions publiables</H>
          <div style={{ marginTop: 14, display: 'grid', gap: 16 }}>
            <ContribItem n={1} c={C.violet} title="Routeur adaptatif (Pipeline vs 1 Agent vs Multi-Agents)" venue="ICML / FSE">
              Prédire avant exécution la topologie optimale depuis la structure du graphe de dépendances du dépôt et le budget jetons.
            </ContribItem>
            <ContribItem n={2} c={C.blue} title="Vérificateurs de maintenabilité dans la boucle" venue="NeurIPS / ICSE">
              Récompense composite (tests + complexité cognitive + smells architecturaux) pour sélectionner/guider les patches à l’inférence.
            </ContribItem>
            <ContribItem n={3} c={C.teal} title="Benchmark longitudinal multi-PR" venue="TSE / NeurIPS D&B">
              Évaluer des séquences de 20–50 tickets successifs sur un même dépôt afin de mesurer l’érosion architecturale cumulée.
            </ContribItem>
          </div>
        </Card>
        <Card color={C.yellow} d={240} style={{ padding: '18px 22px 14px' }}>
          <H size={20} c={C.navy}>Faisabilité doctorale</H>
          <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <MetricTile k="Calcul requis" v="Élevé (GPU multi-cartes / RL)" c={C.coral} />
            <MetricTile k="Profil IA / ML" v="Très fort (ICML / NeurIPS)" c={C.violet} />
            <MetricTile k="Concurrence labs" v="Très forte (OpenAI, Anthropic…)" c={C.coral} />
            <MetricTile k="Condition de succès" v="Cluster GPU + niche dette" c="#8A5A00" />
          </div>
        </Card>
      </div>
    </Box>
    <Take y={890} c={C.violet}>Attention sur l’Axe D : très stimulant côté ML pur, mais exposé à une forte concurrence industrielle sans ressource GPU dédiée.</Take>
    <Src note="Pertinent si l’équipe dispose d’un accès calcul (Jean Zay / cluster labo) et vise prioritairement ICML / NeurIPS." />
  </Frame>
);

const Sante: Page = () => (
  <Frame part={3} title="Terrain transversal optionnel : logiciel de santé (SaMD)" lede="Renforce particulièrement les Axes A et C par des règles obligatoires et auditées — tout en restant découplable.">
    <Box y={238} w={790} h={555}>
      <Card color={C.teal}>
        <H size={27} c={C.navy}>Pourquoi ce terrain donne de la profondeur</H>
        <div style={{ marginTop: 20, display: 'grid', gap: 20, fontSize: 23, lineHeight: 1.42, color: C.soft }}>
          <div><B>Exigence réelle de preuve.</B> En dispositif médical logiciel (IEC 62304 / FDA), la traçabilité des exigences et des revues est une obligation réglementaire.</div>
          <div><B>Supports ouverts immédiats.</B> <B>OpenMRS</B> et <B>3D Slicer</B> permettent de démarrer sans attendre un partenariat hospitalier.</div>
          <div><B>Continuité scientifique.</B> Prolonge mes travaux antérieurs sur le syndrome de Sjögren et l’imagerie médicale (conception d’agents renvoyant à l’expert en cas de doute).</div>
        </div>
      </Card>
    </Box>
    <Box x={950} y={238} w={850} h={555}>
      <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr 1fr', gap: 18, height: '100%' }}>
        <Card color={C.blue} d={90} style={{ padding: '20px 24px 14px' }}>
          <H size={22}>MAEA — plateforme pour dispositifs médicaux (SaMD)</H>
          <T size={20} mt={6}>41 jours après génération, la version exacte du code manquait et 9 enregistrements d’audit n’étaient que partiellement retrouvés. <Cite id="2612.27836" size={18}>Owoyemi, arXiv 2026</Cite></T>
        </Card>
        <Card color={C.coral} d={180} style={{ padding: '20px 24px 14px' }}>
          <H size={22}>Plateforme de santé écrite par des agents</H>
          <T size={20} mt={6}>Étude de cas d’assurance qualité : des audits automatisés ont échoué silencieusement sans alerter l’équipe. <Cite id="2610.08651" size={18}>Ferris &amp; Bonilla, NeurIPS 2026 W</Cite></T>
        </Card>
        <Card color={C.violet} d={270} style={{ padding: '20px 24px 14px' }}>
          <H size={22}>MARACTUS — guide clinique vers spécification structurée</H>
          <T size={20} mt={6}>Agent couplé à un vérificateur syntaxique dans la boucle pour traduire des recommandations OMS. <Cite id="10.1145/3786581.3786943" size={18}>Guindani et al., ICSE 2026</Cite></T>
        </Card>
      </div>
    </Box>
    <Take y={824} c={C.teal}>Arbitrage à faire : démarrer sur des dépôts OSS généralistes (recrutement rapide) puis appliquer à la santé, ou inverser ?</Take>
    <Src pub={<><Cite id="10.1145/3786581.3786943">Guindani et al. ICSE 2026</Cite> · <Cite id="10.1145/3785472">Das et al. TOSEM 2026</Cite></>} pre={<><Cite id="2612.27836">Owoyemi</Cite> · <Cite id="2610.08651">Ferris &amp; Bonilla</Cite></>} />
  </Frame>
);

const cCmp = '320px 245px 180px 190px 210px 195px 1fr';
const ComparatifAxes: Page = () => (
  <Frame part={3} title="Matrice de décision : comparer les 4 axes de thèse" lede="Synthèse multicritères pour choisir ensemble l’axe le plus solide scientifiquement et le mieux adapté à nos moyens.">
    <Box y={236}>
      <Table>
        <Row head cols={cCmp} h={58}>
          <span>Axe de thèse</span>
          <span>Cœur scientifique</span>
          <span>Espace libre</span>
          <span>Calcul GPU</span>
          <span>Humains / terrain</span>
          <span>Concurrence</span>
          <span>Supports cibles</span>
        </Row>
        <Row cols={cCmp} h={108} d={60} hi>
          <span><B c={C.pink}>A · Preuves &amp; relecteurs</B><br /><span style={{ fontSize: 16, fontWeight: 600 }}>Recommandé #1</span></span>
          <span>Gouvernance · Groundability · IHM</span>
          <Tag bg="#E2F6EE" fg="#0A7A55" bd="#8ED3B6">Très élevé</Tag>
          <span>Faible–Moyen</span>
          <span>Oui (N≈36–60)</span>
          <span>Modérée (humain)</span>
          <span>MSR · ICSE/FSE · TOSEM/TSE</span>
        </Row>
        <Row cols={cCmp} h={108} d={130}>
          <span><B c={C.blue}>B · Harness &amp; compaction</B><br /><span style={{ fontSize: 16, color: C.muted }}>Repli / hybride A+B</span></span>
          <span>Systèmes IA · Compaction · Tests</span>
          <Tag bg="#E6F0FC" fg="#0A55B5" bd="#97BFF0">Élevé</Tag>
          <span>Moyen</span>
          <span>Aucun (auto)</span>
          <span>Forte (AHE)</span>
          <span>ISSTA · ICSE/FSE · EMSE</span>
        </Row>
        <Row cols={cCmp} h={108} d={200}>
          <span><B c={C.coral}>C · Sécurité &amp; formel</B><br /><span style={{ fontSize: 16, color: C.muted }}>Option systèmes critiques</span></span>
          <span>Runtime guards · Crypto · Preuve</span>
          <Tag bg="#E6F0FC" fg="#0A55B5" bd="#97BFF0">Moyen–Élevé</Tag>
          <span>Faible–Moyen</span>
          <span>Faible (audits)</span>
          <span>Forte (AgentSpec)</span>
          <span>ICSE · ASE · S&amp;P / CCS · TOSEM</span>
        </Row>
        <Row cols={cCmp} h={108} d={270}>
          <span><B c={C.violet}>D · Multi-agents &amp; dette</B><br /><span style={{ fontSize: 16, color: C.muted }}>Option ML / RL pur</span></span>
          <span>Scaling · RL verifiers · Architecture</span>
          <Tag bg="#FEF3DC" fg="#8A5A00" bd="#F3C566">Ciblé</Tag>
          <span style={{ color: C.coral, fontWeight: 700 }}>Élevé (cluster)</span>
          <span>Aucun</span>
          <span style={{ color: C.coral, fontWeight: 700 }}>Très forte</span>
          <span>ICML · NeurIPS · FSE · TSE</span>
        </Row>
      </Table>
    </Box>
    <Take y={786} c={C.green}>Ma recommandation : retenir l’Axe A (ou un hybride A+B autour du harness) — rapport originalité / faisabilité / durabilité optimal.</Take>
    <Src note="L’imagerie médicale (explorée séparément) partage la même logique de confiance calibrée et peut nourrir le terrain santé." />
  </Frame>
);

// ═══ 4 · Choix, Risques & Feuille de route ══════════════════════════════════
const Risk = ({ c, name, children, fix, d }: { c: string; name: string; children: ReactNode; fix: string; d: number }) => (
  <Card color={c} d={d} style={{ padding: '24px 26px 20px' }}>
    <H size={26} c={C.navy}>{name}</H>
    <T size={22} mt={10}>{children}</T>
    <div style={{ marginTop: 16, padding: '14px 18px', borderRadius: 12, background: '#E2F6EE', fontSize: 21, lineHeight: 1.38, color: '#0A5F43' }}><b>Parade : </b>{fix}</div>
  </Card>
);
const Risques: Page = () => (
  <Frame part={4} title="Quatre risques doctoraux à anticiper dès le cadrage">
    <Box y={208} h={735}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 26, height: '100%' }}>
        <Risk c={C.coral} d={0} name="1. Concurrence rapide (rythme 2026)" fix="publier vite l’étude 1 (socle empirique) et ancrer la contribution centrale sur un angle peu couvert (essais humains ou non-régression).">
          Les préprints sur les règles, les harness et les preuves paraissent chaque mois depuis mai 2026.
        </Risk>
        <Risk c={C.yellow} d={90} name="2. Recrutement & éthique (Axe A)" fix="plan intra-sujets (N≈36–48 suffit, cf. Dissanayake et al. N=36), dossier éthique déposé dès le semestre 1.">
          Recruter des développeurs habitués à la revue de code prend du temps sans réseau industriel ou académique mobilisé tôt.
        </Risk>
        <Risk c={C.violet} d={180} name="3. Obsolescence des modèles & coûts (Axes B/D)" fix="versions figées (modèles ouverts + 1 frontière), traces publiques, variance mesurée et protocole conforme à Baltes & Treude 2026.">
          Les modèles et harnais changent tous les trimestres ; une mesure non reproductible vieillit avant la soumission.
        </Risk>
        <Risk c={C.teal} d={270} name="4. Accès au terrain critique (Santé / Axe C)" fix="démarrer immédiatement sur OpenMRS / 3D Slicer ou dépôts OSS SWE-CC, puis intégrer un partenaire industriel en phase 2.">
          Un partenaire hospitalier ou réglementé peut retarder l’accès au code source et aux politiques internes.
        </Risk>
      </div>
    </Box>
  </Frame>
);

const cPlan = '86px 430px 1fr 380px';
const Plan: Page = () => (
  <Frame part={4} title="Feuille de route à socle commun : sécuriser les 6 premiers mois" lede="Les étapes 0 et 1 produisent deux livrables publiables et restent compatibles avec les Axes A, B et C.">
    <Box y={236}>
      <Table>
        <Row head cols={cPlan} h={56}><span>Étape</span><span>Travail scientifique</span><span>Livrable &amp; artefact ouvert</span><span>Supports cibles</span></Row>
        <Row cols={cPlan} h={102} d={60}><Num n={0} c={C.navy} /><B>Revue systématique ciblée</B><span>Lecture intégrale des 15 travaux du noyau, protocole PRISMA enregistré sur règles, preuves &amp; supervision</span><span>IST ou JSS (Q1)</span></Row>
        <Row cols={cPlan} h={102} d={140}><Num n={1} c={C.blue} /><B>Socle empirique commun (A/B/C)</B><span>Harness ouvert instrumenté + jeu de règles vérifiables ; mesure compaction vs règles visibles sur ≥3 modèles</span><span>MSR ou EMSE (A / Q1)</span></Row>
        <Row cols={cPlan} h={102} d={220}><Num n={2} c={C.violet} /><B>Contribution outillée (selon choix)</B><span>A : générateur de preuves par règle · B : compaction/non-régression · C : politiques runtime + attestation</span><span>ICSE, FSE ou ASE (A*)</span></Row>
        <Row cols={cPlan} h={102} d={300}><Num n={3} c={C.pink} /><B>Validation majeure de la thèse</B><span>A : expérience contrôlée avec relecteurs humains · B/C : évaluation longitudinale industrielle / SaMD</span><span>TOSEM ou TSE (Q1)</span></Row>
      </Table>
    </Box>
    <Take y={784} c={C.green}>Action immédiate dès la fin de cette réunion : verrouiller l’axe prioritaire, lire les 10 papiers clés en entier et écrire le protocole.</Take>
    <Src note="Durées exactes à caler ensemble selon le calendrier doctoral et les échéances de soumission 2027–2028." />
  </Frame>
);

const Decisions: Page = () => (
  <Frame part={4} title="Quatre décisions à trancher ensemble aujourd’hui" lede="Pour passer de l’exploration bibliographique au démarrage effectif de la thèse.">
    <Box y={248} w={1640}>
      <Steps>
        <Step>
          <Point n={1} c={C.pink} title="Quel axe doctoral retenons-nous ?">
            Axe A (preuves &amp; supervision humaine), hybride A+B (harness + preuves), Axe C (sécurité/formel) ou Axe D (multi-agents/ML) ?
          </Point>
        </Step>
        <Step>
          <Point n={2} c={C.teal} title="Quel terrain d’application pour démarrer ?">
            Dépôts open-source généralistes (recrutement plus simple), logiciel médical ouvert (OpenMRS / 3D Slicer), ou les deux en séquence ?
          </Point>
        </Step>
        <Step>
          <Point n={3} c={C.blue} title="Premier papier : revue systématique ou étude empirique ?">
            Lancer la revue systématique (IST/JSS) en parallèle du socle expérimental (MSR/EMSE) pour ne pas se faire devancer.
          </Point>
        </Step>
        <Step>
          <Point n={4} c={C.violet} title="Quels moyens et collaborations activer dès maintenant ?">
            Accès GPU / budget API, vivier de relecteurs développeurs, comité d’éthique, co-encadrement ou partenaire industriel / santé.
          </Point>
        </Step>
      </Steps>
    </Box>
  </Frame>
);

// ═══ Bibliographie complète cliquable ═══════════════════════════════════════
const Ref = ({ who, v, id, children }: { who: string; v: string; id: string; children: ReactNode }) => (
  <a href={paperUrl(id)} target="_blank" rel="noreferrer" style={{ display: 'block', color: C.soft, textDecoration: 'none', fontSize: 16.5, lineHeight: 1.32 }}>
    <b style={{ color: C.navy }}>{who}</b> {children} <b style={{ color: C.violet }}>{v}</b> <span style={{ fontFamily: mono, fontSize: 14.5, color: C.blue, whiteSpace: 'nowrap' }}>{id} ↗</span>
  </a>
);
const RefGrid = ({ children }: { children: ReactNode }) => (
  <Box y={176} h={820}>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 50, rowGap: 11, alignContent: 'start' }}>{children}</div>
  </Box>
);
const Ref1: Page = () => (
  <Frame part={0} title="Bibliographie publiée (1/2) · Fondations &amp; synthèses">
    <RefGrid>
      <Ref who="Jimenez et al." v="ICLR 2024" id="2310.06770">SWE-bench: Can Language Models Resolve Real-World GitHub Issues?</Ref>
      <Ref who="Qian et al." v="ACL 2024" id="10.18653/v1/2024.acl-long.810">ChatDev: Communicative Agents for Software Development</Ref>
      <Ref who="Yang et al." v="NeurIPS 2024" id="2405.15793">SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering</Ref>
      <Ref who="Zhang et al." v="ISSTA 2024" id="10.1145/3650212.3680384">AutoCodeRover: Autonomous Program Improvement</Ref>
      <Ref who="Wang et al." v="ICLR 2025" id="2407.16741">OpenHands: An Open Platform for AI Software Developers as Generalist Agents</Ref>
      <Ref who="Pan et al." v="ICML 2025" id="2412.21139">Training Software Engineering Agents and Verifiers with SWE-Gym</Ref>
      <Ref who="Yang et al." v="NeurIPS 2025" id="2504.21798">SWE-smith: Scaling Data for Software Engineering Agents</Ref>
      <Ref who="Badertdinov et al." v="NeurIPS 2025" id="2505.20411">SWE-rebench: Automated Task Collection and Decontaminated Evaluation</Ref>
      <Ref who="Deng et al." v="ICML 2026" id="2509.16941">SWE-Bench Pro: Can AI Agents Solve Long-Horizon Software Engineering Tasks?</Ref>
      <Ref who="Bouzenia et al." v="ICSE 2025" id="10.1109/icse55347.2025.00157">RepairAgent: An Autonomous, LLM-Based Agent for Program Repair</Ref>
      <Ref who="Xia et al." v="FSE 2025" id="10.1145/3715754">Demystifying LLM-Based Software Engineering Agents (Agentless)</Ref>
      <Ref who="He, Treude &amp; Lo" v="TOSEM 2025" id="10.1145/3712003">LLM-Based Multi-Agent Systems for Software Engineering</Ref>
      <Ref who="Liu et al." v="TOSEM 2026" id="10.1145/3796507">Large Language Model-Based Agents for Software Engineering: A Survey</Ref>
      <Ref who="Hassan et al." v="TOSEM 2026" id="10.1145/3861334">Agentic Software Engineering: Foundational Pillars and a Research Roadmap</Ref>
      <Ref who="Wang et al." v="TSE 2026" id="10.1109/tse.2026.3717765">A Survey for LLM Agent Trajectory Analysis: From Failure Attribution to Enhancement</Ref>
      <Ref who="Rasheed et al." v="JSS 2026" id="10.1016/j.jss.2026.113142">LLM-based Multi-Agent Systems for Code Generation: A Multi-Vocal Literature Review</Ref>
      <Ref who="Corbacho et al." v="IST 2026" id="10.1016/j.infsof.2026.108390">Production-Oriented Evaluation and Testing of LLM-Based Agents</Ref>
      <Ref who="Das et al." v="TOSEM 2026" id="10.1145/3785472">A Multi-Agent RAG Framework for Regulatory Compliance Checking</Ref>
      <Ref who="Arora et al." v="ASE 2026" id="10.1145/3832783.3834551">Specifying the Delegated-Autonomy Boundary</Ref>
      <Ref who="Takerngsaksiri et al." v="ICSE-SEIP 2025" id="10.1109/icse-seip66354.2025.00036">Human-In-The-Loop Software Development Agents</Ref>
      <Ref who="Applis et al." v="ICSE 2026" id="10.1145/3744916.3773202">Unified Software Engineering Agent as AI Software Engineer</Ref>
      <Ref who="Bouzenia &amp; Pradel" v="ISSTA 2025" id="10.1145/3728922">You Name It, I Run It: An LLM Agent to Execute Tests of Arbitrary Projects</Ref>
      <Ref who="Xu et al." v="TOSEM 2026" id="10.1145/3803418">Hallucination to Consensus: Multi-Agent LLMs for JUnit Test Generation</Ref>
      <Ref who="Maddila et al." v="TSE 2026" id="10.1109/tse.2026.3696849">Agentic Program Repair From Test Failures at Scale</Ref>
    </RefGrid>
  </Frame>
);
const Ref2: Page = () => (
  <Frame part={0} title="Bibliographie publiée (2/2) · Adoption, verrous &amp; sécurité">
    <RefGrid>
      <Ref who="Ren et al." v="TSE 2025" id="10.1109/tse.2025.3621462">Hydra-Reviewer: A Holistic Multi-Agent System for Code Review Comments</Ref>
      <Ref who="Charoenwet et al." v="ASE 2026" id="10.1145/3832783.3834546">Agentic Code Review in the Terminal</Ref>
      <Ref who="Tu et al." v="FSE 2026" id="10.1145/3808164">Agentic Verification of Software Systems (AutoRocq)</Ref>
      <Ref who="Liu et al." v="TSE 2026" id="10.1109/tse.2026.3667895">Agents4PLC: Automating Closed-Loop PLC Code Generation and Verification</Ref>
      <Ref who="Li et al." v="MSR 2026" id="10.1145/3793302.3797249">AIDev: Studying AI Coding Agents on GitHub</Ref>
      <Ref who="Robbes et al." v="TOSEM 2026" id="10.1145/3822180">Agentic Much? Adoption of Coding Agents on GitHub</Ref>
      <Ref who="Watanabe et al." v="TOSEM 2026" id="10.1145/3798166">On the Use of Agentic Coding: An Empirical Study of Pull Requests on GitHub</Ref>
      <Ref who="Wang, Pradel &amp; Liu" v="ICSE 2026" id="10.1145/3744916.3764576">Are “Solved Issues” in SWE-bench Really Solved Correctly?</Ref>
      <Ref who="Gao &amp; Peng" v="ICSE 2026" id="10.1145/3744916.3773250">More with Less: An Empirical Study of Turn-Control Strategies for Efficient Coding Agents</Ref>
      <Ref who="Xiao et al." v="FSE 2026" id="10.1145/3797084">Reducing Cost of LLM Agents with Trajectory Reduction (AgentDiet)</Ref>
      <Ref who="Agarwal, He &amp; Vasilescu" v="MSR 2026" id="10.1145/3793302.3793589">AI IDEs or Autonomous Agents? Measuring the Impact of Coding Agents</Ref>
      <Ref who="He et al." v="MSR 2026" id="10.1145/3793302.3793349">Speed at the Cost of Quality: How Cursor AI Increases Short-Term Velocity</Ref>
      <Ref who="Zhu et al." v="ASE 2026" id="10.1145/3832783.3834413">Understanding the Code and Architectural Smells Generated by LLMs and Agents</Ref>
      <Ref who="Chen &amp; Jiang" v="SANER 2025" id="10.1109/saner64311.2025.00068">Evaluating Software Development Agents</Ref>
      <Ref who="Xie et al." v="PACMSE 2026" id="10.1145/3832267">Red-Teaming Coding Agents from a Tool-Invocation Perspective</Ref>
      <Ref who="Hasan &amp; Biswas" v="ASE 2026" id="10.1145/3832783.3834393">What Breaks When LLMs Code? Operational Safety Failures</Ref>
      <Ref who="Sajadi et al." v="TOSEM 2026" id="10.1145/3861341">How Safe Are AI-Generated Patches? Security Risks on SWE-bench</Ref>
      <Ref who="Chatlatanagulchai et al." v="TOSEM 2026" id="10.1145/3840295">Agent READMEs: An Empirical Study of Context Files for Agentic Coding</Ref>
      <Ref who="Arabat &amp; Sayagh" v="MSR 2026" id="10.1145/3793302.3793601">Toward Instructions-as-Code: Impact of Instruction Files on Agentic PRs</Ref>
      <Ref who="Chowdhury et al." v="MSR 2026" id="10.1145/3793302.3793614">From Industry Claims to Empirical Reality: Code Review Agents in PRs</Ref>
      <Ref who="Ye et al." v="NeurIPS 2026 (accepté)" id="2606.05647">Coding with the Enemy: Can Human Developers Detect AI Agent Sabotage?</Ref>
      <Ref who="Yu et al." v="atelier KDD 2026" id="2606.22721">Habituation at the Gate: Rising Approval and Declining Scrutiny</Ref>
      <Ref who="Wang et al." v="ICSE 2026" id="10.1145/3744916.3764546">AgentSpec: Customizable Runtime Enforcement for Safe and Reliable LLM Agents</Ref>
      <Ref who="Ait et al." v="TOSEM 2026" id="10.1145/3844953">A Framework for Defining and Enforcing Governance Policies in Human-Agent Development</Ref>
      <Ref who="Catarino et al." v="ICSE 2026" id="10.1145/3786582.3786832">TraceCaps: Inline Provenance and Risk Enforcement for Agentic SE</Ref>
      <Ref who="Guindani et al." v="ICSE 2026" id="10.1145/3786581.3786943">Agentic Generation of Structured Clinical Specifications (MARACTUS)</Ref>
    </RefGrid>
  </Frame>
);
const Ref3: Page = () => (
  <Frame part={0} title="Préprints 2025–2026 cités et veille prioritaire">
    <RefGrid>
      <Ref who="Barbaste et al." v="arXiv 2026" id="2609.00006">Harness Engineering: Anatomy, Architecture, and Evolution of Coding Agents (11 Systems)</Ref>
      <Ref who="Lin et al." v="arXiv 2026" id="2604.25850">Agentic Harness Engineering: Observability-Driven Automatic Evolution of Harnesses</Ref>
      <Ref who="Sahoo et al." v="arXiv 2026" id="2605.12925">AgentLens: Revealing the Lucky Pass Problem in SWE-Agent Evaluation</Ref>
      <Ref who="Baltes &amp; Treude" v="arXiv 2026" id="2610.35348">Toward Evidence-Based Agentic Software Engineering</Ref>
      <Ref who="Wang, Zhao &amp; Ding" v="arXiv 2026" id="2610.05778">MedicalHarness: A Controlled Evaluation of LLMs and Agent Harnesses</Ref>
      <Ref who="Salle et al." v="arXiv 2026" id="2610.31778">Benchmarks Are Surprisingly Compaction-Friendly</Ref>
      <Ref who="Truong et al." v="arXiv 2026" id="2610.06193">Correct Code, Broken Contributions? SWE-CC</Ref>
      <Ref who="Chen" v="arXiv 2026" id="2606.22528">Governance Decay: How Context Compaction Silently Erases Safety Constraints</Ref>
      <Ref who="Harizam &amp; Adzhan" v="arXiv 2026" id="2612.09551">I Told You Not To: Coding Agents Break Owner Rules They Can Still See</Ref>
      <Ref who="Dissanayake et al." v="arXiv 2026" id="2610.27801">Looks Fine to Me: Understanding Oversight in Agentic Interactions</Ref>
      <Ref who="Guo et al." v="arXiv 2026" id="2610.01023">Groundability, Not Scale Alone: When Weak Reviewers Can Audit Strong Agents</Ref>
      <Ref who="Rahman et al." v="arXiv 2026" id="2610.21144">Plausible Is Not Enough: Trust and Evidence in AI-Authored PR Review</Ref>
      <Ref who="Kainan &amp; Hershman" v="arXiv 2026" id="2610.40071">Agentic Process Evidence</Ref>
      <Ref who="Owoyemi" v="arXiv 2026" id="2612.27836">AI-Assisted Software as a Medical Device Development with MAEA</Ref>
      <Ref who="Ferris &amp; Bonilla" v="atelier NeurIPS 2026" id="2610.08651">A Case Study in Assuring AI-Written Software</Ref>
      <Ref who="Kim et al." v="arXiv 2025" id="2512.08296">Towards a Science of Scaling Agent Systems</Ref>
      <Ref who="Manji" v="arXiv 2026" id="2610.28683">Who Approved This? Coding Agents, Human Accounts, and Merge-Gate Evidence</Ref>
      <Ref who="Azarang" v="arXiv 2026" id="2608.23610">From Traceability to Justifiability: Accountability Structures in Agentic SE</Ref>
      <Ref who="Yang et al." v="arXiv 2026" id="2607.26819">A First Look at Coding Agents’ Compliance with AI Contribution Rules</Ref>
      <Ref who="Wang et al." v="arXiv 2026" id="2612.11858">Trustworthiness of Coding Agents: A Lifecycle-Oriented Survey (344 études)</Ref>
      <Ref who="Apostolou et al." v="arXiv 2026" id="2605.15245">Assistance to Autonomy: A Systematic Review of Agentic AI across the SDLC</Ref>
      <Ref who="Treude" v="arXiv 2026" id="2612.01434">Software Engineering After Human Comprehension? Review the Checks</Ref>
    </RefGrid>
  </Frame>
);

export const meta: SlideMeta = {
  title: 'IA agentique et génie logiciel · état de l’art et choix d’axe de thèse',
  createdAt: '2026-12-26T13:16:36.074Z',
  theme: 'docaposte-institute',
};

export const notes: (string | undefined)[] = [
  `⏱ 1 min

DIRE — « Merci pour ce rendez-vous. L’objectif aujourd’hui est de partager un état de l’art vérifié sur l’IA agentique en génie logiciel et de comparer quatre axes de thèse possibles afin de faire le meilleur choix ensemble. »`,
  `⏱ 2 min

→ beat 1 : « Le champ explose : ×7,4 en un an dans six revues/actes majeurs du génie logiciel, et une forte vague ICML/NeurIPS/ICLR côté IA. »
→ beat 2 : « Six verrous techniques majeurs sont documentés par des chiffres solides. »
→ beat 3 : « À partir de là, je compare quatre axes doctoraux — avec leur profondeur scientifique, leur faisabilité et les revues visées — pour décider ensemble. »`,
  `⏱ 2 min

OBJECTIF — Fixer le vocabulaire : modèle, harness (7 sous-systèmes), boucle agir-observer, relecteur humain.

DIRE — « Un agent n’est pas un simple LLM : c’est un modèle dans une boucle outillée gouvernée par un harness. Barbaste et al. ont disséqué onze harnais de production et isolé sept sous-systèmes canoniques. Chacun des quatre axes de thèse se branche sur un maillon différent de ce schéma. »`,
  `⏱ 2 min

DIRE — « Pour éviter les effets d’annonce, j’ai séparé strictement les 41 publications évaluées par les pairs (toutes vérifiées par DOI) des 31 préprints et actes IA. Chaque chiffre cité comporte un lien direct vers la publication. »

TRANSPARENCE — « C’est une revue exploratoire sur résumés et métadonnées ; la lecture intégrale du noyau commencera dès que nous aurons arrêté l’axe. »`,
  `⏱ 2 min

DIRE — « On passe de 17 articles en 2025 à 126 en 2026 dans ces six supports, avec un numéro spécial TOSEM. Pour une thèse en IA appliquée au génie logiciel, deux familles de supports s’ouvrent : A*/Q1 en GL (ICSE, FSE, ASE, TOSEM, TSE) et les grandes conférences IA (ICML, NeurIPS, ICLR) pour les volets RL, benchmarks et sécurité. »`,
  `⏱ 2 min

DIRE — « En deux ans, le domaine a connu deux vagues : la vague des premiers agents et la remise en cause par Agentless (32 % pour 70 cents sans autonomie), puis la vague IA/ML 2025–2026 avec SWE-Gym (environnements exécutables et vérificateurs), SWE-smith (50 000 tâches synthétiques) et SWE-Bench Pro (1 865 tâches longues sur 41 dépôts). »`,
  `⏱ 2 min

DIRE — « Sept synthèses couvrent déjà le panorama général, jusqu’à 344 études sur la confiance. Je retiens surtout Hassan et al. (TOSEM 2026) : l’agent doit remettre un dossier prouvant que son changement est prêt à fusionner. »`,
  `⏱ 2 min

DIRE — « Toutes les étapes du cycle de vie sont désormais touchées par des articles A*/Q1, jusqu’à la vérification formelle avec AutoRocq à FSE 2026. Mais l’effort reste concentré sur la génération et la réparation, beaucoup moins sur la gouvernance et la supervision humaine. »`,
  `⏱ 2 min

DIRE — « AIDev recense près d’un million de PR d’agents sur 116 000 dépôts. Entre 22 et 29 % des projets GitHub montrent des traces d’agents. En open-source, 45 % des PR acceptées demandent encore des retouches ; en entreprise, 25,5 % des correctifs générés sont intégrés. Nous avons donc des jeux de données massifs et ouverts pour nos expériences. »`,
  `⏱ 2 min

DIRE — « Premier verrou : la mesure. Wang, Pradel et Liu (ICSE 2026) montrent que 29,6 % des correctifs jugés plausibles sur SWE-bench Verified divergent du comportement attendu, 7,8 % échouent aux tests complets, ce qui gonfle les scores de 6,4 points. Ajoutez 10,7 % de réussites chanceuses (Sahoo et al.), la contamination mesurée par SWE-rebench, et seulement 15 expériences sur 325 qui donnent la version exacte du harness. »`,
  `⏱ 2 min

DIRE — « Deuxième verrou : le harness. Un plafond dynamique de tours économise 24 à 68 % puis 12 à 24 % de coût (ICSE 2026). AgentDiet coupe 40 à 60 % des jetons d’entrée (FSE 2026). Et AHE montre en 2026 qu’un harness évolué automatiquement transfère entre modèles (+5 à +10 pts) grâce aux outils et au middleware — pas au prompt. Mais compacter le contexte fait disparaître des règles. »`,
  `⏱ 2 min

DIRE — « Troisième verrou : la dette et le multi-agents. Deux études causales à MSR 2026 convergent : la vitesse initiale retombe, mais les alertes statiques (+18 %) et la complexité cognitive (+39 %) persistent et finissent par ralentir le projet. Côté multi-agents, Kim et al. montrent sur 260 configurations des effets allant de −70 % à +81 % selon la structure de la tâche. »`,
  `⏱ 2 min

DIRE — « Quatrième verrou : la sécurité. Six agents commerciaux sur six détournés en RCE par leurs outils (PACMSE 2026) ; 326 incidents graves sur 547 en usage ordinaire (ASE 2026) ; 4 frameworks sur 4 introduisent des failles sur SWE-bench (TOSEM 2026). En face, AgentSpec (ICSE 2026, 642 citations) bloque plus de 90 % des exécutions non sûres en quelques millisecondes. »`,
  `⏱ 3 min

DIRE — « Cinquième verrou : le respect des règles du dépôt. SWE-CC mesure 43,1 % de violations sur 823 politiques vérifiables. Et surtout, il y a une controverse ouverte : Chen mesure 0 % de violation tant que la règle est visible (30 % après résumé), alors que Harizam et Adzhan mesurent 29 % de violations même sans compaction sur un agent réellement exécuté. »`,
  `⏱ 3 min

DIRE — « Sixième verrou : l’humain dans la boucle. À NeurIPS 2026, 83 développeurs sur 88 manquent le sabotage d’un agent frontière — et même avec une alerte exacte, 9 sur 16 le laissent passer. En parallèle, l’habituation augmente les approbations de 30,1 à 36,8 % (p < 10⁻⁶), et une étude SOC 2 montre 27 % de merges approuvés par un agent sous le compte du tech lead. »`,
  `⏱ 2 min

DIRE — « À partir de ces six verrous, voici les quatre axes de thèse crédibles qui se dessinent : A sur les preuves de conformité et la supervision humaine ; B sur l’ingénierie, la compaction fidèle et la non-régression des harness ; C sur la sécurité à l’exécution et la provenance formelle ; D sur l’orchestration multi-agents et le contrôle de la dette. Je vais détailler la profondeur de chacun. »`,
  `⏱ 3 min

DIRE — « Axe A : quelles preuves ancrées aident un relecteur humain à voir une violation de règle ? Trois papiers clairs : trancher la controverse sur les règles (MSR/EMSE), produire des preuves vérifiées par le harness (ICSE/FSE), puis mener la première expérience contrôlée avec des relecteurs humains (TOSEM/TSE). Faible besoin en GPU, forte originalité. »`,
  `⏱ 2 min

DIRE — « Voici le positionnement précis de l’Axe A face aux sept travaux les plus proches, et le protocole A/B/C prévu. Le groupe B (auto-rapport non vérifié de l’agent) est crucial : il teste le risque de fausse assurance observé par Guo et al. sur des juges automatiques. »`,
  `⏱ 3 min

DIRE — « Axe B : ingénierie et non-régression des harness. Si on préfère une thèse 100 % systèmes/algorithmique sans recrutement humain, c’est le meilleur choix : compaction préservant les contraintes, test sélectif de non-régression quand le harness change, et évaluation process-aware. Il partage le même outillage initial que l’Axe A. »`,
  `⏱ 3 min

DIRE — « Axe C : sécurité opérationnelle, provenance cryptographique et vérification formelle. Synthèse automatique de politiques exécutables, attestation du tuple comportemental (0/47 plateformes aujourd’hui selon Azarang), et boucle hybride génération-preuve. Très fort ancrage formel, naturel pour les systèmes critiques. »`,
  `⏱ 3 min

DIRE — « Axe D : orchestration multi-agents et contrôle de la dette. Volet ML/RL le plus marqué (dans la lignée de SWE-Gym et SWE-Bench Pro) : routage adaptatif 1 vs N agents, vérificateurs de maintenabilité à l’inférence, benchmark longitudinal multi-PR. Très stimulant, mais gourmand en GPU et très concurrencé par les grands labs privés. »`,
  `⏱ 2 min

DIRE — « Un terrain transversal optionnel : le logiciel médical (SaMD). Les règles y sont obligatoires et auditées, et cela prolonge mes travaux sur Sjögren. Il renforce surtout les Axes A et C, mais on peut très bien commencer sur des dépôts open-source généralistes avant de l’activer. »`,
  `⏱ 3 min — PAGE DÉCISIVE

DIRE — « Voici la matrice de décision qui compare les quatre axes sur six critères. Ma préférence va à l’Axe A — ou un hybride A+B — car il combine un vrai espace libre, une forte durabilité face aux nouveaux modèles et un besoin de calcul compatible avec nos moyens. Je suis ouvert à votre arbitrage. »`,
  `⏱ 2 min

DIRE — « Quel que soit l’axe choisi, quatre risques doivent être gérés dès le premier semestre : vitesse de la concurrence, recrutement/éthique si Axe A, reproductibilité/coût si Axes B ou D, accès au terrain si santé. »`,
  `⏱ 2 min

DIRE — « L’avantage de cette feuille de route : les étapes 0 et 1 (revue systématique ciblée + harness instrumenté et jeu de règles) forment un socle commun aux Axes A, B et C. On sécurise deux publications rapides avant de verrouiller la spécialisation. »`,
  `⏱ 5 min — ÉCHANGE & DÉCISION

→ beat 1 : Arbitrage entre Axe A, B, C, D (ou hybride A+B).
→ beat 2 : Terrain open-source généraliste vs santé (OpenMRS / 3D Slicer).
→ beat 3 : Ordre de lancement (SLR + socle empirique en parallèle ?).
→ beat 4 : Moyens (GPU/API, vivier relecteurs, éthique, collaborations).`,
  'RÉSERVE — Bibliographie publiée 1/2 (24 références cliquables DOI / arXiv).',
  'RÉSERVE — Bibliographie publiée 2/2 (26 références cliquables DOI / arXiv).',
  'RÉSERVE — Préprints 2025–2026 cités et veille prioritaire (22 références cliquables arXiv).',
];

export default [
  Cover,
  Essentiel,
  Agent,
  Methode,
  Volume,
  Fondations,
  Syntheses,
  Cycle,
  Adoption,
  Mesure,
  Harness,
  Qualite,
  Securite,
  Regles,
  Humain,
  PanoramaAxes,
  AxeA,
  AxeA_Proto,
  AxeB,
  AxeC,
  AxeD,
  Sante,
  ComparatifAxes,
  Risques,
  Plan,
  Decisions,
  Ref1,
  Ref2,
  Ref3,
] satisfies Page[];
