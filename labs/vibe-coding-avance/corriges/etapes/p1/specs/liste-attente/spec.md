# Liste d’attente (issue #88)

Quand un créneau est complet, un membre s’inscrit en liste d’attente. Quand une place se libère, les inscrits sont
promus dans l’ordre d’inscription ; chacun a 30 minutes pour confirmer.

## Critères

Étant donné la Salle Rhône complète lundi 10:00–11:00
quand Ana s’inscrit en liste d’attente pour 1 place
alors elle est en position 1, statut « en_attente »

Étant donné un créneau où il reste de la place
quand un membre veut s’inscrire en liste d’attente
alors c’est refusé avec le code CRENEAU_DISPONIBLE (il doit réserver)

Étant donné Ana déjà inscrite sur ce créneau
quand elle s’inscrit à nouveau
alors c’est refusé avec le code DEJA_INSCRIT

Étant donné un membre qui a déjà une réservation confirmée au même moment (dans n’importe quel espace)
quand il s’inscrit
alors c’est refusé avec le code CONFLIT_MEMBRE

Étant donné Ana (1 place) puis Bao (2 places) en attente
quand une réservation de 2 places est annulée
alors Ana est promue (expire dans 30 min, notifiée) et Bao reste en attente, en position 1

Étant donné Ana promue
quand elle confirme dans les 30 minutes
alors une réservation confirmée est créée et son inscription passe à « confirmee »

Étant donné Ana promue qui ne confirme pas
quand 30 minutes sont passées
alors son inscription expire et la place passe au suivant, qui est promu et notifié

## Questions tranchées

- **Le premier ne confirme pas ?** Il expire au bout de 30 minutes ; on promeut le suivant.
- **Deux places se libèrent ?** On promeut dans l’ordre tant que la demande du suivant tient dans la place libre ; on s’arrête au premier qui ne tient pas (file équitable, pas de resquille).
- **L’inscrit a déjà une réservation au même moment ?** Refus CONFLIT_MEMBRE à l’inscription.
- **La place promue est-elle tenue ?** Oui : pendant 30 minutes, elle compte comme occupée, y compris pour les réservations directes.
- **Quand l’expiration est-elle constatée ?** À chaque lecture ou action sur la liste d’attente (pas de tâche planifiée dans la formation).
- **Notification ?** Simulée : un message dans le journal du membre (`GET /members/:id/notifications`).

## Hors périmètre

- Envoi réel d’e-mails ou de SMS.
- Liste d’attente sur une plage plus large que le créneau demandé.
