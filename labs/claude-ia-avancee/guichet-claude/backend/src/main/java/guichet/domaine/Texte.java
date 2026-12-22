package guichet.domaine;

import guichet.AFaire;

/**
 * Atelier 2, étape A2.3 · écrit par Claude Code, sous le contrôle des hooks (garde + tests après chaque modification).
 * Tâche : taches/tronquer-resume.md (bonus : node guichet.mjs boucle taches/tronquer-resume.md)
 */
public final class Texte {
  private Texte() {}

  public static String tronquerResume(String texte, int max) {
    return AFaire.completer("A2.3 : tronquerResume (" + (texte == null ? 0 : texte.length()) + " caractères, max " + max + ")");
  }
}
