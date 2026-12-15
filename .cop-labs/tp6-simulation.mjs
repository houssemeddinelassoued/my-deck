// Corrigé interactif du TP 6 (formateur seulement, jamais dans le bouton Labs).
//   node .cop-labs/tp6-simulation.mjs  → labs/copilot-avance/tp6/corrige/simulation-tp6.html
// Gabarit : .cop-labs/tp6-simulation.html. Les fichiers attendus de labs/copilot-avance/tp6/corrige/
// (code vérifié sur SalleLibre, skills, livreurs, Issues, PR, revue) sont embarqués tels quels.
import fs from 'node:fs';
import path from 'node:path';

const ICI = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1'));
const CORRIGE = path.resolve(ICI, '..', 'labs', 'copilot-avance', 'tp6', 'corrige');
const SORTIE = path.join(CORRIGE, 'simulation-tp6.html');

const liste = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? liste(p) : [p];
  });
const fichiers = liste(CORRIGE)
  .filter((f) => /\.(md|ts|yml|yaml)$/.test(f))
  .map((f) => path.relative(CORRIGE, f).split(path.sep).join('/'))
  .sort();

const blocs = fichiers
  .map((rel) => {
    const txt = fs.readFileSync(path.join(CORRIGE, rel), 'utf8').replace(/\r\n/g, '\n').replace(/<\/script/gi, '<\\/script');
    return `<script type="text/plain" data-p="${rel}">\n${txt}</script>`;
  })
  .join('\n');

const gabarit = fs.readFileSync(path.join(ICI, 'tp6-simulation.html'), 'utf8');
if (!gabarit.includes('<!--@@FILES@@-->')) throw new Error('gabarit : marqueur <!--@@FILES@@--> manquant');
fs.writeFileSync(SORTIE, gabarit.replace('<!--@@FILES@@-->', blocs));
console.log(`${path.relative(process.cwd(), SORTIE)} : ${fichiers.length} fichiers embarqués`);
