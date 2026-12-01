---
name: Comundi
description: Comundi training look — near-white ground, raspberry #E50045 brand, Montserrat titles and Open Sans text (Gotham / Open Sans of comundi.fr), the « co » ring-and-dot motif, and one « univers » colour per module (blue, violet, teal, orange, raspberry, cyan, slate) on full-height section panels and round progress chips.
mode: light
---

# Comundi

Inspired by comundi.fr (Comundi Compétences, groupe Unify) and first used in `slides/ui-ux-design-developpeurs` (built from `.uxd-build/`). The site's identity is a **raspberry « co » mark** (an open « c » arc linked to an « o » ring, plus a small dot) above a slate-blue wordmark, Gotham type, and a family of saturated **« univers » colours** used to tell training domains apart. The theme keeps exactly that: raspberry as the brand accent, **one univers colour per module** (section panel, header label, progress chip, top stripe), round shapes everywhere (chips, numbers, bullets, portrait), and white cards with soft plum-tinted shadows.

## Palette

| Role     | Value     | Notes                                                       |
| -------- | --------- | ----------------------------------------------------------- |
| bg       | `#FAFAFC` | page background (cool near-white)                           |
| text     | `#262B33` | titles and copy                                             |
| accent   | `#E50045` | Comundi raspberry: eyebrows, key numbers, brand ring        |
| soft     | `#4A5260` | body copy inside cards, ledes                               |
| muted    | `#7A8494` | captions, footer, hints                                     |
| faint    | `#B4BBC6` | arrows, disabled                                            |
| rule     | `#E3E6EC` | dividers                                                    |
| panel    | `#F0F2F6` | insets, tracks                                              |
| card     | `#FFFFFF` | cards                                                       |
| slate    | `#7D99AD` | the wordmark's blue-grey (secondary brand, neutral tone)    |
| blue     | `#0D4EA2` | univers blue · demos, information                           |
| violet   | `#563B97` | univers violet · QCM                                        |
| teal     | `#00A18E` | univers teal                                                |
| green    | `#2E9E5B` | success                                                     |
| yellow   | `#FFC51C` | univers yellow · workshops (text on it: ink)                |
| amber    | `#E07B12` | orange used as text on light backgrounds                    |
| coral    | `#E2562C` | vermilion · errors, traps (distinct from the raspberry)     |

**Module « univers » colours** (tokens `mod1…mod8`, editable in the Design panel; ouverture and clôture use raspberry): `#0D4EA2` blue · `#563B97` violet · `#00A18E` teal · `#F08920` orange (workshops) · `#E50045` raspberry · `#0098AE` cyan · `#4F6E8A` slate · `#F08920` orange (workshops). Orange and cyan are too light as text: use `color-mix(in srgb, <mod> 82%, black)` for module-coloured labels.

Tints are derived with `color-mix` (bg ≈ 10–13 %, border ≈ 42–52 %, fg ≈ 72–92 % mixed with black), so changing a token recolours its whole family.

Gradients: raspberry `linear-gradient(135deg, #E50045 0%, color-mix(in srgb, #E50045 72%, #563B97) 100%)` (synthesis « Dès lundi » card, closing tiles) · section panel `linear-gradient(160deg, <mod> lightened 12 % → <mod> 45 % → <mod> darkened 22 %)`.

Shadows: card `0 0 0 1px rgba(38,43,51,.05), 0 18px 40px -26px rgba(60,20,50,.38)` · small `0 0 0 1px rgba(38,43,51,.06), 0 8px 20px -14px rgba(60,20,50,.42)`. Radius: 20 px (cards), 14 px (callouts), 999 px (chips, numbers, bullets, tags, kind badges).

```tsx
export const design: DesignSystem = {
  palette: { bg: '#FAFAFC', text: '#262B33', accent: '#E50045' /* + the roles above, mod1…mod8 */ },
  fonts: {
    display: '"Montserrat", "Segoe UI", system-ui, sans-serif',
    body: '"Open Sans", "Segoe UI", system-ui, -apple-system, sans-serif',
  },
  typeScale: { hero: 104, body: 28 },
  radius: 20,
};
```

## Typography

- Display: **Montserrat** (free stand-in for Comundi's Gotham) — 800 for titles (letter-spacing −0.02 em), 700 for eyebrows and labels (uppercase, +0.12 em).
- Body: **Open Sans** (the site's own text face) — 400, 600 for emphasis.
- Mono: `"JetBrains Mono", ui-monospace, Consolas, monospace` (page numbers, code, times).
- Webfont import: `https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,500;0,600;0,700;0,800;1,700&family=Open+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;700&display=swap` — module-level, slide-keyed (see `references/webfonts.md`).
- Montserrat is wide: sizes run **smaller** than condensed themes.
  - Cover title 84–96 px (second line in raspberry) · section title 84 px · page title **54 px** (≈ 50 characters per line) · lede 30 px · card body 21–26 px · eyebrow 19–22 px · header/footer 17–19 px.

## Layout

- Canvas 1920 × 1080, side padding **120 px**.
- **Top stripe** (8 px): module colour `flex 8` + raspberry `flex 2` (ouverture / clôture: raspberry + slate).
- Content pages: header at `top: 42` (CoMark in the module colour + uppercase module label, optional kind badge; right: `UI · UX · JOUR n` + round module chips 36 px, current = filled module colour, past = tint, future = coloured ring — clickable), title at `top: 108`, lede at `top: 192`, content from `top: 280–300`, footer at `bottom: 26` (Comundi logo 56 px · trainer · course | `Jour n · 05 / 42`).
- Background: `bg` + white glow top-left + a 9 % glow of the module colour bottom-right.
- **Section page**: full-height left panel `0–720 px` in the module colour gradient, a 64 px translucent white ring (r 250) drawing itself, the module number 300 px Montserrat 800 white, `CoMark` + `JOUR n` top-left; right column at `left: 820, top: 220`: eyebrow `Module 03` + duration tag + kind badge, 84 px title, 120 × 8 px module-coloured bar, 30 px sub, items with a `RingDot` bullet; Comundi logo 92 px bottom-left of the right column, page number bottom-right.
- **Cover / closing**: logo 150 px at `left 104, top 64`; eyebrow + 2-line title (second line raspberry) at `top 300`; trainer chip (96 px round photo, 4 px white + 4 px raspberry ring) at `top 842`; a big pale raspberry `CoRing` (r 330, stroke 70, 14 % tint) behind a phone mock-up or illustration on the right.
- Card grids: CSS grid with fixed columns (never flex-wrap), 22–36 px gaps, 7 px coloured top bar inside the card.

## Fixed components

Paste-ready. In a real slide use the official artwork for the logo: `import logoComundi from '@assets/comundi/logo-comundi.png'` (200 × 200, stacked mark + wordmark). `CoMark` is the theme's own drawing of the motif, for bullets and headers.

### CoMark (the « co » motif)

```tsx
const CoMark = ({ h = 24, color = '#E50045' }: { h?: number; color?: string }) => (
  <svg width={h * 1.5} height={h} viewBox="0 0 120 80" style={{ flex: 'none', display: 'block' }} aria-hidden>
    <path d="M52.4 28.6 A24 24 0 1 0 52.4 59.4" fill="none" stroke={color} strokeWidth={14} strokeLinecap="round" />
    <circle cx={74} cy={44} r={22} fill="none" stroke={color} strokeWidth={14} />
    <circle cx={108} cy={12} r={8} fill={color} />
  </svg>
);
```

### CoRing (big ring + dot, draws itself)

```tsx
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
```

### RingDot (bullet)

```tsx
const RingDot = ({ size = 22, color = '#E50045' }: { size?: number; color?: string }) => (
  <span style={{ flex: 'none', display: 'inline-block', width: size, height: size, boxSizing: 'border-box', borderRadius: 999, border: `${Math.max(3, Math.round(size * 0.24))}px solid ${color}` }} />
);
```

### BrandStripe

```tsx
const BrandStripe = ({ color = '#E50045', second = '#7D99AD' }: { color?: string; second?: string }) => (
  <div style={{ position: 'absolute', left: 0, top: 0, right: 0, height: 8, display: 'flex' }}>
    <div style={{ flex: 8, background: color }} />
    <div style={{ flex: 2, background: second }} />
  </div>
);
```

### Eyebrow

```tsx
const Eyebrow = ({ children, c = '#E50045', size = 20 }: { children: React.ReactNode; c?: string; size?: number }) => (
  <div style={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 700, fontSize: size, letterSpacing: '0.12em', textTransform: 'uppercase', color: c }}>{children}</div>
);
```

### Title

```tsx
const Title = ({ children, top = 108, size = 54 }: { children: React.ReactNode; top?: number; size?: number }) => (
  <h2 style={{ position: 'absolute', left: 120, top, margin: 0, maxWidth: 1680, fontFamily: '"Montserrat", "Segoe UI", sans-serif', fontWeight: 800, fontSize: size, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#262B33' }}>
    {children}
  </h2>
);
```

### Module chip (header progress)

```tsx
const Chip = ({ n, color, state }: { n: number; color: string; state: 'now' | 'past' | 'next' }) => (
  <span style={{ width: 36, height: 36, borderRadius: 999, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: '"Montserrat", sans-serif', fontWeight: 700, fontSize: 17,
    background: state === 'now' ? color : state === 'past' ? `color-mix(in srgb, ${color} 16%, white)` : 'transparent',
    color: state === 'now' ? '#fff' : state === 'past' ? `color-mix(in srgb, ${color} 82%, black)` : '#B4BBC6',
    boxShadow: state === 'next' ? `inset 0 0 0 2px color-mix(in srgb, ${color} 35%, white)` : 'none' }}>
    {n}
  </span>
);
```

### Footer

Pull the page number from `useSlidePageNumber()`.

```tsx
const Footer = ({ logo }: { logo: string }) => {
  const { current, total } = useSlidePageNumber();
  return (
    <div style={{ position: 'absolute', left: 120, right: 120, bottom: 26, height: 46, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <img src={logo} alt="Comundi" style={{ height: 56, width: 56, margin: '-6px 0' }} />
        <span style={{ width: 1.5, height: 26, background: '#E3E6EC' }} />
        <span style={{ fontSize: 19, fontWeight: 600, color: '#4A5260' }}>{AUTHOR}</span>
        <span style={{ width: 1.5, height: 26, background: '#E3E6EC' }} />
        <span style={{ fontSize: 19, color: '#7A8494' }}>{COURSE}</span>
      </div>
      <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 19, color: '#7A8494' }}>{String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
    </div>
  );
};
```

## Motion

Lively but purposeful (same engine as the Technologia kit):

- Entrances on the active page only: rise 22 px + fade, 800 ms `cubic-bezier(0.22, 1, 0.36, 1)`, staggered 80–150 ms.
- `CoRing` draws its circle (stroke-dashoffset 1 → 0, 1.4 s), then the dot pops (scale 0 → 1.25 → 1).
- Section number pops in (scale .6 → 1.05 → 1) after the panel fades in.
- Beats (`<Steps>` markers driving `:has()` CSS) reveal rows, labels and arrows one press at a time.
- Page transition: 260 ms fade + 6 px rise; section pages 240 ms scale .97 → 1.

```css
@keyframes cm-draw { from { stroke-dashoffset: 1.01 } to { stroke-dashoffset: 0 } }
@keyframes cm-dot  { 0% { opacity: 0; transform: scale(0) } 60% { opacity: 1; transform: scale(1.25) } 100% { opacity: 1; transform: scale(1) } }
.cm-draw { stroke-dasharray: 1 2; animation: cm-draw 1400ms cubic-bezier(0.22, 1, 0.36, 1) both }
.cm-dot  { transform-box: fill-box; transform-origin: center; animation: cm-dot 600ms cubic-bezier(0.22, 1, 0.36, 1) 900ms both }
```

## Aesthetic

Bright, friendly, professional-training: generous white, one saturated colour at a time (the module's univers), raspberry as the signature. Round everything. Avoid dark backgrounds (except the module panel), avoid more than one univers colour on a content page besides the semantic tones, and keep the raspberry for the brand and key accents (errors use vermilion `#E2562C`).

## Example usage

- `slides/ui-ux-design-developpeurs` — « UI et UX design pour les développeurs », 2 days, 8 modules, kit `.uxd-build/kit.tsx` (all fixed components, QCM, timers, workshop pages, Bouquin phone mock-ups).
