"""Construit le paquet des ateliers « Vibe Coding avancé » (bouton « Labs » du deck).

    node .vca-labs/paquets.mjs && node .vca-labs/guide.mjs && python .vca-labs/pack.py && node .vca-build/build.mjs

Contenu : le dépôt escale-vibe/ (sans .git, node_modules, résultats de tests ni sauvegardes de reprise)
+ le guide PDF à la racine. Les corrigés ne sont JAMAIS inclus (contrôle bloquant ci-dessous).
Produit aussi corriges-Vibe-Coding-avance.zip (réservé au formateur) à côté des labs.
"""

import zipfile
from pathlib import Path

RACINE = Path(__file__).resolve().parents[1]
LABS = RACINE / "labs" / "vibe-coding-avance"
DEPOT = "escale-vibe"
PAQUET = RACINE / "slides" / "vibe-coding-avance" / "assets" / "labs-vibe-coding-avance.zip"
GUIDE = "Guide-des-ateliers-Vibe-Coding-avance.pdf"
EXCLUS = {".git", "node_modules", "test-results", "playwright-report", ".reprises-sauvegardes", "dist"}


def ajouter(z: zipfile.ZipFile, dossier: Path, prefixe: str, sauf: set[str] | None = None) -> int:
    n = 0
    for f in sorted(dossier.rglob("*")):
        rel = f.relative_to(dossier)
        if f.is_file() and not EXCLUS.intersection(rel.parts) and not (sauf and rel.as_posix() in sauf):
            z.write(f, f"{prefixe}/{rel.as_posix()}")
            n += 1
    return n


def main() -> None:
    PAQUET.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(PAQUET, "w", zipfile.ZIP_DEFLATED) as z:
        n = ajouter(z, LABS / DEPOT, DEPOT, sauf={GUIDE})  # le PDF va à la racine du zip
        z.write(LABS / GUIDE, GUIDE)
        noms = z.namelist()
    fuites = [x for x in noms if "corrige" in x.lower() or "LISEZMOI-formateur" in x or "/etapes/" in x]
    assert not fuites, f"corrigés dans le paquet participant : {fuites}"
    print(f"{PAQUET.relative_to(RACINE)} : {n + 1} fichiers, {PAQUET.stat().st_size // 1024} Ko")

    corriges = LABS / "corriges-Vibe-Coding-avance.zip"
    with zipfile.ZipFile(corriges, "w", zipfile.ZIP_DEFLATED) as z:
        m = ajouter(z, LABS / "corriges", "corriges")
        z.write(LABS / "LISEZMOI-formateur.md", "LISEZMOI-formateur.md")
    print(f"{corriges.relative_to(RACINE)} : {m + 1} fichiers, {corriges.stat().st_size // 1024} Ko")


if __name__ == "__main__":
    main()
