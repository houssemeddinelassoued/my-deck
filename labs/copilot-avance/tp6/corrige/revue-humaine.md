Relu dans l’ordre : les tests, puis le domaine, puis la route et la documentation.

Vérifié :
- chaque critère de #1 a son test, et chaque nouveau test échoue sans le code (rouge vu dans la session) ;
- aucun test existant modifié, supprimé ou sauté (`git diff main --stat -- src/tests` : un seul fichier ajouté) ;
- architecture respectée : domaine pur, service, route fine, validation zod, erreurs AppError ;
- rapport de l’Auditeur traité, aucun secret, droits testés ;
- 3 commentaires de la revue Copilot : 2 appliqués, 1 refusé (raison donnée dans le fil).

Risque restant : voir l’Issue de suivi.

Commentaire de ligne : « Pourquoi ce nom de fonction ? » sur une ligne du domaine, résolu avant la fusion.
