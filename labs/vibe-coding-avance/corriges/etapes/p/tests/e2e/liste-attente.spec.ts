// Projet final · parcours e2e de la liste d'attente (écrit avec l'aide de Playwright MCP).
// API à l'horloge figée : le Bureau Saône est réservé lundi 7 décembre de 9:00 à 12:00.
import { expect, test } from '@playwright/test';

test('sur un créneau complet, on s’inscrit en liste d’attente', async ({ page }) => {
  await page.goto('/?espace=saone&date=2026-12-07');
  const creneau = page.getByTestId('creneau-11:00');
  await expect(creneau.getByRole('button', { name: 'Réserver' })).toBeDisabled();
  await creneau.getByRole('button', { name: 'Liste d’attente' }).click();
  await expect(page.getByRole('status')).toContainText('position 1');
});
