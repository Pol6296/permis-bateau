// La version livrée (dist/) doit fonctionner ouverte par double-clic, sans serveur (file://).
import { test, expect } from '@playwright/test';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const fichier = path.resolve('dist/index.html');

test('dist/index.html fonctionne en file:// : accueil, leçon, question, persistance', async ({ page }) => {
  test.skip(!existsSync(fichier), 'Lancer « npm run build » avant ce test.');
  const erreurs = [];
  page.on('pageerror', e => erreurs.push(e.message));
  const url = pathToFileURL(fichier).href;
  await page.goto(url);
  await expect(page.getByRole('heading', { level: 1, name: 'Apprendre à naviguer, pas à pas.' })).toBeVisible();
  await page.getByRole('button', { name: 'Commencer mon parcours' }).click();
  await expect(page.locator('.lesson h1')).toBeVisible();
  await expect(page.locator('link[rel="stylesheet"]')).toHaveCount(1);
  const fond = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(fond).not.toBe('rgba(0, 0, 0, 0)');
  await page.getByRole('button', { name: /Je m’exerce/ }).click();
  await expect(page.getByText(/Question 1 sur/)).toBeVisible();
  await page.reload();
  await expect(page.getByText(/Question 1 sur/)).toBeVisible();
  expect(erreurs).toEqual([]);
});
