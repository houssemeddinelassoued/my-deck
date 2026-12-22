// Les appels du frontend à l'API du backend Java.
//   POST /api/demandes          → 201 { demande, nouvelle } | 422 { erreur } | 501 { erreur, reponse_brute }
//   GET  /api/demandes[?client=] → [ demande, … ]
//   GET  /api/references        → les 12 demandes de référence (pré-remplissage)

/**
 * L'URL de la liste des demandes. Atelier 4, étape A4.2 : quand `filtre` n'est pas vide
 * (espaces retirés), ajouter `?client=` suivi du filtre encodé pour une URL.
 */
export function urlDemandes(filtre: string): string {
  const f = filtre.trim();
  return f ? `/api/demandes?client=${encodeURIComponent(f)}` : '/api/demandes';
}
