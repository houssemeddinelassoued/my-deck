"""Met à jour le dépôt modèle GitHub à partir du zip Labs.

    python .cla-labs/publier.py "message de commit"           → montre les changements, ne pousse pas
    python .cla-labs/publier.py "message de commit" --pousser → commit + push

Le contenu publié est EXACTEMENT celui du zip Labs (pack.py : sans corrigés, sans .env) :
lancer d'abord paquets.mjs → guide.mjs → pack.py.
https://github.com/houssemeddinelassoued/guichet-claude (public, modèle)
"""
import os
import shutil
import subprocess
import sys
import tempfile
import zipfile

ICI = os.path.dirname(os.path.abspath(__file__))
RACINE = os.path.dirname(ICI)
ZIP_LABS = os.path.join(RACINE, "slides", "claude-ia-avancee-developpeurs", "assets", "labs-guichet-claude.zip")
DEPOT = "https://github.com/houssemeddinelassoued/guichet-claude.git"


def git(*args, cwd, capture=False):
    r = subprocess.run(["git", *args], cwd=cwd, check=True, text=True, capture_output=capture)
    return r.stdout if capture else None


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if not args:
        sys.exit(__doc__)
    message = args[0]
    with zipfile.ZipFile(ZIP_LABS) as z:
        noms = z.namelist()
        if any("/corriges/" in n or n.endswith("/.env") for n in noms):
            sys.exit("refus : le zip contient des corrigés ou un .env")
        tmp = tempfile.mkdtemp(prefix="guichet-publi-")
        try:
            git("clone", "-q", DEPOT, "depot", cwd=tmp)
            depot = os.path.join(tmp, "depot")
            for f in git("ls-files", "-z", cwd=depot, capture=True).split("\0"):
                if f:
                    os.remove(os.path.join(depot, f))
            z.extractall(tmp)  # le zip a pour racine guichet-claude/
        except Exception:
            shutil.rmtree(tmp, ignore_errors=True)
            raise
    source = os.path.join(tmp, "guichet-claude")
    for dossier, _, fichiers in os.walk(source):
        for nom in fichiers:
            rel = os.path.relpath(os.path.join(dossier, nom), source)
            os.makedirs(os.path.dirname(os.path.join(depot, rel)), exist_ok=True)
            shutil.copy2(os.path.join(dossier, nom), os.path.join(depot, rel))
    git("add", "-A", cwd=depot)
    etat = git("status", "--short", cwd=depot, capture=True)
    if not etat.strip():
        print("Rien à publier : le dépôt GitHub est déjà à jour.")
    else:
        print(etat)
        if "--pousser" in sys.argv:
            git("commit", "-q", "-m", message + "\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>", cwd=depot)
            git("push", "-q", cwd=depot)
            print("Publié :", git("log", "--oneline", "-1", cwd=depot, capture=True).strip())
        else:
            print("Aperçu seulement. Ajoutez --pousser pour publier.")
    shutil.rmtree(tmp, ignore_errors=True)
