# Mode d’emploi

## Une journée, un dépôt : Covoit

Les quatre labs se font sur **Covoit**, la petite application de covoiturage interne d’une entreprise fictive : on cherche un trajet, on réserve des places, le prix est partagé entre les passagers. C’est une API Node.js **sans aucune dépendance** : un dossier, `npm test`, et c’est parti.

Le dépôt contient, **volontairement** :

- un test rouge (lab 1) ;
- une fonction à écrire avec l’inline (lab 1) ;
- un fichier de validation vide (lab 3) ;
- des failles de sécurité et une lenteur dans `src/server.js` (lab 4) ;
- un module legacy écrit avec des rappels (lab 4).

## Installer en 5 minutes

1. **VS Code** à jour, et l’extension **GitHub Copilot** (VS Code la propose au premier clic sur l’icône Copilot).
2. Connexion avec votre **compte GitHub**. Pas de licence ? Activez **Copilot Free** sur `github.com/settings/copilot` : il suffit pour tous les labs.
3. **Node.js 22 ou plus** : `node --version`.
4. Récupérez Covoit : **Use this template** sur `github.com/houssemeddinelassoued/covoit-copilot`, ou le zip du bouton **Labs**. Ouvrez le dossier dans VS Code.
5. `npm test` : **10 tests passent, 1 échoue, 2 sont ignorés**. C’est l’état attendu.

<!-- col -->

## Règles du jeu

- **Chacun sur son poste.** Tous les labs sont **individuels**. Le formateur ne voit pas votre écran : il demande régulièrement où vous en êtes.
- **Minuteur affiché** pour chaque lab. Les textes à copier sont dans l’**annexe C** de ce guide, et collés dans le **Chat** de la classe virtuelle.
- **Bloqué plus de 5 minutes ?** Dites-le au micro : partage d’écran de 2 minutes.
- **Restitution** : jamais tout le monde. Deux ou trois **volontaires** partagent leur écran.
- **Relisez avant d’accepter.** Chaque suggestion, chaque diff, chaque commande de l’agent. C’est aussi ce que l’examen GH-300 évalue.
- **Aucune donnée réelle** dans un prompt : ni code client, ni secret, ni donnée personnelle.

## Copilot Free : économisez vos crédits

- Les **suggestions inline** et **NES** ne consomment pas de crédits IA (2 000 complétions par mois avec Free).
- Le **Chat** et le **mode Agent** consomment des crédits, limités avec Free. Si vous atteignez la limite, suivez l’étape sur l’écran d’un volontaire et continuez avec l’inline.

## Comment lire une page de lab

- **En haut** : numéro, durée, moment de la journée, type d’exercice, fichiers concernés.
- **À gauche** : le point de départ, les étapes, puis des coups de pouce **dans l’ordre** : n’ouvrez le suivant qu’après avoir cherché.
- **À droite** : quand c’est terminé, les astuces, les pièges, un bonus pour ceux qui vont vite, et « Coincé ? ».
