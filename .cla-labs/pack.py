"""Zips des ateliers « Claude · L’IA avancée pour les développeurs ».

    python .cla-labs/pack.py          → crée les deux zips
    python .cla-labs/pack.py --liste  → affiche seulement ce qui irait dans le zip Labs

1. slides/claude-ia-avancee-developpeurs/assets/labs-guichet-claude.zip
   le dépôt des participants (guichet-claude/), sans fichiers personnels ni produits de build ;
   c’est le bouton « Labs » du deck (build.mjs l’importe dès qu’il existe).
2. labs/claude-ia-avancee/Corriges-formateur-guichet-claude.zip
   les corrigés en surcouches + la notice formateur. Jamais distribué aux participants.
"""
import fnmatch
import os
import sys
import zipfile

ICI = os.path.dirname(os.path.abspath(__file__))
RACINE = os.path.dirname(ICI)
LABS = os.path.join(RACINE, "labs", "claude-ia-avancee")
DEPOT = os.path.join(LABS, "guichet-claude")
ZIP_LABS = os.path.join(RACINE, "slides", "claude-ia-avancee-developpeurs", "assets", "labs-guichet-claude.zip")
ZIP_CORRIGES = os.path.join(LABS, "Corriges-formateur-guichet-claude.zip")

# Dossiers jamais copiés (dépendances, builds, caches, dépôt git local).
DOSSIERS_EXCLUS = {".git", "node_modules", ".venv", "__pycache__", ".pytest_cache", "target", "bin", "obj", "generations", ".idea", ".vscode"}
# Fichiers personnels ou produits pendant les ateliers (cf. .gitignore du dépôt).
FICHIERS_EXCLUS = [".env", ".guichet-stack", "*.db", "*.db-*", "*.log", "couts-api.csv", "resultats.csv", "CLAUDE.local.md", "settings.local.json", "*.pyc", ".DS_Store", "Thumbs.db"]


def fichiers(base, exclure=True):
    for dossier, sous, noms in os.walk(base):
        if exclure:
            sous[:] = sorted(s for s in sous if s not in DOSSIERS_EXCLUS)
        else:
            sous.sort()
        for nom in sorted(noms):
            if exclure and any(fnmatch.fnmatch(nom, m) for m in FICHIERS_EXCLUS):
                continue
            yield os.path.join(dossier, nom)


def zipper(destination, entrees):
    os.makedirs(os.path.dirname(destination), exist_ok=True)
    tmp = destination + ".tmp"
    n = 0
    with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for chemin, nom in entrees:
            z.write(chemin, nom)
            n += 1
    os.replace(tmp, destination)
    print(f"{os.path.relpath(destination, RACINE)} : {n} fichiers, {os.path.getsize(destination) // 1024} Ko")


def entrees_labs():
    for f in fichiers(DEPOT):
        yield f, "guichet-claude/" + os.path.relpath(f, DEPOT).replace(os.sep, "/")


def entrees_corriges():
    for f in fichiers(os.path.join(LABS, "corriges"), exclure=False):  # surcouches : tout est du corrigé
        yield f, "corriges/" + os.path.relpath(f, os.path.join(LABS, "corriges")).replace(os.sep, "/")
    yield os.path.join(LABS, "LISEZMOI-formateur.md"), "LISEZMOI-formateur.md"


if __name__ == "__main__":
    labs = list(entrees_labs())
    interdits = [n for _, n in labs if "/corriges/" in n or n.endswith("/.env")]
    if interdits:
        sys.exit(f"refus : {interdits[:5]}")
    if not any(n.endswith("Guide-des-ateliers-Claude-IA-avancee.pdf") for _, n in labs):
        sys.exit("guide PDF absent du dépôt : lancez d’abord node .cla-labs/guide.mjs")
    if "--liste" in sys.argv:
        tailles = {}
        for f, n in labs:
            top = "/".join(n.split("/")[:2])
            tailles[top] = tailles.get(top, 0) + os.path.getsize(f)
        for k, v in sorted(tailles.items(), key=lambda x: -x[1]):
            print(f"{v // 1024:>7} Ko  {k}")
        print(f"{len(labs)} fichiers")
        sys.exit(0)
    zipper(ZIP_LABS, labs)
    zipper(ZIP_CORRIGES, entrees_corriges())
