// Assemble the Docaposte « GitHub Copilot · Niveau avancé » deck (1 day)
// from kit.tsx + part files (NN-name.tsx, concatenated in filename order).
//
//   node .cop-build/build.mjs            → writes slides/copilot-avance/index.tsx, then type-checks it
//   node .cop-build/build.mjs --no-tsc   → same, without the type-check
//
// Part file: plain page code (no imports) + two marker blocks:
//   // @@PAGES-BEGIN
//   export const __pages = [PageA, PageB];
//   // @@PAGES-END
//   // @@NOTES-BEGIN
//   export const __notes = [`…`, `…`];
//   // @@NOTES-END
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { finalizeDeck, writeDeck } from '../scripts/deck-features.mjs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const BUILD = path.join(ROOT, '.cop-build');
const { parse } = require(path.join(ROOT, 'node_modules/@babel/parser'));

const DECK = {
  id: 'copilot-avance',
  title: 'GitHub Copilot · Niveau avancé',
  createdAt: '2026-10-12T06:41:38.001Z',
};

const block = (src, name, file) => {
  const re = new RegExp(`// @@${name}-BEGIN\\n([\\s\\S]*?)// @@${name}-END\\n?`);
  const m = src.match(re);
  if (!m) throw new Error(`${file}: missing // @@${name}-BEGIN … // @@${name}-END`);
  return m;
};

const arrayOf = (code, file, what) => {
  const ast = parse(code, { sourceType: 'module', plugins: ['typescript'] });
  const arr = ast.program.body[0]?.declaration?.declarations?.[0]?.init;
  if (!arr || arr.type !== 'ArrayExpression') throw new Error(`${file}: ${what} must be an array literal`);
  return arr.elements;
};

const readPart = (file) => {
  const src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const pm = block(src, 'PAGES', file);
  const nm = block(src, 'NOTES', file);
  const pages = arrayOf(pm[1], file, '__pages').map((e) => {
    if (e?.type !== 'Identifier') throw new Error(`${file}: __pages entries must be identifiers`);
    return e.name;
  });
  const notes = arrayOf(nm[1], file, '__notes').map((e) => {
    const ok = e && (e.type === 'StringLiteral' || (e.type === 'TemplateLiteral' && e.expressions.length === 0));
    if (!ok) throw new Error(`${file}: __notes entries must be plain strings / template literals without \${}`);
    return nm[1].slice(e.start, e.end);
  });
  if (pages.length !== notes.length) throw new Error(`${file}: ${pages.length} pages but ${notes.length} notes`);
  const code = src.replace(pm[0], '').replace(nm[0], '').trim();
  if (/^\s*import\s/m.test(code)) throw new Error(`${file}: part files must not import (the kit does)`);
  return { file: path.basename(file), code, pages, notes };
};

const parts = fs
  .readdirSync(BUILD)
  .filter((f) => /^\d\d-.*\.tsx$/.test(f))
  .sort()
  .map((f) => readPart(path.join(BUILD, f)));

const pages = parts.flatMap((p) => p.pages);
const notes = parts.flatMap((p) => p.notes);
for (const p of parts) console.log(`  ${p.file}: ${p.pages.length} pages`);

// Guide des TP (« Labs » toolbar button) — only wired once the PDF exists (node .cop-labs/guide.mjs).
const LABS_PDF = path.join(ROOT, 'slides', DECK.id, 'assets', 'guide-copilot-avance.pdf');
const hasLabs = fs.existsSync(LABS_PDF);
// TP 6 (prolongation) : énoncé + guide, générés par node .cop-labs/tp6.mjs.
const TP6 = ['tp6-enonce', 'tp6-guide'].map((n) => path.join(ROOT, 'slides', DECK.id, 'assets', `${n}.pdf`));
const hasTp6 = hasLabs && TP6.every((f) => fs.existsSync(f));
// TP 7 (bonus MCP) : guide généré par node .cop-labs/tp7.mjs.
const hasTp7 = hasTp6 && fs.existsSync(path.join(ROOT, 'slides', DECK.id, 'assets', 'tp7-guide.pdf'));
let kit = fs.readFileSync(path.join(BUILD, 'kit.tsx'), 'utf8').replace(/\r\n/g, '\n').trimEnd();
if (hasLabs) {
  const anchor = "import formateur from '@assets/houssem-formateur.png';";
  if (!kit.includes(anchor)) throw new Error('kit: formateur import anchor missing');
  kit = kit.replace(
    anchor,
    `${anchor}\nimport labsPack from './assets/guide-copilot-avance.pdf?url';${
      hasTp6 ? "\nimport tp6Enonce from './assets/tp6-enonce.pdf?url';\nimport tp6Guide from './assets/tp6-guide.pdf?url';" : ''
    }${hasTp7 ? "\nimport tp7Guide from './assets/tp7-guide.pdf?url';" : ''}`,
  );
}
const labsMeta = hasTp6
  ? `\n  labs: [\n    { label: 'Guide des TP 1 à 5', url: labsPack },\n    { label: 'TP 6 · Énoncé', url: tp6Enonce },\n    { label: 'TP 6 · Guide', url: tp6Guide },${hasTp7 ? "\n    { label: 'TP 7 · Bonus MCP · Guide', url: tp7Guide }," : ''}\n  ],`
  : hasLabs
    ? '\n  labs: labsPack,'
    : '';

const text = [
  kit,
  '',
  ...parts.map((p) => `// ═══ ${p.file.replace(/\.tsx$/, '')} ${'═'.repeat(Math.max(4, 70 - p.file.length))}\n\n${p.code}\n`),
  `// ─── Styles (collected above, injected once; updated in place on HMR) ───────
if (typeof document !== 'undefined') {
  const STYLE_ID = \`osd-styles-\${SLIDE_ID}\`;
  let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
  if (!el) {
    el = document.createElement('style');
    el.id = STYLE_ID;
    document.head.appendChild(el);
  }
  const css = CSS.join('\\n');
  if (el.textContent !== css) el.textContent = css;
}

export const meta: SlideMeta = {
  title: ${JSON.stringify(DECK.title)},
  createdAt: '${DECK.createdAt}',${labsMeta}
};

export default [
${pages.map((n) => `  ${n},`).join('\n')}
] satisfies Page[];

// Speaker notes — one entry per page, same order as the default export.
export const notes: (string | undefined)[] = [
${notes.map((n) => `  ${n},`).join('\n')}
];
`,
].join('\n');

const dest = path.join(ROOT, 'slides', DECK.id);
fs.mkdirSync(dest, { recursive: true });
writeDeck(path.join(dest, 'index.tsx'), text); // + saved design, client logo, MOD_START
// Minuteurs (presenter « Minuteurs ») : re-list the timers of the rebuilt deck.
// Upper-case drive letter, or Vite loads React twice (q:/ vs Q:/) and every page fails to render.
  execSync(`node scripts/timers-manifest.mjs ${path.basename(dest)}`, { cwd: ROOT.replace(/^([a-z]):/, (_, d) => `${d.toUpperCase()}:`), stdio: 'inherit' });
console.log(`→ slides/${DECK.id}/index.tsx: ${pages.length} pages, ${text.split('\n').length} lines`);

if (process.argv[2] !== '--no-tsc') {
  try {
    execSync('npx -y -p typescript@5.9 tsc --noEmit -p tsconfig.json', { cwd: ROOT, stdio: 'pipe' });
    console.log('tsc: OK');
  } catch (e) {
    const out = `${e.stdout ?? ''}${e.stderr ?? ''}`.split('\n');
    const mine = out.filter((l) => l.includes(DECK.id) || /^\s/.test(l));
    console.log(mine.slice(0, 80).join('\n'));
    console.log(`tsc: ${mine.filter((l) => l.includes('error TS')).length} error(s) in ${DECK.id}`);
    process.exitCode = 1;
  }
}
