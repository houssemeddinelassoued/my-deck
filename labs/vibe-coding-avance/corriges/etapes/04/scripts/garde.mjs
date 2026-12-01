#!/usr/bin/env node
// Hook de garde (Atelier 4) : branché sur l'événement « avant chaque outil » (PreToolUse / preToolUse).
//
// L'outil envoie l'action de l'agent en JSON sur l'entrée standard :
//  - Claude Code, Codex : { "tool_name": "Bash", "tool_input": { "command": "…" } }
//                         { "tool_name": "Edit", "tool_input": { "file_path": "…" } }
//  - Copilot            : { "toolName": "bash", "toolArgs": "{\"command\":\"…\"}" }
//
// Pour REFUSER : un message sur la sortie d'erreur, et le code de sortie 2.
// Le message revient à l'agent : dites-lui quoi faire à la place.

let brut = '';
for await (const morceau of process.stdin) brut += morceau;

let entree = {};
try {
  entree = JSON.parse(brut || '{}');
} catch {
  process.exit(0); // entrée illisible : on ne bloque pas l'outil
}

let args = entree.tool_input ?? {};
if (typeof entree.toolArgs === 'string') {
  try {
    args = JSON.parse(entree.toolArgs);
  } catch {
    args = {};
  }
}
const outil = String(entree.tool_name ?? entree.toolName ?? '').toLowerCase();
const commande = String(args.command ?? '');
const fichier = String(args.file_path ?? args.path ?? '').replace(/\\/g, '/');

function refuser(message) {
  console.error(message);
  console.log(JSON.stringify({ permissionDecision: 'deny', permissionDecisionReason: message }));
  process.exit(2);
}

/** rm récursif ET forcé, quelle que soit l'écriture des options : -rf, -fr, -r -f, -Rf, --recursive --force. */
function rmRecursifForce(ligne) {
  for (const morceau of ligne.split(/&&|\|\||;|\||\n/)) {
    const mots = morceau.trim().split(/\s+/);
    const i = mots.findIndex((m) => m === 'rm' || m.endsWith('/rm'));
    if (i < 0) continue;
    const options = [];
    for (const m of mots.slice(i + 1)) {
      if (!m.startsWith('-')) continue;
      options.push(m);
    }
    const courtes = options.filter((o) => !o.startsWith('--')).join('');
    const recursif = /[rR]/.test(courtes) || options.includes('--recursive');
    const force = /f/.test(courtes) || options.includes('--force');
    if (recursif && force) return true;
  }
  return false;
}

if (commande && rmRecursifForce(commande)) {
  refuser('rm -rf est interdit ici : utilisez npm run clean, ou supprimez un fichier précis.');
}

const ecrit = /^(edit|write|multiedit|notebookedit|create|str_replace|apply_patch)/.test(outil) || outil === 'edit';
if (ecrit && /(^|\/)tests\/acceptance\//.test(fichier)) {
  refuser("Les tests d'acceptance sont le contrat : corrigez le code, pas le test.");
}

process.exit(0);
