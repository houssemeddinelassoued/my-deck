import { type DesignSystem, type Page, useSlidePageNumber } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';

export const design: DesignSystem = {
  palette: { bg: '#FAFAFC', text: '#262B33', accent: '#E50045' },
  fonts: {
    display: '"Montserrat", "Segoe UI", system-ui, sans-serif',
    body: '"Open Sans", "Segoe UI", system-ui, -apple-system, sans-serif',
  },
  typeScale: { hero: 104, body: 28 },
  radius: 20,
};

const AUTHOR = 'Prénom Nom';
const COURSE = 'Intitulé de la formation';
const RASP = '#E50045';
const SLATE = '#7D99AD';
const INK = '#262B33';
const SOFT = '#4A5260';
const MUTED = '#7A8494';
const MODS = ['#0D4EA2', '#563B97', '#00A18E', '#F08920'];
const SHADOW = '0 0 0 1px rgba(38,43,51,.05), 0 18px 40px -26px rgba(60,20,50,.38)';
const MONT = '"Montserrat", "Segoe UI", sans-serif';
const SANS = '"Open Sans", "Segoe UI", sans-serif';

// Webfonts + keyframes (inline <style> is fine in a preview-only demo).
const Styles = () => (
  <style>{`
@import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,500;0,600;0,700;0,800;1,700&family=Open+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;700&display=swap');
@keyframes cm-rise { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; } }
@keyframes cm-pop  { 0% { opacity: 0; transform: scale(.6); } 60% { opacity: 1; transform: scale(1.05); } 100% { opacity: 1; transform: scale(1); } }
@keyframes cm-draw { from { stroke-dashoffset: 1.01; } to { stroke-dashoffset: 0; } }
@keyframes cm-dot  { 0% { opacity: 0; transform: scale(0); } 60% { opacity: 1; transform: scale(1.25); } 100% { opacity: 1; transform: scale(1); } }
.cm-in   { animation: cm-rise 800ms cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0ms) both; }
.cm-pop  { animation: cm-pop 700ms cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0ms) both; }
.cm-draw { stroke-dasharray: 1 2; animation: cm-draw 1400ms cubic-bezier(0.22, 1, 0.36, 1) both; }
.cm-dot  { transform-box: fill-box; transform-origin: center; animation: cm-dot 600ms cubic-bezier(0.22, 1, 0.36, 1) 900ms both; }
`}</style>
);

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

// ─── Fixed components (verbatim from themes/comundi.md) ─────────────────────
const CoMark = ({ h = 24, color = '#E50045' }: { h?: number; color?: string }) => (
  <svg width={h * 1.5} height={h} viewBox="0 0 120 80" style={{ flex: 'none', display: 'block' }} aria-hidden>
    <path d="M52.4 28.6 A24 24 0 1 0 52.4 59.4" fill="none" stroke={color} strokeWidth={14} strokeLinecap="round" />
    <circle cx={74} cy={44} r={22} fill="none" stroke={color} strokeWidth={14} />
    <circle cx={108} cy={12} r={8} fill={color} />
  </svg>
);

const CoRing = ({ x, y, r, sw, color = '#E50045', dot = true }: { x: number; y: number; r: number; sw: number; color?: string; dot?: boolean }) => {
  const s = r * 2 + sw + (dot ? r * 0.9 : 0);
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} style={{ position: 'absolute', left: x - r - sw / 2, top: y - r - sw / 2 - (dot ? r * 0.45 : 0), overflow: 'visible', pointerEvents: 'none' }} aria-hidden>
      <g transform={`translate(${r + sw / 2} ${r + sw / 2 + (dot ? r * 0.45 : 0)})`}>
        <circle r={r} fill="none" stroke={color} strokeWidth={sw} pathLength={1} transform="rotate(-90)" className="cm-draw" />
        {dot ? <circle cx={r * 1.18} cy={-r * 1.18} r={sw * 0.62} fill={color} className="cm-dot" /> : null}
      </g>
    </svg>
  );
};

const RingDot = ({ size = 22, color = '#E50045' }: { size?: number; color?: string }) => (
  <span style={{ flex: 'none', display: 'inline-block', width: size, height: size, boxSizing: 'border-box', borderRadius: 999, border: `${Math.max(3, Math.round(size * 0.24))}px solid ${color}` }} />
);

const BrandStripe = ({ color = '#E50045', second = '#7D99AD' }: { color?: string; second?: string }) => (
  <div style={{ position: 'absolute', left: 0, top: 0, right: 0, height: 8, display: 'flex' }}>
    <div style={{ flex: 8, background: color }} />
    <div style={{ flex: 2, background: second }} />
  </div>
);

const Eyebrow = ({ children, c = '#E50045', size = 20 }: { children: ReactNode; c?: string; size?: number }) => (
  <div style={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 700, fontSize: size, letterSpacing: '0.12em', textTransform: 'uppercase', color: c }}>{children}</div>
);

const Title = ({ children, top = 108, size = 54 }: { children: ReactNode; top?: number; size?: number }) => (
  <h2 style={{ position: 'absolute', left: 120, top, margin: 0, maxWidth: 1680, fontFamily: '"Montserrat", "Segoe UI", sans-serif', fontWeight: 800, fontSize: size, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#262B33' }}>
    {children}
  </h2>
);

const Chip = ({ n, color, state }: { n: number; color: string; state: 'now' | 'past' | 'next' }) => (
  <span
    style={{
      width: 36,
      height: 36,
      borderRadius: 999,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '"Montserrat", sans-serif',
      fontWeight: 700,
      fontSize: 17,
      background: state === 'now' ? color : state === 'past' ? `color-mix(in srgb, ${color} 16%, white)` : 'transparent',
      color: state === 'now' ? '#fff' : state === 'past' ? `color-mix(in srgb, ${color} 82%, black)` : '#B4BBC6',
      boxShadow: state === 'next' ? `inset 0 0 0 2px color-mix(in srgb, ${color} 35%, white)` : 'none',
    }}
  >
    {n}
  </span>
);

// Demo stand-in for the official logo (a real slide imports @assets/comundi/logo-comundi.png).
const LogoStandIn = ({ h = 56 }: { h?: number }) => (
  <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1 }}>
    <CoMark h={h * 0.55} />
    <span style={{ fontFamily: MONT, fontWeight: 700, fontSize: h * 0.3, color: SLATE, marginTop: h * 0.04 }}>comundi</span>
  </div>
);

const Footer = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <div style={{ position: 'absolute', left: 120, right: 120, bottom: 26, height: 46, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <LogoStandIn h={50} />
        <span style={{ width: 1.5, height: 26, background: '#E3E6EC' }} />
        <span style={{ fontSize: 19, fontWeight: 600, color: '#4A5260' }}>{AUTHOR}</span>
        <span style={{ width: 1.5, height: 26, background: '#E3E6EC' }} />
        <span style={{ fontSize: 19, color: '#7A8494' }}>{COURSE}</span>
      </div>
      <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 19, color: '#7A8494' }}>
        {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
    </div>
  );
};

const Shell = ({ children, mod = RASP }: { children: ReactNode; mod?: string }) => (
  <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: '#FAFAFC', color: INK, fontFamily: SANS }}>
    <Styles />
    <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 60% 55% at 10% 6%, rgba(255,255,255,.95), transparent 70%), radial-gradient(ellipse 46% 46% at 100% 100%, color-mix(in srgb, ${mod} 9%, transparent), transparent 70%)` }} />
    <BrandStripe color={mod} second={mod === RASP ? SLATE : RASP} />
    {children}
  </div>
);

// ─── Pages ──────────────────────────────────────────────────────────────────
const Cover: Page = () => (
  <Shell>
    <CoRing x={1480} y={560} r={330} sw={70} color="color-mix(in srgb, #E50045 14%, white)" />
    <div className="cm-in" style={{ position: 'absolute', left: 112, top: 70 }}>
      <LogoStandIn h={140} />
    </div>
    <div style={{ position: 'absolute', left: 120, top: 320, width: 1100 }}>
      <div className="cm-in">
        <Eyebrow size={22}>Formation · 2 jours · à distance</Eyebrow>
      </div>
      <h1 className="cm-in" style={{ margin: '20px 0 0', fontFamily: MONT, fontWeight: 800, fontSize: 88, lineHeight: 1.04, letterSpacing: '-0.03em', ...d(120) }}>
        Intitulé de la
        <br />
        <span style={{ color: RASP }}>formation Comundi</span>
      </h1>
      <p className="cm-in" style={{ margin: '28px 0 0', fontSize: 31, lineHeight: 1.38, color: SOFT, maxWidth: 900, ...d(240) }}>
        Un sous-titre qui dit ce que les participants sauront faire à la fin.
      </p>
    </div>
    <div className="cm-in" style={{ position: 'absolute', left: 120, top: 842, display: 'flex', alignItems: 'center', gap: 22, ...d(400) }}>
      <span style={{ width: 96, height: 96, borderRadius: 999, background: '#E3E6EC', boxShadow: `0 0 0 4px #fff, 0 0 0 8px ${RASP}` }} />
      <div>
        <div style={{ fontSize: 29, fontWeight: 600 }}>{AUTHOR}</div>
        <div style={{ fontSize: 23, color: MUTED }}>Formateur · Comundi</div>
      </div>
    </div>
  </Shell>
);

const Content: Page = () => (
  <Shell mod={MODS[1]}>
    <div style={{ position: 'absolute', left: 120, right: 120, top: 42, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <CoMark h={22} color={MODS[1]} />
        <Eyebrow size={19} c={`color-mix(in srgb, ${MODS[1]} 82%, black)`}>
          Module 2 · Principes de base
        </Eyebrow>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontFamily: MONT, fontWeight: 700, fontSize: 17, letterSpacing: '0.12em', color: MUTED, marginRight: 10 }}>JOUR 1</span>
        {MODS.map((c, i) => (
          <Chip key={c} n={i + 1} color={c} state={i < 1 ? 'past' : i === 1 ? 'now' : 'next'} />
        ))}
      </div>
    </div>
    <Title>Un titre de page en Montserrat 800</Title>
    <p style={{ position: 'absolute', left: 120, top: 192, margin: 0, fontSize: 30, lineHeight: 1.45, color: SOFT }}>Le lede en Open Sans 30 px, une phrase qui pose l’idée de la page.</p>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
      {['Proximité', 'Hiérarchie', 'Contraste'].map((t, i) => (
        <div key={t} className="cm-in" style={{ position: 'relative', height: 330, boxSizing: 'border-box', background: '#fff', borderRadius: 20, boxShadow: `${SHADOW}, inset 0 7px 0 ${[MODS[1], RASP, MODS[2]][i]}`, padding: '34px 30px', ...d(100 + i * 120) }}>
          <span style={{ width: 52, height: 52, borderRadius: 999, background: [MODS[1], RASP, MODS[2]][i], color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONT, fontWeight: 800, fontSize: 26 }}>{i + 1}</span>
          <div style={{ marginTop: 20, fontFamily: MONT, fontWeight: 800, fontSize: 30 }}>{t}</div>
          <div style={{ marginTop: 10, fontSize: 23, lineHeight: 1.45, color: SOFT }}>Une carte blanche, une barre de couleur, un numéro rond.</div>
        </div>
      ))}
    </div>
    <div className="cm-in" style={{ position: 'absolute', left: 120, top: 700, display: 'flex', flexDirection: 'column', gap: 14, ...d(500) }}>
      {['Des formes rondes partout', 'Une couleur d’univers par module', 'La framboise pour la marque et l’essentiel'].map((t) => (
        <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 27 }}>
          <RingDot size={24} color={MODS[1]} /> {t}
        </div>
      ))}
    </div>
    <Footer />
  </Shell>
);

const Section: Page = () => (
  <Shell mod={MODS[2]}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 720, height: 1080, overflow: 'hidden', background: `linear-gradient(160deg, color-mix(in srgb, ${MODS[2]} 88%, white) 0%, ${MODS[2]} 45%, color-mix(in srgb, ${MODS[2]} 78%, black) 100%)` }}>
      <CoRing x={360} y={560} r={250} sw={64} color="rgba(255,255,255,0.22)" />
      <div className="cm-pop" style={{ position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', fontFamily: MONT, fontWeight: 800, fontSize: 300, lineHeight: 1, letterSpacing: '-0.04em', color: '#fff', ...d(450) }}>
        3
      </div>
      <div style={{ position: 'absolute', left: 60, top: 70, display: 'flex', alignItems: 'center', gap: 14 }}>
        <CoMark h={30} color="#fff" />
        <span style={{ fontFamily: MONT, fontWeight: 700, fontSize: 20, letterSpacing: '0.14em', color: 'rgba(255,255,255,.9)' }}>JOUR 1</span>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 820, top: 220, width: 980 }}>
      <div className="cm-in">
        <Eyebrow size={24} c={`color-mix(in srgb, ${MODS[2]} 82%, black)`}>
          Module 03
        </Eyebrow>
      </div>
      <h1 className="cm-in" style={{ margin: '24px 0 0', fontFamily: MONT, fontWeight: 800, fontSize: 84, lineHeight: 1.04, letterSpacing: '-0.02em', ...d(120) }}>
        Titre du module
      </h1>
      <div style={{ marginTop: 28, width: 120, height: 8, borderRadius: 4, background: MODS[2] }} />
      <p className="cm-in" style={{ margin: '26px 0 0', fontSize: 30, lineHeight: 1.42, color: SOFT, ...d(260) }}>
        Une phrase qui annonce ce que le module apporte.
      </p>
      <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 18 }}>
        {['Premier point du module', 'Deuxième point', 'Troisième point'].map((t, i) => (
          <div key={t} className="cm-in" style={{ display: 'flex', alignItems: 'center', gap: 20, ...d(500 + i * 140) }}>
            <RingDot size={24} color={MODS[2]} />
            <span style={{ fontSize: 30 }}>{t}</span>
          </div>
        ))}
      </div>
    </div>
    <div style={{ position: 'absolute', left: 820, bottom: 40 }}>
      <LogoStandIn h={80} />
    </div>
    <span style={{ position: 'absolute', right: 120, bottom: 48, fontFamily: '"JetBrains Mono", monospace', fontSize: 19, color: MUTED }}>03 / 03</span>
  </Shell>
);


export default [Cover, Content, Section];
