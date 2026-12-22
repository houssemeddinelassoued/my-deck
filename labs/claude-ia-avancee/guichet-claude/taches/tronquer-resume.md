# Tâche · tronquer un résumé

Implémente `tronquerResume(texte, max)` dans `backend/src/main/java/guichet/domaine/Texte.java` (le résumé affiché dans le tableau de bord ; `max` vaut 280 à l’appel).

Règles :
- retirer les espaces au début et à la fin ;
- si le texte fait au plus `max` caractères, le renvoyer tel quel ;
- sinon, couper au dernier espace situé avant la position `max - 1`, retirer les espaces de fin, et ajouter « … » (un seul caractère) ; s'il n'y a pas d'espace, couper à `max - 1` caractères ;
- le résultat ne dépasse jamais `max` caractères ; un texte `null` donne une chaîne vide.

Ne modifie que ce fichier. Ne change ni le nom ni la signature de la méthode.
Vérification : `node guichet.mjs tests --tag A2.3` (les hooks lancent aussi la garde après chaque modification).

fichier-java: backend/src/main/java/guichet/domaine/Texte.java
