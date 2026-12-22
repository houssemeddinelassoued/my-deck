// Mise en forme des cellules du tableau de bord (fonctions pures, testées dans test/format.test.mjs).

export type Cellule = { texte: string; classe?: string; badge?: boolean };

export const echapper = (s: unknown): string =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c);

export function formaterCellule(cle: string, valeur: unknown): Cellule {
  if (valeur === null || valeur === undefined || valeur === '') return { texte: '—', classe: 'nul' };
  if (cle === 'priorite') return { texte: String(valeur), classe: `badge ${String(valeur).toLowerCase()}`, badge: true };
  if (cle === 'cree_le') {
    const d = new Date(String(valeur));
    return { texte: Number.isNaN(d.getTime()) ? String(valeur) : d.toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) };
  }
  return { texte: String(valeur) };
}
