import { type DesignSystem, type Page, useSlidePageNumber } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';

export const design: DesignSystem = {
  palette: { bg: '#FFFFFF', text: '#1F1F1F', accent: '#009EAA' },
  fonts: {
    display: '"Calibri Light", Calibri, Carlito, "Segoe UI", system-ui, sans-serif',
    body: 'Calibri, Carlito, "Segoe UI", system-ui, -apple-system, sans-serif',
  },
  typeScale: { hero: 96, body: 32 },
  radius: 0,
};

const TEAL = '#009EAA';
const AQUA = '#A1EAE6';
const DEEP = '#004641';
const INK = '#1F1F1F';
const SOFT = '#3F4A4C';
const BODY = 'Calibri, Carlito, "Segoe UI", system-ui, sans-serif';
const COURSE = 'Intitulé de la formation';

// Webfont fallback + keyframes (inline <style> is fine in a preview-only demo).
const Styles = () => (
  <style>{`
@import url('https://fonts.googleapis.com/css2?family=Carlito:ital,wght@0,400;0,700;1,400&display=swap');
@keyframes ib-fade { from { opacity: 0; transform: translateY(-14px); } to { opacity: 1; transform: none; } }
@keyframes ib-rise { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
.ib-ribbon { animation: ib-fade 1100ms cubic-bezier(0.22, 1, 0.36, 1) both; }
.ib-in   { animation: ib-rise 700ms cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0ms) both; }
`}</style>
);

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

// ─── Fixed components (verbatim from themes/ib-cegos.md) ────────────────────
const RIBBONS = {
  loop: { vb: '0 0 207.96 308.12', d: 'M200.26 284.12C154.55 204.31 11.31 246.07 36.33 288.58 58.16 325.66 150.48 259.36 128.31 193.72 116.25 158.02 50.11 142.71 28.36 119.75 7.97 98.23 8.74 83.42 8.92 0.02' },
  wave: { vb: '0 0 288.41 237.61', d: 'M4.43 209.55C117.17 274.65 152.7 157.28 97.24 106.78 55.18 68.48 107.53-6.47 177.77 57.9 215.63 92.05 281.64 75.17 279.49 0.26' },
  arc: { vb: '0 0 464.32 393.12', d: 'M8.82 0.96C29.42 190.15 199.86 307.4 317.74 307.4 435.62 307.4 477.77 226.59 444.39 219.75 416.03 213.94 406.86 250.68 406.86 393.11' },
  curl: { vb: '0 0 244.77 354.06', d: 'M18.59 349.65C-10.94 298.1 29.41 217.43 104.33 162.66 125.77 146.98 150.8 132.67 175.39 125.08 207.82 115.07 223.55 128.49 223.55 128.49 242.42 139.29 239.31 168.27 216.73 175.08 191.08 182.81 127.2 160.05 139.58 114.48 153.39 67.96 190.13 44.88 233.21 6.64' },
} as const;

const Ribbon = ({
  kind, left, top, width, height, stroke = 26, color = '#A1EAE6', draw = true,
}: { kind: keyof typeof RIBBONS; left: number; top: number; width: number; height: number; stroke?: number; color?: string; draw?: boolean }) => (
  <svg
    viewBox={RIBBONS[kind].vb}
    preserveAspectRatio="none"
    style={{ position: 'absolute', left, top, width, height, overflow: 'visible', pointerEvents: 'none' }}
    aria-hidden
  >
    <path
      d={RIBBONS[kind].d}
      fill="none"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="butt"
      vectorEffect="non-scaling-stroke"
      className={draw ? 'ib-ribbon' : undefined}
    />
  </svg>
);

const Title = ({ children, onTeal = false, size = 58, bold = false }: { children: ReactNode; onTeal?: boolean; size?: number; bold?: boolean }) => (
  <h1
    style={{
      margin: 0,
      fontFamily: '"Calibri Light", Calibri, Carlito, "Segoe UI", system-ui, sans-serif',
      fontWeight: bold ? 700 : 400,
      fontSize: size,
      lineHeight: 1.1,
      letterSpacing: 0,
      color: onTeal ? '#FFFFFF' : '#1F1F1F',
    }}
  >
    {children}
  </h1>
);

const Eyebrow = ({ children, onTeal = false }: { children: ReactNode; onTeal?: boolean }) => (
  <div
    style={{
      fontFamily: 'Calibri, Carlito, "Segoe UI", sans-serif',
      fontWeight: 700,
      fontSize: 24,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: onTeal ? '#A1EAE6' : '#009EAA',
    }}
  >
    {children}
  </div>
);

// Demo stand-in for the official logo (a real slide imports @assets/ib-cegos/logo-ib-cegos(.blanc).png).
const Logo = ({ width = 233, white = false }: { width?: number; white?: boolean }) => (
  <div
    aria-label="ib Cegos"
    style={{
      width, fontFamily: BODY, fontWeight: 700, lineHeight: 0.82, textAlign: 'right',
      fontSize: width * 0.34, color: white ? '#FFFFFF' : '#2B2A27', letterSpacing: '-0.01em',
    }}
  >
    <div>ib</div>
    <div>cegos</div>
  </div>
);

const Footer = ({ course }: { course: string }) => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute', left: 120, right: 120, bottom: 36,
        display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
        fontFamily: 'Calibri, Carlito, "Segoe UI", sans-serif', fontSize: 20, color: '#6B7A7C',
      }}
    >
      <span>{course}</span>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 28 }}>
        <span style={{ fontVariantNumeric: 'tabular-nums' }}>
          {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <Logo width={96} />
      </div>
    </div>
  );
};

// Demo stand-in for a template photo (a real slide imports @assets/ib-cegos/photos/*.jpg).
const PhotoStandIn = ({ style, label }: { style: CSSProperties; label: string }) => (
  <div
    style={{
      position: 'absolute', background: '#C9D4D5', display: 'flex', alignItems: 'flex-end',
      padding: 24, boxSizing: 'border-box', fontFamily: BODY, fontSize: 20, color: '#5C6B6D', ...style,
    }}
  >
    Photo · {label}
  </div>
);

const Shell = ({ children, bg = '#FFFFFF' }: { children: ReactNode; bg?: string }) => (
  <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: bg, color: INK, fontFamily: BODY }}>
    <Styles />
    {children}
  </div>
);

// ─── Pages ──────────────────────────────────────────────────────────────────
const Cover: Page = () => (
  <Shell>
    <div style={{ position: 'absolute', left: 46, top: 26, width: 1423, height: 1030, background: TEAL, overflow: 'hidden' }}>
      <Ribbon kind="loop" left={86} top={0} width={377} height={409} stroke={26} />
    </div>
    <PhotoStandIn label="reunion.jpg" style={{ left: 976, top: 397, width: 899, height: 597 }} />
    <div style={{ position: 'absolute', right: 58, top: 83 }}>
      <Logo width={233} />
    </div>
    <div style={{ position: 'absolute', left: 128, top: 520, width: 800 }}>
      <div className="ib-in" style={d(100)}>
        <Eyebrow onTeal>Formation · 2 jours · à distance</Eyebrow>
      </div>
      <div className="ib-in" style={{ marginTop: 24, ...d(220) }}>
        <Title onTeal size={88}>Intitulé de la formation</Title>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 82, bottom: 70, fontSize: 24, fontWeight: 700, color: '#FFFFFF', lineHeight: 2.2 }}>
      <div>Durée : 2 jours (14 h)</div>
      <div>Guide animateur</div>
    </div>
  </Shell>
);

const Chapitre: Page = () => (
  <Shell bg={TEAL}>
    <Ribbon kind="wave" left={0} top={0} width={767} height={690} stroke={48} />
    <div style={{ position: 'absolute', left: 740, right: 160, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 22 }}>
      <div className="ib-in" style={d(200)}>
        <Eyebrow onTeal>Chapitre 1</Eyebrow>
      </div>
      <div className="ib-in" style={d(320)}>
        <Title onTeal size={72}>Les fondamentaux</Title>
      </div>
    </div>
    <div style={{ position: 'absolute', right: 100, bottom: 45 }}>
      <Logo white width={253} />
    </div>
  </Shell>
);

const Contenu: Page = () => (
  <Shell>
    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 16, background: TEAL }} />
    <Ribbon kind="curl" left={1700} top={-60} width={190} height={275} stroke={22} color={AQUA} />
    <div style={{ position: 'absolute', left: 120, top: 64, right: 360 }}>
      <Eyebrow>Module 2 · Mise en pratique</Eyebrow>
      <div style={{ marginTop: 14 }}>
        <Title>Trois réflexes pour bien démarrer</Title>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 120, right: 120, top: 270, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 36 }}>
      {[
        ['Mini-tour de table', 'Chacun se présente en une phrase dans le Chat : prénom, rôle, une attente.'],
        ['Priorité aux échanges', 'Les questions sont bienvenues à tout moment, ateliers compris.'],
        ['Évaluation', 'Le questionnaire arrive par mail en fin de session : ajoutez vos commentaires.'],
      ].map(([h, t], i) => (
        <div key={h} className="ib-in" style={{ background: '#E6F6F7', borderTop: `6px solid ${TEAL}`, padding: '34px 36px 40px', ...d(200 + i * 140) }}>
          <div style={{ fontSize: 44, fontWeight: 700, color: TEAL, lineHeight: 1.1 }}>{h}</div>
          <p style={{ margin: '18px 0 0', fontSize: 30, lineHeight: 1.4, color: SOFT }}>{t}</p>
        </div>
      ))}
    </div>
    <div className="ib-in" style={{ position: 'absolute', left: 120, right: 120, top: 740, display: 'flex', gap: 22, alignItems: 'center', fontSize: 30, color: DEEP, ...d(700) }}>
      <span style={{ width: 14, height: 14, background: TEAL, flex: 'none' }} />
      <span>
        Restitution : <b>2 à 3 volontaires</b>, pas tout le monde.
      </span>
    </div>
    <Footer course={COURSE} />
  </Shell>
);

export default [Cover, Chapitre, Contenu];
