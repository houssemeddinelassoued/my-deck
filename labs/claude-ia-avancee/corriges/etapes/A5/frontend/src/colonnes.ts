// Les colonnes du tableau de bord : [clé du champ dans la demande, titre affiché].
// Ajouter un champ à l'affichage = une ligne ici (voir la skill ajouter-champ).
export type Colonne = readonly [cle: string, titre: string];

export const COLONNES: readonly Colonne[] = [
  ['id', 'N°'],
  ['cree_le', 'Reçue le'],
  ['priorite', 'Priorité'],
  ['type', 'Type'],
  ['client', 'Client'],
  ['contact', 'Contact'],
  ['resume', 'Résumé'],
  ['site_web', 'Site web'],
  ['langue', 'Langue'],
  ['equipe', 'Équipe'],
];
