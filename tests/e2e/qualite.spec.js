// Qualité transversale : liens, pages, glossaire, clavier, responsive, accessibilité automatique.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdirSync } from 'node:fs';
import { etat, surveiller, profilPret, modules } from './aide.js';
import { glossaire } from '../../src/data/index.js';

const PAGES = ['accueil', 'cours', 'exercices', 'examens', 'tableau', 'glossaire', 'examen-officiel', 'sources', 'profil', 'diagnostic', 'session'];

test('toutes les pages, modules et leçons s’affichent sans erreur ni lien interne cassé', async ({ page }) => {
  const erreurs = surveiller(page);
  await profilPret(page);
  const routes = [...PAGES, ...modules.map(m => `cours/${m.id}`), ...modules.flatMap(m => m.lecons.map(l => `lecon/${l.id}`))];
  const liens = new Set();
  for (const r of routes) {
    await page.goto('/#/' + r);
    await expect(page.locator('main h1').first()).toBeVisible();
    await expect(page.locator('main h1').first()).not.toHaveText(/n’existe pas|problème est survenu/);
    for (const href of await page.locator('main a[href^="#/"]').evaluateAll(as => as.map(a => a.getAttribute('href')))) liens.add(href);
  }
  for (const href of liens) {
    if (href.startsWith('#/resultat/')) continue;
    await page.goto('/' + href);
    await expect(page.locator('main h1').first(), href).not.toHaveText(/n’existe pas|problème est survenu/);
  }
  await page.goto('/#/nimporte-quoi');
  await expect(page.getByRole('heading', { level: 1, name: 'Cette page n’existe pas' })).toBeVisible();
  expect(erreurs).toEqual([]);
});

test('liens externes des sources : bien formés et ouverts dans un nouvel onglet', async ({ page }) => {
  await profilPret(page);
  await page.goto('/#/sources');
  const externes = await page.locator('main a[href^="http"]').evaluateAll(as => as.map(a => ({ href: a.href, target: a.target, rel: a.rel })));
  expect(externes.length).toBeGreaterThan(10);
  for (const l of externes) {
    expect(l.href).toMatch(/^https:\/\//);
    expect(l.target).toBe('_blank');
    expect(l.rel).toContain('noopener');
  }
});

test('glossaire : recherche, favoris persistants, révision par cartes, ancre', async ({ page }) => {
  const erreurs = surveiller(page);
  await profilPret(page);
  await page.goto('/#/glossaire');
  const g = glossaire[3];
  await page.getByLabel('Rechercher un mot').fill(g.terme);
  await expect(page.locator(`#terme-${g.slug}`)).toBeVisible();
  await page.locator(`#terme-${g.slug}`).getByRole('button', { name: 'Ajouter à mes favoris' }).click();
  await page.reload();
  await page.getByLabel(/Mes favoris uniquement/).check();
  await expect(page.locator('.glossary-entry:visible')).toHaveCount(1);
  await page.getByRole('button', { name: /Réviser mes favoris/ }).click();
  await expect(page.locator('#flash h2')).toHaveText(g.terme);
  await page.getByText('Afficher la définition').click();
  await page.getByRole('button', { name: 'Je savais' }).click();
  await expect(page.getByText('Révision terminée')).toBeVisible();
  expect((await etat(page)).revuGlossaire[g.terme]).toBeTruthy();
  await page.getByLabel(/Mes favoris uniquement/).uncheck();
  await page.getByLabel('Rechercher un mot').fill('zzzzzz');
  await expect(page.getByText('Aucun mot ne correspond')).toBeVisible();
  await page.goto(`/#/glossaire/${glossaire.at(-1).slug}`);
  await expect(page.locator(`#terme-${glossaire.at(-1).slug}`)).toBeInViewport();
  expect(erreurs).toEqual([]);
});

test('clavier : lien d’évitement, choix au clavier et validation par Entrée', async ({ page }) => {
  await profilPret(page);
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveText('Aller au contenu');
  await page.goto('/#/exercices');
  await page.getByLabel('Format').selectOption('examen');
  await page.getByRole('button', { name: 'Commencer' }).click();
  await page.locator('h1').click();
  await page.keyboard.press('a');
  await expect(page.locator('input[name="reponse"]:checked')).toHaveCount(1);
  await page.keyboard.press('Enter');
  await expect(page.locator('.feedback')).toBeVisible();
  await expect(page.locator('.feedback')).toBeFocused();
});

test('progression exportée puis réimportée à l’identique', async ({ page }) => {
  await profilPret(page, { prenom: 'Marcel' });
  await page.goto('/#/glossaire');
  await page.getByRole('button', { name: 'Ajouter à mes favoris' }).first().click();
  await page.goto('/#/profil');
  const [telechargement] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: /Enregistrer ma progression dans un fichier/ }).click()]);
  const chemin = await telechargement.path();
  const avant = await etat(page);
  await page.getByRole('button', { name: 'Effacer ma progression' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Tout effacer' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Apprendre à naviguer, pas à pas.' })).toBeVisible();
  await page.goto('/#/profil');
  await page.locator('#importer').setInputFiles(chemin);
  await page.getByRole('dialog').getByRole('button', { name: 'Remplacer' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Bonjour Marcel.' })).toBeVisible();
  expect((await etat(page)).favoris).toEqual(avant.favoris);
  // Fichier invalide : message clair, rien de modifié.
  await page.goto('/#/profil');
  await page.locator('#importer').setInputFiles({ name: 'faux.json', mimeType: 'application/json', buffer: Buffer.from('{"x":1}') });
  await expect(page.getByText('n’est pas une sauvegarde de Cap au large')).toBeVisible();
});

test('stockage corrompu : le site reste utilisable et prévient', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('cap-au-large.v2', '{cassé'));
  await page.reload();
  await expect(page.getByText(/était illisible/)).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

for (const largeur of [375, 768, 1440]) {
  test(`affichage ${largeur} px : pas de débordement horizontal, captures`, async ({ page }) => {
    mkdirSync('tests/captures', { recursive: true });
    await page.setViewportSize({ width: largeur, height: 900 });
    await profilPret(page);
    const l = modules[1].lecons[0];
    for (const r of ['accueil', 'cours', `lecon/${l.id}`, 'exercices', 'examens', 'tableau', 'glossaire', 'examen-officiel', 'profil']) {
      await page.goto('/#/' + r);
      await expect(page.locator('main h1').first()).toBeVisible();
      const debord = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(debord, `${r} à ${largeur}px`).toBeLessThanOrEqual(0);
      await page.screenshot({ path: `tests/captures/${largeur}-${r.replace(/\//g, '_')}.png`, fullPage: true });
    }
    await page.goto('/#/exercices');
    await page.getByRole('button', { name: 'Commencer' }).click();
    await page.screenshot({ path: `tests/captures/${largeur}-question.png`, fullPage: true });
    const debord = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(debord).toBeLessThanOrEqual(0);
    // Cibles tactiles des réponses : au moins 44 px de haut.
    for (const h of await page.locator('.choice').evaluateAll(cs => cs.map(c => c.getBoundingClientRect().height))) expect(h).toBeGreaterThanOrEqual(44);
  });
}

test('accessibilité automatique (axe, WCAG 2.1 AA) sur les écrans principaux', async ({ page }) => {
  await profilPret(page);
  const l = modules[1].lecons[0];
  const violations = [];
  for (const r of ['accueil', 'cours', `lecon/${l.id}`, 'exercices', 'examens', 'tableau', 'glossaire', 'profil', 'examen-officiel']) {
    await page.goto('/#/' + r);
    await expect(page.locator('main h1').first()).toBeVisible();
    const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    for (const v of res.violations) violations.push(`${r} · ${v.id} (${v.impact}) : ${v.nodes.slice(0, 3).map(n => n.target.join(' ')).join(' | ')}`);
  }
  await page.goto('/#/exercices');
  await page.getByRole('button', { name: 'Commencer' }).click();
  const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  for (const v of res.violations) violations.push(`question · ${v.id} : ${v.nodes.slice(0, 3).map(n => n.target.join(' ')).join(' | ')}`);
  expect(violations, violations.join('\n')).toEqual([]);
});
