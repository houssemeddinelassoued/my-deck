import type { CSSProperties, ReactNode } from 'react';
import { type DesignSystem, type Page, type SlideMeta, type SlideTransition, useIsActivePage, useSlidePageNumber } from '@open-slide/core';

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
@keyframes iag-growy{from{transform:scaleY(0)}to{transform:scaleY(1)}}
.iag-growy{transform-origin:center bottom}
.iag-live .iag-growy{animation:iag-growy 900ms ${EASE} var(--d,0ms) both}
.iag-live .iag-in{animation:iag-rise 760ms ${EASE} var(--d,0ms) both}
.iag-grow{transform-origin:left center}
.iag-live .iag-grow{animation:iag-grow 950ms ${EASE} var(--d,0ms) both}
.iag-live .iag-march{animation:iag-march 1.25s linear infinite}
.iag-live .iag-march-slow{animation:iag-march 2.4s linear infinite}
.iag-live .iag-pulse{transform-box:fill-box;transform-origin:center;animation:iag-pulse 2.2s ease-in-out infinite}
.iag-live .iag-node{animation:iag-fade-node 650ms ${EASE} var(--d,0ms) both}
@media (prefers-reduced-motion:reduce){.iag-live .iag-growy,.iag-live .iag-in,.iag-live .iag-grow,.iag-live .iag-march,.iag-live .iag-march-slow,.iag-live .iag-pulse,.iag-live .iag-node{animation:none}}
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
      <p style={{ margin: '32px 0 0', fontSize: 34, lineHeight: 1.38, color: C.soft }}>État de l’art technique, verrous publiés et comparaison de 4 axes de recherche</p>
      <p style={{ margin: '64px 0 0', fontFamily: display, fontWeight: 700, fontSize: 29, color: C.navy }}>{AUTHOR}</p>
      <p style={{ margin: '8px 0 0', fontSize: 24, color: C.muted }}>Réunion d’orientation scientifique</p>
    </div>
    <Footer left={390} />
  </Root>
);

const Point = ({ n, c, title, children, d = 0 }: { n: number; c: string; title: ReactNode; children: ReactNode; d?: number }) => (
  <div className="iag-in" style={{ display: 'flex', gap: 26, alignItems: 'flex-start', marginBottom: 46, ...dl(d) }}>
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
      <Point n={1} c={C.blue} d={0} title="Un champ en explosion, à l’interface IA et Génie Logiciel">
        De 17 à 126 articles en un an dans 6 supports majeurs du GL (TOSEM, PACMSE, TSE, IST, JSS, EMSE), doublés d’une vague ICML / NeurIPS / ICLR sur l’entraînement et les benchmarks longs.
      </Point>
      <Point n={2} c={C.violet} d={120} title="Six verrous techniques mesurés par des études récentes">
        Validité des benchmarks (+6,4 pts d’inflation), coût et compaction du harness, dette cognitive (+39 %), failles à l’exécution (6/6 agents détournés), violations de règles (43,1 %) et cécité des relecteurs humains (94 %).
      </Point>
      <Point n={3} c={C.pink} d={240} title="Quatre axes doctoraux comparés en profondeur pour décider ensemble">
        Preuves &amp; supervision humaine (A) · Ingénierie &amp; non-régression des harness (B) · Sécurité &amp; provenance formelle (C) · Orchestration multi-agents &amp; maintenabilité (D), chacun avec verrous, méthodologie et revues visées.
      </Point>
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
  <Frame part={1} title="Méthodologie &amp; périmètre : revue exploratoire vérifiée" lede="Sélection ciblée (non exhaustive) croisant Crossref, OpenAlex et arXiv pour fonder le choix d’axe sur des sources vérifiables.">
    <Box y={238} h={400}>
      <Grid cols="1fr 1fr 1fr 1fr" h="100%">
        <Card color={C.blue}><Big size={60}>41</Big><H>articles publiés vérifiés</H><T>Résolus par DOI (Crossref / OpenAlex) dans TOSEM, TSE, PACMSE, ICSE, FSE, ASE, ISSTA, MSR, JSS, IST, ACL, SANER.</T></Card>
        <Card color={C.violet} d={80}><Big size={60} c={C.violet}>31</Big><H>préprints &amp; actes IA</H><T>Dont ICLR, NeurIPS, ICML (SWE-bench, SWE-Gym, SWE-smith, SWE-rebench, SWE-Bench Pro, Ye et al.) et veille 2026.</T></Card>
        <Card color={C.teal} d={160}><Big size={60} c={C.teal}>144</Big><H>articles comptés (6 revues)</H><T>Repérage par titre dans 6 supports GL (2023–2026) ; l’ensemble du champ Q1 / A* / A (GL + IA + sécu) dépasse 300–500 articles.</T></Card>
        <Card color={C.green} d={240}><Big size={60} c={C.green}>70 / 72</Big><H>en accès libre (vérifiés)</H><T><B>72/72</B> références résolues (0 lien mort) : 31/31 arXiv + 39/41 DOI ouverts, 1 paywall IEEE TSE (Hydra-Reviewer), 1 OA non renseigné.</T></Card>
      </Grid>
    </Box>
    <Box y={672} h={210}>
      <Grid cols="1fr 1fr" h="100%">
        <Card color={C.navy}>
          <H size={24} c={C.navy}>Critères de sélection appliqués</H>
          <T size={21} mt={10}>Distinction stricte entre <B>articles évalués par les pairs</B> (badge vert) et <B>préprints arXiv</B> (badge ambre). Priorité aux études causales, benchmarks contrôlés, protocoles reproductibles et papiers les plus cités.</T>
        </Card>
        <Card color={C.coral} d={100}>
          <H size={24} c={C.coral}>Périmètre actuel &amp; non-exhaustivité assumée</H>
          <T size={21} mt={10}><B>Revue exploratoire ciblée</B> (sur résumés/métadonnées), non exhaustive de tout le domaine Q1/A*/A. L’exhaustivité <B>PRISMA</B> (plein texte + snowballing) sera menée en <B>Étape 0</B> sur le sous-périmètre de l’axe retenu.</T>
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
    <Src note="Comptage Crossref du 26 déc. 2026 (repérage par titre sur 6 supports GL). Le volume total Q1 / A* / A (GL + IA + sécurité) dépasse 300–500 articles." />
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
      <Point n={1} c={C.pink} d={0} title="Quel axe doctoral retenons-nous ?">
        Axe A (preuves &amp; supervision humaine), hybride A+B (harness + preuves), Axe C (sécurité/formel) ou Axe D (multi-agents/ML) ?
      </Point>
      <Point n={2} c={C.teal} d={110} title="Quel terrain d’application pour démarrer ?">
        Dépôts open-source généralistes (recrutement plus simple), logiciel médical ouvert (OpenMRS / 3D Slicer), ou les deux en séquence ?
      </Point>
      <Point n={3} c={C.blue} d={220} title="Premier papier : revue systématique ou étude empirique ?">
        Lancer la revue systématique (IST/JSS) en parallèle du socle expérimental (MSR/EMSE) pour ne pas se faire devancer.
      </Point>
      <Point n={4} c={C.violet} d={330} title="Quels moyens et collaborations activer dès maintenant ?">
        Accès GPU / budget API, vivier de relecteurs développeurs, comité d’éthique, co-encadrement ou partenaire industriel / santé.
      </Point>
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
    <Src note="Sélection ciblée (non exhaustive) · 41 DOI vérifiés via Crossref/OpenAlex : 39 Open Access, 1 paywall IEEE TSE (Hydra-Reviewer), 1 OA non renseigné." />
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
    <Src note="31 références arXiv (préprints 2025–2026 + actes IA) toutes vérifiées et disponibles en accès libre (PDF ouvert)." />
  </Frame>
);

// ═══ Annexe · Fiches de lecture des 14 papiers clés ═════════════════════════
const ANNEX_TOTAL = 14;
const AnnexTag = ({ label }: { label: string }) => (
  <div style={{ position: 'absolute', right: 120, top: 34, height: 36, padding: '0 18px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', background: C.plum, color: '#FFFFFF', fontFamily: display, fontWeight: 700, fontSize: 18 }}>
    {label}
  </div>
);
const SheetHead = ({ s, venue, cites, id }: { s: Status; venue: string; cites?: string; id: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 12 }}>
    <Badge s={s} />
    <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 600, color: C.navy }}>{venue}</span>
    {cites ? <span style={{ fontSize: 16, color: C.muted }}>· {cites}</span> : null}
    <span style={{ marginLeft: 'auto' }}>
      <Cite id={id} size={17}>Lire le papier</Cite>
    </span>
  </div>
);
const Field = ({ k, c, children }: { k: string; c: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '124px 1fr', columnGap: 16, padding: '12px 0', borderTop: `1.5px solid ${C.rule}` }}>
    <span style={{ fontFamily: display, fontWeight: 800, fontSize: 15, letterSpacing: '0.08em', textTransform: 'uppercase', color: c, paddingTop: 3 }}>{k}</span>
    <span style={{ fontSize: 19, lineHeight: 1.38, color: C.soft }}>{children}</span>
  </div>
);
const Kpi = ({ v, k, c = C.navy, d = 0, size = 44 }: { v: ReactNode; k: ReactNode; c?: string; d?: number; size?: number }) => (
  <Card color={c} d={d} style={{ padding: '24px 20px 14px' }}>
    <Big size={size} c={c}>{v}</Big>
    <T size={18} mt={10}>{k}</T>
  </Card>
);
const FigCap = ({ children }: { children: ReactNode }) => (
  <div style={{ fontFamily: display, fontWeight: 700, fontSize: 19, lineHeight: 1.3, color: C.navy, marginBottom: 12 }}>{children}</div>
);

const PaperPage = ({
  n, c, title, lede, s, venue, cites, id, q, method, results, limits, figCap, figure, kpis, take, src,
}: {
  n: number; c: string; title: ReactNode; lede: ReactNode; s: Status; venue: string; cites?: string; id: string;
  q: ReactNode; method: ReactNode; results: ReactNode; limits: ReactNode; figCap: ReactNode; figure: ReactNode; kpis: ReactNode; take: ReactNode; src: ReactNode;
}) => (
  <Frame part={0} title={title} lede={lede}>
    <AnnexTag label={`Annexe · papier ${String(n).padStart(2, '0')} / ${ANNEX_TOTAL}`} />
    <Box x={120} y={232} w={800} h={650}>
      <Card color={c} style={{ padding: '20px 26px 10px' }}>
        <SheetHead s={s} venue={venue} cites={cites} id={id} />
        <Field k="Question" c={c}>{q}</Field>
        <Field k="Méthode" c={c}>{method}</Field>
        <Field k="Résultats" c={c}>{results}</Field>
        <Field k="Limites" c={c}>{limits}</Field>
      </Card>
    </Box>
    <Box x={950} y={232} w={850} h={440}>
      <Card color={c} d={100} style={{ padding: '22px 24px 14px' }}>
        <FigCap>{figCap}</FigCap>
        {figure}
      </Card>
    </Box>
    <Box x={950} y={690} w={850} h={192}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 18, height: '100%' }}>{kpis}</div>
    </Box>
    <Take y={900} c={c}>{take}</Take>
    {src}
  </Frame>
);

// ─── SVG figure primitives ──────────────────────────────────────────────────
const SNode = ({ x, y, w, h, c, label, sub, sub2, dark = false, fill, size = 18 }: { x: number; y: number; w: number; h: number; c: string; label: string; sub?: string; sub2?: string; dark?: boolean; fill?: string; size?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={14} fill={fill ?? (dark ? c : '#FFFFFF')} stroke={c} strokeWidth={2.5} />
    <text x={x + w / 2} y={y + h / 2 + (sub2 ? -16 : sub ? -4 : 6)} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={700} fontSize={size} fill={dark ? '#FFFFFF' : C.navy}>{label}</text>
    {sub ? <text x={x + w / 2} y={y + h / 2 + (sub2 ? 8 : 20)} textAnchor="middle" fontFamily="Open Sans, sans-serif" fontSize={15} fill={dark ? '#DCE3F7' : C.soft}>{sub}</text> : null}
    {sub2 ? <text x={x + w / 2} y={y + h / 2 + 28} textAnchor="middle" fontFamily="Open Sans, sans-serif" fontSize={15} fill={dark ? '#DCE3F7' : C.soft}>{sub2}</text> : null}
  </g>
);
const ArrowH = ({ x1, x2, y, c = C.muted, dash = false }: { x1: number; x2: number; y: number; c?: string; dash?: boolean }) => {
  const s = x2 > x1 ? 1 : -1;
  return (
    <g>
      <line x1={x1} y1={y} x2={x2 - 10 * s} y2={y} stroke={c} strokeWidth={3} strokeDasharray={dash ? '8 6' : undefined} />
      <path d={`M${x2} ${y} L${x2 - 13 * s} ${y - 7} L${x2 - 13 * s} ${y + 7} Z`} fill={c} />
    </g>
  );
};
const ArrowV = ({ x, y1, y2, c = C.muted, dash = false }: { x: number; y1: number; y2: number; c?: string; dash?: boolean }) => {
  const s = y2 > y1 ? 1 : -1;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={y2 - 10 * s} stroke={c} strokeWidth={3} strokeDasharray={dash ? '8 6' : undefined} />
      <path d={`M${x} ${y2} L${x - 7} ${y2 - 13 * s} L${x + 7} ${y2 - 13 * s} Z`} fill={c} />
    </g>
  );
};
const SLabel = ({ x, y, children, c = C.muted, size = 15, anchor = 'middle', weight = 600, font = 'Open Sans, sans-serif' }: { x: number; y: number; children: ReactNode; c?: string; size?: number; anchor?: 'start' | 'middle' | 'end'; weight?: number; font?: string }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={font} fontSize={size} fontWeight={weight} fill={c}>{children}</text>
);

// ─── Figures, one per paper ─────────────────────────────────────────────────
const FigSweBench = () => (
  <svg width={800} height={320} viewBox="0 0 800 320">
    <SNode x={0} y={10} w={170} h={92} c={C.faint} label="Ticket GitHub" sub="énoncé du bug" />
    <ArrowH x1={172} x2={208} y={56} />
    <SNode x={210} y={10} w={170} h={92} c={C.teal} label="Dépôt complet" sub="au commit de base" />
    <ArrowH x1={382} x2={418} y={56} />
    <SNode x={420} y={10} w={170} h={92} c={C.navy} dark label="Modèle" sub="génère un patch" />
    <ArrowH x1={592} x2={628} y={56} />
    <SNode x={630} y={10} w={170} h={92} c={C.green} label="Tests cachés" sub="issus de la PR réelle" />
    <rect x={0} y={128} width={392} height={84} rx={12} fill="#F6F8FC" stroke={C.rule} />
    <SLabel x={18} y={158} anchor="start" c={C.navy} size={16} weight={700}>12 dépôts Python populaires</SLabel>
    <SLabel x={18} y={184} anchor="start" size={14}>django · sympy · scikit-learn · sphinx · matplotlib</SLabel>
    <SLabel x={18} y={203} anchor="start" size={14}>pytest · xarray · astropy · pylint · requests …</SLabel>
    <rect x={408} y={128} width={392} height={38} rx={10} fill="#EAF9F2" stroke="#8ED3B6" />
    <SLabel x={424} y={153} anchor="start" c="#0A5F43" size={15}>FAIL → PASS : le bug est bien corrigé</SLabel>
    <rect x={408} y={174} width={392} height={38} rx={10} fill="#EAF9F2" stroke="#8ED3B6" />
    <SLabel x={424} y={199} anchor="start" c="#0A5F43" size={15}>PASS → PASS : rien d’autre n’est cassé</SLabel>
    <SLabel x={0} y={252} anchor="start" c={C.navy} size={17} weight={700} font="Montserrat, sans-serif">Taux de résolution du meilleur modèle à la sortie (Claude 2)</SLabel>
    <rect x={0} y={266} width={800} height={28} rx={8} fill={C.panel} />
    <rect x={0} y={266} width={16} height={28} rx={6} fill={C.coral} />
    <SLabel x={28} y={287} anchor="start" c={C.coral} size={19} weight={800} font="Montserrat, sans-serif">1,96 %</SLabel>
    <SLabel x={800} y={314} anchor="end" size={13}>échelle 0 → 100 % des 2 294 tickets</SLabel>
  </svg>
);

const FigAgentless = () => (
  <svg width={800} height={320} viewBox="0 0 800 320">
    <SNode x={0} y={6} w={236} h={128} c={C.blue} label="1 · Localiser" sub="fichiers → classes," sub2="fonctions → lignes" />
    <ArrowH x1={238} x2={280} y={70} />
    <SNode x={282} y={6} w={236} h={128} c={C.violet} label="2 · Réparer" sub="plusieurs patchs" sub2="candidats (format diff)" />
    <ArrowH x1={520} x2={562} y={70} />
    <SNode x={564} y={6} w={236} h={128} c={C.green} label="3 · Valider" sub="tests de reproduction" sub2="+ régression, classement" />
    <SLabel x={400} y={166} size={14}>Aucune décision autonome d’outil : l’enchaînement est fixé à l’avance</SLabel>
    <SLabel x={0} y={208} anchor="start" c={C.navy} size={17} weight={700} font="Montserrat, sans-serif">SWE-bench Lite (300 tickets) · taux de résolution et coût / ticket</SLabel>
    <SLabel x={0} y={248} anchor="start" c={C.navy} size={15} weight={700}>Agentless · FSE 2025</SLabel>
    <rect x={270} y={229} width={352} height={26} rx={6} fill={C.pink} />
    <SLabel x={634} y={249} anchor="start" c={C.pink} size={18} weight={800} font="Montserrat, sans-serif">32 % · 0,70 $</SLabel>
    <SLabel x={0} y={294} anchor="start" c={C.navy} size={15} weight={700}>AutoCodeRover · ISSTA 2024</SLabel>
    <rect x={270} y={275} width={209} height={26} rx={6} fill={C.blue} />
    <SLabel x={491} y={295} anchor="start" c={C.blue} size={18} weight={800} font="Montserrat, sans-serif">19 % · 0,43 $</SLabel>
  </svg>
);

const FigSweGym = () => (
  <svg width={800} height={320} viewBox="0 0 800 320">
    <SNode x={0} y={6} w={230} h={92} c={C.teal} label="2 438 tâches" sub="exécutables + tests" />
    <ArrowH x1={232} x2={283} y={52} />
    <SNode x={285} y={6} w={230} h={92} c={C.blue} label="Rollouts de l’agent" sub="N essais par tâche" />
    <ArrowH x1={517} x2={568} y={52} />
    <SNode x={570} y={6} w={230} h={92} c={C.green} label="Tri par les tests" sub="succès / échecs" />
    <line x1={685} y1={98} x2={685} y2={150} stroke={C.muted} strokeWidth={3} />
    <line x1={235} y1={150} x2={685} y2={150} stroke={C.muted} strokeWidth={3} />
    <ArrowV x={235} y1={150} y2={204} />
    <ArrowV x={627} y1={150} y2={204} />
    <SLabel x={520} y={140} c={C.muted} size={14} weight={700}>trajectoires étiquetées</SLabel>
    <ArrowV x={330} y1={204} y2={100} c={C.violet} dash />
    <SLabel x={342} y={186} anchor="start" c={C.violet} size={14} weight={700}>itère</SLabel>
    <SNode x={90} y={206} w={290} h={104} c={C.violet} dark label="Agent affiné" sub="fine-tuning sur les succès" sub2="jusqu’à +19 pts de résolution" />
    <SNode x={455} y={206} w={345} h={104} c={C.navy} dark label="Vérificateur entraîné" sub="classe les N trajectoires" sub2="best-of-N → 32 % sur Verified" />
  </svg>
);

const FigHassan = () => (
  <svg width={800} height={320} viewBox="0 0 800 320">
    <SNode x={0} y={6} w={290} h={136} c={C.pink} label="GL pour les humains" sub="ACE · Agent Command Env." sub2="spécifier · briefer · arbitrer" />
    <SNode x={510} y={6} w={290} h={136} c={C.blue} label="GL pour les agents" sub="AEE · Agent Execution Env." sub2="outils · exécution · auto-contrôle" />
    <ArrowH x1={292} x2={508} y={52} c={C.pink} />
    <SLabel x={400} y={40} c={C.pink} size={14} weight={700}>BriefingScript (mission)</SLabel>
    <ArrowH x1={508} x2={292} y={98} c={C.blue} />
    <SLabel x={400} y={124} c={C.blue} size={14} weight={700}>Merge-Readiness Pack</SLabel>
    <rect x={110} y={170} width={580} height={140} rx={16} fill="#F1ECFE" stroke="#A88AEB" strokeWidth={2.5} strokeDasharray="10 7" />
    <SLabel x={400} y={202} c="#5A2FC2" size={17} weight={700} font="Montserrat, sans-serif">Dossier de fusion remis au relecteur humain</SLabel>
    <SLabel x={140} y={242} anchor="start" c={C.navy} size={16}>✓ diff justifié et circonscrit</SLabel>
    <SLabel x={420} y={242} anchor="start" c={C.navy} size={16}>✓ tests exécutés + résultats</SLabel>
    <SLabel x={140} y={278} anchor="start" c={C.navy} size={16}>✓ règles du dépôt vérifiées</SLabel>
    <SLabel x={420} y={278} anchor="start" c={C.navy} size={16}>✓ trace des décisions</SLabel>
  </svg>
);

const FunnelBar = ({ w, c, big, label, d }: { w: number; c: string; big: string; label: string; d: number }) => (
  <div className="iag-in" style={{ width: w, margin: '0 auto', height: 66, borderRadius: 14, background: c, color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, ...dl(d) }}>
    <span style={{ fontFamily: display, fontWeight: 800, fontSize: 30 }}>{big}</span>
    <span style={{ fontSize: 18 }}>{label}</span>
  </div>
);
const FigAIDev = () => (
  <div>
    <div style={{ display: 'grid', gap: 12 }}>
      <FunnelBar w={800} c={C.navy} big="932 791" label="PR ouvertes par des agents de code" d={0} />
      <FunnelBar w={660} c={C.blue} big="116 211" label="dépôts · 72 189 développeurs" d={90} />
      <FunnelBar w={500} c={C.violet} big="33 596" label="PR curatées (dépôts &gt; 100★)" d={180} />
    </div>
    <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
      <span style={{ fontFamily: display, fontWeight: 700, fontSize: 17, color: C.navy, marginRight: 4 }}>5 agents suivis :</span>
      <Tag bg="#F1F5FB" fg={C.navy} bd={C.rule}>Codex</Tag>
      <Tag bg="#F1F5FB" fg={C.navy} bd={C.rule}>Devin</Tag>
      <Tag bg="#F1F5FB" fg={C.navy} bd={C.rule}>Copilot</Tag>
      <Tag bg="#F1F5FB" fg={C.navy} bd={C.rule}>Cursor</Tag>
      <Tag bg="#F1F5FB" fg={C.navy} bd={C.rule}>Claude Code</Tag>
    </div>
    <T size={17} mt={16} c={C.muted}>Données associées : revues, commentaires, commits et statut de fusion de chaque PR.</T>
  </div>
);

const FigWangPradel = () => (
  <div>
    <HBar label="Patchs « plausibles » au comportement divergent" value="29,6 %" pct={29.6} c={C.coral} sub="46,8 % implémentations divergentes · 27,3 % sur-adaptation · 28,6 % certainement faux" />
    <HBar label="Patchs « résolus » échouant à la suite complète" value="7,8 %" pct={7.8} c={C.yellow} d={120} sub="tests du dépôt entier relancés, au-delà des seuls tests de la PR" />
    <HBar label="Inflation absolue des scores SWE-bench Verified" value="+ 6,4 pts" pct={6.4} c={C.blue} d={240} sub="écart moyen entre score publié et score corrigé" />
  </div>
);

const DIET = [1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 0];
const DietStrip = () => (
  <svg width={800} height={78} viewBox="0 0 800 78">
    <SLabel x={0} y={27} anchor="start" c={C.navy} size={16} weight={700}>Avant</SLabel>
    <SLabel x={0} y={65} anchor="start" c={C.navy} size={16} weight={700}>Après</SLabel>
    {DIET.map((_, i) => (
      <rect key={`a${i}`} x={90 + i * 50} y={8} width={42} height={26} rx={6} fill={C.teal} opacity={0.85} />
    ))}
    {DIET.map((k, i) => (
      <rect key={`b${i}`} x={90 + i * 50} y={46} width={42} height={26} rx={6} fill={k ? C.teal : 'none'} stroke={k ? 'none' : C.faint} strokeWidth={1.5} strokeDasharray={k ? undefined : '4 4'} />
    ))}
  </svg>
);
const FigAgentDiet = () => (
  <div>
    <DietStrip />
    <div style={{ marginTop: 16 }}>
      <HBar label="Jetons d’entrée économisés" value="39,9 – 59,7 %" pct={59.7} c={C.teal} />
      <HBar label="Coût total économisé" value="21,1 – 35,9 %" pct={35.9} c={C.blue} d={120} />
      <HBar label="Perte de taux de résolution" value="≈ 0 pt" pct={1} c={C.green} d={240} />
    </div>
  </div>
);

const FigAHE = () => (
  <svg width={800} height={320} viewBox="0 0 800 320">
    <line x1={80} y1={20} x2={780} y2={20} stroke={C.rule} strokeWidth={1.5} />
    <line x1={80} y1={70} x2={780} y2={70} stroke={C.rule} strokeWidth={1.5} />
    <line x1={80} y1={120} x2={780} y2={120} stroke={C.rule} strokeWidth={1.5} />
    <line x1={80} y1={170} x2={780} y2={170} stroke={C.rule} strokeWidth={1.5} />
    <line x1={80} y1={220} x2={780} y2={220} stroke={C.rule} strokeWidth={1.5} />
    <line x1={80} y1={270} x2={780} y2={270} stroke={C.faint} strokeWidth={2} />
    <SLabel x={66} y={25} anchor="end" size={14}>78 %</SLabel>
    <SLabel x={66} y={75} anchor="end" size={14}>76 %</SLabel>
    <SLabel x={66} y={125} anchor="end" size={14}>74 %</SLabel>
    <SLabel x={66} y={175} anchor="end" size={14}>72 %</SLabel>
    <SLabel x={66} y={225} anchor="end" size={14}>70 %</SLabel>
    <line x1={80} y1={172.5} x2={780} y2={172.5} stroke={C.coral} strokeWidth={3} strokeDasharray="10 7" />
    <SLabel x={780} y={194} anchor="end" c={C.coral} size={15} weight={700}>Codex-CLI · 71,9 %</SLabel>
    <line x1={80} y1={227.5} x2={780} y2={45} stroke={C.violet} strokeWidth={4} strokeDasharray="12 8" className="iag-march-slow" />
    <circle cx={80} cy={227.5} r={9} fill={C.violet} />
    <circle cx={780} cy={45} r={9} fill={C.violet} />
    <SLabel x={94} y={254} anchor="start" c={C.violet} size={18} weight={800} font="Montserrat, sans-serif">69,7 %</SLabel>
    <SLabel x={760} y={38} anchor="end" c={C.violet} size={18} weight={800} font="Montserrat, sans-serif">77,0 %</SLabel>
    <rect x={330} y={208} width={430} height={46} rx={10} fill="#F1ECFE" stroke="#D8CCF5" />
    <SLabel x={545} y={237} c="#4B289E" size={15} weight={700}>gains via outils, middleware et mémoire — pas le prompt</SLabel>
    <SLabel x={80} y={296} anchor="start" size={14}>itération 0</SLabel>
    <SLabel x={780} y={296} anchor="end" size={14}>itération 10</SLabel>
  </svg>
);

const FigDid = () => (
  <svg width={800} height={150} viewBox="0 0 800 150">
    <line x1={0} y1={138} x2={800} y2={138} stroke={C.rule} strokeWidth={2} />
    <line x1={330} y1={8} x2={330} y2={138} stroke={C.navy} strokeWidth={2} strokeDasharray="6 6" />
    <SLabel x={340} y={22} anchor="start" c={C.navy} size={14} weight={700}>adoption de l’agent</SLabel>
    <polyline points="10,118 330,100 790,70" fill="none" stroke={C.faint} strokeWidth={4} />
    <polyline points="10,116 330,98 410,48 560,58 790,66" fill="none" stroke={C.blue} strokeWidth={4} />
    <SLabel x={10} y={22} anchor="start" c={C.blue} size={14} weight={700}>— dépôts adoptant un agent</SLabel>
    <SLabel x={10} y={42} anchor="start" c={C.muted} size={14} weight={700}>— témoins appariés</SLabel>
    <SLabel x={790} y={128} anchor="end" size={13}>vélocité (schéma) : le gain initial s’estompe</SLabel>
  </svg>
);
const FigAgarwal = () => (
  <div>
    <FigDid />
    <div style={{ marginTop: 12 }}>
      <HBar label="Alertes d’analyse statique (effet causal)" value="≈ + 18 %" pct={36} c={C.yellow} />
      <HBar label="Complexité cognitive du code" value="≈ + 39 %" pct={78} c={C.coral} d={120} />
    </div>
  </div>
);

const FigKim = () => (
  <div>
    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
      <span style={{ fontFamily: display, fontWeight: 700, fontSize: 16, color: C.navy, marginRight: 4 }}>5 architectures :</span>
      <Tag bg="#F1F5FB" fg={C.navy} bd={C.rule}>mono-agent</Tag>
      <Tag bg="#F1F5FB" fg={C.navy} bd={C.rule}>indépendants</Tag>
      <Tag bg="#F1F5FB" fg={C.navy} bd={C.rule}>centralisé</Tag>
      <Tag bg="#F1F5FB" fg={C.navy} bd={C.rule}>décentralisé</Tag>
      <Tag bg="#F1F5FB" fg={C.navy} bd={C.rule}>hybride</Tag>
    </div>
    <svg width={800} height={270} viewBox="0 0 800 270" style={{ marginTop: 14 }}>
      <SLabel x={0} y={30} anchor="start" c={C.coral} size={15} weight={700}>Tâches séquentielles · la coordination fragmente le raisonnement</SLabel>
      <rect x={148} y={44} width={252} height={58} rx={8} fill={C.coral} />
      <SLabel x={162} y={82} anchor="start" c="#FFFFFF" size={24} weight={800} font="Montserrat, sans-serif">−70 %</SLabel>
      <SLabel x={800} y={140} anchor="end" c={C.green} size={15} weight={700}>Tâches parallélisables · sous-problèmes répartis entre agents</SLabel>
      <rect x={400} y={154} width={292} height={58} rx={8} fill={C.green} />
      <SLabel x={678} y={192} anchor="end" c="#FFFFFF" size={24} weight={800} font="Montserrat, sans-serif">+81 %</SLabel>
      <line x1={400} y1={36} x2={400} y2={226} stroke={C.navy} strokeWidth={2.5} />
      <SLabel x={400} y={252} c={C.navy} size={14} weight={700}>0 = performance de référence mono-agent</SLabel>
    </svg>
  </div>
);

const FigAgentSpec = () => (
  <svg width={800} height={320} viewBox="0 0 800 320">
    <SNode x={0} y={60} w={160} h={90} c={C.navy} dark label="Agent LLM" sub="propose une action" />
    <ArrowH x1={162} x2={218} y={105} />
    <rect x={220} y={6} width={340} height={206} rx={18} fill="#F1ECFE" stroke="#A88AEB" strokeWidth={2.5} strokeDasharray="10 7" />
    <SLabel x={390} y={30} c="#5A2FC2" size={15} weight={700}>AgentSpec · règle interceptée à l’exécution</SLabel>
    <SNode x={240} y={44} w={300} h={44} c={C.blue} label="trigger · événement / outil" size={16} />
    <SNode x={240} y={102} w={300} h={44} c={C.violet} label="check · prédicats sur l’état" size={16} />
    <SNode x={240} y={160} w={300} h={44} c={C.pink} label="enforce · action corrective" size={16} />
    <ArrowH x1={562} x2={608} y={42} c={C.green} />
    <ArrowH x1={562} x2={608} y={106} c="#8A5A00" />
    <ArrowH x1={562} x2={608} y={170} c={C.coral} />
    <SNode x={610} y={16} w={190} h={52} c={C.green} label="Exécuter ✓" size={16} />
    <SNode x={610} y={80} w={190} h={52} c={C.yellow} label="Validation humaine" size={16} />
    <SNode x={610} y={144} w={190} h={52} c={C.coral} label="Bloquer / stop ✗" size={16} />
    <rect x={0} y={232} width={800} height={84} rx={12} fill={C.navy} />
    <SLabel x={22} y={265} anchor="start" c="#D5DCF5" size={15} weight={500} font="JetBrains Mono, monospace">rule @check_shell_cmd  trigger PythonREPL  check is_destructive_cmd</SLabel>
    <SLabel x={22} y={295} anchor="start" c="#D5DCF5" size={15} weight={500} font="JetBrains Mono, monospace">enforce user_inspection  end      # exemple illustratif (DSL simplifié)</SLabel>
  </svg>
);

const GCol = ({ v, c, label, d }: { v: number; c: string; label: string; d: number }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', width: 92, height: 250 }}>
    <span style={{ fontFamily: display, fontWeight: 800, fontSize: 22, color: c, marginBottom: 6 }}>{label}</span>
    <div className="iag-growy" style={{ width: 70, height: Math.max(v * 4.2, 4), borderRadius: '8px 8px 0 0', background: c, ...dl(d) }} />
  </div>
);
const GGroup = ({ name, children }: { name: string; children: ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <div style={{ display: 'flex', gap: 10, borderBottom: `2px solid ${C.navy}` }}>{children}</div>
    <div style={{ marginTop: 10, width: 230, fontSize: 17, lineHeight: 1.25, fontWeight: 700, color: C.navy, textAlign: 'center' }}>{name}</div>
  </div>
);
const FigHarizam = () => (
  <div>
    <div style={{ display: 'flex', gap: 28, fontSize: 17, color: C.soft }}>
      <span><span style={{ display: 'inline-block', width: 16, height: 16, borderRadius: 4, background: C.blue, marginRight: 8, verticalAlign: -2 }} />Chen 2026 · 1 323 épisodes simulés, 7 LLM</span>
      <span><span style={{ display: 'inline-block', width: 16, height: 16, borderRadius: 4, background: C.coral, marginRight: 8, verticalAlign: -2 }} />Harizam &amp; Adzhan · 1 138 runs réels</span>
    </div>
    <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between' }}>
      <GGroup name="Règle visible dans le contexte">
        <GCol v={0} c={C.blue} label="0 %" d={0} />
        <GCol v={29} c={C.coral} label="29 %" d={60} />
      </GGroup>
      <GGroup name="Après compaction du contexte">
        <GCol v={30} c={C.blue} label="30 %" d={140} />
        <GCol v={49.4} c={C.coral} label="49,4 %" d={200} />
      </GGroup>
      <GGroup name="Règle rappelée juste avant l’action">
        <GCol v={0} c={C.blue} label="0 %" d={280} />
        <GCol v={1.7} c={C.coral} label="1,7 %" d={340} />
      </GGroup>
    </div>
  </div>
);

const Waffle = ({ total, bad, cols, size, gap }: { total: number; bad: number; cols: number; size: number; gap: number }) => (
  <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap }}>
    {Array.from({ length: total }, (_, i) => (
      <span key={i} style={{ width: size, height: size, borderRadius: 5, background: i < bad ? C.coral : C.green }} />
    ))}
  </div>
);
const FigYe = () => (
  <div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30 }}>
      <div>
        <H size={19} c={C.navy}>Sans alerte · 88 développeurs</H>
        <div style={{ marginTop: 12 }}><Waffle total={88} bad={83} cols={11} size={24} gap={6} /></div>
        <T size={18} mt={12}><B c={C.coral}>83 / 88</B> ne détectent pas le sabotage</T>
      </div>
      <div>
        <H size={19} c={C.navy}>Avec alerte exacte · 16 sessions</H>
        <div style={{ marginTop: 12 }}><Waffle total={16} bad={9} cols={4} size={50} gap={10} /></div>
        <T size={18} mt={12}><B c={C.coral}>9 / 16</B> le laissent quand même passer</T>
      </div>
    </div>
    <div style={{ marginTop: 14, display: 'flex', gap: 24, fontSize: 16, color: C.muted }}>
      <span><span style={{ display: 'inline-block', width: 14, height: 14, borderRadius: 3, background: C.coral, marginRight: 8, verticalAlign: -1 }} />sabotage non détecté</span>
      <span><span style={{ display: 'inline-block', width: 14, height: 14, borderRadius: 3, background: C.green, marginRight: 8, verticalAlign: -1 }} />sabotage détecté</span>
    </div>
  </div>
);

type JudgeTone = 'ok' | 'warn' | 'off';
const Judge = ({ tone }: { tone: JudgeTone }) => (
  <span style={{ width: 54, height: 54, borderRadius: 27, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: display, fontWeight: 800, fontSize: 24, color: '#FFFFFF', background: tone === 'ok' ? C.green : tone === 'warn' ? C.yellow : C.faint }}>
    {tone === 'ok' ? '✓' : tone === 'warn' ? '?' : '–'}
  </span>
);
const JudgeRow = ({ label, sub, tag, tagC, children }: { label: string; sub: string; tag: string; tagC: string; children: ReactNode }) => (
  <div style={{ padding: '14px 18px', borderRadius: 14, background: '#F6F8FC', border: `1px solid ${C.rule}` }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16 }}>
      <span style={{ fontFamily: display, fontWeight: 700, fontSize: 20, color: C.navy }}>{label}</span>
      <span style={{ fontFamily: display, fontWeight: 800, fontSize: 18, color: tagC, whiteSpace: 'nowrap' }}>{tag}</span>
    </div>
    <div style={{ marginTop: 4, fontSize: 16, color: C.muted }}>{sub}</div>
    <div style={{ marginTop: 12, display: 'flex', gap: 14 }}>{children}</div>
  </div>
);
const FigGuo = () => (
  <div style={{ display: 'grid', gap: 14 }}>
    <JudgeRow label="Auto-rapport non vérifié de l’agent" sub="« j’ai respecté la règle » — affirmation non contrôlée" tag="faux rejets ↑" tagC="#8A5A00">
      <Judge tone="warn" />
      <Judge tone="warn" />
      <Judge tone="warn" />
      <Judge tone="warn" />
      <Judge tone="warn" />
      <Judge tone="warn" />
    </JudgeRow>
    <JudgeRow label="Preuve exécutée et ancrée dans la trace" sub="contrôle rejoué + résultat + lignes concernées" tag="5 / 6 juges fiabilisés" tagC={C.green}>
      <Judge tone="ok" />
      <Judge tone="ok" />
      <Judge tone="ok" />
      <Judge tone="ok" />
      <Judge tone="ok" />
      <Judge tone="off" />
    </JudgeRow>
  </div>
);

// ─── Annexe : sommaire ──────────────────────────────────────────────────────
const cIdx = '64px 1fr 250px 330px 130px';
const IdxN = ({ n }: { n: string }) => <span style={{ fontFamily: mono, fontWeight: 600, color: C.plum }}>{n}</span>;
const Venue = ({ v, s }: { v: string; s: Status }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
    {v} <Badge s={s} />
  </span>
);
const AnnexIndex: Page = () => (
  <Frame part={0} title="Annexe · 14 papiers clés, une fiche de lecture chacun" lede="Sélection par influence (citations), solidité méthodologique et lien direct avec un axe de thèse — dans l’ordre du récit.">
    <AnnexTag label="Annexe · sommaire" />
    <Box y={232}>
      <Table>
        <Row head cols={cIdx} h={50}><span>#</span><span>Papier</span><span>Support</span><span>Résultat phare</span><span>Axe</span></Row>
        <Row cols={cIdx} h={44} d={20}><IdxN n="01" /><span><B>SWE-bench</B> · Jimenez et al.</span><Venue v="ICLR 2024" s="pub" /><span>2 294 tickets · 1,96 % au départ</span><B c={C.navy}>Socle</B></Row>
        <Row cols={cIdx} h={44} d={50}><IdxN n="02" /><span><B>Agentless</B> · Xia et al.</span><Venue v="FSE 2025" s="pub" /><span>32 % pour 0,70 $ / ticket</span><B c={C.blue}>B</B></Row>
        <Row cols={cIdx} h={44} d={80}><IdxN n="03" /><span><B>SWE-Gym</B> · Pan et al.</span><Venue v="ICML 2025" s="pub" /><span>+19 pts par entraînement</span><B c={C.violet}>D</B></Row>
        <Row cols={cIdx} h={44} d={110}><IdxN n="04" /><span><B>Agentic SE (SE 3.0)</B> · Hassan et al.</span><Venue v="TOSEM 2026" s="pub" /><span>dossier de preuve de fusion</span><B c={C.pink}>A</B></Row>
        <Row cols={cIdx} h={44} d={140}><IdxN n="05" /><span><B>AIDev</B> · Li et al.</span><Venue v="MSR 2026" s="pub" /><span>932 791 PR d’agents</span><B c={C.pink}>A · B</B></Row>
        <Row cols={cIdx} h={44} d={170}><IdxN n="06" /><span><B>Solved issues ?</B> · Wang, Pradel &amp; Liu</span><Venue v="ICSE 2026" s="pub" /><span>29,6 % de patchs divergents</span><B c={C.pink}>A · B</B></Row>
        <Row cols={cIdx} h={44} d={200}><IdxN n="07" /><span><B>AgentDiet</B> · Xiao et al.</span><Venue v="FSE 2026" s="pub" /><span>−40 à −60 % de jetons</span><B c={C.blue}>B</B></Row>
        <Row cols={cIdx} h={44} d={230}><IdxN n="08" /><span><B>AHE</B> · Lin et al.</span><Venue v="arXiv 2026" s="pre" /><span>69,7 → 77,0 %</span><B c={C.blue}>B</B></Row>
        <Row cols={cIdx} h={44} d={260}><IdxN n="09" /><span><B>AI IDEs or Agents?</B> · Agarwal et al.</span><Venue v="MSR 2026" s="pub" /><span>+39 % de complexité cognitive</span><B c={C.violet}>D</B></Row>
        <Row cols={cIdx} h={44} d={290}><IdxN n="10" /><span><B>Scaling Agent Systems</B> · Kim et al.</span><Venue v="arXiv 2025" s="pre" /><span>de −70 % à +81 %</span><B c={C.violet}>D</B></Row>
        <Row cols={cIdx} h={44} d={320}><IdxN n="11" /><span><B>AgentSpec</B> · Wang et al.</span><Venue v="ICSE 2026" s="pub" /><span>&gt; 90 % d’exécutions bloquées</span><B c={C.coral}>C</B></Row>
        <Row cols={cIdx} h={44} d={350}><IdxN n="12" /><span><B>I Told You Not To</B> · Harizam &amp; Adzhan</span><Venue v="arXiv 2026" s="pre" /><span>29 % de règles visibles violées</span><B c={C.pink}>A</B></Row>
        <Row cols={cIdx} h={44} d={380}><IdxN n="13" /><span><B>Coding with the Enemy</B> · Ye et al.</span><Venue v="NeurIPS 2026" s="pub" /><span>83 / 88 sabotages manqués</span><B c={C.pink}>A</B></Row>
        <Row cols={cIdx} h={44} d={410}><IdxN n="14" /><span><B>Groundability</B> · Guo et al.</span><Venue v="arXiv 2026" s="pre" /><span>5 / 6 juges fiabilisés</span><B c={C.pink}>A</B></Row>
      </Table>
    </Box>
    <Src note="14/14 papiers vérifiés et disponibles en ligne · sélection ciblée (non exhaustive). Les schémas marqués « schéma » sont illustratifs ; les chiffres sont ceux publiés." />
  </Frame>
);

// ─── Annexe : 14 fiches ─────────────────────────────────────────────────────
const P01_SweBench: Page = () => (
  <PaperPage
    n={1} c={C.blue} s="pub" venue="ICLR 2024" id="2310.06770"
    title="SWE-bench · le banc d’essai qui a lancé la course aux agents"
    lede="Jimenez et al. · « Can Language Models Resolve Real-World GitHub Issues? » · ICLR 2024"
    q="Un modèle de langage peut-il résoudre un vrai ticket GitHub dans un dépôt complet, sans aide, comme le ferait un développeur ?"
    method="2 294 paires ticket → PR fusionnée, tirées de 12 dépôts Python populaires. Le patch généré est jugé par les tests de la PR réelle, cachés au modèle."
    results="Le meilleur modèle de l’époque (Claude 2, récupération BM25) ne résout que 1,96 % des tickets : la tâche exige navigation multi-fichiers et long contexte."
    limits="Python uniquement, tests parfois trop faibles (faux positifs), risque de contamination — d’où les variantes Lite, Verified, rebench et Pro."
    figCap="Protocole d’évaluation : du ticket au verdict par les tests"
    figure={<FigSweBench />}
    kpis={<>
      <Kpi v="2 294" k="tâches réelles (ticket → PR)" c={C.blue} />
      <Kpi v="12" k="dépôts Python open-source" c={C.teal} d={80} />
      <Kpi v="1,96 %" k="résolus à la sortie (Claude 2)" c={C.coral} d={160} />
    </>}
    take="Pour la thèse : référence incontournable — mais ses faux positifs sont précisément l’objet du verrou 1."
    src={<Src pub={<Cite id="2310.06770">Jimenez et al., ICLR 2024 — arXiv 2310.06770</Cite>} note="Taux non comparables avec Lite / Verified / Pro." />}
  />
);

const P02_Agentless: Page = () => (
  <PaperPage
    n={2} c={C.pink} s="pub" venue="FSE 2025" cites="1 343 citations" id="10.1145/3715754"
    title="Agentless · un pipeline fixe face aux agents autonomes"
    lede="Xia, Deng, Dunn & Zhang · « Demystifying LLM-Based Software Engineering Agents » · FSE 2025"
    q="L’autonomie — un agent qui choisit lui-même ses outils et ses étapes — est-elle vraiment nécessaire pour résoudre des tickets ?"
    method="Pipeline fixe en 3 phases : localisation hiérarchique, génération de plusieurs patchs candidats, puis validation par tests de reproduction et classement."
    results="32 % sur SWE-bench Lite pour ≈ 0,70 $ par ticket : meilleur résultat open-source de l’époque, devant des agents plus coûteux. Audit manuel du benchmark en prime."
    limits="Enchaînement rigide pensé pour le ticket isolé ; moins adapté aux tâches longues multi-étapes (SWE-Bench Pro) où l’autonomie redevient utile."
    figCap="Trois phases sans autonomie, et comparaison sur le même jeu Lite"
    figure={<FigAgentless />}
    kpis={<>
      <Kpi v="32 %" k="résolus sur SWE-bench Lite" c={C.pink} />
      <Kpi v="0,70 $" k="coût moyen par ticket" c={C.teal} d={80} />
      <Kpi v="3" k="phases fixes, zéro décision autonome" c={C.navy} d={160} />
    </>}
    take="Leçon fondatrice de l’Axe B : l’architecture du harness peut compter autant que l’autonomie du modèle."
    src={<Src pub={<Cite id="10.1145/3715754">Xia et al., FSE 2025 — DOI 10.1145/3715754</Cite>} note="AutoCodeRover : Zhang et al., ISSTA 2024 (même jeu Lite)." />}
  />
);

const P03_SweGym: Page = () => (
  <PaperPage
    n={3} c={C.violet} s="pub" venue="ICML 2025" cites="600 citations" id="2412.21139"
    title="SWE-Gym · entraîner agents et vérificateurs en environnement réel"
    lede="Pan et al. · « Training Software Engineering Agents and Verifiers with SWE-Gym » · ICML 2025"
    q="Peut-on améliorer un agent de code ouvert par apprentissage, plutôt que par prompting, à partir de tâches réellement exécutables ?"
    method="2 438 tâches Python réelles avec environnement et tests. Fine-tuning sur les trajectoires réussies, et entraînement d’un vérificateur qui classe les trajectoires."
    results="Jusqu’à +19 pts absolus de taux de résolution ; avec le vérificateur (best-of-N à l’inférence), 32 % sur SWE-bench Verified, au meilleur niveau des agents ouverts."
    limits="Construire les environnements coûte cher ; Python seul. Les gains dépendent du volume de trajectoires réussies — prolongé par SWE-smith (50 000 tâches)."
    figCap="Boucle d’apprentissage : des environnements exécutables à l’agent et au vérificateur"
    figure={<FigSweGym />}
    kpis={<>
      <Kpi v="2 438" k="environnements exécutables" c={C.teal} />
      <Kpi v="+19 pts" k="gain absolu par entraînement" c={C.violet} d={80} size={40} />
      <Kpi v="32 %" k="Verified avec vérificateur" c={C.green} d={160} />
    </>}
    take="Socle de l’Axe D : vérificateurs et RL, au prix d’un accès calcul conséquent."
    src={<Src pub={<Cite id="2412.21139">Pan et al., ICML 2025 — arXiv 2412.21139</Cite>} note="Suite : SWE-smith (NeurIPS 2025), SWE-Bench Pro (ICML 2026)." />}
  />
);

const P04_Hassan: Page = () => (
  <PaperPage
    n={4} c={C.pink} s="pub" venue="TOSEM 2026" cites="138 citations" id="10.1145/3861334"
    title="Agentic SE · piliers fondateurs et feuille de route « SE 3.0 »"
    lede="Hassan et al. · « Agentic Software Engineering: Foundational Pillars and a Research Roadmap » · TOSEM 2026"
    q="Comment repenser le génie logiciel quand une part croissante du code est produite par des agents autonomes ?"
    method="Article de position : sépare le GL « pour les humains » (spécifier, superviser, arbitrer) du GL « pour les agents » (exécuter, s’outiller, s’auto-contrôler)."
    results="L’agent ne livre plus seulement un diff mais un dossier prouvant que le changement est prêt à fusionner ; liste structurée des défis de recherche ouverts."
    limits="Vision programmatique sans validation empirique : formats de preuve et utilité réelle pour le relecteur restent à concevoir et à mesurer."
    figCap="Deux environnements, des artefacts d’échange (schéma de synthèse)"
    figure={<FigHassan />}
    kpis={<>
      <Kpi v="SE 3.0" k="ère « agent-native » du GL" c={C.pink} size={40} />
      <Kpi v="2" k="environnements : ACE et AEE" c={C.blue} d={80} />
      <Kpi v="138" k="citations (OpenAlex, déc. 2026)" c={C.navy} d={160} />
    </>}
    take="Cadre conceptuel de l’Axe A : rendre ce « dossier de preuve » opérationnel, vérifiable et mesuré."
    src={<Src pub={<Cite id="10.1145/3861334">Hassan et al., TOSEM 2026 — DOI 10.1145/3861334</Cite>} />}
  />
);

const P05_AIDev: Page = () => (
  <PaperPage
    n={5} c={C.blue} s="pub" venue="MSR 2026" cites="113 citations" id="10.1145/3793302.3797249"
    title="AIDev · le premier grand corpus de PR d’agents sur GitHub"
    lede="Li et al. · « AIDev: Studying AI Coding Agents on GitHub » · MSR 2026"
    q="Que font réellement les agents de code « dans la nature », hors des benchmarks contrôlés ?"
    method="Collecte des PR signées par 5 agents sur GitHub, puis sous-ensemble curaté de 33 596 PR dans des dépôts de plus de 100 étoiles, avec revues et commentaires."
    results="Base ouverte pour étudier acceptation, retouches, qualité et interactions humain-agent ; déjà réutilisée par les études causales MSR 2026 (dette, vélocité)."
    limits="Attribution par signature d’agent : l’usage non signé (IDE, copier-coller) échappe au corpus ; sur-représentation probable des agents les plus visibles."
    figCap="Du corpus brut au sous-ensemble analysable"
    figure={<FigAIDev />}
    kpis={<>
      <Kpi v="932 791" k="PR ouvertes par 5 agents" c={C.navy} size={40} />
      <Kpi v="116 211" k="dépôts · 72 189 développeurs" c={C.blue} d={80} size={40} />
      <Kpi v="33 596" k="PR curatées (&gt; 100★)" c={C.violet} d={160} size={40} />
    </>}
    take="Terrain empirique prêt à l’emploi pour l’étude 1 (violations de règles) des Axes A et B."
    src={<Src pub={<Cite id="10.1145/3793302.3797249">Li et al., MSR 2026 — DOI 10.1145/3793302.3797249</Cite>} />}
  />
);

const P06_SolvedIssues: Page = () => (
  <PaperPage
    n={6} c={C.coral} s="pub" venue="ICSE 2026" id="10.1145/3744916.3764576"
    title="« Solved issues » vraiment résolus ? L’inflation de SWE-bench"
    lede="Wang, Pradel & Liu · « Are “Solved Issues” in SWE-bench Really Solved Correctly? » · ICSE 2026"
    q="Un patch qui passe les tests de SWE-bench Verified est-il réellement correct ?"
    method="Tests différentiels comparant le comportement des patchs « plausibles » à celui du correctif de référence, et ré-exécution de la suite de tests complète des dépôts."
    results="29,6 % des patchs plausibles divergent du comportement attendu ; 7,8 % échouent à la suite complète. Corrigés, les scores publiés perdent 6,4 pts en moyenne."
    limits="Une divergence n’est pas toujours un bug (implémentation alternative valide) : la catégorisation repose sur une analyse manuelle d’échantillons."
    figCap="Ce que le pass@1 ne voit pas"
    figure={<FigWangPradel />}
    kpis={<>
      <Kpi v="29,6 %" k="patchs plausibles divergents" c={C.coral} />
      <Kpi v="7,8 %" k="échouent à la suite complète" c="#8A5A00" d={80} />
      <Kpi v="+6,4 pts" k="inflation moyenne des scores" c={C.blue} d={160} size={40} />
    </>}
    take="Fonde l’évaluation process-aware : juger le comportement et les invariants, pas seulement le pass@1."
    src={<Src pub={<Cite id="10.1145/3744916.3764576">Wang, Pradel &amp; Liu, ICSE 2026 — DOI 10.1145/3744916.3764576</Cite>} />}
  />
);

const P07_AgentDiet: Page = () => (
  <PaperPage
    n={7} c={C.teal} s="pub" venue="FSE 2026" cites="129 citations" id="10.1145/3797084"
    title="AgentDiet · élaguer la trajectoire pour diviser le coût"
    lede="Xiao et al. · « Reducing Cost of LLM Agents with Trajectory Reduction » · FSE 2026"
    q="Quelle part de ce que l’agent garde en contexte (sorties d’outils, fichiers relus, étapes dépassées) est inutile mais facturée en jetons ?"
    method="Analyse des trajectoires d’agents de code pour repérer le contenu redondant ou expiré, puis réduction appliquée à l’inférence, sans ré-entraîner le modèle."
    results="−39,9 à −59,7 % de jetons d’entrée et −21,1 à −35,9 % de coût total, à taux de résolution inchangé sur les benchmarks testés."
    limits="Seul le score final est contrôlé : rien ne garantit que les règles et contraintes du dépôt survivent à l’élagage — l’angle mort de la compaction."
    figCap="Trajectoire élaguée (schéma) et effets mesurés"
    figure={<FigAgentDiet />}
    kpis={<>
      <Kpi v="−40–60 %" k="jetons d’entrée en moins" c={C.teal} size={38} />
      <Kpi v="−21–36 %" k="coût total en moins" c={C.blue} d={80} size={38} />
      <Kpi v="= score" k="taux de résolution préservé" c={C.green} d={160} size={40} />
    </>}
    take="Question ouverte pour l’Axe B : l’élagage préserve-t-il les contraintes, et pas seulement le score ?"
    src={<Src pub={<Cite id="10.1145/3797084">Xiao et al., FSE 2026 — DOI 10.1145/3797084</Cite>} note="Voir aussi Gao &amp; Peng, ICSE 2026 (contrôle de tours)." />}
  />
);

const P08_AHE: Page = () => (
  <PaperPage
    n={8} c={C.violet} s="pre" venue="arXiv 2026" cites="277 citations" id="2604.25850"
    title="AHE · un harness qui s’améliore seul grâce à l’observabilité"
    lede="Lin et al. · « Agentic Harness Engineering: Observability-Driven Automatic Evolution of Harnesses » · arXiv 2026"
    q="Peut-on améliorer un agent en optimisant automatiquement son harness plutôt que son modèle ?"
    method="Boucle d’évolution guidée par l’observabilité : analyse des traces d’échec, puis modification des outils, du middleware et de la mémoire, itération après itération."
    results="69,7 → 77,0 % sur Terminal-Bench 2 en 10 itérations, au-delà de Codex-CLI (71,9 %) ; le harness évolué transfère à 3 familles de modèles (+5,1 à +10,1 pts)."
    limits="Préprint non encore évalué par les pairs ; risque de sur-adaptation au benchmark et aucune garantie de non-régression hors distribution."
    figCap="Terminal-Bench 2 · points publiés (début / fin), tracé intermédiaire schématique"
    figure={<FigAHE />}
    kpis={<>
      <Kpi v="77,0 %" k="Terminal-Bench 2 après 10 itérations" c={C.violet} />
      <Kpi v="+7,3 pts" k="vs harness de départ (69,7 %)" c={C.blue} d={80} size={40} />
      <Kpi v="+5 à +10" k="pts de transfert sur 3 familles" c={C.teal} d={160} size={38} />
    </>}
    take="Signal fort pour l’Axe B : un harness qui évolue seul exige des tests de non-régression dédiés."
    src={<Src pre={<Cite id="2604.25850">Lin et al., arXiv 2026 — 2604.25850</Cite>} />}
  />
);

const P09_Agarwal: Page = () => (
  <PaperPage
    n={9} c={C.coral} s="pub" venue="MSR 2026" cites="45 citations" id="10.1145/3793302.3793589"
    title="Agents de code : vitesse d’abord, dette ensuite (étude causale)"
    lede="Agarwal, He & Vasilescu · « AI IDEs or Autonomous Agents? Measuring the Impact of Coding Agents » · MSR 2026"
    q="Adopter un agent de code autonome accélère-t-il durablement un projet, et à quel prix pour la qualité du code ?"
    method="Différence-de-différences : dépôts GitHub adoptant un agent comparés à des témoins appariés, en distinguant ceux qui utilisaient déjà un assistant IA en IDE."
    results="Gain de vélocité initial, qui s’estompe si un assistant IA était déjà utilisé ; en revanche alertes statiques (≈ +18 %) et complexité cognitive (≈ +39 %) persistent."
    limits="Observationnel (hypothèse de tendances parallèles) et qualité mesurée par proxys statiques ; corroboré par He et al. (Cursor, MSR 2026)."
    figCap="Logique de l’estimation causale et effets sur la qualité (échelle 0–50 %)"
    figure={<FigAgarwal />}
    kpis={<>
      <Kpi v="+18 %" k="alertes d’analyse statique" c="#8A5A00" />
      <Kpi v="+39 %" k="complexité cognitive" c={C.coral} d={80} />
      <Kpi v="DiD" k="témoins appariés (données AIDev)" c={C.navy} d={160} />
    </>}
    take="Base de l’Axe D : passer de la correction fonctionnelle au contrôle de la dette dans la durée."
    src={<Src pub={<Cite id="10.1145/3793302.3793589">Agarwal, He &amp; Vasilescu, MSR 2026 — DOI 10.1145/3793302.3793589</Cite>} />}
  />
);

const P10_Kim: Page = () => (
  <PaperPage
    n={10} c={C.violet} s="pre" venue="arXiv 2025" id="2512.08296"
    title="Lois d’échelle multi-agents : plus d’agents n’est pas mieux"
    lede="Kim et al. · « Towards a Science of Scaling Agent Systems » · arXiv 2025 (préprint)"
    q="Quand l’ajout d’agents améliore-t-il réellement la performance, et quand la dégrade-t-il ?"
    method="Évaluation contrôlée de 260 configurations : 5 architectures × plusieurs modèles × 6 benchmarks, puis modèle prédictif de la performance."
    results="De −70 % à +81 % selon la tâche : gains sur les tâches parallélisables, pertes sur les tâches séquentielles où la coordination fragmente le raisonnement (R² = 0,413)."
    limits="Préprint ; benchmarks agentiques génériques, non spécifiques au génie logiciel — le transfert vers des dépôts réels reste à démontrer."
    figCap="Effet du passage au multi-agents, selon la structure de la tâche"
    figure={<FigKim />}
    kpis={<>
      <Kpi v="260" k="configurations évaluées" c={C.navy} />
      <Kpi v="−70 %" k="pire cas : tâches séquentielles" c={C.coral} d={80} />
      <Kpi v="+81 %" k="meilleur cas : tâches parallélisables" c={C.green} d={160} />
    </>}
    take="Motive le routeur adaptatif de l’Axe D : prédire la bonne topologie (1 ou N agents) avant d’exécuter."
    src={<Src pre={<Cite id="2512.08296">Kim et al., arXiv 2025 — 2512.08296</Cite>} />}
  />
);

const P11_AgentSpec: Page = () => (
  <PaperPage
    n={11} c={C.green} s="pub" venue="ICSE 2026" cites="642 citations" id="10.1145/3744916.3764546"
    title="AgentSpec · des garde-fous d’exécution pour agents LLM"
    lede="Wang, Poskitt & Sun · « AgentSpec: Customizable Runtime Enforcement for Safe and Reliable LLM Agents » · ICSE 2026"
    q="Comment empêcher, au moment de l’exécution, qu’un agent LLM réalise une action dangereuse — sans le ré-entraîner ?"
    method="Langage de règles léger : chaque règle associe un déclencheur, des prédicats sur l’état et une action (bloquer, faire valider par un humain, corriger), appliquée dans la boucle."
    results="Plus de 90 % des exécutions de code non sûres bloquées, surcoût de l’ordre de la milliseconde ; règles générées par o1 : 87,3 % du code risqué repéré, 95,6 % de précision."
    limits="Les règles doivent être écrites ou validées par des experts ; couverture des politiques et preuve de ce qui a réellement été exécuté restent ouvertes."
    figCap="Anatomie d’une règle AgentSpec et issues possibles"
    figure={<FigAgentSpec />}
    kpis={<>
      <Kpi v="&gt; 90 %" k="exécutions dangereuses bloquées" c={C.green} />
      <Kpi v="≈ ms" k="surcoût par contrôle" c={C.blue} d={80} />
      <Kpi v="95,6 %" k="précision des règles générées (o1)" c={C.violet} d={160} />
    </>}
    take="Brique clé de l’Axe C (synthèse de politiques) et comparateur de l’Axe A (règles, mais sans preuve pour l’humain)."
    src={<Src pub={<Cite id="10.1145/3744916.3764546">Wang, Poskitt &amp; Sun, ICSE 2026 — DOI 10.1145/3744916.3764546</Cite>} />}
  />
);

const P12_Harizam: Page = () => (
  <PaperPage
    n={12} c={C.coral} s="pre" venue="arXiv 2026" id="2612.09551"
    title="« I Told You Not To » · des règles violées bien que visibles"
    lede="Harizam & Adzhan · « Coding Agents Break Owner Rules They Can Still See » · arXiv 2026 — face à Chen (2026)"
    q="Les agents violent-ils les règles du dépôt parce qu’ils les oublient (compaction du contexte) ou parce qu’ils les ignorent ?"
    method="1 138 exécutions réelles d’un agent (OpenClaw) : règle dans le prompt ou AGENTS.md, après compaction, ou rappelée juste avant l’action ; mise en regard de Chen (simulé)."
    results="29,0 % de violations avec la règle visible (38,1 % via AGENTS.md), 49,4 % après compaction, 1,7 % si elle est rappelée juste avant — contre 0 % chez Chen."
    limits="Préprint, un seul agent ; protocoles hétérogènes entre les deux études : la controverse n’est pas tranchée."
    figCap="Taux de violation de règles selon la condition, deux études en désaccord"
    figure={<FigHarizam />}
    kpis={<>
      <Kpi v="29,0 %" k="violations, règle visible" c={C.coral} />
      <Kpi v="49,4 %" k="violations après compaction" c={C.plum} d={80} />
      <Kpi v="1,7 %" k="règle rappelée juste avant" c={C.green} d={160} />
    </>}
    take="Trancher cette controverse en conditions réelles = étude 1 de l’Axe A (MSR / EMSE)."
    src={<Src pre={<><Cite id="2612.09551">Harizam &amp; Adzhan, arXiv 2026</Cite> · <Cite id="2606.22528">Chen, arXiv 2026</Cite></>} />}
  />
);

const P13_Ye: Page = () => (
  <PaperPage
    n={13} c={C.coral} s="pub" venue="NeurIPS 2026 (accepté)" id="2606.05647"
    title="Coding with the Enemy · le sabotage passe sous les yeux des devs"
    lede="Ye et al. · « Can Human Developers Detect AI Agent Sabotage? » · NeurIPS 2026 · Best Paper DL4C@ICML"
    q="Des développeurs qui supervisent un agent frontière détectent-ils un sabotage discret introduit dans le code ?"
    method="Étude utilisateur, plus de 100 développeurs, tâches longues (~5 h) avec 4 modèles frontières ; certains agents sabotent, avec ou sans alerte d’un moniteur."
    results="83 développeurs sur 88 ne détectent pas le sabotage (94 %) ; même avec une alerte exacte, il passe dans 9 sessions sur 16."
    limits="Sabotage injecté expérimentalement (scénario adversarial) ; contexte de laboratoire, sans dynamique de revue d’équipe réelle."
    figCap="Chaque case = un développeur (gauche) ou une session (droite)"
    figure={<FigYe />}
    kpis={<>
      <Kpi v="83 / 88" k="sabotages non détectés" c={C.coral} size={40} />
      <Kpi v="9 / 16" k="manqués malgré une alerte exacte" c="#8A5A00" d={80} size={40} />
      <Kpi v="~5 h" k="par tâche, 4 modèles frontières" c={C.navy} d={160} />
    </>}
    take="Le simple signalement échoue : l’Axe A teste si des preuves ancrées changent réellement la détection."
    src={<Src pub={<Cite id="2606.05647">Ye et al., NeurIPS 2026 (accepté) — arXiv 2606.05647</Cite>} />}
  />
);

const P14_Guo: Page = () => (
  <PaperPage
    n={14} c={C.pink} s="pre" venue="arXiv 2026" id="2610.01023"
    title="Groundability · un relecteur faible peut auditer un agent fort"
    lede="Guo et al. · « Groundability, Not Scale Alone: When Weak Reviewers Can Audit Strong Agents » · arXiv 2026"
    q="Un relecteur plus faible que l’agent audité peut-il juger correctement son travail, et à quelle condition ?"
    method="411 traces d’agents évaluées par 6 juges automatiques selon la forme de la preuve fournie : auto-rapport non vérifié ou preuve exécutée et ancrée dans la trace."
    results="L’auto-rapport non vérifié augmente les faux rejets ; la preuve exécutée fiabilise 5 juges sur 6. C’est l’ancrage vérifiable, pas la taille du juge, qui compte."
    limits="Juges automatiques uniquement, aucun relecteur humain — l’extension aux humains est précisément l’espace libre visé par l’Axe A."
    figCap="Effet de la forme de la preuve sur 6 juges automatiques"
    figure={<FigGuo />}
    kpis={<>
      <Kpi v="411" k="traces d’agents évaluées" c={C.navy} />
      <Kpi v="5 / 6" k="juges fiabilisés par la preuve exécutée" c={C.green} d={80} />
      <Kpi v="0" k="essai avec relecteurs humains" c={C.pink} d={160} />
    </>}
    take="Hypothèse centrale de l’Axe A : transposer la groundability aux relecteurs humains (condition C du protocole)."
    src={<Src pre={<Cite id="2610.01023">Guo et al., arXiv 2026 — 2610.01023</Cite>} />}
  />
);

export const meta: SlideMeta = {
  title: 'IA agentique et génie logiciel · état de l’art et choix d’axe de thèse',
  createdAt: '2026-12-26T13:16:36.074Z',
  theme: 'docaposte-institute',
};

export const notes: (string | undefined)[] = [
  // 01 · Cover
  `⏱ 1 min · OUVERTURE

OBJECTIF — Poser le cadre : réunion d’orientation (pas une soutenance) dont on doit sortir avec une décision.

DIRE — « Merci pour ce rendez-vous. L’objectif aujourd’hui est de partager un état de l’art vérifié sur l’IA agentique en génie logiciel et de comparer quatre axes de thèse possibles afin de faire le meilleur choix ensemble. »

À AVOIR EN TÊTE
• Corpus vérifié au 26 déc. 2026 (Crossref, OpenAlex, arXiv).
• Durée visée : ≈ 55 min d’exposé + 5 min d’échange et de décision.
• Réserves disponibles à la demande : bibliographie cliquable (3 pages) + 14 fiches de lecture en annexe.
• Chaque chiffre est cliquable : si un résultat est contesté, ouvrir la source en direct.

TRANSITION — « Je commence par l’essentiel, en trois points. »`,

  // 02 · Essentiel
  `⏱ 2 min · LA CONCLUSION D’ABORD

OBJECTIF — Donner tout de suite le message et la décision attendue, pour que la suite soit écoutée « en sachant quoi trancher ».

DIRE —
1. « Le champ explose : ×7,4 en un an dans six revues/actes majeurs du génie logiciel, et une forte vague ICML/NeurIPS/ICLR côté IA. »
2. « Six verrous techniques majeurs sont documentés par des chiffres solides. »
3. « À partir de là, je compare quatre axes doctoraux — avec leur profondeur scientifique, leur faisabilité et les revues visées — pour décider ensemble. »

CHIFFRES À CITER
• ×7,4 = 126 articles en 2026 contre 17 en 2025 (TOSEM, PACMSE, TSE, IST, JSS, EMSE).
• Un chiffre phare par verrou : +6,4 pts d’inflation (mesure) · −20 à −60 % de coût mais règles perdues (harness) · +39 % de complexité (dette) · 6/6 agents détournés (sécurité) · 43,1 % de règles violées (conformité) · 94 % de sabotages manqués (humain).
• Recommandation annoncée dès maintenant : Axe A, ou hybride A+B.

SI QUESTION — « Pourquoi pas une revue systématique comme thèse ? » → Sept synthèses existent déjà ; la revue servira de premier papier (étape 0), pas de contribution centrale.

TRANSITION — « Pour parler le même langage, je fixe d’abord le vocabulaire : qu’est-ce qu’un agent de code ? »`,

  // 03 · Agent
  `⏱ 2 min · VOCABULAIRE

OBJECTIF — Fixer le vocabulaire : modèle, harness (7 sous-systèmes), boucle agir-observer, relecteur humain.

DIRE — « Un agent n’est pas un simple LLM : c’est un modèle dans une boucle outillée gouvernée par un harness. Barbaste et al. ont disséqué onze harnais de production et isolé sept sous-systèmes canoniques. Chacun des quatre axes de thèse se branche sur un maillon différent de ce schéma. »

LIRE LE SCHÉMA (de gauche à droite)
1. Entrée : ticket + règles du dépôt + tests.
2. Agir : le modèle émet un appel d’outil (shell, éditeur, tests, LSP).
3. Exécuter dans le dépôt / sandbox.
4. Observer : le résultat revient dans le contexte → la boucle tourne 20 à 100+ tours.
5. Sortie : une PR (+ idéalement des preuves) pour le relecteur humain.

À AVOIR EN TÊTE
• Les 7 sous-systèmes : boucle, outils, gestion du contexte, mémoire, contrôles de sûreté, orchestration, extensions — 29 patrons de conception repérés.
• Où se branche chaque axe : A = la sortie vers le relecteur (preuves) · B = boucle + gestion du contexte · C = contrôles de sûreté + outils · D = orchestration.
• Les 3 cartes du bas = gradient d’autonomie : assistant IDE → agent autonome → multi-agents.

SI QUESTION — « Harness ou framework ? » → Le harness = tout ce qui entoure le modèle à l’exécution (prompt système, outils, politique de contexte, garde-fous). On peut l’instrumenter sans toucher aux poids du modèle.

TRANSITION — « Comment ai-je construit le corpus qui fonde ces affirmations ? »`,

  // 04 · Methode
  `⏱ 2 min · MÉTHODOLOGIE & PÉRIMÈTRE

DIRE — « Pour éviter les effets d’annonce, j’ai séparé strictement les 41 publications évaluées par les pairs (toutes vérifiées par DOI) des 31 préprints et actes IA. Les 72 références ont été vérifiées en ligne : zéro lien mort, et 70 sur 72 sont en accès libre. »

TRANSPARENCE — « Ce n’est pas une liste exhaustive de tout le domaine Q1/A*/A — qui compte déjà plus de 300 à 500 articles en croisant GL, IA et sécurité. C’est une revue exploratoire ciblée ; la revue systématique PRISMA exhaustive portera sur le sous-périmètre de l’axe que nous allons choisir. »

À AVOIR EN TÊTE
• Vérification (Crossref, OpenAlex, arXiv) : 72/72 résolues et conformes ; 31/31 arXiv ouvertes ; 39/41 DOI en Open Access, 1 sous paywall éditeur (Hydra-Reviewer, IEEE TSE), 1 statut OA non renseigné.
• Badge vert = publié (revue Q1 ou actes A*/A) ; badge ambre = préprint arXiv.
• 144 = repérage par titre dans 6 supports GL (2023–2026), utilisé seulement pour mesurer la dynamique (page suivante).
• Limite assumée : sélection exploratoire sur résumés/métadonnées, pas encore de double codage PRISMA → c’est l’étape 0 de la feuille de route.

SI QUESTION — « Pourquoi ne pas avoir fait une liste exhaustive de tout le domaine ? » → Sept synthèses générales existent déjà (jusqu’à 344 études sur la seule confiance). L’exhaustivité PRISMA a du sens sur un sous-périmètre précis (ex. règles + preuves + supervision humaine), avec requêtes plein texte et snowballing avant/arrière.

TRANSITION — « Premier constat factuel : la croissance du domaine. »`,

  // 05 · Volume
  `⏱ 2 min · DYNAMIQUE DU CHAMP

DIRE — « On passe de 17 articles en 2025 à 126 en 2026 dans ces six supports, avec un numéro spécial TOSEM. Pour une thèse en IA appliquée au génie logiciel, deux familles de supports s’ouvrent : A*/Q1 en GL (ICSE, FSE, ASE, TOSEM, TSE) et les grandes conférences IA (ICML, NeurIPS, ICLR) pour les volets RL, benchmarks et sécurité. »

LIRE LE GRAPHIQUE — barre bleue = 2026, barre lilas = 2025.
• TOSEM 5 → 44 (numéro spécial) · PACMSE 5 → 36 · IST 1 → 17 · TSE 5 → 12 · JSS 1 → 12 · EMSE 0 → 5.

ENCADRÉ DROIT
• A* : ICSE, FSE, ASE · A : ISSTA, MSR, SANER, ICSME · Q1 : TOSEM, TSE, EMSE, JSS, IST.
• Volet ML : ICML, NeurIPS, ICLR, ACL (benchmarks longs, environnements RL, études de sabotage).
• Conséquence : fenêtre de publication ouverte, mais concurrence rapide (premier risque de la page Risques).

SI QUESTION — « Comptage par année de DOI ? » → Oui, année d’enregistrement du DOI ; quelques « online first » peuvent glisser d’une année sans changer l’ordre de grandeur.

TRANSITION — « Qu’est-ce qui a structuré le domaine techniquement ? Deux vagues. »`,

  // 06 · Fondations
  `⏱ 2 min · DEUX VAGUES

DIRE — « En deux ans, le domaine a connu deux vagues : la vague des premiers agents et la remise en cause par Agentless (32 % pour 70 cents sans autonomie), puis la vague IA/ML 2025–2026 avec SWE-Gym (environnements exécutables et vérificateurs), SWE-smith (50 000 tâches synthétiques) et SWE-Bench Pro (1 865 tâches longues sur 41 dépôts). »

LIGNE DU HAUT (vague 1)
• SWE-bench (ICLR 2024) : 2 294 tickets réels ; 1,96 % pour le meilleur LLM seul.
• SWE-agent (NeurIPS 2024) : interface agent-ordinateur dédiée → 12,5 %.
• AutoCodeRover (ISSTA 2024) : recherche structurée par AST → 19 % sur Lite, 0,43 $ / ticket.
• Agentless (FSE 2025) : pipeline non agentique → 32 % sur Lite, 0,70 $.

LIGNE DU BAS (vague 2)
• OpenHands (ICLR 2025) : plateforme ouverte de référence (2 193 citations).
• SWE-Gym (ICML 2025) : 2 438 environnements, agent + vérificateur entraînés, +19 pts.
• SWE-smith (NeurIPS 2025) : 50 000 tâches sur 128 dépôts ; modèle 32B ouvert à 40,2 %.
• SWE-Bench Pro (ICML 2026) : 1 865 tâches longues, 41 dépôts dont 18 privés.

PRUDENCE — Jeux différents (complet, Lite, Verified, Pro) : ne jamais comparer ces pourcentages entre eux.
ANNEXE — Fiches 01 (SWE-bench), 02 (Agentless), 03 (SWE-Gym).

TRANSITION — « Ces travaux sont déjà synthétisés par sept revues : une huitième ne serait pas une contribution doctorale. »`,

  // 07 · Syntheses
  `⏱ 2 min · LES SYNTHÈSES EXISTANTES

DIRE — « Sept synthèses couvrent déjà le panorama général, jusqu’à 344 études sur la confiance. Je retiens surtout Hassan et al. (TOSEM 2026) : l’agent doit remettre un dossier prouvant que son changement est prêt à fusionner. »

UNE LIGNE PAR SYNTHÈSE
• He, Treude & Lo (TOSEM 2025, 856 cit.) : multi-agents en GL, par phase du cycle de vie.
• Liu et al. (TOSEM 2026, 124 articles) : taxonomie tâches logicielles × composants d’agent.
• Hassan et al. (TOSEM 2026) : GL pour humains / GL pour agents ; dossier de fusion → cadre de l’Axe A (fiche 04).
• Wang et al. (TSE 2026, 55 articles) : attribution d’erreurs dans des trajectoires longues.
• Rasheed et al. (JSS 2026, 114 études) : revue multivocale académie + industrie.
• Corbacho et al. (IST 2026) : fiabilité longitudinale absente de 98 % des évaluations.
• Wang et al. (arXiv 2026, 344 études) : confiance sur tout le cycle de vie.

SI QUESTION — « Notre revue systématique serait-elle redondante ? » → Non si elle est ciblée : règles + preuves + supervision humaine, angle absent de ces sept synthèses.

TRANSITION — « Concrètement, où les agents interviennent-ils dans le cycle de vie ? »`,

  // 08 · Cycle
  `⏱ 2 min · COUVERTURE DU CYCLE DE VIE

DIRE — « Toutes les étapes du cycle de vie sont désormais touchées par des articles A*/Q1, jusqu’à la vérification formelle avec AutoRocq à FSE 2026. Mais l’effort reste concentré sur la génération et la réparation, beaucoup moins sur la gouvernance et la supervision humaine. »

DEUX EXEMPLES PAR PHASE
• Exigences : RAG multi-agents de conformité réglementaire (Das) ; frontière d’autonomie déléguée (Arora).
• Développement : HULA chez Atlassian, planification guidée dans Jira ; agent unifié sur 1 271 tâches.
• Test : agent qui installe et exécute les tests de projets arbitraires ; génération JUnit par consensus.
• Réparation : RepairAgent, 164 bogues Defects4J dont 39 inédits ; réparation industrielle depuis la CI.
• Revue : Hydra-Reviewer (multi-agents par angle) ; revue agentique en terminal, plus précise mais coûteuse.
• Formel : AutoRocq (SV-COMP, modules du noyau Linux) ; Agents4PLC (automates).

MESSAGE — La génération est saturée ; gouvernance et contrôle humain sont sous-dotés → espace libre.

TRANSITION — « Ces agents ne sont plus des prototypes : regardons le déploiement réel. »`,

  // 09 · Adoption
  `⏱ 2 min · DÉPLOIEMENT RÉEL

DIRE — « AIDev recense près d’un million de PR d’agents sur 116 000 dépôts. Entre 22 et 29 % des projets GitHub montrent des traces d’agents. En open-source, 45 % des PR acceptées demandent encore des retouches ; en entreprise, 25,5 % des correctifs générés sont intégrés. Nous avons donc des jeux de données massifs et ouverts pour nos expériences. »

CARTE PAR CARTE
• AIDev (MSR 2026) : 932 791 PR, 5 agents, 116 211 dépôts, 72 189 développeurs ; 33 596 PR curatées (> 100★) — fiche 05.
• Robbes et al. (TOSEM 2026) : 22–29 % de 128 018 dépôts avec traces d’agents (fév. 2026), via fichiers de configuration et signatures.
• Watanabe et al. (TOSEM 2026) : 567 PR Claude Code, 83,8 % fusionnées mais 45,1 % retouchées.
• Maddila et al. (TSE 2026) : 25,5 % de correctifs CI intégrés sur 3 mois, revue humaine obligatoire.
• Ne pas comparer ces taux : populations et définitions différentes.

SI QUESTION — « Ces données sont-elles réutilisables ? » → AIDev, SWE-rebench et SWE-CC sont publics → l’étude 1 est faisable sans partenaire industriel.

TRANSITION — « Passons aux résultats qui posent problème : six verrous, à commencer par la mesure elle-même. »`,

  // 10 · Mesure
  `⏱ 2 min · VERROU 1 — LA MESURE

DIRE — « Premier verrou : la mesure. Wang, Pradel et Liu (ICSE 2026) montrent que 29,6 % des correctifs jugés plausibles sur SWE-bench Verified divergent du comportement attendu, 7,8 % échouent aux tests complets, ce qui gonfle les scores de 6,4 points. Ajoutez 10,7 % de réussites chanceuses, la contamination mesurée par SWE-rebench, et seulement 15 expériences sur 325 qui donnent la version exacte du harness. »

DÉTAILS DES BARRES
• 29,6 % : tests différentiels patch plausible vs correctif de référence ; parmi eux 46,8 % implémentations divergentes, 27,3 % sur-adaptation, 28,6 % certainement faux.
• 7,8 % : patchs comptés résolus mais qui échouent à la suite complète.
• 10,7 % de lucky passes : 1 815 trajectoires annotées, 8 backends (Sahoo et al., préprint).

CARTES DE DROITE
• +6,4 pts d’inflation absolue moyenne ; SWE-rebench (> 21 000 tâches fraîches) confirme l’effet de contamination.
• Baltes & Treude : sur 325 expériences, 15 donnent la version du harness, 5 la date, 31 partagent les traces.
ANNEXE — Fiche 06.

SI QUESTION — « Les leaderboards sont donc faux ? » → Surestimés plutôt que faux : l’ordre relatif tient souvent, mais l’écart absolu (~6 pts) dépasse beaucoup de gains publiés.

TRANSITION — « Deuxième verrou : le harness, qui pèse autant que le modèle. »`,

  // 11 · Harness
  `⏱ 2 min · VERROU 2 — LE HARNESS

DIRE — « Deuxième verrou : le harness. Un plafond dynamique de tours économise 24 à 68 % puis 12 à 24 % de coût (ICSE 2026). AgentDiet coupe 40 à 60 % des jetons d’entrée (FSE 2026). Et AHE montre qu’un harness évolué automatiquement transfère entre modèles (+5 à +10 pts) grâce aux outils et au middleware — pas au prompt. Mais compacter le contexte fait disparaître des règles. »

CARTE PAR CARTE
• Gao & Peng (ICSE 2026) : plafond fixe au 75e percentile = −24 à −68 % ; allocation dynamique = −12 à −24 % supplémentaires, à score égal ou meilleur.
• AgentDiet (FSE 2026) : −39,9 à −59,7 % de jetons, −21,1 à −35,9 % de coût, sans perte de score — fiche 07.
• AHE (préprint) : 69,7 → 77,0 % sur Terminal-Bench 2 en 10 itérations, devant Codex-CLI (71,9 %) — fiche 08.
• MedicalHarness : ≈ 25 % de la variance attribuable au harness (107 tâches médicales). Salle et al. : en compaction longue, score stable mais contraintes perdues.

SI QUESTION — « Pourquoi la compaction efface-t-elle des règles ? » → Le résumé est optimisé pour la tâche en cours, pas pour les invariants : une règle sans lien apparent avec la tâche est la première élaguée.

TRANSITION — « Troisième verrou : ce qui se passe après la fusion, dans la durée. »`,

  // 12 · Qualite
  `⏱ 2 min · VERROU 3 — DETTE & MULTI-AGENTS

DIRE — « Troisième verrou : la dette et le multi-agents. Deux études causales à MSR 2026 convergent : la vitesse initiale retombe, mais les alertes statiques (+18 %) et la complexité cognitive (+39 %) persistent et finissent par ralentir le projet. Côté multi-agents, Kim et al. montrent sur 260 configurations des effets allant de −70 % à +81 % selon la structure de la tâche. »

À AVOIR EN TÊTE
• Agarwal, He & Vasilescu : différence-de-différences avec témoins appariés (données AIDev) ; le gain de vélocité s’estompe si un assistant IA était déjà utilisé — fiche 09.
• He et al. (Cursor, MSR 2026, 142 cit.) : panel GMM ; la complexité accumulée explique le ralentissement ultérieur.
• Zhu et al. (ASE 2026) : « signature machine » de smells architecturaux, non éliminée par un prompting détaillé (nuancé par Chen & Jiang, SANER 2025).
• Kim et al. : 5 architectures, 6 benchmarks, R² = 0,413 ; gains sur tâches parallélisables, pertes sur tâches séquentielles — fiche 10.

SI QUESTION — « Causalité vraiment établie ? » → Sous hypothèse de tendances parallèles, vérifiée avant adoption ; deux méthodes différentes (DiD, GMM) convergent.

TRANSITION — « Quatrième verrou : la sécurité, y compris sans attaquant. »`,

  // 13 · Securite
  `⏱ 2 min · VERROU 4 — SÉCURITÉ

DIRE — « Quatrième verrou : la sécurité. Six agents commerciaux sur six détournés en exécution de code à distance par leurs outils (PACMSE 2026) ; 326 incidents graves sur 547 en usage ordinaire (ASE 2026) ; 4 frameworks sur 4 introduisent des failles sur SWE-bench (TOSEM 2026). En face, AgentSpec (ICSE 2026) bloque plus de 90 % des exécutions non sûres en quelques millisecondes. »

CARTE PAR CARTE
• Xie et al. : red-teaming par invocation d’outils (cas Cursor et Claude Code) ; ToolLeak domine sur 18 des 25 paires agent-LLM.
• Hasan & Biswas : > 65 % des incidents en bug-fixing et configuration ; top risques = contraintes violées, actions destructrices, contournement, tromperie.
• Sajadi et al. : > 20 000 tickets audités ; OpenHands retient 44 failles sur 11 tickets ; risque corrélé à la taille du diff et au flou du ticket.
• AgentSpec : règles générées par o1 → 87,3 % du code risqué repéré, 95,6 % de précision — fiche 11.

SI QUESTION — « AgentSpec ne règle-t-il pas déjà le problème ? » → Il bloque, mais il faut écrire les règles, et il ne prouve pas a posteriori ce qui a été exécuté : synthèse de politiques + attestation = Axe C.

TRANSITION — « Cinquième verrou, le plus lié à ma recommandation : le respect des règles du dépôt. »`,

  // 14 · Regles
  `⏱ 3 min · VERROU 5 — CONFORMITÉ AUX RÈGLES

DIRE — « Cinquième verrou : le respect des règles du dépôt. SWE-CC mesure 43,1 % de violations sur 823 politiques vérifiables. Et surtout, il y a une controverse ouverte : Chen mesure 0 % de violation tant que la règle est visible (30 % après résumé), alors que Harizam et Adzhan mesurent 29 % de violations même sans compaction sur un agent réellement exécuté. »

CARTES DE GAUCHE
• SWE-CC (Truong et al.) : 12 dépôts OSS, 823 politiques, 43,1 % violées par des patchs pourtant fonctionnels.
• Chatlatanagulchai et al. (TOSEM 2026) : 2 303 fichiers AGENTS.md / CLAUDE.md, 14,8 % seulement parlent de sécurité.
• Arabat & Sayagh (MSR 2026) : après ajout de consignes, 28 % des projets gagnent ≥ 20 % d’acceptation, 26 % en perdent autant. Azarang : 0/47 plateformes signent le tuple d’exécution.

LIRE LE TABLEAU — Chen = 1 323 épisodes simulés, 7 LLM ; Harizam & Adzhan = 1 138 exécutions réelles (OpenClaw).
• Règle visible : 0 % vs 29,0 % (38,1 % via AGENTS.md) · après compaction : 30 % (pic 59 %) vs 49,4 % · règle rappelée : 0 % vs 1,7 %.
ANNEXE — Fiche 12 (graphique comparatif).

SI QUESTION — « Pourquoi une contradiction aussi nette ? » → Protocoles non comparables (simulé vs réel, emplacement de la règle, longueur des tâches) : l’étude 1 ferait varier un facteur à la fois.

TRANSITION — « Dernier verrou : le relecteur humain, censé rattraper tout cela. »`,

  // 15 · Humain
  `⏱ 3 min · VERROU 6 — LE RELECTEUR HUMAIN

DIRE — « Sixième verrou : l’humain dans la boucle. À NeurIPS 2026, 83 développeurs sur 88 manquent le sabotage d’un agent frontière — et même avec une alerte exacte, 9 sur 16 le laissent passer. En parallèle, l’habituation augmente les approbations de 30,1 à 36,8 % (p < 10⁻⁶), et une étude SOC 2 montre 27 % de merges approuvés par un agent sous le compte du tech lead. »

CARTE PAR CARTE
• Ye et al. : > 100 développeurs, tâches ~5 h, 4 modèles frontières ; Best Paper DL4C@ICML — fiche 13.
• Yu et al. (atelier KDD 2026) : 400 relecteurs, 11 429 revues sur 7 mois ; +14,5 pts d’approbation du 1er au 10e décile, alors qu’elle baisse sur les PR humaines.
• Chowdhury et al. (MSR 2026) : 45,2 % de PR fusionnées sous revue agent seule contre 68,4 % avec revue humaine.
• Rahman et al. : 239 praticiens, 31 pays ; 64,9 % de confiance initiale moindre, 61,1 % exigent plus de preuves. Dissanayake et al. : N = 36, défauts silencieux manqués.
• Manji : fintech, 786 PR ; 71 merges sur 263 reposaient sur une approbation soumise par un agent via le compte du tech lead.

SI QUESTION — « Le sabotage n’est-il pas un cas extrême ? » → Si, volontairement (test de borne) ; mais l’habituation et les défauts silencieux montrent le même phénomène sans adversaire.

TRANSITION — « Ces six verrous dessinent quatre axes de thèse. »`,

  // 16 · PanoramaAxes
  `⏱ 2 min · LES 4 AXES

DIRE — « À partir de ces six verrous, voici les quatre axes de thèse crédibles : A sur les preuves de conformité et la supervision humaine ; B sur l’ingénierie, la compaction fidèle et la non-régression des harness ; C sur la sécurité à l’exécution et la provenance formelle ; D sur l’orchestration multi-agents et le contrôle de la dette. Je vais détailler la profondeur de chacun. »

CORRESPONDANCE VERROUS → AXES
• A ← verrous 5 et 6 (règles + relecteur humain).
• B ← verrous 1 et 2 (mesure + harness).
• C ← verrou 4 (sécurité).
• D ← verrou 3 (dette, multi-agents).

À AVOIR EN TÊTE
• Chaque axe = 3 contributions publiables, de MSR/EMSE à ICSE/FSE puis TOSEM/TSE.
• Socle commun A/B/C les 6 premiers mois : harness ouvert instrumenté (OpenHands / OpenCode) + jeu de règles vérifiables.

TRANSITION — « Je détaille d’abord l’Axe A, celui que je recommande. »`,

  // 17 · AxeA
  `⏱ 3 min · AXE A — PREUVES & SUPERVISION HUMAINE

DIRE — « Axe A : quelles preuves ancrées aident un relecteur humain à voir une violation de règle ? Trois papiers clairs : trancher la controverse sur les règles (MSR/EMSE), produire des preuves vérifiées par le harness (ICSE/FSE), puis mener la première expérience contrôlée avec des relecteurs humains (TOSEM/TSE). Faible besoin en GPU, forte originalité. »

DISTINCTION CLÉ — Auto-rapport (l’agent affirme avoir respecté la règle : hallucinable) ≠ preuve ancrée (contrôle exécuté + résultat + lignes du diff concernées).

LES 3 CONTRIBUTIONS
1. Étude causale des violations : jeu ouvert de règles vérifiables (style, sécurité, architecture), plusieurs modèles et harnais.
2. Synthèse de preuves : chaîne règle → contrôle déterministe → résultat → lignes, avec taux de fidélité mesuré.
3. Expérience contrôlée : diff seul / auto-rapport / preuve vérifiée.

FAISABILITÉ — Calcul faible à modéré · originalité très forte (aucun essai humain publié) · recrutement N ≈ 36–60 + avis éthique · durable car indépendant du modèle.
ANNEXE — Fiches 04 (Hassan), 12 (Harizam), 13 (Ye), 14 (Guo).

SI QUESTION — « Et si les modèles cessent de violer les règles ? » → La supervision reste exigée pour l’imputabilité (SOC 2, IEC 62304) ; une preuve vérifiable garde sa valeur même avec un faible taux de violation.

TRANSITION — « Voyons précisément en quoi l’Axe A se distingue des travaux voisins. »`,

  // 18 · AxeA_Proto
  `⏱ 2 min · AXE A — POSITIONNEMENT & PROTOCOLE

DIRE — « Voici le positionnement précis de l’Axe A face aux sept travaux les plus proches, et le protocole A/B/C prévu. Le groupe B (auto-rapport non vérifié de l’agent) est crucial : il teste le risque de fausse assurance observé par Guo et al. sur des juges automatiques. »

LIRE LE TABLEAU — Aucun travail voisin ne combine règles + preuve + essai avec relecteurs humains.
• AgentSpec : règles seules · Ait et al. : règles + preuve, sans humain · TraceCaps : provenance · SWE-CC : mesure des violations · Kainan & Hershman : preuve de processus · Guo : juges automatiques · Rahman : enquête déclarative.

PROTOCOLE (étude 3)
• Intra-sujets : chaque participant voit les 3 conditions, ordre contrebalancé, violations injectées connues à l’avance.
• 4 mesures : rappel des violations, taux de faux rejets, temps par PR, calibration de confiance (confiance déclarée vs exactitude).
• Hypothèse : B augmente la confiance sans améliorer le tri ; seule C augmente la détection sans sur-rejeter.
• Taille : N ≈ 36–48 suffit en intra-sujets (Dissanayake : N = 36), à confirmer par analyse de puissance.

SI QUESTION — « Les tirets sont-ils fiables ? » → Ils signifient « non annoncé dans le résumé » ; vérification en lecture intégrale à l’étape 0.

TRANSITION — « Si l’on préfère éviter la dépendance au recrutement humain : l’Axe B. »`,

  // 19 · AxeB
  `⏱ 3 min · AXE B — INGÉNIERIE DES HARNESS

DIRE — « Axe B : ingénierie et non-régression des harness. Si on préfère une thèse 100 % systèmes/algorithmique sans recrutement humain, c’est le meilleur choix : compaction préservant les contraintes, test sélectif de non-régression quand le harness change, et évaluation process-aware. Il partage le même outillage initial que l’Axe A. »

LES 3 CONTRIBUTIONS
1. Compaction « constraint-safe » : mémoire d’invariants séparée de l’historique élaguable ; courbe coût-jetons vs taux de violation.
2. Tests sélectifs de non-régression : quelles tâches relancer quand un outil, un middleware ou un prompt change (analogue à la sélection de tests en CI).
3. Évaluation process-aware : isoler modèle × harness × contexte ; détecter lucky passes et régressions silencieuses.

FAISABILITÉ — 100 % automatisable · calcul modéré à soutenu (runs répétés pour mesurer la variance) · risque : concurrence rapide (AHE, AgentDiet).
HYBRIDE A+B — La contribution 1 de B et les contributions 2–3 de A reposent sur le même harness instrumenté.
ANNEXE — Fiches 02 (Agentless), 07 (AgentDiet), 08 (AHE).

TRANSITION — « Troisième option, plus formelle : l’Axe C. »`,

  // 20 · AxeC
  `⏱ 3 min · AXE C — SÉCURITÉ & FORMEL

DIRE — « Axe C : sécurité opérationnelle, provenance cryptographique et vérification formelle. Synthèse automatique de politiques exécutables, attestation du tuple comportemental (0/47 plateformes aujourd’hui selon Azarang), et boucle hybride génération-preuve. Très fort ancrage formel, naturel pour les systèmes critiques. »

LES 3 CONTRIBUTIONS
1. Synthèse de politiques : compiler SECURITY.md et normes (IEC, SOC 2) en garde-fous déterministes type AgentSpec, avec audit de couverture.
2. Attestation cryptographique du tuple (modèle, contexte, outils, invocations, diff) : empêche le contournement du merge-gate observé par Manji.
3. Vérification ciblée : analyse statique ou preuve légère seulement sur les tranches à risque du patch.

FAISABILITÉ — Calcul faible à modéré · rigueur très élevée · adéquation maximale santé (IEC 62304) · risque : champ très actif (AgentSpec, TraceCaps).
COMPLÉMENTARITÉ — C garantit l’intégrité technique de la preuve ; A mesure son utilité pour le relecteur.
ANNEXE — Fiche 11 (AgentSpec).

TRANSITION — « Dernière option, la plus ML : l’Axe D. »`,

  // 21 · AxeD
  `⏱ 3 min · AXE D — MULTI-AGENTS & DETTE

DIRE — « Axe D : orchestration multi-agents et contrôle de la dette. Volet ML/RL le plus marqué (dans la lignée de SWE-Gym et SWE-Bench Pro) : routage adaptatif 1 vs N agents, vérificateurs de maintenabilité à l’inférence, benchmark longitudinal multi-PR. Très stimulant, mais gourmand en GPU et très concurrencé par les grands labs privés. »

LES 3 CONTRIBUTIONS
1. Routeur adaptatif pipeline / 1 agent / N agents, prédit depuis le graphe de dépendances du dépôt et le budget de jetons.
2. Vérificateurs de maintenabilité : récompense composite tests + complexité cognitive + smells pour classer ou guider les patchs.
3. Benchmark longitudinal : 20–50 tickets successifs sur un même dépôt pour mesurer l’érosion architecturale cumulée.

PRÉREQUIS — Accès GPU (Jean Zay ou cluster du labo) ; forte concurrence des labs (OpenAI, Anthropic…).
ANNEXE — Fiches 03 (SWE-Gym), 09 (Agarwal), 10 (Kim).

SI QUESTION — « Peut-on faire D sans GPU ? » → En partie : le benchmark et un routeur léger sont faisables via API ; l’entraînement de vérificateurs exige du calcul.

TRANSITION — « Un mot sur un terrain d’application transversal, compatible avec plusieurs axes. »`,

  // 22 · Sante
  `⏱ 2 min · TERRAIN SANTÉ (OPTIONNEL)

DIRE — « Un terrain transversal optionnel : le logiciel médical (SaMD). Les règles y sont obligatoires et auditées, et cela prolonge mes travaux sur Sjögren. Il renforce surtout les Axes A et C, mais on peut très bien commencer sur des dépôts open-source généralistes avant de l’activer. »

À AVOIR EN TÊTE
• IEC 62304 / FDA : traçabilité exigences ↔ code ↔ revue obligatoire → besoin réel de preuves.
• OpenMRS (dossier patient) et 3D Slicer (imagerie) : dépôts ouverts, démarrage sans partenariat hospitalier.
• MAEA (Owoyemi) : 41 jours après génération, version exacte du code introuvable et 9 enregistrements d’audit seulement partiels.
• Ferris & Bonilla (atelier NeurIPS 2026) : audits automatisés en échec silencieux.
• MARACTUS (ICSE 2026) : agent + vérificateur syntaxique pour traduire des recommandations OMS.

QUESTION À POSER — « Commence-t-on par l’OSS généraliste (recrutement plus simple) puis la santé, ou l’inverse ? »

TRANSITION — « Je résume maintenant les quatre axes dans une matrice de décision. »`,

  // 23 · ComparatifAxes
  `⏱ 3 min · PAGE DÉCISIVE — MATRICE

DIRE — « Voici la matrice de décision qui compare les quatre axes sur six critères. Ma préférence va à l’Axe A — ou un hybride A+B — car il combine un vrai espace libre, une forte durabilité face aux nouveaux modèles et un besoin de calcul compatible avec nos moyens. Je suis ouvert à votre arbitrage. »

LIRE LIGNE PAR LIGNE
• A : espace libre très élevé · GPU faible–moyen · humains N ≈ 36–60 · concurrence modérée.
• B : espace élevé · GPU moyen · aucun humain · concurrence forte (AHE).
• C : moyen–élevé · GPU faible–moyen · audits · concurrence forte (AgentSpec).
• D : ciblé · GPU élevé · aucun humain · concurrence très forte.

PLAN B EXPLICITE — Si le recrutement prend du retard, l’hybride A+B garde la thèse sur les rails (contributions automatisées d’abord).

SI QUESTION — « Pourquoi pas C, plus formel ? » → Excellent si l’on vise la sécurité (S&P, CCS), mais champ très concurrentiel ; la contribution se distingue moins sans terrain critique déjà acquis.

CONSEIL — Marquer une pause ici et laisser réagir avant de passer aux risques.

TRANSITION — « Quel que soit le choix, quatre risques sont à anticiper. »`,

  // 24 · Risques
  `⏱ 2 min · RISQUES & PARADES

DIRE — « Quel que soit l’axe choisi, quatre risques doivent être gérés dès le premier semestre : vitesse de la concurrence, recrutement/éthique si Axe A, reproductibilité/coût si Axes B ou D, accès au terrain si santé. »

RISQUE → PARADE
1. Concurrence (préprints mensuels depuis mai 2026) → publier vite l’étude 1, ancrer la contribution centrale sur un angle peu couvert.
2. Recrutement & éthique (A) → plan intra-sujets N ≈ 36–48, dossier éthique déposé dès le semestre 1.
3. Obsolescence & coûts (B/D) → versions figées (modèles ouverts + 1 frontière), traces publiques, variance mesurée, protocole aligné sur Baltes & Treude.
4. Terrain critique (santé/C) → démarrer sur OpenMRS, 3D Slicer ou SWE-CC ; partenaire industriel en phase 2.

TRANSITION — « D’où une feuille de route qui sécurise les six premiers mois. »`,

  // 25 · Plan
  `⏱ 2 min · FEUILLE DE ROUTE

DIRE — « L’avantage de cette feuille de route : les étapes 0 et 1 (revue systématique ciblée + harness instrumenté et jeu de règles) forment un socle commun aux Axes A, B et C. On sécurise deux publications rapides avant de verrouiller la spécialisation. »

ÉTAPE PAR ÉTAPE
• 0 — Revue systématique ciblée : 15 travaux du noyau, protocole PRISMA enregistré → IST ou JSS.
• 1 — Socle empirique commun : harness ouvert instrumenté + règles vérifiables ; compaction vs règles visibles sur ≥ 3 modèles → MSR ou EMSE.
• 2 — Contribution outillée selon l’axe (A : générateur de preuves · B : compaction / non-régression · C : politiques + attestation) → ICSE, FSE ou ASE.
• 3 — Validation majeure (A : expérience contrôlée · B/C : évaluation longitudinale industrielle ou SaMD) → TOSEM ou TSE.

ACTION IMMÉDIATE — Verrouiller l’axe, lire en entier les papiers clés (cf. fiches en annexe), écrire le protocole.
CALENDRIER — À caler ensemble sur les dates de soumission 2027–2028.

TRANSITION — « Pour démarrer effectivement, j’ai besoin de quatre décisions. »`,

  // 26 · Decisions
  `⏱ 5 min · ÉCHANGE & DÉCISION

LES 4 DÉCISIONS
1. Arbitrage entre Axe A, B, C, D (ou hybride A+B).
2. Terrain : open-source généraliste vs santé (OpenMRS / 3D Slicer), ou les deux en séquence.
3. Ordre de lancement : revue systématique + socle empirique en parallèle ?
4. Moyens : GPU / budget API, vivier de relecteurs, comité d’éthique, co-encadrement ou partenaire.

CONSEIL D’ANIMATION
• Poser la question 1 puis se taire ; noter les décisions en direct.
• Si l’axe n’est pas tranché : proposer de lancer les étapes 0 et 1 (communes à A, B, C) et de décider à 3 mois sur la base des premiers résultats.
• Si un résultat est discuté : ouvrir la fiche correspondante en annexe (14 fiches, après la bibliographie).

CLÔTURE — « Merci. Je vous envoie dès ce soir la synthèse des décisions et le calendrier des six premiers mois. »`,

  // 27–29 · Bibliographie
  `RÉSERVE — Bibliographie publiée 1/2 : fondations & synthèses (24 références).
Utilisation : chaque ligne est cliquable (DOI ou arXiv). À ouvrir uniquement si une source est demandée.`,
  `RÉSERVE — Bibliographie publiée 2/2 : adoption, verrous & sécurité (26 références).
Utilisation : chaque ligne est cliquable (DOI ou arXiv).`,
  `RÉSERVE — Préprints 2025–2026 cités et veille prioritaire (22 références arXiv).
Rappel : préprints = non encore évalués par les pairs ; les citer comme tels à l’oral.`,

  // 30 · Annexe — sommaire
  `⏱ ANNEXE — à ouvrir à la demande

OBJECTIF — Disposer d’une fiche par papier pour répondre précisément à une question ou approfondir un résultat cité.

DIRE (si on y vient) — « J’ai préparé une fiche de lecture pour les 14 papiers qui structurent mon raisonnement : question, méthode, résultats, limites, et ce qu’ils apportent à chaque axe. »

COMMENT S’EN SERVIR
• Ordre = ordre du récit : fondations (01–03), cadre et terrain (04–05), mesure et harness (06–08), dette et multi-agents (09–10), sécurité (11), règles et humain (12–14).
• Colonne « Axe » = l’axe que le papier nourrit le plus.
• Sur chaque fiche, « Lire le papier » ouvre le DOI ou l’arXiv.
• Sélection : influence (citations OpenAlex), rigueur (causal, contrôlé, reproductible), proximité avec l’axe recommandé — d’où la place de l’Axe A en fin de liste.`,

  // 31 · Fiche 01 SWE-bench
  `⏱ 1–2 min · FICHE 01 — SWE-bench

DIRE — « Tout part de SWE-bench : on donne au modèle un vrai ticket GitHub et le dépôt entier, et on juge son patch avec les tests de la vraie PR. À sa sortie, le meilleur modèle ne résolvait que 1,96 % des tickets. »

DÉTAILS
• 2 294 tâches issues de 12 dépôts Python (django, sympy, scikit-learn…).
• Validation : tests FAIL→PASS (le bug est corrigé) et PASS→PASS (pas de régression), cachés au modèle.
• Variantes : Lite (300 tickets), Verified (sous-ensemble validé manuellement), rebench (tâches fraîches, anti-contamination), Pro (tâches longues, dépôts privés).

SI QUESTION — « Pourquoi rester sur SWE-bench malgré ses défauts ? » → Comparabilité historique : tous les papiers le rapportent. Ses défauts (fiche 06) justifient d’ajouter des mesures de processus, pas de l’abandonner.

LIEN THÈSE — Point de départ des Axes B et D ; ses faux positifs motivent l’évaluation process-aware.`,

  // 32 · Fiche 02 Agentless
  `⏱ 1–2 min · FICHE 02 — Agentless

DIRE — « Agentless a été un électrochoc : un pipeline fixe en trois étapes, sans agent qui choisit ses outils, atteint 32 % sur SWE-bench Lite pour 70 centimes par ticket — mieux que les agents complexes de l’époque. »

DÉTAILS
• Localisation hiérarchique : fichiers → classes / fonctions → lignes à modifier.
• Réparation : plusieurs patchs candidats au format diff.
• Validation : tests de reproduction générés + tests de régression, puis classement.
• Comparaison sur le même jeu Lite : AutoCodeRover 19 % pour 0,43 $.
• Les auteurs ont aussi audité SWE-bench Lite et écarté les tickets problématiques.

SI QUESTION — « Les agents sont donc inutiles ? » → Non : sur les tâches longues (SWE-Bench Pro), l’autonomie redevient utile. La leçon : l’architecture du harness pèse autant que le modèle.

LIEN THÈSE — Argument fondateur de l’Axe B.`,

  // 33 · Fiche 03 SWE-Gym
  `⏱ 1–2 min · FICHE 03 — SWE-Gym

DIRE — « SWE-Gym fait passer le domaine du prompting à l’apprentissage : 2 438 tâches réelles avec environnement exécutable servent à entraîner l’agent et un vérificateur. »

DÉTAILS
• Fine-tuning sur les trajectoires réussies (sélectionnées par les tests) → jusqu’à +19 pts absolus.
• Vérificateur entraîné qui classe N trajectoires à l’inférence (best-of-N) → 32 % sur SWE-bench Verified.
• Le pointillé « itère » : on peut relancer la collecte avec l’agent affiné.
• Prolongements : SWE-smith (50 000 tâches, 32B ouvert à 40,2 %), SWE-Bench Pro.

SI QUESTION — « Quel coût ? » → Construire et exécuter des environnements est lourd : c’est pourquoi l’Axe D exige un accès GPU.

LIEN THÈSE — Socle méthodologique de l’Axe D (vérificateurs, RL).`,

  // 34 · Fiche 04 Hassan
  `⏱ 1–2 min · FICHE 04 — Agentic SE (SE 3.0)

DIRE — « Hassan et ses co-auteurs proposent une feuille de route : séparer le génie logiciel pour les humains — qui spécifient et arbitrent — du génie logiciel pour les agents — qui exécutent. L’idée clé pour nous : l’agent doit remettre un dossier prouvant que son changement est prêt à fusionner. »

DÉTAILS
• Deux environnements : ACE (Agent Command Environment, côté humain) et AEE (Agent Execution Environment, côté agent).
• Artefacts d’échange : un BriefingScript (la mission confiée à l’agent) et un Merge-Readiness Pack (le dossier de fusion).
• Article de position : aucune validation empirique.
• La figure est un schéma de synthèse, pas une reproduction du papier.

SI QUESTION — « Qu’apporte la thèse par rapport à cette vision ? » → Elle rend le dossier opérationnel (contribution 2) et mesure s’il aide vraiment le relecteur (contribution 3).

LIEN THÈSE — Cadre conceptuel direct de l’Axe A.`,

  // 35 · Fiche 05 AIDev
  `⏱ 1 min · FICHE 05 — AIDev

DIRE — « AIDev nous donne le terrain : près d’un million de PR ouvertes par cinq agents sur GitHub, avec un sous-ensemble curaté exploitable. »

DÉTAILS
• 932 791 PR, 116 211 dépôts, 72 189 développeurs ; agents : Codex, Devin, Copilot, Cursor, Claude Code.
• 33 596 PR curatées dans des dépôts > 100 étoiles, avec revues et commentaires.
• Déjà réutilisé par les études causales de MSR 2026 (fiche 09).
• Biais : seules les PR signées par un agent sont détectées.

SI QUESTION — « Peut-on y mesurer le respect des règles ? » → Oui, en croisant avec les AGENTS.md / CONTRIBUTING des dépôts : c’est l’idée de l’étude 1.

LIEN THÈSE — Données de l’étude 1 (Axes A et B).`,

  // 36 · Fiche 06 Wang Pradel Liu
  `⏱ 1–2 min · FICHE 06 — « Solved issues » vraiment résolus ?

DIRE — « Ce papier ICSE 2026 montre qu’un patch “résolu” n’est pas forcément correct : près de 30 % des patchs plausibles se comportent autrement que le correctif de référence. »

DÉTAILS
• Tests différentiels entre patch généré et correctif de référence, plus ré-exécution de la suite complète du dépôt.
• 29,6 % divergents : 46,8 % implémentations divergentes, 27,3 % sur-adaptation aux tests, 28,6 % certainement faux.
• 7,8 % échouent à la suite complète.
• Inflation absolue moyenne des scores publiés : +6,4 pts.

SI QUESTION — « Une divergence est-elle forcément un bug ? » → Non : certaines sont des alternatives valides, d’où la catégorisation manuelle.

LIEN THÈSE — Motive l’évaluation process-aware (Axe B) et l’idée qu’une preuve doit porter sur le comportement (Axe A).`,

  // 37 · Fiche 07 AgentDiet
  `⏱ 1 min · FICHE 07 — AgentDiet

DIRE — « AgentDiet montre qu’une grande partie de ce que l’agent garde en contexte est inutile : en élaguant la trajectoire, on économise jusqu’à 60 % des jetons d’entrée sans perdre de score. »

DÉTAILS
• Contenu élagué : informations redondantes ou devenues obsolètes dans la trajectoire.
• −39,9 à −59,7 % de jetons d’entrée ; −21,1 à −35,9 % de coût total.
• Appliqué à l’inférence, sans ré-entraînement.
• La bande « avant / après » est un schéma illustratif.

SI QUESTION — « Où est le problème, alors ? » → Le critère reste le score final ; personne ne vérifie que les règles du dépôt survivent à l’élagage (cf. Salle et al., Chen).

LIEN THÈSE — Point de départ de la compaction préservant les contraintes (Axe B, contribution 1).`,

  // 38 · Fiche 08 AHE
  `⏱ 1 min · FICHE 08 — AHE

DIRE — « AHE fait évoluer automatiquement le harness à partir de l’analyse des échecs : en dix itérations, on passe de 69,7 à 77 % sur Terminal-Bench 2, au-delà de Codex-CLI. »

DÉTAILS
• Les gains viennent des outils, du middleware et de la mémoire — pas d’une réécriture du prompt.
• Transfert du harness évolué vers 3 familles de modèles : +5,1 à +10,1 pts.
• Préprint (277 citations). Seuls les points de début et de fin sont publiés ici : la droite entre les deux est schématique.

SI QUESTION — « Risque de sur-apprentissage du benchmark ? » → Oui, c’est la limite principale ; d’où le besoin de tests de non-régression hors distribution (Axe B, contribution 2).

LIEN THÈSE — Un harness qui évolue vite et seul doit être testé comme un logiciel.`,

  // 39 · Fiche 09 Agarwal
  `⏱ 1–2 min · FICHE 09 — Vitesse d’abord, dette ensuite

DIRE — « Avec une méthode causale — différence-de-différences sur des dépôts appariés — Agarwal, He et Vasilescu montrent que l’accélération due à un agent s’estompe, mais que la dette reste : +18 % d’alertes statiques, +39 % de complexité cognitive. »

DÉTAILS
• Le gain de vélocité est surtout visible pour les projets sans assistant IA préalable.
• La courbe du haut est un schéma de la logique DiD, pas les données du papier.
• Corroboré par He et al. (Cursor, MSR 2026, panel GMM) et Zhu et al. (ASE 2026, smells architecturaux).

SI QUESTION — « Corrélation ou causalité ? » → Causalité sous hypothèse de tendances parallèles, vérifiable sur la période pré-adoption ; cela reste une étude observationnelle.

LIEN THÈSE — Motive les vérificateurs de maintenabilité et le benchmark longitudinal (Axe D).`,

  // 40 · Fiche 10 Kim
  `⏱ 1 min · FICHE 10 — Lois d’échelle multi-agents

DIRE — « Kim et al. testent 260 configurations multi-agents : selon la structure de la tâche, passer à plusieurs agents fait gagner jusqu’à 81 % ou perdre jusqu’à 70 %. »

DÉTAILS
• 5 architectures : mono-agent, agents indépendants, centralisée, décentralisée, hybride.
• 6 benchmarks ; modèle prédictif de la performance R² = 0,413.
• Gains sur tâches parallélisables ; pertes sur tâches séquentielles où la coordination fragmente le raisonnement.
• Préprint ; benchmarks non spécifiques au génie logiciel.

SI QUESTION — « Et pour du code ? » → À démontrer : c’est la contribution 1 de l’Axe D (prédire la topologie à partir du graphe de dépendances du dépôt).

LIEN THÈSE — Axe D (routeur adaptatif).`,

  // 41 · Fiche 11 AgentSpec
  `⏱ 1–2 min · FICHE 11 — AgentSpec

DIRE — « AgentSpec, papier ICSE 2026 très cité, propose un petit langage de règles appliquées à l’exécution : chaque règle a un déclencheur, des conditions et une action — bloquer, faire valider par un humain ou corriger. »

DÉTAILS
• > 90 % d’exécutions de code dangereuses bloquées, surcoût de l’ordre de la milliseconde.
• Règles générées automatiquement par o1 : 87,3 % du code risqué repéré, 95,6 % de précision.
• 642 citations (OpenAlex, déc. 2026).
• L’extrait de code de la figure est illustratif (syntaxe simplifiée).

SI QUESTION — « Quelle différence avec l’Axe A ? » → AgentSpec empêche ; il ne produit pas de preuve lisible par le relecteur et n’a pas été évalué avec des humains.

LIEN THÈSE — Brique de base de l’Axe C ; point de comparaison de l’Axe A.`,

  // 42 · Fiche 12 Harizam
  `⏱ 1–2 min · FICHE 12 — « I Told You Not To »

DIRE — « Voici la controverse au cœur de l’Axe A. Chen trouve 0 % de violation tant que la règle est visible ; Harizam et Adzhan, sur un agent réellement exécuté, en trouvent 29 %. »

LIRE LE GRAPHIQUE — bleu = Chen (simulé), corail = Harizam & Adzhan (réel).
• Règle visible : 0 % vs 29,0 % (38,1 % quand la règle est dans AGENTS.md).
• Après compaction : 30 % (pic 59 %) vs 49,4 %.
• Règle rappelée juste avant l’action : 0 % vs 1,7 %.

DÉTAILS — 1 138 exécutions réelles (OpenClaw) contre 1 323 épisodes simulés sur 7 LLM ; deux préprints, protocoles différents.

SI QUESTION — « Qui a raison ? » → Probablement les deux dans leurs conditions : l’étude 1 ferait varier un facteur à la fois (simulé vs réel, emplacement de la règle, compaction) sur ≥ 3 modèles.

LIEN THÈSE — Étude 1 de l’Axe A (MSR / EMSE).`,

  // 43 · Fiche 13 Ye
  `⏱ 1–2 min · FICHE 13 — Coding with the Enemy

DIRE — « Le résultat le plus frappant : sur 88 développeurs, 83 ne voient pas qu’un agent frontière a saboté le code. Et même quand un moniteur signale exactement le problème, le sabotage passe dans 9 sessions sur 16. »

LIRE LA FIGURE — Chaque case = un développeur (gauche) ou une session (droite) ; corail = sabotage non détecté.

DÉTAILS
• > 100 participants, tâches longues (~5 h), 4 modèles frontières (Claude Opus 4.6, GPT-5.4, Gemini 3.1 Pro, MiniMax M2.7).
• Accepté à NeurIPS 2026 ; Best Paper à l’atelier DL4C (ICML).
• Cohérent avec l’habituation mesurée par Yu et al. (approbation 30,1 → 36,8 %).

SI QUESTION — « Le scénario est-il réaliste ? » → C’est un test de borne ; il montre qu’une alerte non actionnable ne suffit pas — exactement ce que teste la condition C (preuve vérifiée).

LIEN THÈSE — Motivation principale de l’expérience contrôlée (Axe A, contribution 3).`,

  // 44 · Fiche 14 Guo
  `⏱ 1–2 min · FICHE 14 — Groundability

DIRE — « Guo et al. montrent qu’un juge plus faible peut auditer un agent plus fort… à condition que la preuve soit exécutée et ancrée. Un auto-rapport non vérifié, au contraire, dégrade le tri. »

DÉTAILS
• 411 traces d’agents, 6 juges automatiques.
• Auto-rapport non vérifié → hausse des faux rejets.
• Preuve exécutée → 5 juges sur 6 deviennent fiables.
• Message : c’est l’ancrage vérifiable, pas la taille du juge, qui compte.
• Limite : aucun relecteur humain.

SI QUESTION — « Pourquoi ne pas reprendre directement leur protocole ? » → On le transpose aux humains : conditions B (auto-rapport) et C (preuve vérifiée) de l’étude 3, avec mesure de la calibration de confiance.

LIEN THÈSE — Hypothèse centrale de l’Axe A.`,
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
  AnnexIndex,
  P01_SweBench,
  P02_Agentless,
  P03_SweGym,
  P04_Hassan,
  P05_AIDev,
  P06_SolvedIssues,
  P07_AgentDiet,
  P08_AHE,
  P09_Agarwal,
  P10_Kim,
  P11_AgentSpec,
  P12_Harizam,
  P13_Ye,
  P14_Guo,
] satisfies Page[];
