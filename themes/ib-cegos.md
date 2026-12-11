---
name: ib Cegos
description: ib Cegos training template — white ground and large flat teal #009EAA blocks, pale-aqua hand-drawn « ruban » swirls, square-cropped photos that overlap the teal block, the stacked « ib / cegos » logo, Calibri-style type (light for titles, bold for labels), pale-aqua line icons.
mode: light
---

# ib Cegos

Taken from the official **ib Cegos « Guide animateur » template** (`template IB.pptx` / `.pdf`, 14 layouts: cover, photo split, « Avant de démarrer » remote rules, « Avant de commencer » objectives + organisation, tour de table, plan, introduction, chapitre, module, pause, participation active, clôture, back cover). The identity is very sober: **one teal** (`#009EAA`) used as big flat rectangles, **one pale aqua** (`#A1EAE6`) used only for the swirling ribbon and the line icons, white everywhere else, black type, and the stacked **ib / cegos** logo (dark on white, white on teal). No gradients, no rounded corners, no card shadows — the only shadow in the template is under the photo of « Avant de démarrer ».

## Palette

| Role    | Value     | Notes                                                                 |
| ------- | --------- | --------------------------------------------------------------------- |
| bg      | `#FFFFFF` | page background                                                       |
| text    | `#1F1F1F` | titles and copy on white (the template uses plain black)              |
| accent  | `#009EAA` | ib Cegos teal: blocks, full-bleed section pages, headings on white    |
| aqua    | `#A1EAE6` | ribbon swirls, line icons, bold second lines on teal                  |
| deep    | `#004641` | deep green of the dark icons — icons and strong labels on white       |
| ink     | `#2B2A27` | logo ink (dark logo)                                                  |
| soft    | `#3F4A4C` | body copy in long paragraphs                                          |
| muted   | `#6B7A7C` | captions, footer, page numbers                                        |
| rule    | `#D5E6E7` | dividers, table lines                                                 |
| tint    | `#E6F6F7` | light teal insets (10 % teal) for callouts and table headers          |
| onTeal  | `#FFFFFF` | copy on teal                                                          |
| warn    | `#C8553D` | errors, traps (not in the template — use sparingly)                   |

The template has **a single brand colour**: modules are not colour-coded. If a kit needs `mod1…mod8`, use teal for all of them (or alternate `#009EAA` / `#00808A` / `#004641`), never a rainbow.

```tsx
export const design: DesignSystem = {
  palette: { bg: '#FFFFFF', text: '#1F1F1F', accent: '#009EAA' /* + aqua, deep, soft, muted, rule, tint */ },
  fonts: {
    display: '"Calibri Light", Calibri, Carlito, "Segoe UI", system-ui, sans-serif',
    body: 'Calibri, Carlito, "Segoe UI", system-ui, -apple-system, sans-serif',
  },
  typeScale: { hero: 96, body: 32 },
  radius: 0,
};
```

## Typography

- The template is set in **Calibri** (titles in Calibri Light, labels in Calibri Bold). Stack: `Calibri, Carlito, "Segoe UI", system-ui, sans-serif` — Carlito is the metric-compatible free clone, used where Calibri is not installed.
- Display (titles): `"Calibri Light", Calibri, Carlito, …` weight **400** (light look), `letter-spacing: 0`, `line-height: 1.1`. Short titles such as « Avant de démarrer », « Pause » are **700**.
- Body: Calibri 400; emphasis and second lines 700.
- Webfont import (fallback only): `https://fonts.googleapis.com/css2?family=Carlito:ital,wght@0,400;0,700;1,400&display=swap` — module-level, slide-keyed (see `references/webfonts.md`).
- Type scale (Calibri is narrow; sizes run **larger** than Montserrat themes):
  - Cover / module title: 80–96 px, white, light.
  - Chapitre (full teal) title: 72 px, white, light, centred.
  - Panel title (bottom-left of the teal panel): 60 px, white, light, 2 lines max.
  - Page title on white: 58 px (light) or 58 px bold for « Avant de démarrer ».
  - Heading inside content (« Mini-tour de table », « Évaluation »): 44 px bold teal.
  - Body: 32 px · list items 30 px · two-line rule items 32 px (white + aqua bold) · caption / footer 20 px.

## Layout

Canvas 1920 × 1080. Every measurement below is the template's PDF (1456 × 819) × 1.3187.

- **Cover / Module**: white page; teal block `left 46, top 26, 1423 × 1030`; aqua `loop` ribbon top-left of the block (`left 132, top 26, 377 × 409`, stroke 26); photo `left 976, top 397, 899 × 597` overlapping the block's right edge and the white margin; dark logo top-right `right 58, top 83, width 233`. Title white at `left 128, top 560` (module: « Module 2 : … »); « Durée : … » and « Guide animateur » 24 px bold white at `left 82, bottom 70`.
- **Split page** (Plan, Introduction, Participation active, Clôture, any content page that wants the template look): teal panel `left 26, top 0, 641 × 1039`; aqua `loop` ribbon in the panel's top-left (`left 26, top 0, 271 × 461`); portrait photo `left 298, top 41, 488 × 730` overlapping the panel's right edge; panel title white 60 px light at `left 128, bottom 98`; content column `left 884, top 96, right 120`; dark logo bottom-right `right 82, bottom 42, width 261`.
- **Chapitre**: full-bleed teal; aqua `wave` ribbon top-left `0, 0, 767 × 690`, stroke 48; title centred-right (`left 740`, vertically centred) 72 px white light; white logo bottom-right `right 100, bottom 45, width 253`.
- **Avant de démarrer** (remote rules): teal block `left 84, top 79, 1037 × 972`; five rows from `top 190`, step 142: aqua line icon 92 px at `left 171`, text at `left 290` — line 1 white 32 px, line 2 aqua 32 px bold; title black bold 58 px at `left 1185, top 178`; photo `left 1030, top 382, 806 × 538` with the template's only shadow `0 6px 18px rgba(0,0,0,.35)`.
- **Avant de commencer** (objectives / organisation / tour de table): darkened photo `left 174, top 0, 512 × 765` (black overlay 25 %); teal panel `left 626, top 82, 836 × 998` holding icon + label rows (white 32 px, bullets 26 px); title black light 58 px 2 lines at `left 86, top 864` + teal target icon; dark logo top-right.
- **Pause**: full teal; aqua ribbon top-left; white stopwatch 160 px centred at `top 100`; « Pause » 96 px bold white; « On se retrouve à : hh:mm » 30 px bold white; white logo bottom-right.
- **Back cover**: full teal; large aqua `arc` ribbon (`left 224, top 0, 1279 × 1080`, stroke 30); « Formateur référent / Date de création / Date de mise à jour / Version » 22 px bold white at `left 116, bottom 40`, step 50; white logo bottom-right.
- **Content page on white** (not in the template, for dense teaching pages): 16 px teal bar along the left edge, small teal `curl` ribbon in the top-right corner (40 % aqua), Eyebrow at `top 64`, Title at `top 100`, content from `top 260`, Footer at `bottom 36`. Side padding 120 px.
- Photos are **hard-edged rectangles** (no radius), `object-fit: cover`. Card grids: CSS grid with fixed columns (never flex-wrap), 0 radius, 2 px `rule` border or `tint` fill, teal 6 px top bar.

### Official artwork (global assets)

Extracted from the template into `assets/ib-cegos/` — use these in real slides, never redraw the logo:

- `logo-ib-cegos.png` (dark, 1057 × 805) · `logo-ib-cegos-blanc.png` (white, on teal).
- `photos/`: `reunion.jpg` (cover), `auditoire.jpg` (module / page 2), `poste-travail.jpg` (Avant de démarrer), `groupe-ecran.jpg` (Avant de commencer, portrait), `tablette.jpg` (split pages, portrait), `atelier.jpg` (portrait, top view).
- `icons/` (transparent PNG line icons, colour them with a CSS mask): `webcam`, `micro-cadenas`, `tableau-groupe`, `bulles`, `sablier`, `carnet`, `cavalier`, `cible`, `chrono`, `puzzle`, `document`.
- `swirls/*.svg`: the original ribbon paths (also inlined in `Ribbon` below).

## Fixed components

Paste-ready.

### Ribbon (the ib Cegos swirl)

The four ribbon shapes of the template, as vectors. `preserveAspectRatio="none"` + `non-scaling-stroke` lets you stretch a ribbon to the exact box of the template while keeping a constant stroke width, like the PowerPoint shapes. Put it inside an `overflow: hidden` block when it bleeds off the block's edge.

```tsx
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
```

### Logo

```tsx
import logoIb from '@assets/ib-cegos/logo-ib-cegos.png';
import logoIbBlanc from '@assets/ib-cegos/logo-ib-cegos-blanc.png';

// width ≈ 233 (cover, module, top-right) · 261 (split pages, bottom-right) · 253 (teal pages, white)
const Logo = ({ width = 233, white = false }: { width?: number; white?: boolean }) => (
  <img src={white ? logoIbBlanc : logoIb} alt="ib Cegos" style={{ width, height: 'auto', display: 'block' }} />
);
```

### LineIcon (template icons, any colour)

```tsx
import iconWebcam from '@assets/ib-cegos/icons/webcam.png';

const LineIcon = ({ src, size = 92, color = '#A1EAE6' }: { src: string; size?: number; color?: string }) => (
  <span
    aria-hidden
    style={{
      width: size, height: size, flex: 'none', display: 'block', background: color,
      WebkitMaskImage: `url(${src})`, maskImage: `url(${src})`,
      WebkitMaskSize: 'contain', maskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center', maskPosition: 'center',
    }}
  />
);
```

### Title

```tsx
const Title = ({ children, onTeal = false, size = 58, bold = false }: { children: React.ReactNode; onTeal?: boolean; size?: number; bold?: boolean }) => (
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
```

### Eyebrow

```tsx
const Eyebrow = ({ children, onTeal = false }: { children: React.ReactNode; onTeal?: boolean }) => (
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
```

### RuleItem (two-line rule, « Avant de démarrer »)

```tsx
const RuleItem = ({ icon, why, what }: { icon: React.ReactNode; why: string; what: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
    {icon}
    <div style={{ fontSize: 32, lineHeight: 1.3 }}>
      <div style={{ color: '#FFFFFF' }}>{why}</div>
      <div style={{ color: '#A1EAE6', fontWeight: 700 }}>{what}</div>
    </div>
  </div>
);
```

### Footer

For content pages on white. Split and teal pages carry only the big logo, as in the template. Pull the page number from `useSlidePageNumber()`.

```tsx
import { useSlidePageNumber } from '@open-slide/core';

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
```

## Motion

- Philosophy: **subtle** — the ribbon fades and slides in once (1.1 s) when a page appears — no stroke-dash « drawing »: it breaks with `non-scaling-stroke` in Chrome, text rises in with a short stagger; nothing loops, nothing bounces.

```css
@keyframes ib-fade { from { opacity: 0; transform: translateY(-14px); } to { opacity: 1; transform: none; } }
@keyframes ib-rise { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
.ib-ribbon { animation: ib-fade 1100ms cubic-bezier(0.22, 1, 0.36, 1) both; }
.ib-in   { animation: ib-rise 700ms cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0ms) both; }
```

## Aesthetic

Corporate-calm, flat and airy: big teal blocks against white, photos of real training rooms that break the block's edge, and a single hand-drawn aqua ribbon as the only ornament. Keep it that sober — one teal, one aqua, black type in Calibri, square photo corners, generous white space. Avoid: gradients, rounded cards, drop shadows (except the one photo), a second accent colour, emoji, dense decoration. Remote-training vocabulary follows the template (« Tchat » in the template, but write « Chat » in this repo, per the `formation-virtuelle` skill).

## Example usage

```tsx
const Chapitre: Page = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: '#009EAA', fontFamily: 'Calibri, Carlito, "Segoe UI", sans-serif' }}>
    <Ribbon kind="wave" left={0} top={0} width={767} height={690} stroke={48} />
    <div style={{ position: 'absolute', left: 740, right: 160, top: 0, bottom: 0, display: 'flex', alignItems: 'center' }}>
      <Title onTeal size={72}>Chapitre 1 : Les fondamentaux</Title>
    </div>
    <div style={{ position: 'absolute', right: 100, bottom: 45 }}>
      <Logo white width={253} />
    </div>
  </div>
);
```
