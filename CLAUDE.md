# open-slide — Agent Guide

You are authoring **slides** in this repo. Every slide is arbitrary React code that you write.

## Hard rules

- Put your slide under `slides/<kebab-case-id>/`.
- The entry is `slides/<id>/index.tsx`.
- Put slide-specific images/videos/fonts under `slides/<id>/assets/`. For assets reused across decks or themes (logos, avatars), use the global `assets/` folder and import via `@assets/...`.
- Do **not** touch `package.json`, `open-slide.config.ts`, or other slides by default, but if there is a real need you can request the user to make the change. If you do, please explain why it is necessary.
- **`@open-slide/core` is locally patched** (folders UI + folder password protection + a site-wide password gate (`siteLock.password` in `open-slide.config.ts`; every route except read-only share links `/v/<code>` requires it — remote only: never asked on localhost / 127.0.0.1 / ::1) + resizable/arrangeable presenter panes + laser and slide clicks mirrored between projection and presenter + colour-coded speaker notes: `LABEL —` sections, « quotes » = to say, `→ beat N` = click + read-only share links `/v/<code>`, play-only fullscreen, no notes + « Labs » toolbar button when a deck's `meta.labs` holds a file URL imported with `?url` (several client versions or packs: `meta.labs` = array `[{ label, url }]`, the buttons then offer a choice — never a single pack for a multi-client deck) + Design panel shows every extra `design.palette` key (→ `--osd-<kebab-key>`) and `design.logos` switches (→ `--osd-logo-<key>: flex|none`), labels from `design.labels` + trainer toolbox in the presenter view only (T: workshop timer badge, break screen, stopwatch, volunteer draw — shown on the projection) and session notes (N: categories, export .md, copy in `docs/sessions/<deck>/<day>.md` via dev route `PUT /__session-notes`) in `components/present/toolbox.tsx` + `lib/toolbox.ts` + useful links (a « Liens » tab in the toolbox: copy for the Chat / open / show big on the projection, and a « Liens » button in the editor toolbar; lists in `slides/.liens.json` (global) and `slides/<id>/liens.json` (per deck), edited in the UI via dev route `PUT /__links`, read through the virtual module `virtual:open-slide/links`) in `lib/links.ts` + `components/links-manager.tsx` + « Télécharger » menu → « Version light (PDF) · sans QCM ni ateliers » for every deck (`src/app/lib/export-pdf.ts` `{ light: true }`: prints only the pages listed in the deck's `export const light: number[]` (0-based, written by its build) when present, otherwise drops pages whose header strip shows an activity badge — QCM, Quiz, Exercice, Atelier…, Lab…, TP…, Simulateur, Jeu… — or that hold a `[data-osd-timer]`; section dividers kept; original page numbers kept; notes never printed) + PDF export keeps gradients, shadows and backgrounds exactly as on screen (`print-color-adjust: exact` on every element; never re-add upstream's gradient/shadow stripping) + a slide can jump pages with `window.dispatchEvent(new CustomEvent('open-slide:goto', { detail: { index } }))`): `patches/open-slide-core-2.0.1-folders.patch`, re-applied by the `postinstall` hook (`npm run patch:core`). The core is pinned to `2.0.1` — don't upgrade it without regenerating the patch. Never edit `node_modules/@open-slide/core` without updating the patch too.
- Do not add dependencies. Use only `react` and standard web APIs.
- **Trainings are remote (« distanciel », Teams/Zoom) by default, unless the user says a session is in person; workshops are individual** — no pairs, teams, show of hands, sticky notes. Restitution is never asked of everyone: 2–3 volunteers each time. Write « Chat », never « clavardage ». Read the `formation-virtuelle` skill before writing or editing any training deck, exercise or speaker notes.
- **Kit decks share the Design features** (colours editable in the Design panel, footer logos to tick — client final / mon client / National Quantum —, clickable M1…Mn chips with the module name on hover): a new kit goes through `node scripts/deck-features.mjs kit <kit.tsx>` and its `build.mjs` writes `index.tsx` with `writeDeck()` from that script (keeps the design saved from the panel, adds `MOD_START`). Client logo = `slides/<id>/assets/logos/logo-client.(png|svg|jpg|webp)`.
- **The light version follows the main deck.** Never create a separate `-light` deck or folder: a deck's build writes `export const light` at the end of its own `index.tsx` (pages without QCM, exercises or workshops), so every rebuild keeps the light version in step. A kit page can adapt with `isLightExport()` (print root has `data-osd-light`). Advanced PDF with tabs and hotspots unfolded: `node scripts/light-pdf.mjs <id> <out.pdf> [--client <id>]`.
- **One press = one step.** Every deck's `index.tsx` must contain the `// ─── One press = one step` block (copy it verbatim from any existing deck, right after the webfont/design block). It stops a held key or presenter-remote button from auto-repeating through several reveals. Keep it identical across decks; if you change it, change it in every deck.

## Which skill to use

- **Drafting a new deck** — use the `create-slide` skill. It walks through scoping questions, structure, and hand-off. For any training deck, also apply the `formation-virtuelle` skill (project-owned, not synced from core).
- **Designing, migrating or auditing a whole training** (programme, workshops with reprises and corrigés, QCM, trainer script) — use the `Concepteur Support de Formation` agent (`.claude/agents/`, project-owned). It explores and interviews first, checks the tools' current state, and gets its plan validated before producing. A user-level copy lives in `~/.claude/agents/`: keep both identical.
- **Applying inspector comments** (`@slide-comment` markers in a page) — use the `apply-comments` skill.
- **Creating or extracting a theme** — use the `create-theme` skill. Themes live as markdown under `themes/<id>.md` and are read by `create-slide` before authoring.
- **Resolving "this page" / "this element"** — when the user references the current slide or selection without naming it, consult the `current-slide` skill. It reads the dev server's `node_modules/.open-slide/current.json` to find which slide, page, and inspector-picked element they mean.
- **Writing a speech script / speaker notes** — use the framework's built-in feature: the `notes` export in the slide's `index.tsx`, index-aligned with the page array and shown in the presenter view. See the **Speaker notes** section of the `slide-authoring` skill. Never deliver a script as a markdown or text file.
- **Any other slide edit** — read the `slide-authoring` skill before writing. It is the technical reference for everything inside `slides/<id>/`: file contract, the 1920×1080 canvas, type scale, palette, layout, assets, self-review checklist, and anti-patterns. `create-slide` and `apply-comments` both defer to it for the *how*.

Keep this file short: hard rules only. All deeper guidance lives in the skills above.

## Updating skills

The skills above are managed by `@open-slide/core`. Do not edit them in place. To pull the latest versions:

```
pnpm up @open-slide/core
pnpm sync:skills
```

`pnpm dev` will also detect drift on startup and offer to sync. `pnpm sync:skills --dry-run` (via `pnpm exec open-slide sync:skills --dry-run`) previews changes without writing.
