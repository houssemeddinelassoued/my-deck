# Vibe Coding avancé pour développeurs — plan validé (28 nov. 2026)

Deck : `slides/vibe-coding-avance/` (généré, ne jamais l'éditer à la main) · build : `node .vca-build/build.mjs`
Kit : copie de `.cpd2-build/kit.tsx` (charte docaposte-institute), préfixe CSS `vca`.
Choix validés : thème docaposte-institute · 3 jours · fil rouge TypeScript full-stack · animation riche.
Distanciel, ateliers individuels, restitution 2–3 volontaires, « Chat » (skill formation-virtuelle).
Pas d'auto-positionnement. QCM : bonnes réponses réparties équitablement (déplacer l'option entière).

## Principes

- Public développeur : **pas** de bases de programmation (la v1 `vibe-coding-docaposte` visait des débutants).
- **Multi-outils** : chaque lab donne la consigne pour Copilot (VS Code agent mode / CLI), Claude Code (CLI + extension VS Code)
  et Codex (extension VS Code + CLI) ; fiche annexe Cursor / Antigravity. On enseigne la couche commune :
  AGENTS.md, SKILL.md, MCP, Agent Plugins 1.0 (6 août 2026).
- ≈ 55 % de pratique. Fil rouge **Escale** (dépôt template `escale-vibe`, React + API Node + Vitest/Playwright),
  un corrigé par étape (à produire en phase labs, `.vca-labs/`).

## Numérotation des modules (kit)

0 ouverture · J1 : 1–3 · 20 reprise J2 · J2 : 4–6 · 21 reprise J3 · J3 : 7–10 · 30 clôture.

## Programme

| Part | Module | Contenu | Durée | Source réutilisée |
|---|---|---|---|---|
| 00-open | Ouverture | Couverture, formateur, classe virtuelle, sondage outils, objectifs, programme, fil rouge, dépôt, check | 30 min | `.cpd2-build/00-open.tsx` adapté |
| 10-m1 | M1 L'IA sous le capot | Frise animée → IA/ML/DL → neurone → entraînement → tokens → Transformer → génération probabiliste → fenêtre de contexte → hallucinations → boucle agentique → prompt/contexte/harnais | 1 h 15 | `.cpd2-build/11-m1-moteur.tsx`, `12-m1-llm.tsx`, `10-m1.tsx` (Histoire, Fonctionnement) + `30-m3.tsx` (Fenetre) |
| 20-m2 | M2 Vibe coding, version pro | Karpathy 2025 → ingénierie agentique, spectre d'autonomie, quand / quand pas, panorama outils (sélecteur interactif), couche commune ; **Lab 1** prototype jetable + critique | 1 h 45 | neuf |
| 30-m3 | M3 Harnais & contexte | Anatomie du harnais, fichiers d'instructions et portée, budget de contexte (simulateur), compaction, permissions/sandbox ; **Lab 2** AGENTS.md avant/après | 2 h | `.cla-build/10-m1.tsx` M1_Harness, `.cpd2-build/50-m5.tsx`, `30-m3.tsx` M3_Simulateur |
| 45-j2 | Reprise J2 | Quiz flash, programme | 10 min | `.cpd2-build/45-j2.tsx` |
| 50-m4 | M4 Workflow avancé | Explorer→Planifier→Coder→Commiter, plan mode, spec-driven (Spec Kit, OpenSpec), TDD piloté, git filet, revue de diff, boucle de debug ; **Lab 3** | 2 h 15 | `.cpd2-build/30-m3.tsx` M3_PlanSpec, `.cla-build/20-m2.tsx` |
| 60-m5 | M5 Skills, commandes, hooks, plugins | SKILL.md + chargement progressif (simu), commandes / prompt files, hooks (simu cycle de vie), marketplaces ; **Lab 4** skill + hook portables | 2 h | `.cla-build/60-m5.tsx`, `.cpd2-build/60-m6.tsx` M6_Skills |
| 70-m6 | M6 MCP | Architecture (simu), Context7, Playwright, Chrome DevTools, GitHub MCP, injection ; **Lab 5** e2e via MCP Playwright | 1 h 30 | `.cpd2-build/80-m8.tsx` |
| 75-j3 | Reprise J3 | Quiz flash, programme | 10 min | idem 45-j2 |
| 80-m7 | M7 Agents & orchestration | Sous-agents (contexte isolé), 5 patterns (simus), worktrees + parallèle, agents cloud → PR ; **Lab 6** explorateur / implémenteur / relecteur | 2 h 30 | `.cpd2-build/60-m6.tsx` M6_SousAgents, `80-m8.tsx` M8_Paralleles, `.cop-build/60-m6.tsx` M6_Orchestrateur |
| 85-m8 | M8 Écosystème open source | Palmarès par catégorie (étoiles API GitHub datées), portabilité, lire avant d'installer ; **Lab 7** installer un plugin et mesurer les tokens | 1 h 15 | neuf |
| 88-m9 | M9 Qualité, sécurité, coûts | Revue, slopsquatting, secrets, coûts, quand reprendre la main | 45 min | `.cpd2-build/85-m9.tsx` |
| 89-m10 | M10 Projet final | Brief, étapes, restitution 2–3 volontaires | 2 h | neuf |
| 90-close | Clôture | Points clés, plan d'action, ressources, évaluation | 20 min | `.cpd2-build/90-close.tsx` |

## Simulations interactives

1. Token suivant + température (M1_Generation, repris) · 2. Fenêtre de contexte qui se remplit / compaction ·
3. Boucle agentique pas à pas · 4. Chargement progressif d'un skill · 5. Cycle de vie des hooks (PreToolUse bloque `rm -rf`) ·
6. Orchestrateur + sous-agents (contextes isolés) · 7. Agents parallèles en worktrees + merge · 8. MCP + injection piégée.

## Palmarès open source (étoiles relevées via `gh api` le 28 nov. 2026, date du dernier push)

- Skills & méthodes : obra/superpowers 328 775 · affaan-m/ECC (everything-claude-code) 312 207 · multica-ai/andrej-karpathy-skills 236 519 (push 2026-04) ·
  anthropics/skills 201 768 · nextlevelbuilder/ui-ux-pro-max-skill 155 423 · wshobson/agents 43 000 · github/awesome-copilot 41 646 · SuperClaude 23 946
- Spec-driven : github/spec-kit 152 556 · Fission-AI/OpenSpec 75 939 · gsd-build/get-shit-done 64 116 (push 2026-05) · BMAD-METHOD 55 857 · claude-task-master 28 567 (push 2026-04)
- Contexte / tokens / mémoire : JuliusBrussee/caveman 123 451 · thedotmack/claude-mem 120 326 · headroomlabs-ai/headroom 81 046 · mksglu/context-mode 34 557 · repomix 29 488 · ccusage/ccusage 19 632
- Orchestration : ruvnet/ruflo (ex-claude-flow) 82 583 · BloopAI/vibe-kanban 28 845 · smtg-ai/claude-squad 8 879
- MCP : upstash/context7 65 575 · ChromeDevTools/chrome-devtools-mcp 59 680 · microsoft/playwright-mcp 40 237 · github/github-mcp-server 34 810 · oraios/serena 31 778
- Annuaires / routage : hesreallyhim/awesome-claude-code 58 970 · anthropics/claude-plugins-official 48 524 · musistudio/claude-code-router 38 394 · davila7/claude-code-templates 34 249

Avant chaque session : relancer `gh api repos/<r> --jq .stargazers_count` et re-dater la page (périssable).
Portabilité Claude / Copilot / Codex : à vérifier projet par projet (README), ne pas supposer.

## Avancement

- [x] Kit + build.mjs (light, timers, deck-features) — le filtre light cherche les pages dans tout le code (M1 liste des pages définies en 11-/12-)
- [x] 00-open (10 p.) · [x] M1 (14 p.) · [x] M2 (12 p.) · [x] M3 + bilan J1 (13 p.) — Jour 1 = 49 p., captures vérifiées le 28 nov. 2026
- [x] J2 (3) · M4 (15) · M5 (11) · M6 + bilan J2 (9) — Jour 2 = 38 p.
- [x] J3 (3) · M7 (12) · M8 (6) · M9 (7) · M10 (6) · clôture (5) — Jour 3 = 39 p. · total 126 p., light 97 p., 23 minuteurs, tsc OK, captures vérifiées le 28 nov. 2026
- Horaires J3 (décidé faute de réponse, 28 nov.) : M7 9:15–11:30 · M8 11:30–12:30 (Atelier 7 = 30 min) · M9 13:30–14:15 · M10 14:15–16:45 (projet 14:30–16:25, restitution 5 min × 2–3) · clôture 16:45.
- QCM : 42 questions, bonnes réponses 14/14/14 (rééquilibrées par déplacement d’option entière), jamais deux fois la même lettre de suite. Votes et quiz « dans le Chat » (kit modifié : plus de « à voix haute »).
- Simulations livrées : M4 revue de diff piégée, spec + questions ; M5 chargement progressif des skills, cycle de vie des hooks ; M6 appel MCP pas à pas, budget d’outils, injection ; M7 contexte isolé, 5 patterns, orchestrateur, worktrees ; M8 palmarès ; M9 slopsquatting, calculateur de coûts.
- À revérifier la veille de chaque session : formats hooks Copilot/Codex (M5), sous-agents Codex (.toml, M7), noms des menus plan (M4), offres agents cloud (M7), étoiles (M4, M6, M8), URL des ressources (clôture).
- Les labs supposent dans escale-vibe : npm run test:atelier1…7, test:projet, garde, reprise -- N (+ 3a, p1–p3), tache:mesure, scripts/garde.mjs, specs/, issues #57 (iCal) et #88 (liste d’attente), bogue UI « Réserver actif sur créneau complet ».
- Helpers partagés définis dans 00-open : BreakPage, Row2, Ic, Pr, WStep, ToolLane (consigne par outil) ; M2Step (20-m2) réutilisé en M3.
- Defis ajoutés au kit : prototype, spec, skill, orchestre, plugin.
- Captures : script scratch `shots.mjs` (playwright-core de %TEMP%/ia134pw, sessionStorage open-slide:site-unlocked = sha256('open-slide:site:0999')).
- [x] Programme PDF 2 p. : `node .vca-labs/programme.mjs` → `labs/vibe-coding-avance/Programme-Vibe-Coding-avance.pdf` (horaires = page O_Programme ; à régénérer si le programme change)
- [x] Dépôt escale-vibe (labs/vibe-coding-avance/escale-vibe, sous-dépôt Git local, commit initial 29 nov.) + corrigés (corriges/etapes) + vérificateur vert ; voir labs/vibe-coding-avance/LISEZMOI-formateur.md. Pipeline : node .vca-labs/paquets.mjs puis node labs/vibe-coding-avance/corriges/verifier.mjs
- [x] escale-vibe publié (github.com/houssemeddinelassoued/escale-vibe, public, modèle, 29 nov.) · guide PDF 11 p. (node .vca-labs/guide.mjs) · bouton Labs (python .vca-labs/pack.py puis build)
