#!/usr/bin/env node
// Relance le serveur de dev open-slide de my-deck, pour voir tout de suite un
// changement (deck rebuildé, patch du core régénéré, nouvelle route…).
//
//   node scripts/restart-dev.mjs            arrête tous les serveurs my-deck, en relance un sur 5173
//   node scripts/restart-dev.mjs --port N   idem sur le port N
//
// - Arrêt : `scripts/my-deck-servers.ps1 -StopAll` (toute la chaîne de lancement,
//   raccourci ou terminal) — jamais deux serveurs à la fois : ils partagent
//   `.vite/deps` et le plus ancien sert du code périmé.
// - Démarrage : process détaché (survit à la fenêtre / à la session qui l'a lancé),
//   journal dans node_modules/.open-slide/dev-server.log. Le pré-bundle Vite est
//   refait tout seul quand un patch du core a changé (empreinte des patches).
// - Attend que http://localhost:<port>/ réponde, puis affiche l'adresse.
//   « My Deck - Serveurs » (my-deck-servers.ps1) le liste et l'arrête comme les autres.
import { execFileSync, spawn } from 'node:child_process';
import { mkdirSync, openSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const portArg = process.argv.indexOf('--port');
const PORT = portArg > 0 ? Number(process.argv[portArg + 1]) : 5173;
const URL = `http://localhost:${PORT}/`;
const LOG = join(ROOT, 'node_modules', '.open-slide', 'dev-server.log');
const BIN = join(ROOT, 'node_modules', '@open-slide', 'core', 'bin.js');

// 1. Arrêter les serveurs existants.
if (process.platform === 'win32') {
  const out = execFileSync(
    'powershell.exe',
    ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', join(ROOT, 'scripts', 'my-deck-servers.ps1'), '-StopAll'],
    { cwd: ROOT, encoding: 'utf8' },
  );
  console.log(out.trim());
} else {
  try {
    execFileSync('pkill', ['-f', `${BIN} dev`]);
  } catch {}
}

// Laisse le port se libérer.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const responds = async () => {
  try {
    const res = await fetch(URL, { signal: AbortSignal.timeout(3000) });
    return res.ok;
  } catch {
    return false;
  }
};
for (let i = 0; i < 20 && (await responds()); i++) await sleep(250);

// 2. Démarrer un serveur détaché. --no-skills-check : pas de question
// interactive (rien ne pourrait y répondre).
mkdirSync(dirname(LOG), { recursive: true });
const log = openSync(LOG, 'w');
const child = spawn(process.execPath, [BIN, 'dev', '--no-skills-check', '--port', String(PORT)], {
  cwd: ROOT,
  detached: true,
  stdio: ['ignore', log, log],
  windowsHide: true,
});
child.unref();

// 3. Attendre qu'il réponde (le premier pré-bundle peut prendre un moment).
const deadline = Date.now() + 120_000;
while (Date.now() < deadline) {
  if (await responds()) {
    console.log(`Serveur my-deck prêt : ${URL}  (pid ${child.pid}, journal ${LOG})`);
    process.exit(0);
  }
  await sleep(1000);
}
console.error(`Le serveur ne répond pas sur ${URL} après 120 s — voir ${LOG}`);
process.exit(1);
