// Atelier 5 · le bogue trouvé par l'agent via Playwright MCP, figé avant le correctif.
// API à l'horloge figée (dimanche 6 décembre 2026) : la Salle Rhône est complète lundi de 10:00 à 11:00.
import { expect, test } from '@playwright/test';

test.describe('réservation · créneaux complets', () => {
  test('le bouton Réserver est désactivé sur un créneau complet', async ({ page }) => {
    await page.goto('/?espace=rhone&date=2026-12-07');
    const creneau = page.getByTestId('creneau-10:00');
    await expect(creneau).toContainText('Complet');
    await expect(creneau.getByRole('button', { name: 'Réserver' })).toBeDisabled();
  });

  test('un bureau privatif occupé est complet aussi', async ({ page }) => {
    await page.goto('/?espace=saone&date=2026-12-07');
    await expect(page.getByTestId('creneau-09:00').getByRole('button', { name: 'Réserver' })).toBeDisabled();
    await expect(page.getByTestId('creneau-13:00').getByRole('button', { name: 'Réserver' })).toBeEnabled();
  });
});
