# Claude IA avancée — refonte v2 (demandée le 2026-12-21)

## Décisions de l'utilisateur (2026-12-21)
- Thème : ressembler à Technologia (palette, Barlow / Barlow Condensed, bandeau tricolore, carrés superposés), **sans logo Technologia** (y compris dans le mur de logos du formateur).
- Page « Votre formateur » = version avec les logos clients et partenaires (reprise de .uxd-build OP_Trainer).
- Ateliers : **fil conducteur Claude Code** — chaque atelier construit une pièce de `.claude/` sur Guichet ; les notions prompt / harnais / API restent dans les slides et se pratiquent via Claude Code.
- Stack : **Java seul en backend** (`backend/`), **frontend TypeScript** compilé par tsc (`frontend/`, + JS/HTML/CSS). On supprime ts/, python/, dotnet/.
- Slides « à compléter » (p. 29 few-shot, p. 47 boucle) : code expliqué pas à pas, chaque trou révélé au clic avec la réponse et le pourquoi. Pas d'oral obligatoire.
- QCM : distracteurs plausibles (presque corrects), réponses équilibrées (voir mémoire qcm-reponses-equilibrees).

## Nouveaux ateliers (mêmes créneaux)
| Atelier | Étapes | Ancienne source |
|---|---|---|
| A1 · CLAUDE.md et prompts de code (95 min) | A1.1 CLAUDE.md + frontend/CLAUDE.md · A1.2 prompt naïf → structuré (generer normaliser v1/v2) · A1.3 exemples dynamiques · A1.4 mode Plan + arbre de pensées | A4.1(CLAUDE.md), A1.1+A1.2, A1.3, A1.4 |
| A2 · Harnais avec Claude Code (90+40) | A2.1 contrat · A2.2 permissions + garde · A2.3 hooks (= boucle auto : PreToolUse secrets, PostToolUse garde+tests) + Texte · A2.4 juge · A2.5 mini-éval | A2.1, A4.1(perm)+A2.2, A4.3+A2.3(Texte), A2.4, A2.5 |
| A3 · Skills, MCP et pipeline (90) | A3.1 skill ajouter-champ (front TS → base) · A3.2 boucle d'outils · A3.3 injection et priorité · A3.4 MCP demandes | A4.2, A3.3, A3.4, A4.4 (A3.1/A3.2/A3.5 fournis complets) |
| A4 · Agents et sous-agents (105) | A4.1 sous-agent relecteur-securite · A4.2 orchestration filtre par client (Java + TS) · A4.3 skill d'orchestration /livrer · A4.4 plugin | A4.5, A4.5, neuf, neuf |
| A5 · Défi (35) | langue et routage | A5 |

Théorie : CLAUDE.md + permissions passent en M2 (avant A1), hooks en M3, skills + MCP en M4, agents/sous-agents restent en M5.

## Avancement
- [x] Palette Technologia (2026-12-20)
- [x] Kit : Barlow, bandeau, carrés, pastilles carrées, sections, portrait, couvertures
- [x] Page formateur avec logos ; p. 4 sans débordement
- [x] p. 8, 13, 22, XML/MD/JSON (p. 27-28), 29→31, 30→32 (bouton), 32→34, 42→44, 47→49, QCM (4 séries)
- [x] Dépôt : backend/ + frontend/ TS, guichet.mjs, énoncés A0–A5, README, annexes du guide
- [x] Corrigés remappés, paquets, verifier-etapes (18 étapes ✓), solution A5 (14 groupes ✓), e2e ✓
- [x] Deck : pages ateliers, théorie déplacée (CLAUDE.md→M2, permissions+hooks→M3, Skills+MCP→M4), M4 en Java, ouverture, notes
- [x] Guide PDF (26 p.) + zips (testé : init → reprise A5 → 14 groupes verts) + build + relance serveur. Reste : copie formateur du PDF verrouillée (EBUSY), publier.py (GitHub, sur accord)
